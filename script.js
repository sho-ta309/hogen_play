/**
 * にほん方言マップ：アプリ本体ロジック（script.js）
 * ------------------------------------------------------------
 * 画面を5つ（ホーム / 方言マップ / 方言図鑑 / 4択クイズ / データ追加・連携）
 * に分け、それぞれを見やすく操作しやすく動かします。
 *
 * マスターデータ（MACRO_GROUPS, DIALECT_REGIONS, WORD_CATEGORIES,
 * PREFECTURES, DEFAULT_DIALECT_WORDS）は data.js から読み込まれます。
 */

/* ============================================================
   1. 連想配列（IDからすぐ探すための辞書）と保存処理
   ============================================================ */

const REGION_BY_ID = {};
for (const region of DIALECT_REGIONS) {
  REGION_BY_ID[region.id] = region;
}

const PREF_BY_NAME = {};
for (const pref of PREFECTURES) {
  PREF_BY_NAME[pref.name] = pref;
}

const CATEGORY_BY_ID = {};
for (const cat of WORD_CATEGORIES) {
  CATEGORY_BY_ID[cat.id] = cat;
}

// localStorage の保存キー
const STORAGE_KEYS = {
  checked: "dialect-map-checked-words",
  customWords: "dialect-map-custom-words",
  syncedWords: "dialect-map-synced-words",
  syncUrl: "dialect-map-sync-url",
  autoSync: "dialect-map-auto-sync",
};

function loadJsonStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJsonStorage(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // プライベートブラウズ等で保存できない場合もエラーにしない
  }
}

function loadStringStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw !== null ? raw : fallback;
  } catch {
    return fallback;
  }
}

function saveStringStorage(key, value) {
  try {
    window.localStorage.setItem(key, String(value));
  } catch {
    // 保存できない環境では無視
  }
}

/* ============================================================
   2. アプリ全体の状態（State）
   ============================================================ */

const VALID_TABS = ["home", "map", "checker", "dictionary", "quiz", "manage"];
const DICT_PAGE_SIZE = 24;

const state = {
  activeTab: "home",
  pickupWordId: DEFAULT_DIALECT_WORDS[0].id,
  checkerQuery: "",
  checkerPrefillForAdd: "",

  // マップ画面の状態
  selectedRegionId: "kansai",
  selectedPrefecture: null,
  detailSubTab: "words",      // "words" | "info"
  detailScopeMode: "pref",    // "pref" | "region"
  hoveredPrefCode: null,
  macroFilter: "all",
  showBoundary: true,

  // 図鑑画面の状態
  dictSearch: "",
  dictRegion: "all",
  dictPref: "all",
  dictCategory: "all",
  dictStatus: "all",
  dictPage: 1,

  // 学習データ・追加データ
  checkedWordIds: loadJsonStorage(STORAGE_KEYS.checked, []),
  customWords: loadJsonStorage(STORAGE_KEYS.customWords, []),
  syncedWords: loadJsonStorage(STORAGE_KEYS.syncedWords, []),
  syncUrl: loadStringStorage(STORAGE_KEYS.syncUrl, ""),
  autoSync: loadStringStorage(STORAGE_KEYS.autoSync, "false") === "true",

  // データ追加・連携画面の状態
  manageSubTab: "manual",     // "manual" | "file" | "url"
  manageMessage: null,        // { type: "success" | "error", text: "..." }

  // 4択クイズの状態
  quiz: {
    phase: "setup",           // "setup" | "playing" | "result"
    mode: "meaning",          // "meaning" | "region" | "prefecture"
    scope: "all",             // "all" | "region:<id>" | "category:<id>"
    questionCount: 10,
    questions: [],
    currentIndex: 0,
    selectedChoice: null,
    showHint: false,
    answersLog: [],
  },
};

/* ============================================================
   3. データの統合・補助関数
   ============================================================ */

/**
 * 標準データ + 手動/ファイル追加データ + 外部URL同期データ を
 * 1つの配列にまとめて返します（同じIDがある場合は後のデータで上書き）。
 */
function getAllWords() {
  const byId = new Map();
  for (const w of DEFAULT_DIALECT_WORDS) byId.set(w.id, w);
  for (const w of state.syncedWords) byId.set(w.id, w);
  for (const w of state.customWords) byId.set(w.id, w);
  return Array.from(byId.values());
}

// HTMLとして安全に埋め込むためのエスケープ関数
function escapeHtml(text) {
  return String(text ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// ブラウザの音声読み上げ対応チェック
function isSpeechSupported() {
  return (
    typeof window !== "undefined" &&
    "speechSynthesis" in window &&
    typeof SpeechSynthesisUtterance !== "undefined"
  );
}

function speakJapanese(text) {
  if (!isSpeechSupported() || !text) return;
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "ja-JP";
    utterance.rate = 0.95;
    window.speechSynthesis.speak(utterance);
  } catch {
    // 再生できないブラウザ環境では無視
  }
}

// 配列をランダムにシャッフルする関数（フィッシャー・イェーツ法）
function shuffleArray(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = copy[i];
    copy[i] = copy[j];
    copy[j] = temp;
  }
  return copy;
}

function toggleWordChecked(wordId) {
  if (state.checkedWordIds.includes(wordId)) {
    state.checkedWordIds = state.checkedWordIds.filter((id) => id !== wordId);
  } else {
    state.checkedWordIds = [...state.checkedWordIds, wordId];
  }
  saveJsonStorage(STORAGE_KEYS.checked, state.checkedWordIds);
  renderHeader();
  if (state.activeTab === "home") renderHome();
  if (state.activeTab === "map") renderRegionDetail();
  if (state.activeTab === "checker") renderChecker();
  if (state.activeTab === "dictionary") renderDictionary();
  if (state.activeTab === "quiz") renderQuiz();
}

function pickRandomPickupWord() {
  const all = getAllWords();
  if (all.length === 0) return null;
  const others = all.filter((w) => w.id !== state.pickupWordId);
  const pool = others.length > 0 ? others : all;
  const chosen = pool[Math.floor(Math.random() * pool.length)];
  state.pickupWordId = chosen.id;
  return chosen;
}

/**
 * 画面タブを切り替えます。URLのハッシュ（#home, #map など）も更新するため、
 * ブラウザの「戻る」「進む」ボタンでも移動できます。
 */
function switchTab(tabName, updateHash = true) {
  const targetTab = VALID_TABS.includes(tabName) ? tabName : "home";
  state.activeTab = targetTab;

  for (const id of VALID_TABS) {
    const el = document.getElementById(`tab-${id}`);
    if (el) el.hidden = id !== targetTab;
  }

  if (updateHash && window.location.hash !== `#${targetTab}`) {
    window.location.hash = targetTab;
  }

  renderHeader();
  if (targetTab === "home") renderHome();
  else if (targetTab === "map") {
    renderMap();
    renderRegionDetail();
  } else if (targetTab === "checker") renderChecker();
  else if (targetTab === "dictionary") renderDictionary();
  else if (targetTab === "quiz") renderQuiz();
  else if (targetTab === "manage") renderManage();

  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ============================================================
   4. ヘッダー & ホーム画面の描画
   ============================================================ */

function renderHeader() {
  const allWords = getAllWords();
  const badge = document.getElementById("header-checked-badge");
  badge.textContent = `${state.checkedWordIds.length}/${allWords.length}`;

  document.querySelectorAll(".nav-tab").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.tab === state.activeTab);
  });
}

function renderHome() {
  const container = document.getElementById("tab-home");
  const allWords = getAllWords();
  const extraCount = state.customWords.length + state.syncedWords.length;
  const checkedCount = state.checkedWordIds.filter((id) =>
    allWords.some((w) => w.id === id)
  ).length;

  let pickup = allWords.find((w) => w.id === state.pickupWordId);
  if (!pickup && allWords.length > 0) {
    pickup = allWords[0];
    state.pickupWordId = pickup.id;
  }
  const pickupRegion = pickup ? REGION_BY_ID[pickup.regionId] : null;
  const pickupCat = pickup ? CATEGORY_BY_ID[pickup.category] : null;
  const canSpeak = isSpeechSupported();

  container.innerHTML = `
    <!-- ヒーローバナー -->
    <div class="card home-hero">
      <div>
        <span class="home-hero-badge">47都道府県すべて収録・ビルド不要で公開可能</span>
        <h1 class="home-hero-title">日本の方言を、地図・図鑑・クイズでめぐろう。</h1>
        <p class="home-hero-desc">
          画面ごとの役割をすっきり分けたホーム画面です。地図で地域ごとの境界や特徴を見比べたり、
          図鑑で検索したり、4択クイズで楽しく方言を覚えたりできます。
        </p>
      </div>
      <div class="home-stats-grid">
        <div class="home-stat-box">
          <div class="home-stat-num">${allWords.length}</div>
          <div class="home-stat-label">収録方言数</div>
        </div>
        <div class="home-stat-box">
          <div class="home-stat-num">47</div>
          <div class="home-stat-label">対応都道府県</div>
        </div>
        <div class="home-stat-box">
          <div class="home-stat-num">${checkedCount}</div>
          <div class="home-stat-label">覚えた方言</div>
        </div>
        <div class="home-stat-box">
          <div class="home-stat-num">${extraCount}</div>
          <div class="home-stat-label">追加・連携語数</div>
        </div>
      </div>
    </div>

    <!-- 4つのメイン機能ランチャー（2×2グリッド） -->
    <div class="home-menu-grid">
      <article class="card home-menu-card">
        <div class="home-menu-icon" aria-hidden="true">🗺️</div>
        <h2 class="home-menu-title">方言マップ</h2>
        <p class="home-menu-desc">
          47都道府県を10の方言区画で色分けした日本地図です。東西方言の境界線や県ごとの言葉をゆったり確認できます。
        </p>
        <button type="button" class="btn-primary home-menu-btn" data-nav="map">
          マップを開く →
        </button>
      </article>

      <article class="card home-menu-card is-checker">
        <div class="home-menu-icon" aria-hidden="true">🔍</div>
        <h2 class="home-menu-title">方言判定・類似検索</h2>
        <p class="home-menu-desc">
          気になる言葉やセリフを入力すると「どこの方言か」「どこの方言と似ているか」を自動で分析して表示します。
        </p>
        <button type="button" class="btn-primary home-menu-btn" data-nav="checker">
          言葉を調べる →
        </button>
      </article>

      <article class="card home-menu-card is-dict">
        <div class="home-menu-icon" aria-hidden="true">📖</div>
        <h2 class="home-menu-title">方言図鑑</h2>
        <p class="home-menu-desc">
          キーワード・都道府県・カテゴリ別に方言を探せる図鑑です。音声読み上げや「覚えた！」チェックで進捗を残せます。
        </p>
        <button type="button" class="btn-primary home-menu-btn" data-nav="dictionary">
          図鑑を見る →
        </button>
      </article>

      <article class="card home-menu-card is-quiz">
        <div class="home-menu-icon" aria-hidden="true">🎯</div>
        <h2 class="home-menu-title">4択クイズ</h2>
        <p class="home-menu-desc">
          意味当て・地域当て・都道府県当ての3モードに対応。図鑑に登録されている方言から自動で問題を作成します。
        </p>
        <button type="button" class="btn-primary home-menu-btn" data-nav="quiz">
          クイズに挑戦 →
        </button>
      </article>
    </div>

    <!-- 下段：今日のピックアップ方言 + データ追加・連携案内 -->
    <div class="home-bottom-grid">
      <article class="card home-pickup-card">
        <div class="pickup-header">
          <div>
            <h2 class="section-title">今日のおすすめ方言</h2>
            <p class="section-subtitle">毎回ランダムに1語ピックアップします</p>
          </div>
          <button type="button" id="pickup-shuffle-btn" class="btn-secondary" style="flex:0 0 auto;min-width:auto;">
            🎲 別の方言を見る
          </button>
        </div>

        ${
          pickup
            ? `<div class="pickup-word-box">
                <div class="pickup-top-tags">
                  ${
                    pickupRegion
                      ? `<span class="dict-region-tag" style="background-color:${pickupRegion.color};border-color:${pickupRegion.activeColor}">${escapeHtml(pickupRegion.name)}</span>`
                      : ""
                  }
                  <span class="category-tag">${escapeHtml(pickup.prefecture)}</span>
                  ${
                    pickupCat
                      ? `<span class="category-tag">${escapeHtml(pickupCat.name)}</span>`
                      : ""
                  }
                </div>
                <div class="pickup-word-row">
                  <div class="pickup-word">${escapeHtml(pickup.word)}</div>
                  ${
                    canSpeak
                      ? `<button type="button" class="icon-action-btn" data-speak="${escapeHtml(pickup.example)}">🔊 例文を聞く</button>`
                      : ""
                  }
                </div>
                <div class="pickup-meaning">意味：${escapeHtml(pickup.meaning)}</div>
                <div class="pickup-example">例：「${escapeHtml(pickup.example)}」</div>
              </div>`
            : ""
        }
      </article>

      <article class="card home-manage-card">
        <div>
          <h2 class="section-title">方言を増やす・外部連携</h2>
          <p class="section-subtitle">自分だけのオリジナル方言集に育てられます</p>
        </div>
        <ul class="manage-banner-list">
          <li><strong>1語ずつ追加</strong>：知っている地元の方言をフォームから登録</li>
          <li><strong>CSV / JSON 一括取込</strong>：Excel等で作った表を一気に読み込み</li>
          <li><strong>Googleスプレッドシート / GitHub連携</strong>：外部URLから自動取得</li>
        </ul>
        <button type="button" class="btn-secondary" data-nav="manage">
          データ追加・連携画面へ →
        </button>
      </article>
    </div>
  `;
}

/* ============================================================
   5. 方言マップ & 詳細パネルの描画
   ============================================================ */

const PADDING = 18;
const TILE_W = 40;
const TILE_H = 34;
const GAP = 5;
const SVG_WIDTH = PADDING * 2 + 14 * TILE_W + 13 * GAP;
const SVG_HEIGHT = PADDING * 2 + 13 * TILE_H + 12 * GAP;

function gridX(col) {
  return PADDING + col * (TILE_W + GAP) - GAP / 2;
}
function gridY(row) {
  return PADDING + row * (TILE_H + GAP) - GAP / 2;
}

const EAST_WEST_BOUNDARY_POINTS = [
  `${gridX(10)},${gridY(4) - 10}`,
  `${gridX(10)},${gridY(6)}`,
  `${gridX(8)},${gridY(6)}`,
  `${gridX(8)},${gridY(7)}`,
  `${gridX(9)},${gridY(7)}`,
  `${gridX(9)},${gridY(10) + 6}`,
].join(" ");

function updateMapStatusBar() {
  const bar = document.getElementById("map-status-bar");
  const hoveredPref = PREFECTURES.find((p) => p.code === state.hoveredPrefCode);
  if (hoveredPref) {
    const region = REGION_BY_ID[hoveredPref.regionId];
    bar.innerHTML = `<strong>${escapeHtml(hoveredPref.name)}</strong> は <strong style="color:${region.activeColor}">${escapeHtml(region.name)}</strong> エリアです（クリックで右側に方言を表示）`;
  } else {
    bar.textContent =
      "地図上の気になる県をクリックして、言葉の特徴を比べてみましょう";
  }
}

function renderMap() {
  const boundaryBtn = document.getElementById("boundary-toggle-btn");
  boundaryBtn.classList.toggle("is-on", state.showBoundary);

  const filterBar = document.getElementById("macro-filter-bar");
  let filterHtml = `
    <button type="button" class="macro-chip ${state.macroFilter === "all" ? "is-active" : ""}" data-macro="all">
      すべて表示
    </button>
  `;
  for (const group of MACRO_GROUPS) {
    const activeClass = state.macroFilter === group.id ? "is-active" : "";
    filterHtml += `
      <button type="button" class="macro-chip ${activeClass}" data-macro="${group.id}">
        <span class="color-dot" style="background-color:${group.badgeColor}"></span>
        ${escapeHtml(group.name)}
      </button>
    `;
  }
  filterBar.innerHTML = filterHtml;

  const descBox = document.getElementById("macro-description-box");
  const activeMacro = MACRO_GROUPS.find((m) => m.id === state.macroFilter);
  if (activeMacro) {
    descBox.hidden = false;
    descBox.innerHTML = `<strong>${escapeHtml(activeMacro.name)}：</strong>${escapeHtml(activeMacro.description)}`;
  } else {
    descBox.hidden = true;
  }

  const svg = document.getElementById("japan-map");
  svg.setAttribute("viewBox", `0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`);

  let svgContent = `
    <rect x="${PADDING - 6}" y="${PADDING + 12 * (TILE_H + GAP) - 18}"
      width="${TILE_W + 38}" height="${TILE_H + 26}" rx="8"
      fill="#F8FAFC" fill-opacity="0.8" stroke="#94A3B8" stroke-width="1.5" stroke-dasharray="4 4" />
    <text x="${PADDING - 2}" y="${PADDING + 12 * (TILE_H + GAP) - 6}" class="inset-label">南西諸島</text>
  `;

  for (const pref of PREFECTURES) {
    const region = REGION_BY_ID[pref.regionId];
    const x = PADDING + pref.col * (TILE_W + GAP);
    const y = PADDING + pref.row * (TILE_H + GAP);
    const w = pref.colSpan * TILE_W + (pref.colSpan - 1) * GAP;
    const h = pref.rowSpan * TILE_H + (pref.rowSpan - 1) * GAP;

    const isRegionSelected = state.selectedRegionId === pref.regionId;
    const isPrefSelected = state.selectedPrefecture === pref.name;
    const isHovered = state.hoveredPrefCode === pref.code;
    const matchesMacro =
      state.macroFilter === "all" || region.macroGroup === state.macroFilter;

    const highlighted = isPrefSelected || isRegionSelected || isHovered;
    const fillColor = highlighted ? region.activeColor : region.color;
    const textColor = highlighted ? "#FFFFFF" : "#1E293B";
    const strokeColor = isPrefSelected
      ? "#0F172A"
      : isRegionSelected
      ? "#334155"
      : "#FFFFFF";
    const strokeWidth = isPrefSelected ? 3 : isRegionSelected ? 1.8 : 1.5;

    svgContent += `
      <g class="pref-tile-group" data-code="${pref.code}" style="opacity:${matchesMacro ? 1 : 0.25}" role="button" tabindex="0" aria-label="${escapeHtml(pref.name)}（${escapeHtml(region.name)}）">
        <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6"
          fill="${fillColor}" stroke="${strokeColor}" stroke-width="${strokeWidth}" />
        <text x="${x + w / 2}" y="${y + h / 2}" text-anchor="middle" dominant-baseline="central"
          fill="${textColor}" class="pref-tile-label">${escapeHtml(pref.shortName)}</text>
      </g>
    `;
  }

  if (state.showBoundary) {
    svgContent += `
      <g class="boundary-overlay">
        <polyline points="${EAST_WEST_BOUNDARY_POINTS}" fill="none" stroke="#0F172A"
          stroke-width="2.5" stroke-dasharray="6 4" stroke-linecap="round" stroke-linejoin="round" />
        <rect x="${gridX(9) - 66}" y="${gridY(10) + 12}" width="132" height="20" rx="10" fill="#0F172A" />
        <text x="${gridX(9)}" y="${gridY(10) + 22}" text-anchor="middle" dominant-baseline="central"
          fill="#FFFFFF" class="boundary-tag-text">糸魚川〜浜名湖ライン</text>
      </g>
    `;
  }

  svg.innerHTML = svgContent;
  updateMapStatusBar();

  const legendGrid = document.getElementById("legend-grid");
  legendGrid.innerHTML = DIALECT_REGIONS.map((region) => {
    const isSelected = state.selectedRegionId === region.id;
    const matchesMacro =
      state.macroFilter === "all" || region.macroGroup === state.macroFilter;
    const swatchColor = isSelected ? region.activeColor : region.color;
    return `
      <button type="button" class="legend-item ${isSelected ? "is-selected" : ""}"
        style="opacity:${matchesMacro ? 1 : 0.45}" data-region-id="${region.id}">
        <span class="legend-swatch" style="background-color:${swatchColor};border-color:${region.activeColor}"></span>
        <span>${escapeHtml(region.shortName)}</span>
      </button>
    `;
  }).join("");
}

function renderRegionDetail() {
  const panel = document.getElementById("region-detail");
  const allWords = getAllWords();
  const region = REGION_BY_ID[state.selectedRegionId] || DIALECT_REGIONS[0];
  const macroGroup = MACRO_GROUPS.find((m) => m.id === region.macroGroup);
  const regionPrefs = PREFECTURES.filter((p) => p.regionId === region.id);
  const regionWords = allWords.filter((w) => w.regionId === region.id);
  const prefWords = state.selectedPrefecture
    ? regionWords.filter((w) => w.prefecture.includes(state.selectedPrefecture))
    : [];

  // 県が選ばれているときは「この県のみ」か「区画全体」かを切り替えられる
  const showOnlyPref =
    state.selectedPrefecture &&
    state.detailScopeMode === "pref" &&
    prefWords.length > 0;
  const displayWords = showOnlyPref ? prefWords : regionWords;

  const canSpeak = isSpeechSupported();

  const prefChipsHtml = regionPrefs
    .map((p) => {
      const isSelected = state.selectedPrefecture === p.name;
      return `<button type="button" class="pref-chip ${isSelected ? "is-selected" : ""}" data-pref-name="${escapeHtml(p.name)}">${escapeHtml(p.name)}</button>`;
    })
    .join("");

  const wordsHtml = displayWords
    .map((item) => {
      const isChecked = state.checkedWordIds.includes(item.id);
      const isHighlighted =
        state.selectedPrefecture &&
        item.prefecture.includes(state.selectedPrefecture);
      const cat = CATEGORY_BY_ID[item.category];

      return `
        <article class="word-preview-card ${isHighlighted ? "is-highlighted" : ""}">
          <div class="word-card-top">
            <div>
              <div class="word-main-row">
                <span class="word-text">${escapeHtml(item.word)}</span>
                ${
                  item.word !== item.reading
                    ? `<span class="word-reading">（${escapeHtml(item.reading)}）</span>`
                    : ""
                }
              </div>
              <div class="word-pref-label">
                ${escapeHtml(item.prefecture)}
                ${cat ? `・${escapeHtml(cat.name)}` : ""}
              </div>
            </div>
            <div class="word-card-actions">
              ${
                canSpeak
                  ? `<button type="button" class="icon-action-btn" data-speak="${escapeHtml(item.example)}" title="例文を音声で聞く">🔊 聞く</button>`
                  : ""
              }
              <button type="button" class="check-btn ${isChecked ? "is-checked" : ""}" data-check-word="${escapeHtml(item.id)}">
                ${isChecked ? "✓ 覚えた" : "覚えた！"}
              </button>
            </div>
          </div>
          <div class="word-meaning">意味：${escapeHtml(item.meaning)}</div>
          <div class="word-example">
            <div>例：「${escapeHtml(item.example)}」</div>
            <div class="word-example-meaning">訳：${escapeHtml(item.exampleMeaning)}</div>
          </div>
        </article>
      `;
    })
    .join("");

  // 情報過多を防ぐため、右側パネル内も「方言リスト」と「特徴・豆知識」の2タブに整理
  const subtabBody =
    state.detailSubTab === "words"
      ? `
        <div class="pref-chips-section">
          <div class="sub-heading">都道府県で絞り込む（クリックで切替）</div>
          <div class="pref-chips">${prefChipsHtml}</div>
        </div>

        ${
          state.selectedPrefecture
            ? `<div class="scope-toggle-row">
                <button type="button" class="status-pill ${showOnlyPref ? "is-active" : ""}" data-detail-scope="pref">
                  ${escapeHtml(state.selectedPrefecture)}のみ（${prefWords.length}語）
                </button>
                <button type="button" class="status-pill ${!showOnlyPref ? "is-active" : ""}" data-detail-scope="region">
                  ${escapeHtml(region.shortName)}エリア全体（${regionWords.length}語）
                </button>
              </div>`
            : ""
        }

        <div class="word-preview-list">${wordsHtml}</div>
      `
      : `
        <p class="detail-summary">${escapeHtml(region.summary)}</p>
        <div class="detail-meta-box">
          <div class="meta-row">
            <span class="meta-label">アクセント</span>
            <span class="meta-value">${escapeHtml(region.accentType)}</span>
          </div>
          <div class="meta-row">
            <span class="meta-label">よく使われる語尾</span>
            <div class="ending-chips">
              ${region.endingExamples.map((e) => `<span class="ending-chip">${escapeHtml(e)}</span>`).join("")}
            </div>
          </div>
        </div>
        <div class="trivia-box"><strong>豆知識：</strong>${escapeHtml(region.trivia)}</div>
      `;

  panel.innerHTML = `
    <div class="detail-header">
      <div class="detail-badges">
        ${
          macroGroup
            ? `<span class="macro-badge" style="background-color:${macroGroup.badgeColor}">${escapeHtml(macroGroup.name)}</span>`
            : ""
        }
        <span class="region-color-pill" style="background-color:${region.color};border-color:${region.activeColor}">方言区画</span>
      </div>
      <h2 class="detail-title">
        ${escapeHtml(region.name)}
        ${
          state.selectedPrefecture
            ? `<span class="selected-pref-tag"> / ${escapeHtml(state.selectedPrefecture)}</span>`
            : ""
        }
      </h2>
    </div>

    <div class="detail-subtabs" role="tablist">
      <button type="button" class="detail-subtab-btn ${state.detailSubTab === "words" ? "is-active" : ""}" data-detail-tab="words">
        方言リスト（${displayWords.length}語）
      </button>
      <button type="button" class="detail-subtab-btn ${state.detailSubTab === "info" ? "is-active" : ""}" data-detail-tab="info">
        特徴・豆知識
      </button>
    </div>

    ${subtabBody}

    <div class="detail-cta-row">
      <button type="button" class="btn-secondary" data-open-dict="${region.id}">この地域を図鑑で見る</button>
      <button type="button" class="btn-primary" data-start-quiz="${region.id}">この地域でクイズに挑戦</button>
    </div>
  `;
}

/* ============================================================
   6. 方言図鑑の描画（ページ分割・都道府県/カテゴリ対応）
   ============================================================ */

function populateDictionarySelects() {
  const allWords = getAllWords();
  const regionSelect = document.getElementById("region-select");
  regionSelect.innerHTML = [
    `<option value="all">すべての地域（${allWords.length}語）</option>`,
    ...DIALECT_REGIONS.map(
      (r) => `<option value="${r.id}">${escapeHtml(r.name)}</option>`
    ),
  ].join("");

  const prefSelect = document.getElementById("pref-select");
  prefSelect.innerHTML = [
    `<option value="all">すべての都道府県</option>`,
    ...PREFECTURES.map(
      (p) => `<option value="${escapeHtml(p.name)}">${escapeHtml(p.name)}</option>`
    ),
  ].join("");

  const catSelect = document.getElementById("category-select");
  catSelect.innerHTML = [
    `<option value="all">すべてのカテゴリ</option>`,
    ...WORD_CATEGORIES.map(
      (c) => `<option value="${c.id}">${escapeHtml(c.name)}</option>`
    ),
  ].join("");
}

function renderDictionary() {
  populateDictionarySelects();
  const allWords = getAllWords();
  const total = allWords.length;
  const checkedCount = state.checkedWordIds.filter((id) =>
    allWords.some((w) => w.id === id)
  ).length;
  const percent = total > 0 ? Math.round((checkedCount / total) * 100) : 0;

  document.getElementById("dict-progress-count").textContent =
    `${checkedCount} / ${total} 語チェック済み`;
  document.getElementById("dict-progress-percent").textContent = `${percent}%`;
  document.getElementById("dict-progress-fill").style.width = `${percent}%`;

  document.getElementById("dialect-search").value = state.dictSearch;
  document.getElementById("region-select").value = state.dictRegion;
  document.getElementById("pref-select").value = state.dictPref;
  document.getElementById("category-select").value = state.dictCategory;
  document.querySelectorAll("#status-pills .status-pill").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.status === state.dictStatus);
  });

  const query = state.dictSearch.trim().toLowerCase();
  const filteredWords = allWords.filter((item) => {
    if (state.dictRegion !== "all" && item.regionId !== state.dictRegion) {
      return false;
    }
    if (state.dictPref !== "all" && !item.prefecture.includes(state.dictPref)) {
      return false;
    }
    if (state.dictCategory !== "all" && item.category !== state.dictCategory) {
      return false;
    }
    const isChecked = state.checkedWordIds.includes(item.id);
    if (state.dictStatus === "checked" && !isChecked) return false;
    if (state.dictStatus === "unchecked" && isChecked) return false;
    if (query !== "") {
      const target =
        `${item.word} ${item.reading} ${item.meaning} ${item.prefecture} ${item.note}`.toLowerCase();
      if (!target.includes(query)) return false;
    }
    return true;
  });

  document.getElementById("result-count-num").textContent = String(
    filteredWords.length
  );
  const hasFilter =
    state.dictSearch !== "" ||
    state.dictRegion !== "all" ||
    state.dictPref !== "all" ||
    state.dictCategory !== "all" ||
    state.dictStatus !== "all";
  document.getElementById("dict-reset-btn").hidden = !hasFilter;

  const totalPages = Math.max(
    1,
    Math.ceil(filteredWords.length / DICT_PAGE_SIZE)
  );
  if (state.dictPage > totalPages) state.dictPage = totalPages;
  const startIdx = (state.dictPage - 1) * DICT_PAGE_SIZE;
  const pageWords = filteredWords.slice(startIdx, startIdx + DICT_PAGE_SIZE);

  const grid = document.getElementById("dictionary-grid");
  const pagination = document.getElementById("dict-pagination");

  if (filteredWords.length === 0) {
    grid.innerHTML = `
      <div class="card empty-state" style="grid-column: 1 / -1;">
        <p>条件に一致する方言が見つかりませんでした。</p>
        <p class="empty-sub">検索キーワードや地域の絞り込みを変更してみてください。</p>
      </div>
    `;
    pagination.innerHTML = "";
    return;
  }

  const canSpeak = isSpeechSupported();
  grid.innerHTML = pageWords
    .map((item) => {
      const region = REGION_BY_ID[item.regionId];
      const cat = CATEGORY_BY_ID[item.category];
      const isChecked = state.checkedWordIds.includes(item.id);
      const searchUrl = `https://www.google.com/search?q=${encodeURIComponent(
        `${item.word} ${item.prefecture} 方言`
      )}`;

      return `
        <article class="card dictionary-card ${isChecked ? "is-checked-card" : ""}">
          <div class="dict-card-header">
            <div class="dict-tags-group">
              ${
                region
                  ? `<span class="dict-region-tag" style="background-color:${region.color};border-color:${region.activeColor}">${escapeHtml(region.shortName)}</span>`
                  : ""
              }
              ${
                cat
                  ? `<span class="category-tag">${escapeHtml(cat.name)}</span>`
                  : ""
              }
            </div>
            <button type="button" class="check-btn ${isChecked ? "is-checked" : ""}" data-check-word="${escapeHtml(item.id)}">
              ${isChecked ? "✓ 覚えた" : "覚えた！"}
            </button>
          </div>
          <div class="dict-word-block">
            <h3 class="dict-word">${escapeHtml(item.word)}</h3>
            ${
              item.word !== item.reading
                ? `<span class="dict-reading">読み：${escapeHtml(item.reading)}</span>`
                : ""
            }
            <div class="dict-pref">${escapeHtml(item.prefecture)}</div>
          </div>
          <div class="dict-meaning-box">
            <span class="dict-meaning-label">標準語の意味</span>
            <p class="dict-meaning-text">${escapeHtml(item.meaning)}</p>
          </div>
          <div class="dict-example-box">
            <div class="dict-example-top">
              <span class="dict-example-label">例文</span>
              ${
                canSpeak
                  ? `<button type="button" class="icon-action-btn" data-speak="${escapeHtml(item.example)}">🔊 聞く</button>`
                  : ""
              }
            </div>
            <p class="dict-example-text">「${escapeHtml(item.example)}」</p>
            <p class="dict-example-meaning">訳：${escapeHtml(item.exampleMeaning)}</p>
          </div>
          <p class="dict-note">${escapeHtml(item.note)}</p>
          <div class="dict-card-footer">
            <a class="external-lookup-link" href="${searchUrl}" target="_blank" rel="noopener noreferrer">
              🔎 Webで詳しく調べる ↗
            </a>
          </div>
        </article>
      `;
    })
    .join("");

  if (totalPages > 1) {
    pagination.innerHTML = `
      <button type="button" class="btn-secondary" style="flex:0 0 auto;min-width:110px;" data-dict-page="${state.dictPage - 1}" ${state.dictPage <= 1 ? "disabled" : ""}>
        ← 前のページ
      </button>
      <span class="page-info-text">${state.dictPage} / ${totalPages} ページ</span>
      <button type="button" class="btn-secondary" style="flex:0 0 auto;min-width:110px;" data-dict-page="${state.dictPage + 1}" ${state.dictPage >= totalPages ? "disabled" : ""}>
        次のページ →
      </button>
    `;
  } else {
    pagination.innerHTML = "";
  }
}

/* ============================================================
   7. 4択クイズ（類義語重複ガード・3モード対応）
   ============================================================ */

function getQuizCandidates() {
  const allWords = getAllWords();
  const { mode, scope } = state.quiz;
  if (mode !== "meaning" || scope === "all") {
    return allWords;
  }
  if (scope.startsWith("region:")) {
    const regionId = scope.slice("region:".length);
    return allWords.filter((w) => w.regionId === regionId);
  }
  if (scope.startsWith("category:")) {
    const catId = scope.slice("category:".length);
    return allWords.filter((w) => w.category === catId);
  }
  return allWords;
}

function buildQuizQuestions() {
  const allWords = getAllWords();
  const { mode, questionCount } = state.quiz;
  const candidates = getQuizCandidates();
  const actualCount = Math.min(questionCount, candidates.length);
  const selectedWords = shuffleArray(candidates).slice(0, actualCount);

  return selectedWords.map((wordItem) => {
    const region = REGION_BY_ID[wordItem.regionId] || DIALECT_REGIONS[0];

    if (mode === "meaning") {
      const correctAnswer = wordItem.meaning;
      // 同じ意味・同じsynonymGroupの単語は不正解の選択肢に混ぜない
      const pool = shuffleArray(
        allWords.filter((other) => {
          if (other.meaning === correctAnswer) return false;
          if (
            wordItem.synonymGroup &&
            other.synonymGroup === wordItem.synonymGroup
          ) {
            return false;
          }
          return true;
        })
      );

      const wrongChoices = [];
      const usedGroups = new Set(
        wordItem.synonymGroup ? [wordItem.synonymGroup] : []
      );

      for (const candidate of pool) {
        if (wrongChoices.includes(candidate.meaning)) continue;
        if (candidate.synonymGroup && usedGroups.has(candidate.synonymGroup)) {
          continue;
        }
        wrongChoices.push(candidate.meaning);
        if (candidate.synonymGroup) usedGroups.add(candidate.synonymGroup);
        if (wrongChoices.length === 3) break;
      }

      return {
        wordItem,
        region,
        promptLabel: "この方言の意味として正しいものはどれ？",
        correctAnswer,
        choices: shuffleArray([correctAnswer, ...wrongChoices]),
      };
    }

    if (mode === "prefecture") {
      const correctAnswer = wordItem.prefecture;
      const wrongPrefs = shuffleArray(
        PREFECTURES.filter((p) => !wordItem.prefecture.includes(p.name))
      )
        .slice(0, 3)
        .map((p) => p.name);

      return {
        wordItem,
        region,
        promptLabel: "この方言が主に使われている都道府県はどれ？",
        correctAnswer,
        choices: shuffleArray([correctAnswer, ...wrongPrefs]),
      };
    }

    // region モード
    const correctAnswer = region.name;
    const wrongRegions = shuffleArray(
      DIALECT_REGIONS.filter((r) => r.id !== wordItem.regionId)
    )
      .slice(0, 3)
      .map((r) => r.name);

    return {
      wordItem,
      region,
      promptLabel: "この方言は主にどの方言区画で使われている？",
      correctAnswer,
      choices: shuffleArray([correctAnswer, ...wrongRegions]),
    };
  });
}

function getRankTitle(score, total) {
  const rate = total > 0 ? score / total : 0;
  if (rate === 1) return "全国方言マスター！";
  if (rate >= 0.8) return "方言博士レベル！";
  if (rate >= 0.5) return "方言トラベラー";
  return "方言ビギナー（図鑑で復習しよう！）";
}

function renderQuiz() {
  const container = document.getElementById("quiz-container");
  const qState = state.quiz;
  const allWords = getAllWords();

  if (qState.phase === "setup") {
    const candidates = getQuizCandidates();
    const availableCount = candidates.length;

    const scopeOptions = [
      `<option value="all" ${qState.scope === "all" ? "selected" : ""}>全国すべて（${allWords.length}語）</option>`,
      `<optgroup label="方言区画別">`,
      ...DIALECT_REGIONS.map((r) => {
        const count = allWords.filter((w) => w.regionId === r.id).length;
        const val = `region:${r.id}`;
        return `<option value="${val}" ${qState.scope === val ? "selected" : ""}>${escapeHtml(r.name)}（${count}語）</option>`;
      }),
      `</optgroup>`,
      `<optgroup label="カテゴリ別">`,
      ...WORD_CATEGORIES.map((c) => {
        const count = allWords.filter((w) => w.category === c.id).length;
        const val = `category:${c.id}`;
        return `<option value="${val}" ${qState.scope === val ? "selected" : ""}>${escapeHtml(c.name)}（${count}語）</option>`;
      }),
      `</optgroup>`,
    ].join("");

    container.innerHTML = `
      <div class="card quiz-setup-card">
        <h2 class="section-title">方言 4択クイズ</h2>
        <p class="section-subtitle">出題形式やエリアを選んでクイズに挑戦しましょう！（数字キー 1〜4 でも回答できます）</p>

        <div class="quiz-form-group">
          <span class="filter-label">1. クイズの形式</span>
          <div class="quiz-option-row">
            <button type="button" class="quiz-select-btn ${qState.mode === "meaning" ? "is-active" : ""}" data-quiz-mode="meaning">
              <strong>意味当てクイズ</strong>
              <span>方言から標準語の意味を当てる</span>
            </button>
            <button type="button" class="quiz-select-btn ${qState.mode === "region" ? "is-active" : ""}" data-quiz-mode="region">
              <strong>方言区画当て</strong>
              <span>10個の方言エリアから当てる</span>
            </button>
            <button type="button" class="quiz-select-btn ${qState.mode === "prefecture" ? "is-active" : ""}" data-quiz-mode="prefecture">
              <strong>都道府県当て</strong>
              <span>どの県の方言かを4択で当てる</span>
            </button>
          </div>
        </div>

        <div class="quiz-form-group">
          <label for="quiz-scope-select" class="filter-label">2. 出題エリア・ジャンル</label>
          ${
            qState.mode !== "meaning"
              ? `<div class="quiz-note-box">地域・都道府県当てクイズでは、全国の地域から比較できるよう自動的に「全国すべて」から出題されます。</div>`
              : `<select id="quiz-scope-select" class="select-input">${scopeOptions}</select>`
          }
        </div>

        <div class="quiz-form-group">
          <span class="filter-label">3. 問題数</span>
          <div class="status-pills">
            ${[5, 10, 20]
              .map(
                (num) => `
              <button type="button" class="status-pill ${qState.questionCount === num ? "is-active" : ""}" data-quiz-count="${num}">
                ${num}問${availableCount < num ? `（最大${availableCount}問）` : ""}
              </button>
            `
              )
              .join("")}
          </div>
        </div>

        <button type="button" id="quiz-start-btn" class="btn-primary quiz-start-btn">
          クイズを始める（${Math.min(qState.questionCount, availableCount)}問）
        </button>
      </div>
    `;
    return;
  }

  if (qState.phase === "playing") {
    const currentQ = qState.questions[qState.currentIndex];
    const isAnswered = qState.selectedChoice !== null;
    const isCorrect = qState.selectedChoice === currentQ.correctAnswer;
    const score = qState.answersLog.filter((item) => item.isCorrect).length;
    const isChecked = state.checkedWordIds.includes(currentQ.wordItem.id);

    const choicesHtml = currentQ.choices
      .map((choice, idx) => {
        let cls = "quiz-choice-btn";
        if (isAnswered) {
          if (choice === currentQ.correctAnswer) cls += " is-correct";
          else if (choice === qState.selectedChoice) cls += " is-wrong";
          else cls += " is-muted";
        }
        return `
          <button type="button" class="${cls}" data-choice-index="${idx}" ${isAnswered ? "disabled" : ""}>
            <span class="choice-number">${idx + 1}</span>
            <span class="choice-text">${escapeHtml(choice)}</span>
          </button>
        `;
      })
      .join("");

    container.innerHTML = `
      <div class="card quiz-play-card">
        <div class="quiz-progress-row">
          <span class="quiz-step-badge">第 ${qState.currentIndex + 1} 問 / ${qState.questions.length}</span>
          <span class="quiz-score-badge">現在の正解：${score} 問</span>
        </div>

        <div class="quiz-prompt-box">
          <p class="quiz-prompt-label">${escapeHtml(currentQ.promptLabel)}</p>
          <div class="quiz-target-word">${escapeHtml(currentQ.wordItem.word)}</div>
          ${
            currentQ.wordItem.word !== currentQ.wordItem.reading
              ? `<div class="quiz-target-reading">（読み：${escapeHtml(currentQ.wordItem.reading)}）</div>`
              : ""
          }
          ${
            qState.mode === "meaning"
              ? `<div class="quiz-region-hint">地域：${escapeHtml(currentQ.region.name)}（${escapeHtml(currentQ.wordItem.prefecture)}）</div>`
              : ""
          }
          ${
            !isAnswered
              ? `<div class="quiz-hint-area">
                  ${
                    qState.showHint
                      ? `<p class="quiz-hint-text">例文ヒント：「${escapeHtml(currentQ.wordItem.example)}」</p>`
                      : `<button type="button" id="quiz-hint-btn" class="link-reset-btn">💡 例文ヒントを見る</button>`
                  }
                </div>`
              : ""
          }
        </div>

        <div class="quiz-choices-grid">${choicesHtml}</div>

        ${
          isAnswered
            ? `<div class="quiz-feedback-box ${isCorrect ? "is-correct" : "is-wrong"}">
                <div class="feedback-headline">
                  ${isCorrect ? "⭕ 正解！" : "❌ 残念…"}
                  <span>正解は「<strong>${escapeHtml(currentQ.correctAnswer)}</strong>」</span>
                </div>
                <p class="feedback-detail">
                  <strong>${escapeHtml(currentQ.wordItem.word)}</strong>（${escapeHtml(currentQ.region.name)}・${escapeHtml(currentQ.wordItem.prefecture)}）：${escapeHtml(currentQ.wordItem.meaning)}
                </p>
                <p class="feedback-example">
                  例：「${escapeHtml(currentQ.wordItem.example)}」→ ${escapeHtml(currentQ.wordItem.exampleMeaning)}
                </p>
                <div class="feedback-actions">
                  <button type="button" class="check-btn ${isChecked ? "is-checked" : ""}" data-check-word="${escapeHtml(currentQ.wordItem.id)}">
                    ${isChecked ? "✓ 図鑑で覚えた済み" : "✓ 図鑑で覚えたにする"}
                  </button>
                  <button type="button" id="quiz-next-btn" class="btn-primary" style="flex:1;">
                    ${qState.currentIndex + 1 < qState.questions.length ? "次の問題へ（Enter） →" : "結果を見る →"}
                  </button>
                </div>
              </div>`
            : ""
        }
      </div>
    `;
    return;
  }

  // 結果画面
  const score = qState.answersLog.filter((item) => item.isCorrect).length;
  const reviewHtml = qState.answersLog
    .map(
      (entry, idx) => `
      <div class="review-item ${entry.isCorrect ? "is-correct" : "is-wrong"}">
        <div class="review-top">
          <span>${entry.isCorrect ? "⭕" : "❌"} 第${idx + 1}問：<strong>${escapeHtml(entry.question.wordItem.word)}</strong></span>
          <span class="review-region">${escapeHtml(entry.question.region.name)}・${escapeHtml(entry.question.wordItem.prefecture)}</span>
        </div>
        <div class="review-answers">
          正解：${escapeHtml(entry.question.correctAnswer)}
          ${!entry.isCorrect ? `（あなたの回答：${escapeHtml(entry.chosen)}）` : ""}
        </div>
      </div>
    `
    )
    .join("");

  container.innerHTML = `
    <div class="card quiz-result-card">
      <div class="result-hero">
        <div class="result-rank">${escapeHtml(getRankTitle(score, qState.questions.length))}</div>
        <div class="result-score-big">${score} <span>/ ${qState.questions.length} 問正解</span></div>
      </div>

      <div class="result-review-list">
        <h3 class="sub-heading">今回の振り返り</h3>
        ${reviewHtml}
      </div>

      <div class="detail-cta-row">
        <button type="button" id="quiz-to-setup-btn" class="btn-secondary">設定を変えてもう1回</button>
        <button type="button" id="quiz-retry-btn" class="btn-primary">同じ条件でもう1回</button>
        <button type="button" id="quiz-back-map-btn" class="btn-secondary">マップで確認する</button>
      </div>
    </div>
  `;
}

/* ============================================================
   8. 方言データ追加・外部連携画面（CSV / JSON / URL同期）
   ============================================================ */

/**
 * 文字列のCSVを1行ずつの配列に分解するシンプルなパーサーです。
 * ダブルクォート（"..."）で囲まれたカンマにも対応しています。
 */
function parseCsvText(csvText) {
  const cleaned = csvText.replace(/^\uFEFF/, ""); // UTF-8 BOMを除去
  const rows = [];
  let row = [];
  let cell = "";
  let inQuotes = false;

  for (let i = 0; i < cleaned.length; i += 1) {
    const ch = cleaned[i];
    const next = cleaned[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        cell += '"';
        i += 1;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        cell += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ",") {
      row.push(cell.trim());
      cell = "";
    } else if (ch === "\r" && next === "\n") {
      row.push(cell.trim());
      rows.push(row);
      row = [];
      cell = "";
      i += 1;
    } else if (ch === "\n" || ch === "\r") {
      row.push(cell.trim());
      rows.push(row);
      row = [];
      cell = "";
    } else {
      cell += ch;
    }
  }

  if (cell.length > 0 || row.length > 0) {
    row.push(cell.trim());
    rows.push(row);
  }

  return rows.filter((r) => r.some((v) => v !== ""));
}

/**
 * 取り込んだ1件のオブジェクト・行をアプリ標準の方言形式に整えます。
 */
function normalizeImportedWord(raw, index) {
  const word = String(raw.word || "").trim();
  const meaning = String(raw.meaning || "").trim();
  if (!word || !meaning) return null;

  const prefectureRaw = String(raw.prefecture || "東京都").trim();
  const prefMatch = PREFECTURES.find(
    (p) => p.name === prefectureRaw || p.shortName === prefectureRaw
  );
  const prefecture = prefMatch ? prefMatch.name : prefectureRaw;

  let regionId = String(raw.regionId || "").trim();
  if (!REGION_BY_ID[regionId]) {
    regionId = prefMatch ? prefMatch.regionId : "kanto";
  }

  const category = CATEGORY_BY_ID[raw.category] ? raw.category : "expression";

  return {
    id: String(raw.id || `ext-${Date.now()}-${index}`).trim(),
    word,
    reading: String(raw.reading || word).trim(),
    meaning,
    regionId,
    prefecture,
    category,
    synonymGroup: String(raw.synonymGroup || "").trim(),
    example: String(raw.example || `${word}を使って話してみよう。`).trim(),
    exampleMeaning: String(raw.exampleMeaning || meaning).trim(),
    note: String(raw.note || "ユーザー追加・外部連携データ").trim(),
  };
}

function parseExternalTextToWords(text) {
  const trimmed = text.trim();
  // JSON配列形式の場合
  if (trimmed.startsWith("[") || trimmed.startsWith("{")) {
    const parsed = JSON.parse(trimmed);
    const list = Array.isArray(parsed) ? parsed : parsed.words || [];
    return list
      .map((item, idx) => normalizeImportedWord(item, idx))
      .filter(Boolean);
  }

  // CSV形式の場合（1行目をヘッダーとして読み込む）
  const rows = parseCsvText(trimmed);
  if (rows.length < 2) return [];
  const headers = rows[0].map((h) => h.trim());
  const results = [];

  for (let i = 1; i < rows.length; i += 1) {
    const row = rows[i];
    const obj = {};
    headers.forEach((key, colIdx) => {
      obj[key] = row[colIdx] ?? "";
    });
    const normalized = normalizeImportedWord(obj, i);
    if (normalized) results.push(normalized);
  }
  return results;
}

function downloadTextFile(filename, content, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function downloadSampleCsv() {
  const csv = [
    "\uFEFFid,word,reading,meaning,prefecture,regionId,category,example,exampleMeaning,note",
    'custom-ex1,めんごい,めんごい,かわいい,山形県,tohoku,feeling,この子猫めんごいだろ？,この子猫かわいいでしょ？,サンプル行：1行目は消さずに2行目以降を増やしてください',
    'custom-ex2,めっちゃ,めっちゃ,とても・すごく,大阪府,kansai,expression,このたこ焼きめっちゃ美味しいで！,このたこ焼きとても美味しいよ！,ExcelやGoogleスプレッドシートで編集してCSV保存できます',
  ].join("\n");
  downloadTextFile("dialect-template.csv", csv, "text/csv;charset=utf-8");
}

function exportWordsAsJson(words, filename) {
  downloadTextFile(
    filename,
    JSON.stringify(words, null, 2),
    "application/json;charset=utf-8"
  );
}

async function syncFromExternalUrl(silent = false) {
  const url = state.syncUrl.trim();
  if (!url) {
    if (!silent) {
      state.manageMessage = {
        type: "error",
        text: "連携する CSV または JSON のURLを入力してください。",
      };
      renderManage();
    }
    return;
  }

  try {
    const res = await fetch(url);
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }
    const text = await res.text();
    const imported = parseExternalTextToWords(text);
    if (imported.length === 0) {
      throw new Error("有効な方言データが見つかりませんでした。");
    }

    state.syncedWords = imported;
    saveJsonStorage(STORAGE_KEYS.syncedWords, state.syncedWords);
    state.manageMessage = {
      type: "success",
      text: `外部URLから ${imported.length} 語の方言データを同期しました！`,
    };
  } catch (err) {
    if (!silent) {
      state.manageMessage = {
        type: "error",
        text: `読み込みに失敗しました（${err.message}）。公開設定（CORS）やURLの形式を確認してください。`,
      };
    }
  }

  renderHeader();
  if (state.activeTab === "home") renderHome();
  if (state.activeTab === "dictionary") renderDictionary();
  if (state.activeTab === "manage") renderManage();
}

function renderManage() {
  const container = document.getElementById("manage-container");
  const prefOptions = PREFECTURES.map(
    (p) => `<option value="${escapeHtml(p.name)}">${escapeHtml(p.name)}</option>`
  ).join("");
  const catOptions = WORD_CATEGORIES.map(
    (c) => `<option value="${c.id}">${escapeHtml(c.name)}</option>`
  ).join("");

  let bodyHtml = "";

  if (state.manageSubTab === "manual") {
    bodyHtml = `
      <form id="manual-add-form" class="manage-form-grid">
        <div class="filter-group">
          <label for="add-word" class="filter-label">方言（必須）</label>
          <input id="add-word" type="text" class="text-input" value="${escapeHtml(state.checkerPrefillForAdd)}" placeholder="例：めっちゃ" required />
        </div>
        <div class="filter-group">
          <label for="add-reading" class="filter-label">読み（ひらがな）</label>
          <input id="add-reading" type="text" class="text-input" placeholder="例：めっちゃ" />
        </div>
        <div class="filter-group">
          <label for="add-meaning" class="filter-label">標準語の意味（必須）</label>
          <input id="add-meaning" type="text" class="text-input" placeholder="例：とても・非常に" required />
        </div>
        <div class="filter-group">
          <label for="add-pref" class="filter-label">都道府県</label>
          <select id="add-pref" class="select-input">${prefOptions}</select>
        </div>
        <div class="filter-group">
          <label for="add-cat" class="filter-label">カテゴリ</label>
          <select id="add-cat" class="select-input">${catOptions}</select>
        </div>
        <div class="filter-group">
          <label for="add-example" class="filter-label">例文</label>
          <input id="add-example" type="text" class="text-input" placeholder="例：このたこ焼き、めっちゃ美味しいわ！" />
        </div>
        <div class="filter-group manage-full-col">
          <label for="add-example-meaning" class="filter-label">例文の標準語訳</label>
          <input id="add-example-meaning" type="text" class="text-input" placeholder="例：このたこ焼き、とても美味しいよ！" />
        </div>
        <div class="filter-group manage-full-col">
          <label for="add-note" class="filter-label">豆知識・メモ</label>
          <input id="add-note" type="text" class="text-input" placeholder="例：関西を中心に全国で使われている強調表現です。" />
        </div>
        <div class="manage-full-col">
          <button type="submit" class="btn-primary" style="width:100%;">この方言を図鑑・マップ・クイズに追加する</button>
        </div>
      </form>
    `;
  } else if (state.manageSubTab === "file") {
    bodyHtml = `
      <div class="guide-box">
        <strong>Excel やスプレッドシートで作った方言リストをまとめて取り込めます：</strong>
        <ol>
          <li>下の「サンプルCSVをダウンロード」で雛形を取得します。</li>
          <li>Excel や Googleスプレッドシートで行を増やして保存します（CSV UTF-8 または JSON）。</li>
          <li>「ファイルを選択して取り込む」から読み込むと、マップ・図鑑・クイズすべてに即座に反映されます。</li>
        </ol>
      </div>

      <div class="file-action-row">
        <button type="button" id="download-sample-csv-btn" class="btn-secondary">
          📄 サンプルCSVをダウンロード
        </button>
        <label class="btn-primary" style="cursor:pointer;display:inline-flex;align-items:center;justify-content:center;">
          📥 CSV / JSON ファイルを取り込む
          <input id="import-file-input" type="file" accept=".csv,.json,text/csv,application/json" hidden />
        </label>
      </div>

      <div class="file-action-row">
        <button type="button" id="export-custom-json-btn" class="btn-secondary">
          💾 追加した方言をJSONで書き出す（${state.customWords.length}語）
        </button>
        <button type="button" id="export-all-json-btn" class="btn-secondary">
          📦 全データをJSONで書き出す（${getAllWords().length}語）
        </button>
      </div>
    `;
  } else {
    bodyHtml = `
      <div class="guide-box">
        <strong>Googleスプレッドシートや GitHub の外部データと自動連携する方法：</strong>
        <ol>
          <li>Googleスプレッドシートで「ファイル → 共有 → ウェブに公開 → カンマ区切り形式（.csv）」を選び、URLをコピーします。</li>
          <li>または、GitHub リポジトリ上の Raw JSON / CSV の URL を用意します。</li>
          <li>下の欄に URL を貼り付けて「今すぐ読み込む」を押すと、スプレッドシートを更新するだけでアプリの内容も増やせます。</li>
        </ol>
      </div>

      <div class="quiz-form-group">
        <label for="sync-url-input" class="filter-label">外部データ URL（CSV または JSON）</label>
        <input id="sync-url-input" type="url" class="text-input"
          value="${escapeHtml(state.syncUrl)}"
          placeholder="https://docs.google.com/spreadsheets/d/.../pub?output=csv" />
        <label class="checkbox-row">
          <input id="auto-sync-checkbox" type="checkbox" ${state.autoSync ? "checked" : ""} />
          アプリを開いたときに毎回自動で最新データを読み込む
        </label>
      </div>

      <div class="file-action-row">
        <button type="button" id="sync-now-btn" class="btn-primary">
          🔄 URLを保存して今すぐ読み込む
        </button>
      </div>
    `;
  }

  const extraWords = [
    ...state.customWords.map((w) => ({ ...w, sourceLabel: "ローカル追加" })),
    ...state.syncedWords.map((w) => ({ ...w, sourceLabel: "外部URL同期" })),
  ];

  const extraListHtml =
    extraWords.length === 0
      ? `<p class="empty-sub" style="margin-top:8px;">まだユーザー追加・連携データはありません。</p>`
      : `<div class="custom-words-list">
          ${extraWords
            .map(
              (item) => `
            <div class="custom-word-row">
              <div>
                <strong>${escapeHtml(item.word)}</strong>（${escapeHtml(item.prefecture)}）
                <span class="category-tag">${escapeHtml(item.sourceLabel)}</span>
                <div class="word-pref-label">意味：${escapeHtml(item.meaning)}</div>
              </div>
              ${
                item.sourceLabel === "ローカル追加"
                  ? `<button type="button" class="btn-danger-outline" style="flex:0 0 auto;min-width:auto;padding:6px 12px;" data-delete-custom="${escapeHtml(item.id)}">削除</button>`
                  : ""
              }
            </div>
          `
            )
            .join("")}
        </div>`;

  container.innerHTML = `
    <div class="manage-container-inner">
      <div class="card manage-card">
        <h2 class="section-title">方言データの追加・外部連携</h2>
        <p class="section-subtitle">
          標準収録の${DEFAULT_DIALECT_WORDS.length}語に加えて、自分の言葉や外部リストを取り込めます。
        </p>

        <div class="manage-subtabs" role="tablist">
          <button type="button" class="manage-subtab ${state.manageSubTab === "manual" ? "is-active" : ""}" data-manage-tab="manual">
            ✏️ 1語ずつ追加
          </button>
          <button type="button" class="manage-subtab ${state.manageSubTab === "file" ? "is-active" : ""}" data-manage-tab="file">
            📁 CSV・JSON 一括取込
          </button>
          <button type="button" class="manage-subtab ${state.manageSubTab === "url" ? "is-active" : ""}" data-manage-tab="url">
            🌐 外部URL（スプレッドシート等）連携
          </button>
        </div>

        ${bodyHtml}

        ${
          state.manageMessage
            ? `<div class="status-banner ${state.manageMessage.type === "error" ? "is-error" : "is-success"}">${escapeHtml(state.manageMessage.text)}</div>`
            : ""
        }
      </div>

      <div class="card manage-card">
        <div class="dictionary-hero-top">
          <div>
            <h3 class="section-title" style="font-size:1.1rem;">追加・連携中の方言（${extraWords.length}語）</h3>
          </div>
          ${
            extraWords.length > 0
              ? `<button type="button" id="reset-extra-words-btn" class="btn-danger-outline" style="flex:0 0 auto;min-width:auto;">追加・同期データをリセット</button>`
              : ""
          }
        </div>
        ${extraListHtml}
      </div>
    </div>
  `;
}

/* ============================================================
   8.5 方言判定・類似検索（どこの方言？何に似ている？）
   ============================================================ */

/**
 * カタカナをひらがなに統一し、記号や空白を取り除く前処理関数です。
 * 例：「ナマら！」→「なまら」
 */
function normalizeKana(text) {
  return String(text || "")
    .trim()
    .replace(/[\u30a1-\u30f6]/g, (ch) =>
      String.fromCharCode(ch.charCodeAt(0) - 0x60)
    )
    .replace(/[〜～・、。！？「」『』()（）\s]/g, "")
    .toLowerCase();
}

/**
 * 濁点・半濁点・小文字・伸ばし棒をゆるく統一した「音の比較用文字列」を作ります。
 * 例：「めんごい」→「めんこい」、「おっかねえ」→「おつかねえ」
 * これにより、地域ごとの発音や表記の揺れがあっても似ている言葉を見つけられます。
 */
function toFuzzyKana(text) {
  const dakutenMap = {
    が: "か", ぎ: "き", ぐ: "く", げ: "け", ご: "こ",
    ざ: "さ", じ: "し", ず: "す", ぜ: "せ", ぞ: "そ",
    だ: "た", ぢ: "ち", づ: "つ", で: "て", ど: "と",
    ば: "は", び: "ひ", ぶ: "ふ", べ: "へ", ぼ: "ほ",
    ぱ: "は", ぴ: "ひ", ぷ: "ふ", ぺ: "へ", ぽ: "ほ",
    ゔ: "う",
    ぁ: "あ", ぃ: "い", ぅ: "う", ぇ: "え", ぉ: "お",
    ゃ: "や", ゅ: "ゆ", ょ: "よ", っ: "つ", ゎ: "わ",
  };
  return normalizeKana(text)
    .replace(/ー/g, "")
    .split("")
    .map((ch) => dakutenMap[ch] || ch)
    .join("");
}

/**
 * 2つの文字列が何文字違いかを計算します（レーベンシュタイン距離）。
 */
function levenshteinDistance(a, b) {
  if (a === b) return 0;
  if (a.length === 0) return b.length;
  if (b.length === 0) return a.length;

  const dp = Array.from({ length: a.length + 1 }, () =>
    new Array(b.length + 1).fill(0)
  );
  for (let i = 0; i <= a.length; i += 1) dp[i][0] = i;
  for (let j = 0; j <= b.length; j += 1) dp[0][j] = j;

  for (let i = 1; i <= a.length; i += 1) {
    for (let j = 1; j <= b.length; j += 1) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,      // 削除
        dp[i][j - 1] + 1,      // 挿入
        dp[i - 1][j - 1] + cost // 置換
      );
    }
  }
  return dp[a.length][b.length];
}

/**
 * 2文字ずつのペア（バイグラム）がどれくらい共通しているかを 0〜1 で返します。
 */
function bigramSimilarity(a, b) {
  if (a.length < 2 || b.length < 2) return a === b ? 1 : 0;
  const setA = new Set();
  const setB = new Set();
  for (let i = 0; i < a.length - 1; i += 1) setA.add(a.slice(i, i + 2));
  for (let i = 0; i < b.length - 1; i += 1) setB.add(b.slice(i, i + 2));
  let overlap = 0;
  for (const bg of setA) {
    if (setB.has(bg)) overlap += 1;
  }
  return (2 * overlap) / (setA.size + setB.size);
}

/**
 * 入力された言葉と1つの登録方言との「類似度（0〜100%）」と一致理由を計算します。
 */
function computeWordSimilarity(inputNorm, inputFuzzy, wordItem) {
  const candidates = [
    { norm: normalizeKana(wordItem.word), fuzzy: toFuzzyKana(wordItem.word) },
    { norm: normalizeKana(wordItem.reading), fuzzy: toFuzzyKana(wordItem.reading) },
  ];

  let best = null;
  for (const target of candidates) {
    if (!target.norm) continue;

    let result = null;
    if (inputNorm === target.norm) {
      result = { score: 100, reason: "完全一致" };
    } else if (inputFuzzy === target.fuzzy) {
      result = { score: 94, reason: "発音・濁音違いでほぼ一致" };
    } else if (
      inputNorm.length >= 2 &&
      target.norm.length >= 2 &&
      (inputNorm.includes(target.norm) || target.norm.includes(inputNorm))
    ) {
      const ratio =
        Math.min(inputNorm.length, target.norm.length) /
        Math.max(inputNorm.length, target.norm.length);
      const score = Math.round(80 + ratio * 14);
      const reason =
        inputNorm.length > target.norm.length ? "文中に含まれる方言" : "一部一致";
      result = { score, reason };
    } else if (
      inputFuzzy.length >= 2 &&
      target.fuzzy.length >= 2 &&
      (inputFuzzy.includes(target.fuzzy) || target.fuzzy.includes(inputFuzzy))
    ) {
      const ratio =
        Math.min(inputFuzzy.length, target.fuzzy.length) /
        Math.max(inputFuzzy.length, target.fuzzy.length);
      const score = Math.round(76 + ratio * 14);
      result = { score, reason: "発音の一部が一致" };
    } else {
      const maxNorm = Math.max(inputNorm.length, target.norm.length);
      const maxFuzzy = Math.max(inputFuzzy.length, target.fuzzy.length);
      const levNorm = 1 - levenshteinDistance(inputNorm, target.norm) / maxNorm;
      const levFuzzy =
        1 - levenshteinDistance(inputFuzzy, target.fuzzy) / maxFuzzy;
      const bi = bigramSimilarity(inputFuzzy, target.fuzzy);
      let sharedPrefix = 0;
      const minLen = Math.min(inputFuzzy.length, target.fuzzy.length);
      while (
        sharedPrefix < minLen &&
        inputFuzzy[sharedPrefix] === target.fuzzy[sharedPrefix]
      ) {
        sharedPrefix += 1;
      }
      const prefixBonus =
        sharedPrefix >= 3 && Math.abs(inputFuzzy.length - target.fuzzy.length) <= 1
          ? 8
          : 0;
      const score = Math.min(
        92,
        Math.round(
          Math.max(levNorm * 100, levFuzzy * 95) * 0.65 +
            bi * 100 * 0.35 +
            prefixBonus
        )
      );
      if (score >= 42) {
        result = { score, reason: "音・表記が似ている" };
      }
    }

    if (result && (!best || result.score > best.score)) {
      best = result;
    }
  }
  return best;
}

/**
 * 入力テキストを総合分析し、
 * 「どこの方言か」「どこの方言と似ているか」「同じ意味の全国方言」を返します。
 */
function analyzeDialectInput(rawText) {
  const query = String(rawText || "").trim();
  const inputNorm = normalizeKana(query);
  const inputFuzzy = toFuzzyKana(query);
  const allWords = getAllWords();

  if (!inputNorm) {
    return null;
  }

  // 1. 登録方言（145語＋追加語）との類似度を計算
  const similarWords = [];
  for (const item of allWords) {
    const match = computeWordSimilarity(inputNorm, inputFuzzy, item);
    if (match) {
      similarWords.push({
        item,
        score: match.score,
        reason: match.reason,
      });
    }
  }
  similarWords.sort((a, b) => b.score - a.score);

  // 2. 地域特有の語尾・表現パターンが文中に含まれるかをチェック
  const matchedPatterns = [];
  const patterns =
    typeof DIALECT_PATTERNS !== "undefined" ? DIALECT_PATTERNS : [];
  for (const pat of patterns) {
    const patNorm = normalizeKana(pat.pattern);
    if (!patNorm) continue;
    if (inputNorm.includes(patNorm)) {
      const endsWithPattern = inputNorm.endsWith(patNorm);
      matchedPatterns.push({
        ...pat,
        endsWithPattern,
        weight: 34 + patNorm.length * 7 + (endsWithPattern ? 18 : 0),
      });
    }
  }
  matchedPatterns.sort((a, b) => b.weight - a.weight);

  // 3. 標準語の意味で検索された場合（例：「ありがとう」「疲れた」）の一覧
  const meaningMatches =
    query.length >= 2
      ? allWords.filter((item) => {
          const mNorm = normalizeKana(item.meaning);
          return (
            item.meaning.includes(query) ||
            (inputNorm.length >= 2 && mNorm.includes(inputNorm))
          );
        })
      : [];

  // 4. 10個の方言区画ごとの総合スコアを集計
  const regionScores = {};
  const regionReasons = {};
  for (const r of DIALECT_REGIONS) {
    regionScores[r.id] = 0;
    regionReasons[r.id] = [];
  }

  for (const sw of similarWords.slice(0, 12)) {
    const boost = sw.score >= 90 ? 1.8 : sw.score >= 75 ? 1.25 : 0.7;
    const pts = Math.max(5, (sw.score - 35) * boost);
    regionScores[sw.item.regionId] += pts;
    if (regionReasons[sw.item.regionId].length < 2) {
      regionReasons[sw.item.regionId].push(
        `「${sw.item.word}」(${sw.score}%)`
      );
    }
  }

  for (const mp of matchedPatterns) {
    regionScores[mp.regionId] += mp.weight;
    if (regionReasons[mp.regionId].length < 3) {
      regionReasons[mp.regionId].push(`表現 ${mp.label}`);
    }
  }

  const rankedRegions = DIALECT_REGIONS.map((region) => ({
    region,
    rawScore: regionScores[region.id],
    reasons: regionReasons[region.id],
  }))
    .filter((r) => r.rawScore > 0)
    .sort((a, b) => b.rawScore - a.rawScore);

  const totalRaw = rankedRegions.reduce((sum, r) => sum + r.rawScore, 0);
  const topRaw = rankedRegions[0]?.rawScore || 1;
  const regionRanking = rankedRegions.slice(0, 5).map((entry) => {
    const sharePct =
      totalRaw > 0 ? Math.round((entry.rawScore / totalRaw) * 100) : 0;
    const relPct = Math.round((entry.rawScore / topRaw) * 100);
    return {
      ...entry,
      percent: Math.min(99, Math.round(sharePct * 0.65 + relPct * 0.35)),
    };
  });

  // 総合判定メッセージの作成
  const topEntry = regionRanking[0] || null;
  const bestWord = similarWords[0] || null;
  let confidenceLabel = "判定候補";
  if (bestWord && bestWord.score >= 94) {
    confidenceLabel = "可能性：高い（図鑑データと一致）";
  } else if (
    (bestWord && bestWord.score >= 76) ||
    matchedPatterns.length > 0
  ) {
    confidenceLabel = "可能性：中〜高（語尾・音の特徴が一致）";
  } else if (topEntry) {
    confidenceLabel = "参考候補（表記・音が似ている地域）";
  }

  return {
    query,
    similarWords: similarWords.slice(0, 9),
    matchedPatterns: matchedPatterns.slice(0, 6),
    meaningMatches: meaningMatches.slice(0, 12),
    regionRanking,
    topRegion: topEntry,
    bestWord,
    confidenceLabel,
  };
}

/**
 * もし古い index.html がキャッシュされている場合でも「方言判定」画面が確実に表示されるよう、
 * 必要な要素（タブボタンや画面セクション）が無ければ自動で補います。
 */
function ensureCheckerDom() {
  const nav = document.querySelector(".nav-tabs");
  if (nav && !nav.querySelector('[data-tab="checker"]')) {
    const mapBtn = nav.querySelector('[data-tab="map"]');
    const checkerBtn = document.createElement("button");
    checkerBtn.type = "button";
    checkerBtn.className = "nav-tab";
    checkerBtn.dataset.tab = "checker";
    checkerBtn.innerHTML = "<span>方言判定</span>";
    if (mapBtn && mapBtn.nextSibling) {
      nav.insertBefore(checkerBtn, mapBtn.nextSibling);
    } else {
      nav.appendChild(checkerBtn);
    }
  }

  let section = document.getElementById("tab-checker");
  let container = document.getElementById("checker-container");
  if (!section || !container) {
    const main = document.querySelector("main.main-container");
    if (main && !section) {
      section = document.createElement("section");
      section.id = "tab-checker";
      section.className = "page-section checker-page-wrap";
      section.setAttribute("aria-label", "方言判定・類似検索画面");
      section.hidden = state.activeTab !== "checker";
      section.innerHTML = `
        <div class="page-topbar">
          <button type="button" class="back-home-btn" data-go-home>← ホームへ戻る</button>
          <span class="page-topbar-title">入力した言葉から「どこの方言か・何に似ているか」を検索</span>
        </div>
        <div id="checker-container"></div>
      `;
      main.appendChild(section);
      container = document.getElementById("checker-container");
    }
  }
  return container;
}

function renderChecker() {
  const container =
    document.getElementById("checker-container") || ensureCheckerDom();
  if (!container) return;
  const sampleWords = [
    "なまら",
    "めんごい",
    "雨が降りよるけん",
    "おっかねえ",
    "ばりうまかばい",
    "ありがとう",
  ];
  const analysis = state.checkerQuery
    ? analyzeDialectInput(state.checkerQuery)
    : null;
  const canSpeak = isSpeechSupported();

  let resultHtml = "";

  if (!analysis) {
    resultHtml = `
      <div class="card checker-section-card empty-state">
        <p>調べたい方言やフレーズ、または標準語を入力してみてください。</p>
        <p class="empty-sub">
          単語だけでなく「雨が降りよるけん」「めっちゃ寒いやん」のような文章や、
          「めんごい」のように少し音が違う言葉でも、どこの方言と似ているかを判定します。
        </p>
      </div>
    `;
  } else {
    const top = analysis.topRegion;

    // 1. 総合判定カード（どこの方言か・どこの方言と似ているか）
    const verdictHtml = top
      ? `
        <div class="card checker-verdict-card" style="border-left-color:${top.region.activeColor}">
          <div class="verdict-top-row">
            <div>
              <span class="verdict-confidence">${escapeHtml(analysis.confidenceLabel)}</span>
              <h3 class="verdict-region-title">
                「${escapeHtml(analysis.query)}」は
                <span style="color:${top.region.activeColor}">${escapeHtml(top.region.name)}</span>
                ${analysis.bestWord && analysis.bestWord.score >= 94 ? "の方言です" : "の特徴とよく似ています"}
              </h3>
              <p class="verdict-reason">
                ${
                  analysis.bestWord && analysis.bestWord.score >= 76
                    ? `もっとも近い方言：<strong>${escapeHtml(analysis.bestWord.item.word)}</strong>（${escapeHtml(analysis.bestWord.item.prefecture)}／意味：${escapeHtml(analysis.bestWord.item.meaning)}）`
                    : top.reasons.length > 0
                    ? `一致・類似の根拠：${escapeHtml(top.reasons.join("、"))}`
                    : "語感や文字の並びからこの地域が候補に挙がりました。"
                }
              </p>
            </div>
            <button type="button" class="btn-primary" style="flex:0 0 auto;min-width:190px;"
              data-open-map-region="${top.region.id}"
              data-open-map-pref="${analysis.bestWord ? escapeHtml(analysis.bestWord.item.prefecture) : ""}">
              この地域をマップで見る →
            </button>
          </div>

          ${
            analysis.matchedPatterns.length > 0
              ? `<div class="pattern-match-list">
                  ${analysis.matchedPatterns
                    .map((p) => {
                      const reg = REGION_BY_ID[p.regionId];
                      return `<span class="pattern-match-chip">
                        <strong>${escapeHtml(p.label)}</strong>（${escapeHtml(reg.shortName)}）：${escapeHtml(p.note)}
                      </span>`;
                    })
                    .join("")}
                </div>`
              : ""
          }

          <div class="sub-heading" style="margin-top:18px;">どこの方言と似ているか（地域別スコア）</div>
          <div class="region-score-list">
            ${analysis.regionRanking
              .map(
                (entry) => `
              <div class="region-score-item">
                <span class="region-score-name">${escapeHtml(entry.region.name)}</span>
                <div class="region-score-track">
                  <div class="region-score-fill" style="width:${entry.percent}%;background-color:${entry.region.activeColor}"></div>
                </div>
                <span class="region-score-pct">${entry.percent}%</span>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      `
      : analysis.meaningMatches.length > 0
      ? `
        <div class="card checker-verdict-card" style="border-left-color:#10b981">
          <span class="verdict-confidence" style="background-color:#dcfce7;color:#166534;">標準語の意味から検索</span>
          <h3 class="verdict-region-title">
            「${escapeHtml(analysis.query)}」にあたる全国の方言が ${analysis.meaningMatches.length} 件見つかりました
          </h3>
          <p class="verdict-reason">
            下の「同じ意味（標準語）の全国の方言」から、地域ごとの言い方の違いを見比べられます。
          </p>
        </div>
      `
      : `
        <div class="card checker-section-card">
          <h3 class="section-title">一致する方言候補が見つかりませんでした</h3>
          <p class="section-subtitle">
            まだ図鑑に登録されていない新しい方言かもしれません。ひらがなに直して検索するか、下のボタンから自分の図鑑に登録できます。
          </p>
        </div>
      `;

    // 2. 音が似ている・一致した方言リスト
    const similarHtml =
      analysis.similarWords.length > 0
        ? `
        <div class="card checker-section-card">
          <h3 class="section-title">一致・音が似ている方言（${analysis.similarWords.length}件）</h3>
          <p class="section-subtitle">
            発音（濁点・長音など）の違いも考慮して、近い方言を高い順に並べています
          </p>
          <div class="similar-word-grid">
            ${analysis.similarWords
              .map(({ item, score, reason }) => {
                const reg = REGION_BY_ID[item.regionId];
                const isChecked = state.checkedWordIds.includes(item.id);
                return `
                  <article class="similar-word-card">
                    <div class="dict-card-header">
                      <span class="similarity-pill">類似度 ${score}%・${escapeHtml(reason)}</span>
                      <button type="button" class="check-btn ${isChecked ? "is-checked" : ""}" data-check-word="${escapeHtml(item.id)}">
                        ${isChecked ? "✓ 覚えた" : "覚えた！"}
                      </button>
                    </div>
                    <div class="word-main-row">
                      <span class="word-text">${escapeHtml(item.word)}</span>
                      ${
                        item.word !== item.reading
                          ? `<span class="word-reading">（${escapeHtml(item.reading)}）</span>`
                          : ""
                      }
                    </div>
                    <div class="dict-tags-group">
                      ${
                        reg
                          ? `<span class="dict-region-tag" style="background-color:${reg.color};border-color:${reg.activeColor}">${escapeHtml(reg.shortName)}</span>`
                          : ""
                      }
                      <span class="category-tag">${escapeHtml(item.prefecture)}</span>
                    </div>
                    <div class="word-meaning">意味：${escapeHtml(item.meaning)}</div>
                    <div class="word-example">
                      例：「${escapeHtml(item.example)}」
                    </div>
                    ${
                      canSpeak
                        ? `<div><button type="button" class="icon-action-btn" data-speak="${escapeHtml(item.example)}">🔊 例文を聞く</button></div>`
                        : ""
                    }
                  </article>
                `;
              })
              .join("")}
          </div>
        </div>
      `
        : "";

    // 3. 標準語の意味から全国の言い方を比較
    const meaningHtml =
      analysis.meaningMatches.length > 0
        ? `
        <div class="card checker-section-card">
          <h3 class="section-title">同じ意味（標準語）の全国の方言（${analysis.meaningMatches.length}件）</h3>
          <p class="section-subtitle">
            「${escapeHtml(analysis.query)}」に近い意味で使われる各地の方言です
          </p>
          <div class="similar-word-grid">
            ${analysis.meaningMatches
              .map((item) => {
                const reg = REGION_BY_ID[item.regionId];
                return `
                  <article class="similar-word-card">
                    <div class="dict-tags-group">
                      ${
                        reg
                          ? `<span class="dict-region-tag" style="background-color:${reg.color};border-color:${reg.activeColor}">${escapeHtml(reg.shortName)}</span>`
                          : ""
                      }
                      <span class="category-tag">${escapeHtml(item.prefecture)}</span>
                    </div>
                    <div class="word-text">${escapeHtml(item.word)}</div>
                    <div class="word-meaning">意味：${escapeHtml(item.meaning)}</div>
                    <div class="word-example">例：「${escapeHtml(item.example)}」</div>
                  </article>
                `;
              })
              .join("")}
          </div>
        </div>
      `
        : "";

    // 4. 新しい方言として登録する導線
    const addBannerHtml = `
      <div class="card checker-section-card" style="display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap;">
        <div>
          <strong>お探しの意味や地域が見つかりませんか？</strong>
          <div class="empty-sub">「${escapeHtml(analysis.query)}」を新しい方言として図鑑・マップに追加できます。</div>
        </div>
        <button type="button" class="btn-secondary" style="flex:0 0 auto;" data-checker-add="${escapeHtml(analysis.query)}">
          ✏️ この言葉を図鑑に登録する →
        </button>
      </div>
    `;

    resultHtml = `${verdictHtml}${similarHtml}${meaningHtml}${addBannerHtml}`;
  }

  container.innerHTML = `
    <div class="checker-inner">
      <div class="card checker-search-card">
        <h2 class="section-title">方言判定・類似検索</h2>
        <p class="section-subtitle">
          気になった言葉やセリフを入力すると「どこの方言か」「どこの方言と似ているか」を調べられます。
        </p>

        <form id="checker-form" class="checker-input-row">
          <input
            id="checker-query-input"
            type="text"
            class="text-input checker-input"
            value="${escapeHtml(state.checkerQuery)}"
            placeholder="例：なまら、めんごい、雨が降りよるけん、おっかねえ、ありがとう..."
          />
          <button type="submit" class="btn-primary checker-submit-btn">
            🔍 判定・検索する
          </button>
        </form>

        <div class="sample-chips-row">
          <span class="sample-chips-label">試してみる：</span>
          ${sampleWords
            .map(
              (w) =>
                `<button type="button" class="sample-chip" data-sample-query="${escapeHtml(w)}">${escapeHtml(w)}</button>`
            )
            .join("")}
        </div>
      </div>

      ${resultHtml}
    </div>
  `;
}

/* ============================================================
   9. イベント設定と起動処理
   ============================================================ */

function setupEvents() {
  // もし古いHTMLから起動されても「方言判定」の枠を用意しておく
  ensureCheckerDom();

  // ヘッダーナビゲーション
  document
    .getElementById("brand-btn")
    .addEventListener("click", () => switchTab("home"));
  document.querySelectorAll(".nav-tab").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  // 各ページの「← ホームへ戻る」ボタン
  document.querySelectorAll("[data-go-home]").forEach((btn) => {
    btn.addEventListener("click", () => switchTab("home"));
  });

  // ホーム画面のイベント
  document.getElementById("tab-home").addEventListener("click", (e) => {
    const navBtn = e.target.closest("[data-nav]");
    if (navBtn) {
      switchTab(navBtn.dataset.nav);
      return;
    }
    if (e.target.closest("#pickup-shuffle-btn")) {
      pickRandomPickupWord();
      renderHome();
      return;
    }
    const speakBtn = e.target.closest("[data-speak]");
    if (speakBtn) {
      speakJapanese(speakBtn.dataset.speak);
    }
  });

  // 方言判定・類似検索画面のイベント
  const checkerContainer =
    document.getElementById("checker-container") || ensureCheckerDom();
  if (checkerContainer) {
    checkerContainer.addEventListener("submit", (e) => {
      if (e.target.id !== "checker-form") return;
      e.preventDefault();
      const input = document.getElementById("checker-query-input");
      state.checkerQuery = input ? input.value.trim() : "";
      renderChecker();
    });

    checkerContainer.addEventListener("click", (e) => {
      const sampleBtn = e.target.closest("[data-sample-query]");
      if (sampleBtn) {
        state.checkerQuery = sampleBtn.dataset.sampleQuery;
        renderChecker();
        return;
      }

      const openMapBtn = e.target.closest("[data-open-map-region]");
      if (openMapBtn) {
        state.selectedRegionId = openMapBtn.dataset.openMapRegion;
        const prefName = openMapBtn.dataset.openMapPref;
        state.selectedPrefecture = prefName || null;
        state.detailScopeMode = prefName ? "pref" : "region";
        state.detailSubTab = "words";
        switchTab("map");
        return;
      }

      const addBtn = e.target.closest("[data-checker-add]");
      if (addBtn) {
        state.checkerPrefillForAdd = addBtn.dataset.checkerAdd;
        state.manageSubTab = "manual";
        state.manageMessage = null;
        switchTab("manage");
        return;
      }

      const speakBtn = e.target.closest("[data-speak]");
      if (speakBtn) {
        speakJapanese(speakBtn.dataset.speak);
        return;
      }

      const checkBtn = e.target.closest("[data-check-word]");
      if (checkBtn) {
        toggleWordChecked(checkBtn.dataset.checkWord);
      }
    });
  }

  // マップ画面：東西境界線・大分類フィルター
  document
    .getElementById("boundary-toggle-btn")
    .addEventListener("click", () => {
      state.showBoundary = !state.showBoundary;
      renderMap();
    });

  document
    .getElementById("macro-filter-bar")
    .addEventListener("click", (e) => {
      const btn = e.target.closest("[data-macro]");
      if (!btn) return;
      state.macroFilter = btn.dataset.macro;
      renderMap();
    });

  // マップ画面：SVGタイル
  const svgMap = document.getElementById("japan-map");
  svgMap.addEventListener("click", (e) => {
    const group = e.target.closest(".pref-tile-group");
    if (!group) return;
    const pref = PREFECTURES.find((p) => p.code === group.dataset.code);
    if (!pref) return;
    state.selectedRegionId = pref.regionId;
    state.selectedPrefecture =
      state.selectedPrefecture === pref.name ? null : pref.name;
    state.detailScopeMode = state.selectedPrefecture ? "pref" : "region";
    renderMap();
    renderRegionDetail();
  });

  svgMap.addEventListener("mouseover", (e) => {
    const group = e.target.closest(".pref-tile-group");
    const nextCode = group ? group.dataset.code : null;
    if (nextCode !== state.hoveredPrefCode) {
      state.hoveredPrefCode = nextCode;
      updateMapStatusBar();
    }
  });

  svgMap.addEventListener("mouseleave", () => {
    if (state.hoveredPrefCode !== null) {
      state.hoveredPrefCode = null;
      updateMapStatusBar();
    }
  });

  svgMap.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    const group = e.target.closest(".pref-tile-group");
    if (!group) return;
    e.preventDefault();
    const pref = PREFECTURES.find((p) => p.code === group.dataset.code);
    if (!pref) return;
    state.selectedRegionId = pref.regionId;
    state.selectedPrefecture =
      state.selectedPrefecture === pref.name ? null : pref.name;
    state.detailScopeMode = state.selectedPrefecture ? "pref" : "region";
    renderMap();
    renderRegionDetail();
  });

  // 凡例
  document.getElementById("legend-grid").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-region-id]");
    if (!btn) return;
    state.selectedRegionId = btn.dataset.regionId;
    state.selectedPrefecture = null;
    renderMap();
    renderRegionDetail();
  });

  // 詳細パネル
  document.getElementById("region-detail").addEventListener("click", (e) => {
    const detailTabBtn = e.target.closest("[data-detail-tab]");
    if (detailTabBtn) {
      state.detailSubTab = detailTabBtn.dataset.detailTab;
      renderRegionDetail();
      return;
    }

    const detailScopeBtn = e.target.closest("[data-detail-scope]");
    if (detailScopeBtn) {
      state.detailScopeMode = detailScopeBtn.dataset.detailScope;
      renderRegionDetail();
      return;
    }

    const prefBtn = e.target.closest("[data-pref-name]");
    if (prefBtn) {
      const name = prefBtn.dataset.prefName;
      state.selectedPrefecture =
        state.selectedPrefecture === name ? null : name;
      state.detailScopeMode = state.selectedPrefecture ? "pref" : "region";
      renderMap();
      renderRegionDetail();
      return;
    }

    const speakBtn = e.target.closest("[data-speak]");
    if (speakBtn) {
      speakJapanese(speakBtn.dataset.speak);
      return;
    }

    const checkBtn = e.target.closest("[data-check-word]");
    if (checkBtn) {
      toggleWordChecked(checkBtn.dataset.checkWord);
      return;
    }

    const openDictBtn = e.target.closest("[data-open-dict]");
    if (openDictBtn) {
      state.dictRegion = openDictBtn.dataset.openDict;
      state.dictPref = state.selectedPrefecture || "all";
      state.dictPage = 1;
      switchTab("dictionary");
      return;
    }

    const startQuizBtn = e.target.closest("[data-start-quiz]");
    if (startQuizBtn) {
      state.quiz.scope = `region:${startQuizBtn.dataset.startQuiz}`;
      state.quiz.mode = "meaning";
      state.quiz.phase = "setup";
      switchTab("quiz");
    }
  });

  // 図鑑画面の操作
  document.getElementById("dialect-search").addEventListener("input", (e) => {
    state.dictSearch = e.target.value;
    state.dictPage = 1;
    renderDictionary();
  });

  document.getElementById("region-select").addEventListener("change", (e) => {
    state.dictRegion = e.target.value;
    state.dictPref = "all";
    state.dictPage = 1;
    renderDictionary();
  });

  document.getElementById("pref-select").addEventListener("change", (e) => {
    state.dictPref = e.target.value;
    state.dictPage = 1;
    renderDictionary();
  });

  document.getElementById("category-select").addEventListener("change", (e) => {
    state.dictCategory = e.target.value;
    state.dictPage = 1;
    renderDictionary();
  });

  document.getElementById("status-pills").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-status]");
    if (!btn) return;
    state.dictStatus = btn.dataset.status;
    state.dictPage = 1;
    renderDictionary();
  });

  document.getElementById("dict-reset-btn").addEventListener("click", () => {
    state.dictSearch = "";
    state.dictRegion = "all";
    state.dictPref = "all";
    state.dictCategory = "all";
    state.dictStatus = "all";
    state.dictPage = 1;
    renderDictionary();
  });

  document.getElementById("dictionary-grid").addEventListener("click", (e) => {
    const speakBtn = e.target.closest("[data-speak]");
    if (speakBtn) {
      speakJapanese(speakBtn.dataset.speak);
      return;
    }
    const checkBtn = e.target.closest("[data-check-word]");
    if (checkBtn) {
      toggleWordChecked(checkBtn.dataset.checkWord);
    }
  });

  document.getElementById("dict-pagination").addEventListener("click", (e) => {
    const pageBtn = e.target.closest("[data-dict-page]");
    if (!pageBtn || pageBtn.disabled) return;
    state.dictPage = Number(pageBtn.dataset.dictPage);
    renderDictionary();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // クイズ画面の操作
  const quizContainer = document.getElementById("quiz-container");
  quizContainer.addEventListener("click", (e) => {
    const modeBtn = e.target.closest("[data-quiz-mode]");
    if (modeBtn) {
      state.quiz.mode = modeBtn.dataset.quizMode;
      renderQuiz();
      return;
    }

    const countBtn = e.target.closest("[data-quiz-count]");
    if (countBtn) {
      state.quiz.questionCount = Number(countBtn.dataset.quizCount);
      renderQuiz();
      return;
    }

    if (e.target.closest("#quiz-start-btn")) {
      state.quiz.questions = buildQuizQuestions();
      state.quiz.currentIndex = 0;
      state.quiz.selectedChoice = null;
      state.quiz.showHint = false;
      state.quiz.answersLog = [];
      state.quiz.phase = "playing";
      renderQuiz();
      return;
    }

    if (e.target.closest("#quiz-hint-btn")) {
      state.quiz.showHint = true;
      renderQuiz();
      return;
    }

    const choiceBtn = e.target.closest("[data-choice-index]");
    if (choiceBtn && state.quiz.selectedChoice === null) {
      const idx = Number(choiceBtn.dataset.choiceIndex);
      const currentQ = state.quiz.questions[state.quiz.currentIndex];
      const chosen = currentQ.choices[idx];
      state.quiz.selectedChoice = chosen;
      state.quiz.answersLog.push({
        question: currentQ,
        chosen,
        isCorrect: chosen === currentQ.correctAnswer,
      });
      renderQuiz();
      return;
    }

    const checkBtn = e.target.closest("[data-check-word]");
    if (checkBtn) {
      toggleWordChecked(checkBtn.dataset.checkWord);
      return;
    }

    if (e.target.closest("#quiz-next-btn")) {
      if (state.quiz.currentIndex + 1 < state.quiz.questions.length) {
        state.quiz.currentIndex += 1;
        state.quiz.selectedChoice = null;
        state.quiz.showHint = false;
      } else {
        state.quiz.phase = "result";
      }
      renderQuiz();
      return;
    }

    if (e.target.closest("#quiz-to-setup-btn")) {
      state.quiz.phase = "setup";
      renderQuiz();
      return;
    }

    if (e.target.closest("#quiz-retry-btn")) {
      state.quiz.questions = buildQuizQuestions();
      state.quiz.currentIndex = 0;
      state.quiz.selectedChoice = null;
      state.quiz.showHint = false;
      state.quiz.answersLog = [];
      state.quiz.phase = "playing";
      renderQuiz();
      return;
    }

    if (e.target.closest("#quiz-back-map-btn")) {
      switchTab("map");
    }
  });

  quizContainer.addEventListener("change", (e) => {
    if (e.target.id === "quiz-scope-select") {
      state.quiz.scope = e.target.value;
      renderQuiz();
    }
  });

  // クイズ中のキーボード操作（1〜4キーで選択、Enterで次の問題）
  document.addEventListener("keydown", (e) => {
    if (state.activeTab !== "quiz" || state.quiz.phase !== "playing") return;
    if (["INPUT", "SELECT", "TEXTAREA"].includes(document.activeElement?.tagName)) {
      return;
    }

    const currentQ = state.quiz.questions[state.quiz.currentIndex];
    if (!currentQ) return;

    if (
      state.quiz.selectedChoice === null &&
      ["1", "2", "3", "4"].includes(e.key)
    ) {
      const idx = Number(e.key) - 1;
      const chosen = currentQ.choices[idx];
      if (chosen) {
        state.quiz.selectedChoice = chosen;
        state.quiz.answersLog.push({
          question: currentQ,
          chosen,
          isCorrect: chosen === currentQ.correctAnswer,
        });
        renderQuiz();
      }
    } else if (state.quiz.selectedChoice !== null && e.key === "Enter") {
      e.preventDefault();
      if (state.quiz.currentIndex + 1 < state.quiz.questions.length) {
        state.quiz.currentIndex += 1;
        state.quiz.selectedChoice = null;
        state.quiz.showHint = false;
      } else {
        state.quiz.phase = "result";
      }
      renderQuiz();
    }
  });

  // データ追加・連携画面の操作
  const manageContainer = document.getElementById("manage-container");
  manageContainer.addEventListener("click", (e) => {
    const tabBtn = e.target.closest("[data-manage-tab]");
    if (tabBtn) {
      state.manageSubTab = tabBtn.dataset.manageTab;
      state.manageMessage = null;
      renderManage();
      return;
    }

    if (e.target.closest("#download-sample-csv-btn")) {
      downloadSampleCsv();
      return;
    }

    if (e.target.closest("#export-custom-json-btn")) {
      exportWordsAsJson(state.customWords, "my-custom-dialects.json");
      return;
    }

    if (e.target.closest("#export-all-json-btn")) {
      exportWordsAsJson(getAllWords(), "all-dialects.json");
      return;
    }

    if (e.target.closest("#sync-now-btn")) {
      const urlInput = document.getElementById("sync-url-input");
      const autoChk = document.getElementById("auto-sync-checkbox");
      state.syncUrl = urlInput ? urlInput.value.trim() : "";
      state.autoSync = autoChk ? autoChk.checked : false;
      saveStringStorage(STORAGE_KEYS.syncUrl, state.syncUrl);
      saveStringStorage(STORAGE_KEYS.autoSync, state.autoSync);
      syncFromExternalUrl(false);
      return;
    }

    const delBtn = e.target.closest("[data-delete-custom]");
    if (delBtn) {
      const targetId = delBtn.dataset.deleteCustom;
      state.customWords = state.customWords.filter((w) => w.id !== targetId);
      saveJsonStorage(STORAGE_KEYS.customWords, state.customWords);
      state.manageMessage = {
        type: "success",
        text: "選択した方言を削除しました。",
      };
      renderHeader();
      renderManage();
      return;
    }

    if (e.target.closest("#reset-extra-words-btn")) {
      state.customWords = [];
      state.syncedWords = [];
      saveJsonStorage(STORAGE_KEYS.customWords, []);
      saveJsonStorage(STORAGE_KEYS.syncedWords, []);
      state.manageMessage = {
        type: "success",
        text: "追加・同期した方言データをすべてリセットしました。",
      };
      renderHeader();
      renderManage();
    }
  });

  manageContainer.addEventListener("submit", (e) => {
    if (e.target.id !== "manual-add-form") return;
    e.preventDefault();

    const raw = {
      id: `custom-${Date.now()}`,
      word: document.getElementById("add-word").value,
      reading: document.getElementById("add-reading").value,
      meaning: document.getElementById("add-meaning").value,
      prefecture: document.getElementById("add-pref").value,
      category: document.getElementById("add-cat").value,
      example: document.getElementById("add-example").value,
      exampleMeaning: document.getElementById("add-example-meaning").value,
      note: document.getElementById("add-note").value,
    };

    const normalized = normalizeImportedWord(raw, 0);
    if (!normalized) {
      state.manageMessage = {
        type: "error",
        text: "「方言」と「標準語の意味」を入力してください。",
      };
      renderManage();
      return;
    }

    state.customWords = [normalized, ...state.customWords];
    state.checkerPrefillForAdd = "";
    saveJsonStorage(STORAGE_KEYS.customWords, state.customWords);
    state.manageMessage = {
      type: "success",
      text: `「${normalized.word}（${normalized.prefecture}）」を追加しました！マップ・図鑑・クイズに反映されています。`,
    };
    renderHeader();
    renderManage();
  });

  manageContainer.addEventListener("change", (e) => {
    if (e.target.id === "import-file-input") {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const imported = parseExternalTextToWords(String(reader.result || ""));
          if (imported.length === 0) {
            throw new Error("読み込める方言行が見つかりませんでした。");
          }
          // 既存カスタムデータとマージ（同じIDは上書き）
          const map = new Map();
          for (const w of state.customWords) map.set(w.id, w);
          for (const w of imported) map.set(w.id, w);
          state.customWords = Array.from(map.values());
          saveJsonStorage(STORAGE_KEYS.customWords, state.customWords);
          state.manageMessage = {
            type: "success",
            text: `ファイルから ${imported.length} 語の方言を取り込みました！`,
          };
        } catch (err) {
          state.manageMessage = {
            type: "error",
            text: `ファイル取込エラー：${err.message}`,
          };
        }
        renderHeader();
        renderManage();
      };
      reader.readAsText(file, "UTF-8");
      return;
    }

    if (e.target.id === "auto-sync-checkbox") {
      state.autoSync = e.target.checked;
      saveStringStorage(STORAGE_KEYS.autoSync, state.autoSync);
    }
  });

  // ブラウザの戻る・進むボタン対応
  window.addEventListener("hashchange", () => {
    const hashTab = window.location.hash.replace("#", "");
    if (VALID_TABS.includes(hashTab) && hashTab !== state.activeTab) {
      switchTab(hashTab, false);
    }
  });
}

// アプリ起動（HTMLの読み込み完了状態に合わせて確実に実行）
function initApp() {
  pickRandomPickupWord();
  setupEvents();

  const initialHash = window.location.hash.replace("#", "");
  switchTab(VALID_TABS.includes(initialHash) ? initialHash : "home", false);

  if (state.autoSync && state.syncUrl) {
    syncFromExternalUrl(true);
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initApp);
} else {
  initApp();
}

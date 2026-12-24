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
const PREF_BY_CODE = {};
for (const pref of PREFECTURES) {
  PREF_BY_NAME[pref.name] = pref;
  PREF_BY_CODE[pref.code] = pref;
}

const CATEGORY_BY_ID = {};
for (const cat of WORD_CATEGORIES) {
  CATEGORY_BY_ID[cat.id] = cat;
}

function getPrefectureSubAreas(prefName) {
  const pref = PREF_BY_NAME[prefName];
  if (!pref || typeof PREFECTURE_SUBAREAS === "undefined") return [];
  return PREFECTURE_SUBAREAS[pref.code] || [];
}

function getTotalSubAreaCount() {
  if (typeof PREFECTURE_SUBAREAS === "undefined") return 0;
  return Object.values(PREFECTURE_SUBAREAS).reduce(
    (sum, list) => sum + (Array.isArray(list) ? list.length : 0),
    0
  );
}

function getWordSubArea(item) {
  const val = String(item?.subArea || "").trim();
  return val || "県内全域・その他";
}

function isWholePrefSubArea(subAreaName) {
  return subAreaName === "県内全域" || subAreaName === "県内全域・その他";
}

function hasRealExample(item) {
  const ex = String(item?.example || "").trim();
  if (!ex) return false;
  if (/を使う(?:地域)?表現です。?$/.test(ex)) return false;
  return true;
}

// localStorage の保存キー
const STORAGE_KEYS = {
  checked: "dialect-map-checked-words",
  customWords: "dialect-map-custom-words",
  syncedWords: "dialect-map-synced-words",
  syncUrl: "dialect-map-sync-url",
  autoSync: "dialect-map-auto-sync",
  aiBrowserKey: "dialect-map-gemini-api-key",
  theme: "dialect-map-theme",
  quizState: "dialect-map-quiz-state",
  userPrefs: "dialect-map-user-prefs",
  history: "dialect-map-history",
  checkerAiCache: "dialect-map-checker-ai-cache",
};

const VALID_THEMES = ["kinari", "aizuri", "coffee", "sumi"];

const LEGACY_THEME_MAP = {
  modern: "kinari",
  washi: "kinari",
  kissaten: "coffee",
  midnight: "sumi",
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

const HISTORY_LIMITS = {
  checker: 15,
  translate: 15,
  dict: 12,
};

function formatHistoryTime(ts) {
  const d = new Date(Number(ts) || Date.now());
  if (Number.isNaN(d.getTime())) return "";
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  const hh = String(d.getHours()).padStart(2, "0");
  const mi = String(d.getMinutes()).padStart(2, "0");
  return `${mm}/${dd} ${hh}:${mi}`;
}

function saveUserPrefs() {
  saveJsonStorage(STORAGE_KEYS.userPrefs, {
    translateSource: state.translateSource,
    translateTarget: state.translateTarget,
    translateTargetSubArea: state.translateTargetSubArea,
    translateIntensity: state.translateIntensity,
    dictSearch: state.dictSearch,
    dictRegion: state.dictRegion,
    dictPref: state.dictPref,
    dictSubArea: state.dictSubArea,
    dictCategory: state.dictCategory,
    dictStatus: state.dictStatus,
    showBoundary: state.showBoundary,
    macroFilter: state.macroFilter,
  });
}

function loadUserPrefs() {
  const saved = loadJsonStorage(STORAGE_KEYS.userPrefs, null);
  if (!saved || typeof saved !== "object") return;

  if (
    saved.translateSource === "auto" ||
    saved.translateSource === "standard" ||
    PREF_BY_NAME[saved.translateSource]
  ) {
    state.translateSource = saved.translateSource;
  }
  if (
    saved.translateTarget === "standard" ||
    PREF_BY_NAME[saved.translateTarget]
  ) {
    state.translateTarget = saved.translateTarget;
  }
  if (
    state.translateTarget !== "standard" &&
    PREF_BY_NAME[state.translateTarget] &&
    typeof saved.translateTargetSubArea === "string"
  ) {
    const validSubs = getPrefectureSubAreas(state.translateTarget).map((s) => s.name);
    state.translateTargetSubArea = validSubs.includes(saved.translateTargetSubArea)
      ? saved.translateTargetSubArea
      : "all";
  } else {
    state.translateTargetSubArea = "all";
  }
  if (saved.translateIntensity === "natural" || saved.translateIntensity === "strong") {
    state.translateIntensity = saved.translateIntensity;
  }

  if (typeof saved.dictSearch === "string") {
    state.dictSearch = saved.dictSearch;
  }
  if (saved.dictRegion === "all" || REGION_BY_ID[saved.dictRegion]) {
    state.dictRegion = saved.dictRegion;
  }
  if (saved.dictPref === "all" || PREF_BY_NAME[saved.dictPref]) {
    state.dictPref = saved.dictPref;
  }
  if (state.dictPref !== "all" && PREF_BY_NAME[state.dictPref] && typeof saved.dictSubArea === "string") {
    const validDictSubs = getPrefectureSubAreas(state.dictPref).map((s) => s.name);
    state.dictSubArea =
      saved.dictSubArea === "all" ||
      saved.dictSubArea === "県内全域・その他" ||
      validDictSubs.includes(saved.dictSubArea)
        ? saved.dictSubArea
        : "all";
  } else {
    state.dictSubArea = "all";
  }
  if (saved.dictCategory === "all" || CATEGORY_BY_ID[saved.dictCategory]) {
    state.dictCategory = saved.dictCategory;
  }
  if (["all", "checked", "unchecked"].includes(saved.dictStatus)) {
    state.dictStatus = saved.dictStatus;
  }

  if (typeof saved.showBoundary === "boolean") {
    state.showBoundary = saved.showBoundary;
  }
  if (
    saved.macroFilter === "all" ||
    (typeof MACRO_GROUPS !== "undefined" &&
      MACRO_GROUPS.some((m) => m.id === saved.macroFilter))
  ) {
    state.macroFilter = saved.macroFilter;
  }
}

function saveHistory() {
  saveJsonStorage(STORAGE_KEYS.history, {
    checkerHistory: state.checkerHistory,
    translateHistory: state.translateHistory,
    dictHistory: state.dictHistory,
  });
}

function loadHistory() {
  const saved = loadJsonStorage(STORAGE_KEYS.history, null);
  if (!saved || typeof saved !== "object") return;

  if (Array.isArray(saved.checkerHistory)) {
    state.checkerHistory = saved.checkerHistory
      .filter((item) => item && typeof item.query === "string" && item.query.trim())
      .slice(0, HISTORY_LIMITS.checker)
      .map((item) => ({
        query: item.query.trim(),
        regionName: typeof item.regionName === "string" ? item.regionName : "",
        timestamp: Number(item.timestamp) || Date.now(),
      }));
  }
  if (Array.isArray(saved.translateHistory)) {
    state.translateHistory = saved.translateHistory
      .filter((item) => item && typeof item.input === "string" && item.input.trim())
      .slice(0, HISTORY_LIMITS.translate)
      .map((item) => ({
        input: item.input.trim(),
        output: typeof item.output === "string" ? item.output : "",
        source: typeof item.source === "string" ? item.source : "auto",
        target: typeof item.target === "string" ? item.target : "福岡県",
        targetSubArea: typeof item.targetSubArea === "string" ? item.targetSubArea : "all",
        intensity: item.intensity === "strong" ? "strong" : "natural",
        timestamp: Number(item.timestamp) || Date.now(),
      }));
  }
  if (Array.isArray(saved.dictHistory)) {
    state.dictHistory = saved.dictHistory
      .filter((item) => item && typeof item.query === "string" && item.query.trim())
      .slice(0, HISTORY_LIMITS.dict)
      .map((item) => ({
        query: item.query.trim(),
        timestamp: Number(item.timestamp) || Date.now(),
      }));
  }
}

function recordCheckerHistory(queryText, analysisOrAi = null) {
  const query = String(queryText || "").trim();
  if (!query) return;
  let regionName = "";
  if (analysisOrAi) {
    if (analysisOrAi.topRegion?.region?.shortName) {
      regionName = analysisOrAi.topRegion.region.shortName;
    } else if (analysisOrAi.prefecture && PREF_BY_NAME[analysisOrAi.prefecture]) {
      regionName = analysisOrAi.prefecture;
    } else if (analysisOrAi.regionId && REGION_BY_ID[analysisOrAi.regionId]) {
      regionName = REGION_BY_ID[analysisOrAi.regionId].shortName;
    }
  }
  const rest = state.checkerHistory.filter((item) => item.query !== query);
  state.checkerHistory = [
    { query, regionName, timestamp: Date.now() },
    ...rest,
  ].slice(0, HISTORY_LIMITS.checker);
  saveHistory();
}

function recordTranslateHistory(entry) {
  const input = String(entry?.input || "").trim();
  if (!input) return;
  const source = entry.source || "auto";
  const target = entry.target || "福岡県";
  const targetSubArea = entry.targetSubArea || "all";
  const intensity = entry.intensity === "strong" ? "strong" : "natural";
  const output = String(entry.output || "").trim();

  const isSame = (item) =>
    item.input === input &&
    item.source === source &&
    item.target === target &&
    item.targetSubArea === targetSubArea &&
    item.intensity === intensity;

  const rest = state.translateHistory.filter((item) => !isSame(item));
  state.translateHistory = [
    { input, output, source, target, targetSubArea, intensity, timestamp: Date.now() },
    ...rest,
  ].slice(0, HISTORY_LIMITS.translate);
  saveHistory();
}

const CHECKER_AI_CACHE_LIMIT = 40;
const CHECKER_AI_CACHE_TTL_MS = 30 * 24 * 60 * 60 * 1000;

function getCachedCheckerAi(queryText) {
  const key = String(queryText || "").trim();
  if (!key) return null;
  const cache = loadJsonStorage(STORAGE_KEYS.checkerAiCache, {});
  const entry = cache && typeof cache === "object" ? cache[key] : null;
  if (!entry || !entry.result || typeof entry.result !== "object") return null;
  if (Date.now() - (Number(entry.cachedAt) || 0) > CHECKER_AI_CACHE_TTL_MS) {
    return null;
  }
  return entry.result;
}

function setCachedCheckerAi(queryText, result) {
  const key = String(queryText || "").trim();
  if (!key || !result || typeof result !== "object") return;
  const raw = loadJsonStorage(STORAGE_KEYS.checkerAiCache, {});
  const cache = raw && typeof raw === "object" ? { ...raw } : {};
  cache[key] = { result, cachedAt: Date.now() };
  const keys = Object.keys(cache);
  if (keys.length > CHECKER_AI_CACHE_LIMIT) {
    keys.sort((a, b) => (cache[a]?.cachedAt || 0) - (cache[b]?.cachedAt || 0));
    for (const oldKey of keys.slice(0, keys.length - CHECKER_AI_CACHE_LIMIT)) {
      delete cache[oldKey];
    }
  }
  saveJsonStorage(STORAGE_KEYS.checkerAiCache, cache);
}

function recordDictHistory(queryText) {
  const query = String(queryText || "").trim();
  if (!query) return;
  const lower = query.toLowerCase();
  const rest = state.dictHistory.filter((item) => item.query.toLowerCase() !== lower);
  state.dictHistory = [
    { query, timestamp: Date.now() },
    ...rest,
  ].slice(0, HISTORY_LIMITS.dict);
  saveHistory();
}

/* ============================================================
   2. アプリ全体の状態（State）
   ============================================================ */

const VALID_TABS = ["home", "translate", "checker", "map", "dictionary", "quiz", "manage"];
const DICT_PAGE_SIZE = 24;

function normalizeThemeName(themeName) {
  const mapped = LEGACY_THEME_MAP[themeName] || themeName;
  return VALID_THEMES.includes(mapped) ? mapped : "kinari";
}

const state = {
  activeTab: "home",
  theme: normalizeThemeName(loadStringStorage(STORAGE_KEYS.theme, "kinari")),
  pickupWordId: DEFAULT_DIALECT_WORDS[0].id,
  activeModalWordId: null,
  checkerQuery: "",
  checkerPrefillForAdd: "",
  checkerSamples: [],
  checkerAiLoading: false,
  checkerAiResult: null,
  checkerAiError: "",

  // 無料生成AI（Gemini API 無料枠）設定
  aiServerConfigured: false,
  aiBrowserKey: loadStringStorage(STORAGE_KEYS.aiBrowserKey, ""),
  aiSettingsOpen: false,

  // 方言変換画面の状態（デフォルト入力元は自動判定）
  translateSource: "auto",
  translateTarget: "福岡県",
  translateTargetSubArea: "all",
  translateInput: "",
  translateIntensity: "natural", // "natural" | "strong"
  translateLoading: false,
  translateRefining: false,
  translateDetecting: false,
  translateDetectedInfo: null,
  translateResult: null,
  translateCopied: false,
  voiceListening: false,
  voiceError: "",

  // マップ画面の状態（全国 → 地方 → 都道府県の2段階クローズアップに対応）
  isMapPanelOpen: false,      // 最初は大きい日本地図のみ表示し、タップで拡大＆パネルを開く
  mapZoomLevel: "national",   // "national" | "region" | "prefecture"
  selectedRegionId: "kansai",
  selectedPrefecture: null,
  selectedSubArea: "all",     // "all" | 地区名 | "県内全域・その他"
  detailSubTab: "words",      // "words" | "info"
  detailScopeMode: "pref",    // "pref" | "region"
  detailVisibleLimit: 15,     // 1度に表示する方言数（「もっと見る」で拡張）
  hoveredPrefCode: null,
  hoveredSubArea: null,
  macroFilter: "all",
  showBoundary: true,

  // Wiktionary リアルタイムAPI検索の状態
  wiktLiveStatus: "idle",     // "idle" | "loading" | "done" | "error"
  wiktLiveQuery: "",
  wiktLiveResults: [],
  wiktLiveError: "",

  // 図鑑画面の状態
  dictSearch: "",
  dictRegion: "all",
  dictPref: "all",
  dictSubArea: "all",
  dictCategory: "all",
  dictStatus: "all",
  dictPage: 1,

  // 学習データ・追加データ・履歴
  checkedWordIds: loadJsonStorage(STORAGE_KEYS.checked, []),
  customWords: loadJsonStorage(STORAGE_KEYS.customWords, []),
  syncedWords: loadJsonStorage(STORAGE_KEYS.syncedWords, []),
  syncUrl: loadStringStorage(STORAGE_KEYS.syncUrl, ""),
  autoSync: loadStringStorage(STORAGE_KEYS.autoSync, "false") === "true",
  checkerHistory: [],
  translateHistory: [],
  dictHistory: [],

  // データ追加・連携画面の状態
  manageSubTab: "manual",     // "manual" | "file" | "url"
  manageMessage: null,        // { type: "success" | "error", text: "..." }

  // 4択クイズの状態
  mapReturnToQuiz: false,
  quizExpandAllDetails: false,
  lastQuizResult: null,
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

let cachedAllWords = null;

/**
 * 単語リストのキャッシュを破棄します（追加・削除・外部同期したときに呼び出します）。
 */
function invalidateWordsCache() {
  cachedAllWords = null;
}

/**
 * 標準データ + Wiktionary一括収録データ + 外部URL同期データ + マイ追加データ を
 * 1つの配列にまとめて返します（1,000語以上でも高速に検索できるよう前計算をキャッシュします）。
 */
function getAllWords() {
  if (cachedAllWords) return cachedAllWords;

  const byId = new Map();
  const wiktList =
    typeof WIKTIONARY_DIALECT_WORDS !== "undefined"
      ? WIKTIONARY_DIALECT_WORDS
      : [];

  for (const w of DEFAULT_DIALECT_WORDS) byId.set(w.id, { ...w, source: "builtin" });
  for (const w of wiktList) byId.set(w.id, { ...w, source: "wiktionary" });
  for (const w of state.syncedWords) byId.set(w.id, { ...w, source: "synced" });
  for (const w of state.customWords) byId.set(w.id, { ...w, source: "custom" });

  cachedAllWords = Array.from(byId.values()).map((item) => ({
    ...item,
    _normWord: normalizeKana(item.word),
    _fuzzyWord: toFuzzyKana(item.word),
    _phonWord: kanaToPhonemes(item.word),
    _normRead: normalizeKana(item.reading || item.word),
    _fuzzyRead: toFuzzyKana(item.reading || item.word),
    _phonRead: kanaToPhonemes(item.reading || item.word),
    _searchText: `${item.word} ${item.reading} ${item.meaning} ${item.prefecture} ${item.subArea || ""} ${item.note}`.toLowerCase(),
  }));

  return cachedAllWords;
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

// ブラウザの音声入力（Web Speech API）対応チェック
function isVoiceInputSupported() {
  return (
    typeof window !== "undefined" &&
    Boolean(window.SpeechRecognition || window.webkitSpeechRecognition)
  );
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

function applyTheme(themeName, persist = true) {
  const validTheme = normalizeThemeName(themeName);
  state.theme = validTheme;
  if (typeof document !== "undefined" && document.documentElement) {
    document.documentElement.setAttribute("data-theme", validTheme);
    document.querySelectorAll("#theme-switcher [data-theme-choice]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.themeChoice === validTheme);
    });
  }
  if (persist) {
    saveStringStorage(STORAGE_KEYS.theme, validTheme);
  }
  if (state.activeTab === "map" && typeof renderMap === "function") {
    renderMap();
  }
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
  if (state.activeTab === "translate") renderTranslate();
  if (state.activeTab === "map") renderRegionDetail();
  if (state.activeTab === "checker") renderChecker();
  if (state.activeTab === "dictionary") renderDictionary();
  if (state.activeTab === "quiz") renderQuiz();
  if (state.activeModalWordId) renderWordModal();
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
 * 画面タブを切り替えます。URLのハッシュ（#home, #translate, #map など）も更新するため、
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
  if (targetTab === "home") {
    renderHome();
  } else if (targetTab === "translate") {
    renderTranslate();
  } else if (targetTab === "map") {
    renderMap();
    if (state.isMapPanelOpen) renderRegionDetail();
    updateMapReturnQuizBtn();
  } else if (targetTab === "checker") {
    if (state.checkerSamples.length === 0) {
      state.checkerSamples = generateRandomCheckerSamples();
    }
    renderChecker();
  } else if (targetTab === "dictionary") renderDictionary();
  else if (targetTab === "quiz") renderQuiz();
  else if (targetTab === "manage") renderManage();

  if (typeof window !== "undefined" && typeof window.scrollTo === "function") {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

/* ============================================================
   4. ヘッダー & ホーム画面の描画（列島ことばビジュアル付き）
   ============================================================ */

const HOME_ATLAS_CALLOUTS = [
  {
    word: "ちゅら",
    place: "沖縄・本島",
    regionId: "ryukyu",
    prefecture: "沖縄県",
    subArea: "首里・那覇（本島南部）地区",
    posStyle: "top:24%;left:4%;",
  },
  {
    word: "なまら",
    place: "北海道・道央",
    regionId: "hokkaido",
    prefecture: "北海道",
    subArea: "道央（札幌・石狩）地区",
    posStyle: "top:13%;right:5%;",
  },
  {
    word: "へばな",
    place: "青森・津軽",
    regionId: "tohoku",
    prefecture: "青森県",
    subArea: "津軽地区",
    posStyle: "top:37%;right:4%;",
  },
  {
    word: "きのどくな",
    place: "富山",
    regionId: "hokuriku",
    prefecture: "富山県",
    subArea: "all",
    posStyle: "top:46%;left:36%;",
  },
  {
    word: "じゃけぇ",
    place: "広島・安芸",
    regionId: "chugoku",
    prefecture: "広島県",
    subArea: "安芸（広島市・西部）地区",
    posStyle: "top:62%;left:14%;",
  },
  {
    word: "おおきに",
    place: "京都・洛中",
    regionId: "kansai",
    prefecture: "京都府",
    subArea: "京都市内（洛中）地区",
    posStyle: "top:67%;right:15%;",
  },
  {
    word: "ばり",
    place: "福岡・博多",
    regionId: "kyushu",
    prefecture: "福岡県",
    subArea: "福岡・博多（筑前）地区",
    posStyle: "top:82%;left:4%;",
  },
];

function buildHomeAtlasSvgMarkup() {
  if (typeof JAPAN_MAP_SVG === "undefined") return "";
  const [vx, vy, vw, vh] = JAPAN_MAP_SVG.viewBox;
  const inset = JAPAN_MAP_SVG.insetFrame;
  const boundaryPts = JAPAN_MAP_SVG.boundaryLine
    .map(([x, y]) => `${x},${y}`)
    .join(" ");

  const pathsHtml = PREFECTURES.map((pref) => {
    const geom = JAPAN_MAP_SVG.prefectures[pref.code];
    const region = REGION_BY_ID[pref.regionId];
    if (!geom || !region) return "";
    return `<path d="${geom.d}" fill="${region.color}" stroke="#fffdf9" stroke-width="1" stroke-linejoin="round" data-atlas-pref-path="${escapeHtml(pref.name)}"></path>`;
  }).join("");

  return `
    <svg class="home-atlas-svg" viewBox="${vx} ${vy} ${vw} ${vh}" role="img" aria-label="日本列島の方言分布シルエット">
      <rect x="${inset.x}" y="${inset.y}" width="${inset.width}" height="${inset.height}" rx="8"
        fill="#f9f6ee" fill-opacity="0.72" stroke="#b9b09c" stroke-width="1.2" stroke-dasharray="4 4"></rect>
      ${pathsHtml}
      <polyline points="${boundaryPts}" fill="none" stroke="#8a7f6d" stroke-width="1.8" stroke-dasharray="5 4" stroke-linecap="round"></polyline>
    </svg>
  `;
}

const NOTEBOOK_FOLIO_MAP = {
  home: { num: "01", label: "目次" },
  translate: { num: "02", label: "方言変換" },
  checker: { num: "03", label: "方言判定" },
  map: { num: "04", label: "日本地図" },
  dictionary: { num: "05", label: "言葉図鑑" },
  quiz: { num: "06", label: "四択問答" },
  manage: { num: "07", label: "語彙追加" },
};

function formatNotebookDateStamp(date = new Date()) {
  const days = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  const w = days[date.getDay()] || "";
  return `${y}.${m}.${d} ${w}`;
}

function renderHeader() {
  const allWords = getAllWords();
  const badge = document.getElementById("header-checked-badge");
  if (badge) {
    badge.textContent = `${state.checkedWordIds.length}/${allWords.length}`;
  }
  const colophon = document.getElementById("colophon-meta-text");
  if (colophon) {
    colophon.textContent = `47都道府県・${getTotalSubAreaCount()}地区 ことば組版`;
  }

  const folio = NOTEBOOK_FOLIO_MAP[state.activeTab] || NOTEBOOK_FOLIO_MAP.home;
  const dateStampEl = document.getElementById("notebook-date-stamp");
  if (dateStampEl) {
    dateStampEl.textContent = formatNotebookDateStamp();
  }
  const folioLabelEl = document.getElementById("notebook-folio-label");
  if (folioLabelEl) {
    folioLabelEl.textContent = `P.${folio.num} ${folio.label}`;
  }
  const footerFolioEl = document.getElementById("notebook-footer-folio");
  if (footerFolioEl) {
    footerFolioEl.textContent = `— ${folio.num} —`;
  }

  document.querySelectorAll(".nav-tab").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.tab === state.activeTab);
  });
}

function renderHome() {
  const container = document.getElementById("tab-home");
  if (!container) return;
  const allWords = getAllWords();
  const totalSubAreas = getTotalSubAreaCount();
  const checkedCount = state.checkedWordIds.filter((id) =>
    allWords.some((w) => w.id === id)
  ).length;
  const quizSummary = getActiveQuizResultSummary();

  let pickup = allWords.find((w) => w.id === state.pickupWordId);
  if (!pickup && allWords.length > 0) {
    pickup = allWords[0];
    state.pickupWordId = pickup.id;
  }
  const pickupRegion = pickup ? REGION_BY_ID[pickup.regionId] : null;
  const pickupCat = pickup ? CATEGORY_BY_ID[pickup.category] : null;
  const pickupSubArea = pickup ? getWordSubArea(pickup) : "";

  const menuItems = [
    {
      tab: "translate",
      num: "一",
      pageNum: "p.02",
      title: "方言変換",
      desc: "自分の文章を好きな地域の方言に変換（自動判定・音声入力対応）",
      badge: "",
    },
    {
      tab: "checker",
      num: "二",
      pageNum: "p.03",
      title: "方言判定",
      desc: "聞いた言葉から使われている地域や似た表現を検索",
      badge: "",
    },
    {
      tab: "map",
      num: "三",
      pageNum: "p.04",
      title: "日本地図",
      desc: "地方から都道府県・地区へと拡大して方言を一覧",
      badge: "47都道府県",
    },
    {
      tab: "dictionary",
      num: "四",
      pageNum: "p.05",
      title: "言葉図鑑",
      desc: "地域・地区・カテゴリ・キーワードで方言を検索",
      badge: `${checkedCount}/${allWords.length}`,
    },
    {
      tab: "quiz",
      num: "五",
      pageNum: "p.06",
      title: "四択問答",
      desc: "意味・都道府県・方言区画を4択クイズで出題",
      badge: quizSummary ? `前回 ${quizSummary.score}/${quizSummary.total}` : "",
    },
    {
      tab: "manage",
      num: "六",
      pageNum: "p.07",
      title: "語彙追加",
      desc: "地元の方言の登録やCSV・外部URL連携",
      badge: "",
    },
  ];

  const menuHtml = menuItems
    .map(
      (item) => `
      <button type="button" class="home-menu-row-btn" data-nav="${item.tab}">
        <span class="home-menu-row-num" aria-hidden="true">${item.num}</span>
        <span class="home-menu-row-body">
          <span class="home-menu-row-title">${escapeHtml(item.title)}</span>
          <span class="home-menu-row-desc">${escapeHtml(item.desc)}</span>
        </span>
        <span class="home-menu-row-right">
          ${
            item.badge
              ? `<span class="home-menu-row-badge">${escapeHtml(item.badge)}</span>`
              : ""
          }
          <span class="home-menu-row-leader" aria-hidden="true"></span>
          <span class="home-menu-row-folio">${escapeHtml(item.pageNum)}</span>
          <span class="home-menu-row-arrow" aria-hidden="true">→</span>
        </span>
      </button>
    `
    )
    .join("");

  const pickupHtml = pickup
    ? `
      <details class="ui-disclosure home-pickup-disclosure">
        <summary class="ui-disclosure-summary">
          <span class="disclosure-when-closed">今日のことば抄：${escapeHtml(pickup.word)}（${escapeHtml(pickup.prefecture)}）</span>
          <span class="disclosure-when-open">今日のことば抄を閉じる</span>
        </summary>
        <div class="ui-disclosure-body" style="margin-top:12px;">
          <div class="pickup-word-box techo-memo-note is-tappable-card" data-open-word-modal="${escapeHtml(pickup.id)}">
            <div class="pickup-header">
              <div class="pickup-top-tags" style="margin-bottom:0;">
                ${
                  pickupRegion
                    ? `<span class="dict-region-tag" style="background-color:${pickupRegion.color};border-color:${pickupRegion.activeColor}">${escapeHtml(pickupRegion.shortName)}</span>`
                    : ""
                }
                <span class="category-tag">${escapeHtml(pickup.prefecture)}</span>
                ${
                  !isWholePrefSubArea(pickupSubArea)
                    ? `<span class="category-tag is-subarea">${escapeHtml(pickupSubArea)}</span>`
                    : ""
                }
                ${
                  pickupCat
                    ? `<span class="category-tag">${escapeHtml(pickupCat.name)}</span>`
                    : ""
                }
              </div>
              <button type="button" id="pickup-shuffle-btn" class="icon-action-btn">
                別の方言
              </button>
            </div>
            <div class="pickup-word-row" style="margin-top:8px;">
              <div class="pickup-word">${escapeHtml(pickup.word)}</div>
              <div class="pickup-meaning" style="margin-top:0;">意味：${escapeHtml(pickup.meaning)}</div>
            </div>
            ${
              hasRealExample(pickup)
                ? `<div class="pickup-example">例：「${escapeHtml(pickup.example)}」</div>`
                : pickup.note
                ? `<div class="pickup-example">${escapeHtml(pickup.note)}</div>`
                : ""
            }
            <div class="card-tap-hint">タップで詳しい解説を開く</div>
          </div>
        </div>
      </details>
    `
    : "";

  const recentTranslate = state.translateHistory.slice(0, 3);
  const recentChecker = state.checkerHistory.slice(0, 3);
  const homeHistoryHtml =
    recentTranslate.length > 0 || recentChecker.length > 0
      ? `
      <details class="ui-disclosure home-history-disclosure">
        <summary class="ui-disclosure-summary">
          <span class="disclosure-when-closed">最近の履歴（変換 ${state.translateHistory.length}件・判定 ${state.checkerHistory.length}件）</span>
          <span class="disclosure-when-open">最近の履歴を閉じる</span>
        </summary>
        <div class="ui-disclosure-body home-history-body">
          ${
            recentTranslate.length > 0
              ? `<div class="home-history-group">
                  <div class="sub-heading">方言変換</div>
                  <div class="history-list">
                    ${recentTranslate
                      .map((item, idx) => {
                        const targetLbl = item.target === "standard" ? "標準語" : item.target;
                        const subLbl = item.targetSubArea && item.targetSubArea !== "all" ? `・${item.targetSubArea}` : "";
                        return `
                          <button type="button" class="history-list-row" data-home-history-translate="${idx}">
                            <span class="history-row-main">
                              <span class="history-row-text">${escapeHtml(item.input)} → <strong>${escapeHtml(item.output || "…")}</strong></span>
                              <span class="history-row-meta">${escapeHtml(targetLbl + subLbl)}・${escapeHtml(formatHistoryTime(item.timestamp))}</span>
                            </span>
                          </button>
                        `;
                      })
                      .join("")}
                  </div>
                </div>`
              : ""
          }
          ${
            recentChecker.length > 0
              ? `<div class="home-history-group">
                  <div class="sub-heading">方言判定</div>
                  <div class="history-chip-bar" style="margin-top:4px;">
                    ${recentChecker
                      .map(
                        (item) => `
                        <button type="button" class="sample-chip" data-home-history-checker="${escapeHtml(item.query)}">
                          ${escapeHtml(item.query)}${item.regionName ? `（${escapeHtml(item.regionName)}）` : ""}
                        </button>
                      `
                      )
                      .join("")}
                  </div>
                </div>`
              : ""
          }
        </div>
      </details>
    `
      : "";

  const dateStamp = formatNotebookDateStamp();
  container.innerHTML = `
    <div class="home-index-shell">
      <header class="card home-intro">
        <div class="home-intro-head">
          <div>
            <div class="home-intro-kicker">EX LIBRIS ・ 47都道府県・${totalSubAreas}地区 ことば目録</div>
            <h1 class="home-intro-title">方言手帖</h1>
            <p class="home-intro-sub">${escapeHtml(dateStamp)} ／ 使う機能を選んで頁を開いてください</p>
          </div>
          <div class="home-bookplate-seal" aria-hidden="true">言</div>
        </div>
        <div class="home-intro-meta">
          <span>収録語彙 <strong>${allWords.length}</strong> 語</span>
          <span aria-hidden="true">／</span>
          <span>対応地域 <strong>47</strong> 都道府県・<strong>${totalSubAreas}</strong> 地区</span>
          <span aria-hidden="true">／</span>
          <span>習得済み <strong>${checkedCount}</strong> 語</span>
        </div>
      </header>

      <nav class="home-vertical-menu" aria-label="機能一覧">
        <div class="home-toc-caption">
          <span>目次</span>
          <span class="home-toc-caption-en">TABLE OF CONTENTS</span>
        </div>
        ${menuHtml}
      </nav>

      ${pickupHtml}
      ${homeHistoryHtml}
    </div>
  `;
}

/* ============================================================
   5. 方言マップ（実47都道府県・2段階ズーム）& 詳細パネルの描画
   ============================================================ */

let currentMapViewBox = null;
let mapZoomAnimFrame = null;
let mapHoverLockedUntilMove = false;
let mapHoverLockPos = null;

function isSinglePrefRegion(regionId) {
  return PREFECTURES.filter((p) => p.regionId === regionId).length <= 1;
}

function zoomToNational() {
  state.mapZoomLevel = "national";
  state.isMapPanelOpen = false;
  state.selectedPrefecture = null;
  state.selectedSubArea = "all";
  state.hoveredPrefCode = null;
  state.hoveredSubArea = null;
  mapHoverLockedUntilMove = false;
  mapHoverLockPos = null;
  renderMap();
}

function zoomToRegion(regionId, openPanel = true) {
  const targetRegion = REGION_BY_ID[regionId] || DIALECT_REGIONS[0];
  state.selectedRegionId = targetRegion.id;
  state.selectedSubArea = "all";
  state.detailVisibleLimit = 15;
  state.isMapPanelOpen = openPanel;
  state.hoveredPrefCode = null;
  state.hoveredSubArea = null;
  mapHoverLockedUntilMove = true;
  mapHoverLockPos = null;

  const regionPrefs = PREFECTURES.filter((p) => p.regionId === targetRegion.id);
  if (regionPrefs.length === 1) {
    state.selectedPrefecture = regionPrefs[0].name;
    state.mapZoomLevel = "prefecture";
    state.detailScopeMode = "pref";
  } else {
    state.selectedPrefecture = null;
    state.mapZoomLevel = "region";
    state.detailScopeMode = "region";
  }

  renderMap();
  if (openPanel) renderRegionDetail();
}

function zoomToPrefecture(prefName, subArea = "all") {
  const pref = PREF_BY_NAME[prefName];
  if (!pref) return;
  state.selectedRegionId = pref.regionId;
  state.selectedPrefecture = pref.name;
  state.selectedSubArea = subArea || "all";
  state.mapZoomLevel = "prefecture";
  state.detailScopeMode = "pref";
  state.detailSubTab = "words";
  state.detailVisibleLimit = 15;
  state.isMapPanelOpen = true;
  state.hoveredPrefCode = null;
  state.hoveredSubArea = null;
  mapHoverLockedUntilMove = true;
  mapHoverLockPos = null;

  renderMap();
  renderRegionDetail();
}

function stepRegion(delta) {
  const currentIdx = DIALECT_REGIONS.findIndex(
    (r) => r.id === state.selectedRegionId
  );
  const baseIdx = currentIdx >= 0 ? currentIdx : 0;
  const nextIdx =
    (baseIdx + delta + DIALECT_REGIONS.length) % DIALECT_REGIONS.length;
  zoomToRegion(DIALECT_REGIONS[nextIdx].id, true);
}

function stepPrefecture(delta) {
  if (
    state.mapZoomLevel === "prefecture" &&
    !isSinglePrefRegion(state.selectedRegionId)
  ) {
    const regionPrefs = PREFECTURES.filter(
      (p) => p.regionId === state.selectedRegionId
    );
    const idx = regionPrefs.findIndex(
      (p) => p.name === state.selectedPrefecture
    );
    const baseIdx = idx >= 0 ? idx : 0;
    const nextIdx = (baseIdx + delta + regionPrefs.length) % regionPrefs.length;
    zoomToPrefecture(regionPrefs[nextIdx].name);
    return;
  }
  stepRegion(delta);
}

function goMapStepBack() {
  if (
    state.mapZoomLevel === "prefecture" &&
    !isSinglePrefRegion(state.selectedRegionId)
  ) {
    zoomToRegion(state.selectedRegionId, true);
  } else {
    zoomToNational();
  }
}

function fitBBoxToMapViewBox(bbox, padRatio, minW) {
  if (typeof JAPAN_MAP_SVG === "undefined" || !bbox) {
    return [0, 0, 800, 840];
  }
  const canvasW = JAPAN_MAP_SVG.width;
  const canvasH = JAPAN_MAP_SVG.height;
  const aspect = canvasW / canvasH;

  const neededW = Math.max(
    bbox.w * (1 + padRatio * 2),
    bbox.h * (1 + padRatio * 2) * aspect
  );
  const w = Math.min(canvasW, Math.max(minW, neededW));
  const h = w / aspect;

  let x = bbox.x + bbox.w / 2 - w / 2;
  let y = bbox.y + bbox.h / 2 - h / 2;

  x = Math.max(0, Math.min(canvasW - w, x));
  y = Math.max(0, Math.min(canvasH - h, y));

  return [
    Math.round(x * 10) / 10,
    Math.round(y * 10) / 10,
    Math.round(w * 10) / 10,
    Math.round(h * 10) / 10,
  ];
}

function computeTargetViewBox() {
  if (typeof JAPAN_MAP_SVG === "undefined") {
    return [0, 0, 800, 840];
  }
  const fullVb = JAPAN_MAP_SVG.viewBox;

  if (state.mapZoomLevel === "prefecture" && state.selectedPrefecture) {
    const pref = PREF_BY_NAME[state.selectedPrefecture];
    const geom = pref ? JAPAN_MAP_SVG.prefectures[pref.code] : null;
    if (geom) {
      return fitBBoxToMapViewBox(geom.bbox, 0.65, 165);
    }
  }

  if (
    state.mapZoomLevel === "region" ||
    state.mapZoomLevel === "prefecture"
  ) {
    const rb = JAPAN_MAP_SVG.regionBBoxes[state.selectedRegionId];
    if (rb) {
      return fitBBoxToMapViewBox(rb, 0.24, 225);
    }
  }

  return fullVb.slice();
}

function animateMapViewBox(svg, targetVb) {
  if (!svg) return;
  const targetStr = targetVb.join(" ");

  if (
    !currentMapViewBox ||
    typeof window === "undefined" ||
    typeof window.requestAnimationFrame !== "function"
  ) {
    currentMapViewBox = targetVb.slice();
    svg.setAttribute("viewBox", targetStr);
    return;
  }

  const startVb = currentMapViewBox.slice();
  const changed = startVb.some((v, i) => Math.abs(v - targetVb[i]) > 0.5);
  if (!changed) {
    currentMapViewBox = targetVb.slice();
    svg.setAttribute("viewBox", targetStr);
    return;
  }

  if (mapZoomAnimFrame) {
    window.cancelAnimationFrame(mapZoomAnimFrame);
    mapZoomAnimFrame = null;
  }

  const duration = 380;
  const startTime =
    typeof performance !== "undefined" ? performance.now() : Date.now();

  const step = (now) => {
    const elapsed = Math.max(0, now - startTime);
    const t = Math.min(1, elapsed / duration);
    const eased = 1 - Math.pow(1 - t, 3);

    const frameVb = startVb.map(
      (s, idx) => Math.round((s + (targetVb[idx] - s) * eased) * 10) / 10
    );
    currentMapViewBox = frameVb;
    svg.setAttribute("viewBox", frameVb.join(" "));

    if (t < 1) {
      mapZoomAnimFrame = window.requestAnimationFrame(step);
    } else {
      currentMapViewBox = targetVb.slice();
      svg.setAttribute("viewBox", targetStr);
      mapZoomAnimFrame = null;
    }
  };

  mapZoomAnimFrame = window.requestAnimationFrame(step);
}

function updateMapStatusBar() {
  const bar = document.getElementById("map-status-bar");
  if (!bar) return;

  if (state.mapZoomLevel === "prefecture" && state.hoveredSubArea) {
    bar.innerHTML = `<strong>${escapeHtml(state.hoveredSubArea)}</strong> ― クリックでこの地区の方言を表示`;
    return;
  }

  const hoveredPref = PREFECTURES.find((p) => p.code === state.hoveredPrefCode);
  if (hoveredPref) {
    const region = REGION_BY_ID[hoveredPref.regionId];
    if (state.mapZoomLevel === "national") {
      bar.innerHTML = `<strong>${escapeHtml(region.name)}</strong>（${escapeHtml(hoveredPref.name)}付近）― クリックで地方全体を表示`;
    } else if (
      state.mapZoomLevel === "region" &&
      hoveredPref.regionId === state.selectedRegionId
    ) {
      bar.innerHTML = `<strong>${escapeHtml(hoveredPref.name)}</strong> ― クリックでこの県へ拡大`;
    } else if (hoveredPref.regionId !== state.selectedRegionId) {
      bar.innerHTML = `<strong>${escapeHtml(hoveredPref.name)}</strong>（${escapeHtml(region.name)}）― クリックで切り替え`;
    } else {
      bar.innerHTML = `<strong>${escapeHtml(hoveredPref.name)}</strong> を表示中`;
    }
    return;
  }

  if (state.mapZoomLevel === "national") {
    bar.textContent = "地方をクリックすると拡大します";
  } else if (state.mapZoomLevel === "region") {
    const reg = REGION_BY_ID[state.selectedRegionId];
    bar.innerHTML = `<strong>${escapeHtml(reg.name)}</strong>（地方全体を表示中）― 県をクリックでさらに絞り込み`;
  } else if (state.selectedSubArea && state.selectedSubArea !== "all") {
    bar.innerHTML = `<strong>${escapeHtml(state.selectedPrefecture)}・${escapeHtml(state.selectedSubArea)}</strong> を表示中 ― 地図の地区バッジをクリックで切替`;
  } else {
    bar.innerHTML = `<strong>${escapeHtml(state.selectedPrefecture)}</strong> ― 地図上の地区バッジをクリックして絞り込み`;
  }
}

function renderMapZoomNav() {
  const nav = document.getElementById("map-zoom-nav");
  const prevEdge = document.getElementById("map-arrow-prev");
  const nextEdge = document.getElementById("map-arrow-next");
  if (!nav) return;

  const isZoomed = state.mapZoomLevel !== "national";
  nav.hidden = !isZoomed;
  if (prevEdge) prevEdge.hidden = !isZoomed;
  if (nextEdge) nextEdge.hidden = !isZoomed;

  if (!isZoomed) {
    nav.innerHTML = "";
    return;
  }

  const region = REGION_BY_ID[state.selectedRegionId] || DIALECT_REGIONS[0];
  const singlePref = isSinglePrefRegion(region.id);
  const isPrefZoom = state.mapZoomLevel === "prefecture";
  const hasSubFilter = isPrefZoom && state.selectedSubArea && state.selectedSubArea !== "all";

  const backParts = [];
  if (hasSubFilter) {
    backParts.push(`
      <button type="button" class="zoom-nav-btn is-back" data-map-back="pref-all">
        ← ${escapeHtml(state.selectedPrefecture)}全体へ
      </button>
    `);
  }
  if (isPrefZoom && !singlePref) {
    backParts.push(`
      <button type="button" class="zoom-nav-btn ${hasSubFilter ? "" : "is-back"}" data-map-back="region">
        ← ${escapeHtml(region.shortName)}へ戻る
      </button>
      <button type="button" class="zoom-nav-btn" data-map-back="national">
        全国へ
      </button>
    `);
  } else {
    backParts.push(`
      <button type="button" class="zoom-nav-btn ${hasSubFilter ? "" : "is-back"}" data-map-back="national">
        ← 全国へ戻る
      </button>
    `);
  }
  const backButtonsHtml = backParts.join("");

  const breadcrumbHtml = hasSubFilter
    ? `日本全国 <span class="crumb-sep">›</span> ${escapeHtml(region.shortName)} <span class="crumb-sep">›</span> ${escapeHtml(state.selectedPrefecture)} <span class="crumb-sep">›</span> <strong>${escapeHtml(state.selectedSubArea)}</strong>`
    : isPrefZoom
    ? `日本全国 <span class="crumb-sep">›</span> ${escapeHtml(region.shortName)} <span class="crumb-sep">›</span> <strong>${escapeHtml(state.selectedPrefecture)}</strong>`
    : `日本全国 <span class="crumb-sep">›</span> <strong>${escapeHtml(region.name)}</strong>`;

  let stepControlsHtml = "";
  if (isPrefZoom && !singlePref) {
    stepControlsHtml = `
      <button type="button" class="zoom-nav-btn" data-map-step-pref="-1" title="同じ地方の前の県へ">
        ‹ 前の県
      </button>
      <button type="button" class="zoom-nav-btn" data-map-step-pref="1" title="同じ地方の次の県へ">
        次の県 ›
      </button>
      <button type="button" class="zoom-nav-btn is-subtle" data-map-step-region="-1" title="前の地方へ">
        ‹ 地方
      </button>
      <button type="button" class="zoom-nav-btn is-subtle" data-map-step-region="1" title="次の地方へ">
        地方 ›
      </button>
    `;
    if (prevEdge) prevEdge.setAttribute("aria-label", "前の県へ移動");
    if (nextEdge) nextEdge.setAttribute("aria-label", "次の県へ移動");
  } else {
    stepControlsHtml = `
      <button type="button" class="zoom-nav-btn" data-map-step-region="-1" title="前の地方へ">
        ‹ 前の地方
      </button>
      <button type="button" class="zoom-nav-btn" data-map-step-region="1" title="次の地方へ">
        次の地方 ›
      </button>
    `;
    if (prevEdge) prevEdge.setAttribute("aria-label", "前の地方へ移動");
    if (nextEdge) nextEdge.setAttribute("aria-label", "次の地方へ移動");
  }

  nav.innerHTML = `
    <div class="zoom-nav-left">${backButtonsHtml}</div>
    <div class="zoom-nav-crumb">${breadcrumbHtml}</div>
    <div class="zoom-nav-right">${stepControlsHtml}</div>
  `;
}

function applyMapHoverClasses() {
  const svg = document.getElementById("japan-map");
  if (!svg) return;
  svg.querySelectorAll(".pref-shape-group").forEach((el) => {
    el.classList.remove("is-hovered-region", "is-hovered-pref");
  });

  if (!state.hoveredPrefCode) return;
  const hoveredPref = PREF_BY_CODE[state.hoveredPrefCode];
  if (!hoveredPref) return;

  if (
    state.mapZoomLevel === "national" ||
    hoveredPref.regionId !== state.selectedRegionId
  ) {
    svg
      .querySelectorAll(`.pref-shape-group[data-region-id="${hoveredPref.regionId}"]`)
      .forEach((el) => el.classList.add("is-hovered-region"));
  } else {
    svg
      .querySelectorAll(`.pref-shape-group[data-code="${state.hoveredPrefCode}"]`)
      .forEach((el) => el.classList.add("is-hovered-pref"));
  }
}

function renderMap() {
  const workspace = document.getElementById("map-workspace");
  if (workspace) {
    workspace.classList.toggle("is-panel-open", state.isMapPanelOpen);
  }

  const boundaryBtn = document.getElementById("boundary-toggle-btn");
  if (boundaryBtn) {
    boundaryBtn.classList.toggle("is-on", state.showBoundary);
  }

  const filterBar = document.getElementById("macro-filter-bar");
  if (filterBar) {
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
  }

  const descBox = document.getElementById("macro-description-box");
  if (descBox) {
    const activeMacro = MACRO_GROUPS.find((m) => m.id === state.macroFilter);
    if (activeMacro) {
      descBox.hidden = false;
      descBox.innerHTML = `<strong>${escapeHtml(activeMacro.name)}：</strong>${escapeHtml(activeMacro.description)}`;
    } else {
      descBox.hidden = true;
    }
  }

  renderMapZoomNav();

  const svg = document.getElementById("japan-map");
  if (svg && typeof JAPAN_MAP_SVG !== "undefined") {
    const targetVb = computeTargetViewBox();
    const targetW = targetVb[2];
    const strokeScale = targetW / JAPAN_MAP_SVG.width;
    const isNational = state.mapZoomLevel === "national";
    const inset = JAPAN_MAP_SVG.insetFrame;
    const insetOpacity =
      isNational || state.selectedRegionId === "ryukyu" ? 1 : 0.28;

    svg.dataset.zoom = state.mapZoomLevel;

    let svgContent = `
      <g class="okinawa-inset-frame pref-shape-group" data-code="47" data-region-id="ryukyu" style="opacity:${insetOpacity}" role="button" tabindex="0" aria-label="沖縄県（琉球方言）">
        <rect class="okinawa-inset-rect" x="${inset.x}" y="${inset.y}" width="${inset.width}" height="${inset.height}" rx="8"
          fill="var(--map-inset-bg)" fill-opacity="0.92" stroke="var(--map-inset-stroke)" stroke-width="${(1.6 * strokeScale).toFixed(2)}" stroke-dasharray="5 4" />
        <text x="${inset.labelX}" y="${inset.labelY}" class="inset-label" font-size="${Math.max(5.5, 11 * strokeScale).toFixed(1)}">沖縄・南西諸島</text>
      </g>
    `;

    // 選択中の県を最後に描画して境界線が最前面に来るように並べる
    const orderedPrefs = [...PREFECTURES].sort((a, b) => {
      const aScore =
        a.name === state.selectedPrefecture
          ? 3
          : a.regionId === state.selectedRegionId
          ? 2
          : 1;
      const bScore =
        b.name === state.selectedPrefecture
          ? 3
          : b.regionId === state.selectedRegionId
          ? 2
          : 1;
      return aScore - bScore;
    });

    for (const pref of orderedPrefs) {
      const geom = JAPAN_MAP_SVG.prefectures[pref.code];
      if (!geom) continue;
      const region = REGION_BY_ID[pref.regionId];

      const isActiveRegion = pref.regionId === state.selectedRegionId;
      const isRegionSelected =
        state.mapZoomLevel === "region" && isActiveRegion;
      const isPrefSelected =
        state.mapZoomLevel === "prefecture" &&
        state.selectedPrefecture === pref.name;
      const matchesMacro =
        state.macroFilter === "all" || region.macroGroup === state.macroFilter;

      let fillColor = region.color;
      let strokeColor = "var(--map-stroke)";
      let strokeWidth = 1.05 * strokeScale;
      let opacity = matchesMacro ? 1 : 0.22;

      if (!isNational) {
        if (!isActiveRegion) {
          fillColor = "var(--map-inactive-fill)";
          strokeColor = "var(--map-inactive-stroke)";
          strokeWidth = 0.85 * strokeScale;
          opacity = 0.68;
        } else if (isPrefSelected) {
          fillColor = region.activeColor;
          strokeColor = "var(--text-main)";
          strokeWidth = 2.4 * strokeScale;
          opacity = 1;
        } else if (isRegionSelected) {
          // 地方表示中は地方内の全県を均一に選択表示する（特定の県だけ強調しない）
          fillColor = region.color;
          strokeColor = region.activeColor;
          strokeWidth = 1.75 * strokeScale;
          opacity = 1;
        } else {
          fillColor = region.color;
          strokeColor = "var(--map-stroke)";
          strokeWidth = 1.15 * strokeScale;
          opacity = 0.9;
        }
      }

      const stateClass = isPrefSelected
        ? "is-pref-selected"
        : isRegionSelected
        ? "is-region-selected"
        : "";

      svgContent += `
        <g class="pref-shape-group ${stateClass}" data-code="${pref.code}" data-region-id="${pref.regionId}" style="opacity:${opacity}" role="button" tabindex="0" aria-label="${escapeHtml(pref.name)}（${escapeHtml(region.name)}）">
          <path d="${geom.d}" fill="${fillColor}" stroke="${strokeColor}" stroke-width="${(pref.code === "47" ? strokeWidth * 0.85 : strokeWidth).toFixed(2)}" stroke-linejoin="round" class="pref-shape-path" />
        </g>
      `;
    }

    // 東西方言の境界線
    if (state.showBoundary && JAPAN_MAP_SVG.boundaryLine) {
      const pts = JAPAN_MAP_SVG.boundaryLine
        .map(([x, y]) => `${x},${y}`)
        .join(" ");
      const tagPos = JAPAN_MAP_SVG.boundaryLabelPos;
      const tagW = 128 * strokeScale;
      const tagH = 20 * strokeScale;
      const tagFontSize = Math.max(5.2, 9.8 * strokeScale);

      svgContent += `
        <g class="boundary-overlay">
          <polyline points="${pts}" fill="none" stroke="var(--map-boundary)"
            stroke-width="${(2.4 * strokeScale).toFixed(2)}" stroke-dasharray="${(6 * strokeScale).toFixed(1)} ${(4 * strokeScale).toFixed(1)}" stroke-linecap="round" stroke-linejoin="round" />
          ${
            isNational ||
            ["hokuriku", "tokai_tosan", "kansai", "kanto"].includes(
              state.selectedRegionId
            )
              ? `<rect x="${(tagPos.x - tagW / 2).toFixed(1)}" y="${(tagPos.y - tagH / 2).toFixed(1)}" width="${tagW.toFixed(1)}" height="${tagH.toFixed(1)}" rx="${(tagH / 2).toFixed(1)}" fill="var(--map-tag-bg)" />
                 <text x="${tagPos.x}" y="${tagPos.y}" text-anchor="middle" dominant-baseline="central"
                   fill="var(--map-tag-text)" class="boundary-tag-text" font-size="${tagFontSize.toFixed(1)}">糸魚川〜浜名湖ライン</text>`
              : ""
          }
        </g>
      `;
    }

    // ラベル描画（全国時は10区画名、拡大時はアクティブ地方の都道府県名・県ズーム時は県内地区バッジ）
    if (isNational) {
      const regionLabelsHtml = DIALECT_REGIONS.map((reg) => {
        const pos = JAPAN_MAP_SVG.regionLabelPos[reg.id];
        if (!pos) return "";
        const matchesMacro =
          state.macroFilter === "all" || reg.macroGroup === state.macroFilter;
        return `
          <text x="${pos.x}" y="${pos.y}" text-anchor="middle" dominant-baseline="central"
            class="region-map-label" style="opacity:${matchesMacro ? 1 : 0.25}">${escapeHtml(reg.shortName)}</text>
        `;
      }).join("");
      svgContent += `<g class="map-labels-layer">${regionLabelsHtml}</g>`;
    } else if (state.mapZoomLevel === "prefecture" && state.selectedPrefecture) {
      const labelFontSize = Math.max(4.4, Math.min(11, targetW / 44));
      const siblingPrefsHtml = PREFECTURES.filter(
        (p) =>
          p.regionId === state.selectedRegionId &&
          p.name !== state.selectedPrefecture
      )
        .map((pref) => {
          const geom = JAPAN_MAP_SVG.prefectures[pref.code];
          if (!geom) return "";
          return `
            <text x="${geom.cx}" y="${geom.cy}" text-anchor="middle" dominant-baseline="central"
              class="pref-map-label" style="opacity:0.7"
              font-size="${(labelFontSize * 0.88).toFixed(1)}">${escapeHtml(pref.shortName)}</text>
          `;
        })
        .join("");

      const selectedPrefObj = PREF_BY_NAME[state.selectedPrefecture];
      const selectedGeom = selectedPrefObj
        ? JAPAN_MAP_SVG.prefectures[selectedPrefObj.code]
        : null;
      const subAreas = getPrefectureSubAreas(state.selectedPrefecture);
      const prefWords = getAllWords().filter((w) =>
        w.prefecture.includes(state.selectedPrefecture)
      );

      let subPinsHtml = "";
      if (selectedGeom && subAreas.length > 0) {
        const pinFontSize = Math.max(3.6, Math.min(9.5, targetW / 44));
        const pinH = pinFontSize * 1.95;
        const padX = Math.max(1.8, 3.2 * strokeScale);
        const padY = Math.max(1.5, 2.4 * strokeScale);
        const vbX = targetVb[0];
        const vbY = targetVb[1];
        const vbW = targetVb[2];
        const vbH = targetVb[3];

        const pins = subAreas.map((sub, idx) => {
          const label = sub.shortName || sub.name.replace(/地区$/, "");
          const pinW = Math.max(
            pinFontSize * 3.2,
            (label.length + 1.2) * pinFontSize * 1.05
          );
          return {
            sub,
            label,
            idx,
            w: pinW,
            h: pinH,
            x: selectedGeom.bbox.x + selectedGeom.bbox.w * (sub.rx ?? 0.5),
            y: selectedGeom.bbox.y + selectedGeom.bbox.h * (sub.ry ?? 0.5),
            cnt: prefWords.filter((w) => getWordSubArea(w) === sub.name).length,
          };
        });

        // 狭い県でもラベル同士が重ならないようペア反発で調整
        const clampPin = (p) => {
          p.x = Math.max(
            vbX + p.w / 2 + 3,
            Math.min(vbX + vbW - p.w / 2 - 3, p.x)
          );
          p.y = Math.max(
            vbY + p.h / 2 + 3,
            Math.min(vbY + vbH - p.h / 2 - 3, p.y)
          );
        };
        for (let iter = 0; iter < 16; iter++) {
          let moved = false;
          for (let i = 0; i < pins.length; i++) {
            for (let j = i + 1; j < pins.length; j++) {
              const a = pins[i];
              const b = pins[j];
              const reqX = (a.w + b.w) / 2 + padX;
              const reqY = (a.h + b.h) / 2 + padY;
              let dx = b.x - a.x;
              let dy = b.y - a.y;
              if (Math.abs(dx) < reqX && Math.abs(dy) < reqY) {
                moved = true;
                if (Math.abs(dx) < 0.1 && Math.abs(dy) < 0.1) {
                  dy = (j - i) * 0.5;
                }
                const penX = reqX - Math.abs(dx);
                const penY = reqY - Math.abs(dy);
                if (penY <= penX) {
                  const sgn = dy >= 0 ? 1 : -1;
                  a.y -= sgn * (penY / 2 + 0.3);
                  b.y += sgn * (penY / 2 + 0.3);
                } else {
                  const sgn = dx >= 0 ? 1 : -1;
                  a.x -= sgn * (penX / 2 + 0.3);
                  b.x += sgn * (penX / 2 + 0.3);
                }
              }
            }
          }
          pins.forEach(clampPin);
          if (!moved) break;
        }

        subPinsHtml = pins
          .map((p) => {
            const isActive = state.selectedSubArea === p.sub.name;
            const rxAttr = (p.h * 0.25).toFixed(2);
            const sw = Math.max(0.45, 0.95 * strokeScale).toFixed(2);
            return `
              <g class="subarea-map-pin ${isActive ? "is-active" : ""}" data-map-subarea="${escapeHtml(p.sub.name)}" data-x="${p.x.toFixed(1)}" data-y="${p.y.toFixed(1)}" data-w="${p.w.toFixed(1)}" data-h="${p.h.toFixed(1)}" role="button" tabindex="0" aria-label="${escapeHtml(p.sub.name)}（${p.cnt}語）">
                <rect class="subarea-pin-bg" x="${(p.x - p.w / 2).toFixed(1)}" y="${(p.y - p.h / 2).toFixed(1)}" width="${p.w.toFixed(1)}" height="${p.h.toFixed(1)}" rx="${rxAttr}" stroke-width="${sw}" />
                <text class="subarea-pin-text" x="${p.x.toFixed(1)}" y="${p.y.toFixed(1)}" text-anchor="middle" dominant-baseline="central" font-size="${pinFontSize.toFixed(1)}">${escapeHtml(p.label)}</text>
              </g>
            `;
          })
          .join("");
      }

      svgContent += `<g class="map-labels-layer">${siblingPrefsHtml}${subPinsHtml}</g>`;
    } else {
      const labelFontSize = Math.max(4.6, Math.min(11.5, targetW / 44));
      const prefLabelsHtml = PREFECTURES.filter(
        (p) => p.regionId === state.selectedRegionId
      )
        .map((pref) => {
          const geom = JAPAN_MAP_SVG.prefectures[pref.code];
          if (!geom) return "";
          const isSelected =
            state.mapZoomLevel === "prefecture" &&
            state.selectedPrefecture === pref.name;
          return `
            <text x="${geom.cx}" y="${geom.cy}" text-anchor="middle" dominant-baseline="central"
              class="pref-map-label ${isSelected ? "is-selected" : ""}"
              font-size="${labelFontSize.toFixed(1)}">${escapeHtml(pref.shortName)}</text>
          `;
        })
        .join("");
      svgContent += `<g class="map-labels-layer">${prefLabelsHtml}</g>`;
    }

    svg.innerHTML = svgContent;
    applyMapHoverClasses();
    animateMapViewBox(svg, targetVb);
  }

  updateMapStatusBar();

  const legendGrid = document.getElementById("legend-grid");
  if (legendGrid) {
    legendGrid.innerHTML = DIALECT_REGIONS.map((region) => {
      const isSelected =
        state.mapZoomLevel !== "national" && state.selectedRegionId === region.id;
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

  updateMapReturnQuizBtn();
}

function renderRegionDetail() {
  const panel = document.getElementById("region-detail");
  if (!panel) return;
  const allWords = getAllWords();
  const region = REGION_BY_ID[state.selectedRegionId] || DIALECT_REGIONS[0];
  const macroGroup = MACRO_GROUPS.find((m) => m.id === region.macroGroup);
  const regionPrefs = PREFECTURES.filter((p) => p.regionId === region.id);
  const regionWords = allWords.filter((w) => w.regionId === region.id);
  const prefWords = state.selectedPrefecture
    ? regionWords.filter((w) => w.prefecture.includes(state.selectedPrefecture))
    : [];

  const prefSubAreas = state.selectedPrefecture
    ? getPrefectureSubAreas(state.selectedPrefecture)
    : [];

  // 県が選ばれているときは「この県のみ」か「区画全体」かを切り替えられる
  const showOnlyPref =
    state.selectedPrefecture &&
    state.detailScopeMode === "pref" &&
    prefWords.length > 0;

  let displayWords = showOnlyPref ? prefWords : regionWords;
  let activeSubAreaObj = null;

  if (showOnlyPref && state.selectedSubArea !== "all") {
    if (state.selectedSubArea === "県内全域・その他") {
      displayWords = prefWords.filter((w) =>
        isWholePrefSubArea(getWordSubArea(w))
      );
    } else {
      activeSubAreaObj =
        prefSubAreas.find((s) => s.name === state.selectedSubArea) || null;
      displayWords = prefWords.filter(
        (w) => getWordSubArea(w) === state.selectedSubArea
      );
    }
  }

  const visibleWords = displayWords.slice(0, state.detailVisibleLimit);
  const remainingWordsCount = Math.max(0, displayWords.length - visibleWords.length);

  const prefChipsHtml = regionPrefs
    .map((p) => {
      const isSelected = state.selectedPrefecture === p.name;
      return `<button type="button" class="pref-chip ${isSelected ? "is-selected" : ""}" data-pref-name="${escapeHtml(p.name)}">${escapeHtml(p.name)}</button>`;
    })
    .join("");

  // 県内「〇〇地区」絞り込みバー（県が選択されているときに表示）
  let subAreaSectionHtml = "";
  if (showOnlyPref && prefSubAreas.length > 0) {
    const wholeCount = prefWords.filter((w) =>
      isWholePrefSubArea(getWordSubArea(w))
    ).length;

    const subChipsHtml = [
      `<button type="button" class="subarea-chip ${state.selectedSubArea === "all" ? "is-selected" : ""}" data-subarea-name="all">すべて (${prefWords.length})</button>`,
      ...prefSubAreas.map((sub) => {
        const cnt = prefWords.filter((w) => getWordSubArea(w) === sub.name).length;
        const activeCls = state.selectedSubArea === sub.name ? "is-selected" : "";
        return `<button type="button" class="subarea-chip ${activeCls}" data-subarea-name="${escapeHtml(sub.name)}">${escapeHtml(sub.name)} (${cnt})</button>`;
      }),
      wholeCount > 0
        ? `<button type="button" class="subarea-chip ${state.selectedSubArea === "県内全域・その他" ? "is-selected" : ""}" data-subarea-name="県内全域・その他">県内全域 (${wholeCount})</button>`
        : "",
    ].join("");

    subAreaSectionHtml = `
      <div class="subarea-filter-box">
        <div class="sub-heading">${escapeHtml(state.selectedPrefecture)}内の地区</div>
        <div class="subarea-chips">${subChipsHtml}</div>
        ${
          activeSubAreaObj
            ? `<details class="ui-disclosure" style="margin-top:8px;">
                <summary class="ui-disclosure-summary">
                  <span class="disclosure-when-closed">${escapeHtml(activeSubAreaObj.name)}の特徴を見る</span>
                  <span class="disclosure-when-open">閉じる</span>
                </summary>
                <div class="ui-disclosure-body">${escapeHtml(activeSubAreaObj.note)}</div>
              </details>`
            : ""
        }
      </div>
    `;
  }

  const wordsHtml =
    visibleWords.length > 0
      ? visibleWords
          .map((item) => {
            const isChecked = state.checkedWordIds.includes(item.id);
            const isHighlighted =
              state.selectedPrefecture &&
              item.prefecture.includes(state.selectedPrefecture);
            const cat = CATEGORY_BY_ID[item.category];
            const subAreaLabel = getWordSubArea(item);
            const sourceBadge =
              item.source === "wiktionary"
                ? `<span class="source-badge is-wikt">Wiktionary</span>`
                : item.source === "custom"
                ? `<span class="source-badge is-custom">マイ追加</span>`
                : "";

            return `
              <article class="word-preview-card is-tappable-card ${isHighlighted ? "is-highlighted" : ""}" data-open-word-modal="${escapeHtml(item.id)}">
                <div class="word-card-top">
                  <div>
                    <div class="word-main-row">
                      <span class="word-text">${escapeHtml(item.word)}</span>
                      ${
                        item.word !== item.reading
                          ? `<span class="word-reading">（${escapeHtml(item.reading)}）</span>`
                          : ""
                      }
                      ${sourceBadge}
                    </div>
                    <div class="word-pref-label">
                      ${escapeHtml(item.prefecture)}${
                        !isWholePrefSubArea(subAreaLabel)
                          ? `・${escapeHtml(subAreaLabel)}`
                          : ""
                      }${cat ? ` ／ ${escapeHtml(cat.name)}` : ""}
                    </div>
                  </div>
                  <div class="word-card-actions">
                    <button type="button" class="check-btn ${isChecked ? "is-checked" : ""}" data-check-word="${escapeHtml(item.id)}">
                      ${isChecked ? "覚えた済み" : "覚えた"}
                    </button>
                  </div>
                </div>
                <div class="word-meaning">意味：${escapeHtml(item.meaning)}</div>
              </article>
            `;
          })
          .join("")
      : `<div class="subarea-empty-box">
          <p>この地区（${escapeHtml(state.selectedSubArea)}）に限定タグ付けされた語はまだありません。</p>
          <button type="button" class="link-reset-btn" data-subarea-name="all">${escapeHtml(state.selectedPrefecture)}のすべての方言を見る</button>
        </div>`;

  // 特徴・豆知識タブ（選択中の県があればその県の地区解説も一覧表示）
  const prefSubAreasInfoHtml =
    state.selectedPrefecture && prefSubAreas.length > 0
      ? `
        <div class="subarea-overview-section">
          <div class="sub-heading">${escapeHtml(state.selectedPrefecture)}の主な方言地区</div>
          <div class="subarea-overview-list">
            ${prefSubAreas
              .map(
                (sub) => `
              <button type="button" class="subarea-overview-item" data-jump-subarea="${escapeHtml(sub.name)}">
                <div class="subarea-overview-name">${escapeHtml(sub.name)}</div>
                <div class="subarea-overview-note">${escapeHtml(sub.note)}</div>
              </button>
            `
              )
              .join("")}
          </div>
        </div>
      `
      : "";

  const subtabBody =
    state.detailSubTab === "words"
      ? `
        <div class="pref-chips-section">
          <div class="sub-heading">都道府県</div>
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

        ${subAreaSectionHtml}

        <div class="word-preview-list">${wordsHtml}</div>
        ${
          remainingWordsCount > 0
            ? `<div class="map-more-row">
                <button type="button" class="btn-secondary" data-detail-more style="flex:0 0 auto;">
                  もっと見る（残り ${remainingWordsCount} 語）
                </button>
              </div>`
            : ""
        }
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
        <details class="ui-disclosure" style="margin-top:12px;">
          <summary class="ui-disclosure-summary">
            <span class="disclosure-when-closed">豆知識を見る</span>
            <span class="disclosure-when-open">閉じる</span>
          </summary>
          <div class="ui-disclosure-body trivia-box" style="margin-top:8px;">${escapeHtml(region.trivia)}</div>
        </details>
        ${prefSubAreasInfoHtml}
      `;

  panel.innerHTML = `
    <div class="detail-header">
      <div class="detail-header-row">
        <div class="detail-badges">
          ${
            macroGroup
              ? `<span class="macro-badge" style="background-color:${macroGroup.badgeColor}">${escapeHtml(macroGroup.name)}</span>`
              : ""
          }
          <span class="region-color-pill" style="background-color:${region.color};border-color:${region.activeColor}">方言区画</span>
        </div>
        <button type="button" id="detail-close-btn" class="detail-close-btn" aria-label="詳細パネルを閉じて全国表示に戻る">
          ✕ 閉じる
        </button>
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
        特徴・地区解説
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

  const subAreaSelect = document.getElementById("subarea-select");
  if (subAreaSelect) {
    if (state.dictPref !== "all" && PREF_BY_NAME[state.dictPref]) {
      const subAreas = getPrefectureSubAreas(state.dictPref);
      subAreaSelect.disabled = false;
      subAreaSelect.innerHTML = [
        `<option value="all">すべての地区</option>`,
        ...subAreas.map(
          (s) =>
            `<option value="${escapeHtml(s.name)}">${escapeHtml(s.name)}</option>`
        ),
        `<option value="県内全域・その他">県内全域・その他</option>`,
      ].join("");
    } else {
      state.dictSubArea = "all";
      subAreaSelect.disabled = true;
      subAreaSelect.innerHTML = `<option value="all">都道府県を選ぶと地区で絞れます</option>`;
    }
  }

  const catSelect = document.getElementById("category-select");
  catSelect.innerHTML = [
    `<option value="all">すべてのカテゴリ</option>`,
    ...WORD_CATEGORIES.map(
      (c) => `<option value="${c.id}">${escapeHtml(c.name)}</option>`
    ),
  ].join("");
}

function renderDictHistoryBar() {
  const bar = document.getElementById("dict-history-bar");
  if (!bar) return;
  if (!state.dictHistory || state.dictHistory.length === 0) {
    bar.hidden = true;
    bar.innerHTML = "";
    return;
  }
  bar.hidden = false;
  bar.innerHTML = `
    <span class="sample-chips-label">最近の検索：</span>
    ${state.dictHistory
      .slice(0, 8)
      .map(
        (item) => `
      <span class="history-chip-item">
        <button type="button" class="history-chip-btn" data-dict-history-query="${escapeHtml(item.query)}">${escapeHtml(item.query)}</button>
        <button type="button" class="history-chip-del" data-delete-dict-history="${escapeHtml(item.query)}" aria-label="${escapeHtml(item.query)}を履歴から削除">×</button>
      </span>
    `
      )
      .join("")}
    <button type="button" id="clear-dict-history-btn" class="history-clear-btn">クリア</button>
  `;
}

function renderDictionary() {
  populateDictionarySelects();
  renderDictHistoryBar();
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
  const subAreaSelect = document.getElementById("subarea-select");
  if (subAreaSelect) subAreaSelect.value = state.dictSubArea;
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
    if (state.dictSubArea !== "all") {
      const sub = getWordSubArea(item);
      if (state.dictSubArea === "県内全域・その他") {
        if (!isWholePrefSubArea(sub)) return false;
      } else if (sub !== state.dictSubArea) {
        return false;
      }
    }
    if (state.dictCategory !== "all" && item.category !== state.dictCategory) {
      return false;
    }
    const isChecked = state.checkedWordIds.includes(item.id);
    if (state.dictStatus === "checked" && !isChecked) return false;
    if (state.dictStatus === "unchecked" && isChecked) return false;
    if (query !== "") {
      const target =
        item._searchText ||
        `${item.word} ${item.reading} ${item.meaning} ${item.prefecture} ${item.subArea || ""} ${item.note}`.toLowerCase();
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
    state.dictSubArea !== "all" ||
    state.dictCategory !== "all" ||
    state.dictStatus !== "all";
  const hasSecondaryFilter =
    state.dictRegion !== "all" ||
    state.dictPref !== "all" ||
    state.dictSubArea !== "all" ||
    state.dictCategory !== "all" ||
    state.dictStatus !== "all";
  const filterBadgeEl = document.getElementById("dict-active-filter-badge");
  if (filterBadgeEl) {
    filterBadgeEl.hidden = !hasSecondaryFilter;
  }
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

  grid.innerHTML = pageWords
    .map((item) => {
      const region = REGION_BY_ID[item.regionId];
      const cat = CATEGORY_BY_ID[item.category];
      const isChecked = state.checkedWordIds.includes(item.id);
      const searchUrl = `https://www.google.com/search?q=${encodeURIComponent(
        `${item.word} ${item.prefecture} 方言`
      )}`;

      const sourceBadge =
        item.source === "wiktionary"
          ? `<span class="source-badge is-wikt">Wiktionary</span>`
          : item.source === "custom"
          ? `<span class="source-badge is-custom">マイ追加</span>`
          : "";

      const hasExample = hasRealExample(item);
      const hasNote = Boolean(String(item.note || "").trim());

      return `
        <article class="card dictionary-card is-tappable-card ${isChecked ? "is-checked-card" : ""}" data-open-word-modal="${escapeHtml(item.id)}">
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
              ${sourceBadge}
            </div>
            <button type="button" class="check-btn ${isChecked ? "is-checked" : ""}" data-check-word="${escapeHtml(item.id)}">
              ${isChecked ? "覚えた済み" : "覚えた"}
            </button>
          </div>
          <div class="dict-word-block">
            <h3 class="dict-word">${escapeHtml(item.word)}</h3>
            ${
              item.word !== item.reading
                ? `<span class="dict-reading">読み：${escapeHtml(item.reading)}</span>`
                : ""
            }
            <div class="dict-pref">
              ${escapeHtml(item.prefecture)}${
                !isWholePrefSubArea(getWordSubArea(item))
                  ? `・<span class="dict-subarea-inline">${escapeHtml(getWordSubArea(item))}</span>`
                  : ""
              }
            </div>
          </div>
          <div class="dict-meaning-box">
            <span class="dict-meaning-label">標準語の意味</span>
            <p class="dict-meaning-text">${escapeHtml(item.meaning)}</p>
          </div>
          <div class="dict-card-footer">
            <span class="dict-card-tap-hint">${hasExample || hasNote ? "タップで例文・解説を見る" : "タップで詳細を見る"}</span>
            <button type="button" class="icon-action-btn" data-open-word-modal-btn="${escapeHtml(item.id)}">詳細</button>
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

function formatQuizMeaningChoice(rawMeaning) {
  let s = String(rawMeaning || "");
  s = s.replace(/<math[^>]*>[\s\S]*?<\/math>/gi, "");
  s = s.replace(/<[^>]+>/g, "");
  s = s.replace(/^〔[^〕]*〕[。、・\s]*/, "");
  s = s.replace(/^【[^】]*】[。、・\s]*/, "");
  s = s.replace(/^（[^）]*）[。、・]+\s*/, "");
  s = s.replace(/^\([^)]*\)[。、・\s]*/, "");
  if (/^（[^）]*）/.test(s)) {
    const rest = s.replace(/^（[^）]*）\s*/, "").trim();
    if (rest.length >= 2 && !/^[のにがをはでと]/.test(rest)) {
      s = rest;
    }
  }
  s = s.replace(/。、|、。/g, "。");
  s = s.replace(/、{2,}/g, "、");
  s = s.replace(/。{2,}/g, "。");
  s = s.replace(/・{2,}/g, "・");
  s = s
    .replace(/^[、。・,.;:：；\s]+/, "")
    .replace(/[、。・,.;:：；\s]+$/, "");

  const clauses = s
    .split("。")
    .map((c) => c.trim())
    .filter(Boolean);
  if (clauses.length >= 2) {
    const two = `${clauses[0]}・${clauses[1]}`;
    const twoPunctCount = (two.match(/[、。・,.;]/g) || []).length;
    if (two.length <= 18 && twoPunctCount <= 2) {
      s = two;
    } else {
      s = clauses[0];
    }
  } else if (clauses.length === 1) {
    s = clauses[0];
  }

  const sepCount = (s.match(/[、・,]/g) || []).length;
  if (sepCount >= 3 || s.length > 30) {
    // 括弧外の読点で区切る
    const parts = [];
    let buf = "";
    let depth = 0;
    for (const ch of s) {
      if (ch === "（" || ch === "(") depth += 1;
      else if ((ch === "）" || ch === ")") && depth > 0) depth -= 1;
      if ((ch === "、" || ch === ",") && depth === 0) {
        if (buf.trim()) parts.push(buf.trim());
        buf = "";
      } else {
        buf += ch;
      }
    }
    if (buf.trim()) parts.push(buf.trim());

    if (parts.length >= 2 && parts[0].length >= 2) {
      const joined = `${parts[0]}・${parts[1]}`;
      s = joined.length <= 26 ? joined : parts[0];
    }
  }

  s = s
    .replace(/^[、。・,.;:：；\s]+/, "")
    .replace(/[、。・,.;:：；\s]+$/, "");
  return s;
}

const VALID_QUIZ_PARTICLE_STARTS =
  /^(?:できる|でかい|でっかい|でたらめ|でかける|でる|です|でも|のんびり|のはら|のむ|のる|のぼる|のぞく|にぎやか|にげる|にてる|にる|にわ|にがうり|がまん|がんばる|がっこう|がっかり|はずかしい|はいる|はしる|はなす|はやい|はら|はる|はく|はこぶ|はたらく|はれる|はえ|はさみ|とても|ともだち|とる|とまる|とぶ|とめる|とおい|とき|ところ|とんでもなく|へた|へや|へる|へん|へちま)/;

function isValidQuizMeaningItem(item) {
  const cleaned = formatQuizMeaningChoice(item?.meaning);
  if (!cleaned || cleaned.length < 1 || cleaned.length > 42) return false;
  if (/^[、。・,.;:：；\s]/.test(cleaned)) return false;
  if (/[、。・]{2,}/.test(cleaned) || /[<>]/.test(cleaned) || cleaned.includes("…")) {
    return false;
  }
  if (/^([（(][^）)]*[）)]|[【〔][^】〕]*[】〕])+$/.test(cleaned)) {
    return false;
  }
  if (
    /^(?:の|で|を|に|が|また[、。]|である$)/.test(cleaned) &&
    !VALID_QUIZ_PARTICLE_STARTS.test(cleaned)
  ) {
    return false;
  }
  if (/のの|をて|がを|目がとき|植物をために|（草の生えた）な土地/.test(cleaned)) {
    return false;
  }
  if ((cleaned.match(/[、。・,.;]/g) || []).length >= 3) {
    return false;
  }
  return true;
}

function getQuizCandidates() {
  const allWords = getAllWords();
  const { mode, scope } = state.quiz;
  let pool =
    mode === "meaning"
      ? allWords.filter((w) => isValidQuizMeaningItem(w))
      : allWords;

  if (mode !== "meaning" || scope === "all") {
    return pool;
  }
  if (scope.startsWith("region:")) {
    const regionId = scope.slice("region:".length);
    return pool.filter((w) => w.regionId === regionId);
  }
  if (scope.startsWith("category:")) {
    const catId = scope.slice("category:".length);
    return pool.filter((w) => w.category === catId);
  }
  return pool;
}

function buildQuizQuestions() {
  const allWords = getAllWords();
  const { mode, questionCount } = state.quiz;
  const candidates = getQuizCandidates();
  const actualCount = Math.min(questionCount, candidates.length);
  const selectedWords = shuffleArray(candidates).slice(0, actualCount);
  const validMeaningPool =
    mode === "meaning"
      ? allWords.filter((w) => isValidQuizMeaningItem(w))
      : [];

  return selectedWords.map((wordItem) => {
    const region = REGION_BY_ID[wordItem.regionId] || DIALECT_REGIONS[0];

    if (mode === "meaning") {
      const correctAnswer = formatQuizMeaningChoice(wordItem.meaning);
      // 同じ意味・同じsynonymGroupの単語は不正解の選択肢に混ぜない
      const pool = shuffleArray(
        validMeaningPool.filter((other) => {
          const otherChoice = formatQuizMeaningChoice(other.meaning);
          if (!otherChoice || otherChoice === correctAnswer) return false;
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
        const candidateChoice = formatQuizMeaningChoice(candidate.meaning);
        if (!candidateChoice || wrongChoices.includes(candidateChoice)) continue;
        if (candidate.synonymGroup && usedGroups.has(candidate.synonymGroup)) {
          continue;
        }
        wrongChoices.push(candidateChoice);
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

function containsSpoiler(text, forbiddenList) {
  const normText = String(text || "").replace(/\s+/g, "").toLowerCase();
  if (!normText) return false;
  for (const term of forbiddenList) {
    const cleanTerm = String(term || "").replace(/\s+/g, "").toLowerCase();
    if (cleanTerm.length >= 2 && normText.includes(cleanTerm)) {
      return true;
    }
  }
  return false;
}

function buildQuizHintText(currentQ, mode) {
  const item = currentQ.wordItem;
  const region = currentQ.region || REGION_BY_ID[item.regionId];
  const pref =
    PREF_BY_NAME[item.prefecture] ||
    PREFECTURES.find((p) => String(item.prefecture || "").includes(p.name));
  const catName = CATEGORY_BY_ID[item.category]?.name || "方言";
  const subArea = getWordSubArea(item);

  const forbidden = [currentQ.correctAnswer];
  if (mode === "prefecture" || mode === "region") {
    forbidden.push(item.prefecture);
    if (pref) {
      forbidden.push(pref.name, pref.shortName);
    }
    if (!isWholePrefSubArea(subArea)) {
      forbidden.push(subArea, subArea.replace(/地区$/, ""));
    }
    if (mode === "region" && region) {
      forbidden.push(region.name, region.shortName);
      for (const part of String(region.shortName || "").split(/[・／/\s]+/)) {
        if (part.length >= 2) forbidden.push(part);
      }
      forbidden.push(String(region.name || "").replace(/方言$/, ""));
    }
  } else {
    // meaning モード
    const formattedMeaning = formatQuizMeaningChoice(item.meaning);
    forbidden.push(item.meaning, formattedMeaning, item.exampleMeaning);
    for (const tok of `${item.meaning || ""} ${formattedMeaning}`.split(
      /[・、。／/（）()\s「」『』]+/
    )) {
      if (tok.length >= 2) forbidden.push(tok);
    }
  }

  if (mode === "prefecture" || mode === "region") {
    const parts = [];
    if (item.meaning && !containsSpoiler(item.meaning, forbidden)) {
      parts.push(`標準語の意味：「${item.meaning}」`);
    }
    parts.push(`カテゴリ：${catName}`);
    if (hasRealExample(item) && !containsSpoiler(item.example, forbidden)) {
      parts.push(`例文：「${item.example}」`);
    } else if (
      item.note &&
      !/^出典：Wiktionary/.test(item.note) &&
      !containsSpoiler(item.note, forbidden)
    ) {
      parts.push(`補足：${item.note}`);
    }
    if (parts.length <= 1) {
      parts.push(`文字数：${String(item.word || "").length}文字`);
    }
    return `ヒント：${parts.join(" ／ ")}`;
  }

  // meaning モード
  const parts = [];
  if (hasRealExample(item) && !containsSpoiler(item.example, forbidden)) {
    parts.push(`例文：「${item.example}」`);
  }
  if (
    parts.length === 0 &&
    item.note &&
    !/^出典：Wiktionary/.test(item.note) &&
    !containsSpoiler(item.note, forbidden)
  ) {
    parts.push(`補足：${item.note}`);
  }
  parts.push(`カテゴリ：${catName}`);
  if (!isWholePrefSubArea(subArea) && !containsSpoiler(subArea, forbidden)) {
    parts.push(`使用地域：${subArea}`);
  }
  parts.push(`答えの文字数：約${String(currentQ.correctAnswer || "").length}文字`);
  return `ヒント：${parts.join(" ／ ")}`;
}

function serializeQuizWordSnapshot(item) {
  if (!item) return null;
  return {
    id: item.id,
    word: item.word,
    reading: item.reading || item.word,
    meaning: item.meaning,
    regionId: item.regionId,
    prefecture: item.prefecture,
    subArea: item.subArea || "",
    category: item.category || "expression",
    example: item.example || "",
    exampleMeaning: item.exampleMeaning || "",
    note: item.note || "",
    wiktionaryUrl: item.wiktionaryUrl || "",
  };
}

function serializeQuizQuestion(q) {
  if (!q || !q.wordItem) return null;
  return {
    wordItem: serializeQuizWordSnapshot(q.wordItem),
    regionId: q.region?.id || q.wordItem.regionId,
    promptLabel: q.promptLabel,
    correctAnswer: q.correctAnswer,
    choices: Array.isArray(q.choices) ? q.choices : [],
  };
}

function hydrateQuizQuestion(rawQ, wordsById) {
  if (!rawQ || !rawQ.wordItem) return null;
  const freshWord = wordsById.get(rawQ.wordItem.id) || rawQ.wordItem;
  const region =
    REGION_BY_ID[rawQ.regionId || freshWord.regionId] || DIALECT_REGIONS[0];
  return {
    wordItem: freshWord,
    region,
    promptLabel: rawQ.promptLabel,
    correctAnswer: rawQ.correctAnswer,
    choices: Array.isArray(rawQ.choices) ? rawQ.choices : [],
  };
}

function hasSavedQuizResult() {
  return Boolean(
    (state.quiz.phase === "result" && state.quiz.answersLog.length > 0) ||
      (state.lastQuizResult &&
        Array.isArray(state.lastQuizResult.answersLog) &&
        state.lastQuizResult.answersLog.length > 0)
  );
}

function getActiveQuizResultSummary() {
  if (state.quiz.phase === "result" && state.quiz.answersLog.length > 0) {
    const score = state.quiz.answersLog.filter((a) => a.isCorrect).length;
    return { score, total: state.quiz.answersLog.length };
  }
  if (
    state.lastQuizResult &&
    Array.isArray(state.lastQuizResult.answersLog) &&
    state.lastQuizResult.answersLog.length > 0
  ) {
    return {
      score: state.lastQuizResult.score,
      total: state.lastQuizResult.answersLog.length,
    };
  }
  return null;
}

function snapshotCompletedQuizResult() {
  if (!state.quiz.answersLog || state.quiz.answersLog.length === 0) return;
  const score = state.quiz.answersLog.filter((a) => a.isCorrect).length;
  state.lastQuizResult = {
    mode: state.quiz.mode,
    scope: state.quiz.scope,
    score,
    total: state.quiz.answersLog.length,
    answersLog: state.quiz.answersLog.map((entry) => ({
      question: entry.question,
      chosen: entry.chosen,
      isCorrect: Boolean(entry.isCorrect),
    })),
  };
}

function saveQuizState() {
  const q = state.quiz;
  const payload = {
    quiz: {
      mode: q.mode,
      scope: q.scope,
      questionCount: q.questionCount,
      phase: q.phase,
      currentIndex: q.currentIndex,
      selectedChoice: q.selectedChoice,
      showHint: q.showHint,
      questions: (q.questions || []).map(serializeQuizQuestion).filter(Boolean),
      answersLog: (q.answersLog || [])
        .map((entry) => ({
          question: serializeQuizQuestion(entry.question),
          chosen: entry.chosen,
          isCorrect: Boolean(entry.isCorrect),
        }))
        .filter((e) => e.question),
    },
    lastQuizResult:
      state.lastQuizResult && Array.isArray(state.lastQuizResult.answersLog)
        ? {
            mode: state.lastQuizResult.mode,
            scope: state.lastQuizResult.scope,
            score: state.lastQuizResult.score,
            total: state.lastQuizResult.total,
            answersLog: state.lastQuizResult.answersLog
              .map((entry) => ({
                question: serializeQuizQuestion(entry.question),
                chosen: entry.chosen,
                isCorrect: Boolean(entry.isCorrect),
              }))
              .filter((e) => e.question),
          }
        : null,
  };
  saveJsonStorage(STORAGE_KEYS.quizState, payload);
}

function loadSavedQuizState() {
  const saved = loadJsonStorage(STORAGE_KEYS.quizState, null);
  if (!saved || typeof saved !== "object") return;

  const wordsById = new Map();
  for (const w of getAllWords()) {
    wordsById.set(w.id, w);
  }

  if (saved.lastQuizResult && Array.isArray(saved.lastQuizResult.answersLog)) {
    const hydratedLog = saved.lastQuizResult.answersLog
      .map((entry) => {
        const question = hydrateQuizQuestion(entry.question, wordsById);
        if (!question) return null;
        return {
          question,
          chosen: entry.chosen,
          isCorrect: Boolean(entry.isCorrect),
        };
      })
      .filter(Boolean);
    if (hydratedLog.length > 0) {
      state.lastQuizResult = {
        mode: saved.lastQuizResult.mode || "meaning",
        scope: saved.lastQuizResult.scope || "all",
        score: hydratedLog.filter((e) => e.isCorrect).length,
        total: hydratedLog.length,
        answersLog: hydratedLog,
      };
    }
  }

  const sq = saved.quiz;
  if (!sq || typeof sq !== "object") return;
  const hydratedQuestions = (sq.questions || [])
    .map((q) => hydrateQuizQuestion(q, wordsById))
    .filter(Boolean);
  const hydratedAnswers = (sq.answersLog || [])
    .map((entry) => {
      const question = hydrateQuizQuestion(entry.question, wordsById);
      if (!question) return null;
      return {
        question,
        chosen: entry.chosen,
        isCorrect: Boolean(entry.isCorrect),
      };
    })
    .filter(Boolean);

  let phase = ["setup", "playing", "result"].includes(sq.phase)
    ? sq.phase
    : "setup";
  if (phase === "playing" && hydratedQuestions.length === 0) phase = "setup";
  if (phase === "result" && hydratedAnswers.length === 0) phase = "setup";

  state.quiz = {
    mode: ["meaning", "region", "prefecture"].includes(sq.mode)
      ? sq.mode
      : "meaning",
    scope: typeof sq.scope === "string" ? sq.scope : "all",
    questionCount: [5, 10, 20].includes(Number(sq.questionCount))
      ? Number(sq.questionCount)
      : 10,
    questions: hydratedQuestions,
    currentIndex: Math.min(
      Math.max(0, Number(sq.currentIndex) || 0),
      Math.max(0, hydratedQuestions.length - 1)
    ),
    selectedChoice: sq.selectedChoice ?? null,
    showHint: Boolean(sq.showHint),
    answersLog: hydratedAnswers,
    phase,
  };
}

function updateMapReturnQuizBtn() {
  const btn = document.getElementById("map-return-quiz-btn");
  if (!btn) return;
  const shouldShow = state.mapReturnToQuiz && hasSavedQuizResult();
  btn.hidden = !shouldShow;
  if (shouldShow) {
    const summary = getActiveQuizResultSummary();
    btn.textContent = summary
      ? `← クイズ結果へ戻る（${summary.score}/${summary.total}問）`
      : "← クイズ結果へ戻る";
  }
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

    const lastRes = state.lastQuizResult;
    const savedBannerHtml =
      lastRes && Array.isArray(lastRes.answersLog) && lastRes.answersLog.length > 0
        ? `<div class="quiz-saved-banner">
            <span>前回のクイズ記録：<strong>${lastRes.score} / ${lastRes.answersLog.length} 問正解</strong></span>
            <button type="button" id="quiz-view-last-result-btn" class="icon-action-btn">
              前回の結果・解説を見る →
            </button>
          </div>`
        : "";

    container.innerHTML = `
      <div class="card quiz-setup-card">
        <h2 class="section-title">方言 4択クイズ</h2>
        ${savedBannerHtml}

        <div class="quiz-form-group">
          <span class="filter-label">1. クイズの形式</span>
          <div class="quiz-option-row">
            <button type="button" class="quiz-select-btn ${qState.mode === "meaning" ? "is-active" : ""}" data-quiz-mode="meaning">
              <strong>意味当てクイズ</strong>
              <span>方言から意味を当てる</span>
            </button>
            <button type="button" class="quiz-select-btn ${qState.mode === "region" ? "is-active" : ""}" data-quiz-mode="region">
              <strong>方言区画当て</strong>
              <span>10区画から当てる</span>
            </button>
            <button type="button" class="quiz-select-btn ${qState.mode === "prefecture" ? "is-active" : ""}" data-quiz-mode="prefecture">
              <strong>都道府県当て</strong>
              <span>どの県かを当てる</span>
            </button>
          </div>
        </div>

        <div class="quiz-form-group">
          <label for="quiz-scope-select" class="filter-label">2. 出題エリア・ジャンル</label>
          ${
            qState.mode !== "meaning"
              ? `<div class="quiz-note-box">「全国すべて」から出題されます。</div>`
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
                      ? `<p class="quiz-hint-text">${escapeHtml(buildQuizHintText(currentQ, qState.mode))}</p>`
                      : `<button type="button" id="quiz-hint-btn" class="link-reset-btn">ヒントを見る</button>`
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
                  ${isCorrect ? "正解！" : "残念…"}
                  <span>正解は「<strong>${escapeHtml(currentQ.correctAnswer)}</strong>」</span>
                </div>
                <p class="feedback-detail">
                  <strong>${escapeHtml(currentQ.wordItem.word)}</strong>（${escapeHtml(currentQ.region.name)}・${escapeHtml(currentQ.wordItem.prefecture)}）：${escapeHtml(currentQ.wordItem.meaning)}
                </p>
                ${
                  hasRealExample(currentQ.wordItem)
                    ? `<p class="feedback-example">例：「${escapeHtml(currentQ.wordItem.example)}」→ ${escapeHtml(currentQ.wordItem.exampleMeaning)}</p>`
                    : ""
                }
                <div class="feedback-actions">
                  <button type="button" class="check-btn ${isChecked ? "is-checked" : ""}" data-check-word="${escapeHtml(currentQ.wordItem.id)}">
                    ${isChecked ? "図鑑で覚えた済み" : "図鑑で覚えたにする"}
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
  const totalCount = qState.answersLog.length || qState.questions.length;
  const score = qState.answersLog.filter((item) => item.isCorrect).length;
  const reviewHtml = qState.answersLog
    .map((entry, idx) => {
      const item = entry.question.wordItem;
      const reg = entry.question.region || REGION_BY_ID[item.regionId];
      const cat = CATEGORY_BY_ID[item.category];
      const subAreaLabel = getWordSubArea(item);
      const subAreaObj = !isWholePrefSubArea(subAreaLabel)
        ? getPrefectureSubAreas(item.prefecture).find((s) => s.name === subAreaLabel)
        : null;
      const isChecked = state.checkedWordIds.includes(item.id);
      const hasExample = hasRealExample(item);
      const prefParam = PREF_BY_NAME[item.prefecture] ? item.prefecture : "";
      const wiktUrl =
        item.wiktionaryUrl ||
        `https://ja.wiktionary.org/wiki/${encodeURIComponent(item.word)}`;
      const googleSearchUrl = `https://www.google.com/search?q=${encodeURIComponent(
        `${item.word} ${item.prefecture} 方言 意味 語源`
      )}`;

      return `
      <article class="review-item is-tappable-card ${entry.isCorrect ? "is-correct" : "is-wrong"}" data-open-word-modal="${escapeHtml(item.id)}">
        <div class="review-top">
          <span class="review-title-group">
            <span class="review-status-pill ${entry.isCorrect ? "is-correct" : "is-wrong"}" aria-label="${entry.isCorrect ? "正解" : "不正解"}">${entry.isCorrect ? "○" : "×"}</span>
            <span>第${idx + 1}問：<strong>${escapeHtml(item.word)}</strong>${
              item.word !== item.reading
                ? ` <span class="word-reading">（${escapeHtml(item.reading)}）</span>`
                : ""
            }</span>
          </span>
          <div class="review-top-right">
            <span class="review-region">${escapeHtml(reg?.shortName || reg?.name || "")}・${escapeHtml(item.prefecture)}${
              !isWholePrefSubArea(subAreaLabel) ? `（${escapeHtml(subAreaLabel)}）` : ""
            }</span>
            <button type="button" class="check-btn ${isChecked ? "is-checked" : ""}" data-check-word="${escapeHtml(item.id)}">
              ${isChecked ? "覚えた済み" : "覚えた"}
            </button>
          </div>
        </div>
        <div class="review-answers">
          正解：<strong>${escapeHtml(entry.question.correctAnswer)}</strong>
          ${!entry.isCorrect ? `（あなたの回答：${escapeHtml(entry.chosen)}）` : ""}
        </div>

        <details class="ui-disclosure is-card-detail review-detail-disclosure" ${
          state.quizExpandAllDetails ? "open" : ""
        }>
          <summary class="ui-disclosure-summary">
            <span class="disclosure-when-closed">詳しい解説を見る</span>
            <span class="disclosure-when-open">解説を閉じる</span>
          </summary>
          <div class="ui-disclosure-body review-detail-body">
            <div class="review-detail-row">
              <strong>標準語の意味：</strong>${escapeHtml(item.meaning)}
              ${cat ? `<span class="category-tag" style="margin-left:6px;">${escapeHtml(cat.name)}</span>` : ""}
            </div>
            ${
              hasExample
                ? `<div class="review-detail-row">
                    <strong>例文：</strong>「${escapeHtml(item.example)}」${
                      item.exampleMeaning
                        ? ` → ${escapeHtml(item.exampleMeaning)}`
                        : ""
                    }
                  </div>`
                : ""
            }
            <div class="review-detail-row">
              <strong>語源・使い方：</strong>${escapeHtml(item.note || "地域で日常的に親しまれている表現です。")}
            </div>
            ${
              subAreaObj
                ? `<div class="review-detail-row">
                    <strong>${escapeHtml(subAreaObj.name)}の特徴：</strong>${escapeHtml(subAreaObj.note)}
                  </div>`
                : ""
            }
            <div class="review-detail-actions">
              <button type="button" class="icon-action-btn" data-open-word-modal-btn="${escapeHtml(item.id)}">
                さらに詳しく開く
              </button>
              <button type="button" class="icon-action-btn"
                data-open-map-region="${escapeHtml(item.regionId)}"
                data-open-map-pref="${escapeHtml(prefParam)}"
                data-open-map-subarea="${escapeHtml(subAreaLabel)}">
                地図で確認
              </button>
              <a class="external-lookup-link" href="${escapeHtml(
                item.wiktionaryUrl ? wiktUrl : googleSearchUrl
              )}" target="_blank" rel="noopener noreferrer">
                ${item.wiktionaryUrl ? "Wiktionaryで調べる ↗" : "Webで調べる ↗"}
              </a>
            </div>
          </div>
        </details>
      </article>
    `;
    })
    .join("");

  container.innerHTML = `
    <div class="card quiz-result-card">
      <div class="result-hero">
        <div class="result-rank">${escapeHtml(getRankTitle(score, totalCount))}</div>
        <div class="result-score-big">${score} <span>/ ${totalCount} 問正解</span></div>
      </div>

      <div class="result-review-list">
        <div class="result-review-head">
          <h3 class="sub-heading" style="margin:0;">今回の振り返り（${totalCount}語）</h3>
          <button type="button" id="quiz-toggle-all-details-btn" class="icon-action-btn">
            ${state.quizExpandAllDetails ? "すべての解説を閉じる" : "すべての解説を開く"}
          </button>
        </div>
        ${reviewHtml}
      </div>

      <div class="detail-cta-row">
        <button type="button" id="quiz-retry-btn" class="btn-primary">同じ条件でもう1回</button>
        <button type="button" id="quiz-to-setup-btn" class="btn-secondary">設定を変える</button>
        <button type="button" id="quiz-back-map-btn" class="btn-secondary">地図で確認</button>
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
    subArea: String(raw.subArea || "県内全域・その他").trim(),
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
    "\uFEFFid,word,reading,meaning,prefecture,subArea,regionId,category,example,exampleMeaning,note",
    'custom-ex1,めんごい,めんごい,かわいい,山形県,置賜地区,tohoku,feeling,この子猫めんごいだろ？,この子猫かわいいでしょ？,サンプル行：1行目は消さずに2行目以降を増やしてください',
    'custom-ex2,めっちゃ,めっちゃ,とても・すごく,大阪府,大阪市内・摂津地区,kansai,expression,このたこ焼きめっちゃ美味しいで！,このたこ焼きとても美味しいよ！,ExcelやGoogleスプレッドシートで編集してCSV保存できます',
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
    invalidateWordsCache();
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
  if (state.activeTab === "translate") renderTranslate();
  if (state.activeTab === "dictionary") renderDictionary();
  if (state.activeTab === "manage") renderManage();
}

function buildManageSubAreaOptions(prefName) {
  const subAreas = getPrefectureSubAreas(prefName);
  return [
    `<option value="県内全域・その他">県内全域・その他</option>`,
    ...subAreas.map(
      (s) => `<option value="${escapeHtml(s.name)}">${escapeHtml(s.name)}</option>`
    ),
  ].join("");
}

function renderManage() {
  const container = document.getElementById("manage-container");
  const defaultAddPref = PREFECTURES[0]?.name || "北海道";
  const prefOptions = PREFECTURES.map(
    (p) => `<option value="${escapeHtml(p.name)}">${escapeHtml(p.name)}</option>`
  ).join("");
  const subAreaOptions = buildManageSubAreaOptions(defaultAddPref);
  const catOptions = WORD_CATEGORIES.map(
    (c) => `<option value="${c.id}">${escapeHtml(c.name)}</option>`
  ).join("");

  let bodyHtml = "";

  if (state.manageSubTab === "manual") {
    bodyHtml = `
      <form id="manual-add-form" class="manage-form-grid">
        <div class="manage-essential-box manage-full-col">
          <div class="manage-essential-grid">
            <div class="filter-group">
              <label for="add-word" class="filter-label">方言（必須）</label>
              <input id="add-word" type="text" class="text-input techo-focus-input" value="${escapeHtml(state.checkerPrefillForAdd)}" placeholder="例：めっちゃ" required />
            </div>
            <div class="filter-group">
              <label for="add-meaning" class="filter-label">標準語の意味（必須）</label>
              <input id="add-meaning" type="text" class="text-input techo-focus-input" placeholder="例：とても・非常に" required />
            </div>
            <div class="filter-group">
              <label for="add-pref" class="filter-label">都道府県</label>
              <select id="add-pref" class="select-input">${prefOptions}</select>
            </div>
          </div>
        </div>

        <details class="ui-disclosure manage-optional-disclosure manage-full-col">
          <summary class="ui-disclosure-summary">
            <span class="disclosure-when-closed">読み・地区・例文・メモも入力する（任意）</span>
            <span class="disclosure-when-open">任意項目を閉じる</span>
          </summary>
          <div class="ui-disclosure-body manage-form-grid" style="margin-top:12px;">
            <div class="filter-group">
              <label for="add-reading" class="filter-label">読み（ひらがな）</label>
              <input id="add-reading" type="text" class="text-input" placeholder="例：めっちゃ" />
            </div>
            <div class="filter-group">
              <label for="add-subarea" class="filter-label">地区（〇〇地区・任意）</label>
              <select id="add-subarea" class="select-input">${subAreaOptions}</select>
            </div>
            <div class="filter-group">
              <label for="add-cat" class="filter-label">カテゴリ</label>
              <select id="add-cat" class="select-input">${catOptions}</select>
            </div>
            <div class="filter-group manage-full-col">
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
          </div>
        </details>

        <div class="manage-full-col">
          <button type="submit" class="btn-primary" style="width:100%;">図鑑に追加する</button>
        </div>
      </form>
    `;
  } else if (state.manageSubTab === "file") {
    bodyHtml = `
      <details class="ui-disclosure" style="margin-top:14px;">
        <summary class="ui-disclosure-summary">
          <span class="disclosure-when-closed">取り込み手順を見る</span>
          <span class="disclosure-when-open">手順を閉じる</span>
        </summary>
        <div class="ui-disclosure-body guide-box" style="margin-top:8px;">
          <strong>Excel やスプレッドシートで作った方言リストをまとめて取り込めます：</strong>
          <ol>
            <li>下の「サンプルCSVをダウンロード」で雛形を取得します。</li>
            <li>Excel や Googleスプレッドシートで行を増やして保存します（CSV UTF-8 または JSON）。</li>
            <li>「ファイルを選択して取り込む」から読み込むと、マップ・図鑑・クイズすべてに即座に反映されます。</li>
          </ol>
        </div>
      </details>

      <div class="file-action-row">
        <button type="button" id="download-sample-csv-btn" class="btn-secondary">
          サンプルCSVをダウンロード
        </button>
        <label class="btn-primary" style="cursor:pointer;display:inline-flex;align-items:center;justify-content:center;">
          CSV / JSON ファイルを取り込む
          <input id="import-file-input" type="file" accept=".csv,.json,text/csv,application/json" hidden />
        </label>
      </div>

      <div class="file-action-row">
        <button type="button" id="export-custom-json-btn" class="btn-secondary">
          追加した方言をJSONで書き出す（${state.customWords.length}語）
        </button>
        <button type="button" id="export-all-json-btn" class="btn-secondary">
          全データをJSONで書き出す（${getAllWords().length}語）
        </button>
      </div>
    `;
  } else {
    bodyHtml = `
      <details class="ui-disclosure" style="margin-top:14px;">
        <summary class="ui-disclosure-summary">
          <span class="disclosure-when-closed">外部連携の手順を見る</span>
          <span class="disclosure-when-open">手順を閉じる</span>
        </summary>
        <div class="ui-disclosure-body guide-box" style="margin-top:8px;">
          <strong>Googleスプレッドシートや GitHub の外部データと自動連携する方法：</strong>
          <ol>
            <li>Googleスプレッドシートで「ファイル → 共有 → ウェブに公開 → カンマ区切り形式（.csv）」を選び、URLをコピーします。</li>
            <li>または、GitHub リポジトリ上の Raw JSON / CSV の URL を用意します。</li>
            <li>下の欄に URL を貼り付けて「今すぐ読み込む」を押すと、スプレッドシートを更新するだけでアプリの内容も増やせます。</li>
          </ol>
        </div>
      </details>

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
          URLを保存して今すぐ読み込む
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
            1語ずつ追加
          </button>
          <button type="button" class="manage-subtab ${state.manageSubTab === "file" ? "is-active" : ""}" data-manage-tab="file">
            CSV・JSON 一括取込
          </button>
          <button type="button" class="manage-subtab ${state.manageSubTab === "url" ? "is-active" : ""}" data-manage-tab="url">
            外部URL（スプレッドシート等）連携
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
 * 句読点・空白などの文節境界を残したひらがな正規化（語尾・文末の厳密判定用）
 */
function normalizeKanaKeepBounds(text) {
  return String(text || "")
    .trim()
    .replace(/[\u30a1-\u30f6]/g, (ch) =>
      String.fromCharCode(ch.charCodeAt(0) - 0x60)
    )
    .replace(/[〜～・「」『』()（）]/g, "")
    .toLowerCase();
}

function escapeRegExp(str) {
  return String(str || "").replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/**
 * 汎用的な「〜語尾」で、文末一致だけでは標準語と誤判定しやすい2文字語尾。
 * これらは DIALECT_PATTERNS の厳密な matchRegex 側で判定します。
 */
const AMBIGUOUS_SUFFIX_SKIP = new Set([
  "たい",
  "ねん",
  "けん",
  "さる",
  "よる",
  "やさ",
  "だす",
  "はる",
  "へん",
  "やん",
  "やろ",
  "やで",
  "さらす",
  "だら",
  "ちゃ",
  "って",
]);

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
 * ひらがな1文字を「子音(c) + 母音(v)」の音のペアに分解します。
 * 例：「せ」→ {c:"s", v:"e"}、「へ」→ {c:"h", v:"e"}、「ば」→ {c:"h", v:"a"}
 */
const KANA_PHONEME_TABLE = {
  あ: ["", "a"], い: ["", "i"], う: ["", "u"], え: ["", "e"], お: ["", "o"],
  ぁ: ["", "a"], ぃ: ["", "i"], ぅ: ["", "u"], ぇ: ["", "e"], ぉ: ["", "o"],
  か: ["k", "a"], き: ["k", "i"], く: ["k", "u"], け: ["k", "e"], こ: ["k", "o"],
  が: ["k", "a"], ぎ: ["k", "i"], ぐ: ["k", "u"], げ: ["k", "e"], ご: ["k", "o"],
  さ: ["s", "a"], し: ["s", "i"], す: ["s", "u"], せ: ["s", "e"], そ: ["s", "o"],
  ざ: ["s", "a"], じ: ["s", "i"], ず: ["s", "u"], ぜ: ["s", "e"], ぞ: ["s", "o"],
  た: ["t", "a"], ち: ["t", "i"], つ: ["t", "u"], て: ["t", "e"], と: ["t", "o"],
  だ: ["t", "a"], ぢ: ["t", "i"], づ: ["t", "u"], で: ["t", "e"], ど: ["t", "o"],
  な: ["n", "a"], に: ["n", "i"], ぬ: ["n", "u"], ね: ["n", "e"], の: ["n", "o"],
  は: ["h", "a"], ひ: ["h", "i"], ふ: ["h", "u"], へ: ["h", "e"], ほ: ["h", "o"],
  ば: ["h", "a"], び: ["h", "i"], ぶ: ["h", "u"], べ: ["h", "e"], ぼ: ["h", "o"],
  ぱ: ["h", "a"], ぴ: ["h", "i"], ぷ: ["h", "u"], ぺ: ["h", "e"], ぽ: ["h", "o"],
  ま: ["m", "a"], み: ["m", "i"], む: ["m", "u"], め: ["m", "e"], も: ["m", "o"],
  や: ["y", "a"], ゆ: ["y", "u"], よ: ["y", "o"],
  ゃ: ["y", "a"], ゅ: ["y", "u"], ょ: ["y", "o"],
  ら: ["r", "a"], り: ["r", "i"], る: ["r", "u"], れ: ["r", "e"], ろ: ["r", "o"],
  わ: ["w", "a"], を: ["w", "o"], ゎ: ["w", "a"], ん: ["N", "N"], っ: ["Q", "Q"],
  ゔ: ["", "u"],
};

function kanaToPhonemes(text) {
  const norm = normalizeKana(text).replace(/ー/g, "");
  const out = [];
  for (const ch of norm) {
    const ph = KANA_PHONEME_TABLE[ch];
    out.push(ph ? { c: ph[0], v: ph[1] } : { c: ch, v: ch });
  }
  return out;
}

/**
 * 音素列どうしの「音としての近さ」を編集距離で測ります。
 * ・s↔h（例：せば↔へば）のような有名な方言の子音交代は小さな差（0.25）
 * ・同じ行で母音だけ違う（例：な↔ね、い↔え）は中くらいの差（0.38）
 * ・同じ母音で別の子音は（0.55）
 */
function phoneticEditDistance(phA, phB) {
  if (phA.length === 0) return phB.length;
  if (phB.length === 0) return phA.length;

  const dp = Array.from({ length: phA.length + 1 }, () =>
    new Array(phB.length + 1).fill(0)
  );
  for (let i = 0; i <= phA.length; i += 1) dp[i][0] = i;
  for (let j = 0; j <= phB.length; j += 1) dp[0][j] = j;

  for (let i = 1; i <= phA.length; i += 1) {
    for (let j = 1; j <= phB.length; j += 1) {
      const a = phA[i - 1];
      const b = phB[j - 1];
      let subCost = 1;
      if (a.c === b.c && a.v === b.v) {
        subCost = 0;
      } else if (
        a.v === b.v &&
        ((a.c === "s" && b.c === "h") || (a.c === "h" && b.c === "s"))
      ) {
        subCost = 0.25;
      } else if (a.c === b.c && a.c !== "" && a.c !== "N" && a.c !== "Q") {
        subCost = 0.38;
      } else if (a.c === "" && b.c === "") {
        subCost = 0.38;
      } else if (a.v === b.v) {
        subCost = 0.55;
      }

      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + subCost
      );
    }
  }
  return dp[phA.length][phB.length];
}

/**
 * 2つの文字列で「連続して同じ文字が何文字続いているか（最長共通部分文字列）」を返します。
 */
function longestCommonSubstringLen(a, b) {
  if (!a || !b) return 0;
  let maxLen = 0;
  const dp = new Array(b.length + 1).fill(0);
  for (let i = 1; i <= a.length; i += 1) {
    for (let j = b.length; j >= 1; j -= 1) {
      if (a[i - 1] === b[j - 1]) {
        dp[j] = dp[j - 1] + 1;
        if (dp[j] > maxLen) maxLen = dp[j];
      } else {
        dp[j] = 0;
      }
    }
  }
  return maxLen;
}

const SENTENCE_AMBIGUOUS_WORDS = new Set([
  "今日", "きょう", "いた", "うた", "たま", "いし", "んな", "なん", "けん", "ちゃ",
  "んだ", "かじ", "せんど", "だから", "あんだ", "いる", "ある", "する", "こと",
  "もの", "ない", "よい", "いい", "うまい", "こわい", "なおす", "ばか", "だいじ",
  "さら", "たう", "うそ", "あめ", "はな", "やま", "かわ", "うみ", "そら", "ひと",
  "とき", "とこ", "うち", "ここ", "そこ", "あれ", "これ", "それ", "あんた",
]);

function isSentenceQuery(query, inputNorm) {
  return inputNorm.length >= 9 || /[、。！？!?\s]/.test(String(query || ""));
}

/**
 * 入力された言葉と1つの登録方言との「類似度（0〜100%）」と一致理由を計算します。
 */
function computeWordSimilarity(
  inputNorm,
  inputFuzzy,
  inputPhon,
  wordItem,
  clauseText = "",
  isSentence = false
) {
  const isSuffixWord = /^[〜~～]/.test(String(wordItem.word || "").trim());
  const candidates = [
    {
      raw: wordItem.word,
      norm: wordItem._normWord ?? normalizeKana(wordItem.word),
      fuzzy: wordItem._fuzzyWord ?? toFuzzyKana(wordItem.word),
      phon: wordItem._phonWord ?? kanaToPhonemes(wordItem.word),
    },
    {
      raw: wordItem.reading,
      norm: wordItem._normRead ?? normalizeKana(wordItem.reading),
      fuzzy: wordItem._fuzzyRead ?? toFuzzyKana(wordItem.reading),
      phon: wordItem._phonRead ?? kanaToPhonemes(wordItem.reading),
    },
  ];
  const boundsText = clauseText || inputNorm;
  const isLongInput = inputNorm.length >= 6;

  let best = null;
  for (const target of candidates) {
    if (!target.norm) continue;
    const isSuffix = isSuffixWord || /^[〜~～]/.test(String(target.raw || "").trim());
    const cleanRaw = String(target.raw || "").replace(/^[〜~～]+/, "").trim();

    let result = null;
    if (inputNorm === target.norm) {
      result = { score: 100, reason: "完全一致" };
    } else if (!isSentence && inputFuzzy === target.fuzzy) {
      result = { score: 94, reason: "発音・濁音違いでほぼ一致" };
    } else if (isSuffix && inputNorm.length > target.norm.length) {
      // 「〜っち」「〜だべ」等の語尾見出しは、文節末・文末での一致のみ認める（語中誤爆を防止）
      if (target.norm.length >= 2 && !AMBIGUOUS_SUFFIX_SKIP.has(target.norm)) {
        const suffixRe = new RegExp(
          `${escapeRegExp(target.norm)}(?=[\\s、。！？!?,.]|$)`
        );
        if (suffixRe.test(boundsText)) {
          const ratio = target.norm.length / inputNorm.length;
          const score =
            target.norm.length >= 3
              ? Math.round(82 + ratio * 12)
              : Math.round(68 + ratio * 16);
          result = { score, reason: "文末・文節末の方言" };
        }
      }
    } else if (isSentence) {
      // 文章モードでは、2文字語の誤爆や濁点無視の文中一致・編集距離の無理やり一致を抑止する
      if (
        target.norm.length >= 3 &&
        !SENTENCE_AMBIGUOUS_WORDS.has(target.norm) &&
        !SENTENCE_AMBIGUOUS_WORDS.has(cleanRaw) &&
        inputNorm.includes(target.norm)
      ) {
        const ratio = target.norm.length / inputNorm.length;
        result = {
          score: Math.round(80 + ratio * 14),
          reason: "文中に含まれる方言",
        };
      }
    } else if (
      inputNorm.length >= 2 &&
      target.norm.length >= 2 &&
      (inputNorm.includes(target.norm) || target.norm.includes(inputNorm))
    ) {
      const ratio =
        Math.min(inputNorm.length, target.norm.length) /
        Math.max(inputNorm.length, target.norm.length);
      const isShortAccidentalSubstr =
        target.norm.length <= 2 && inputNorm.length > target.norm.length;
      const score = isShortAccidentalSubstr
        ? Math.round(52 + ratio * 22)
        : Math.round(80 + ratio * 14);
      const reason = isShortAccidentalSubstr
        ? "一部の文字が共通"
        : inputNorm.length > target.norm.length
        ? "文中に含まれる方言"
        : "一部一致";
      result = { score, reason };
    } else if (
      inputFuzzy.length >= 2 &&
      target.fuzzy.length >= 2 &&
      !isSuffix &&
      (inputFuzzy.includes(target.fuzzy) || target.fuzzy.includes(inputFuzzy))
    ) {
      const ratio =
        Math.min(inputFuzzy.length, target.fuzzy.length) /
        Math.max(inputFuzzy.length, target.fuzzy.length);
      const isShortAccidentalFuzzy =
        target.fuzzy.length <= 2 && inputFuzzy.length > target.fuzzy.length;
      const score = isShortAccidentalFuzzy
        ? Math.round(48 + ratio * 20)
        : Math.round(76 + ratio * 14);
      const reason = isShortAccidentalFuzzy
        ? "一部の音が共通"
        : "発音の一部が一致";
      result = { score, reason };
    } else if (
      !(isSuffix && target.norm.length <= 3 && inputNorm.length > target.norm.length + 1)
    ) {
      const maxNorm = Math.max(inputNorm.length, target.norm.length);
      const maxFuzzy = Math.max(inputFuzzy.length, target.fuzzy.length);
      const levNorm = 1 - levenshteinDistance(inputNorm, target.norm) / maxNorm;
      const levFuzzy =
        1 - levenshteinDistance(inputFuzzy, target.fuzzy) / maxFuzzy;
      const bi = bigramSimilarity(inputFuzzy, target.fuzzy);

      // 連続する2文字以上の一致（長文時は偶然の3文字一致による誤爆を抑える）
      const lcsLen = Math.max(
        longestCommonSubstringLen(inputNorm, target.norm),
        longestCommonSubstringLen(inputFuzzy, target.fuzzy)
      );
      const lcsRatio = lcsLen / maxFuzzy;
      const targetCoverage = target.norm.length > 0 ? lcsLen / target.norm.length : 0;
      const qualifiesLcs = isLongInput
        ? lcsLen >= 4 || (lcsLen === 3 && target.norm.length >= 3 && targetCoverage >= 0.6 && lcsRatio >= 0.35)
        : lcsLen >= 3 || (lcsLen === 2 && lcsRatio >= 0.4);
      const lcsScore = qualifiesLcs ? Math.round(46 + lcsRatio * 40) : 0;

      // 音の近さスコア（例：せばね と へばな、おっかねえ と おっかない）
      const maxPh = Math.max(inputPhon.length, target.phon.length);
      const phonScore =
        maxPh >= 2
          ? Math.round(
              (1 - phoneticEditDistance(inputPhon, target.phon) / maxPh) * 90
            )
          : 0;

      const textScore = Math.min(
        92,
        Math.round(
          Math.max(levNorm * 100, levFuzzy * 95) * 0.65 + bi * 100 * 0.35
        )
      );

      const bestScore = Math.max(textScore, lcsScore, phonScore);
      const minThreshold = isLongInput ? 60 : 48;
      if (bestScore >= minThreshold) {
        let reason = "表記が似ている";
        if (lcsScore >= textScore && lcsScore >= phonScore) {
          reason = `${lcsLen}文字連続一致`;
        } else if (phonScore >= textScore) {
          reason = "発音・音が近い";
        }
        result = { score: bestScore, reason };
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
  const clauseText = normalizeKanaKeepBounds(query);
  const inputFuzzy = toFuzzyKana(query);
  const inputPhon = kanaToPhonemes(query);
  const allWords = getAllWords();
  const isSentence = isSentenceQuery(query, inputNorm);

  if (!inputNorm) {
    return null;
  }

  // 1. 登録方言との類似度を計算
  const similarWords = [];
  for (const item of allWords) {
    const match = computeWordSimilarity(
      inputNorm,
      inputFuzzy,
      inputPhon,
      item,
      clauseText,
      isSentence
    );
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
    if (!patNorm && !pat.matchRegex) continue;

    let isMatch = false;
    let endsWithPattern = false;
    if (pat.matchRegex && typeof pat.matchRegex.test === "function") {
      const m = clauseText.match(pat.matchRegex);
      if (m) {
        isMatch = true;
        const matchEnd = (m.index || 0) + m[0].length;
        const trailing = clauseText.slice(matchEnd).replace(/[\s、。！？!?,.]+$/g, "");
        endsWithPattern = trailing.length === 0;
      }
    } else if (pat.position === "end") {
      const endRe = new RegExp(
        `${escapeRegExp(patNorm)}(?=[\\s、。！？!?,.]|$)`
      );
      if (endRe.test(clauseText)) {
        isMatch = true;
        endsWithPattern = inputNorm.endsWith(patNorm);
      }
    } else if (patNorm && inputNorm.includes(patNorm)) {
      isMatch = true;
      endsWithPattern = inputNorm.endsWith(patNorm);
    }

    if (isMatch) {
      matchedPatterns.push({
        ...pat,
        endsWithPattern,
        weight:
          48 +
          patNorm.length * 8 +
          (pat.weightBonus || 0) +
          (endsWithPattern ? 22 : 0),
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

  // 4. 10個の方言区画ごとの総合スコアを集計（完全一致を最重視＋同地域の重複ヒットは減衰）
  const regionScores = {};
  const regionReasons = {};
  const regionHitCount = {};
  for (const r of DIALECT_REGIONS) {
    regionScores[r.id] = 0;
    regionReasons[r.id] = [];
    regionHitCount[r.id] = 0;
  }

  const exactRegions = new Set(
    similarWords.filter((sw) => sw.score === 100).map((sw) => sw.item.regionId)
  );
  const decaySchedule = [1.0, 0.45, 0.2, 0.1];

  for (const sw of similarWords.slice(0, 15)) {
    const rid = sw.item.regionId;
    if (exactRegions.size > 0 && !exactRegions.has(rid) && sw.score < 75) {
      continue;
    }

    const hitIdx = regionHitCount[rid] || 0;
    const baseDecay = decaySchedule[Math.min(hitIdx, decaySchedule.length - 1)];
    const decay = sw.score === 100 ? Math.max(0.5, baseDecay) : baseDecay;

    let basePts;
    if (sw.score === 100) basePts = 320;
    else if (sw.score >= 94) basePts = 210;
    else if (sw.score >= 80) basePts = Math.max(10, (sw.score - 35) * 1.4);
    else if (sw.score >= 70) basePts = Math.max(8, (sw.score - 35) * 1.0);
    else basePts = Math.max(4, (sw.score - 35) * 0.55);

    regionScores[rid] += basePts * decay;
    regionHitCount[rid] = hitIdx + 1;

    if (regionReasons[rid].length < 2) {
      regionReasons[rid].push(`「${sw.item.word}」(${sw.score}%)`);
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
    .sort((a, b) => {
      if (exactRegions.size > 0) {
        const aExact = exactRegions.has(a.region.id) ? 1 : 0;
        const bExact = exactRegions.has(b.region.id) ? 1 : 0;
        if (aExact !== bExact) return bExact - aExact;
      }
      return b.rawScore - a.rawScore;
    });

  // 誠実な確信度判定（根拠の弱い推測で高パーセント表示しない）
  const bestWord = similarWords[0] || null;
  const topRawScore = rankedRegions[0]?.rawScore || 0;
  let confidenceLevel = "low";
  if (
    (bestWord && bestWord.score >= 94) ||
    matchedPatterns.some((p) => p.weight >= 85) ||
    matchedPatterns.length >= 2 ||
    (topRawScore >= 120 && matchedPatterns.length >= 1)
  ) {
    confidenceLevel = "high";
  } else if (
    (bestWord && bestWord.score >= 80) ||
    matchedPatterns.length >= 1
  ) {
    confidenceLevel = "medium";
  }

  const totalRaw = rankedRegions.reduce((sum, r) => sum + r.rawScore, 0);
  const topRaw = topRawScore || 1;
  const regionRanking = rankedRegions.slice(0, 5).map((entry) => {
    const sharePct =
      totalRaw > 0 ? Math.round((entry.rawScore / totalRaw) * 100) : 0;
    const relPct = Math.round((entry.rawScore / topRaw) * 100);
    const rawPct = Math.min(99, Math.round(sharePct * 0.65 + relPct * 0.35));
    return {
      ...entry,
      percent: confidenceLevel === "low" ? Math.min(45, rawPct) : rawPct,
    };
  });

  // 総合判定メッセージの作成
  const topEntry = regionRanking[0] || null;
  let confidenceLabel = "判定候補";
  if (confidenceLevel === "high") {
    confidenceLabel =
      bestWord && bestWord.score >= 94
        ? "可能性：高い（図鑑データと一致）"
        : "可能性：高い（文法・語尾特徴が複数一致）";
  } else if (confidenceLevel === "medium") {
    confidenceLabel = "可能性：中〜高（語尾・音の特徴が一致）";
  } else if (topEntry) {
    confidenceLabel = "参考候補（一致度が低め・詳細分析もご活用ください）";
  }

  return {
    query,
    isSentence,
    similarWords: similarWords.slice(0, 9),
    matchedPatterns: matchedPatterns.slice(0, 6),
    meaningMatches: meaningMatches.slice(0, 12),
    regionRanking,
    topRegion: topEntry,
    bestWord,
    confidenceLevel,
    confidenceLabel,
  };
}

/**
 * Wiktionary 日本語版（公式 MediaWiki API）にブラウザから直接問い合わせて、
 * アプリ内に未登録の方言や詳しい語義をリアルタイムで検索します。
 */
const WIKT_LIVE_LOCATION_RULES = [
  { keywords: ["北海道", "道南", "道東", "札幌"], regionId: "hokkaido", prefecture: "北海道" },
  { keywords: ["青森", "津軽"], regionId: "tohoku", prefecture: "青森県" },
  { keywords: ["岩手", "盛岡"], regionId: "tohoku", prefecture: "岩手県" },
  { keywords: ["宮城", "仙台"], regionId: "tohoku", prefecture: "宮城県" },
  { keywords: ["秋田"], regionId: "tohoku", prefecture: "秋田県" },
  { keywords: ["山形", "庄内", "置賜"], regionId: "tohoku", prefecture: "山形県" },
  { keywords: ["福島", "会津"], regionId: "tohoku", prefecture: "福島県" },
  { keywords: ["茨城"], regionId: "kanto", prefecture: "茨城県" },
  { keywords: ["栃木"], regionId: "kanto", prefecture: "栃木県" },
  { keywords: ["群馬", "上州"], regionId: "kanto", prefecture: "群馬県" },
  { keywords: ["埼玉"], regionId: "kanto", prefecture: "埼玉県" },
  { keywords: ["千葉", "房総"], regionId: "kanto", prefecture: "千葉県" },
  { keywords: ["東京", "江戸"], regionId: "kanto", prefecture: "東京都" },
  { keywords: ["神奈川", "横浜"], regionId: "kanto", prefecture: "神奈川県" },
  { keywords: ["新潟", "越後", "佐渡"], regionId: "tokai_tosan", prefecture: "新潟県" },
  { keywords: ["富山", "越中"], regionId: "hokuriku", prefecture: "富山県" },
  { keywords: ["石川", "金沢", "加賀", "能登"], regionId: "hokuriku", prefecture: "石川県" },
  { keywords: ["福井", "越前"], regionId: "hokuriku", prefecture: "福井県" },
  { keywords: ["山梨", "甲州"], regionId: "tokai_tosan", prefecture: "山梨県" },
  { keywords: ["長野", "信州", "信濃"], regionId: "tokai_tosan", prefecture: "長野県" },
  { keywords: ["岐阜", "美濃", "飛騨"], regionId: "tokai_tosan", prefecture: "岐阜県" },
  { keywords: ["静岡", "遠州", "駿河"], regionId: "tokai_tosan", prefecture: "静岡県" },
  { keywords: ["愛知", "名古屋", "尾張", "三河"], regionId: "tokai_tosan", prefecture: "愛知県" },
  { keywords: ["三重", "伊勢"], regionId: "kansai", prefecture: "三重県" },
  { keywords: ["滋賀", "近江"], regionId: "kansai", prefecture: "滋賀県" },
  { keywords: ["京都", "京言葉"], regionId: "kansai", prefecture: "京都府" },
  { keywords: ["大阪", "河内"], regionId: "kansai", prefecture: "大阪府" },
  { keywords: ["兵庫", "神戸", "播州"], regionId: "kansai", prefecture: "兵庫県" },
  { keywords: ["奈良", "大和"], regionId: "kansai", prefecture: "奈良県" },
  { keywords: ["和歌山", "紀州"], regionId: "kansai", prefecture: "和歌山県" },
  { keywords: ["鳥取"], regionId: "chugoku", prefecture: "鳥取県" },
  { keywords: ["島根", "出雲", "石見"], regionId: "chugoku", prefecture: "島根県" },
  { keywords: ["岡山", "備前", "備中"], regionId: "chugoku", prefecture: "岡山県" },
  { keywords: ["広島", "安芸", "備後"], regionId: "chugoku", prefecture: "広島県" },
  { keywords: ["山口", "長州"], regionId: "chugoku", prefecture: "山口県" },
  { keywords: ["徳島", "阿波"], regionId: "shikoku", prefecture: "徳島県" },
  { keywords: ["香川", "讃岐"], regionId: "shikoku", prefecture: "香川県" },
  { keywords: ["愛媛", "伊予"], regionId: "shikoku", prefecture: "愛媛県" },
  { keywords: ["高知", "土佐"], regionId: "shikoku", prefecture: "高知県" },
  { keywords: ["福岡", "博多", "筑豊", "筑後"], regionId: "kyushu", prefecture: "福岡県" },
  { keywords: ["佐賀"], regionId: "kyushu", prefecture: "佐賀県" },
  { keywords: ["長崎", "五島", "対馬"], regionId: "kyushu", prefecture: "長崎県" },
  { keywords: ["熊本", "肥後"], regionId: "kyushu", prefecture: "熊本県" },
  { keywords: ["大分", "豊後"], regionId: "kyushu", prefecture: "大分県" },
  { keywords: ["宮崎", "日向"], regionId: "kyushu", prefecture: "宮崎県" },
  { keywords: ["鹿児島", "薩摩", "薩隅", "奄美"], regionId: "kyushu", prefecture: "鹿児島県" },
  { keywords: ["沖縄", "琉球", "首里", "宮古", "八重山"], regionId: "ryukyu", prefecture: "沖縄県" },
  { keywords: ["東北方言", "東北"], regionId: "tohoku", prefecture: "東北地方" },
  { keywords: ["関西方言", "関西弁", "近畿方言"], regionId: "kansai", prefecture: "近畿地方" },
  { keywords: ["九州方言", "九州"], regionId: "kyushu", prefecture: "九州地方" },
  { keywords: ["中国方言"], regionId: "chugoku", prefecture: "中国地方" },
  { keywords: ["四国方言"], regionId: "shikoku", prefecture: "四国地方" },
  { keywords: ["北陸方言"], regionId: "hokuriku", prefecture: "北陸地方" },
  { keywords: ["関東方言"], regionId: "kanto", prefecture: "関東地方" },
];

function detectWiktLocation(categories, textSnippet) {
  const catText = categories.join(" ");
  for (const rule of WIKT_LIVE_LOCATION_RULES) {
    if (rule.keywords.some((kw) => catText.includes(kw))) return rule;
  }
  for (const rule of WIKT_LIVE_LOCATION_RULES) {
    if (rule.keywords.some((kw) => textSnippet.includes(kw))) return rule;
  }
  return null;
}

function cleanLiveWikitext(raw) {
  return String(raw || "")
    .replace(/<ref[^>]*>[\s\S]*?<\/ref>/gi, "")
    .replace(/<ref[^>]*\/?>/gi, "")
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<!--[\s\S]*$/g, "")
    .replace(/\{\{[^{}]*\}\}/g, "")
    .replace(/\{\{[^{}]*\}\}/g, "")
    .replace(/\[\[(?:Category|カテゴリ|File|画像):[^\]]*\]\]/gi, "")
    .replace(/\[\[[^|\]]*\|([^\]]+)\]\]/g, "$1")
    .replace(/\[\[([^\]]+)\]\]/g, "$1")
    .replace(/'{2,3}/g, "")
    .replace(/^[#*:\-\s]+/, "")
    .replace(/\s+/g, " ")
    .trim();
}

function parseWiktLivePage(page) {
  const wikitext = page.revisions?.[0]?.slots?.main?.["*"] || "";
  if (!wikitext || page.title.includes(":")) return null;

  const categories = (page.categories || []).map((c) =>
    c.title.replace(/^(Category|カテゴリ):/, "")
  );

  let firstMeaning = "";
  let dialectMeaning = "";
  for (const line of wikitext.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!/^#\s*[^*:#]/.test(trimmed)) continue;
    const cleaned = cleanLiveWikitext(trimmed);
    if (cleaned.length < 2) continue;
    if (!firstMeaning) firstMeaning = cleaned;
    if (!dialectMeaning && /方言|地方|弁|訛/.test(cleaned)) {
      dialectMeaning = cleaned;
    }
  }

  const meaning = dialectMeaning || firstMeaning;
  if (!meaning) return null;

  const loc = detectWiktLocation(
    categories,
    `${dialectMeaning} ${wikitext.slice(0, 700)}`
  );
  const isDialectPage =
    categories.some((c) => /方言|琉球|沖縄/.test(c)) ||
    /方言|弁|訛/.test(meaning) ||
    Boolean(loc);
  if (!isDialectPage) return null;

  let catId = "expression";
  if (/動詞/.test(wikitext.slice(0, 500))) catId = "action";
  else if (/形容詞|形容動詞/.test(wikitext.slice(0, 500))) catId = "feeling";
  else if (/感動詞/.test(wikitext.slice(0, 500))) catId = "greeting";
  else if (/名詞/.test(wikitext.slice(0, 500))) catId = "daily";

  return {
    id: `wikt-live-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    word: page.title,
    reading: page.title,
    meaning: meaning.length > 90 ? `${meaning.slice(0, 87)}…` : meaning,
    regionId: loc ? loc.regionId : "kansai",
    prefecture: loc ? loc.prefecture : "地域未分類（Wiktionary）",
    category: catId,
    example: "",
    exampleMeaning: "",
    note: "出典：Wiktionary 日本語版（CC BY-SA 4.0）",
    source: "wiktionary",
    wiktionaryUrl: `https://ja.wiktionary.org/wiki/${encodeURIComponent(page.title)}`,
  };
}

const INAPPROPRIATE_WIKT_RE =
  /まんこ|おまんこ|ちんこ|ちんぽ|ちんちん|陰部|陰茎|性器|生殖器|性交|セックス|オナニ|自慰|わいせつ|猥褻|売春|娼婦|痴漢|金玉|睾丸|大便|うんこ|うんち|きちがい|気違い|気狂い|発狂|めくら|つんぼ|びっこ|かたわ|乞食|穢多|しばく|ぶっ殺|死ね/i;

function isSafeDialectCandidate(word, meaning, example = "") {
  const w = String(word || "");
  const m = String(meaning || "");
  const ex = String(example || "");
  return (
    !INAPPROPRIATE_WIKT_RE.test(w) &&
    !INAPPROPRIATE_WIKT_RE.test(m) &&
    !INAPPROPRIATE_WIKT_RE.test(ex)
  );
}

async function searchWiktionaryLive(query) {
  const q = String(query || "").trim();
  if (!q) return;

  state.wiktLiveStatus = "loading";
  state.wiktLiveQuery = q;
  state.wiktLiveResults = [];
  state.wiktLiveError = "";
  if (state.activeTab === "checker") renderChecker();

  try {
    const searchUrl = `https://ja.wiktionary.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(
      `${q} 方言`
    )}&srlimit=5&format=json&origin=*`;
    const searchRes = await fetch(searchUrl);
    if (!searchRes.ok) throw new Error(`HTTP ${searchRes.status}`);
    const searchJson = await searchRes.json();

    const titles = [q];
    for (const hit of searchJson?.query?.search || []) {
      if (hit.title && !titles.includes(hit.title) && !hit.title.includes(":")) {
        titles.push(hit.title);
      }
    }

    const detailUrl = `https://ja.wiktionary.org/w/api.php?action=query&prop=revisions|categories&rvprop=content&rvslots=main&cllimit=max&redirects=1&titles=${encodeURIComponent(
      titles.slice(0, 6).join("|")
    )}&format=json&origin=*`;
    const detailRes = await fetch(detailUrl);
    if (!detailRes.ok) throw new Error(`HTTP ${detailRes.status}`);
    const detailJson = await detailRes.json();

    const parsedResults = [];
    for (const page of Object.values(detailJson?.query?.pages || {})) {
      if (page.missing !== undefined) continue;
      const entry = parseWiktLivePage(page);
      if (entry && isSafeDialectCandidate(entry.word, entry.meaning, entry.example)) {
        parsedResults.push(entry);
      }
    }

    if (state.wiktLiveQuery === q) {
      state.wiktLiveStatus = "done";
      state.wiktLiveResults = parsedResults;
    }
  } catch (err) {
    if (state.wiktLiveQuery === q) {
      state.wiktLiveStatus = "error";
      state.wiktLiveError = err.message;
    }
  }

  if (state.activeTab === "checker") renderChecker();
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

const CURATED_CHECKER_SAMPLES = [
  "なまら", "せばね", "せばな", "めんごい", "おっかねえ", "雨が降りよるけん",
  "ばりうまかばい", "めっちゃ寒いやん", "今日はなまら寒いっしょ", "おしょうしな",
  "きのどくな", "きときと", "たわけ", "ぼっけぇ", "こじゃんと", "なんくるないさ",
  "ちゅら", "おやっとさぁ", "あとぜき", "はわく", "だいじ", "ありがとう",
  "かわいい", "片付ける"
];

/**
 * 「試してみる」の候補6つを毎回ランダムに選び直します。
 */
function generateRandomCheckerSamples() {
  const pool = [...CURATED_CHECKER_SAMPLES];
  const randomBuiltins = shuffleArray(DEFAULT_DIALECT_WORDS)
    .slice(0, 6)
    .map((w) => w.word);
  for (const w of randomBuiltins) {
    if (!pool.includes(w)) pool.push(w);
  }
  return shuffleArray(pool).slice(0, 6);
}

function openMapAtLocation(regionId, prefName, subArea = "all") {
  state.activeTab = "map";
  for (const id of VALID_TABS) {
    const el = document.getElementById(`tab-${id}`);
    if (el) el.hidden = id !== "map";
  }
  if (typeof window !== "undefined" && window.location.hash !== "#map") {
    window.location.hash = "map";
  }
  renderHeader();
  if (prefName && PREF_BY_NAME[prefName]) {
    zoomToPrefecture(prefName, subArea || "all");
  } else if (regionId && REGION_BY_ID[regionId]) {
    zoomToRegion(regionId, true);
  } else {
    zoomToNational();
  }
  if (typeof window !== "undefined" && typeof window.scrollTo === "function") {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

function renderCompactCheckerWordCard(item, extraBadgeHtml = "") {
  const reg = REGION_BY_ID[item.regionId];
  const subAreaLabel = getWordSubArea(item);
  return `
    <article class="similar-word-card is-tappable-card is-compact-card" data-open-word-modal="${escapeHtml(item.id)}">
      ${extraBadgeHtml ? `<div class="dict-card-header">${extraBadgeHtml}</div>` : ""}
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
        ${
          !isWholePrefSubArea(subAreaLabel)
            ? `<span class="category-tag is-subarea">${escapeHtml(subAreaLabel)}</span>`
            : ""
        }
      </div>
      <div class="word-meaning">意味：${escapeHtml(item.meaning)}</div>
      <div class="compact-card-hint">詳細 →</div>
    </article>
  `;
}

function renderChecker() {
  const container =
    document.getElementById("checker-container") || ensureCheckerDom();
  if (!container) return;
  if (state.checkerSamples.length === 0) {
    state.checkerSamples = generateRandomCheckerSamples();
  }
  const sampleWords = state.checkerSamples;
  const analysis = state.checkerQuery
    ? analyzeDialectInput(state.checkerQuery)
    : null;

  let resultHtml = "";

  if (!analysis) {
    resultHtml = `
      <div class="card checker-section-card empty-state">
        <p>上の欄に言葉やフレーズを入力し、「判定する」を押してください。</p>
      </div>
    `;
  } else {
    const top = analysis.topRegion;
    const topRegionWordMatch = top
      ? analysis.similarWords.find((sw) => sw.item.regionId === top.region.id) ||
        analysis.bestWord
      : analysis.bestWord;
    const bestPref =
      topRegionWordMatch && PREF_BY_NAME[topRegionWordMatch.item.prefecture]
        ? topRegionWordMatch.item.prefecture
        : "";
    const bestSubArea = topRegionWordMatch
      ? getWordSubArea(topRegionWordMatch.item)
      : "all";

    const topMatchesInRegion = top
      ? analysis.matchedPatterns.filter((p) => p.regionId === top.region.id)
      : [];
    const visiblePatterns =
      topMatchesInRegion.length > 0
        ? analysis.matchedPatterns.slice(0, 4)
        : [];
    const verdictSuffix =
      analysis.confidenceLevel === "low"
        ? "が参考候補です"
        : topRegionWordMatch && topRegionWordMatch.score >= 94
        ? "の方言です"
        : "の特徴とよく似ています";

    const localScoreDetailsHtml = top
      ? `
        <div class="pattern-match-list">
          ${analysis.matchedPatterns
            .map((p) => {
              const reg = REGION_BY_ID[p.regionId];
              return `<span class="pattern-match-chip">
                <strong>${escapeHtml(p.label)}</strong>（${escapeHtml(reg.shortName)}）：${escapeHtml(p.note)}
              </span>`;
            })
            .join("")}
        </div>
        <div class="sub-heading" style="margin-top:12px;">地域別スコア</div>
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
              <button type="button" class="score-map-btn" data-open-map-region="${entry.region.id}">
                地図
              </button>
            </div>
          `
            )
            .join("")}
        </div>
      `
      : "";

    // 1. 統合判定カード（AI結果がある場合は1枚に統合し、文章・低確信度のAI判定待ちでは誤推測を出さない）
    const deferLocalToAi =
      state.checkerAiLoading &&
      !state.checkerAiResult &&
      (analysis.isSentence || analysis.confidenceLevel !== "high");

    let verdictHtml = "";
    if (deferLocalToAi) {
      verdictHtml = `
        <div class="card checker-ai-waiting-card">
          <div class="checker-ai-waiting-row">
            <span class="refining-dot" aria-hidden="true"></span>
            <span>「${escapeHtml(analysis.query)}」を判定中…</span>
          </div>
          <p class="section-subtitle" style="margin:0;">
            文章や複雑な表現は文脈を読み取ってから表示します。
          </p>
        </div>
      `;
    } else if (state.checkerAiResult) {
      const aiRes = state.checkerAiResult;
      const aiReg = REGION_BY_ID[aiRes.regionId];
      const aiPrefName = PREF_BY_NAME[aiRes.prefecture] ? aiRes.prefecture : "";
      const aiLocationLabel = aiPrefName
        ? `${aiPrefName}${aiRes.subArea ? `（${aiRes.subArea}）` : ""}`
        : aiReg
        ? aiReg.name
        : "文脈分析結果";

      verdictHtml = `
        <div class="card checker-verdict-card checker-ai-card" style="border-left-color:${aiReg ? aiReg.activeColor : "var(--success)"}">
          <div class="verdict-top-row">
            <div class="verdict-main-col">
              <div class="dict-tags-group">
                <span class="translate-engine-badge is-ai">${aiRes.fromCache ? "判定結果・記憶済" : "判定結果"}（確信度 ${escapeHtml(aiRes.confidence || "中")}）</span>
              </div>
              <h3 class="verdict-region-title">
                「${escapeHtml(analysis.query)}」は
                <span style="color:${aiReg ? aiReg.activeColor : "var(--primary)"}">${escapeHtml(aiLocationLabel)}</span>
                の表現です
              </h3>
              <p class="word-meaning" style="margin-top:6px;">標準語訳：${escapeHtml(aiRes.standardTranslation || "—")}</p>
              ${
                aiRes.explanation
                  ? `<p class="verdict-reason" style="margin-top:6px;">${escapeHtml(aiRes.explanation)}</p>`
                  : ""
              }
            </div>
            <div class="verdict-cta-group">
              ${
                aiReg || aiPrefName
                  ? `<button type="button" class="btn-primary verdict-primary-btn"
                      data-open-map-region="${escapeHtml(aiRes.regionId || "")}"
                      data-open-map-pref="${escapeHtml(aiPrefName)}"
                      data-open-map-subarea="${escapeHtml(aiRes.subArea || "all")}">
                      地図で確認する →
                    </button>`
                  : ""
              }
            </div>
          </div>
          ${
            top
              ? `<details class="ui-disclosure" style="margin-top:12px;">
                  <summary class="ui-disclosure-summary">
                    <span class="disclosure-when-closed">内蔵判定の根拠・地域別スコアを見る（${escapeHtml(top.region.name)}）</span>
                    <span class="disclosure-when-open">閉じる</span>
                  </summary>
                  <div class="ui-disclosure-body" style="margin-top:8px;">
                    ${localScoreDetailsHtml}
                  </div>
                </details>`
              : ""
          }
        </div>
      `;
    } else if (top) {
      verdictHtml = `
        <div class="card checker-verdict-card" style="border-left-color:${top.region.activeColor}">
          <div class="verdict-top-row">
            <div class="verdict-main-col">
              <div class="dict-tags-group">
                <span class="verdict-confidence">${escapeHtml(analysis.confidenceLabel)}</span>
                ${
                  state.checkerAiLoading
                    ? `<span class="translate-engine-badge is-ai is-inline-loading">判定中…</span>`
                    : ""
                }
              </div>
              <h3 class="verdict-region-title">
                「${escapeHtml(analysis.query)}」は
                <span style="color:${top.region.activeColor}">${escapeHtml(top.region.name)}</span>
                ${verdictSuffix}
              </h3>
              <p class="verdict-reason">
                ${
                  topRegionWordMatch && topRegionWordMatch.score >= 76
                    ? `もっとも近い方言：<strong>${escapeHtml(topRegionWordMatch.item.word)}</strong>（${escapeHtml(topRegionWordMatch.item.prefecture)}${
                        !isWholePrefSubArea(bestSubArea) ? `・${escapeHtml(bestSubArea)}` : ""
                      }／意味：${escapeHtml(topRegionWordMatch.item.meaning)}）`
                    : top.reasons.length > 0
                    ? `根拠：${escapeHtml(top.reasons.join("、"))}`
                    : "語感や文字の並びからこの地域が参考候補に挙がりました。"
                }
              </p>
              ${
                visiblePatterns.length > 0
                  ? `<div class="pattern-match-list">
                      ${visiblePatterns
                        .map((p) => {
                          const reg = REGION_BY_ID[p.regionId];
                          return `<span class="pattern-match-chip">
                            <strong>${escapeHtml(p.label)}</strong>（${escapeHtml(reg.shortName)}）
                          </span>`;
                        })
                        .join("")}
                    </div>`
                  : ""
              }
            </div>
            <div class="verdict-cta-group">
              <button type="button" class="btn-primary verdict-primary-btn"
                data-open-map-region="${top.region.id}"
                data-open-map-pref="${escapeHtml(bestPref)}"
                data-open-map-subarea="${escapeHtml(bestSubArea)}">
                地図で確認する →
              </button>
              ${
                topRegionWordMatch
                  ? `<button type="button" class="btn-secondary verdict-secondary-btn"
                      data-open-word-modal-btn="${escapeHtml(topRegionWordMatch.item.id)}">
                      詳しい解説
                    </button>`
                  : ""
              }
            </div>
          </div>

          <details class="ui-disclosure" style="margin-top:12px;">
            <summary class="ui-disclosure-summary">
              <span class="disclosure-when-closed">地域別スコアを見る</span>
              <span class="disclosure-when-open">閉じる</span>
            </summary>
            <div class="ui-disclosure-body" style="margin-top:8px;">
              ${localScoreDetailsHtml}
            </div>
          </details>
        </div>
      `;
    } else if (analysis.meaningMatches.length > 0) {
      verdictHtml = `
        <div class="card checker-verdict-card" style="border-left-color:var(--success)">
          <div class="verdict-top-row">
            <div class="verdict-main-col">
              <div class="dict-tags-group">
                <span class="verdict-confidence" style="background-color:var(--success-bg);color:var(--success);">標準語の意味から検索</span>
                ${
                  state.checkerAiLoading
                    ? `<span class="translate-engine-badge is-ai is-inline-loading">判定中…</span>`
                    : ""
                }
              </div>
              <h3 class="verdict-region-title">
                「${escapeHtml(analysis.query)}」にあたる方言が ${analysis.meaningMatches.length} 件見つかりました
              </h3>
            </div>
            <div class="verdict-cta-group">
              <button type="button" class="btn-primary verdict-primary-btn"
                data-open-map-region="${escapeHtml(analysis.meaningMatches[0].regionId)}"
                data-open-map-pref="${escapeHtml(analysis.meaningMatches[0].prefecture)}">
                地図で確認する →
              </button>
            </div>
          </div>
        </div>
      `;
    } else {
      verdictHtml = `
        <div class="card checker-section-card">
          <h3 class="section-title">${
            analysis.isSentence
              ? "この文章から明確な方言特徴を特定できませんでした"
              : "一致する方言候補が見つかりませんでした"
          }</h3>
          <p class="section-subtitle">
            ${
              analysis.isSentence
                ? "「詳しく分析する」を押すか、接続設定を行うと文章の文脈まで判定できます。"
                : "ひらがなで試すか、下の「さらに調べる・図鑑に登録」から検索できます。"
            }
          </p>
          ${
            state.checkerAiLoading
              ? `<div style="margin-top:8px;"><span class="translate-engine-badge is-ai is-inline-loading">判定中…</span></div>`
              : ""
          }
        </div>
      `;
    }

    // 2. 一致・音が似ている方言リスト（上位3件のみ表示し、残りは折りたたみ）
    const similarTop = analysis.similarWords.slice(0, 3);
    const similarRest = analysis.similarWords.slice(3);
    const similarHtml =
      similarTop.length > 0
        ? `
        <div class="card checker-section-card">
          <h3 class="section-title">一致・音が似ている方言（${analysis.similarWords.length}件）</h3>
          <div class="similar-word-grid">
            ${similarTop
              .map(({ item, score, reason }) =>
                renderCompactCheckerWordCard(
                  item,
                  `<span class="similarity-pill">類似度 ${score}%・${escapeHtml(reason)}</span>`
                )
              )
              .join("")}
          </div>
          ${
            similarRest.length > 0
              ? `<details class="ui-disclosure" style="margin-top:12px;">
                  <summary class="ui-disclosure-summary">
                    <span class="disclosure-when-closed">ほか ${similarRest.length} 件を見る</span>
                    <span class="disclosure-when-open">閉じる</span>
                  </summary>
                  <div class="ui-disclosure-body" style="margin-top:10px;">
                    <div class="similar-word-grid">
                      ${similarRest
                        .map(({ item, score, reason }) =>
                          renderCompactCheckerWordCard(
                            item,
                            `<span class="similarity-pill">類似度 ${score}%・${escapeHtml(reason)}</span>`
                          )
                        )
                        .join("")}
                    </div>
                  </div>
                </details>`
              : ""
          }
        </div>
      `
        : "";

    // 3. 標準語の意味から全国の言い方を比較（上位3件のみ表示し、残りは折りたたみ）
    const meaningTop = analysis.meaningMatches.slice(0, 3);
    const meaningRest = analysis.meaningMatches.slice(3);
    const meaningHtml =
      meaningTop.length > 0
        ? `
        <div class="card checker-section-card">
          <h3 class="section-title">同じ意味（標準語）の方言（${analysis.meaningMatches.length}件）</h3>
          <div class="similar-word-grid">
            ${meaningTop.map((item) => renderCompactCheckerWordCard(item)).join("")}
          </div>
          ${
            meaningRest.length > 0
              ? `<details class="ui-disclosure" style="margin-top:12px;">
                  <summary class="ui-disclosure-summary">
                    <span class="disclosure-when-closed">ほか ${meaningRest.length} 件を見る</span>
                    <span class="disclosure-when-open">閉じる</span>
                  </summary>
                  <div class="ui-disclosure-body" style="margin-top:10px;">
                    <div class="similar-word-grid">
                      ${meaningRest.map((item) => renderCompactCheckerWordCard(item)).join("")}
                    </div>
                  </div>
                </details>`
              : ""
          }
        </div>
      `
        : "";

    // 4. Wiktionary API リアルタイム検索結果カード（検索実行後のみ単独表示）
    let wiktResultHtml = "";
    if (state.wiktLiveStatus === "loading" && state.wiktLiveQuery === analysis.query) {
      wiktResultHtml = `
        <div class="card wikt-live-card">
          <h3 class="section-title">Wiktionary API リアルタイム検索</h3>
          <div class="wikt-loading">「${escapeHtml(analysis.query)}」を検索中...</div>
        </div>
      `;
    } else if (state.wiktLiveStatus === "done" && state.wiktLiveQuery === analysis.query) {
      wiktResultHtml = `
        <div class="card wikt-live-card">
          <h3 class="section-title">Wiktionary API 検索結果（${state.wiktLiveResults.length}件）</h3>
          ${
            state.wiktLiveResults.length === 0
              ? `<p class="empty-sub" style="margin-top:8px;">「${escapeHtml(analysis.query)}」に関する方言記事は見つかりませんでした。</p>`
              : `<div class="similar-word-grid">
                  ${state.wiktLiveResults
                    .map((wItem, idx) => {
                      const reg = REGION_BY_ID[wItem.regionId];
                      const alreadyInDict = getAllWords().some(
                        (w) => normalizeKana(w.word) === normalizeKana(wItem.word)
                      );
                      return `
                        <article class="wikt-result-item">
                          <div class="dict-tags-group">
                            ${
                              reg
                                ? `<span class="dict-region-tag" style="background-color:${reg.color};border-color:${reg.activeColor}">${escapeHtml(reg.shortName)}</span>`
                                : ""
                            }
                            <span class="category-tag">${escapeHtml(wItem.prefecture)}</span>
                          </div>
                          <div class="word-text">${escapeHtml(wItem.word)}</div>
                          <div class="word-meaning">意味：${escapeHtml(wItem.meaning)}</div>
                          <div class="wikt-result-actions">
                            <a class="external-lookup-link" href="${escapeHtml(wItem.wiktionaryUrl)}" target="_blank" rel="noopener noreferrer">原文 ↗</a>
                            ${
                              reg
                                ? `<button type="button" class="icon-action-btn" data-open-map-region="${escapeHtml(wItem.regionId)}" data-open-map-pref="${PREF_BY_NAME[wItem.prefecture] ? escapeHtml(wItem.prefecture) : ""}">地図</button>`
                                : ""
                            }
                            <button type="button" class="btn-secondary" style="flex:0 0 auto;min-width:auto;padding:6px 10px;font-size:0.78rem;" data-import-wikt="${idx}">
                              ${alreadyInDict ? "上書き追加" : "図鑑に取込"}
                            </button>
                          </div>
                        </article>
                      `;
                    })
                    .join("")}
                </div>`
          }
        </div>
      `;
    } else if (state.wiktLiveStatus === "error" && state.wiktLiveQuery === analysis.query) {
      wiktResultHtml = `
        <div class="card wikt-live-card">
          <h3 class="section-title">Wiktionary API 検索</h3>
          <p class="empty-sub" style="margin-top:8px;">通信に失敗しました（${escapeHtml(state.wiktLiveError)}）。</p>
        </div>
      `;
    }

    // 5. 副アクション統合バー（Wiktionary検索・AI分析/設定・図鑑登録を1か所に集約）
    const hasFreeAi =
      state.aiServerConfigured || Boolean(String(state.aiBrowserKey || "").trim());
    const showWiktBtn = !(
      (state.wiktLiveStatus === "loading" || state.wiktLiveStatus === "done") &&
      state.wiktLiveQuery === analysis.query
    );
    const showAiBtn = !state.checkerAiLoading && !state.checkerAiResult;

    const utilityBarHtml = `
      <div class="card checker-utility-bar">
        <div class="checker-utility-head">
          <span class="filter-label">さらに調べる・図鑑に登録</span>
          ${
            state.checkerAiError
              ? `<span class="empty-sub" style="color:var(--danger);">${escapeHtml(state.checkerAiError)}</span>`
              : ""
          }
        </div>
        <div class="checker-utility-actions">
          ${
            showWiktBtn
              ? `<button type="button" id="wikt-live-search-btn" class="btn-secondary checker-util-btn">
                  Wiktionaryで検索
                </button>`
              : ""
          }
          ${
            showAiBtn
              ? hasFreeAi
                ? `<button type="button" id="checker-ai-btn" class="btn-secondary checker-util-btn">
                    詳しく分析する
                  </button>`
                : `<button type="button" id="checker-open-ai-settings-btn" class="btn-secondary checker-util-btn">
                    接続設定を開く
                  </button>`
              : ""
          }
          <button type="button" class="btn-secondary checker-util-btn" data-checker-add="${escapeHtml(analysis.query)}">
            図鑑に登録する →
          </button>
        </div>
      </div>
    `;

    resultHtml = deferLocalToAi
      ? `${verdictHtml}${utilityBarHtml}`
      : `${verdictHtml}${similarHtml}${meaningHtml}${wiktResultHtml}${utilityBarHtml}`;
  }

  container.innerHTML = `
    <div class="checker-inner">
      <div class="card checker-search-card">
        <label for="checker-query-input" class="filter-label checker-input-label">調べたい言葉・フレーズを入力</label>

        <form id="checker-form" class="checker-input-row">
          <input
            id="checker-query-input"
            type="text"
            class="text-input checker-input techo-focus-input"
            value="${escapeHtml(state.checkerQuery)}"
            placeholder="例：どないせっちゅうねん、せばね、あずましい..."
          />
          <button type="submit" class="btn-primary checker-submit-btn">
            判定する
          </button>
        </form>

        <div class="sample-chips-row">
          <span class="sample-chips-label">試す：</span>
          ${sampleWords
            .map(
              (w) =>
                `<button type="button" class="sample-chip" data-sample-query="${escapeHtml(w)}">${escapeHtml(w)}</button>`
            )
            .join("")}
          <button type="button" id="refresh-samples-btn" class="sample-refresh-btn">
            別のお題
          </button>
        </div>
        ${
          state.checkerHistory.length > 0
            ? `<div class="history-chip-bar" style="margin-top:8px;">
                <span class="sample-chips-label">履歴：</span>
                ${state.checkerHistory
                  .slice(0, 6)
                  .map(
                    (item) => `
                  <span class="history-chip-item">
                    <button type="button" class="history-chip-btn" data-checker-history-query="${escapeHtml(item.query)}">${escapeHtml(item.query)}${item.regionName ? `<span class="history-chip-region">(${escapeHtml(item.regionName)})</span>` : ""}</button>
                    <button type="button" class="history-chip-del" data-delete-checker-history="${escapeHtml(item.query)}" aria-label="${escapeHtml(item.query)}を履歴から削除">×</button>
                  </span>
                `
                  )
                  .join("")}
                ${
                  state.checkerHistory.length > 6
                    ? `<details class="ui-disclosure is-inline">
                        <summary class="ui-disclosure-summary" style="padding:1px 7px;font-size:0.71rem;">
                          <span class="disclosure-when-closed">すべて（${state.checkerHistory.length}件）</span>
                          <span class="disclosure-when-open">閉じる</span>
                        </summary>
                        <div class="ui-disclosure-body history-chip-bar" style="margin-top:6px;">
                          ${state.checkerHistory
                            .slice(6)
                            .map(
                              (item) => `
                            <span class="history-chip-item">
                              <button type="button" class="history-chip-btn" data-checker-history-query="${escapeHtml(item.query)}">${escapeHtml(item.query)}${item.regionName ? `<span class="history-chip-region">(${escapeHtml(item.regionName)})</span>` : ""}</button>
                              <button type="button" class="history-chip-del" data-delete-checker-history="${escapeHtml(item.query)}" aria-label="${escapeHtml(item.query)}を履歴から削除">×</button>
                            </span>
                          `
                            )
                            .join("")}
                        </div>
                      </details>`
                    : ""
                }
                <button type="button" id="clear-checker-history-btn" class="history-clear-btn">クリア</button>
              </div>`
            : ""
        }
      </div>

      ${resultHtml}
    </div>
  `;
}

/* ============================================================
   8.6 言葉の詳しい解説ポップアップ（モーダル）& 方言変換画面
   ============================================================ */

function ensureTranslateAndModalDom() {
  const nav = document.querySelector(".nav-tabs");
  if (nav && !nav.querySelector('[data-tab="translate"]')) {
    const checkerBtn = nav.querySelector('[data-tab="checker"]');
    const transBtn = document.createElement("button");
    transBtn.type = "button";
    transBtn.className = "nav-tab";
    transBtn.dataset.tab = "translate";
    transBtn.innerHTML = "<span>方言変換</span>";
    if (checkerBtn && checkerBtn.nextSibling) {
      nav.insertBefore(transBtn, checkerBtn.nextSibling);
    } else {
      nav.appendChild(transBtn);
    }
  }

  const main = document.querySelector("main.main-container");
  if (main && !document.getElementById("tab-translate")) {
    const section = document.createElement("section");
    section.id = "tab-translate";
    section.className = "page-section translate-page-wrap";
    section.setAttribute("aria-label", "方言変換画面");
    section.hidden = state.activeTab !== "translate";
    section.innerHTML = `
      <div class="page-topbar">
        <div class="page-topbar-head">
          <button type="button" class="back-home-btn" data-go-home>← 目次</button>
          <span class="page-topbar-title">方言変換</span>
        </div>
        <p class="page-purpose-lead">文章を入力して、好きな都道府県・地区の方言に変換します。</p>
      </div>
      <div id="translate-container"></div>
    `;
    main.appendChild(section);
  }

  let modal = document.getElementById("word-detail-modal");
  if (!modal && document.body) {
    modal = document.createElement("div");
    modal.id = "word-detail-modal";
    modal.className = "word-modal-backdrop";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-labelledby", "word-modal-title");
    modal.hidden = true;
    document.body.appendChild(modal);
  }
  return modal;
}

function findRelatedWordsForModal(item) {
  const all = getAllWords();
  const baseMeaningTokens = String(item.meaning || "")
    .split(/[・、。／/（）()\s]+/)
    .map((t) => t.trim())
    .filter((t) => t.length >= 2 && !["こと", "もの", "する", "いる", "ある", "とても"].includes(t));

  const candidates = [];
  for (const other of all) {
    if (other.id === item.id) continue;
    let score = 0;
    if (item.synonymGroup && other.synonymGroup === item.synonymGroup) {
      score += 10;
    }
    for (const tok of baseMeaningTokens) {
      if (other.meaning && other.meaning.includes(tok)) {
        score += 3;
      }
    }
    if (score > 0) {
      if (other.regionId !== item.regionId) score += 2;
      candidates.push({ other, score });
    }
  }
  candidates.sort((a, b) => b.score - a.score);
  const picked = [];
  const seenWords = new Set([`${item.prefecture}:${item.word}`]);
  for (const entry of candidates) {
    const key = `${entry.other.prefecture}:${entry.other.word}`;
    if (seenWords.has(key)) continue;
    seenWords.add(key);
    picked.push(entry.other);
    if (picked.length >= 4) break;
  }
  return picked;
}

function openWordModal(wordId) {
  const modal =
    document.getElementById("word-detail-modal") || ensureTranslateAndModalDom();
  if (!modal) return;
  const wordExists = getAllWords().some((w) => w.id === wordId);
  if (!wordExists) return;
  state.activeModalWordId = wordId;
  renderWordModal();
}

function closeWordModal() {
  state.activeModalWordId = null;
  const modal = document.getElementById("word-detail-modal");
  if (modal) {
    modal.hidden = true;
    modal.innerHTML = "";
  }
}

function renderWordModal() {
  const modal =
    document.getElementById("word-detail-modal") || ensureTranslateAndModalDom();
  if (!modal) return;

  if (!state.activeModalWordId) {
    modal.hidden = true;
    modal.innerHTML = "";
    return;
  }

  const item = getAllWords().find((w) => w.id === state.activeModalWordId);
  if (!item) {
    closeWordModal();
    return;
  }

  const region = REGION_BY_ID[item.regionId];
  const cat = CATEGORY_BY_ID[item.category];
  const subAreaLabel = getWordSubArea(item);
  const subAreaObj = !isWholePrefSubArea(subAreaLabel)
    ? getPrefectureSubAreas(item.prefecture).find((s) => s.name === subAreaLabel)
    : null;
  const isChecked = state.checkedWordIds.includes(item.id);
  const related = findRelatedWordsForModal(item);

  const googleSearchUrl = `https://www.google.com/search?q=${encodeURIComponent(
    `${item.word} ${item.prefecture} 方言 意味 語源`
  )}`;
  const wiktUrl =
    item.wiktionaryUrl ||
    `https://ja.wiktionary.org/wiki/${encodeURIComponent(item.word)}`;

  modal.hidden = false;
  modal.innerHTML = `
    <div class="word-modal-dialog card" role="document">
      <div class="word-modal-header">
        <div class="dict-tags-group">
          ${
            region
              ? `<span class="dict-region-tag" style="background-color:${region.color};border-color:${region.activeColor}">${escapeHtml(region.name)}</span>`
              : ""
          }
          <span class="category-tag">${escapeHtml(item.prefecture)}</span>
          ${
            !isWholePrefSubArea(subAreaLabel)
              ? `<span class="category-tag is-subarea">${escapeHtml(subAreaLabel)}</span>`
              : ""
          }
          ${cat ? `<span class="category-tag">${escapeHtml(cat.name)}</span>` : ""}
        </div>
        <button type="button" id="word-modal-close-btn" class="detail-close-btn" aria-label="解説を閉じる">
          ✕ 閉じる
        </button>
      </div>

      <div class="word-modal-hero">
        <div class="word-modal-title-row">
          <div>
            <h2 id="word-modal-title" class="word-modal-title">${escapeHtml(item.word)}</h2>
            ${
              item.word !== item.reading
                ? `<div class="word-modal-reading">読み：${escapeHtml(item.reading)}</div>`
                : ""
            }
          </div>
          <div class="word-card-actions">
            <button type="button" class="check-btn ${isChecked ? "is-checked" : ""}" data-check-word="${escapeHtml(item.id)}">
              ${isChecked ? "覚えた済み" : "覚えた"}
            </button>
          </div>
        </div>

        <div class="word-modal-meaning-box">
          <span class="dict-meaning-label">標準語の意味</span>
          <div class="word-modal-meaning-text">${escapeHtml(item.meaning)}</div>
        </div>

        ${
          hasRealExample(item)
            ? `<div class="word-modal-example-box">
                <div class="word-modal-example-line">例：「${escapeHtml(item.example)}」</div>
                <div class="word-modal-example-trans">訳：${escapeHtml(item.exampleMeaning)}</div>
              </div>`
            : ""
        }
      </div>

      <div class="word-modal-section">
        <h3 class="word-modal-section-title">語源・使い方の解説</h3>
        <p class="word-modal-body-text">${escapeHtml(item.note || "地域で日常的に親しまれている表現です。")}</p>
      </div>

      ${
        subAreaObj
          ? `<details class="ui-disclosure word-modal-section is-subarea-box">
              <summary class="ui-disclosure-summary">
                <span class="disclosure-when-closed">使われる地区の背景を見る（${escapeHtml(subAreaObj.name)}）</span>
                <span class="disclosure-when-open">地区の背景を閉じる</span>
              </summary>
              <div class="ui-disclosure-body">
                <p class="word-modal-body-text" style="margin-top:8px;">${escapeHtml(subAreaObj.note)}</p>
              </div>
            </details>`
          : ""
      }

      ${
        region
          ? `<details class="ui-disclosure word-modal-section">
              <summary class="ui-disclosure-summary">
                <span class="disclosure-when-closed">${escapeHtml(region.name)}の特徴・豆知識を見る</span>
                <span class="disclosure-when-open">閉じる</span>
              </summary>
              <div class="ui-disclosure-body" style="margin-top:8px;">
                <p class="word-modal-body-text">${escapeHtml(region.summary)}</p>
                <div class="word-modal-region-meta">
                  <span><strong>アクセント：</strong>${escapeHtml(region.accentType)}</span>
                  <span><strong>代表語尾：</strong>${region.endingExamples.map((e) => escapeHtml(e)).join("・")}</span>
                </div>
                <p class="word-modal-trivia"><strong>豆知識：</strong>${escapeHtml(region.trivia)}</p>
              </div>
            </details>`
          : ""
      }

      ${
        related.length > 0
          ? `<details class="ui-disclosure word-modal-section">
              <summary class="ui-disclosure-summary">
                <span class="disclosure-when-closed">ほかの地域での近い表現を見る（${related.length}件）</span>
                <span class="disclosure-when-open">閉じる</span>
              </summary>
              <div class="ui-disclosure-body" style="margin-top:8px;">
                <div class="word-modal-related-grid">
                  ${related
                    .map((rel) => {
                      const relReg = REGION_BY_ID[rel.regionId];
                      return `
                        <button type="button" class="word-modal-related-chip" data-open-word-modal-btn="${escapeHtml(rel.id)}">
                          <strong>${escapeHtml(rel.word)}</strong>
                          <span>${escapeHtml(rel.prefecture)}${relReg ? `（${escapeHtml(relReg.shortName)}）` : ""}：${escapeHtml(rel.meaning)}</span>
                        </button>
                      `;
                    })
                    .join("")}
                </div>
              </div>
            </details>`
          : ""
      }

      <div class="word-modal-actions">
        <button type="button" class="btn-primary"
          data-modal-open-map="${escapeHtml(item.regionId)}"
          data-open-map-pref="${PREF_BY_NAME[item.prefecture] ? escapeHtml(item.prefecture) : ""}"
          data-open-map-subarea="${escapeHtml(subAreaLabel)}">
          地図で確認する →
        </button>
        <button type="button" class="btn-secondary" data-modal-run-checker="${escapeHtml(item.word)}">
          似た方言を判定で探す
        </button>
        <a class="btn-secondary word-modal-link-btn" href="${escapeHtml(wiktUrl)}" target="_blank" rel="noopener noreferrer">
          Wiktionaryで調べる ↗
        </a>
        <a class="btn-secondary word-modal-link-btn" href="${googleSearchUrl}" target="_blank" rel="noopener noreferrer">
          Webで詳しく調べる ↗
        </a>
      </div>
    </div>
  `;
}

const TRANSLATE_QUICK_TARGETS = [
  "standard",
  "北海道",
  "青森県",
  "愛知県",
  "京都府",
  "大阪府",
  "広島県",
  "高知県",
  "福岡県",
  "鹿児島県",
  "沖縄県",
];

function buildTranslateLocationOptions(selectedKey, includeAuto = false) {
  const autoOption = includeAuto
    ? `<option value="auto" ${
        selectedKey === "auto" ? "selected" : ""
      }>自動判定（入力文から判別）</option>`
    : "";
  const stdOption = `<option value="standard" ${
    selectedKey === "standard" ? "selected" : ""
  }>標準語（共通語）</option>`;
  const prefOptions = PREFECTURES.map(
    (p) =>
      `<option value="${escapeHtml(p.name)}" ${
        selectedKey === p.name ? "selected" : ""
      }>${escapeHtml(p.name)}</option>`
  ).join("");
  return autoOption + stdOption + prefOptions;
}

function buildTranslateSubAreaOptions(targetKey, selectedSubArea) {
  if (!targetKey || targetKey === "standard" || !PREF_BY_NAME[targetKey]) {
    return `<option value="all">標準語では地区指定なし</option>`;
  }
  const subAreas = getPrefectureSubAreas(targetKey);
  return [
    `<option value="all" ${selectedSubArea === "all" ? "selected" : ""}>おまかせ（県の代表表現）</option>`,
    ...subAreas.map(
      (s) =>
        `<option value="${escapeHtml(s.name)}" ${
          selectedSubArea === s.name ? "selected" : ""
        }>${escapeHtml(s.name)}</option>`
    ),
  ].join("");
}

function renderTranslate() {
  let container = document.getElementById("translate-container");
  if (!container) {
    ensureTranslateAndModalDom();
    container = document.getElementById("translate-container");
  }
  if (!container) return;

  const allWords = getAllWords();
  const voiceSupported = isVoiceInputSupported();
  const presets =
    typeof TRANSLATE_PRESETS !== "undefined" ? TRANSLATE_PRESETS : [];
  const res = state.translateResult;
  const targetReg = res ? REGION_BY_ID[res.targetRegionId] : null;
  const hasServerAi = state.aiServerConfigured;
  const hasBrowserAi = Boolean(String(state.aiBrowserKey || "").trim());
  const isAiReady = hasServerAi || hasBrowserAi;

  const aiStatusText = isAiReady ? "高精度モード" : "標準モード";

  const targetIsPref = Boolean(
    state.translateTarget &&
      state.translateTarget !== "standard" &&
      PREF_BY_NAME[state.translateTarget]
  );

  const uniqueChanges = [];
  if (res && Array.isArray(res.changes)) {
    const seenChange = new Set();
    for (const ch of res.changes) {
      const key = `${ch.from}->${ch.to}`;
      if (seenChange.has(key)) continue;
      seenChange.add(key);
      uniqueChanges.push(ch);
    }
  }

  const quickTargetsHtml = TRANSLATE_QUICK_TARGETS.map((key) => {
    const label = key === "standard" ? "標準語" : key.replace(/[都府県]$/, "");
    const activeCls = state.translateTarget === key ? "is-active" : "";
    return `<button type="button" class="quick-index-btn ${activeCls}" data-translate-target-quick="${escapeHtml(key)}">${escapeHtml(label)}</button>`;
  }).join('<span class="quick-index-sep" aria-hidden="true">·</span>');

  const presetsHtml = presets
    .map(
      (p, idx) =>
        `<button type="button" class="sample-chip" data-translate-preset="${idx}">${escapeHtml(p.label)}</button>`
    )
    .join("");

  const detectInfo = state.translateDetectedInfo;
  let detectBannerHtml = "";
  if (detectInfo) {
    const detIsStd = detectInfo.isStandard || detectInfo.detectedKey === "standard";
    const detReg = REGION_BY_ID[detectInfo.regionId];
    const detEngineLabel =
      detectInfo.engine && detectInfo.engine.startsWith("ai")
        ? "自動判定"
        : "判定";
    const hasDetectDetail =
      Boolean(detectInfo.reason) ||
      (Array.isArray(detectInfo.clues) && detectInfo.clues.length > 0);

    detectBannerHtml = `
      <div class="translate-detect-banner">
        <div class="translate-detect-top">
          <div class="dict-tags-group">
            <span class="translate-engine-badge ${detectInfo.engine && detectInfo.engine.startsWith("ai") ? "is-ai" : ""}">${detEngineLabel}</span>
            <strong>
              ${escapeHtml(detectInfo.detectedPrefecture)}${
      detectInfo.detectedSubArea ? `（${escapeHtml(detectInfo.detectedSubArea)}）` : ""
    }
            </strong>
            <span class="category-tag">確信度：${escapeHtml(detectInfo.confidence || "中")}</span>
          </div>
          ${
            !detIsStd && PREF_BY_NAME[detectInfo.detectedKey]
              ? `<button type="button" class="icon-action-btn"
                  data-open-map-region="${escapeHtml(detectInfo.regionId || detReg?.id || "")}"
                  data-open-map-pref="${escapeHtml(detectInfo.detectedKey)}"
                  data-open-map-subarea="${escapeHtml(detectInfo.detectedSubArea || "all")}">
                  地図で確認
                </button>`
              : ""
          }
        </div>
        ${
          hasDetectDetail
            ? `<details class="ui-disclosure">
                <summary class="ui-disclosure-summary">
                  <span class="disclosure-when-closed">判定の根拠</span>
                  <span class="disclosure-when-open">閉じる</span>
                </summary>
                <div class="ui-disclosure-body" style="margin-top:6px;">
                  ${
                    detectInfo.reason
                      ? `<div class="translate-detect-reason">${escapeHtml(detectInfo.reason)}</div>`
                      : ""
                  }
                  ${
                    Array.isArray(detectInfo.clues) && detectInfo.clues.length > 0
                      ? `<div class="translate-detect-clues" style="margin-top:6px;">
                          手がかり：${detectInfo.clues
                            .map((c) => `<span class="category-tag">${escapeHtml(c)}</span>`)
                            .join("")}
                        </div>`
                      : ""
                  }
                </div>
              </details>`
            : ""
        }
        ${
          detectInfo.aiNotice
            ? `<div class="translate-notice-text">${escapeHtml(detectInfo.aiNotice)}</div>`
            : ""
        }
      </div>
    `;
  }

  let outputPaneHtml = "";
  if (state.translateLoading && (!res || !res.outputText)) {
    outputPaneHtml = `
      <div class="spread-col spread-col-output">
        <div class="spread-col-head">
          <span class="spread-step-heading">
            <span class="step-badge">2</span>
            <span class="filter-label">変換結果</span>
          </span>
        </div>
        <div class="wikt-loading" style="margin-top:0;">「${escapeHtml(state.translateTarget)}」の言葉へ変換中...</div>
      </div>
    `;
  } else if (res && res.outputText !== undefined) {
    const usedAi = res.engine && res.engine.startsWith("ai");
    const isRefining = Boolean(state.translateRefining);
    const badgeCls = usedAi ? "is-ai" : isRefining ? "is-refining" : "";
    const badgeLabel = isRefining
      ? '<span class="refining-dot" aria-hidden="true"></span>変換中…'
      : usedAi
      ? "高精度"
      : "標準";

    const detectedSrc = res.detectedSource;
    const detectedReasonLine =
      res.sourceKey === "auto" && detectedSrc && detectedSrc.reason
        ? detectedSrc.reason
        : "";
    const effectiveSrcShort =
      res.sourceKey === "auto"
        ? `自動：${
            detectedSrc
              ? `${detectedSrc.detectedPrefecture}${
                  detectedSrc.detectedSubArea ? `（${detectedSrc.detectedSubArea}）` : ""
                }`
              : res.effectiveSourceLabel || "標準語"
          }`
        : res.sourceLabel;
    const targetShort = `${res.targetLabel}${
      res.targetSubArea && res.targetSubArea !== "all"
        ? `（${res.targetSubArea}）`
        : ""
    }`;

    const hasDetails =
      Boolean(detectedReasonLine) ||
      (res.effectiveSourceKey !== "standard" && Boolean(res.intermediateStandard)) ||
      Boolean(res.explanation) ||
      uniqueChanges.length > 0;

    outputPaneHtml = `
      <div class="spread-col spread-col-output">
        <div class="spread-col-head">
          <span class="spread-step-heading">
            <span class="step-badge">2</span>
            <span class="translate-direction-label">
              ${escapeHtml(effectiveSrcShort)} → ${escapeHtml(targetShort)}
            </span>
          </span>
          <span class="translate-engine-badge ${badgeCls}">${badgeLabel}</span>
        </div>

        ${
          res.aiNotice
            ? `<div class="translate-notice-box">${escapeHtml(res.aiNotice)}</div>`
            : ""
        }

        <div class="translate-output-box" style="border-left-color:${targetReg ? targetReg.activeColor : "var(--primary)"}">${escapeHtml(res.outputText || "（変換対象が見つかりませんでした）")}</div>

        <div class="spread-output-actions">
          <button type="button" id="translate-copy-btn" class="btn-secondary translate-out-btn">
            ${state.translateCopied ? "コピー済" : "コピー"}
          </button>
          ${
            res.targetKey !== "standard"
              ? `<button type="button" class="btn-secondary translate-out-btn"
                  data-open-map-region="${escapeHtml(res.targetRegionId)}"
                  data-open-map-pref="${escapeHtml(res.targetPrefecture)}"
                  data-open-map-subarea="${escapeHtml(res.targetSubArea || "all")}">
                  地図で見る
                </button>`
              : `<button type="button" class="btn-secondary translate-out-btn" data-open-map-region="">
                  地図で見る
                </button>`
          }
          <button type="button" class="btn-secondary translate-out-btn" id="translate-check-output-btn">
            この文を判定
          </button>
        </div>

        ${
          hasDetails
            ? `<details class="ui-disclosure" style="margin-top:4px;">
                <summary class="ui-disclosure-summary">
                  <span class="disclosure-when-closed">言い換え・解説（${uniqueChanges.length}件）</span>
                  <span class="disclosure-when-open">閉じる</span>
                </summary>
                <div class="ui-disclosure-body" style="margin-top:8px;">
                  ${
                    detectedReasonLine
                      ? `<div class="translate-intermediate-box">
                          <span class="translate-intermediate-label">地域判別：</span>
                          <span>${escapeHtml(detectedReasonLine)}</span>
                        </div>`
                      : ""
                  }
                  ${
                    res.effectiveSourceKey !== "standard" && res.intermediateStandard
                      ? `<div class="translate-intermediate-box">
                          <span class="translate-intermediate-label">共通語訳：</span>
                          <span>${escapeHtml(res.intermediateStandard)}</span>
                        </div>`
                      : ""
                  }
                  ${
                    res.explanation
                      ? `<div class="translate-intermediate-box">
                          <span class="translate-intermediate-label">解説：</span>
                          <span>${escapeHtml(res.explanation)}</span>
                        </div>`
                      : ""
                  }
                  ${
                    uniqueChanges.length > 0
                      ? `<div class="translate-changes-section">
                          <div class="pattern-match-list">
                            ${uniqueChanges
                              .map(
                                (ch) => `<span class="pattern-match-chip">
                                  <strong>${escapeHtml(ch.from)}</strong> → <strong>${escapeHtml(ch.to)}</strong>
                                  ${ch.label ? `<span class="translate-change-label">（${escapeHtml(ch.label)}）</span>` : ""}
                                </span>`
                              )
                              .join("")}
                          </div>
                        </div>`
                      : ""
                  }
                </div>
              </details>`
            : ""
        }
      </div>
    `;
  } else {
    outputPaneHtml = `
      <div class="spread-col spread-col-output is-empty">
        <div class="spread-col-head">
          <span class="spread-step-heading">
            <span class="step-badge">2</span>
            <span class="filter-label">変換結果</span>
          </span>
        </div>
        <div class="translate-output-empty">
          左欄に文章を入力して「変換する →」を押すと表示されます
        </div>
      </div>
    `;
  }

  let subAreaCompareHtml = "";
  if (
    res &&
    Array.isArray(res.subAreaComparisons) &&
    res.subAreaComparisons.length >= 2 &&
    res.targetPrefecture &&
    res.targetKey !== "standard"
  ) {
    const activeSub =
      res.targetSubArea && res.targetSubArea !== "all" ? res.targetSubArea : null;
    const ordered = [...res.subAreaComparisons].sort((a, b) => {
      if (a.subArea === activeSub) return -1;
      if (b.subArea === activeSub) return 1;
      return 0;
    });
    const activeShort = activeSub
      ? ordered.find((o) => o.subArea === activeSub)?.shortName || activeSub
      : "全地区";

    subAreaCompareHtml = `
      <section class="card subarea-compare-section" aria-label="県内の他地区での言い回し比較">
        <div class="subarea-compare-header">
          <div>
            <h2 class="section-title">県内ことば比べ｜${escapeHtml(res.targetPrefecture)}（${ordered.length}地区）</h2>
          </div>
          <span class="subarea-compare-status">${escapeHtml(
            activeSub ? `変換中：${activeShort}` : "おまかせ表示"
          )}</span>
        </div>
        <div class="subarea-compare-grid">
          ${ordered
            .map((cmp) => {
              const isCurrent = activeSub === cmp.subArea;
              const hasExtraInfo =
                Boolean(cmp.point) ||
                (Array.isArray(cmp.sampleWords) && cmp.sampleWords.length > 0);
              const sampleWordsHtml =
                Array.isArray(cmp.sampleWords) && cmp.sampleWords.length > 0
                  ? `<div class="subarea-compare-words">
                      ${cmp.sampleWords
                        .map(
                          (sw) => `
                        <button type="button" class="subarea-word-chip" data-open-word-modal-btn="${escapeHtml(sw.id)}">
                          <strong>${escapeHtml(sw.word)}</strong>
                          <span>（${escapeHtml(sw.meaning)}）</span>
                        </button>
                      `
                        )
                        .join("")}
                    </div>`
                  : "";

              return `
                <article class="subarea-compare-card ${isCurrent ? "is-current" : ""}">
                  <div class="subarea-compare-top">
                    <div class="subarea-compare-title-group">
                      <span class="subarea-compare-pill">${escapeHtml(cmp.shortName)}</span>
                      <span class="subarea-compare-fullname">${escapeHtml(cmp.subArea)}</span>
                    </div>
                    <div class="subarea-compare-card-actions">
                      ${
                        isCurrent
                          ? `<span class="subarea-current-badge">選択中</span>`
                          : `<button type="button" class="icon-action-btn" data-translate-switch-subarea="${escapeHtml(cmp.subArea)}">切替</button>`
                      }
                      <button type="button" class="icon-action-btn"
                        data-open-map-region="${escapeHtml(res.targetRegionId)}"
                        data-open-map-pref="${escapeHtml(res.targetPrefecture)}"
                        data-open-map-subarea="${escapeHtml(cmp.subArea)}">
                        地図
                      </button>
                    </div>
                  </div>
                  <div class="subarea-compare-text">${escapeHtml(cmp.outputText || "")}</div>
                  ${
                    hasExtraInfo
                      ? `<details class="ui-disclosure is-card-detail subarea-card-detail">
                          <summary class="ui-disclosure-summary">
                            <span class="disclosure-when-closed">特徴・代表語を見る</span>
                            <span class="disclosure-when-open">閉じる</span>
                          </summary>
                          <div class="ui-disclosure-body" style="margin-top:8px;">
                            ${
                              cmp.point
                                ? `<div class="subarea-compare-point">${escapeHtml(cmp.point)}</div>`
                                : ""
                            }
                            ${sampleWordsHtml}
                          </div>
                        </details>`
                      : ""
                  }
                </article>
              `;
            })
            .join("")}
        </div>
      </section>
    `;
  }

  container.innerHTML = `
    <div class="translate-studio-wrap">
      <div class="card translate-spread-frame">
        <form id="translate-form">
          <div class="spread-route-bar">
            <div class="spread-route-selectors">
              <div class="route-field-group">
                <label for="translate-source-select" class="route-field-label">元の言葉</label>
                <select id="translate-source-select" class="select-input spread-select" aria-label="元の地域">
                  ${buildTranslateLocationOptions(state.translateSource, true)}
                </select>
              </div>

              <button type="button" id="translate-swap-btn" class="translate-swap-btn" title="入力元と変換先を入れ替える" aria-label="入力元と変換先を入れ替える">
                ⇄
              </button>

              <div class="route-field-group">
                <label for="translate-target-select" class="route-field-label">変換先</label>
                <select id="translate-target-select" class="select-input spread-select" aria-label="変換先の地域">
                  ${buildTranslateLocationOptions(state.translateTarget, false)}
                </select>
              </div>

              <div class="route-field-group">
                <label for="translate-target-subarea" class="route-field-label">地区</label>
                <select
                  id="translate-target-subarea"
                  class="select-input spread-select-sub"
                  aria-label="変換先の県内地区（〇〇地区）"
                  ${targetIsPref ? "" : "disabled"}
                >
                  ${buildTranslateSubAreaOptions(state.translateTarget, state.translateTargetSubArea)}
                </select>
              </div>
            </div>

            <div class="spread-route-tools">
              <span class="ai-status-pill ${isAiReady ? "is-ready" : ""}">
                ${escapeHtml(aiStatusText)}
              </span>
              <button type="button" id="translate-ai-settings-toggle" class="icon-action-btn">
                ${state.aiSettingsOpen ? "閉じる" : "接続設定"}
              </button>
            </div>
          </div>

          <div id="ai-settings-drawer" class="ai-settings-drawer" ${state.aiSettingsOpen ? "" : "hidden"}>
            <div class="ai-key-input-row">
              <input
                id="ai-browser-key-input"
                type="password"
                class="text-input"
                value="${escapeHtml(state.aiBrowserKey)}"
                placeholder="無料の Gemini APIキーを入力（ブラウザ内にのみ保存）"
              />
              <button type="button" id="ai-browser-key-save-btn" class="btn-primary" style="flex:0 0 auto;min-width:88px;">
                保存
              </button>
              ${
                state.aiBrowserKey
                  ? `<button type="button" id="ai-browser-key-clear-btn" class="btn-danger-outline" style="flex:0 0 auto;min-width:68px;">
                      削除
                    </button>`
                  : ""
              }
            </div>
            <details class="ui-disclosure" style="margin-top:8px;">
              <summary class="ui-disclosure-summary">
                <span class="disclosure-when-closed">無料キー取得・Vercel設定手順</span>
                <span class="disclosure-when-open">手順を閉じる</span>
              </summary>
              <div class="ui-disclosure-body">
                <ol class="ai-guide-list">
                  <li><a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener noreferrer">Google AI Studio</a> で無料キーを作成します（クレカ不要・無料枠あり）。</li>
                  <li>手元で試す場合は上の欄に貼り付けて保存します。</li>
                  <li>Vercel 公開時は <strong>Settings → Environment Variables</strong> に <code>GEMINI_API_KEY</code> を登録して再デプロイすると全員がキー不要で使えます。</li>
                </ol>
              </div>
            </details>
          </div>

          ${detectBannerHtml}

          <div class="quick-target-index" aria-label="よく使う変換先">
            <span class="quick-index-label">よく使う変換先：</span>
            ${quickTargetsHtml}
          </div>

          <div class="translate-spread">
            <div class="spread-col spread-col-input">
              <div class="spread-col-head">
                <label for="translate-input-text" class="spread-step-heading">
                  <span class="step-badge">1</span>
                  <span class="filter-label">変換したい文章を入力（方言も自動判定）</span>
                </label>
                <div class="translate-intensity-pills" role="group" aria-label="方言の強さ">
                  <button type="button" class="status-pill ${state.translateIntensity === "natural" ? "is-active" : ""}" data-translate-intensity="natural">
                    自然
                  </button>
                  <button type="button" class="status-pill ${state.translateIntensity === "strong" ? "is-active" : ""}" data-translate-intensity="strong">
                    濃いめ
                  </button>
                </div>
              </div>

              <textarea
                id="translate-input-text"
                class="textarea-input translate-textarea techo-focus-input"
                rows="3"
                placeholder="短い文章や話し言葉を入力（または音声入力）..."
              >${escapeHtml(state.translateInput)}</textarea>

              ${
                state.voiceError
                  ? `<div class="voice-error-line">${escapeHtml(state.voiceError)}</div>`
                  : ""
              }

              <div class="spread-input-actions">
                <div class="spread-input-left-tools">
                  <button
                    type="button"
                    id="translate-voice-btn"
                    class="voice-input-btn ${state.voiceListening ? "is-listening" : ""}"
                    ${voiceSupported ? "" : "disabled"}
                    title="${voiceSupported ? "マイクで音声入力（日本語）" : "このブラウザは音声入力に対応していません"}"
                  >
                    <svg class="voice-mic-icon" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/>
                      <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
                      <line x1="12" x2="12" y1="19" y2="22"/>
                    </svg>
                    <span>${state.voiceListening ? "録音中…停止" : "音声入力"}</span>
                  </button>

                  <button
                    type="button"
                    id="translate-auto-detect-btn"
                    class="icon-action-btn"
                    ${state.translateDetecting ? "disabled" : ""}
                  >
                    ${state.translateDetecting ? "判定中…" : "地域のみ判定"}
                  </button>

                  <details class="ui-disclosure translate-presets-disclosure">
                    <summary class="ui-disclosure-summary">
                      <span class="disclosure-when-closed">例文</span>
                      <span class="disclosure-when-open">閉じる</span>
                    </summary>
                    <div class="ui-disclosure-body sample-chips-row" style="margin-top:8px;">
                      ${presetsHtml}
                    </div>
                  </details>
                </div>

                <button type="submit" class="btn-primary translate-submit-btn">
                  変換する →
                </button>
              </div>
            </div>

            ${outputPaneHtml}
          </div>
        </form>
      </div>

      ${subAreaCompareHtml}

      ${
        state.translateHistory.length > 0
          ? `<details class="ui-disclosure history-disclosure">
              <summary class="ui-disclosure-summary">
                <span class="disclosure-when-closed">変換履歴（${state.translateHistory.length}件）</span>
                <span class="disclosure-when-open">変換履歴を閉じる</span>
              </summary>
              <div class="ui-disclosure-body card history-panel">
                <div class="history-panel-head">
                  <span class="filter-label">クリックすると同じ設定で再変換します</span>
                  <button type="button" id="clear-translate-history-btn" class="history-clear-btn">履歴をクリア</button>
                </div>
                <div class="history-list">
                  ${state.translateHistory
                    .map((item, idx) => {
                      const srcLbl =
                        item.source === "auto"
                          ? "自動"
                          : item.source === "standard"
                          ? "標準語"
                          : item.source;
                      const tgtLbl = item.target === "standard" ? "標準語" : item.target;
                      const subLbl =
                        item.targetSubArea && item.targetSubArea !== "all"
                          ? `（${item.targetSubArea}）`
                          : "";
                      return `
                        <div class="history-list-row-wrap">
                          <button type="button" class="history-list-row" data-translate-history-idx="${idx}">
                            <span class="history-row-main">
                              <span class="history-row-text">${escapeHtml(item.input)} → <strong>${escapeHtml(item.output || "…")}</strong></span>
                              <span class="history-row-meta">${escapeHtml(srcLbl)} → ${escapeHtml(tgtLbl + subLbl)}・${item.intensity === "strong" ? "濃いめ" : "自然"}・${escapeHtml(formatHistoryTime(item.timestamp))}</span>
                            </span>
                          </button>
                          <button type="button" class="history-row-del" data-delete-translate-history="${idx}" aria-label="この履歴を削除">×</button>
                        </div>
                      `;
                    })
                    .join("")}
                </div>
              </div>
            </details>`
          : ""
      }
    </div>
  `;
}

/* ============================================================
   9. イベント設定と起動処理
   ============================================================ */

function setupEvents() {
  // もし古いHTMLから起動されても「方言判定」「方言変換」「解説モーダル」の枠を用意しておく
  ensureCheckerDom();
  ensureTranslateAndModalDom();

  // ヘッダーナビゲーション & テーマ切り替え
  const brandBtn = document.getElementById("brand-btn");
  if (brandBtn) {
    brandBtn.addEventListener("click", () => switchTab("home"));
  }

  const themeSwitcher = document.getElementById("theme-switcher");
  if (themeSwitcher) {
    themeSwitcher.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-theme-choice]");
      if (!btn) return;
      applyTheme(btn.dataset.themeChoice);
    });
  }

  document.querySelectorAll(".nav-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.dataset.tab === "map") {
        state.mapReturnToQuiz = false;
        state.mapZoomLevel = "national";
        state.isMapPanelOpen = false;
        state.selectedPrefecture = null;
        state.selectedSubArea = "all";
        state.hoveredPrefCode = null;
        mapHoverLockedUntilMove = false;
        mapHoverLockPos = null;
      } else if (btn.dataset.tab === "checker") {
        state.checkerSamples = generateRandomCheckerSamples();
      }
      switchTab(btn.dataset.tab);
    });
  });

  // 各ページの「← ホームへ戻る」ボタン
  document.querySelectorAll("[data-go-home]").forEach((btn) => {
    btn.addEventListener("click", () => switchTab("home"));
  });

  const mapReturnQuizBtn = document.getElementById("map-return-quiz-btn");
  if (mapReturnQuizBtn) {
    mapReturnQuizBtn.addEventListener("click", () => {
      if (
        (!state.quiz.answersLog || state.quiz.answersLog.length === 0) &&
        state.lastQuizResult &&
        Array.isArray(state.lastQuizResult.answersLog)
      ) {
        state.quiz.answersLog = state.lastQuizResult.answersLog;
        state.quiz.questions = state.lastQuizResult.answersLog.map(
          (a) => a.question
        );
      }
      if (state.quiz.answersLog.length > 0) {
        state.quiz.phase = "result";
      }
      state.mapReturnToQuiz = false;
      updateMapReturnQuizBtn();
      saveQuizState();
      switchTab("quiz");
    });
  }

  // ホーム画面のイベント
  const homeEl = document.getElementById("tab-home");
  if (homeEl) {
    homeEl.addEventListener("click", (e) => {
      const atlasBtn = e.target.closest("[data-atlas-pref]");
      if (atlasBtn) {
        openMapAtLocation(
          null,
          atlasBtn.dataset.atlasPref,
          atlasBtn.dataset.atlasSubarea || "all"
        );
        return;
      }

      const histTransBtn = e.target.closest("[data-home-history-translate]");
      if (histTransBtn) {
        const idx = Number(histTransBtn.dataset.homeHistoryTranslate);
        const item = state.translateHistory[idx];
        if (item) {
          state.translateSource = item.source;
          state.translateTarget = item.target;
          state.translateTargetSubArea = item.targetSubArea || "all";
          state.translateIntensity = item.intensity === "strong" ? "strong" : "natural";
          state.translateInput = item.input;
          state.translateDetectedInfo = null;
          saveUserPrefs();
          if (typeof translateDialectText === "function") {
            const localDraft = translateDialectText(
              item.input,
              item.source,
              item.target,
              state.translateIntensity,
              state.translateTargetSubArea
            );
            state.translateResult = {
              ...localDraft,
              outputText: item.output || localDraft.outputText,
              targetSubArea: state.translateTargetSubArea,
              engine: "local",
            };
          }
          switchTab("translate");
        }
        return;
      }

      const histCheckBtn = e.target.closest("[data-home-history-checker]");
      if (histCheckBtn) {
        const q = histCheckBtn.dataset.homeHistoryChecker;
        if (q) {
          state.checkerQuery = q;
          state.wiktLiveStatus = "idle";
          state.wiktLiveResults = [];
          state.checkerAiLoading = false;
          state.checkerAiResult = null;
          state.checkerAiError = "";
          recordCheckerHistory(q, analyzeDialectInput(q));
          switchTab("checker");
        }
        return;
      }

      const navBtn = e.target.closest("[data-nav]");
      if (navBtn) {
        if (navBtn.dataset.nav === "map") {
          state.mapReturnToQuiz = false;
          state.mapZoomLevel = "national";
          state.isMapPanelOpen = false;
          state.selectedPrefecture = null;
          state.selectedSubArea = "all";
          state.hoveredPrefCode = null;
          mapHoverLockedUntilMove = false;
          mapHoverLockPos = null;
        } else if (navBtn.dataset.nav === "checker") {
          state.checkerSamples = generateRandomCheckerSamples();
        }
        switchTab(navBtn.dataset.nav);
        return;
      }
      if (e.target.closest("#pickup-shuffle-btn")) {
        pickRandomPickupWord();
        renderHome();
        const pickupDetails = homeEl.querySelector(".home-pickup-disclosure");
        if (pickupDetails) pickupDetails.open = true;
        return;
      }
      const modalBtn = e.target.closest("[data-open-word-modal-btn]");
      if (modalBtn) {
        openWordModal(modalBtn.dataset.openWordModalBtn);
        return;
      }
      const modalCard = e.target.closest("[data-open-word-modal]");
      if (
        modalCard &&
        !e.target.closest("button, a, input, select, textarea, details, summary")
      ) {
        openWordModal(modalCard.dataset.openWordModal);
      }
    });
  }

  // 方言変換画面のイベント
  const translateContainer = document.getElementById("translate-container");
  if (translateContainer) {
    let activeTranslateController = null;
    let translateRequestSeq = 0;
    let speechRecognizer = null;

    const syncTranslateInputField = () => {
      const inputEl = document.getElementById("translate-input-text");
      if (inputEl) state.translateInput = inputEl.value;
    };

    const runTranslate = async () => {
      syncTranslateInputField();
      state.translateCopied = false;
      state.voiceError = "";
      const trimmed = String(state.translateInput || "").trim();
      const reqId = ++translateRequestSeq;

      if (activeTranslateController) {
        try {
          activeTranslateController.abort();
        } catch {
          // ignore
        }
        activeTranslateController = null;
      }

      if (!trimmed) {
        state.translateResult = null;
        state.translateLoading = false;
        state.translateRefining = false;
        renderTranslate();
        return;
      }

      const useAi =
        typeof translateDialectHybrid === "function" &&
        (state.aiServerConfigured ||
          Boolean(String(state.aiBrowserKey || "").trim()));

      // 0ms 即時プレビュー（内蔵エンジンでまず結果を表示）
      if (typeof translateDialectText === "function") {
        const localDraft = translateDialectText(
          state.translateInput,
          state.translateSource,
          state.translateTarget,
          state.translateIntensity,
          state.translateTargetSubArea
        );
        state.translateResult = {
          ...localDraft,
          targetSubArea: state.translateTargetSubArea,
          engine: useAi ? "local-draft" : "local",
        };
        if (state.translateSource === "auto" && localDraft.detectedSource) {
          state.translateDetectedInfo = localDraft.detectedSource;
        }
        recordTranslateHistory({
          input: state.translateInput,
          output: localDraft.outputText,
          source: state.translateSource,
          target: state.translateTarget,
          targetSubArea: state.translateTargetSubArea,
          intensity: state.translateIntensity,
        });
        state.translateLoading = false;
        state.translateRefining = useAi;
        renderTranslate();

        if (!useAi) return;
      } else if (useAi) {
        state.translateLoading = true;
        renderTranslate();
      }

      if (typeof translateDialectHybrid === "function") {
        const controller =
          typeof AbortController !== "undefined" ? new AbortController() : null;
        activeTranslateController = controller;
        try {
          const aiResult = await translateDialectHybrid({
            text: state.translateInput,
            sourceKey: state.translateSource,
            targetKey: state.translateTarget,
            targetSubArea: state.translateTargetSubArea,
            intensity: state.translateIntensity,
            serverConfigured: state.aiServerConfigured,
            browserApiKey: state.aiBrowserKey,
            signal: controller ? controller.signal : null,
          });
          if (reqId !== translateRequestSeq) return;
          state.translateResult = aiResult;
          if (aiResult?.outputText) {
            recordTranslateHistory({
              input: state.translateInput,
              output: aiResult.outputText,
              source: state.translateSource,
              target: state.translateTarget,
              targetSubArea: state.translateTargetSubArea,
              intensity: state.translateIntensity,
            });
          }
          if (state.translateSource === "auto" && aiResult?.detectedSource) {
            state.translateDetectedInfo = aiResult.detectedSource;
          }
        } catch (err) {
          if (err?.name === "AbortError") return;
          if (reqId !== translateRequestSeq) return;
        } finally {
          if (reqId === translateRequestSeq) {
            activeTranslateController = null;
            state.translateLoading = false;
            state.translateRefining = false;
            renderTranslate();
          }
        }
      }
    };

    const runAutoDetect = async () => {
      syncTranslateInputField();
      const trimmed = String(state.translateInput || "").trim();
      if (!trimmed) {
        state.translateDetectedInfo = {
          isStandard: true,
          detectedKey: "standard",
          detectedPrefecture: "標準語",
          detectedSubArea: "",
          regionId: "kanto",
          confidence: "—",
          reason: "先に文章を入力してから判定を押してください。",
          clues: [],
          engine: "local",
        };
        renderTranslate();
        return;
      }

      if (typeof detectDialectHybrid === "function") {
        const useAi =
          state.aiServerConfigured ||
          Boolean(String(state.aiBrowserKey || "").trim());
        if (useAi) {
          state.translateDetecting = true;
          renderTranslate();
        }
        try {
          const detected = await detectDialectHybrid({
            text: state.translateInput,
            serverConfigured: state.aiServerConfigured,
            browserApiKey: state.aiBrowserKey,
          });
          state.translateDetectedInfo = detected;
        } finally {
          state.translateDetecting = false;
          renderTranslate();
        }
      }
    };

    const toggleVoiceInput = () => {
      if (!isVoiceInputSupported()) return;

      if (state.voiceListening && speechRecognizer) {
        try {
          speechRecognizer.stop();
        } catch {
          // ignore
        }
        state.voiceListening = false;
        renderTranslate();
        return;
      }

      const SpeechRec =
        window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SpeechRec) return;

      syncTranslateInputField();
      const baseText = String(state.translateInput || "").trim();
      let capturedText = "";

      const rec = new SpeechRec();
      rec.lang = "ja-JP";
      rec.interimResults = true;
      rec.continuous = false;
      rec.maxAlternatives = 1;
      speechRecognizer = rec;

      state.voiceListening = true;
      state.voiceError = "";
      renderTranslate();

      rec.onresult = (event) => {
        let transcript = "";
        for (let i = 0; i < event.results.length; i += 1) {
          transcript += event.results[i][0]?.transcript || "";
        }
        capturedText = transcript.trim();
        const combined = baseText
          ? `${baseText}${capturedText ? ` ${capturedText}` : ""}`
          : capturedText;
        state.translateInput = combined;
        const inputEl = document.getElementById("translate-input-text");
        if (inputEl) inputEl.value = combined;
      };

      rec.onerror = (event) => {
        const code = event?.error || "";
        if (code === "not-allowed" || code === "service-not-allowed") {
          state.voiceError = "マイクの使用が許可されていません。ブラウザの設定を確認してください。";
        } else if (code === "no-speech") {
          state.voiceError = "音声が聞き取れませんでした。もう一度お試しください。";
        } else if (code && code !== "aborted") {
          state.voiceError = `音声入力エラー（${code}）`;
        }
        state.voiceListening = false;
        speechRecognizer = null;
        renderTranslate();
      };

      rec.onend = () => {
        const wasListening = state.voiceListening;
        state.voiceListening = false;
        speechRecognizer = null;
        if (wasListening && capturedText) {
          runTranslate();
        } else {
          renderTranslate();
        }
      };

      try {
        rec.start();
      } catch (err) {
        state.voiceListening = false;
        state.voiceError = err?.message || "音声入力を開始できませんでした。";
        speechRecognizer = null;
        renderTranslate();
      }
    };

    translateContainer.addEventListener("submit", (e) => {
      if (e.target.id !== "translate-form") return;
      e.preventDefault();
      runTranslate();
    });

    translateContainer.addEventListener("keydown", (e) => {
      if (
        e.target.id === "translate-input-text" &&
        e.key === "Enter" &&
        (e.ctrlKey || e.metaKey)
      ) {
        e.preventDefault();
        runTranslate();
      }
    });

    translateContainer.addEventListener("input", (e) => {
      if (e.target.id === "translate-input-text") {
        state.translateInput = e.target.value;
      }
    });

    translateContainer.addEventListener("change", (e) => {
      syncTranslateInputField();
      if (e.target.id === "translate-source-select") {
        state.translateSource = e.target.value;
        state.translateDetectedInfo = null;
        saveUserPrefs();
        if (state.translateInput.trim()) runTranslate();
        else renderTranslate();
      } else if (e.target.id === "translate-target-select") {
        state.translateTarget = e.target.value;
        state.translateTargetSubArea = "all";
        saveUserPrefs();
        if (state.translateInput.trim()) runTranslate();
        else renderTranslate();
      } else if (e.target.id === "translate-target-subarea") {
        state.translateTargetSubArea = e.target.value;
        saveUserPrefs();
        if (state.translateInput.trim()) runTranslate();
        else renderTranslate();
      }
    });

    translateContainer.addEventListener("click", (e) => {
      syncTranslateInputField();

      if (e.target.closest("#translate-voice-btn")) {
        toggleVoiceInput();
        return;
      }

      if (e.target.closest("#translate-ai-settings-toggle")) {
        state.aiSettingsOpen = !state.aiSettingsOpen;
        renderTranslate();
        return;
      }

      if (e.target.closest("#ai-browser-key-save-btn")) {
        const keyInput = document.getElementById("ai-browser-key-input");
        const val = keyInput ? keyInput.value.trim() : "";
        state.aiBrowserKey = val;
        saveStringStorage(STORAGE_KEYS.aiBrowserKey, val);
        state.aiSettingsOpen = false;
        renderTranslate();
        return;
      }

      if (e.target.closest("#ai-browser-key-clear-btn")) {
        state.aiBrowserKey = "";
        saveStringStorage(STORAGE_KEYS.aiBrowserKey, "");
        renderTranslate();
        return;
      }

      if (e.target.closest("#translate-auto-detect-btn")) {
        runAutoDetect();
        return;
      }

      if (e.target.closest("#translate-swap-btn")) {
        const resolvedSrc =
          state.translateSource === "auto"
            ? state.translateResult?.effectiveSourceKey ||
              state.translateDetectedInfo?.detectedKey ||
              "standard"
            : state.translateSource;
        state.translateSource = state.translateTarget;
        state.translateTarget = resolvedSrc;
        state.translateTargetSubArea = "all";
        state.translateDetectedInfo = null;
        saveUserPrefs();
        if (state.translateInput.trim()) runTranslate();
        else renderTranslate();
        return;
      }

      const quickTargetBtn = e.target.closest("[data-translate-target-quick]");
      if (quickTargetBtn) {
        state.translateTarget = quickTargetBtn.dataset.translateTargetQuick;
        state.translateTargetSubArea = "all";
        saveUserPrefs();
        if (state.translateInput.trim()) runTranslate();
        else renderTranslate();
        return;
      }

      const intensityBtn = e.target.closest("[data-translate-intensity]");
      if (intensityBtn) {
        state.translateIntensity = intensityBtn.dataset.translateIntensity;
        saveUserPrefs();
        if (state.translateInput.trim()) runTranslate();
        else renderTranslate();
        return;
      }

      const presetBtn = e.target.closest("[data-translate-preset]");
      if (presetBtn && typeof TRANSLATE_PRESETS !== "undefined") {
        const preset = TRANSLATE_PRESETS[Number(presetBtn.dataset.translatePreset)];
        if (preset) {
          state.translateSource = preset.source;
          state.translateTarget = preset.target;
          state.translateTargetSubArea = "all";
          state.translateInput = preset.text;
          state.translateDetectedInfo = null;
          saveUserPrefs();
          runTranslate();
        }
        return;
      }

      if (e.target.closest("#translate-copy-btn")) {
        const textToCopy = state.translateResult?.outputText || "";
        if (textToCopy && navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(textToCopy).catch(() => {});
        }
        state.translateCopied = true;
        renderTranslate();
        return;
      }

      if (e.target.closest("#translate-check-output-btn")) {
        const out = state.translateResult?.outputText || "";
        if (out) {
          state.checkerQuery = out;
          state.wiktLiveStatus = "idle";
          state.wiktLiveResults = [];
          state.checkerAiLoading = false;
          state.checkerAiResult = null;
          state.checkerAiError = "";
          switchTab("checker");
        }
        return;
      }

      const switchSubBtn = e.target.closest("[data-translate-switch-subarea]");
      if (switchSubBtn) {
        state.translateTargetSubArea = switchSubBtn.dataset.translateSwitchSubarea;
        saveUserPrefs();
        if (state.translateInput.trim()) runTranslate();
        else renderTranslate();
        return;
      }

      const histTransBtn = e.target.closest("[data-translate-history-idx]");
      if (histTransBtn) {
        const idx = Number(histTransBtn.dataset.translateHistoryIdx);
        const item = state.translateHistory[idx];
        if (item) {
          state.translateSource = item.source;
          state.translateTarget = item.target;
          state.translateTargetSubArea = item.targetSubArea || "all";
          state.translateIntensity = item.intensity === "strong" ? "strong" : "natural";
          state.translateInput = item.input;
          state.translateDetectedInfo = null;
          saveUserPrefs();
          runTranslate();
        }
        return;
      }

      const delHistTransBtn = e.target.closest("[data-delete-translate-history]");
      if (delHistTransBtn) {
        const idx = Number(delHistTransBtn.dataset.deleteTranslateHistory);
        state.translateHistory = state.translateHistory.filter((_, i) => i !== idx);
        saveHistory();
        renderTranslate();
        const details = translateContainer.querySelector(".history-disclosure");
        if (details) details.open = true;
        return;
      }

      if (e.target.closest("#clear-translate-history-btn")) {
        state.translateHistory = [];
        saveHistory();
        renderTranslate();
        return;
      }

      const openMapBtn = e.target.closest("[data-open-map-region]");
      if (openMapBtn) {
        openMapAtLocation(
          openMapBtn.dataset.openMapRegion,
          openMapBtn.dataset.openMapPref,
          openMapBtn.dataset.openMapSubarea || "all"
        );
        return;
      }

      const navBtn = e.target.closest("[data-nav]");
      if (navBtn) {
        if (navBtn.dataset.nav === "map") {
          state.mapReturnToQuiz = false;
          state.mapZoomLevel = "national";
          state.isMapPanelOpen = false;
          state.selectedPrefecture = null;
          state.selectedSubArea = "all";
        } else if (navBtn.dataset.nav === "checker") {
          state.checkerSamples = generateRandomCheckerSamples();
        }
        switchTab(navBtn.dataset.nav);
        return;
      }

      if (e.target.closest("#pickup-shuffle-btn")) {
        pickRandomPickupWord();
        renderTranslate();
        const pickupDetails = translateContainer.querySelector(".pickup-disclosure");
        if (pickupDetails) pickupDetails.open = true;
        return;
      }

      const modalBtn = e.target.closest("[data-open-word-modal-btn]");
      if (modalBtn) {
        openWordModal(modalBtn.dataset.openWordModalBtn);
        return;
      }

      const modalCard = e.target.closest("[data-open-word-modal]");
      if (
        modalCard &&
        !e.target.closest("button, a, input, select, textarea, details, summary")
      ) {
        openWordModal(modalCard.dataset.openWordModal);
      }
    });
  }

  // 全画面共通：言葉の詳しい解説ポップアップ（モーダル）のイベント
  const modalEl =
    document.getElementById("word-detail-modal") || ensureTranslateAndModalDom();
  if (modalEl) {
    modalEl.addEventListener("click", (e) => {
      if (e.target === modalEl || e.target.closest("#word-modal-close-btn")) {
        closeWordModal();
        return;
      }

      const modalWordBtn = e.target.closest("[data-open-word-modal-btn]");
      if (modalWordBtn) {
        openWordModal(modalWordBtn.dataset.openWordModalBtn);
        return;
      }

      const checkBtn = e.target.closest("[data-check-word]");
      if (checkBtn) {
        toggleWordChecked(checkBtn.dataset.checkWord);
        return;
      }

      const mapBtn = e.target.closest("[data-modal-open-map]");
      if (mapBtn) {
        const regionId = mapBtn.dataset.modalOpenMap;
        const prefName = mapBtn.dataset.openMapPref;
        const subArea = mapBtn.dataset.openMapSubarea || "all";
        if (state.activeTab === "quiz" && hasSavedQuizResult()) {
          saveQuizState();
          state.mapReturnToQuiz = true;
        }
        closeWordModal();
        openMapAtLocation(regionId, prefName, subArea);
        return;
      }

      const checkerBtn = e.target.closest("[data-modal-run-checker]");
      if (checkerBtn) {
        const q = checkerBtn.dataset.modalRunChecker;
        closeWordModal();
        state.checkerQuery = q;
        state.wiktLiveStatus = "idle";
        state.wiktLiveResults = [];
        switchTab("checker");
      }
    });
  }

  // 方言判定・類似検索画面のイベント
  const checkerContainer =
    document.getElementById("checker-container") || ensureCheckerDom();
  if (checkerContainer) {
    let checkerAiSeq = 0;
    let activeCheckerAiController = null;

    const runCheckerAiAnalysis = async () => {
      const targetQuery = state.checkerQuery;
      if (!targetQuery || typeof analyzeDialectWithAi !== "function") return;
      if (activeCheckerAiController) {
        activeCheckerAiController.abort();
        activeCheckerAiController = null;
      }
      const mySeq = ++checkerAiSeq;
      const controller =
        typeof AbortController !== "undefined" ? new AbortController() : null;
      activeCheckerAiController = controller;

      state.checkerAiLoading = true;
      state.checkerAiError = "";
      renderChecker();
      try {
        const result = await analyzeDialectWithAi({
          text: targetQuery,
          serverConfigured: state.aiServerConfigured,
          browserApiKey: state.aiBrowserKey,
          signal: controller ? controller.signal : null,
        });
        if (mySeq !== checkerAiSeq || state.checkerQuery !== targetQuery) return;
        state.checkerAiResult = result;
        if (result) {
          setCachedCheckerAi(targetQuery, result);
          recordCheckerHistory(targetQuery, result);
        }
      } catch (err) {
        if (err?.name === "AbortError" || mySeq !== checkerAiSeq) return;
        state.checkerAiError = err?.message || "詳細分析に失敗しました。";
      } finally {
        if (mySeq === checkerAiSeq) {
          state.checkerAiLoading = false;
          if (activeCheckerAiController === controller) {
            activeCheckerAiController = null;
          }
          renderChecker();
        }
      }
    };

    const runCheckerSearch = (queryText) => {
      if (activeCheckerAiController) {
        activeCheckerAiController.abort();
        activeCheckerAiController = null;
      }
      checkerAiSeq += 1;
      state.checkerQuery = String(queryText || "").trim();
      state.wiktLiveStatus = "idle";
      state.wiktLiveResults = [];
      state.wiktLiveError = "";
      state.checkerAiLoading = false;
      state.checkerAiResult = null;
      state.checkerAiError = "";

      const res = state.checkerQuery
        ? analyzeDialectInput(state.checkerQuery)
        : null;
      const cachedAi = state.checkerQuery
        ? getCachedCheckerAi(state.checkerQuery)
        : null;
      if (cachedAi) {
        state.checkerAiResult = { ...cachedAi, fromCache: true };
        recordCheckerHistory(state.checkerQuery, cachedAi);
        renderChecker();
        return;
      }

      const hasFreeAi =
        state.aiServerConfigured || Boolean(String(state.aiBrowserKey || "").trim());
      const isShortExactMatch =
        state.checkerQuery.length <= 6 &&
        res &&
        res.bestWord &&
        res.bestWord.score === 100;
      const shouldAutoAi = Boolean(state.checkerQuery) && hasFreeAi && !isShortExactMatch;

      if (state.checkerQuery) {
        recordCheckerHistory(state.checkerQuery, res);
      }
      if (shouldAutoAi) {
        state.checkerAiLoading = true;
      }
      renderChecker();

      if (state.checkerQuery) {
        const hasStrongLocalMatch =
          res &&
          ((res.bestWord && res.bestWord.score >= 94) ||
            res.meaningMatches.length > 0);
        if (!hasStrongLocalMatch && !res?.isSentence) {
          searchWiktionaryLive(state.checkerQuery);
        }
        if (shouldAutoAi) {
          runCheckerAiAnalysis();
        }
      }
    };

    checkerContainer.addEventListener("submit", (e) => {
      if (e.target.id !== "checker-form") return;
      e.preventDefault();
      const input = document.getElementById("checker-query-input");
      runCheckerSearch(input ? input.value : "");
    });

    checkerContainer.addEventListener("click", (e) => {
      if (e.target.closest("#checker-ai-btn")) {
        runCheckerAiAnalysis();
        return;
      }

      if (e.target.closest("#checker-open-ai-settings-btn")) {
        state.aiSettingsOpen = true;
        switchTab("translate");
        return;
      }

      if (e.target.closest("#refresh-samples-btn")) {
        state.checkerSamples = generateRandomCheckerSamples();
        renderChecker();
        return;
      }

      const sampleBtn = e.target.closest("[data-sample-query]");
      if (sampleBtn) {
        runCheckerSearch(sampleBtn.dataset.sampleQuery);
        return;
      }

      const histBtn = e.target.closest("[data-checker-history-query]");
      if (histBtn) {
        runCheckerSearch(histBtn.dataset.checkerHistoryQuery);
        return;
      }

      const delHistBtn = e.target.closest("[data-delete-checker-history]");
      if (delHistBtn) {
        const targetQ = delHistBtn.dataset.deleteCheckerHistory;
        state.checkerHistory = state.checkerHistory.filter((item) => item.query !== targetQ);
        saveHistory();
        renderChecker();
        return;
      }

      if (e.target.closest("#clear-checker-history-btn")) {
        state.checkerHistory = [];
        saveHistory();
        renderChecker();
        return;
      }

      if (e.target.closest("#wikt-live-search-btn")) {
        searchWiktionaryLive(state.checkerQuery);
        return;
      }

      const importBtn = e.target.closest("[data-import-wikt]");
      if (importBtn) {
        const idx = Number(importBtn.dataset.importWikt);
        const wItem = state.wiktLiveResults[idx];
        if (!wItem) return;
        const customEntry = {
          ...wItem,
          id: `custom-wikt-${Date.now()}-${idx}`,
          source: "custom",
        };
        const map = new Map();
        for (const w of state.customWords) map.set(w.id, w);
        map.set(customEntry.id, customEntry);
        state.customWords = Array.from(map.values());
        invalidateWordsCache();
        saveJsonStorage(STORAGE_KEYS.customWords, state.customWords);
        renderHeader();
        renderChecker();
        return;
      }

      const openMapBtn = e.target.closest("[data-open-map-region]");
      if (openMapBtn) {
        openMapAtLocation(
          openMapBtn.dataset.openMapRegion,
          openMapBtn.dataset.openMapPref,
          openMapBtn.dataset.openMapSubarea || "all"
        );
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

      const checkBtn = e.target.closest("[data-check-word]");
      if (checkBtn) {
        toggleWordChecked(checkBtn.dataset.checkWord);
        return;
      }

      const modalBtn = e.target.closest("[data-open-word-modal-btn]");
      if (modalBtn) {
        openWordModal(modalBtn.dataset.openWordModalBtn);
        return;
      }

      const modalCard = e.target.closest("[data-open-word-modal]");
      if (modalCard && !e.target.closest("button, a, input, select, textarea, details, summary")) {
        openWordModal(modalCard.dataset.openWordModal);
      }
    });
  }

  // マップ画面：東西境界線・大分類フィルター・ズームナビゲーション
  document
    .getElementById("boundary-toggle-btn")
    .addEventListener("click", () => {
      state.showBoundary = !state.showBoundary;
      saveUserPrefs();
      renderMap();
    });

  document
    .getElementById("macro-filter-bar")
    .addEventListener("click", (e) => {
      const btn = e.target.closest("[data-macro]");
      if (!btn) return;
      state.macroFilter = btn.dataset.macro;
      saveUserPrefs();
      renderMap();
    });

  const zoomNav = document.getElementById("map-zoom-nav");
  if (zoomNav) {
    zoomNav.addEventListener("click", (e) => {
      const backBtn = e.target.closest("[data-map-back]");
      if (backBtn) {
        if (backBtn.dataset.mapBack === "pref-all") {
          state.selectedSubArea = "all";
          state.detailScopeMode = "pref";
          state.detailVisibleLimit = 15;
          renderMap();
          renderRegionDetail();
        } else if (backBtn.dataset.mapBack === "region") {
          zoomToRegion(state.selectedRegionId, true);
        } else {
          zoomToNational();
        }
        return;
      }
      const stepRegionBtn = e.target.closest("[data-map-step-region]");
      if (stepRegionBtn) {
        stepRegion(Number(stepRegionBtn.dataset.mapStepRegion));
        return;
      }
      const stepPrefBtn = e.target.closest("[data-map-step-pref]");
      if (stepPrefBtn) {
        stepPrefecture(Number(stepPrefBtn.dataset.mapStepPref));
      }
    });
  }

  const prevArrowBtn = document.getElementById("map-arrow-prev");
  if (prevArrowBtn) {
    prevArrowBtn.addEventListener("click", () => stepPrefecture(-1));
  }
  const nextArrowBtn = document.getElementById("map-arrow-next");
  if (nextArrowBtn) {
    nextArrowBtn.addEventListener("click", () => stepPrefecture(1));
  }

  // マップ画面：SVG都道府県シルエット（地方クローズアップ → 県クローズアップ → 県内地区）
  const handleMapPrefActivate = (code) => {
    const pref = PREF_BY_CODE[code];
    if (!pref) return;
    if (
      state.mapZoomLevel === "national" ||
      pref.regionId !== state.selectedRegionId
    ) {
      zoomToRegion(pref.regionId, true);
    } else {
      zoomToPrefecture(pref.name);
    }
  };

  const handleMapSubAreaActivate = (subAreaName) => {
    if (!subAreaName) return;
    state.selectedSubArea =
      state.selectedSubArea === subAreaName ? "all" : subAreaName;
    state.detailScopeMode = "pref";
    state.detailSubTab = "words";
    state.detailVisibleLimit = 15;
    state.isMapPanelOpen = true;
    renderMap();
    renderRegionDetail();
  };

  const svgMap = document.getElementById("japan-map");
  svgMap.addEventListener("click", (e) => {
    const subPin = e.target.closest(".subarea-map-pin");
    if (subPin) {
      handleMapSubAreaActivate(subPin.dataset.mapSubarea);
      return;
    }
    const group = e.target.closest(".pref-shape-group");
    if (!group) return;
    handleMapPrefActivate(group.dataset.code);
  });

  svgMap.addEventListener("mousemove", (e) => {
    if (mapHoverLockedUntilMove) {
      if (!mapHoverLockPos) {
        mapHoverLockPos = { x: e.clientX || 0, y: e.clientY || 0 };
        return;
      }
      const dist = Math.hypot(
        (e.clientX || 0) - mapHoverLockPos.x,
        (e.clientY || 0) - mapHoverLockPos.y
      );
      if (dist < 6) return;
      mapHoverLockedUntilMove = false;
      mapHoverLockPos = null;
    }
    const subPin = e.target.closest(".subarea-map-pin");
    const nextSub = subPin ? subPin.dataset.mapSubarea : null;
    const group = subPin ? null : e.target.closest(".pref-shape-group");
    const nextCode = group ? group.dataset.code : null;
    if (nextSub !== state.hoveredSubArea || nextCode !== state.hoveredPrefCode) {
      state.hoveredSubArea = nextSub;
      state.hoveredPrefCode = nextCode;
      applyMapHoverClasses();
      updateMapStatusBar();
    }
  });

  svgMap.addEventListener("mouseover", (e) => {
    if (mapHoverLockedUntilMove) return;
    const subPin = e.target.closest(".subarea-map-pin");
    const nextSub = subPin ? subPin.dataset.mapSubarea : null;
    const group = subPin ? null : e.target.closest(".pref-shape-group");
    const nextCode = group ? group.dataset.code : null;
    if (nextSub !== state.hoveredSubArea || nextCode !== state.hoveredPrefCode) {
      state.hoveredSubArea = nextSub;
      state.hoveredPrefCode = nextCode;
      applyMapHoverClasses();
      updateMapStatusBar();
    }
  });

  svgMap.addEventListener("mouseleave", () => {
    mapHoverLockedUntilMove = false;
    mapHoverLockPos = null;
    if (state.hoveredPrefCode !== null || state.hoveredSubArea !== null) {
      state.hoveredPrefCode = null;
      state.hoveredSubArea = null;
      applyMapHoverClasses();
      updateMapStatusBar();
    }
  });

  svgMap.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    const subPin = e.target.closest(".subarea-map-pin");
    if (subPin) {
      e.preventDefault();
      handleMapSubAreaActivate(subPin.dataset.mapSubarea);
      return;
    }
    const group = e.target.closest(".pref-shape-group");
    if (!group) return;
    e.preventDefault();
    handleMapPrefActivate(group.dataset.code);
  });

  // キーボード操作（モーダル表示中はEscで閉じる、マップ画面ではEscで戻る・左右矢印で移動）
  document.addEventListener("keydown", (e) => {
    if (state.activeModalWordId && e.key === "Escape") {
      e.preventDefault();
      closeWordModal();
      return;
    }
    if (state.activeTab !== "map" || state.mapZoomLevel === "national") return;
    if (["INPUT", "SELECT", "TEXTAREA"].includes(document.activeElement?.tagName)) {
      return;
    }
    if (e.key === "Escape") {
      e.preventDefault();
      goMapStepBack();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      stepPrefecture(-1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      stepPrefecture(1);
    }
  });

  // 凡例
  document.getElementById("legend-grid").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-region-id]");
    if (!btn) return;
    zoomToRegion(btn.dataset.regionId, true);
  });

  // 詳細パネル
  document.getElementById("region-detail").addEventListener("click", (e) => {
    if (e.target.closest("#detail-close-btn")) {
      zoomToNational();
      return;
    }

    if (e.target.closest("[data-detail-more]")) {
      state.detailVisibleLimit += 20;
      renderRegionDetail();
      return;
    }

    const detailTabBtn = e.target.closest("[data-detail-tab]");
    if (detailTabBtn) {
      state.detailSubTab = detailTabBtn.dataset.detailTab;
      renderRegionDetail();
      return;
    }

    const detailScopeBtn = e.target.closest("[data-detail-scope]");
    if (detailScopeBtn) {
      state.detailScopeMode = detailScopeBtn.dataset.detailScope;
      state.detailVisibleLimit = 15;
      renderRegionDetail();
      return;
    }

    const subAreaBtn = e.target.closest("[data-subarea-name]");
    if (subAreaBtn) {
      state.selectedSubArea = subAreaBtn.dataset.subareaName;
      state.detailVisibleLimit = 15;
      renderMap();
      renderRegionDetail();
      return;
    }

    const jumpSubAreaBtn = e.target.closest("[data-jump-subarea]");
    if (jumpSubAreaBtn) {
      state.detailSubTab = "words";
      state.detailScopeMode = "pref";
      state.selectedSubArea = jumpSubAreaBtn.dataset.jumpSubarea;
      state.detailVisibleLimit = 15;
      renderMap();
      renderRegionDetail();
      return;
    }

    const prefBtn = e.target.closest("[data-pref-name]");
    if (prefBtn) {
      const name = prefBtn.dataset.prefName;
      if (
        state.selectedPrefecture === name &&
        !isSinglePrefRegion(state.selectedRegionId)
      ) {
        zoomToRegion(state.selectedRegionId, true);
      } else {
        zoomToPrefecture(name);
      }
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
      state.dictSubArea =
        state.selectedPrefecture && state.selectedSubArea !== "all"
          ? state.selectedSubArea
          : "all";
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
      return;
    }

    const modalBtn = e.target.closest("[data-open-word-modal-btn]");
    if (modalBtn) {
      openWordModal(modalBtn.dataset.openWordModalBtn);
      return;
    }

    const modalCard = e.target.closest("[data-open-word-modal]");
    if (modalCard && !e.target.closest("button, a, input, select, textarea, details, summary")) {
      openWordModal(modalCard.dataset.openWordModal);
    }
  });

  // 図鑑画面の操作
  let dictHistoryTimer = null;
  const dialectSearchInput = document.getElementById("dialect-search");
  dialectSearchInput.addEventListener("input", (e) => {
    state.dictSearch = e.target.value;
    state.dictPage = 1;
    saveUserPrefs();
    renderDictionary();
    if (dictHistoryTimer) clearTimeout(dictHistoryTimer);
    const val = state.dictSearch.trim();
    if (val) {
      dictHistoryTimer = setTimeout(() => {
        recordDictHistory(val);
        renderDictHistoryBar();
      }, 900);
    }
  });
  dialectSearchInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      if (dictHistoryTimer) {
        clearTimeout(dictHistoryTimer);
        dictHistoryTimer = null;
      }
      const val = dialectSearchInput.value.trim();
      if (val) {
        recordDictHistory(val);
        renderDictHistoryBar();
      }
    }
  });
  dialectSearchInput.addEventListener("blur", () => {
    if (dictHistoryTimer) {
      clearTimeout(dictHistoryTimer);
      dictHistoryTimer = null;
    }
    const val = dialectSearchInput.value.trim();
    if (val) {
      recordDictHistory(val);
      renderDictHistoryBar();
    }
  });

  const dictHistoryBar = document.getElementById("dict-history-bar");
  if (dictHistoryBar) {
    dictHistoryBar.addEventListener("click", (e) => {
      const histBtn = e.target.closest("[data-dict-history-query]");
      if (histBtn) {
        const q = histBtn.dataset.dictHistoryQuery;
        state.dictSearch = q;
        state.dictPage = 1;
        recordDictHistory(q);
        saveUserPrefs();
        renderDictionary();
        return;
      }
      const delBtn = e.target.closest("[data-delete-dict-history]");
      if (delBtn) {
        const q = delBtn.dataset.deleteDictHistory;
        state.dictHistory = state.dictHistory.filter((item) => item.query !== q);
        saveHistory();
        renderDictHistoryBar();
        return;
      }
      if (e.target.closest("#clear-dict-history-btn")) {
        state.dictHistory = [];
        saveHistory();
        renderDictHistoryBar();
      }
    });
  }

  document.getElementById("region-select").addEventListener("change", (e) => {
    state.dictRegion = e.target.value;
    state.dictPref = "all";
    state.dictSubArea = "all";
    state.dictPage = 1;
    saveUserPrefs();
    renderDictionary();
  });

  document.getElementById("pref-select").addEventListener("change", (e) => {
    state.dictPref = e.target.value;
    state.dictSubArea = "all";
    state.dictPage = 1;
    saveUserPrefs();
    renderDictionary();
  });

  const subAreaSelect = document.getElementById("subarea-select");
  if (subAreaSelect) {
    subAreaSelect.addEventListener("change", (e) => {
      state.dictSubArea = e.target.value;
      state.dictPage = 1;
      saveUserPrefs();
      renderDictionary();
    });
  }

  document.getElementById("category-select").addEventListener("change", (e) => {
    state.dictCategory = e.target.value;
    state.dictPage = 1;
    saveUserPrefs();
    renderDictionary();
  });

  document.getElementById("status-pills").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-status]");
    if (!btn) return;
    state.dictStatus = btn.dataset.status;
    state.dictPage = 1;
    saveUserPrefs();
    renderDictionary();
  });

  document.getElementById("dict-reset-btn").addEventListener("click", () => {
    state.dictSearch = "";
    state.dictRegion = "all";
    state.dictPref = "all";
    state.dictSubArea = "all";
    state.dictCategory = "all";
    state.dictStatus = "all";
    state.dictPage = 1;
    saveUserPrefs();
    renderDictionary();
  });

  document.getElementById("dictionary-grid").addEventListener("click", (e) => {
    const checkBtn = e.target.closest("[data-check-word]");
    if (checkBtn) {
      toggleWordChecked(checkBtn.dataset.checkWord);
      return;
    }
    const modalBtn = e.target.closest("[data-open-word-modal-btn]");
    if (modalBtn) {
      openWordModal(modalBtn.dataset.openWordModalBtn);
      return;
    }
    const modalCard = e.target.closest("[data-open-word-modal]");
    if (modalCard && !e.target.closest("button, a, input, select, textarea, details, summary")) {
      openWordModal(modalCard.dataset.openWordModal);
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
      saveQuizState();
      renderQuiz();
      return;
    }

    const countBtn = e.target.closest("[data-quiz-count]");
    if (countBtn) {
      state.quiz.questionCount = Number(countBtn.dataset.quizCount);
      saveQuizState();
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
      state.quizExpandAllDetails = false;
      state.mapReturnToQuiz = false;
      saveQuizState();
      renderQuiz();
      return;
    }

    if (e.target.closest("#quiz-view-last-result-btn")) {
      if (state.lastQuizResult && Array.isArray(state.lastQuizResult.answersLog)) {
        state.quiz.mode = state.lastQuizResult.mode || state.quiz.mode;
        state.quiz.scope = state.lastQuizResult.scope || state.quiz.scope;
        state.quiz.answersLog = state.lastQuizResult.answersLog;
        state.quiz.questions = state.lastQuizResult.answersLog.map(
          (a) => a.question
        );
        state.quiz.phase = "result";
        state.mapReturnToQuiz = false;
        saveQuizState();
        renderQuiz();
      }
      return;
    }

    if (e.target.closest("#quiz-hint-btn")) {
      state.quiz.showHint = true;
      saveQuizState();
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
      saveQuizState();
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
        snapshotCompletedQuizResult();
      }
      saveQuizState();
      renderQuiz();
      return;
    }

    if (e.target.closest("#quiz-toggle-all-details-btn")) {
      state.quizExpandAllDetails = !state.quizExpandAllDetails;
      renderQuiz();
      return;
    }

    if (e.target.closest("#quiz-to-setup-btn")) {
      state.quiz.phase = "setup";
      state.mapReturnToQuiz = false;
      saveQuizState();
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
      state.quizExpandAllDetails = false;
      state.mapReturnToQuiz = false;
      saveQuizState();
      renderQuiz();
      return;
    }

    if (e.target.closest("#quiz-back-map-btn")) {
      snapshotCompletedQuizResult();
      saveQuizState();
      state.mapReturnToQuiz = true;
      switchTab("map");
      return;
    }

    const openMapBtn = e.target.closest("[data-open-map-region]");
    if (openMapBtn) {
      snapshotCompletedQuizResult();
      saveQuizState();
      state.mapReturnToQuiz = true;
      openMapAtLocation(
        openMapBtn.dataset.openMapRegion,
        openMapBtn.dataset.openMapPref,
        openMapBtn.dataset.openMapSubarea || "all"
      );
      return;
    }

    const modalBtn = e.target.closest("[data-open-word-modal-btn]");
    if (modalBtn) {
      openWordModal(modalBtn.dataset.openWordModalBtn);
      return;
    }

    const modalCard = e.target.closest("[data-open-word-modal]");
    if (
      modalCard &&
      !e.target.closest("button, a, input, select, textarea, details, summary")
    ) {
      openWordModal(modalCard.dataset.openWordModal);
    }
  });

  quizContainer.addEventListener("change", (e) => {
    if (e.target.id === "quiz-scope-select") {
      state.quiz.scope = e.target.value;
      saveQuizState();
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
        saveQuizState();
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
        snapshotCompletedQuizResult();
      }
      saveQuizState();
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
      invalidateWordsCache();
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
      invalidateWordsCache();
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

    const subAreaEl = document.getElementById("add-subarea");
    const raw = {
      id: `custom-${Date.now()}`,
      word: document.getElementById("add-word").value,
      reading: document.getElementById("add-reading").value,
      meaning: document.getElementById("add-meaning").value,
      prefecture: document.getElementById("add-pref").value,
      subArea: subAreaEl ? subAreaEl.value : "県内全域・その他",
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
    invalidateWordsCache();
    saveJsonStorage(STORAGE_KEYS.customWords, state.customWords);
    state.manageMessage = {
      type: "success",
      text: `「${normalized.word}（${normalized.prefecture}）」を追加しました！マップ・図鑑・クイズに反映されています。`,
    };
    renderHeader();
    renderManage();
  });

  manageContainer.addEventListener("change", (e) => {
    if (e.target.id === "add-pref") {
      const subAreaSel = document.getElementById("add-subarea");
      if (subAreaSel) {
        subAreaSel.innerHTML = buildManageSubAreaOptions(e.target.value);
      }
      return;
    }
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
          invalidateWordsCache();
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
  applyTheme(state.theme, false);
  pickRandomPickupWord();
  loadUserPrefs();
  loadHistory();
  loadSavedQuizState();
  setupEvents();

  const initialHash = window.location.hash.replace("#", "");
  switchTab(VALID_TABS.includes(initialHash) ? initialHash : "home", false);

  if (state.autoSync && state.syncUrl) {
    syncFromExternalUrl(true);
  }

  if (typeof checkServerAiStatus === "function") {
    checkServerAiStatus().then((configured) => {
      if (configured) {
        state.aiServerConfigured = true;
        if (state.activeTab === "translate") renderTranslate();
        if (state.activeTab === "checker") renderChecker();
      }
    });
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initApp);
} else {
  initApp();
}

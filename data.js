/**
 * にほん方言マップ：方言マスターデータ専用ファイル（data.js）
 * ------------------------------------------------------------
 * このファイルは index.html から直接読み込まれます（ビルド不要）。
 * 収録内容：
 *  - MACRO_GROUPS          : 4大分類（東日本・西日本・九州・琉球）
 *  - DIALECT_REGIONS       : 10方言区画（日本の伝統色パレット）
 *  - WORD_CATEGORIES       : 5つのカテゴリ（あいさつ / 感情・様子 / 動作 / 日常・モノ / 語尾・表現）
 *  - PREFECTURES           : 47都道府県の基本情報
 *  - PREFECTURE_SUBAREAS   : 47都道府県ごとの県内「〇〇地区」細分類（全178地区）
 *  - DEFAULT_DIALECT_WORDS : 47都道府県すべてを網羅した373語の方言データ（subArea付き）
 *  - DIALECT_PATTERNS      : 方言判定・類似検索用の語尾・表現パターン
 */

const MACRO_GROUPS = [
  {
    id: "east",
    name: "東日本方言",
    description:
      "「〜だ」「〜べ」「〜ない」などの語尾や東京式アクセントが多く見られるグループです。糸魚川〜浜名湖ラインより東側の地域が含まれます。",
    badgeColor: "#1F4060",
  },
  {
    id: "west",
    name: "西日本方言",
    description:
      "「〜や」「〜へん」「〜じゃ／〜けん」などの表現や京阪式・垂井式アクセントなどが広がるグループです。古語の面影を残す語彙も豊富です。",
    badgeColor: "#A63E38",
  },
  {
    id: "kyushu",
    name: "九州方言",
    description:
      "「〜ばい」「〜たい」「〜と」などの多彩な文末表現や、二段活用の残存など独自の文法・語彙が発達したグループです。",
    badgeColor: "#9C6B1C",
  },
  {
    id: "ryukyu",
    name: "琉球方言",
    description:
      "日本語と共通の祖語から早くに分岐した琉球諸語の流れをくみ、独自の音韻・語彙体系を持つグループです。",
    badgeColor: "#1D6F72",
  },
];

const DIALECT_REGIONS = [
  {
    id: "hokkaido",
    name: "北海道方言",
    shortName: "北海道",
    macroGroup: "east",
    color: "#C9D9E6",
    activeColor: "#2C5B82",
    accentType: "東京式（共通語に近いアクセント）",
    endingExamples: ["〜っしょ", "〜だべ", "〜さる"],
    summary:
      "明治以降の開拓期に東北・北陸など全国各地からの移住者が持ち寄った言葉が混ざり合い、共通語に近い語調と独自の北海道弁が共存しています。",
    trivia:
      "「押ささる」「書かさる」のように、自分の意志とは無関係に「つい〜してしまう」を表す自発の助動詞「〜さる」が非常に発達しています。",
  },
  {
    id: "tohoku",
    name: "東北方言",
    shortName: "東北",
    macroGroup: "east",
    color: "#C8DCCB",
    activeColor: "#326B4E",
    accentType: "北奥羽式・南奥羽式・無アクセント地域など多様",
    endingExamples: ["〜だべ", "〜っちゃ", "〜け"],
    summary:
      "寒い土地柄で口を大きく開けずに話す発音の特徴や、語尾の「〜だべ」「〜っちゃ」、短い言葉に豊かな感情を込める表現が特徴です。",
    trivia:
      "津軽弁や南部弁など山脈や旧藩の境界によって地域差が大きく、同じ東北地方でも県をまたぐとまったく違う語彙が使われることがあります。",
  },
  {
    id: "kanto",
    name: "関東方言",
    shortName: "関東",
    macroGroup: "east",
    color: "#E6DFB8",
    activeColor: "#8C7228",
    accentType: "東京式（北関東には無アクセント地域あり）",
    endingExamples: ["〜だっぺ", "〜べ", "〜じゃん"],
    summary:
      "現代の標準語の基盤となった首都圏の言葉に加え、北関東を中心に「〜だっぺ」や独特の地域語・イントネーションが息づいています。",
    trivia:
      "茨城・栃木は東北南部と共通する無アクセント地帯に属し、単語の上がり下がりよりも文末の抑揚でニュアンスを伝えます。",
  },
  {
    id: "hokuriku",
    name: "北陸方言",
    shortName: "北陸",
    macroGroup: "west",
    color: "#D4CDE2",
    activeColor: "#5E4C85",
    accentType: "京阪式アクセントの系統（間投イントネーション特徴あり）",
    endingExamples: ["〜ちゃ", "〜け", "〜まいけ"],
    summary:
      "日本海側の海運を通じて京都・関西の文化と深く結びつきながら発展し、文末を上げて柔らかく響かせる「ゆすり音調」など独特の語り口を持ちます。",
    trivia:
      "「きのどくな（ありがとう）」のように、相手の労苦をいたわる表現がそのまま感謝の挨拶として定着しています。",
  },
  {
    id: "tokai_tosan",
    name: "東海東山方言",
    shortName: "東海・東山",
    macroGroup: "east",
    color: "#E9D2B8",
    activeColor: "#A85C27",
    accentType: "東京式アクセント中心（一部に内輪東京式）",
    endingExamples: ["〜だに", "〜だら", "〜ずら"],
    summary:
      "東日本方言と西日本方言の境界に接する地域で、東の文法をベースにしつつ西日本由来の語彙も混ざる、バリエーション豊かなエリアです。",
    trivia:
      "越後・信州・甲州・尾張・三河・遠州など地形が険しいため、盆地や川を境に語尾が大きく変わります。",
  },
  {
    id: "kansai",
    name: "近畿（関西）方言",
    shortName: "近畿",
    macroGroup: "west",
    color: "#E8C8C5",
    activeColor: "#A63E38",
    accentType: "京阪式アクセント",
    endingExamples: ["〜やねん", "〜へん", "〜やん"],
    summary:
      "かつての都・京都や商都・大阪を中心に育まれた西日本方言の中核です。母音をはっきり発音し、テンポの良い掛け合いと丁寧・親しみの表現が豊かです。",
    trivia:
      "同じ近畿でも、京都の柔らかい敬語表現、大阪の軽快なツッコミ表現、播州や和歌山の語尾など府県ごとに細かな違いが楽しめます。",
  },
  {
    id: "chugoku",
    name: "中国方言",
    shortName: "中国",
    macroGroup: "west",
    color: "#E4CED7",
    activeColor: "#8C4260",
    accentType: "東京式アクセント（出雲地方など独自色あり）",
    endingExamples: ["〜じゃけぇ", "〜けん", "〜ちょる"],
    summary:
      "アクセントは東京式に近い一方で、断定の「〜じゃ」、理由の「〜けぇ／〜けん」、進行の「〜ちょる」など西日本的な文法を持つのが大きな特徴です。",
    trivia:
      "瀬戸内側の山陽方言と、日本海側の山陰方言（特に出雲弁）とで発音や語彙の系統が分かれており、地理と歴史が言葉に表れています。",
  },
  {
    id: "shikoku",
    name: "四国方言",
    shortName: "四国",
    macroGroup: "west",
    color: "#C4DDD6",
    activeColor: "#2A6E60",
    accentType: "京阪式・讃岐式・幡多式など地域差が豊か",
    endingExamples: ["〜けん", "〜やき", "〜しよる"],
    summary:
      "四国山地に隔てられた4県それぞれで個性的な方言が発達し、進行形「〜よる」と結果状態「〜とる」を明確に使い分ける表現力が魅力です。",
    trivia:
      "高知県の土佐弁では「雨が降りよる（今降っている）」と「雨が降っとる（降った後・ずっと降っている）」を繊細に区別します。",
  },
  {
    id: "kyushu",
    name: "九州方言",
    shortName: "九州",
    macroGroup: "kyushu",
    color: "#E8D6A8",
    activeColor: "#9C6B1C",
    accentType: "二型アクセント（西南部）や一型・無アクセントなど多様",
    endingExamples: ["〜ばい", "〜たい", "〜と"],
    summary:
      "「〜ばい」「〜たい」「〜ごつ」など力強さと親しみやすさを兼ね備えた表現が多く、奈良・平安時代の古語に通じる言葉も色濃く残っています。",
    trivia:
      "博多弁（肥筑方言）、大分弁（豊日方言）、薩摩弁（薩隅方言）の大きく3つの系統に分かれ、特に鹿児島方言は語末の母音が脱落する独特のリズムを持ちます。",
  },
  {
    id: "ryukyu",
    name: "琉球方言",
    shortName: "琉球・沖縄",
    macroGroup: "ryukyu",
    color: "#5FB4C0",
    activeColor: "#146B7A",
    accentType: "琉球諸語固有のアクセント体系",
    endingExamples: ["〜さー", "〜やさ", "〜びーん"],
    summary:
      "沖縄本島や奄美・宮古・八重山など島々ごとに固有の言語文化が守られてきました。自然や人を尊ぶ美しい言葉が数多く受け継がれています。",
    trivia:
      "標準語の母音「あ・い・う・え・お」のうち、「え」が「い」に、「お」が「う」に変化する対応関係（例：心→くくる、雨→あみ）が見られます。",
  },
];

const WORD_CATEGORIES = [
  { id: "greeting", name: "あいさつ" },
  { id: "feeling", name: "感情・様子" },
  { id: "action", name: "動作" },
  { id: "daily", name: "日常・モノ" },
  { id: "expression", name: "語尾・表現" },
];

const PREFECTURES = [
  { code: "01", name: "北海道", shortName: "北海道", regionId: "hokkaido", col: 11, row: 0, colSpan: 3, rowSpan: 2 },
  { code: "02", name: "青森県", shortName: "青森", regionId: "tohoku", col: 11, row: 2, colSpan: 2, rowSpan: 1 },
  { code: "05", name: "秋田県", shortName: "秋田", regionId: "tohoku", col: 11, row: 3, colSpan: 1, rowSpan: 1 },
  { code: "03", name: "岩手県", shortName: "岩手", regionId: "tohoku", col: 12, row: 3, colSpan: 1, rowSpan: 1 },
  { code: "15", name: "新潟県", shortName: "新潟", regionId: "tokai_tosan", col: 10, row: 4, colSpan: 1, rowSpan: 2 },
  { code: "06", name: "山形県", shortName: "山形", regionId: "tohoku", col: 11, row: 4, colSpan: 1, rowSpan: 1 },
  { code: "04", name: "宮城県", shortName: "宮城", regionId: "tohoku", col: 12, row: 4, colSpan: 1, rowSpan: 1 },
  { code: "17", name: "石川県", shortName: "石川", regionId: "hokuriku", col: 8, row: 5, colSpan: 1, rowSpan: 1 },
  { code: "16", name: "富山県", shortName: "富山", regionId: "hokuriku", col: 9, row: 5, colSpan: 1, rowSpan: 1 },
  { code: "07", name: "福島県", shortName: "福島", regionId: "tohoku", col: 11, row: 5, colSpan: 2, rowSpan: 1 },
  { code: "18", name: "福井県", shortName: "福井", regionId: "hokuriku", col: 7, row: 6, colSpan: 1, rowSpan: 1 },
  { code: "21", name: "岐阜県", shortName: "岐阜", regionId: "tokai_tosan", col: 8, row: 6, colSpan: 1, rowSpan: 1 },
  { code: "20", name: "長野県", shortName: "長野", regionId: "tokai_tosan", col: 9, row: 6, colSpan: 1, rowSpan: 2 },
  { code: "10", name: "群馬県", shortName: "群馬", regionId: "kanto", col: 10, row: 6, colSpan: 1, rowSpan: 1 },
  { code: "09", name: "栃木県", shortName: "栃木", regionId: "kanto", col: 11, row: 6, colSpan: 1, rowSpan: 1 },
  { code: "08", name: "茨城県", shortName: "茨城", regionId: "kanto", col: 12, row: 6, colSpan: 1, rowSpan: 1 },
  { code: "32", name: "島根県", shortName: "島根", regionId: "chugoku", col: 4, row: 7, colSpan: 1, rowSpan: 1 },
  { code: "31", name: "鳥取県", shortName: "鳥取", regionId: "chugoku", col: 5, row: 7, colSpan: 1, rowSpan: 1 },
  { code: "28", name: "兵庫県", shortName: "兵庫", regionId: "kansai", col: 6, row: 7, colSpan: 1, rowSpan: 1 },
  { code: "26", name: "京都府", shortName: "京都", regionId: "kansai", col: 7, row: 7, colSpan: 1, rowSpan: 1 },
  { code: "25", name: "滋賀県", shortName: "滋賀", regionId: "kansai", col: 8, row: 7, colSpan: 1, rowSpan: 1 },
  { code: "11", name: "埼玉県", shortName: "埼玉", regionId: "kanto", col: 10, row: 7, colSpan: 1, rowSpan: 1 },
  { code: "13", name: "東京都", shortName: "東京", regionId: "kanto", col: 11, row: 7, colSpan: 1, rowSpan: 1 },
  { code: "12", name: "千葉県", shortName: "千葉", regionId: "kanto", col: 12, row: 7, colSpan: 1, rowSpan: 2 },
  { code: "35", name: "山口県", shortName: "山口", regionId: "chugoku", col: 3, row: 8, colSpan: 1, rowSpan: 1 },
  { code: "34", name: "広島県", shortName: "広島", regionId: "chugoku", col: 4, row: 8, colSpan: 1, rowSpan: 1 },
  { code: "33", name: "岡山県", shortName: "岡山", regionId: "chugoku", col: 5, row: 8, colSpan: 1, rowSpan: 1 },
  { code: "27", name: "大阪府", shortName: "大阪", regionId: "kansai", col: 6, row: 8, colSpan: 1, rowSpan: 1 },
  { code: "29", name: "奈良県", shortName: "奈良", regionId: "kansai", col: 7, row: 8, colSpan: 1, rowSpan: 1 },
  { code: "24", name: "三重県", shortName: "三重", regionId: "kansai", col: 8, row: 8, colSpan: 1, rowSpan: 1 },
  { code: "23", name: "愛知県", shortName: "愛知", regionId: "tokai_tosan", col: 9, row: 8, colSpan: 1, rowSpan: 1 },
  { code: "19", name: "山梨県", shortName: "山梨", regionId: "tokai_tosan", col: 10, row: 8, colSpan: 1, rowSpan: 1 },
  { code: "14", name: "神奈川県", shortName: "神奈川", regionId: "kanto", col: 11, row: 8, colSpan: 1, rowSpan: 1 },
  { code: "42", name: "長崎県", shortName: "長崎", regionId: "kyushu", col: 0, row: 9, colSpan: 1, rowSpan: 1 },
  { code: "41", name: "佐賀県", shortName: "佐賀", regionId: "kyushu", col: 1, row: 9, colSpan: 1, rowSpan: 1 },
  { code: "40", name: "福岡県", shortName: "福岡", regionId: "kyushu", col: 2, row: 9, colSpan: 1, rowSpan: 1 },
  { code: "38", name: "愛媛県", shortName: "愛媛", regionId: "shikoku", col: 4, row: 9, colSpan: 1, rowSpan: 1 },
  { code: "37", name: "香川県", shortName: "香川", regionId: "shikoku", col: 5, row: 9, colSpan: 1, rowSpan: 1 },
  { code: "30", name: "和歌山県", shortName: "和歌山", regionId: "kansai", col: 7, row: 9, colSpan: 1, rowSpan: 1 },
  { code: "22", name: "静岡県", shortName: "静岡", regionId: "tokai_tosan", col: 9, row: 9, colSpan: 2, rowSpan: 1 },
  { code: "43", name: "熊本県", shortName: "熊本", regionId: "kyushu", col: 1, row: 10, colSpan: 1, rowSpan: 1 },
  { code: "44", name: "大分県", shortName: "大分", regionId: "kyushu", col: 2, row: 10, colSpan: 1, rowSpan: 1 },
  { code: "39", name: "高知県", shortName: "高知", regionId: "shikoku", col: 4, row: 10, colSpan: 1, rowSpan: 1 },
  { code: "36", name: "徳島県", shortName: "徳島", regionId: "shikoku", col: 5, row: 10, colSpan: 1, rowSpan: 1 },
  { code: "46", name: "鹿児島県", shortName: "鹿児島", regionId: "kyushu", col: 1, row: 11, colSpan: 1, rowSpan: 1 },
  { code: "45", name: "宮崎県", shortName: "宮崎", regionId: "kyushu", col: 2, row: 11, colSpan: 1, rowSpan: 1 },
  { code: "47", name: "沖縄県", shortName: "沖縄", regionId: "ryukyu", col: 0, row: 12, colSpan: 1, rowSpan: 1 },
];

/**
 * 47都道府県ごとの県内「〇〇地区」細分類（PREFECTURE_SUBAREAS）
 * 同じ県内でも旧藩・山地・半島・島嶼などにより言葉が大きく異なります。
 */
const PREFECTURE_SUBAREAS = {
  "10": [
    {
      "id": "chumo",
      "name": "中毛（前橋・伊勢崎）地区",
      "shortName": "中毛",
      "rx": 0.54,
      "ry": 0.56,
      "note": "「からっ風」「おっぴろげる」など前橋・伊勢崎周辺の上州弁の核となる地域です。"
    },
    {
      "id": "seimo",
      "name": "西毛（高崎・富岡）地区",
      "shortName": "西毛",
      "rx": 0.3,
      "ry": 0.68,
      "note": "高崎・富岡周辺で「ちっとんべぇ」や中山道・信州境ならではの表現が見られます。"
    },
    {
      "id": "tomo",
      "name": "東毛（桐生・太田）地区",
      "shortName": "東毛",
      "rx": 0.78,
      "ry": 0.72,
      "note": "栃木県足利市と両毛文化圏を共有し、語尾やアクセントに北関東東部の特色が見られます。"
    },
    {
      "id": "agatsuma_tone",
      "name": "吾妻・利根沼田地区",
      "shortName": "吾妻・利根",
      "rx": 0.46,
      "ry": 0.26,
      "note": "越後・信州境の山間部。養蚕や山暮らしに根ざした古風な語彙が多く残ります。"
    }
  ],
  "11": [
    {
      "id": "saitama_chuo",
      "name": "県央・南（さいたま・川越）地区",
      "shortName": "県央・南",
      "rx": 0.54,
      "ry": 0.64,
      "note": "東京圏と近い語調のなかに「なんちゅう」「ぶっ飛ぶ」など関東らしい強調表現が残ります。"
    },
    {
      "id": "chichibu",
      "name": "秩父地区",
      "shortName": "秩父",
      "rx": 0.2,
      "ry": 0.52,
      "note": "盆地地形により「〜だんべぇ」「おっぺす」など古来の秩父弁が色濃く保存されています。"
    },
    {
      "id": "saitama_kenpoku",
      "name": "県北（熊谷・本庄）地区",
      "shortName": "県北",
      "rx": 0.46,
      "ry": 0.24,
      "note": "利根川を挟んで群馬（上州弁）と接し、「〜だい」「〜んべぇ」などの表現を共有します。"
    },
    {
      "id": "saitama_kento",
      "name": "県東（春日部・行田）地区",
      "shortName": "県東",
      "rx": 0.78,
      "ry": 0.48,
      "note": "古利根・中川流域で茨城・千葉西部に通じる親しみやすい語尾や生活語が残ります。"
    }
  ],
  "12": [
    {
      "id": "chiba_hokusei",
      "name": "北西部・東葛飾地区",
      "shortName": "北西・東葛",
      "rx": 0.3,
      "ry": 0.24,
      "note": "江戸川を挟み東京下町と近い表現を使いつつ「あおなじみ」などの関東地域語が定着しています。"
    },
    {
      "id": "chiba_kenou",
      "name": "県央・千葉（上総北部）地区",
      "shortName": "県央・千葉",
      "rx": 0.42,
      "ry": 0.48,
      "note": "千葉市・市原周辺で「〜だっぺ」と江戸・東京湾岸の言葉が交錯する地域です。"
    },
    {
      "id": "kujukuri_hokuto",
      "name": "九十九里・北東部地区",
      "shortName": "九十九里・北東",
      "rx": 0.74,
      "ry": 0.32,
      "note": "「じゃっかん」など利根川下流域や九十九里浜の伝統語彙・漁村の言葉が残ります。"
    },
    {
      "id": "boso_nanbu",
      "name": "房総南部地区",
      "shortName": "房総南部",
      "rx": 0.46,
      "ry": 0.78,
      "note": "南房総・安房地域。「あじょ」「〜だっぺ」や海女・漁師文化にまつわる語彙が豊かです。"
    }
  ],
  "13": [
    {
      "id": "shitamachi_edo",
      "name": "下町・江戸（23区東部）地区",
      "shortName": "下町",
      "rx": 0.76,
      "ry": 0.44,
      "note": "「べらぼう」「てやんでぇ」など江戸時代以来の粋な下町言葉・落語の語り口が受け継がれます。"
    },
    {
      "id": "yamanote",
      "name": "山の手（23区西部）地区",
      "shortName": "山の手",
      "rx": 0.56,
      "ry": 0.5,
      "note": "明治以降に標準語の母体となった山の手言葉（「〜ざます」「〜あそばせ」等）の文化圏です。"
    },
    {
      "id": "tama",
      "name": "多摩（八王子・奥多摩）地区",
      "shortName": "多摩",
      "rx": 0.24,
      "ry": 0.46,
      "note": "八王子・青梅・奥多摩周辺では「おっかない」「〜だんべ」など関東山麓の多摩弁が息づきます。"
    },
    {
      "id": "tokyo_islands",
      "name": "島嶼（伊豆・小笠原）地区",
      "shortName": "島嶼",
      "rx": 0.8,
      "ry": 0.82,
      "note": "八丈方言は上代東国方言の文法（「おじゃりやれ」「〜け」等）を今に伝える貴重な言語文化です。"
    }
  ],
  "14": [
    {
      "id": "yokohama_kawasaki",
      "name": "横浜・川崎地区",
      "shortName": "横浜・川崎",
      "rx": 0.74,
      "ry": 0.32,
      "note": "開港地・横浜から広まった「〜じゃん」をはじめ、港町・都市圏ならではの軽快な言い回しが特徴です。"
    },
    {
      "id": "miura",
      "name": "三浦半島（横須賀・鎌倉）地区",
      "shortName": "三浦",
      "rx": 0.74,
      "ry": 0.72,
      "note": "漁業・軍港の歴史を持ち、浜ことばや房総・伊豆半島とも海でつながる独特の語彙が残ります。"
    },
    {
      "id": "sagami_kenou",
      "name": "県央・湘南（相模原・藤沢）地区",
      "shortName": "県央・湘南",
      "rx": 0.46,
      "ry": 0.48,
      "note": "相模川中下流域で「〜だべ」「うっちゃる」など伝統的な相模方言と現代語が混ざります。"
    },
    {
      "id": "kanagawa_kensei",
      "name": "県西（小田原・足柄）地区",
      "shortName": "県西",
      "rx": 0.2,
      "ry": 0.62,
      "note": "箱根・足柄周辺で伊豆・富士東部と連続し、「〜だんべ」「〜け」など素朴な西相模弁が残ります。"
    }
  ],
  "15": [
    {
      "id": "kaetsu",
      "name": "下越・新潟地区",
      "shortName": "下越",
      "rx": 0.76,
      "ry": 0.28,
      "note": "「なじらね」「ざいごもん」など北奥羽〜越後の言葉が交わる新潟市周辺の柔らかな方言です。"
    },
    {
      "id": "chuetsu",
      "name": "中越・長岡地区",
      "shortName": "中越",
      "rx": 0.56,
      "ry": 0.58,
      "note": "豪雪地帯ならではの「しょーし」「〜らて」などの言い回しが親しまれます。"
    },
    {
      "id": "joetsu",
      "name": "上越・糸魚川地区",
      "shortName": "上越",
      "rx": 0.28,
      "ry": 0.8,
      "note": "東西方言の境界線上に位置し、北陸と信州の影響がせめぎ合う言語学上重要な地域です。"
    },
    {
      "id": "sado",
      "name": "佐渡地区",
      "shortName": "佐渡",
      "rx": 0.24,
      "ry": 0.24,
      "note": "北前船や京文化の影響により、島内には西日本（京阪）系の語彙・アクセントが色濃く残ります。"
    }
  ],
  "16": [
    {
      "id": "goto_toyama",
      "name": "呉東（富山・新川）地区",
      "shortName": "呉東",
      "rx": 0.68,
      "ry": 0.48,
      "note": "「きときと」「きのどくな」など富山平野東部で使われる歯切れの良い富山弁です。"
    },
    {
      "id": "gosei_takaoka",
      "name": "呉西（高岡・射水）地区",
      "shortName": "呉西",
      "rx": 0.34,
      "ry": 0.36,
      "note": "加賀圏に近く、「だいてやる」「〜ちゃ」など北陸らしいゆすり音調が響きます。"
    },
    {
      "id": "tonami_gokayama",
      "name": "砺波・五箇山地区",
      "shortName": "砺波・五箇山",
      "rx": 0.3,
      "ry": 0.74,
      "note": "散居村の砺波平野から合掌造りの五箇山にかけて、岐阜飛騨とも接する古風な語彙が残ります。"
    }
  ],
  "17": [
    {
      "id": "kaga_kanazawa",
      "name": "加賀・金沢地区",
      "shortName": "金沢",
      "rx": 0.46,
      "ry": 0.62,
      "note": "加賀百万石の城下町文化から生まれた「かたいけの」「あんやと」など上品で柔らかな金沢弁です。"
    },
    {
      "id": "minamikaga",
      "name": "南加賀（小松・加賀）地区",
      "shortName": "南加賀",
      "rx": 0.3,
      "ry": 0.84,
      "note": "福井県嶺北と接し、「〜やぞね」「ちょっこし」など越前との連続性も感じられる言葉です。"
    },
    {
      "id": "kuchinoto",
      "name": "口能登（七尾・羽咋）地区",
      "shortName": "口能登",
      "rx": 0.56,
      "ry": 0.38,
      "note": "加賀と奥能登を結ぶ玄関口で、「〜さかい」「だら」など能登らしい親しみの表現が見られます。"
    },
    {
      "id": "okunoto",
      "name": "奥能登（輪島・珠洲）地区",
      "shortName": "奥能登",
      "rx": 0.72,
      "ry": 0.16,
      "note": "半島最北端ならではの古語や海運由来の京ことば、「だらぶち」など素朴な語彙が守り伝えられています。"
    }
  ],
  "18": [
    {
      "id": "reihoku",
      "name": "嶺北（福井・越前）地区",
      "shortName": "嶺北",
      "rx": 0.56,
      "ry": 0.3,
      "note": "「つるつるいっぱい」「ちょっこし」など特徴的な生活語と間投音調が際立ちます。"
    },
    {
      "id": "okuetsu",
      "name": "奥越（大野・勝山）地区",
      "shortName": "奥越",
      "rx": 0.78,
      "ry": 0.42,
      "note": "岐阜県境の山あいに位置し、「おちょきん」など独特の語彙と古語的な表現が残る地域です。"
    },
    {
      "id": "reinan",
      "name": "嶺南（若狭・敦賀）地区",
      "shortName": "嶺南・若狭",
      "rx": 0.24,
      "ry": 0.74,
      "note": "木の芽峠より南側は近畿圏と連続しており、京都・滋賀に近い関西系の言葉が話されます。"
    }
  ],
  "19": [
    {
      "id": "kuninaka",
      "name": "国中（甲府盆地）地区",
      "shortName": "国中",
      "rx": 0.44,
      "ry": 0.48,
      "note": "「ずら」「てっ」「ちょびちょび」など、歴史ある典型的な甲州弁が使われる中心地域です。"
    },
    {
      "id": "kyonan_kyohoku",
      "name": "峡南・峡北（身延・北杜）地区",
      "shortName": "峡南・峡北",
      "rx": 0.24,
      "ry": 0.7,
      "note": "信州諏訪や静岡駿河との街道沿いにあり、長野・静岡と共通する語彙や山の言葉が残ります。"
    },
    {
      "id": "gunnai",
      "name": "郡内（富士五湖・大月）地区",
      "shortName": "郡内",
      "rx": 0.76,
      "ry": 0.56,
      "note": "笹子峠の東側に位置し、「わにわにする」ほか多摩・相模方面と共通する語彙やアクセントが特徴です。"
    }
  ],
  "20": [
    {
      "id": "hokushin",
      "name": "北信（長野・飯山）地区",
      "shortName": "北信",
      "rx": 0.56,
      "ry": 0.18,
      "note": "「おやき」「せつない」など善光寺平を中心に越後の言葉とも緩やかにつながる北信濃の表現です。"
    },
    {
      "id": "toshin",
      "name": "東信（上田・佐久）地区",
      "shortName": "東信",
      "rx": 0.76,
      "ry": 0.4,
      "note": "碓氷峠・上州境に接し、群馬県西毛と共通する語彙や「〜だに」「〜ずら」が使われます。"
    },
    {
      "id": "chushin",
      "name": "中信（松本・安曇野）地区",
      "shortName": "中信",
      "rx": 0.34,
      "ry": 0.46,
      "note": "「まめったい」「ずく」など信濃のなかでもまとまりのある松本平の言葉です。"
    },
    {
      "id": "nanshin",
      "name": "南信（伊那・諏訪・飯田）地区",
      "shortName": "南信",
      "rx": 0.4,
      "ry": 0.78,
      "note": "「〜だに」「〜だら」など東海（遠州・三河）や甲州とのつながりが強い表現が特徴です。"
    }
  ],
  "21": [
    {
      "id": "mino",
      "name": "美濃・岐阜（西濃含む）地区",
      "shortName": "美濃・西濃",
      "rx": 0.32,
      "ry": 0.76,
      "note": "「やろまい」「まわし」「たわけ」など尾張弁や近江と共通する要素も多い美濃圏の言葉です。"
    },
    {
      "id": "chuno",
      "name": "中濃（関・郡上）地区",
      "shortName": "中濃・郡上",
      "rx": 0.5,
      "ry": 0.52,
      "note": "郡上八幡を中心に北陸・越前や飛騨とも交わる素朴で古風な言葉遣いが伝わります。"
    },
    {
      "id": "tono",
      "name": "東濃（多治見・中津川）地区",
      "shortName": "東濃",
      "rx": 0.76,
      "ry": 0.74,
      "note": "木曽谷・三河に接し、東山道沿いの表現と名古屋圏の表現が混ざり合います。"
    },
    {
      "id": "hida",
      "name": "飛騨地区",
      "shortName": "飛騨",
      "rx": 0.62,
      "ry": 0.22,
      "note": "高山周辺では京文化の影響もあり、語彙に「〜やさ」「あんき」など独特の雅やかさが残ります。"
    }
  ],
  "22": [
    {
      "id": "izu",
      "name": "伊豆半島地区",
      "shortName": "伊豆",
      "rx": 0.84,
      "ry": 0.6,
      "note": "相模・伊豆諸島との海運文化や東京圏の影響を色濃く受け、「〜だべ」「〜じゃん」などが交わります。"
    },
    {
      "id": "shizuoka_tobu",
      "name": "東部・富士（沼津・富士）地区",
      "shortName": "東部・富士",
      "rx": 0.68,
      "ry": 0.36,
      "note": "富士山麓・甲州との往来も多く、「〜ら」「〜じゃん」と甲州弁的な語彙が溶け合います。"
    },
    {
      "id": "chubu_suruga",
      "name": "中部・静岡（駿河）地区",
      "shortName": "静岡・駿河",
      "rx": 0.44,
      "ry": 0.48,
      "note": "「しょんない」「ばか（とても）」など静岡弁の定番表現が広く定着しています。"
    },
    {
      "id": "enshu",
      "name": "西部・遠州（浜松）地区",
      "shortName": "遠州",
      "rx": 0.18,
      "ry": 0.68,
      "note": "「〜だら」「〜だに」「〜やら」など遠州弁特有の軽やかな語尾が東三河とも響き合います。"
    }
  ],
  "23": [
    {
      "id": "owari",
      "name": "尾張（名古屋）地区",
      "shortName": "尾張",
      "rx": 0.34,
      "ry": 0.36,
      "note": "「でら」「ちんちん」「ケッタ」「〜だがや」など、いわゆる名古屋弁の核となる地域です。"
    },
    {
      "id": "chita",
      "name": "知多半島地区",
      "shortName": "知多",
      "rx": 0.32,
      "ry": 0.72,
      "note": "三河湾・伊勢湾を結び、尾張系を基調にしつつ「〜りん」など三河・伊勢の影響も受けます。"
    },
    {
      "id": "nishimikawa",
      "name": "西三河（岡崎・豊田）地区",
      "shortName": "西三河",
      "rx": 0.6,
      "ry": 0.48,
      "note": "「〜じゃん」「〜だら」「〜りん」を三種の神器とする三河弁の中心エリアです。"
    },
    {
      "id": "higashimikawa",
      "name": "東三河（豊橋）地区",
      "shortName": "東三河",
      "rx": 0.8,
      "ry": 0.68,
      "note": "遠州弁と語彙・語尾の連続性が高く、「〜のん」「〜だに」などの表現がよく聞かれます。"
    }
  ],
  "24": [
    {
      "id": "hokusei_chusei",
      "name": "北勢・中勢（四日市・津）地区",
      "shortName": "北勢・中勢",
      "rx": 0.54,
      "ry": 0.24,
      "note": "名古屋・近畿双方の影響を受けつつ「やにこい」「ささって」など特色ある語彙が混ざります。"
    },
    {
      "id": "iga",
      "name": "伊賀地区",
      "shortName": "伊賀",
      "rx": 0.24,
      "ry": 0.34,
      "note": "山に囲まれた旧伊賀国で、大阪・奈良との結びつきが強い純粋な関西系の語り口を持ちます。"
    },
    {
      "id": "ise_shima",
      "name": "伊勢・志摩地区",
      "shortName": "伊勢・志摩",
      "rx": 0.68,
      "ry": 0.54,
      "note": "参宮街道や志摩の海女文化のなかで「〜やんか」「〜やに」など独自の表現が育まれました。"
    },
    {
      "id": "higashikishu",
      "name": "東紀州（尾鷲・熊野）地区",
      "shortName": "東紀州",
      "rx": 0.32,
      "ry": 0.82,
      "note": "和歌山県新宮・熊野方面と連続し、京阪式と異なる特殊アクセントや古風な語彙が残ります。"
    }
  ],
  "25": [
    {
      "id": "konan",
      "name": "湖南（大津・草津）地区",
      "shortName": "湖南",
      "rx": 0.34,
      "ry": 0.78,
      "note": "京都に隣接し、京言葉に近い柔らかな語り口と「おいね」「きばる」などの表現が使われます。"
    },
    {
      "id": "koto",
      "name": "湖東（彦根・東近江）地区",
      "shortName": "湖東",
      "rx": 0.68,
      "ry": 0.56,
      "note": "「ぎょうさん」「あんばよう」など近江商人の文化が息づく彦根・東近江の近江弁です。"
    },
    {
      "id": "kohoku",
      "name": "湖北（長浜）地区",
      "shortName": "湖北",
      "rx": 0.64,
      "ry": 0.22,
      "note": "岐阜・福井に接する北近江で、垂井式アクセントや北陸・濃尾系の語彙が見られます。"
    },
    {
      "id": "kosei",
      "name": "湖西・高島地区",
      "shortName": "湖西",
      "rx": 0.26,
      "ry": 0.3,
      "note": "若狭街道・京都との往来が盛んで、山あいの素朴な表現を残しています。"
    }
  ],
  "26": [
    {
      "id": "kyoto_rakuchu",
      "name": "京都市内（洛中）地区",
      "shortName": "洛中・京都",
      "rx": 0.62,
      "ry": 0.62,
      "note": "「おおきに」「おいでやす」「はんなり」など都の美意識と気遣いが凝縮された京言葉です。"
    },
    {
      "id": "yamashiro",
      "name": "山城（宇治・木津川）地区",
      "shortName": "山城",
      "rx": 0.72,
      "ry": 0.84,
      "note": "宇治・京田辺から奈良境にかけて、奈良・河内とも響き合う柔らかい山城弁が広がります。"
    },
    {
      "id": "tanba_nantan",
      "name": "丹波・南丹（亀岡・福知山）地区",
      "shortName": "丹波・南丹",
      "rx": 0.42,
      "ry": 0.48,
      "note": "亀岡から福知山・綾部にかけ、京都市内より気さくで兵庫丹波とも通じる表現が見られます。"
    },
    {
      "id": "tango",
      "name": "丹後（舞鶴・宮津）地区",
      "shortName": "丹後",
      "rx": 0.26,
      "ry": 0.2,
      "note": "舞鶴・宮津・京丹後など日本海側。東京式アクセント系統で独自の「丹後弁」が話されます。"
    }
  ],
  "27": [
    {
      "id": "osaka_settsu",
      "name": "大阪市内・摂津地区",
      "shortName": "大阪・摂津",
      "rx": 0.56,
      "ry": 0.24,
      "note": "「なおす」「あかん」「せやねん」「ほな」など商都大阪のリズムと掛け合いの中心地です。"
    },
    {
      "id": "kitakawachi_nakakawachi",
      "name": "北河内・中河内地区",
      "shortName": "北・中河内",
      "rx": 0.78,
      "ry": 0.46,
      "note": "枚方・東大阪・八尾周辺で、市内よりも力強い河内気質と気さくな言い回しが残ります。"
    },
    {
      "id": "minamikawachi",
      "name": "南河内地区",
      "shortName": "南河内",
      "rx": 0.68,
      "ry": 0.76,
      "note": "富田林・河内長野など旧農村圏で「自分（＝あなた）」「〜やんけ」など濃厚な河内弁が伝わります。"
    },
    {
      "id": "senshu",
      "name": "泉州（堺・岸和田）地区",
      "shortName": "泉州",
      "rx": 0.28,
      "ry": 0.78,
      "note": "「〜やちゃ」「〜け」などだんじり文化とともに親しまれる力強い泉州弁が特徴です。"
    }
  ],
  "28": [
    {
      "id": "kobe_hanshin",
      "name": "神戸・阪神地区",
      "shortName": "神戸・阪神",
      "rx": 0.76,
      "ry": 0.62,
      "note": "「〜しとう」「〜とう」など柔らかい響きと都会的なテンポが共存する神戸弁圏です。"
    },
    {
      "id": "harima",
      "name": "播磨（播州）地区",
      "shortName": "播磨",
      "rx": 0.32,
      "ry": 0.64,
      "note": "姫路・明石周辺。「べっちょない」「ごっつい」など歯切れ良く飾らない播州弁が根付きます。"
    },
    {
      "id": "tajima",
      "name": "但馬（豊岡・城崎）地区",
      "shortName": "但馬",
      "rx": 0.36,
      "ry": 0.22,
      "note": "日本海側・山陰寄りの地域で、山陰系の語彙や東京式アクセントを持つ「但馬弁」が使われます。"
    },
    {
      "id": "hyogo_tanba",
      "name": "丹波（篠山・丹波）地区",
      "shortName": "丹波",
      "rx": 0.68,
      "ry": 0.42,
      "note": "京都府丹波とつながる山あい文化圏で、京阪系ながら素朴で落ち着いた語彙が残ります。"
    },
    {
      "id": "awaji",
      "name": "淡路地区",
      "shortName": "淡路",
      "rx": 0.42,
      "ry": 0.86,
      "note": "四国の阿波・讃岐と関西を結ぶ海の交差点として、独自の語尾やアクセントが残ります。"
    }
  ],
  "29": [
    {
      "id": "hokuwa",
      "name": "北和（奈良・大和郡山）地区",
      "shortName": "北和",
      "rx": 0.5,
      "ry": 0.22,
      "note": "「〜さかい」「こそばい」など古風な関西語彙が日常に息づく奈良盆地北部です。"
    },
    {
      "id": "chuwa",
      "name": "中和（橿原・桜井）地区",
      "shortName": "中和",
      "rx": 0.4,
      "ry": 0.44,
      "note": "飛鳥・橿原・桜井周辺。昔ながらの大和言葉や「さら」「ほんで」など温かい言い回しが親しまれます。"
    },
    {
      "id": "nanwa_yoshino",
      "name": "南和・吉野（五條・十津川）地区",
      "shortName": "南和・吉野",
      "rx": 0.52,
      "ry": 0.78,
      "note": "奥吉野（十津川など）は近畿圏の言語島と呼ばれ、東京式アクセントと古い日本語の面影を伝えます。"
    }
  ],
  "30": [
    {
      "id": "kihoku",
      "name": "紀北（和歌山市・伊都）地区",
      "shortName": "紀北",
      "rx": 0.42,
      "ry": 0.22,
      "note": "大阪南部と連続し「つれもて」「もどかしい」など親しみやすい紀州弁の中心です。"
    },
    {
      "id": "kichu",
      "name": "紀中（有田・御坊）地区",
      "shortName": "紀中",
      "rx": 0.28,
      "ry": 0.46,
      "note": "みかん産地・日高川流域を中心に「〜よ」「〜ちゃ」など穏やかな中間地域の語調が話されます。"
    },
    {
      "id": "kinan",
      "name": "紀南（田辺・熊野・新宮）地区",
      "shortName": "紀南",
      "rx": 0.62,
      "ry": 0.76,
      "note": "熊野・新宮方面では「あが（私）」などの古語やザ行・ダ行の混同など特色ある音韻が見られます。"
    }
  ],
  "31": [
    {
      "id": "inaba",
      "name": "因幡（東部・鳥取市）地区",
      "shortName": "因幡",
      "rx": 0.78,
      "ry": 0.54,
      "note": "兵庫県但馬や関西にやや近く、「〜だで」「〜けぇ」など穏やかな山陰東部の言い回しが特徴です。"
    },
    {
      "id": "higashihoki",
      "name": "中部・東伯耆（倉吉）地区",
      "shortName": "東伯耆",
      "rx": 0.48,
      "ry": 0.46,
      "note": "倉吉・三朝周辺で、因幡方言と西伯耆（雲伯方言）が緩やかに交わる中間地域です。"
    },
    {
      "id": "nishihoki",
      "name": "西部・西伯耆（米子・境港）地区",
      "shortName": "西伯耆",
      "rx": 0.18,
      "ry": 0.54,
      "note": "出雲と文化圏を共有し、「だらず」「がいな」など雲伯方言の語彙が豊かです。"
    }
  ],
  "32": [
    {
      "id": "izumo",
      "name": "出雲（東部）地区",
      "shortName": "出雲",
      "rx": 0.68,
      "ry": 0.44,
      "note": "松江・出雲周辺。「だんだん」「ばんじまして」「ちょんぼし」など独自の音韻を持つ出雲弁圏です。"
    },
    {
      "id": "iwami",
      "name": "石見（西部）地区",
      "shortName": "石見",
      "rx": 0.28,
      "ry": 0.74,
      "note": "広島・山口に接し、「〜じゃけぇ」「〜けん」など中国山地・山陽系に近い石見弁が話されます。"
    },
    {
      "id": "oki",
      "name": "隠岐諸島地区",
      "shortName": "隠岐",
      "rx": 0.78,
      "ry": 0.16,
      "note": "日本海の離島文化のなかで独自のアクセントと海上交易由来の古語が守り続けられています。"
    }
  ],
  "33": [
    {
      "id": "bizen",
      "name": "備前（岡山市・南部）地区",
      "shortName": "備前",
      "rx": 0.68,
      "ry": 0.68,
      "note": "「ぼっけぇ」「みやすい」など岡山弁の代表表現が使われる中心地域です。"
    },
    {
      "id": "bitchu",
      "name": "備中（倉敷・西部）地区",
      "shortName": "備中",
      "rx": 0.28,
      "ry": 0.62,
      "note": "広島県備後と連なり、「おえりゃあせん」「でぇれぇ」など備中特有の語尾が親しまれます。"
    },
    {
      "id": "mimasaka",
      "name": "美作（北部・津山）地区",
      "shortName": "美作",
      "rx": 0.54,
      "ry": 0.26,
      "note": "中国山地の山あいにあり、鳥取や兵庫西部とも通じる素朴な語彙を残します。"
    }
  ],
  "34": [
    {
      "id": "aki",
      "name": "安芸（広島市・西部）地区",
      "shortName": "安芸",
      "rx": 0.3,
      "ry": 0.6,
      "note": "「じゃけぇ」「たいぎい」「たう」など、いわゆる広島弁を象徴する瀬戸内西部の言葉です。"
    },
    {
      "id": "bingo",
      "name": "備後（福山・尾道）地区",
      "shortName": "備後",
      "rx": 0.76,
      "ry": 0.56,
      "note": "岡山（備中）に近く、「〜じゃけん」「ぶち／ぼっけぇ」などが交差する備後弁圏です。"
    },
    {
      "id": "geihoku",
      "name": "芸北・山間部地区",
      "shortName": "芸北",
      "rx": 0.44,
      "ry": 0.24,
      "note": "島根県石見と隣接し、農村や山仕事に根付いた古い語彙が伝えられています。"
    },
    {
      "id": "setouchi_islands",
      "name": "瀬戸内島嶼（呉・江田島・大崎）地区",
      "shortName": "島嶼・呉",
      "rx": 0.48,
      "ry": 0.8,
      "note": "海軍の街・呉や芸予諸島では、瀬戸内の海上交通が育てた古語や独特のイントネーションが残ります。"
    }
  ],
  "35": [
    {
      "id": "suo_tobu",
      "name": "周防東部（岩国・柳井）地区",
      "shortName": "周防東部",
      "rx": 0.8,
      "ry": 0.58,
      "note": "広島県の「じゃけぇ」文化と連続し、「ほいじゃけぇ」「〜けん」がよく使われます。"
    },
    {
      "id": "suo_chubu",
      "name": "周防中部（山口・防府・周南）地区",
      "shortName": "周防中部",
      "rx": 0.54,
      "ry": 0.58,
      "note": "「ぶち」「〜そ」など大内文化の歴史と現代山口弁のバランスが取れた県央エリアです。"
    },
    {
      "id": "nagato_hokubu",
      "name": "長門北部（萩・長門）地区",
      "shortName": "長門北部",
      "rx": 0.4,
      "ry": 0.28,
      "note": "石見方言と北浦沿岸が交わり、萩城下の落ち着いた語彙や「〜ちょる」が親しまれます。"
    },
    {
      "id": "nagato_seibu",
      "name": "長門西部（下関・宇部）地区",
      "shortName": "下関・宇部",
      "rx": 0.2,
      "ry": 0.68,
      "note": "北九州と海峡を挟み「〜ちゃ」「〜ちょる」など九州北部と響き合う語彙・語尾が見られます。"
    }
  ],
  "36": [
    {
      "id": "awa_yoshinogawa",
      "name": "北部・吉野川（阿波）地区",
      "shortName": "阿波・北部",
      "rx": 0.62,
      "ry": 0.28,
      "note": "「あるでないで」「ほなけん」など、関西と四国の特徴が交わる阿波弁の中心エリアです。"
    },
    {
      "id": "tokushima_nanbu",
      "name": "南部・海部地区",
      "shortName": "南部・海部",
      "rx": 0.64,
      "ry": 0.72,
      "note": "阿南・海部沿岸部。高知東部に近い表現や漁業にまつわる言葉が残ります。"
    },
    {
      "id": "tokushima_seibu",
      "name": "西部・山間（祖谷）地区",
      "shortName": "祖谷・西部",
      "rx": 0.24,
      "ry": 0.52,
      "note": "吉野川上流の山間部で、古い京阪式とは異なる無アクセント・特殊アクセントの貴重な地域です。"
    }
  ],
  "37": [
    {
      "id": "tosan_takamatsu",
      "name": "東讃・高松地区",
      "shortName": "東讃・高松",
      "rx": 0.64,
      "ry": 0.6,
      "note": "「なんがでっきょんな」「むつごい」など讃岐式アクセント特有の歯切れ良い讃岐弁が話されます。"
    },
    {
      "id": "seisan_marugame",
      "name": "西讃・丸亀地区",
      "shortName": "西讃・丸亀",
      "rx": 0.26,
      "ry": 0.68,
      "note": "瀬戸内西部の影響もあり「〜じゃ」「〜けん」「おとっちゃま」などが聞こえる地域です。"
    },
    {
      "id": "shodoshima",
      "name": "小豆島地区",
      "shortName": "小豆島",
      "rx": 0.76,
      "ry": 0.22,
      "note": "岡山・関西との海運で結ばれ、香川本土とは一味違う柔らかい語調を持ちます。"
    }
  ],
  "38": [
    {
      "id": "toyo",
      "name": "東予（今治・新居浜）地区",
      "shortName": "東予",
      "rx": 0.76,
      "ry": 0.26,
      "note": "香川・広島と接し、「〜けん」「まける」や讃岐寄りのアクセントが見られます。"
    },
    {
      "id": "chuyo",
      "name": "中予（松山）地区",
      "shortName": "中予・松山",
      "rx": 0.5,
      "ry": 0.44,
      "note": "夏目漱石『坊っちゃん』にも登場する「かまん」「〜ぞなもし」など穏やかな伊予弁の中心です。"
    },
    {
      "id": "nanyo",
      "name": "南予（宇和島・八幡浜）地区",
      "shortName": "南予",
      "rx": 0.24,
      "ry": 0.76,
      "note": "「がいや」に代表される情熱的な表現や、九州（大分）・高知（幡多）に近いアクセントが特徴です。"
    }
  ],
  "39": [
    {
      "id": "tosa_chuo",
      "name": "中央・土佐（高知市）地区",
      "shortName": "土佐・高知",
      "rx": 0.52,
      "ry": 0.42,
      "note": "「こじゃんと」「たっすい」「まっこと」「〜やき」など豪快な土佐弁の本場です。"
    },
    {
      "id": "kochi_tobu",
      "name": "東部（安芸・室戸）地区",
      "shortName": "東部・室戸",
      "rx": 0.78,
      "ry": 0.48,
      "note": "徳島南部に接し、太平洋沿岸の素朴な語彙を色濃く伝えています。"
    },
    {
      "id": "hata",
      "name": "幡多（西部・四万十）地区",
      "shortName": "幡多・西部",
      "rx": 0.2,
      "ry": 0.7,
      "note": "愛媛南予と同じ系統の幡多式（東京式に近い）アクセントを持ち、土佐弁のなかでも個性的な地域です。"
    }
  ],
  "40": [
    {
      "id": "hakata_chikuzen",
      "name": "福岡・博多（筑前）地区",
      "shortName": "福岡・博多",
      "rx": 0.34,
      "ry": 0.52,
      "note": "「ばり」「なんしよっと」「はわく」など親しみやすくリズム感のある博多弁の中心地です。"
    },
    {
      "id": "kitakyushu_buzen",
      "name": "北九州（豊前）地区",
      "shortName": "北九州",
      "rx": 0.72,
      "ry": 0.24,
      "note": "山口・大分に連続し、「〜ちゃ」「きさん」など力強い北九州弁の文化を持ちます。"
    },
    {
      "id": "chikugo",
      "name": "筑後（久留米・柳川）地区",
      "shortName": "筑後",
      "rx": 0.48,
      "ry": 0.8,
      "note": "佐賀・熊本北部に近く、「〜ばい」「〜くさ」が豊かに響く肥筑方言圏です。"
    },
    {
      "id": "chikuho",
      "name": "筑豊地区",
      "shortName": "筑豊",
      "rx": 0.62,
      "ry": 0.48,
      "note": "旧炭鉱町の人情を伝える「〜け」「〜やん」などエネルギッシュな語り口が親しまれます。"
    }
  ],
  "41": [
    {
      "id": "saga_chuo",
      "name": "佐賀・東部（肥前）地区",
      "shortName": "佐賀・東部",
      "rx": 0.64,
      "ry": 0.58,
      "note": "「がばい」「よか」「ふうけもん」など典型的な佐賀弁・カ語尾が色濃く使われます。"
    },
    {
      "id": "karatsu_matsuura",
      "name": "唐津・松浦（北部）地区",
      "shortName": "唐津・北部",
      "rx": 0.44,
      "ry": 0.24,
      "note": "博多（筑前）に近く、玄界灘沿岸ならではの軽快な表現が混ざります。"
    },
    {
      "id": "imari_kashima",
      "name": "伊万里・鹿島（西部）地区",
      "shortName": "伊万里・鹿島",
      "rx": 0.24,
      "ry": 0.66,
      "note": "長崎県境に接し、有明海沿岸や焼き物の町に根ざした伝統語彙を残しています。"
    }
  ],
  "42": [
    {
      "id": "nagasaki_nishisonogi",
      "name": "長崎市・西彼杵地区",
      "shortName": "長崎市",
      "rx": 0.54,
      "ry": 0.72,
      "note": "「よかばい」「さるく」「なんぎ」など、南蛮・交易文化も交わる柔らかな長崎弁圏です。"
    },
    {
      "id": "shimabara_isahaya",
      "name": "島原半島・県央（諫早）地区",
      "shortName": "島原・県央",
      "rx": 0.78,
      "ry": 0.78,
      "note": "佐賀・熊本とも有明海で向き合い、「〜ばってん」「がまだす」など島原・諫早ならではの語彙を持ちます。"
    },
    {
      "id": "sasebo_kenpoku",
      "name": "佐世保・県北地区",
      "shortName": "佐世保・県北",
      "rx": 0.64,
      "ry": 0.48,
      "note": "佐賀西部や北九州の影響も受けつつ港町特有の活気ある言い回しが使われます。"
    },
    {
      "id": "nagasaki_islands",
      "name": "五島・壱岐・対馬地区",
      "shortName": "五島・壱岐・対馬",
      "rx": 0.24,
      "ry": 0.3,
      "note": "島ごとに九州本土とは異なるアクセントや古語・海事語彙が守り伝えられています。"
    }
  ],
  "43": [
    {
      "id": "kumamoto_chuo",
      "name": "熊本市・県央地区",
      "shortName": "熊本・県央",
      "rx": 0.52,
      "ry": 0.44,
      "note": "「むしゃんよか」「あとぜき」「たいぎゃ」など熊本弁の象徴的な表現が広く使われます。"
    },
    {
      "id": "aso",
      "name": "阿蘇地区",
      "shortName": "阿蘇",
      "rx": 0.78,
      "ry": 0.3,
      "note": "大分竹田・宮崎高千穂と接する外輪山・カルデラ圏で、素朴で豊かな農村・山間語彙が残ります。"
    },
    {
      "id": "kumamoto_kenpoku",
      "name": "県北（玉名・山鹿）地区",
      "shortName": "県北",
      "rx": 0.4,
      "ry": 0.22,
      "note": "福岡県筑後・佐賀と接し、肥筑方言の連続性が色濃い地域です。"
    },
    {
      "id": "yatsushiro_kuma",
      "name": "八代・人吉球磨地区",
      "shortName": "八代・球磨",
      "rx": 0.58,
      "ry": 0.76,
      "note": "人吉球磨盆地は平家落人伝説や相良藩・薩摩境の影響により独自の古語や表現を伝えます。"
    },
    {
      "id": "amakusa",
      "name": "天草諸島地区",
      "shortName": "天草",
      "rx": 0.18,
      "ry": 0.66,
      "note": "長崎島原とも海路で結ばれ、南蛮文化由来の言葉や島特有のイントネーションが受け継がれます。"
    }
  ],
  "44": [
    {
      "id": "oita_chuo",
      "name": "大分・別府（中央）地区",
      "shortName": "大分・別府",
      "rx": 0.6,
      "ry": 0.48,
      "note": "「しんけん」「なおす（大分版）」など豊日方言の中心地です。"
    },
    {
      "id": "oita_kenpoku",
      "name": "県北（中津・宇佐・国東）地区",
      "shortName": "県北",
      "rx": 0.52,
      "ry": 0.22,
      "note": "北九州・豊前と文化圏を共有し、「〜ちゃ」「〜っち」などの語尾がよく聞かれます。"
    },
    {
      "id": "oita_hita",
      "name": "西部・日田（日田・玖珠）地区",
      "shortName": "日田・玖珠",
      "rx": 0.24,
      "ry": 0.44,
      "note": "福岡筑後（久留米）や熊本阿蘇と接し、豊日方言のなかに肥筑的な語彙も混ざります。"
    },
    {
      "id": "oita_kennan_hohi",
      "name": "県南・豊肥（佐伯・竹田）地区",
      "shortName": "県南・豊肥",
      "rx": 0.62,
      "ry": 0.76,
      "note": "「よだきい」や日向・豊後水道沿岸に根ざした明るく豊かな言い回しが親しまれます。"
    }
  ],
  "45": [
    {
      "id": "miyazaki_chuo",
      "name": "宮崎・県央地区",
      "shortName": "宮崎・県央",
      "rx": 0.62,
      "ry": 0.58,
      "note": "「てげ」「どげんかせんといかん」など無アクセントに近い平坦で明るい宮崎弁の中心地です。"
    },
    {
      "id": "miyazaki_kenpoku",
      "name": "県北（延岡・日向・高千穂）地区",
      "shortName": "県北・高千穂",
      "rx": 0.64,
      "ry": 0.22,
      "note": "大分県南と同じ豊日方言系で、高千穂の山間には神話・農耕文化にまつわる古語が残ります。"
    },
    {
      "id": "miyakonojo_morokata",
      "name": "都城・諸県（旧薩摩領）地区",
      "shortName": "都城・諸県",
      "rx": 0.28,
      "ry": 0.74,
      "note": "旧薩摩藩領（諸県弁）にあたり、鹿児島に近い語彙や二型アクセントの特徴が色濃く残ります。"
    },
    {
      "id": "nichinan_kushima",
      "name": "日南・串間（県南沿岸）地区",
      "shortName": "日南・串間",
      "rx": 0.54,
      "ry": 0.86,
      "note": "飫肥藩・日向灘沿岸の歴史を持ち、宮崎市方面と鹿児島大隅双方の影響が見られます。"
    }
  ],
  "46": [
    {
      "id": "satsuma",
      "name": "薩摩地区",
      "shortName": "薩摩",
      "rx": 0.44,
      "ry": 0.24,
      "note": "「わっぜ」「きばれ」など母音脱落による独特のリズムを持つ薩摩弁の中心です。"
    },
    {
      "id": "osumi",
      "name": "大隅地区",
      "shortName": "大隅",
      "rx": 0.78,
      "ry": 0.28,
      "note": "薩摩と共通しつつ「おやっとさぁ」や旧大隅国ならではのアクセントの地域差があります。"
    },
    {
      "id": "kumage",
      "name": "熊毛（種子島・屋久島）地区",
      "shortName": "種子・屋久",
      "rx": 0.74,
      "ry": 0.54,
      "note": "薩摩・琉球・京文化の結節点として、島ごとに古い語彙や鉄砲伝来以来の生活語が息づきます。"
    },
    {
      "id": "amami",
      "name": "奄美群島地区",
      "shortName": "奄美",
      "rx": 0.24,
      "ry": 0.84,
      "note": "北琉球語群に属し、大島・喜界・徳之島・沖永良部・与論など島ごとに豊かなシマユムタが息づきます。"
    }
  ],
  "47": [
    {
      "id": "shuri_naha",
      "name": "首里・那覇（本島南部）地区",
      "shortName": "首里・那覇",
      "rx": 0.78,
      "ry": 0.54,
      "note": "琉球王府を中心に洗練された標準的な「うちなーぐち」圏。「ちゅら」「めんそーれ」「にふぇーでーびる」が代表です。"
    },
    {
      "id": "okinawa_chubu",
      "name": "沖縄本島中部（沖縄市・読谷）地区",
      "shortName": "本島中部",
      "rx": 0.83,
      "ry": 0.4,
      "note": "読谷・沖縄市・うるま周辺。伝統のうちなーぐちに加え、戦後の国際交流から生まれたチャンプルー言葉も息づきます。"
    },
    {
      "id": "yanbaru",
      "name": "沖縄本島北部（やんばる・今帰仁）地区",
      "shortName": "やんばる",
      "rx": 0.88,
      "ry": 0.24,
      "note": "国頭語とも呼ばれ、今帰仁や大宜味などではハ行音のp音保存など首里語より古い音韻を残します。"
    },
    {
      "id": "miyako",
      "name": "宮古諸島地区",
      "shortName": "宮古",
      "rx": 0.6,
      "ry": 0.75,
      "note": "「みゃーくふつ」と呼ばれ、舌を噛むような中舌母音や無声化など本島とも異なる独自の体系を持ちます。"
    },
    {
      "id": "yaeyama",
      "name": "八重山諸島地区",
      "shortName": "八重山",
      "rx": 0.28,
      "ry": 0.88,
      "note": "石垣島・竹富島など「やいまむに」。本島や宮古とは互いに通じないほど豊かな島の言葉が残ります。"
    }
  ],
  "01": [
    {
      "id": "doou",
      "name": "道央（札幌・石狩）地区",
      "shortName": "道央",
      "rx": 0.34,
      "ry": 0.56,
      "note": "各地からの移住者の言葉が混ざり合い、共通語に近い語調と「なまら」「〜っしょ」が広く使われます。"
    },
    {
      "id": "donan",
      "name": "道南（函館・松前）地区",
      "shortName": "道南",
      "rx": 0.22,
      "ry": 0.84,
      "note": "北海道で最も古く開けた漁業圏で、青森・秋田方面の北奥羽方言に近い「浜ことば」が色濃く残ります。"
    },
    {
      "id": "dohoku",
      "name": "道北（旭川・稚内）地区",
      "shortName": "道北",
      "rx": 0.44,
      "ry": 0.26,
      "note": "内陸や宗谷沿岸で「しばれる」「ぼっこ」などの北海道語彙と開拓期の言葉が受け継がれています。"
    },
    {
      "id": "okhotsk",
      "name": "オホーツク（北見・網走）地区",
      "shortName": "オホーツク",
      "rx": 0.68,
      "ry": 0.34,
      "note": "北見・網走周辺では屯田兵や北陸・四国からの移住者が持ち込んだ生活語も交じります。"
    },
    {
      "id": "doto",
      "name": "道東（十勝・釧路・根室）地区",
      "shortName": "道東",
      "rx": 0.68,
      "ry": 0.64,
      "note": "十勝の開拓語彙や釧路・根室の沿岸漁業圏の言い回しなど、太平洋側ならではの言葉が残ります。"
    }
  ],
  "02": [
    {
      "id": "tsugaru",
      "name": "津軽地区",
      "shortName": "津軽",
      "rx": 0.32,
      "ry": 0.52,
      "note": "弘前・五所川原など旧津軽藩領。「たんげ」「へばな」「わい」など独自の音韻変化が豊かです。"
    },
    {
      "id": "aomori_tosei",
      "name": "青森・東青地区",
      "shortName": "東青",
      "rx": 0.52,
      "ry": 0.46,
      "note": "県都青森市周辺で津軽弁を土台にしつつ、連絡船文化や行政中心地としての語彙が交わります。"
    },
    {
      "id": "nanbu",
      "name": "南部地区",
      "shortName": "南部",
      "rx": 0.72,
      "ry": 0.68,
      "note": "八戸・三戸など旧南部藩領（岩手県北部と同系）。「おれ」「すけ」「〜だおん」など津軽とは別系統の語彙を持ちます。"
    },
    {
      "id": "shimokita",
      "name": "下北地区",
      "shortName": "下北",
      "rx": 0.7,
      "ry": 0.24,
      "note": "下北半島周辺。南部弁を基調としつつ北前船を通じた関西由来の古語や漁村の言葉が残ります。"
    }
  ],
  "03": [
    {
      "id": "morioka_kenou",
      "name": "盛岡・県央（旧南部領）地区",
      "shortName": "県央",
      "rx": 0.42,
      "ry": 0.44,
      "note": "盛岡を中心に「めんこい」「わらす」などが使われ、落ち着いた語り口と南部系の方言が特徴です。"
    },
    {
      "id": "iwate_kenpoku",
      "name": "県北（二戸・久慈）地区",
      "shortName": "県北",
      "rx": 0.6,
      "ry": 0.18,
      "note": "青森県南部に接する旧南部藩北部で、「〜だおん」「まめでら」など北方南部弁の特徴が色濃く残ります。"
    },
    {
      "id": "engan_sanriku",
      "name": "沿岸・三陸地区",
      "shortName": "三陸沿岸",
      "rx": 0.76,
      "ry": 0.5,
      "note": "宮古・釜石・大船渡など三陸沿岸。「じぇじぇじぇ」や浜ことばに代表される漁師町ならではのテンポが息づきます。"
    },
    {
      "id": "kennan_date",
      "name": "県南（旧伊達領）地区",
      "shortName": "県南",
      "rx": 0.44,
      "ry": 0.78,
      "note": "一関・奥州などかつての仙台藩領。語尾の「〜っちゃ」や語彙の面で宮城方言と近い特徴を持ちます。"
    }
  ],
  "04": [
    {
      "id": "sendai_kenou",
      "name": "仙台・県央地区",
      "shortName": "仙台",
      "rx": 0.46,
      "ry": 0.56,
      "note": "仙台城下を中心に育まれた「〜っちゃ」「いずい」「おだずな」などの典型的な仙台弁圏です。"
    },
    {
      "id": "kenpoku",
      "name": "県北（登米・栗原）地区",
      "shortName": "県北",
      "rx": 0.44,
      "ry": 0.24,
      "note": "岩手県南部に接し、語彙やイントネーションに素朴な北方の特徴が見られます。"
    },
    {
      "id": "miyagi_sanriku",
      "name": "三陸沿岸（石巻・気仙沼）地区",
      "shortName": "石巻・気仙沼",
      "rx": 0.76,
      "ry": 0.4,
      "note": "石巻・女川から気仙沼にかけ、漁業の活気や浜言葉に根ざした表現が豊かに受け継がれます。"
    },
    {
      "id": "miyagi_kennan",
      "name": "県南（白石・角田）地区",
      "shortName": "県南",
      "rx": 0.36,
      "ry": 0.8,
      "note": "白石・角田から阿武隈川流域にかけて、福島県境と共通する柔らかな語尾が聞かれます。"
    }
  ],
  "05": [
    {
      "id": "akita_chuo",
      "name": "秋田・中央地区",
      "shortName": "中央",
      "rx": 0.4,
      "ry": 0.48,
      "note": "秋田市周辺。「まんず」「んだ」などの定番語とともに、やや平板で柔らかな抑揚を持ちます。"
    },
    {
      "id": "akita_kenpoku",
      "name": "県北（能代・大館）地区",
      "shortName": "県北",
      "rx": 0.44,
      "ry": 0.2,
      "note": "米代川流域で津軽方言の影響も受け、独特の動詞表現や素朴なアクセントが見られます。"
    },
    {
      "id": "kazuno",
      "name": "鹿角（旧南部領）地区",
      "shortName": "鹿角",
      "rx": 0.76,
      "ry": 0.22,
      "note": "秋田県内で唯一旧南部藩に属した地域で、岩手北部や八戸と共通する南部系語彙が息づきます。"
    },
    {
      "id": "akita_kennan",
      "name": "県南（横手・雄勝）地区",
      "shortName": "県南",
      "rx": 0.52,
      "ry": 0.78,
      "note": "山間・豪雪地帯ならではの生活語や「かっちゃぐ」など素朴で力強い語彙が豊富です。"
    }
  ],
  "06": [
    {
      "id": "murayama",
      "name": "村山（山形・天童）地区",
      "shortName": "村山",
      "rx": 0.62,
      "ry": 0.54,
      "note": "山形市・天童・寒河江周辺。「こわい（疲れた）」「けろ」など内陸部特有の温かな語り口です。"
    },
    {
      "id": "mogami",
      "name": "最上（新庄）地区",
      "shortName": "最上",
      "rx": 0.66,
      "ry": 0.26,
      "note": "新庄盆地を中心とする豪雪地帯で、秋田南部・宮城北部とも交差する古風な語彙が残ります。"
    },
    {
      "id": "shonai",
      "name": "庄内地区",
      "shortName": "庄内",
      "rx": 0.3,
      "ry": 0.3,
      "note": "鶴岡・酒田など日本海側。「もっけだの（ありがとう）」に象徴される北前船文化の影響を受けた表現が残ります。"
    },
    {
      "id": "okitama",
      "name": "置賜地区",
      "shortName": "置賜",
      "rx": 0.52,
      "ry": 0.82,
      "note": "米沢周辺。「おしょうしな（ありがとう）」など城下町の礼節を重んじる丁寧な方言が受け継がれています。"
    }
  ],
  "07": [
    {
      "id": "nakadori",
      "name": "中通り地区",
      "shortName": "中通り",
      "rx": 0.54,
      "ry": 0.44,
      "note": "福島・郡山など中央北部。「なじょすっぺ」「〜だべ」など南東北の標準的な方言が使われます。"
    },
    {
      "id": "kennan_shirakawa",
      "name": "県南・白河地区",
      "shortName": "白河・県南",
      "rx": 0.5,
      "ry": 0.76,
      "note": "白河の関を境に北関東（那須・茨城）と接し、東北語と関東語が溶け合う表現が見られます。"
    },
    {
      "id": "aizu",
      "name": "会津地区",
      "shortName": "会津",
      "rx": 0.24,
      "ry": 0.52,
      "note": "会津若松周辺。「〜しゃんせ」「さすけね」など会津藩の歴史に根ざした独特の言葉が強く残ります。"
    },
    {
      "id": "hamadori",
      "name": "浜通り地区",
      "shortName": "浜通り",
      "rx": 0.8,
      "ry": 0.52,
      "note": "いわき・相馬など太平洋岸。北関東（茨城北部）にも通じる語調と浜の言い回しが特徴です。"
    }
  ],
  "08": [
    {
      "id": "ibaraki_kenpoku",
      "name": "県北（日立・大子）地区",
      "shortName": "県北",
      "rx": 0.58,
      "ry": 0.22,
      "note": "福島浜通りと連なる山間・沿岸部で、東北に近い音韻や素朴な無アクセントが残ります。"
    },
    {
      "id": "ibaraki_kenou",
      "name": "県央（水戸・笠間）地区",
      "shortName": "県央",
      "rx": 0.58,
      "ry": 0.46,
      "note": "「ごじゃっぺ」「いじやける」など茨城弁のイメージを象徴する無アクセントの中心地域です。"
    },
    {
      "id": "rokko",
      "name": "鹿行（鹿嶋・潮来）地区",
      "shortName": "鹿行",
      "rx": 0.72,
      "ry": 0.72,
      "note": "霞ヶ浦・北浦から鹿島灘にかけての水郷圏で、千葉北東部と共通する語彙や語尾が見られます。"
    },
    {
      "id": "ibaraki_kensei_nan",
      "name": "県西・県南（つくば・古河）地区",
      "shortName": "県西・南",
      "rx": 0.32,
      "ry": 0.68,
      "note": "千葉・栃木との県境に近く、東京式・無アクセントが交差しながら「〜だっぺ」などが親しまれます。"
    }
  ],
  "09": [
    {
      "id": "utsunomiya_chuo",
      "name": "宇都宮・県央地区",
      "shortName": "県央",
      "rx": 0.5,
      "ry": 0.54,
      "note": "「だいじ」「ちたばた」など尻上がりのイントネーションを特徴とする典型的な栃木弁圏です。"
    },
    {
      "id": "tochigi_kenpoku",
      "name": "県北（那須・日光）地区",
      "shortName": "県北",
      "rx": 0.48,
      "ry": 0.24,
      "note": "福島・会津方面の東北南部方言と連続する語彙や発音が残ります。"
    },
    {
      "id": "tochigi_kennan",
      "name": "県南（足利・栃木・小山）地区",
      "shortName": "県南",
      "rx": 0.44,
      "ry": 0.8,
      "note": "群馬（両毛地域）や茨城・埼玉北部とも共通する表現が交わるエリアです。"
    }
  ]
};

// 47都道府県・全178地区すべてを網羅（計374語）
// synonymGroup は4択クイズで同じ意味の選択肢が被らないようにするためのグループ名です
const DEFAULT_DIALECT_WORDS = [
  {"id":"p01-1","word":"なまら","reading":"なまら","meaning":"とても・すごく","regionId":"hokkaido","prefecture":"北海道","subArea":"道央（札幌・石狩）地区","category":"expression","synonymGroup":"very","example":"このスープカレー、なまらうまいっしょ！","exampleMeaning":"このスープカレー、すごく美味しいでしょう！","note":"北海道を代表する強調表現。世代を問わず会話に自然に出てきます。"},
  {"id":"p01-2","word":"しばれる","reading":"しばれる","meaning":"凍えるほど厳しい寒さだ","regionId":"hokkaido","prefecture":"北海道","subArea":"道北（旭川・稚内）地区","category":"feeling","synonymGroup":"cold","example":"今朝はマイナス15度で、耳が痛いくらいしばれるね。","exampleMeaning":"今朝はマイナス15度で、耳が痛いくらい凍える寒さだね。","note":"空気が張り詰めて凍結するほどの厳しい寒さを指します。"},
  {"id":"p01-3","word":"押ささる","reading":"おささる","meaning":"意図せず押してしまう","regionId":"hokkaido","prefecture":"北海道","subArea":"道央（札幌・石狩）地区","category":"action","example":"カバンの中でスマホのボタンが勝手に押ささってた。","exampleMeaning":"カバンの中でスマホのボタンが意図せず押されていた。","note":"「〜さる」は自分の意志とは無関係に起きてしまう状態を表す北海道独特の文法です。"},
  {"id":"p01-4","word":"なげる","reading":"なげる","meaning":"ゴミなどを捨てる","regionId":"hokkaido","prefecture":"北海道","subArea":"道南（函館・松前）地区","category":"action","synonymGroup":"throw_away","example":"その空き缶、あそこのゴミ箱になげといて。","exampleMeaning":"その空き缶、あそこのゴミ箱に捨てておいて。","note":"北海道や東北ではゴミを捨てることを「投げる」と言います。"},
  {"id":"p02-1","word":"けっぱる","reading":"けっぱる","meaning":"一生懸命に頑張る","regionId":"tohoku","prefecture":"青森県","subArea":"津軽地区","category":"action","synonymGroup":"try_hard","example":"明日の試合、みんなでけっぱろうな！","exampleMeaning":"明日の試合、みんなで一生懸命頑張ろうな！","note":"「気張る」が変化した言葉。応援の「けっぱれ！」は定番です。"},
  {"id":"p02-2","word":"たんげ","reading":"たんげ","meaning":"非常に・ものすごく","regionId":"tohoku","prefecture":"青森県","subArea":"津軽地区","category":"expression","synonymGroup":"very","example":"このりんご、たんげめぇじゃ！","exampleMeaning":"このりんご、ものすごく美味しいよ！","note":"津軽弁で程度が甚だしいことを表す強調の副詞です。"},
  {"id":"p02-3","word":"へばな","reading":"へばな","meaning":"それではまたね（別れの挨拶）","regionId":"tohoku","prefecture":"青森県","subArea":"津軽地区","category":"greeting","synonymGroup":"bye","example":"今日はありがとう、へばな！","exampleMeaning":"今日はありがとう、またね！","note":"「それでは（せば）」が訛った、温かみのある別れの挨拶です。"},
  {"id":"p03-1","word":"めんこい","reading":"めんこい","meaning":"かわいい・愛らしい","regionId":"tohoku","prefecture":"岩手県","subArea":"盛岡・県央（旧南部領）地区","category":"feeling","synonymGroup":"cute","example":"近所の赤ちゃん、ほんとにめんこいなぁ。","exampleMeaning":"近所の赤ちゃん、本当にかわいいなぁ。","note":"古語「愛（め）ぐし」に由来し、東北・北海道で広く親しまれます。"},
  {"id":"p03-2","word":"じぇじぇじぇ","reading":"じぇじぇじぇ","meaning":"えっ！と強く驚く感嘆詞","regionId":"tohoku","prefecture":"岩手県","subArea":"沿岸・三陸地区","category":"expression","example":"じぇじぇじぇ、こんな大雪になるなんて！","exampleMeaning":"びっくりした、こんな大雪になるなんて！","note":"岩手県久慈市小袖地区などで使われる驚きの表現です。"},
  {"id":"p03-3","word":"わらす","reading":"わらす","meaning":"子ども・やんちゃな子","regionId":"tohoku","prefecture":"岩手県","subArea":"盛岡・県央（旧南部領）地区","category":"daily","example":"庭で近所のわらすたちが元気に遊んでる。","exampleMeaning":"庭で近所の子どもたちが元気に遊んでいる。","note":"「童子（わらし）」が変化した言葉で、「座敷わらし」と同じ語源です。"},
  {"id":"p04-1","word":"おだずな","reading":"おだずな","meaning":"調子に乗るな・ふざけるな","regionId":"tohoku","prefecture":"宮城県","subArea":"仙台・県央地区","category":"action","example":"テスト前なんだから、いつまでもおだずなよ。","exampleMeaning":"テスト前なんだから、いつまでもふざけるなよ。","note":"「おだつ（騒ぐ・調子に乗る）」の禁止形で、仙台弁の定番です。"},
  {"id":"p04-2","word":"いずい","reading":"いずい","meaning":"体に違和感があって落ち着かない","regionId":"tohoku","prefecture":"宮城県","subArea":"仙台・県央地区","category":"feeling","example":"目にごみが入ったみたいで、ずっと目がいずい。","exampleMeaning":"目にごみが入ったみたいで、ずっと目に違和感がある。","note":"標準語に一言で訳しにくい、東北ならではの絶妙な感覚表現です。"},
  {"id":"p04-3","word":"んだっちゃ","reading":"んだっちゃ","meaning":"そうなんだよ（強い同意）","regionId":"tohoku","prefecture":"宮城県","subArea":"仙台・県央地区","category":"expression","synonymGroup":"thats_right","example":"「今日の牛タン美味しかったね」「んだっちゃ！」","exampleMeaning":"「今日の牛タン美味しかったね」「そうなんだよ！」","note":"同意の「んだ」と語尾の「〜っちゃ」が合わさった宮城らしい相づちです。"},
  {"id":"p05-1","word":"んだ","reading":"んだ","meaning":"そうだ・はい（肯定の返事）","regionId":"tohoku","prefecture":"秋田県","subArea":"秋田・中央地区","category":"greeting","synonymGroup":"thats_right","example":"「明日は晴れるかな？」「んだな、晴れそうだ。」","exampleMeaning":"「明日は晴れるかな？」「そうだね、晴れそうだ。」","note":"「そうだ」が短く変化した東北全域で通じる返事です。"},
  {"id":"p05-2","word":"まんず","reading":"まんず","meaning":"まず・とりあえず・本当に","regionId":"tohoku","prefecture":"秋田県","subArea":"秋田・中央地区","category":"expression","example":"まんず、お茶っこでも飲んで休んでけ。","exampleMeaning":"とりあえず、お茶でも飲んで休んでいってね。","note":"会話の冒頭に添えて場を和ませる秋田弁の定番フレーズです。"},
  {"id":"p05-3","word":"かっちゃぐ","reading":"かっちゃぐ","meaning":"爪などで引っかく","regionId":"tohoku","prefecture":"秋田県","subArea":"県南（横手・雄勝）地区","category":"action","example":"猫と遊んでいたら、うっかり手をかっちゃがれた。","exampleMeaning":"猫と遊んでいたら、うっかり手を引っかかれた。","note":"「かき裂く」に由来する言葉で、日常会話でよく使われます。"},
  {"id":"p06-1","word":"おしょうしな","reading":"おしょうしな","meaning":"ありがとう（感謝の言葉）","regionId":"tohoku","prefecture":"山形県","subArea":"置賜地区","category":"greeting","synonymGroup":"thank_you","example":"遠くまで迎えに来てくれて、おしょうしな。","exampleMeaning":"遠くまで迎えに来てくれて、ありがとう。","note":"米沢・置賜地方で使われる「お笑止な（申し訳ない＝ありがとう）」に由来する丁寧な感謝表現です。"},
  {"id":"p06-2","word":"もっけだの","reading":"もっけだの","meaning":"ありがとう・恐縮です","regionId":"tohoku","prefecture":"山形県","subArea":"庄内地区","category":"greeting","synonymGroup":"thank_you","example":"おいしいサクランボをいただいて、もっけだの。","exampleMeaning":"おいしいサクランボをいただいて、ありがとうございます。","note":"庄内地方の感謝の挨拶。「勿怪（もっけ＝思いがけない幸運）」が語源です。"},
  {"id":"p06-3","word":"こわい","reading":"こわい","meaning":"体が疲れてだるい","regionId":"tohoku","prefecture":"山形県","subArea":"村山（山形・天童）地区","category":"feeling","synonymGroup":"tired","example":"一日中雪かきをして、体がすっかりこわくなった。","exampleMeaning":"一日中雪かきをして、体がすっかり疲れてしまった。","note":"「怖い」ではなく「強（こわ）い＝体がこわばるほど疲れた」という意味です。"},
  {"id":"p07-1","word":"ごっつぉ","reading":"ごっつぉ","meaning":"ごちそう・豪華な料理","regionId":"tohoku","prefecture":"福島県","subArea":"中通り地区","category":"daily","example":"お盆に実家へ帰ったら、ごっつぉがたくさん並んでいた。","exampleMeaning":"お盆に実家へ帰ったら、ごちそうがたくさん並んでいた。","note":"「ご馳走」が縮まった言い方で、親しみのある食卓の言葉です。"},
  {"id":"p07-2","word":"なじょすっぺ","reading":"なじょすっぺ","meaning":"どうしようか","regionId":"tohoku","prefecture":"福島県","subArea":"中通り地区","category":"expression","example":"急に雨が降ってきたけど、なじょすっぺな。","exampleMeaning":"急に雨が降ってきたけれど、どうしようかね。","note":"「なじょ（どのように）」＋「すっぺ（しようか）」からなる福島の代表的な表現です。"},
  {"id":"p07-3","word":"さすけね","reading":"さすけね","meaning":"問題ない・大丈夫だよ","regionId":"tohoku","prefecture":"福島県","subArea":"会津地区","category":"greeting","synonymGroup":"no_problem","example":"「遅れてごめんね！」「さすけね、気にすんな。」","exampleMeaning":"「遅れてごめんね！」「大丈夫だよ、気にしないで。」","note":"「差し支えない」が変化した、相手の気を楽にする優しい言葉です。"},
  {"id":"p08-1","word":"ごじゃっぺ","reading":"ごじゃっぺ","meaning":"でたらめ・いい加減なこと","regionId":"kanto","prefecture":"茨城県","subArea":"県央（水戸・笠間）地区","category":"feeling","example":"そんなごじゃっぺばっかり言ってると信用なくすよ。","exampleMeaning":"そんないでたらめばかり言っていると信用をなくすよ。","note":"茨城弁を代表するユーモラスな言葉で、冗談めかして使うことも多いです。"},
  {"id":"p08-2","word":"いじやける","reading":"いじやける","meaning":"腹が立つ・イライラする","regionId":"kanto","prefecture":"茨城県","subArea":"県央（水戸・笠間）地区","category":"feeling","synonymGroup":"angry","example":"渋滞が全然進まなくて、ほんといじやけるよ。","exampleMeaning":"渋滞が全然進まなくて、本当にイライラするよ。","note":"「意地が焼ける」が語源。思い通りにならないもどかしさを表します。"},
  {"id":"p08-3","word":"あんちゃん","reading":"あんちゃん","meaning":"お兄さん","regionId":"kanto","prefecture":"茨城県","subArea":"県西・県南（つくば・古河）地区","category":"daily","example":"うちのあんちゃん、来月帰省するんだっぺ。","exampleMeaning":"うちのお兄さん、来月帰省するらしいよ。","note":"「兄（あに）ちゃん」が訛った呼び方で、北関東や東北でも使われます。"},
  {"id":"p09-1","word":"だいじ","reading":"だいじ","meaning":"大丈夫・問題ない","regionId":"kanto","prefecture":"栃木県","subArea":"宇都宮・県央地区","category":"expression","synonymGroup":"no_problem","example":"「荷物重くない？」「うん、これくらいならだいじだよ！」","exampleMeaning":"「荷物重くない？」「うん、これくらいなら大丈夫だよ！」","note":"栃木弁では「大丈夫？」を「だいじ？」と短く言います。"},
  {"id":"p09-2","word":"ちたばた","reading":"ちたばた","meaning":"バタバタと慌ただしい様子","regionId":"kanto","prefecture":"栃木県","subArea":"宇都宮・県央地区","category":"feeling","example":"朝からちたばたして、時計を忘れちゃったよ。","exampleMeaning":"朝からバタバタして、時計を忘れてしまったよ。","note":"「じたばた」が変化した表現で、落ち着かない様子を表します。"},
  {"id":"p09-3","word":"おっかく","reading":"おっかく","meaning":"枝や棒などをポキッと折る","regionId":"kanto","prefecture":"栃木県","subArea":"県南（足利・栃木・小山）地区","category":"action","example":"枯れ枝をおっかいちゃったから片付けよう。","exampleMeaning":"枯れ枝を折ってしまったから片付けよう。","note":"「押し欠く」から生まれた、力を入れて折る・割る動作の動詞です。"},
  {"id":"p10-1","word":"ちっとんべぇ","reading":"ちっとんべぇ","meaning":"ほんの少しだけ","regionId":"kanto","prefecture":"群馬県","subArea":"西毛（高崎・富岡）地区","category":"expression","synonymGroup":"a_little","example":"その焼きまんじゅう、ちっとんべぇ分けてくんない？","exampleMeaning":"その焼きまんじゅう、ほんの少しだけ分けてくれない？","note":"「ちっとばかり」が訛った群馬らしい愛嬌のある表現です。"},
  {"id":"p10-2","word":"おっぴろげる","reading":"おっぴろげる","meaning":"大きく広げる・開け放つ","regionId":"kanto","prefecture":"群馬県","subArea":"中毛（前橋・伊勢崎）地区","category":"action","example":"新聞をテーブルいっぱいにおっぴろげて読んでる。","exampleMeaning":"新聞をテーブルいっぱいに大きく広げて読んでいる。","note":"「押し広げる」が強まった表現で、上州弁の力強さが表れています。"},
  {"id":"p10-3","word":"からっ風","reading":"からっかぜ","meaning":"冬に吹く乾燥した強い北風","regionId":"kanto","prefecture":"群馬県","subArea":"中毛（前橋・伊勢崎）地区","category":"daily","example":"今日は赤城おろしのからっ風が強くて冷えるね。","exampleMeaning":"今日は赤城山から吹き下ろす乾燥した北風が強くて冷えるね。","note":"群馬県の冬の風物詩「上州のからっ風」として全国的にも知られます。"},
  {"id":"p11-1","word":"なんちゅう","reading":"なんちゅう","meaning":"何という・なんて","regionId":"kanto","prefecture":"埼玉県","subArea":"県央・南（さいたま・川越）地区","category":"expression","example":"なんちゅう暑さだ、外に出られないよ。","exampleMeaning":"何という暑さだ、外に出られないよ。","note":"「何という」が縮まった言い方で、驚きを込めるときによく使われます。"},
  {"id":"p11-2","word":"ぶっ飛ぶ","reading":"ぶっとぶ","meaning":"勢いよく飛んでいく・驚く","regionId":"kanto","prefecture":"埼玉県","subArea":"県央・南（さいたま・川越）地区","category":"action","example":"強い風が吹いて帽子がぶっ飛んでいった。","exampleMeaning":"強い風が吹いて帽子が勢いよく飛んでいった。","note":"関東では動詞の前に「ぶっ〜」をつけて勢いを強める表現が豊富です。"},
  {"id":"p11-3","word":"おっぺす","reading":"おっぺす","meaning":"ぐっと押す・押し込む","regionId":"kanto","prefecture":"埼玉県","subArea":"秩父地区","category":"action","example":"ドアが閉まりにくいから、もう少し強くおっぺして。","exampleMeaning":"ドアが閉まりにくいから、もう少し強く押して。","note":"埼玉や千葉・茨城などで使われる「押し圧（へ）す」由来の動詞です。"},
  {"id":"p12-1","word":"あじょ","reading":"あじょ","meaning":"どのように・どうやって","regionId":"kanto","prefecture":"千葉県","subArea":"房総南部地区","category":"expression","example":"この道具はあじょして使うんだっぺ？","exampleMeaning":"この道具はどうやって使うんだろう？","note":"房総半島を中心に残る古風な疑問詞です。"},
  {"id":"p12-2","word":"じゃっかん","reading":"じゃっかん","meaning":"じゃんけん","regionId":"kanto","prefecture":"千葉県","subArea":"九十九里・北東部地区","category":"daily","example":"誰が先にやるか、みんなでじゃっかんしよう。","exampleMeaning":"誰が先にやるか、みんなでじゃんけんしよう。","note":"千葉の一部地域でじゃんけんを「じゃっかん」と呼ぶことがあります。"},
  {"id":"p12-3","word":"あおなじみ","reading":"あおなじみ","meaning":"青あざ・内出血のあと","regionId":"kanto","prefecture":"千葉県","subArea":"北西部・東葛飾地区","category":"daily","example":"自転車で転んで、ひざに大きなあおなじみができた。","exampleMeaning":"自転車で転んで、ひざに大きな青あざができた。","note":"「青馴染み」と書き、関東圏では標準語だと思われがちな地域語です。"},
  {"id":"p13-1","word":"べらぼう","reading":"べらぼう","meaning":"とんでもなく・並外れて","regionId":"kanto","prefecture":"東京都","subArea":"下町・江戸（23区東部）地区","category":"expression","example":"この店の天ぷら、べらぼうにうまいね！","exampleMeaning":"この店の天ぷら、とんでもなく美味しいね！","note":"江戸言葉（下町言葉）の代表格で、落語などでもよく登場します。"},
  {"id":"p13-2","word":"てやんでぇ","reading":"てやんでぇ","meaning":"何を言ってるんだ（江戸っ子の気合）","regionId":"kanto","prefecture":"東京都","subArea":"下町・江戸（23区東部）地区","category":"expression","example":"てやんでぇ、そんなことで弱音を吐くなよ！","exampleMeaning":"何を言ってるんだ、そんなことで弱音を吐くなよ！","note":"「何を言ってやがるんでい」が縮まった粋な江戸言葉です。"},
  {"id":"p13-3","word":"おっかない","reading":"おっかない","meaning":"怖い・恐ろしい","regionId":"kanto","prefecture":"東京都","subArea":"多摩（八王子・奥多摩）地区","category":"feeling","synonymGroup":"scary","example":"夜道が暗くて、ちょっとおっかないね。","exampleMeaning":"夜道が暗くて、ちょっと怖いね。","note":"東京を含む東日本で広く使われる言葉で、西日本ではあまり使われません。"},
  {"id":"p14-1","word":"じゃん","reading":"じゃん","meaning":"〜じゃないか（同意を求める語尾）","regionId":"kanto","prefecture":"神奈川県","subArea":"横浜・川崎地区","category":"expression","example":"今日の海、すごくきれいじゃん！","exampleMeaning":"今日の海、すごくきれいじゃないか！","note":"横浜・静岡・山梨などから広まり、今では全国でも使われる語尾です。"},
  {"id":"p14-2","word":"うっちゃる","reading":"うっちゃる","meaning":"そのまま放置する・捨てる","regionId":"kanto","prefecture":"神奈川県","subArea":"県央・湘南（相模原・藤沢）地区","category":"action","synonymGroup":"throw_away","example":"壊れた傘は玄関にうっちゃっておかないでね。","exampleMeaning":"壊れた傘は玄関に放置しておかないでね。","note":"「打ち遣る」が変化した言葉。相撲の決まり手「うっちゃり」と同じ語源です。"},
  {"id":"p14-3","word":"だべ","reading":"だべ","meaning":"〜だろう・〜でしょう（推量・確認）","regionId":"kanto","prefecture":"神奈川県","subArea":"県央・湘南（相模原・藤沢）地区","category":"expression","synonymGroup":"probably","example":"明日は雨降るだべか？","exampleMeaning":"明日は雨が降るだろうか？","note":"湘南や相模地域など神奈川県西部でも親しまれてきた伝統的な語尾です。"},
  {"id":"p15-1","word":"なじらね","reading":"なじらね","meaning":"いかがですか・元気ですか","regionId":"tokai_tosan","prefecture":"新潟県","subArea":"下越・新潟地区","category":"greeting","synonymGroup":"how_are_you","example":"お久しぶりですね、最近なじらね？","exampleMeaning":"お久しぶりですね、最近いかがですか？","note":"新潟・越後地方の温かな挨拶。「どうですか」を尋ねるときに使います。"},
  {"id":"p15-2","word":"しょーし","reading":"しょーし","meaning":"恥ずかしい・照れくさい","regionId":"tokai_tosan","prefecture":"新潟県","subArea":"中越・長岡地区","category":"feeling","example":"みんなの前で名前を呼ばれて、しょーしかった。","exampleMeaning":"みんなの前で名前を呼ばれて、恥ずかしかった。","note":"「笑止（しょうし）」が語源で、照れる気持ちを表現します。"},
  {"id":"p15-3","word":"こしょばい","reading":"こしょばい","meaning":"くすぐったい","regionId":"tokai_tosan","prefecture":"新潟県","subArea":"上越・糸魚川地区","category":"feeling","example":"首元をくすぐられるとこしょばいよ！","exampleMeaning":"首元をくすぐられるとくすぐったいよ！","note":"新潟から北陸・関西方面にかけて広く使われる感覚の形容詞です。"},
  {"id":"p16-1","word":"きのどくな","reading":"きのどくな","meaning":"ありがとう・お気遣いすみません","regionId":"hokuriku","prefecture":"富山県","subArea":"呉東（富山・新川）地区","category":"greeting","synonymGroup":"thank_you","example":"わざわざお土産を持ってきてくれて、きのどくなね。","exampleMeaning":"わざわざお土産を持ってきてくれて、本当にありがとうね。","note":"相手の手間を気遣う気持ちから生まれた、富山・北陸の温かい感謝表現です。"},
  {"id":"p16-2","word":"きときと","reading":"きときと","meaning":"魚などがとても新鮮な様子","regionId":"hokuriku","prefecture":"富山県","subArea":"呉東（富山・新川）地区","category":"feeling","example":"富山湾でとれたきときとの白えびを食べたよ。","exampleMeaning":"富山湾でとれたとても新鮮な白えびを食べたよ。","note":"富山空港の愛称「富山きときと空港」にも使われている有名な方言です。"},
  {"id":"p16-3","word":"だいてやる","reading":"だいてやる","meaning":"おごってあげる（代金を出す）","regionId":"hokuriku","prefecture":"富山県","subArea":"呉西（高岡・射水）地区","category":"action","example":"今日のランチは俺がだいてやるちゃ！","exampleMeaning":"今日のランチは俺がおごってあげるよ！","note":"「出してやる」が音変化したもので、他地域の人が聞くとびっくりする方言の代表です。"},
  {"id":"p17-1","word":"かたいけの","reading":"かたいけの","meaning":"お元気ですか（挨拶）","regionId":"hokuriku","prefecture":"石川県","subArea":"加賀・金沢地区","category":"greeting","synonymGroup":"how_are_you","example":"久しぶりやね！最近かたいけの？","exampleMeaning":"久しぶりだね！最近お元気ですか？","note":"「堅い（＝丈夫で健康）ですか？」が語源の金沢・加賀地域の挨拶です。"},
  {"id":"p17-2","word":"あんやと","reading":"あんやと","meaning":"ありがとう","regionId":"hokuriku","prefecture":"石川県","subArea":"加賀・金沢地区","category":"greeting","synonymGroup":"thank_you","example":"手伝ってくれて本当にあんやとね。","exampleMeaning":"手伝ってくれて本当にありがとうね。","note":"「ありがとう」が柔らかく縮まった金沢弁の感謝の言葉です。"},
  {"id":"p17-3","word":"だらぶち","reading":"だらぶち","meaning":"おっちょこちょい・ばか者","regionId":"hokuriku","prefecture":"石川県","subArea":"奥能登（輪島・珠洲）地区","category":"feeling","synonymGroup":"fool","example":"また傘を忘れてきたんか、このだらぶちが。","exampleMeaning":"また傘を忘れてきたのか、このおっちょこちょいが。","note":"北陸で「だら」は「ばか・うっかり者」を意味し、親しみを込めて使うこともあります。"},
  {"id":"p18-1","word":"ちょっこし","reading":"ちょっこし","meaning":"少しだけ・ちょっと","regionId":"hokuriku","prefecture":"福井県","subArea":"嶺北（福井・越前）地区","category":"expression","synonymGroup":"a_little","example":"そのお菓子、ちょっこし分けてもらえる？","exampleMeaning":"そのお菓子、少しだけ分けてもらえる？","note":"北陸から山陰にかけて使われる、柔らかい響きの副詞です。"},
  {"id":"p18-2","word":"つるつるいっぱい","reading":"つるつるいっぱい","meaning":"コップの縁ぎりぎりまで満タンな様子","regionId":"hokuriku","prefecture":"福井県","subArea":"嶺北（福井・越前）地区","category":"feeling","example":"お茶をつるつるいっぱい注いでもらったよ。","exampleMeaning":"お茶をこぼれそうなくらい満タンに注いでもらったよ。","note":"表面張力で盛り上がるほどいっぱいの状態を表す、福井ならではの可愛い表現です。"},
  {"id":"p18-3","word":"おちょきん","reading":"おちょきん","meaning":"正座すること","regionId":"hokuriku","prefecture":"福井県","subArea":"奥越（大野・勝山）地区","category":"action","example":"お客様が来たから、ちゃんとおちょきんしなさい。","exampleMeaning":"お客様が来たから、ちゃんと正座しなさい。","note":"福井県で子どもの頃から教わる、正座を指す独特の方言です。"},
  {"id":"p19-1","word":"ずら","reading":"ずら","meaning":"〜だろう・〜でしょう（推量）","regionId":"tokai_tosan","prefecture":"山梨県","subArea":"国中（甲府盆地）地区","category":"expression","synonymGroup":"probably","example":"今日の午後から雨が降るずらよ。","exampleMeaning":"今日の午後から雨が降るでしょうよ。","note":"甲州弁（山梨）や信州・静岡エリアを象徴する推量の語尾です。"},
  {"id":"p19-2","word":"てっ","reading":"てっ","meaning":"おやっ！びっくりした！","regionId":"tokai_tosan","prefecture":"山梨県","subArea":"国中（甲府盆地）地区","category":"expression","example":"てっ！もうこんなに暗くなっちまったのか。","exampleMeaning":"おやっ！もうこんなに暗くなってしまったのか。","note":"驚いたときに反射的に出る甲州弁の短い感嘆詞です。"},
  {"id":"p19-3","word":"わにわにする","reading":"わにわにする","meaning":"ふざける・いたずらをする","regionId":"tokai_tosan","prefecture":"山梨県","subArea":"郡内（富士五湖・大月）地区","category":"action","example":"食事中なんだから、わにわにしないの！","exampleMeaning":"食事中なんだから、ふざけないの！","note":"子どもが落ち着かず騒いでいる様子を指すユニークな甲州弁です。"},
  {"id":"p20-1","word":"ずく","reading":"ずく","meaning":"物事に取り組む気力・根気","regionId":"tokai_tosan","prefecture":"長野県","subArea":"中信（松本・安曇野）地区","category":"feeling","example":"今日は寒くて、外へ出るずくが出ないなぁ。","exampleMeaning":"今日は寒くて、外へ出る気力が出ないなぁ。","note":"「ずくを出す（気力を振り絞る）」のように使う、信州で最も愛される言葉の1つです。"},
  {"id":"p20-2","word":"おやき","reading":"おやき","meaning":"野菜やあんこを包んだ郷土の焼きまんじゅう","regionId":"tokai_tosan","prefecture":"長野県","subArea":"北信（長野・飯山）地区","category":"daily","example":"野沢菜入りのおやきを温めて食べよう。","exampleMeaning":"野沢菜入りの郷土まんじゅうを温めて食べよう。","note":"信州の食文化を代表する郷土料理の名前として広く知られます。"},
  {"id":"p20-3","word":"まめったい","reading":"まめったい","meaning":"よく働く・働き者だ","regionId":"tokai_tosan","prefecture":"長野県","subArea":"中信（松本・安曇野）地区","category":"feeling","example":"おばあちゃんはいつもまめったく畑仕事をしている。","exampleMeaning":"おばあちゃんはいつも元気にコツコツ畑仕事をしている。","note":"「まめ（健康的・勤勉）」から来た褒め言葉です。"},
  {"id":"p21-1","word":"やろまい","reading":"やろまい","meaning":"一緒にやろうよ","regionId":"tokai_tosan","prefecture":"岐阜県","subArea":"美濃・岐阜（西濃含む）地区","category":"expression","example":"みんなで力を合わせてやろまい！","exampleMeaning":"みんなで力を合わせてやろうよ！","note":"誘いかけの「〜まい」は岐阜や愛知でよく使われる前向きな表現です。"},
  {"id":"p21-2","word":"まわし","reading":"まわし","meaning":"準備・支度","regionId":"tokai_tosan","prefecture":"岐阜県","subArea":"美濃・岐阜（西濃含む）地区","category":"daily","example":"そろそろ出発するから、まわしをしておいてね。","exampleMeaning":"そろそろ出発するから、準備をしておいてね。","note":"美濃地方などで出かける支度や段取りを「まわし」と言います。"},
  {"id":"p21-3","word":"たわけ","reading":"たわけ","meaning":"ばか者・おろか者","regionId":"tokai_tosan","prefecture":"岐阜県","subArea":"美濃・岐阜（西濃含む）地区","category":"feeling","synonymGroup":"fool","example":"そんな危ないことして、このたわけが！","exampleMeaning":"そんな危ないことをして、このばか者が！","note":"戦国時代から美濃・尾張地域で使われてきた歴史ある言葉です。"},
  {"id":"p22-1","word":"しょんない","reading":"しょんない","meaning":"仕方がない・どうしようもない","regionId":"tokai_tosan","prefecture":"静岡県","subArea":"中部・静岡（駿河）地区","category":"expression","example":"終電を逃しちゃったなら、歩くしかしょんないね。","exampleMeaning":"終電を逃してしまったなら、歩くしか仕方がないね。","note":"「仕様がない」が縮まった表現で、静岡の日常会話の定番です。"},
  {"id":"p22-2","word":"ばか","reading":"ばか","meaning":"とても・すごく（強調の副詞）","regionId":"tokai_tosan","prefecture":"静岡県","subArea":"中部・静岡（駿河）地区","category":"expression","synonymGroup":"very","example":"この静岡おでん、ばかうまいら！","exampleMeaning":"この静岡おでん、すごく美味しいでしょ！","note":"静岡では悪口ではなく「すごく」という強調の副詞として使われます。"},
  {"id":"p22-3","word":"〜だら","reading":"だら","meaning":"〜でしょ・〜だよね（確認）","regionId":"tokai_tosan","prefecture":"静岡県","subArea":"西部・遠州（浜松）地区","category":"expression","synonymGroup":"probably","example":"富士山、今日もきれいに見えてるだら？","exampleMeaning":"富士山、今日もきれいに見えているでしょう？","note":"遠州弁や静岡弁で相手の同意を求めるときに語尾につけます。"},
  {"id":"p23-1","word":"ちんちん","reading":"ちんちん","meaning":"飲み物などが非常に熱い様子","regionId":"tokai_tosan","prefecture":"愛知県","subArea":"尾張（名古屋）地区","category":"feeling","synonymGroup":"hot","example":"この鉄板ナポリタン、ちんちんだから気をつけてね。","exampleMeaning":"この鉄板ナポリタン、とても熱いから気をつけてね。","note":"お湯が沸騰する音に由来し、最も熱い状態を「ちんちこちん」とも言います。"},
  {"id":"p23-2","word":"でら","reading":"でら","meaning":"めちゃくちゃ・非常に","regionId":"tokai_tosan","prefecture":"愛知県","subArea":"尾張（名古屋）地区","category":"expression","synonymGroup":"very","example":"この味噌カツ、でらうまいがや！","exampleMeaning":"この味噌カツ、めちゃくちゃ美味しいよ！","note":"「どえらい」が縮まった名古屋弁の代表格です。"},
  {"id":"p23-3","word":"ケッタ","reading":"けった","meaning":"自転車","regionId":"tokai_tosan","prefecture":"愛知県","subArea":"尾張（名古屋）地区","category":"daily","example":"駅までケッタで行けば10分で着くよ。","exampleMeaning":"駅まで自転車で行けば10分で着くよ。","note":"「蹴ったくりマシン（ケッタマシン）」が縮まった愛知・岐阜の定番語です。"},
  {"id":"p24-1","word":"やにこい","reading":"やにこい","meaning":"もろい・壊れやすい・大変だ","regionId":"kansai","prefecture":"三重県","subArea":"北勢・中勢（四日市・津）地区","category":"feeling","example":"この箱はやにこいから、そっと運んでね。","exampleMeaning":"この箱は壊れやすいから、そっと運んでね。","note":"三重県で幅広く使われ、文脈によって「大変・きつい」という意味にもなります。"},
  {"id":"p24-2","word":"ささって","reading":"ささって","meaning":"しあさって（明々後日）","regionId":"kansai","prefecture":"三重県","subArea":"北勢・中勢（四日市・津）地区","category":"daily","example":"旅行の出発はささっての朝だよ。","exampleMeaning":"旅行の出発はしあさっての朝だよ。","note":"東海〜三重の一部では「あさって」の次の日を「ささって」と呼びます。"},
  {"id":"p24-3","word":"〜やんか","reading":"やんか","meaning":"〜じゃないか（親しい念押し）","regionId":"kansai","prefecture":"三重県","subArea":"伊賀地区","category":"expression","example":"それ、昨日も話したやんか。","exampleMeaning":"それ、昨日も話したじゃないか。","note":"関西寄りのイントネーションと語尾が三重県の魅力です。"},
  {"id":"p25-1","word":"おいね","reading":"おいね","meaning":"そうだね・はい（相づち）","regionId":"kansai","prefecture":"滋賀県","subArea":"湖東（彦根・東近江）地区","category":"greeting","synonymGroup":"thats_right","example":"「琵琶湖の風は気持ちいいね」「おいね、涼しいわ。」","exampleMeaning":"「琵琶湖の風は気持ちいいね」「そうだね、涼しいよ。」","note":"近江弁（滋賀）の穏やかな返事・相づちの言葉です。"},
  {"id":"p25-2","word":"ぎょうさん","reading":"ぎょうさん","meaning":"たくさん・大勢","regionId":"kansai","prefecture":"滋賀県","subArea":"湖東（彦根・東近江）地区","category":"expression","example":"お祭りに人がぎょうさん集まっていたよ。","exampleMeaning":"お祭りに人がたくさん集まっていたよ。","note":"「仰山（ぎょうさん）」と書き、滋賀や関西圏で幅広く使われます。"},
  {"id":"p25-3","word":"きばる","reading":"きばる","meaning":"奮発する・気合を入れて頑張る","regionId":"kansai","prefecture":"滋賀県","subArea":"湖東（彦根・東近江）地区","category":"action","synonymGroup":"try_hard","example":"お祝いだから、今日はちょっといいお肉をきばったよ。","exampleMeaning":"お祝いだから、今日はちょっといいお肉を奮発したよ。","note":"近江商人の文化にも通じる、思い切って頑張る・奮発するという表現です。"},
  {"id":"p26-1","word":"おおきに","reading":"おおきに","meaning":"ありがとう（丁寧な感謝）","regionId":"kansai","prefecture":"京都府","subArea":"京都市内（洛中）地区","category":"greeting","synonymGroup":"thank_you","example":"いつもお越しいただいて、ほんまにおおきに。","exampleMeaning":"いつもお越しいただいて、本当にありがとうございます。","note":"「大きく（大変）ありがとう」が省略された、京都・大阪の代表的な挨拶です。"},
  {"id":"p26-2","word":"おいでやす","reading":"おいでやす","meaning":"いらっしゃいませ・ようこそ","regionId":"kansai","prefecture":"京都府","subArea":"京都市内（洛中）地区","category":"greeting","synonymGroup":"welcome","example":"おいでやす、ゆっくり見ていってくださいね。","exampleMeaning":"いらっしゃいませ、ゆっくり見ていってくださいね。","note":"京都のお店で初めてのお客様を迎えるときの柔らかな歓迎の言葉です。"},
  {"id":"p26-3","word":"はんなり","reading":"はんなり","meaning":"上品で明るく華やかな様子","regionId":"kansai","prefecture":"京都府","subArea":"京都市内（洛中）地区","category":"feeling","example":"春らしいはんなりした色の着物だね。","exampleMeaning":"春らしい上品で華やかな色の着物だね。","note":"「花なり」が語源と言われ、京都の美意識を象徴する言葉です。"},
  {"id":"p27-1","word":"なおす","reading":"なおす","meaning":"元の場所に片付ける・しまう","regionId":"kansai","prefecture":"大阪府","subArea":"大阪市内・摂津地区","category":"action","synonymGroup":"tidy","example":"読み終わった漫画は本棚になおしといて。","exampleMeaning":"読み終わった漫画は本棚にしまっておいて。","note":"乱れた状態を「正しい位置に直す＝片付ける」という意味で西日本広く使われます。"},
  {"id":"p27-2","word":"あかん","reading":"あかん","meaning":"ダメだ・いけない","regionId":"kansai","prefecture":"大阪府","subArea":"北河内・中河内地区","category":"expression","synonymGroup":"no_good","example":"そんなところで寝たら風邪ひくからあかんよ。","exampleMeaning":"そんなところで寝たら風邪をひくからダメだよ。","note":"「埒（らち）が明かぬ」の「あかぬ」が省略された言葉とされています。"},
  {"id":"p27-3","word":"せやねん","reading":"せやねん","meaning":"そうなんだよ・その通りだ","regionId":"kansai","prefecture":"大阪府","subArea":"大阪市内・摂津地区","category":"expression","synonymGroup":"thats_right","example":"「駅前に新しいパン屋できたらしいよ」「せやねん！」","exampleMeaning":"「駅前に新しいパン屋できたらしいよ」「そうなんだよ！」","note":"「そうやねん」が縮まった、大阪弁らしいテンポの良い相づちです。"},
  {"id":"p27-4","word":"ほな","reading":"ほな","meaning":"それでは・じゃあ","regionId":"kansai","prefecture":"大阪府","subArea":"大阪市内・摂津地区","category":"greeting","synonymGroup":"bye","example":"ほな、また来週の同じ時間に集まろうか。","exampleMeaning":"それでは、また来週の同じ時間に集まろうか。","note":"「それなら→そなら→ほな」と変化した、別れ際や話題転換の定番語です。"},
  {"id":"p28-1","word":"〜しとう","reading":"しとう","meaning":"〜している（進行・状態）","regionId":"kansai","prefecture":"兵庫県","subArea":"神戸・阪神地区","category":"expression","example":"あ、向こうで友達が手ぇ振っとうよ！","exampleMeaning":"あ、向こうで友達が手を振っているよ！","note":"神戸弁を特徴づける優しい響きの表現。「知っとう？（知ってる？）」のように使います。"},
  {"id":"p28-2","word":"ごっつい","reading":"ごっつい","meaning":"すごい・並外れて大きい","regionId":"kansai","prefecture":"兵庫県","subArea":"播磨（播州）地区","category":"feeling","synonymGroup":"very","example":"明石海峡大橋、近くで見るとごっつい迫力やな！","exampleMeaning":"明石海峡大橋、近くで見るとすごい迫力だな！","note":"播州や関西一円で使われる、迫力やスケールの大きさを表す言葉です。"},
  {"id":"p28-3","word":"べっちょない","reading":"べっちょない","meaning":"問題ない・大丈夫だよ","regionId":"kansai","prefecture":"兵庫県","subArea":"播磨（播州）地区","category":"greeting","synonymGroup":"no_problem","example":"「少し濡れちゃったけど大丈夫？」「べっちょないよ！」","exampleMeaning":"「少し濡れちゃったけど大丈夫？」「全然大丈夫だよ！」","note":"姫路など播州弁の代表格。「別条ない（異常なし）」が語源です。"},
  {"id":"p29-1","word":"〜さかい","reading":"さかい","meaning":"〜だから・〜なので（理由）","regionId":"kansai","prefecture":"奈良県","subArea":"北和（奈良・大和郡山）地区","category":"expression","synonymGroup":"because","example":"もう暗うなってきたさかい、早う帰ろう。","exampleMeaning":"もう暗くなってきたから、早く帰ろう。","note":"関西の伝統的な接続助詞で、奈良や年配の方の会話に美しい響きを残します。"},
  {"id":"p29-2","word":"こそばい","reading":"こそばい","meaning":"くすぐったい・照れくさい","regionId":"kansai","prefecture":"奈良県","subArea":"北和（奈良・大和郡山）地区","category":"feeling","example":"そんなに褒められると、なんだかこそばいわ。","exampleMeaning":"そんなに褒められると、なんだか照れくさいよ。","note":"身体的な感覚だけでなく、気恥ずかしい気持ちにも使われます。"},
  {"id":"p29-3","word":"さら","reading":"さら","meaning":"新品・まっさらなもの","regionId":"kansai","prefecture":"奈良県","subArea":"北和（奈良・大和郡山）地区","category":"daily","example":"入学式のためにさらの靴をおろしたよ。","exampleMeaning":"入学式のために新品の靴をおろしたよ。","note":"「まっさら」の「さら」。奈良・関西では新品を日常的に「さら」と呼びます。"},
  {"id":"p30-1","word":"もどかしい","reading":"もどかしい","meaning":"面倒くさい・じれったい","regionId":"kansai","prefecture":"和歌山県","subArea":"紀北（和歌山市・伊都）地区","category":"feeling","example":"細かいひもを解くのがもどかしいわ。","exampleMeaning":"細かいひもを解くのが面倒くさいよ。","note":"和歌山弁では「じれったい」に加えて「わずらわしい」というニュアンスでも使います。"},
  {"id":"p30-2","word":"つれもて","reading":"つれもて","meaning":"一緒に・連れ立って","regionId":"kansai","prefecture":"和歌山県","subArea":"紀北（和歌山市・伊都）地区","category":"action","example":"駅までつれもて行こらよ。","exampleMeaning":"駅まで一緒に行こうよ。","note":"「連れもって行こら（一緒に行こう）」は和歌山県民に親しまれる温かいフレーズです。"},
  {"id":"p30-3","word":"あが","reading":"あが","meaning":"私・自分","regionId":"kansai","prefecture":"和歌山県","subArea":"紀南（田辺・熊野・新宮）地区","category":"daily","example":"あがの番はまだかな？","exampleMeaning":"私の番はまだかな？","note":"古語の「吾（あ）」に由来する、和歌山の一部に残る歴史ある一人称です。"},
  {"id":"p31-1","word":"だらず","reading":"だらず","meaning":"おっちょこちょい・ばか者","regionId":"chugoku","prefecture":"鳥取県","subArea":"西部・西伯耆（米子・境港）地区","category":"feeling","synonymGroup":"fool","example":"鍵を家に忘れるなんて、ほんにだらずだなぁ。","exampleMeaning":"鍵を家に忘れるなんて、本当におっちょこちょいだなぁ。","note":"鳥取県西部（米子など）や島根東部で使われる、愛嬌のある言葉です。"},
  {"id":"p31-2","word":"がいな","reading":"がいな","meaning":"大きい・すごい","regionId":"chugoku","prefecture":"鳥取県","subArea":"西部・西伯耆（米子・境港）地区","category":"feeling","synonymGroup":"very","example":"鳥取砂丘はがいなスケールでびっくりしたよ。","exampleMeaning":"鳥取砂丘はすごいスケールでびっくりしたよ。","note":"米子市の夏祭り「米子がいな祭」の名前にも使われています。"},
  {"id":"p31-3","word":"ばばちゃん","reading":"ばばちゃん","meaning":"おばあちゃん","regionId":"chugoku","prefecture":"鳥取県","subArea":"因幡（東部・鳥取市）地区","category":"daily","example":"夏休みはばばちゃんの家でスイカを食べたよ。","exampleMeaning":"夏休みはおばあちゃんの家でスイカを食べたよ。","note":"鳥取では「タナカゲンゲ」という深海魚の愛称としても有名です。"},
  {"id":"p32-1","word":"だんだん","reading":"だんだん","meaning":"ありがとう（感謝）","regionId":"chugoku","prefecture":"島根県","subArea":"出雲（東部）地区","category":"greeting","synonymGroup":"thank_you","example":"いつも親切にしてくれて、本当にだんだん。","exampleMeaning":"いつも親切にしてくれて、本当にありがとう。","note":"出雲地方を代表する感謝の挨拶。「重ね重ねありがとう」の意味が込められています。"},
  {"id":"p32-2","word":"ばんじまして","reading":"ばんじまして","meaning":"こんばんは（夕方の挨拶）","regionId":"chugoku","prefecture":"島根県","subArea":"出雲（東部）地区","category":"greeting","example":"ばんじまして、今夜は少し冷えますね。","exampleMeaning":"こんばんは、今夜は少し冷えますね。","note":"「晩になりまして」が変化した、島根の風情ある夕暮れの挨拶です。"},
  {"id":"p32-3","word":"ちょんぼし","reading":"ちょんぼし","meaning":"ほんの少しだけ","regionId":"chugoku","prefecture":"島根県","subArea":"出雲（東部）地区","category":"expression","synonymGroup":"a_little","example":"お醤油をちょんぼし垂らすと美味しいよ。","exampleMeaning":"お醤油をほんの少しだけ垂らすと美味しいよ。","note":"出雲弁らしい柔らかい響きを持つ、少量を表す副詞です。"},
  {"id":"p33-1","word":"ぼっけぇ","reading":"ぼっけぇ","meaning":"すごく・ものすごく","regionId":"chugoku","prefecture":"岡山県","subArea":"備前（岡山市・南部）地区","category":"expression","synonymGroup":"very","example":"この白桃、ぼっけぇ甘いじゃが！","exampleMeaning":"この白桃、ものすごく甘いよ！","note":"岡山弁を代表する強調表現。地域によって「でぇれぇ」「もんげぇ」とも言います。"},
  {"id":"p33-2","word":"みやすい","reading":"みやすい","meaning":"簡単だ・たやすい","regionId":"chugoku","prefecture":"岡山県","subArea":"備前（岡山市・南部）地区","category":"feeling","example":"このアプリ、ボタンが大きくて操作がみやすいね。","exampleMeaning":"このアプリ、ボタンが大きくて操作が簡単だね。","note":"「見やすい＝分かりやすくて簡単」から来た、岡山・広島で定番の形容詞です。"},
  {"id":"p33-3","word":"おえりゃあせん","reading":"おえりゃあせん","meaning":"ダメだ・どうしようもない","regionId":"chugoku","prefecture":"岡山県","subArea":"備中（倉敷・西部）地区","category":"expression","synonymGroup":"no_good","example":"こんなに雨が降ったら、遠足はおえりゃあせんな。","exampleMeaning":"こんなに雨が降ったら、遠足はダメだなぁ。","note":"「終える（やり遂げる）」の打ち消しから来た岡山弁の力強い表現です。"},
  {"id":"p34-1","word":"たいぎい","reading":"たいぎい","meaning":"面倒だ・だるい","regionId":"chugoku","prefecture":"広島県","subArea":"安芸（広島市・西部）地区","category":"feeling","synonymGroup":"tired","example":"今日は暑すぎて、外に出るのがたいぎいなぁ。","exampleMeaning":"今日は暑すぎて、外に出るのが面倒だなぁ。","note":"漢字では「大儀い」。体や気持ちが重くおっくうなときに頻繁に使います。"},
  {"id":"p34-2","word":"たう","reading":"たう","meaning":"高い所などに手が届く","regionId":"chugoku","prefecture":"広島県","subArea":"安芸（広島市・西部）地区","category":"action","example":"棚の一番上にあるお皿、背伸びしてもたわんわ。","exampleMeaning":"棚の一番上にあるお皿、背伸びしても届かないよ。","note":"否定形の「たわん（届かない）」の形で日常的によく使われる古語由来の動詞です。"},
  {"id":"p34-3","word":"じゃけぇ","reading":"じゃけぇ","meaning":"〜だから・〜なので（理由）","regionId":"chugoku","prefecture":"広島県","subArea":"安芸（広島市・西部）地区","category":"expression","synonymGroup":"because","example":"今日は早く帰らんといけんじゃけぇ、先に出るね。","exampleMeaning":"今日は早く帰らないといけないから、先に出るね。","note":"断定の「じゃ」＋理由の「けぇ」からなる、広島弁を象徴する語尾です。"},
  {"id":"p35-1","word":"ぶち","reading":"ぶち","meaning":"とても・すごく","regionId":"chugoku","prefecture":"山口県","subArea":"周防中部（山口・防府・周南）地区","category":"expression","synonymGroup":"very","example":"下関のふぐ刺し、ぶち美味しいけぇ食べてみんさい。","exampleMeaning":"下関のふぐ刺し、すごく美味しいから食べてみて。","note":"山口県や広島県西部で最もよく使われる強調の副詞です。"},
  {"id":"p35-2","word":"〜ちょる","reading":"ちょる","meaning":"〜している（進行・状態）","regionId":"chugoku","prefecture":"山口県","subArea":"長門西部（下関・宇部）地区","category":"expression","example":"もう準備はできちょるから、いつでも出発できるよ。","exampleMeaning":"もう準備はできているから、いつでも出発できるよ。","note":"山口県の公式PRキャラクター「ちょるる」の名前の由来にもなっています。"},
  {"id":"p35-3","word":"ほいじゃけぇ","reading":"ほいじゃけぇ","meaning":"それだから・だからね","regionId":"chugoku","prefecture":"山口県","subArea":"周防東部（岩国・柳井）地区","category":"expression","example":"ほいじゃけぇ、傘を持って行きんさいって言ったのに。","exampleMeaning":"だからね、傘を持って行きなさいって言ったのに。","note":"「それだから」が山口弁らしく変化した接続表現です。"},
  {"id":"p36-1","word":"あるでないで","reading":"あるでないで","meaning":"あるじゃないか！","regionId":"shikoku","prefecture":"徳島県","subArea":"北部・吉野川（阿波）地区","category":"expression","example":"探してた鍵、机の上にあるでないで！","exampleMeaning":"探していた鍵、机の上にあるじゃないか！","note":"阿波弁を代表するリズム感のある表現。語尾の「〜でないで」が特徴です。"},
  {"id":"p36-2","word":"ほなけん","reading":"ほなけん","meaning":"それだから・なので","regionId":"shikoku","prefecture":"徳島県","subArea":"北部・吉野川（阿波）地区","category":"expression","synonymGroup":"because","example":"ほなけん、早めに出発したほうがええよ。","exampleMeaning":"それだから、早めに出発したほうがいいよ。","note":"関西の「ほな」と四国の「けん」が結びついた徳島ならではの接続詞です。"},
  {"id":"p36-3","word":"せこい","reading":"せこい","meaning":"息苦しい・体がしんどい","regionId":"shikoku","prefecture":"徳島県","subArea":"西部・山間（祖谷）地区","category":"feeling","synonymGroup":"tired","example":"階段を一気に駆け上がったら、ちょっとせこいわ。","exampleMeaning":"階段を一気に駆け上がったら、ちょっと息苦しくてしんどいよ。","note":"「ケチ」ではなく「苦しい・疲れた」という意味で四国や中部の一部で使われます。"},
  {"id":"p37-1","word":"むつごい","reading":"むつごい","meaning":"料理の味が濃くてしつこい","regionId":"shikoku","prefecture":"香川県","subArea":"東讃・高松地区","category":"feeling","example":"このお肉、脂が乗ってるけど少しむつごいかも。","exampleMeaning":"このお肉、脂が乗っているけれど少し脂っこくてくどいかも。","note":"こってりして胃にもたれる感覚を端的に表す讃岐・四国の味覚表現です。"},
  {"id":"p37-2","word":"なんがでっきょんな","reading":"なんがでっきょんな","meaning":"元気にしてる？何してるの？","regionId":"shikoku","prefecture":"香川県","subArea":"東讃・高松地区","category":"greeting","synonymGroup":"how_are_you","example":"おー久しぶり！最近なんがでっきょんな？","exampleMeaning":"おー久しぶり！最近元気に何してるの？","note":"讃岐弁の親しみやすい挨拶。「何ができているのか」が元になっています。"},
  {"id":"p37-3","word":"おとっちゃま","reading":"おとっちゃま","meaning":"怖がり・臆病な人","regionId":"shikoku","prefecture":"香川県","subArea":"西讃・丸亀地区","category":"feeling","example":"お化け屋敷の前で固まるなんて、おとっちゃまやな。","exampleMeaning":"お化け屋敷の前で固まるなんて、怖がりだな。","note":"「おどろき（驚き）」に由来するとされる香川の愛嬌ある方言です。"},
  {"id":"p38-1","word":"まける","reading":"まける","meaning":"コップなどの水がこぼれる","regionId":"shikoku","prefecture":"愛媛県","subArea":"東予（今治・新居浜）地区","category":"action","example":"お茶を入れすぎたから、気をつけないとまけるよ！","exampleMeaning":"お茶を入れすぎたから、気をつけないとこぼれるよ！","note":"「撒（ま）く」の自動詞形。容器から水などがこぼれ落ちる様子を指します。"},
  {"id":"p38-2","word":"かまん","reading":"かまん","meaning":"構わない・大丈夫だよ","regionId":"shikoku","prefecture":"愛媛県","subArea":"中予（松山）地区","category":"expression","synonymGroup":"no_problem","example":"「この席に座ってもいい？」「うん、かまんよ！」","exampleMeaning":"「この席に座ってもいい？」「うん、構わないよ！」","note":"「構わぬ」が短くなった伊予弁の優しい返事です。"},
  {"id":"p38-3","word":"がいや","reading":"がいや","meaning":"すごい・並外れている","regionId":"shikoku","prefecture":"愛媛県","subArea":"南予（宇和島・八幡浜）地区","category":"feeling","synonymGroup":"very","example":"宇和島の鯛めし、がいや美味しかったけん！","exampleMeaning":"宇和島の鯛めし、すごく美味しかったよ！","note":"愛媛県南予地方で使われ、宇和島の夏祭り「うわじま牛鬼まつり（ガイヤカーニバル）」でも知られます。"},
  {"id":"p39-1","word":"こじゃんと","reading":"こじゃんと","meaning":"思いっきり・たっぷりと","regionId":"shikoku","prefecture":"高知県","subArea":"中央・土佐（高知市）地区","category":"expression","example":"土佐の美味しい鰹をこじゃんと食べていってね。","exampleMeaning":"土佐の美味しい鰹をたっぷりと食べていってね。","note":"土佐弁を代表する副詞で、豪快さや歓迎の気持ちを伝えるときにぴったりです。"},
  {"id":"p39-2","word":"たっすい","reading":"たっすい","meaning":"物足りない・頼りない・味が薄い","regionId":"shikoku","prefecture":"高知県","subArea":"中央・土佐（高知市）地区","category":"feeling","example":"もう少し塩を足さないと、ちょっとたっすいね。","exampleMeaning":"もう少し塩を足さないと、ちょっと物足りないね。","note":"「たるい・薄い」が合わさったような、土佐弁ならではの鋭い感覚語です。"},
  {"id":"p39-3","word":"まっこと","reading":"まっこと","meaning":"本当に・誠に","regionId":"shikoku","prefecture":"高知県","subArea":"中央・土佐（高知市）地区","category":"expression","example":"四万十川の夕日はまっこときれいやきね。","exampleMeaning":"四万十川の夕日は本当にきれいだからね。","note":"坂本龍馬の手紙やドラマでもおなじみの、誠実さが伝わる土佐弁です。"},
  {"id":"p40-1","word":"はわく","reading":"はわく","meaning":"ほうきで床を掃く","regionId":"kyushu","prefecture":"福岡県","subArea":"福岡・博多（筑前）地区","category":"action","example":"玄関に落ち葉がたまってるから、ほうきではわいといて。","exampleMeaning":"玄関に落ち葉がたまっているから、ほうきで掃いておいて。","note":"九州北部では標準語と思って使っている人も多い日常動詞です。"},
  {"id":"p40-2","word":"ばり","reading":"ばり","meaning":"とても・すごく","regionId":"kyushu","prefecture":"福岡県","subArea":"福岡・博多（筑前）地区","category":"expression","synonymGroup":"very","example":"この豚骨ラーメン、ばりうまかばい！","exampleMeaning":"この豚骨ラーメン、すごく美味しいよ！","note":"博多弁を代表する強調語。若者を中心に全国にも広がりました。"},
  {"id":"p40-3","word":"からう","reading":"からう","meaning":"荷物やリュックを背負う","regionId":"kyushu","prefecture":"福岡県","subArea":"福岡・博多（筑前）地区","category":"action","synonymGroup":"carry","example":"小学生たちが大きなランドセルをからって登校している。","exampleMeaning":"小学生たちが大きなランドセルを背負って登校している。","note":"九州全域で「ランドセルをからう」のように日常的に使われる古語由来の動詞です。"},
  {"id":"p40-4","word":"なんしよっと","reading":"なんしよっと","meaning":"何をしているの？","regionId":"kyushu","prefecture":"福岡県","subArea":"福岡・博多（筑前）地区","category":"greeting","example":"こんな時間に起きて、なんしよっと？","exampleMeaning":"こんな時間に起きて、何をしているの？","note":"博多弁の可愛らしい疑問表現。語尾の「〜と？」が親しみを感じさせます。"},
  {"id":"p41-1","word":"がばい","reading":"がばい","meaning":"とても・すごく","regionId":"kyushu","prefecture":"佐賀県","subArea":"佐賀・東部（肥前）地区","category":"expression","synonymGroup":"very","example":"バルーンフェスタの空はがばいきれいだったよ！","exampleMeaning":"バルーンフェスタの空はとてもきれいだったよ！","note":"小説『佐賀のがばいばあちゃん』で全国的に有名になった佐賀弁です。"},
  {"id":"p41-2","word":"よか","reading":"よか","meaning":"良い・構わない","regionId":"kyushu","prefecture":"佐賀県","subArea":"佐賀・東部（肥前）地区","category":"expression","synonymGroup":"no_problem","example":"「窓を開けてもいい？」「うん、よかよ！」","exampleMeaning":"「窓を開けてもいい？」「うん、構わないよ！」","note":"九州特有の「カ語尾（寒い→さむか、良い→よか）」の代表例です。"},
  {"id":"p41-3","word":"ふうけもん","reading":"ふうけもん","meaning":"おっちょこちょい・うっかり者","regionId":"kyushu","prefecture":"佐賀県","subArea":"佐賀・東部（肥前）地区","category":"feeling","synonymGroup":"fool","example":"財布を忘れて買い物に行くなんて、ふうけもんやね。","exampleMeaning":"財布を忘れて買い物に行くなんて、うっかり者だね。","note":"佐賀・九州北部でちょっと抜けたところがある人を指す言葉です。"},
  {"id":"p42-1","word":"なんぎ","reading":"なんぎ","meaning":"苦労すること・大変な思い","regionId":"kyushu","prefecture":"長崎県","subArea":"長崎市・西彼杵地区","category":"feeling","example":"坂道ばかり歩いてなんぎしたばい。","exampleMeaning":"坂道ばかり歩いて大変な思いをしたよ。","note":"漢字では「難儀」。坂の多い長崎の日常会話にもぴったりな言葉です。"},
  {"id":"p42-2","word":"よかばい","reading":"よかばい","meaning":"いいよ・大丈夫だよ","regionId":"kyushu","prefecture":"長崎県","subArea":"長崎市・西彼杵地区","category":"greeting","synonymGroup":"no_problem","example":"「写真撮ってもいいですか？」「うん、よかばい！」","exampleMeaning":"「写真撮ってもいいですか？」「うん、いいですよ！」","note":"「よか（良い）」＋「ばい（〜だよ）」の温かい長崎弁です。"},
  {"id":"p42-3","word":"さるく","reading":"さるく","meaning":"ぶらぶら歩き回る・散策する","regionId":"kyushu","prefecture":"長崎県","subArea":"長崎市・西彼杵地区","category":"action","example":"休日に長崎の街並みをのんびりさるいたよ。","exampleMeaning":"休日に長崎の街並みをのんびり散策したよ。","note":"長崎のまち歩き観光イベント「長崎さるく」の名前にも使われています。"},
  {"id":"p43-1","word":"むしゃんよか","reading":"むしゃんよか","meaning":"かっこいい・立派だ","regionId":"kyushu","prefecture":"熊本県","subArea":"熊本市・県央地区","category":"feeling","example":"熊本城の石垣、いつ見てもむしゃんよかばい！","exampleMeaning":"熊本城の石垣、いつ見てもかっこいいよ！","note":"「武者（むしゃ）のように良い」が語源とされる、熊本ならではの褒め言葉です。"},
  {"id":"p43-2","word":"あとぜき","reading":"あとぜき","meaning":"開けたドアを後ろ手で閉めること","regionId":"kyushu","prefecture":"熊本県","subArea":"熊本市・県央地区","category":"action","example":"寒いから、出入りしたらちゃんとあとぜきしてね。","exampleMeaning":"寒いから、出入りしたらちゃんとドアを閉めてね。","note":"熊本の公共施設や学校のドアには「あとぜき」と書かれた貼り紙がよく見られます。"},
  {"id":"p43-3","word":"たいぎゃ","reading":"たいぎゃ","meaning":"かなり・とても","regionId":"kyushu","prefecture":"熊本県","subArea":"熊本市・県央地区","category":"expression","synonymGroup":"very","example":"阿蘇の草原はたいぎゃ広かよ。","exampleMeaning":"阿蘇の草原はとても広いよ。","note":"「大概（たいがい）」が変化した熊本弁の強調表現です。"},
  {"id":"p44-1","word":"しんけん","reading":"しんけん","meaning":"本気で・すごく","regionId":"kyushu","prefecture":"大分県","subArea":"大分・別府（中央）地区","category":"expression","synonymGroup":"very","example":"別府の温泉、しんけん気持ちよかったわ！","exampleMeaning":"別府の温泉、すごく気持ちよかったよ！","note":"「真剣」がそのまま「とても・すごく」という副詞になった大分弁の代表格です。"},
  {"id":"p44-2","word":"よだきい","reading":"よだきい","meaning":"面倒くさい・おっくうだ","regionId":"kyushu","prefecture":"大分県","subArea":"県南・豊肥（佐伯・竹田）地区","category":"feeling","synonymGroup":"tired","example":"雨の日に買い物へ行くのはよだきいなぁ。","exampleMeaning":"雨の日に買い物へ行くのは面倒くさいなぁ。","note":"大分・宮崎で使われる、やる気が出ないときの定番の形容詞です。"},
  {"id":"p44-3","word":"なおす","reading":"なおす","meaning":"元の場所に片付ける（大分版）","regionId":"kyushu","prefecture":"大分県","subArea":"大分・別府（中央）地区","category":"action","synonymGroup":"tidy","example":"使ったはさみは引き出しになおいちょって。","exampleMeaning":"使ったはさみは引き出しにしまっておいて。","note":"大分県でも関西と同じく片付けることを「なおす」と言い、「〜ちょって」と組み合わせます。"},
  {"id":"p45-1","word":"てげ","reading":"てげ","meaning":"とても・すごく","regionId":"kyushu","prefecture":"宮崎県","subArea":"宮崎・県央地区","category":"expression","synonymGroup":"very","example":"宮崎の完熟マンゴー、てげうまいっちゃが！","exampleMeaning":"宮崎の完熟マンゴー、とても美味しいんだよ！","note":"「大概（たいがい）」が縮まった、宮崎弁で最もよく耳にする強調語です。"},
  {"id":"p45-2","word":"どげんかせんといかん","reading":"どげんかせんといかん","meaning":"何とかしないといけない","regionId":"kyushu","prefecture":"宮崎県","subArea":"宮崎・県央地区","category":"expression","example":"散らかった部屋を、休みのうちにどげんかせんといかん。","exampleMeaning":"散らかった部屋を、休みのうちに何とかしないといけない。","note":"「どげんか（何とか）」＋「せんといかん（しないとダメ）」からなる宮崎の有名フレーズです。"},
  {"id":"p45-3","word":"ひんだれた","reading":"ひんだれた","meaning":"くたくたに疲れた","regionId":"kyushu","prefecture":"宮崎県","subArea":"都城・諸県（旧薩摩領）地区","category":"feeling","synonymGroup":"tired","example":"一日中歩き回って、もうひんだれたわ。","exampleMeaning":"一日中歩き回って、もうくたくたに疲れたよ。","note":"体力が尽きてぐったりした様子を表す宮崎らしい動詞です。"},
  {"id":"p46-1","word":"わっぜ","reading":"わっぜ","meaning":"ものすごく・大変","regionId":"kyushu","prefecture":"鹿児島県","subArea":"薩摩地区","category":"expression","synonymGroup":"very","example":"今日の桜島、わっぜくっきり見えっど！","exampleMeaning":"今日の桜島、ものすごくくっきり見えるよ！","note":"薩摩弁の代表的な強調表現。「わっぜか」と言うこともあります。"},
  {"id":"p46-2","word":"きばれ","reading":"きばれ","meaning":"頑張れ！気合を入れろ！","regionId":"kyushu","prefecture":"鹿児島県","subArea":"薩摩地区","category":"greeting","synonymGroup":"try_hard","example":"明日の試験、最後まであきらめずにきばれよ！","exampleMeaning":"明日の試験、最後まであきらめずに頑張れよ！","note":"鹿児島で応援するときに力強くかける掛け声です。"},
  {"id":"p46-3","word":"おやっとさぁ","reading":"おやっとさぁ","meaning":"お疲れさま（労いの挨拶）","regionId":"kyushu","prefecture":"鹿児島県","subArea":"大隅地区","category":"greeting","example":"今日も一日お仕事おやっとさぁでした。","exampleMeaning":"今日も一日お仕事お疲れさまでした。","note":"鹿児島で最も温かい夕方の労いの挨拶。焼酎の銘柄名としても親しまれます。"},
  {"id":"p47-1","word":"ちゅら","reading":"ちゅら","meaning":"美しい・清らかだ","regionId":"ryukyu","prefecture":"沖縄県","subArea":"首里・那覇（本島南部）地区","category":"feeling","synonymGroup":"cute","example":"沖縄の海はいつ見ても本当にちゅらさんだね。","exampleMeaning":"沖縄の海はいつ見ても本当に美しいね。","note":"「清（きよ）ら」が琉球の音韻変化によって「ちゅら」になった言葉です。"},
  {"id":"p47-2","word":"なんくるないさ","reading":"なんくるないさ","meaning":"きっと大丈夫・何とかなるよ","regionId":"ryukyu","prefecture":"沖縄県","subArea":"首里・那覇（本島南部）地区","category":"expression","synonymGroup":"no_problem","example":"精一杯準備したんだから、あとはなんくるないさ。","exampleMeaning":"精一杯準備したんだから、あとはきっと大丈夫だよ。","note":"本来は「まくとぅそーけー なんくるないさ（正しいことをしていれば自然と道は開ける）」という前向きな格言の一部です。"},
  {"id":"p47-3","word":"めんそーれ","reading":"めんそーれ","meaning":"いらっしゃいませ・ようこそ","regionId":"ryukyu","prefecture":"沖縄県","subArea":"首里・那覇（本島南部）地区","category":"greeting","synonymGroup":"welcome","example":"めんそーれ！ゆっくりくつろいでくださいね。","exampleMeaning":"ようこそいらっしゃいました！ゆっくりくつろいでくださいね。","note":"沖縄の空港や商店などで歓迎の言葉として広く掲げられている温かみのある表現です。"},
  {"id":"p47-4","word":"にふぇーでーびる","reading":"にふぇーでーびる","meaning":"ありがとうございます（感謝）","regionId":"ryukyu","prefecture":"沖縄県","subArea":"首里・那覇（本島南部）地区","category":"greeting","synonymGroup":"thank_you","example":"いつも親切にしてくれて、にふぇーでーびる。","exampleMeaning":"いつも親切にしてくれて、ありがとうございます。","note":"「にふぇー（感謝）」＋「でーびる（〜でございます）」からなる沖縄本島の丁寧な感謝の挨拶です。"},
  {"id":"sa-01-1","word":"したっけ","reading":"したっけ","meaning":"そうしたら・それでは","regionId":"hokkaido","prefecture":"北海道","subArea":"道南（函館・松前）地区","category":"greeting","synonymGroup":"bye","example":"今日はここまで、したっけまた明日！","exampleMeaning":"今日はここまで、それではまた明日！","note":"会話のつなぎにも別れの挨拶にも使われる定番語です。"},
  {"id":"sa-01-2","word":"ちょす","reading":"ちょす","meaning":"いじる・からかう","regionId":"hokkaido","prefecture":"北海道","subArea":"道北（旭川・稚内）地区","category":"action","example":"猫が寝てるんだから、あんまりちょすなよ。","exampleMeaning":"猫が寝ているんだから、あまりいじるなよ。","note":"東北北部から北海道一円で使われる日常動詞です。"},
  {"id":"sa-01-3","word":"ぼっこ","reading":"ぼっこ","meaning":"木の棒・棒切れ","regionId":"hokkaido","prefecture":"北海道","subArea":"オホーツク（北見・網走）地区","category":"daily","example":"雪だるまの腕に丁度いいぼっこ見つけた。","exampleMeaning":"雪だるまの腕に丁度いい棒切れを見つけた。","note":"網走・北見などでも冬の遊びや庭仕事でよく出ます。"},
  {"id":"sa-01-4","word":"あずましい","reading":"あずましい","meaning":"居心地が良い・快適だ","regionId":"hokkaido","prefecture":"北海道","subArea":"オホーツク（北見・網走）地区","category":"feeling","example":"暖房がきいてて、この部屋ほんとあずましいね。","exampleMeaning":"暖房がきいていて、この部屋は本当に居心地が良いね。","note":"「心地よい」を表す北国ならではの温かい言葉です。"},
  {"id":"sa-01-5","word":"じょっぴん","reading":"じょっぴん","meaning":"鍵・戸締り","regionId":"hokkaido","prefecture":"北海道","subArea":"道東（十勝・釧路・根室）地区","category":"daily","example":"出かける前に玄関のじょっぴんかっておいてね。","exampleMeaning":"出かける前に玄関の鍵をかけておいてね。","note":"「じょっぴんかる（鍵をかける）」の形で使われます。"},
  {"id":"sa-01-6","word":"サビオ","reading":"さびお","meaning":"ばんそうこう","regionId":"hokkaido","prefecture":"北海道","subArea":"道東（十勝・釧路・根室）地区","category":"daily","example":"指をちょっと切ったから、サビオ貼っておこう。","exampleMeaning":"指を少し切ったから、ばんそうこうを貼っておこう。","note":"北海道全域でばんそうこうを指す定番の呼び方です。"},
  {"id":"sa-02-1","word":"わいは","reading":"わいは","meaning":"うわあ・びっくりした","regionId":"tohoku","prefecture":"青森県","subArea":"青森・東青地区","category":"expression","example":"わいは！こんなに雪が積もってるじゃ！","exampleMeaning":"うわあ！こんなに雪が積もっているよ！","note":"青森市周辺でも日常的によく飛び出す驚きの感嘆詞です。"},
  {"id":"sa-02-2","word":"まんず","reading":"まんず","meaning":"まず・とりあえず","regionId":"tohoku","prefecture":"青森県","subArea":"青森・東青地区","category":"expression","example":"寒い中ご苦労様、まんず中へ入ってけへ。","exampleMeaning":"寒い中ご苦労様、とりあえず中へ入ってください。","note":"青森湾岸から東北一帯で相手をねぎらうときに添えます。"},
  {"id":"sa-02-3","word":"せばね","reading":"せばね","meaning":"それではまたね","regionId":"tohoku","prefecture":"青森県","subArea":"南部地区","category":"greeting","synonymGroup":"bye","example":"気をつけて帰ってね、せばね！","exampleMeaning":"気をつけて帰ってね、それではまたね！","note":"南部・津軽双方で親しまれる「それではね」の挨拶です。"},
  {"id":"sa-02-4","word":"おしょす","reading":"おしょす","meaning":"恥ずかしい・照れくさい","regionId":"tohoku","prefecture":"青森県","subArea":"南部地区","category":"feeling","example":"そんな褒められるとおしょすなぁ。","exampleMeaning":"そんなに褒められると照れくさいなぁ。","note":"南部藩領（青森東部〜岩手北部）でよく使われます。"},
  {"id":"sa-02-5","word":"わいさ","reading":"わいさ","meaning":"大変だ・面倒だ","regionId":"tohoku","prefecture":"青森県","subArea":"下北地区","category":"feeling","example":"大雪で道路が埋まってわいさだなぁ。","exampleMeaning":"大雪で道路が埋まって大変だなぁ。","note":"下北半島周辺で困難や煩わしさを表すときに使われます。"},
  {"id":"sa-02-6","word":"けやぐ","reading":"けやぐ","meaning":"親友・仲の良い友達","regionId":"tohoku","prefecture":"青森県","subArea":"下北地区","category":"daily","example":"休みの日に昔からのけやぐと釣りにいく。","exampleMeaning":"休みの日に昔からの親友と釣りに行く。","note":"契約（けいやく）が転じたとされる大切な仲間を指す語です。"},
  {"id":"sa-03-1","word":"まめでら","reading":"まめでら","meaning":"お元気ですか・元気です","regionId":"tohoku","prefecture":"岩手県","subArea":"県北（二戸・久慈）地区","category":"greeting","synonymGroup":"how_are_you","example":"お久しぶり、最近まめでらが？","exampleMeaning":"お久しぶり、最近お元気ですか？","note":"二戸など旧南部領北部で健康を気遣う挨拶です。"},
  {"id":"sa-03-2","word":"すけ","reading":"すけ","meaning":"だから・〜なので","regionId":"tohoku","prefecture":"岩手県","subArea":"県北（二戸・久慈）地区","category":"expression","synonymGroup":"because","example":"雪が降ってきたすけ、早ぐ帰ろ。","exampleMeaning":"雪が降ってきたから、早く帰ろう。","note":"北奥羽南部領で使われる理由の接続助詞です。"},
  {"id":"sa-03-3","word":"はらくっち","reading":"はらくっち","meaning":"おなかいっぱい・満腹だ","regionId":"tohoku","prefecture":"岩手県","subArea":"沿岸・三陸地区","category":"feeling","example":"新鮮なウニ丼を食べて、もうはらくっちだ！","exampleMeaning":"新鮮なウニ丼を食べて、もうおなかいっぱいだ！","note":"「腹くちい（満腹）」から来た三陸・岩手の日常表現です。"},
  {"id":"sa-03-4","word":"おしょす","reading":"おしょす","meaning":"恥ずかしい","regionId":"tohoku","prefecture":"岩手県","subArea":"県南（旧伊達領）地区","category":"feeling","example":"人前に立つのはいくつになってもおしょすね。","exampleMeaning":"人前に立つのはいくつになっても恥ずかしいね。","note":"「笑止」が語源の、東北太平洋側で親しまれる表現です。"},
  {"id":"sa-03-5","word":"〜っちゃ","reading":"っちゃ","meaning":"〜だよ・〜なんだよ","regionId":"tohoku","prefecture":"岩手県","subArea":"県南（旧伊達領）地区","category":"expression","example":"このりんご、甘くてほんとにうまいっちゃ。","exampleMeaning":"このりんご、甘くて本当に美味しいんだよ。","note":"一関・奥州など旧仙台藩領でよく聞かれる語尾です。"},
  {"id":"sa-04-1","word":"おばんです","reading":"おばんです","meaning":"こんばんは","regionId":"tohoku","prefecture":"宮城県","subArea":"県北（登米・栗原）地区","category":"greeting","example":"おばんです、今夜は冷えますね。","exampleMeaning":"こんばんは、今夜は冷えますね。","note":"登米・栗原をはじめ東北全域の夕方の挨拶です。"},
  {"id":"sa-04-2","word":"ほでなす","reading":"ほでなす","meaning":"抜け作・うっかり者","regionId":"tohoku","prefecture":"宮城県","subArea":"県北（登米・栗原）地区","category":"feeling","synonymGroup":"fool","example":"傘をまた置いてきたのか、ほでなすだなぁ。","exampleMeaning":"傘をまた置いてきたのか、うっかり者だなぁ。","note":"「秀（ほ）で無し」に由来する愛嬌のある叱り言葉です。"},
  {"id":"sa-04-3","word":"がっぱり","reading":"がっぱり","meaning":"とてもたくさん・ごっそり","regionId":"tohoku","prefecture":"宮城県","subArea":"三陸沿岸（石巻・気仙沼）地区","category":"expression","example":"今朝は魚ががっぱり揚がったぞ！","exampleMeaning":"今朝は魚がとてもたくさん水揚げされたぞ！","note":"漁港の街・石巻や気仙沼で活気とともに使われます。"},
  {"id":"sa-04-4","word":"むっつり","reading":"むっつり","meaning":"ぎっしり・たくさん詰まった","regionId":"tohoku","prefecture":"宮城県","subArea":"三陸沿岸（石巻・気仙沼）地区","category":"feeling","example":"籠の中にカキがむっつり入ってる。","exampleMeaning":"籠の中にカキがぎっしり入っている。","note":"浜の作業場などで量が多い様子を表す言い方です。"},
  {"id":"sa-04-5","word":"ごせっぱら","reading":"ごせっぱら","meaning":"腹が立つこと・立腹","regionId":"tohoku","prefecture":"宮城県","subArea":"県南（白石・角田）地区","category":"feeling","synonymGroup":"angry","example":"約束を忘れられて、ごせっぱらが焼ける。","exampleMeaning":"約束を忘れられて、とても腹が立つ。","note":"白石・仙南や福島県境にかけてよく聞かれる感情表現です。"},
  {"id":"sa-04-6","word":"いきなり","reading":"いきなり","meaning":"とても・すごく","regionId":"tohoku","prefecture":"宮城県","subArea":"県南（白石・角田）地区","category":"expression","synonymGroup":"very","example":"今日の白石温麺、いきなりうまいな！","exampleMeaning":"今日の白石温麺、とても美味しいな！","note":"宮城では「急に」ではなく「すごく」の強調で使います。"},
  {"id":"sa-05-1","word":"へばな","reading":"へばな","meaning":"それではまたね","regionId":"tohoku","prefecture":"秋田県","subArea":"県北（能代・大館）地区","category":"greeting","synonymGroup":"bye","example":"今日は楽しかった、へばな！","exampleMeaning":"今日は楽しかった、またね！","note":"米代川流域や能代・大館でも親しまれる別れの挨拶です。"},
  {"id":"sa-05-2","word":"ちょす","reading":"ちょす","meaning":"触る・いじる","regionId":"tohoku","prefecture":"秋田県","subArea":"県北（能代・大館）地区","category":"action","example":"まだ熱いから鍋をちょすなよ。","exampleMeaning":"まだ熱いから鍋を触るなよ。","note":"子どもへの注意などで頻繁に使われる秋田の定番語です。"},
  {"id":"sa-05-3","word":"まめでら","reading":"まめでら","meaning":"お元気ですか","regionId":"tohoku","prefecture":"秋田県","subArea":"鹿角（旧南部領）地区","category":"greeting","synonymGroup":"how_are_you","example":"ご無沙汰だね、家族みんなまめでらが？","exampleMeaning":"ご無沙汰だね、家族みんなお元気ですか？","note":"鹿角地域では旧南部藩共通の挨拶が今も親しまれます。"},
  {"id":"sa-05-4","word":"おしょす","reading":"おしょす","meaning":"恥ずかしい","regionId":"tohoku","prefecture":"秋田県","subArea":"鹿角（旧南部領）地区","category":"feeling","example":"写真撮られるのは少しおしょす。","exampleMeaning":"写真を撮られるのは少し恥ずかしい。","note":"盛岡や八戸と同じ語調で鹿角でもよく使われます。"},
  {"id":"sa-05-5","word":"けろ","reading":"けろ","meaning":"ください・ちょうだい","regionId":"tohoku","prefecture":"秋田県","subArea":"県南（横手・雄勝）地区","category":"expression","example":"その横手やきそば、もう一皿けろ。","exampleMeaning":"その横手やきそば、もう一皿ちょうだい。","note":"東北各地で使われる温かな依頼表現「くれろ」の変化です。"},
  {"id":"sa-06-1","word":"けろ","reading":"けろ","meaning":"ください・〜して","regionId":"tohoku","prefecture":"山形県","subArea":"村山（山形・天童）地区","category":"expression","example":"お醤油、こっちへ取ってけろ。","exampleMeaning":"お醤油、こちらへ取ってくれ。","note":"村山地域の家族間の会話に欠かせない依頼表現です。"},
  {"id":"sa-06-2","word":"あがらっしゃい","reading":"あがらっしゃい","meaning":"家に上がってください","regionId":"tohoku","prefecture":"山形県","subArea":"最上（新庄）地区","category":"greeting","synonymGroup":"welcome","example":"寒いから、遠慮せずあがらっしゃい。","exampleMeaning":"寒いから、遠慮せず家にお上がりください。","note":"新庄・最上で来客を温かく迎え入れる挨拶です。"},
  {"id":"sa-06-3","word":"めごい","reading":"めごい","meaning":"かわいい・愛おしい","regionId":"tohoku","prefecture":"山形県","subArea":"最上（新庄）地区","category":"feeling","synonymGroup":"cute","example":"孫の笑顔はほんとにめごいなぁ。","exampleMeaning":"孫の笑顔は本当にかわいいなぁ。","note":"最上地域では「めんこい」が「めごい」と柔らかく響きます。"},
  {"id":"sa-06-4","word":"のめしこき","reading":"のめしこき","meaning":"怠け者・面倒くさがり","regionId":"tohoku","prefecture":"山形県","subArea":"庄内地区","category":"feeling","example":"宿題を後回しにするのめしこきだね。","exampleMeaning":"宿題を後回しにする怠け者だね。","note":"庄内から新潟にかけてよく使われるユーモラスな言葉です。"},
  {"id":"sa-06-5","word":"おだつ","reading":"おだつ","meaning":"ふざける・調子に乗る","regionId":"tohoku","prefecture":"山形県","subArea":"置賜地区","category":"action","example":"お客さんの前でいつまでもおだつな。","exampleMeaning":"お客さんの前でいつまでもふざけるな。","note":"置賜から宮城・福島にかけて子どもをたしなめる際に使われます。"},
  {"id":"sa-07-1","word":"さすけねぇ","reading":"さすけねぇ","meaning":"大丈夫・問題ない","regionId":"tohoku","prefecture":"福島県","subArea":"県南・白河地区","category":"greeting","synonymGroup":"no_problem","example":"それくらいならさすけねぇよ。","exampleMeaning":"それくらいなら大丈夫だよ。","note":"白河・県南でも幅広く使われる優しい言葉です。"},
  {"id":"sa-07-2","word":"いがっぺ","reading":"いがっぺ","meaning":"いいだろう・大丈夫だろう","regionId":"tohoku","prefecture":"福島県","subArea":"県南・白河地区","category":"expression","example":"天気もいいし、今日出かけた方がいがっぺ。","exampleMeaning":"天気もいいし、今日出かけた方がいいだろう。","note":"北関東の「いいっぺ」と連続する白河らしい同意表現です。"},
  {"id":"sa-07-3","word":"やんだ","reading":"やんだ","meaning":"いやだ・嫌いだ","regionId":"tohoku","prefecture":"福島県","subArea":"会津地区","category":"feeling","example":"こんな朝早く起きるのはやんだなぁ。","exampleMeaning":"こんな朝早く起きるのは嫌だなぁ。","note":"会津弁で「いやだ」が縮まって「やんだ」と発音されます。"},
  {"id":"sa-07-4","word":"〜だべ","reading":"だべ","meaning":"〜だろう・〜だよね","regionId":"tohoku","prefecture":"福島県","subArea":"浜通り地区","category":"expression","synonymGroup":"probably","example":"いわきの海は冬でもおだやかだべ。","exampleMeaning":"いわきの海は冬でもおだやかだよね。","note":"浜通りから茨城北部にかけて日常的に使われる語尾です。"},
  {"id":"sa-07-5","word":"がっぱ","reading":"がっぱ","meaning":"とても・ものすごく","regionId":"tohoku","prefecture":"福島県","subArea":"浜通り地区","category":"expression","synonymGroup":"very","example":"このラーメン、がっぱうまいな！","exampleMeaning":"このラーメン、ものすごく美味しいな！","note":"浜通りなどで程度が大きいことを表す力強い言葉です。"},
  {"id":"sa-08-1","word":"〜だっぺ","reading":"だっぺ","meaning":"〜でしょう・〜だろう","regionId":"kanto","prefecture":"茨城県","subArea":"県北（日立・大子）地区","category":"expression","synonymGroup":"probably","example":"大子のリンゴは甘いんだっぺ？","exampleMeaning":"大子のリンゴは甘いんでしょう？","note":"県北から県内一円で使われる茨城の象徴的語尾です。"},
  {"id":"sa-08-2","word":"おっかねぇ","reading":"おっかねぇ","meaning":"怖い・恐ろしい","regionId":"kanto","prefecture":"茨城県","subArea":"県北（日立・大子）地区","category":"feeling","synonymGroup":"scary","example":"夜の山道は暗くておっかねぇな。","exampleMeaning":"夜の山道は暗くて怖いな。","note":"東北・北関東共通の感覚表現です。"},
  {"id":"sa-08-3","word":"あおなじみ","reading":"あおなじみ","meaning":"青あざ・打ち身","regionId":"kanto","prefecture":"茨城県","subArea":"鹿行（鹿嶋・潮来）地区","category":"daily","example":"机の角にぶつけてあおなじみできた。","exampleMeaning":"机の角にぶつけて青あざができた。","note":"鹿行から千葉北東部にかけて普通に使う日用語です。"},
  {"id":"sa-08-4","word":"おっぺす","reading":"おっぺす","meaning":"強く押す","regionId":"kanto","prefecture":"茨城県","subArea":"鹿行（鹿嶋・潮来）地区","category":"action","example":"箱がいっぱいだから上からおっぺして閉めよう。","exampleMeaning":"箱がいっぱいだから上から押して閉めよう。","note":"水郷エリアや千葉と共通して使われる動詞です。"},
  {"id":"sa-08-5","word":"ちっとべ","reading":"ちっとべ","meaning":"少しだけ","regionId":"kanto","prefecture":"茨城県","subArea":"県西・県南（つくば・古河）地区","category":"expression","synonymGroup":"a_little","example":"砂糖をちっとべ足すと美味しいよ。","exampleMeaning":"砂糖を少しだけ足すと美味しいよ。","note":"栃木・群馬との県境エリアでよく聞かれます。"},
  {"id":"sa-09-1","word":"〜だんべ","reading":"だんべ","meaning":"〜だろう・〜だよね","regionId":"kanto","prefecture":"栃木県","subArea":"県北（那須・日光）地区","category":"expression","synonymGroup":"probably","example":"那須の牧場は涼しいだんべ。","exampleMeaning":"那須の牧場は涼しいだろう。","note":"県北の高原エリアで自然に口から出る確認表現です。"},
  {"id":"sa-09-2","word":"そらっとぼけ","reading":"そらっとぼけ","meaning":"とぼけること・しらばっくれる","regionId":"kanto","prefecture":"栃木県","subArea":"県北（那須・日光）地区","category":"feeling","example":"自分のミスなのにそらっとぼけしてるよ。","exampleMeaning":"自分のミスなのにとぼけているよ。","note":"「空惚け」が強調された栃木・南東北の言い方です。"},
  {"id":"sa-09-3","word":"きない","reading":"きない","meaning":"来なさい・おいでよ","regionId":"kanto","prefecture":"栃木県","subArea":"県南（足利・栃木・小山）地区","category":"greeting","synonymGroup":"welcome","example":"暇ならうちへ遊びに来ない。","exampleMeaning":"暇ならうちへ遊びにおいでよ。","note":"「来（き）なさい」が縮まった親しみのある誘い方です。"},
  {"id":"sa-10-1","word":"〜だい","reading":"だい","meaning":"〜だよ・〜なの（語尾）","regionId":"kanto","prefecture":"群馬県","subArea":"西毛（高崎・富岡）地区","category":"expression","example":"それで大丈夫なんだいね。","exampleMeaning":"それで大丈夫なんだよね。","note":"高崎・富岡周辺の日常会話で頻繁に使われる語尾です。"},
  {"id":"sa-10-2","word":"もそっと","reading":"もそっと","meaning":"もう少し","regionId":"kanto","prefecture":"群馬県","subArea":"東毛（桐生・太田）地区","category":"expression","synonymGroup":"a_little","example":"もそっと待ってれば電車が来るよ。","exampleMeaning":"もう少し待っていれば電車が来るよ。","note":"桐生・足利など両毛エリアでよく使われます。"},
  {"id":"sa-10-3","word":"なっから","reading":"なっから","meaning":"とても・かなり","regionId":"kanto","prefecture":"群馬県","subArea":"東毛（桐生・太田）地区","category":"expression","synonymGroup":"very","example":"今日のうどん、なっからうまいね。","exampleMeaning":"今日のうどん、かなり美味しいね。","note":"「なかなか」が変化した上州弁の代表的な強調副詞です。"},
  {"id":"sa-10-4","word":"おっかない","reading":"おっかない","meaning":"怖い・恐ろしい","regionId":"kanto","prefecture":"群馬県","subArea":"吾妻・利根沼田地区","category":"feeling","synonymGroup":"scary","example":"冬の雪道は滑っておっかないね。","exampleMeaning":"冬の雪道は滑って怖いね。","note":"山間部の冬の運転や山歩きでよく使われる表現です。"},
  {"id":"sa-10-5","word":"ずく","reading":"ずく","meaning":"気力・根気","regionId":"kanto","prefecture":"群馬県","subArea":"吾妻・利根沼田地区","category":"feeling","example":"寒くて布団から出るずくがない。","exampleMeaning":"寒くて布団から出る気力がない。","note":"信州に隣接する吾妻地域でもよく通じる言葉です。"},
  {"id":"sa-11-1","word":"だんべぇ","reading":"だんべぇ","meaning":"〜だろう・〜だよね","regionId":"kanto","prefecture":"埼玉県","subArea":"秩父地区","category":"expression","synonymGroup":"probably","example":"秩父の夜祭は寒かっただんべぇ。","exampleMeaning":"秩父の夜祭は寒かっただろう。","note":"秩父盆地を象徴する語尾の一つです。"},
  {"id":"sa-11-2","word":"〜んべ","reading":"んべ","meaning":"〜しようよ・〜だろう","regionId":"kanto","prefecture":"埼玉県","subArea":"県北（熊谷・本庄）地区","category":"expression","example":"そろそろ昼飯でも食いに行くんべ。","exampleMeaning":"そろそろ昼食でも食べに行こうよ。","note":"熊谷・本庄から群馬境にかけて親しまれています。"},
  {"id":"sa-11-3","word":"ぼっこ","reading":"ぼっこ","meaning":"棒切れ・木の棒","regionId":"kanto","prefecture":"埼玉県","subArea":"県北（熊谷・本庄）地区","category":"daily","example":"庭に落ちてるぼっこを拾って片付けた。","exampleMeaning":"庭に落ちている棒切れを拾って片付けた。","note":"埼玉北部や北関東で棒状のものを指す身近な言葉です。"},
  {"id":"sa-11-4","word":"あじょ","reading":"あじょ","meaning":"どのように・どう","regionId":"kanto","prefecture":"埼玉県","subArea":"県東（春日部・行田）地区","category":"expression","example":"この機械はあじょ使うんだい？","exampleMeaning":"この機械はどう使うんだい？","note":"利根川沿いの県東部から千葉にかけて聞かれる古語的疑問詞です。"},
  {"id":"sa-11-5","word":"あおなじみ","reading":"あおなじみ","meaning":"青あざ","regionId":"kanto","prefecture":"埼玉県","subArea":"県東（春日部・行田）地区","category":"daily","example":"昨日つまずいて足にあおなじみができた。","exampleMeaning":"昨日つまずいて足に青あざができた。","note":"埼玉東部でも世代を問わず使われる表現です。"},
  {"id":"sa-12-1","word":"おっぺす","reading":"おっぺす","meaning":"押す・押し込む","regionId":"kanto","prefecture":"千葉県","subArea":"北西部・東葛飾地区","category":"action","example":"エレベーターの閉まるボタンおっぺして。","exampleMeaning":"エレベーターの閉まるボタンを押して。","note":"北西部から県全域でよく使われる定番動詞です。"},
  {"id":"sa-12-2","word":"〜だっぺ","reading":"だっぺ","meaning":"〜だろう・〜でしょう","regionId":"kanto","prefecture":"千葉県","subArea":"県央・千葉（上総北部）地区","category":"expression","synonymGroup":"probably","example":"今日は風が強いから気をつけるだっぺ。","exampleMeaning":"今日は風が強いから気をつけるだろう。","note":"千葉中央部で広く使われる親しみのある語尾です。"},
  {"id":"sa-12-3","word":"うっちゃる","reading":"うっちゃる","meaning":"捨てる・ほったらかす","regionId":"kanto","prefecture":"千葉県","subArea":"県央・千葉（上総北部）地区","category":"action","synonymGroup":"throw_away","example":"もう使わないならうっちゃっておきなよ。","exampleMeaning":"もう使わないなら捨てておきなよ。","note":"関東南部から房総にかけて広く通じる動詞です。"},
  {"id":"sa-12-4","word":"ぶっつかる","reading":"ぶっつかる","meaning":"勢いよくぶつかる","regionId":"kanto","prefecture":"千葉県","subArea":"九十九里・北東部地区","category":"action","example":"曲がり角で自転車とぶっつかりそうになった。","exampleMeaning":"曲がり角で自転車とぶつかりそうになった。","note":"九十九里周辺では「ぶっ〜」をつけた表現がよく出ます。"},
  {"id":"sa-12-5","word":"こわい","reading":"こわい","meaning":"疲れた・体がだるい","regionId":"kanto","prefecture":"千葉県","subArea":"房総南部地区","category":"feeling","synonymGroup":"tired","example":"畑仕事を一日やったら体がこわくなった。","exampleMeaning":"畑仕事を一日やったら体が疲れてだるくなった。","note":"房総南部では東北と同じく疲労を意味する古語が残っています。"},
  {"id":"sa-13-1","word":"〜ざます","reading":"ざます","meaning":"〜でございます","regionId":"kanto","prefecture":"東京都","subArea":"山の手（23区西部）地区","category":"expression","example":"あら、今日はとても良いお天気ざますね。","exampleMeaning":"あら、今日はとても良いお天気でございますね。","note":"明治・大正期の山の手言葉に由来する伝統的表現です。"},
  {"id":"sa-13-2","word":"ごきげんよう","reading":"ごきげんよう","meaning":"こんにちは・さようなら","regionId":"kanto","prefecture":"東京都","subArea":"山の手（23区西部）地区","category":"greeting","synonymGroup":"bye","example":"それでは皆様、ごきげんよう。","exampleMeaning":"それでは皆様、さようなら。","note":"山の手の学校や文化圏で受け継がれる上品な挨拶です。"},
  {"id":"sa-13-3","word":"〜だんべ","reading":"だんべ","meaning":"〜だろう","regionId":"kanto","prefecture":"東京都","subArea":"多摩（八王子・奥多摩）地区","category":"expression","synonymGroup":"probably","example":"高尾山は紅葉がきれいだんべな。","exampleMeaning":"高尾山は紅葉がきれいだろうな。","note":"多摩西部では隣接する神奈川・埼玉と共通の語尾が残ります。"},
  {"id":"sa-13-4","word":"おじゃりやれ","reading":"おじゃりやれ","meaning":"ようこそいらっしゃいませ","regionId":"kanto","prefecture":"東京都","subArea":"島嶼（伊豆・小笠原）地区","category":"greeting","synonymGroup":"welcome","example":"八丈島へおじゃりやれ、ゆっくりしていってね。","exampleMeaning":"八丈島へようこそいらっしゃいませ、ゆっくりしていってね。","note":"八丈方言を代表する温かな歓迎の挨拶です。"},
  {"id":"sa-13-5","word":"きょうけ","reading":"きょうけ","meaning":"かわいい・愛らしい","regionId":"kanto","prefecture":"東京都","subArea":"島嶼（伊豆・小笠原）地区","category":"feeling","synonymGroup":"cute","example":"この子猫、ほんとにきょうけなぁ。","exampleMeaning":"この子猫、本当にかわいいなぁ。","note":"伊豆諸島に伝わる上代東国語由来の表現です。"},
  {"id":"sa-14-1","word":"うっちゃる","reading":"うっちゃる","meaning":"捨てる・放っておく","regionId":"kanto","prefecture":"神奈川県","subArea":"横浜・川崎地区","category":"action","synonymGroup":"throw_away","example":"古新聞をいつまでも玄関にうっちゃらないで。","exampleMeaning":"古新聞をいつまでも玄関に放っておかないで。","note":"横浜の都市部でも家庭内で残る身近な関東語です。"},
  {"id":"sa-14-2","word":"ちょびちょび","reading":"ちょびちょび","meaning":"少しずつ","regionId":"kanto","prefecture":"神奈川県","subArea":"三浦半島（横須賀・鎌倉）地区","category":"expression","synonymGroup":"a_little","example":"おいしいお菓子をちょびちょび食べてる。","exampleMeaning":"おいしいお菓子を少しずつ食べている。","note":"三浦・湘南沿岸でもよく使われる副詞です。"},
  {"id":"sa-14-3","word":"おっかない","reading":"おっかない","meaning":"怖い・恐ろしい","regionId":"kanto","prefecture":"神奈川県","subArea":"三浦半島（横須賀・鎌倉）地区","category":"feeling","synonymGroup":"scary","example":"台風で波が高くておっかないね。","exampleMeaning":"台風で波が高くて怖いね。","note":"漁港や海岸沿いでも日常的に使う形容詞です。"},
  {"id":"sa-14-4","word":"〜ずら","reading":"ずら","meaning":"〜だろう","regionId":"kanto","prefecture":"神奈川県","subArea":"県西（小田原・足柄）地区","category":"expression","synonymGroup":"probably","example":"箱根の山の上はもう寒いずら。","exampleMeaning":"箱根の山の上はもう寒いだろう。","note":"伊豆・富士東部に接する足柄・小田原方面で聞かれます。"},
  {"id":"sa-14-5","word":"おだっくい","reading":"おだっくい","meaning":"お調子者・おしゃべり","regionId":"kanto","prefecture":"神奈川県","subArea":"県西（小田原・足柄）地区","category":"feeling","example":"あいつは昔からクラスのおだっくいだったよ。","exampleMeaning":"あいつは昔からクラスのお調子者だったよ。","note":"県西〜静岡県東部にかけて使われる個性的な言葉です。"},
  {"id":"sa-15-1","word":"ちょっくら","reading":"ちょっくら","meaning":"ちょっと・少し","regionId":"tokai_tosan","prefecture":"新潟県","subArea":"中越・長岡地区","category":"expression","synonymGroup":"a_little","example":"ちょっくら駅まで買い物に行ってくるね。","exampleMeaning":"ちょっと駅まで買い物に行ってくるね。","note":"長岡・中越周辺で気さくに出かける際によく添えます。"},
  {"id":"sa-15-2","word":"なんぎ","reading":"なんぎ","meaning":"大変・苦労する","regionId":"tokai_tosan","prefecture":"新潟県","subArea":"上越・糸魚川地区","category":"feeling","example":"大雪の朝は雪かきでほんとになんぎするわ。","exampleMeaning":"大雪の朝は雪かきで本当に苦労するよ。","note":"北陸に近い上越地域では「難儀」を日常語でよく使います。"},
  {"id":"sa-15-3","word":"だっちゃ","reading":"だっちゃ","meaning":"〜だよ・〜なんだよ","regionId":"tokai_tosan","prefecture":"新潟県","subArea":"佐渡地区","category":"expression","example":"佐渡の米はほんとにうまいだっちゃ。","exampleMeaning":"佐渡の米は本当に美味しいんだよ。","note":"佐渡島内で広く親しまれている特徴的な語尾です。"},
  {"id":"sa-15-4","word":"しょーしい","reading":"しょーしい","meaning":"恥ずかしい","regionId":"tokai_tosan","prefecture":"新潟県","subArea":"佐渡地区","category":"feeling","example":"人前で歌うのはしょーしいねぇ。","exampleMeaning":"人前で歌うのは恥ずかしいねぇ。","note":"佐渡でも京ことば由来の語彙とともに残る表現です。"},
  {"id":"sa-16-1","word":"〜ちゃ","reading":"ちゃ","meaning":"〜だよ・〜なんだよ","regionId":"hokuriku","prefecture":"富山県","subArea":"呉東（富山・新川）地区","category":"expression","example":"今日の立山連峰はきれいに見えとるちゃ！","exampleMeaning":"今日の立山連峰はきれいに見えているんだよ！","note":"富山弁を象徴する最も親しみやすい語尾です。"},
  {"id":"sa-16-2","word":"ちょっこし","reading":"ちょっこし","meaning":"少しだけ","regionId":"hokuriku","prefecture":"富山県","subArea":"呉西（高岡・射水）地区","category":"expression","synonymGroup":"a_little","example":"その漬物、ちょっこしもらえんけ？","exampleMeaning":"その漬物、少しだけもらえないか？","note":"高岡・射水エリアで量を控えて頼むときの表現です。"},
  {"id":"sa-16-3","word":"あんやと","reading":"あんやと","meaning":"ありがとう","regionId":"hokuriku","prefecture":"富山県","subArea":"砺波・五箇山地区","category":"greeting","synonymGroup":"thank_you","example":"わざわざ来てくれてあんやとね。","exampleMeaning":"わざわざ来てくれてありがとうね。","note":"五箇山・砺波から金沢方面にかけて使われる感謝の言葉です。"},
  {"id":"sa-16-4","word":"だら","reading":"だら","meaning":"ばか・うっかり者","regionId":"hokuriku","prefecture":"富山県","subArea":"砺波・五箇山地区","category":"feeling","synonymGroup":"fool","example":"傘をまた忘れたのか、このだら！","exampleMeaning":"傘をまた忘れたのか、このうっかり者！","note":"北陸一円で親しみを込めて使うこともある言葉です。"},
  {"id":"sa-17-1","word":"〜やぞね","reading":"やぞね","meaning":"〜なんだよ（念押し）","regionId":"hokuriku","prefecture":"石川県","subArea":"南加賀（小松・加賀）地区","category":"expression","example":"この道を行くと近道なんやぞね。","exampleMeaning":"この道を行くと近道なんだよ。","note":"小松・加賀など南加賀の柔らかな語尾表現です。"},
  {"id":"sa-17-2","word":"ちょっこし","reading":"ちょっこし","meaning":"少し・ちょっと","regionId":"hokuriku","prefecture":"石川県","subArea":"南加賀（小松・加賀）地区","category":"expression","synonymGroup":"a_little","example":"お茶でも飲んで、ちょっこし休んでいきまっし。","exampleMeaning":"お茶でも飲んで、少し休んでいきなさい。","note":"福井嶺北とも共通する優しい語感の副詞です。"},
  {"id":"sa-17-3","word":"きときと","reading":"きときと","meaning":"新鮮な・生き生きした","regionId":"hokuriku","prefecture":"石川県","subArea":"口能登（七尾・羽咋）地区","category":"feeling","example":"七尾湾で獲れたきときとのブリを買ってきた。","exampleMeaning":"七尾湾で獲れた新鮮なブリを買ってきた。","note":"能登半島から富山湾岸にかけて使われる食の誉め言葉です。"},
  {"id":"sa-17-4","word":"〜ま","reading":"ま","meaning":"〜しようよ・〜なさい","regionId":"hokuriku","prefecture":"石川県","subArea":"口能登（七尾・羽咋）地区","category":"expression","example":"そろそろ一緒に出かけま。","exampleMeaning":"そろそろ一緒に出かけようよ。","note":"能登弁の柔らかい勧誘・依頼を表す特徴的な語尾です。"},
  {"id":"sa-17-5","word":"あんやと","reading":"あんやと","meaning":"ありがとう","regionId":"hokuriku","prefecture":"石川県","subArea":"奥能登（輪島・珠洲）地区","category":"greeting","synonymGroup":"thank_you","example":"重たい荷物を持ってくれてあんやとね。","exampleMeaning":"重たい荷物を持ってくれてありがとうね。","note":"輪島・珠洲の家庭でも温かく交わされる感謝の挨拶です。"},
  {"id":"sa-18-1","word":"じゃみじゃみ","reading":"じゃみじゃみ","meaning":"テレビの砂嵐画面・しびれ","regionId":"hokuriku","prefecture":"福井県","subArea":"奥越（大野・勝山）地区","category":"daily","example":"雨が強くてテレビがじゃみじゃみになっとる。","exampleMeaning":"雨が強くてテレビの画面が乱れている。","note":"福井県内一円で通じるオノマトペ由来の面白い方言です。"},
  {"id":"sa-18-2","word":"〜さかい","reading":"さかい","meaning":"〜だから・〜なので","regionId":"hokuriku","prefecture":"福井県","subArea":"嶺南（若狭・敦賀）地区","category":"expression","synonymGroup":"because","example":"ここは風が強いさかい、上着を着ていき。","exampleMeaning":"ここは風が強いから、上着を着ていきな。","note":"敦賀・小浜など嶺南地域では近畿と同じ接続助詞を使います。"},
  {"id":"sa-18-3","word":"おおきに","reading":"おおきに","meaning":"ありがとう","regionId":"hokuriku","prefecture":"福井県","subArea":"嶺南（若狭・敦賀）地区","category":"greeting","synonymGroup":"thank_you","example":"いつも新鮮な魚を届けてくれておおきに。","exampleMeaning":"いつも新鮮な魚を届けてくれてありがとう。","note":"鯖街道を通じた京都との結びつきが言葉にも表れています。"},
  {"id":"sa-19-1","word":"ちょびちょび","reading":"ちょびちょび","meaning":"少しずつ・こまめに","regionId":"tokai_tosan","prefecture":"山梨県","subArea":"峡南・峡北（身延・北杜）地区","category":"expression","synonymGroup":"a_little","example":"お水をちょびちょび飲みながら歩こう。","exampleMeaning":"お水を少しずつ飲みながら歩こう。","note":"甲府盆地から峡南・峡北でもよく使われる表現です。"},
  {"id":"sa-19-2","word":"おっかない","reading":"おっかない","meaning":"怖い・恐ろしい","regionId":"tokai_tosan","prefecture":"山梨県","subArea":"峡南・峡北（身延・北杜）地区","category":"feeling","synonymGroup":"scary","example":"冬の八ヶ岳おろしは寒くておっかないね。","exampleMeaning":"冬の八ヶ岳おろしは寒くて怖いね。","note":"信州に隣接する県北や県南でよく聞かれます。"},
  {"id":"sa-19-3","word":"〜じゃん","reading":"じゃん","meaning":"〜じゃないか","regionId":"tokai_tosan","prefecture":"山梨県","subArea":"郡内（富士五湖・大月）地区","category":"expression","example":"今日の富士山、くっきり見えてきれいじゃん！","exampleMeaning":"今日の富士山、くっきり見えてきれいじゃないか！","note":"郡内地域から静岡・神奈川へ広がった語尾です。"},
  {"id":"sa-20-1","word":"せつない","reading":"せつない","meaning":"苦しい・息が切れる・大変だ","regionId":"tokai_tosan","prefecture":"長野県","subArea":"北信（長野・飯山）地区","category":"feeling","synonymGroup":"tired","example":"急な坂道を登ったら、息がせつないなぁ。","exampleMeaning":"急な坂道を登ったら、息が苦しいなぁ。","note":"長野では「悲しい」だけでなく身体的なきつさも指します。"},
  {"id":"sa-20-2","word":"〜だに","reading":"だに","meaning":"〜だよ・〜なんだよ","regionId":"tokai_tosan","prefecture":"長野県","subArea":"東信（上田・佐久）地区","category":"expression","example":"ここの蕎麦は打ち立てでうまいだに。","exampleMeaning":"ここの蕎麦は打ち立てで美味しいんだよ。","note":"東信・南信を中心に親しまれる温かな文末表現です。"},
  {"id":"sa-20-3","word":"〜ずら","reading":"ずら","meaning":"〜だろう・〜でしょう","regionId":"tokai_tosan","prefecture":"長野県","subArea":"東信（上田・佐久）地区","category":"expression","synonymGroup":"probably","example":"明日の朝は冷え込むずらね。","exampleMeaning":"明日の朝は冷え込むだろうね。","note":"佐久・上田から山梨にかけて共通する推量語尾です。"},
  {"id":"sa-20-4","word":"ごしたい","reading":"ごしたい","meaning":"疲れた・くたびれた","regionId":"tokai_tosan","prefecture":"長野県","subArea":"中信（松本・安曇野）地区","category":"feeling","synonymGroup":"tired","example":"長距離の山歩きで今日はごしたいわ。","exampleMeaning":"長距離の山歩きで今日はくたびれたよ。","note":"松本平から中信一帯で広く使われる疲労の表現です。"},
  {"id":"sa-20-5","word":"〜だら","reading":"だら","meaning":"〜でしょ・〜だよね","regionId":"tokai_tosan","prefecture":"長野県","subArea":"南信（伊那・諏訪・飯田）地区","category":"expression","synonymGroup":"probably","example":"飯田の焼肉はおいしいだら？","exampleMeaning":"飯田の焼肉は美味しいでしょ？","note":"三河・遠州に隣接する南信ならではの確認語尾です。"},
  {"id":"sa-20-6","word":"ほいじゃ","reading":"ほいじゃ","meaning":"それでは・じゃあね","regionId":"tokai_tosan","prefecture":"長野県","subArea":"南信（伊那・諏訪・飯田）地区","category":"greeting","synonymGroup":"bye","example":"ほいじゃ、また明日学校で会おうな。","exampleMeaning":"それでは、また明日学校で会おうな。","note":"南信から三河・岐阜東濃にまたがる別れの挨拶です。"},
  {"id":"sa-21-1","word":"〜やさ","reading":"やさ","meaning":"〜だよ・〜なんだよ","regionId":"tokai_tosan","prefecture":"岐阜県","subArea":"中濃（関・郡上）地区","category":"expression","example":"郡上の水は夏でも冷たいやさ。","exampleMeaning":"郡上の水は夏でも冷たいんだよ。","note":"中濃〜飛騨南部でよく使われる柔らかな断定の語尾です。"},
  {"id":"sa-21-2","word":"あんき","reading":"あんき","meaning":"気楽・安心・大丈夫","regionId":"tokai_tosan","prefecture":"岐阜県","subArea":"中濃（関・郡上）地区","category":"feeling","synonymGroup":"no_problem","example":"もう仕事は終わったからあんきだね。","exampleMeaning":"もう仕事は終わったから安心だね。","note":"「安気」と書き、岐阜の山間部でよく使うほっとした表現です。"},
  {"id":"sa-21-3","word":"〜だに","reading":"だに","meaning":"〜だよ","regionId":"tokai_tosan","prefecture":"岐阜県","subArea":"東濃（多治見・中津川）地区","category":"expression","example":"中津川の栗きんとんは秋の味だに。","exampleMeaning":"中津川の栗きんとんは秋の味だよ。","note":"南信州・木曽谷に接する東濃ならではの語尾です。"},
  {"id":"sa-21-4","word":"ちんちん","reading":"ちんちん","meaning":"とても熱い様子","regionId":"tokai_tosan","prefecture":"岐阜県","subArea":"東濃（多治見・中津川）地区","category":"feeling","synonymGroup":"hot","example":"陶器の湯呑みがちんちんだから気をつけて。","exampleMeaning":"陶器の湯呑みがとても熱いから気をつけて。","note":"愛知尾張から東濃にかけて定着している温度の表現です。"},
  {"id":"sa-21-5","word":"さぼしい","reading":"さぼしい","meaning":"寂しい・物足りない","regionId":"tokai_tosan","prefecture":"岐阜県","subArea":"飛騨地区","category":"feeling","example":"祭りが終わると町が少しさぼしいね。","exampleMeaning":"祭りが終わると町が少し寂しいね。","note":"飛騨高山の町並みで受け継がれる古い響きの形容詞です。"},
  {"id":"sa-21-6","word":"〜なも","reading":"なも","meaning":"〜ですね・〜ですよ","regionId":"tokai_tosan","prefecture":"岐阜県","subArea":"飛騨地区","category":"expression","example":"冬の飛騨は雪が多くて寒いこなも。","exampleMeaning":"冬の飛騨は雪が多くて寒いですね。","note":"城下町の雅やかさを残す飛騨・尾張共通の丁寧語尾です。"},
  {"id":"sa-22-1","word":"〜だべ","reading":"だべ","meaning":"〜だろう・〜だよね","regionId":"tokai_tosan","prefecture":"静岡県","subArea":"伊豆半島地区","category":"expression","synonymGroup":"probably","example":"伊豆の温泉はよく温まるだべ。","exampleMeaning":"伊豆の温泉はよく温まるだろう。","note":"相模や神奈川西部に近い伊豆ならではの推量表現です。"},
  {"id":"sa-22-2","word":"〜ら","reading":"ら","meaning":"〜でしょう・〜だよね","regionId":"tokai_tosan","prefecture":"静岡県","subArea":"東部・富士（沼津・富士）地区","category":"expression","synonymGroup":"probably","example":"今朝の富士山、すごくきれいら！","exampleMeaning":"今朝の富士山、すごくきれいでしょう！","note":"東部・富士エリアでよく使われる簡潔な確認語尾です。"},
  {"id":"sa-22-3","word":"はんば","reading":"はんば","meaning":"あいまい・半端な様子","regionId":"tokai_tosan","prefecture":"静岡県","subArea":"東部・富士（沼津・富士）地区","category":"feeling","example":"はんばな気持ちじゃ富士山は登れないよ。","exampleMeaning":"半端な気持ちでは富士山は登れないよ。","note":"駿河・富士周辺で使われる率直な表現です。"},
  {"id":"sa-22-4","word":"しょんない","reading":"しょんない","meaning":"仕方がない・どうしようもない","regionId":"tokai_tosan","prefecture":"静岡県","subArea":"伊豆半島地区","category":"expression","example":"雨が降ってきたから今日は家で過ごすしかしょんないね。","exampleMeaning":"雨が降ってきたから今日は家で過ごすしか仕方がないね。","note":"伊豆から県中部一円で日常的に使われます。"},
  {"id":"sa-22-5","word":"〜だに","reading":"だに","meaning":"〜だよ・〜なんだよ","regionId":"tokai_tosan","prefecture":"静岡県","subArea":"西部・遠州（浜松）地区","category":"expression","example":"浜松の餃子は野菜たっぷりで美味しいだに。","exampleMeaning":"浜松の餃子は野菜たっぷりで美味しいんだよ。","note":"遠州・東三河エリアの温かみのある語尾表現です。"},
  {"id":"sa-23-1","word":"〜りん","reading":"りん","meaning":"〜しなさい（優しい命令・勧め）","regionId":"tokai_tosan","prefecture":"愛知県","subArea":"知多半島地区","category":"expression","example":"天気もいいし、外へ出てみりん。","exampleMeaning":"天気もいいし、外へ出てごらん。","note":"三河・知多半島で親しみを持って使われる柔らかい語尾です。"},
  {"id":"sa-23-2","word":"〜だがや","reading":"だがや","meaning":"〜だよ・〜じゃないか","regionId":"tokai_tosan","prefecture":"愛知県","subArea":"知多半島地区","category":"expression","example":"知多の魚は新鮮でうまいだがや。","exampleMeaning":"知多の魚は新鮮で美味しいんだよ。","note":"尾張・知多の食卓でもよく耳にする元気な語尾表現です。"},
  {"id":"sa-23-3","word":"〜じゃん","reading":"じゃん","meaning":"〜じゃないか","regionId":"tokai_tosan","prefecture":"愛知県","subArea":"西三河（岡崎・豊田）地区","category":"expression","example":"それ、昨日買ってきたばっかりじゃん。","exampleMeaning":"それ、昨日買ってきたばかりじゃないか。","note":"三河弁三種の神器のひとつとして世代を問わず使われます。"},
  {"id":"sa-23-4","word":"〜だら","reading":"だら","meaning":"〜でしょ・〜だよね","regionId":"tokai_tosan","prefecture":"愛知県","subArea":"西三河（岡崎・豊田）地区","category":"expression","synonymGroup":"probably","example":"岡崎公園の桜はもう満開だら？","exampleMeaning":"岡崎公園の桜はもう満開でしょ？","note":"西三河で会話の同意を求めるときに必ず添える語尾です。"},
  {"id":"sa-23-5","word":"〜のん","reading":"のん","meaning":"〜ね・〜だよね（東三河の呼びかけ）","regionId":"tokai_tosan","prefecture":"愛知県","subArea":"東三河（豊橋）地区","category":"expression","example":"豊橋の路面電車は風情があるのん。","exampleMeaning":"豊橋の路面電車は風情があるね。","note":"東三河（穂の国）ならではの柔らかな響きの語尾です。"},
  {"id":"sa-23-6","word":"ちんちん","reading":"ちんちん","meaning":"とても熱い様子","regionId":"tokai_tosan","prefecture":"愛知県","subArea":"東三河（豊橋）地区","category":"feeling","synonymGroup":"hot","example":"ちくわが焼きたてでちんちんだから気をつけて。","exampleMeaning":"ちくわが焼きたてでとても熱いから気をつけて。","note":"愛知一円で通じる温度を表す定番表現です。"},
  {"id":"sa-24-1","word":"ほんで","reading":"ほんで","meaning":"それで・それから","regionId":"kansai","prefecture":"三重県","subArea":"伊賀地区","category":"expression","example":"ほんで、そのあとはどこへ行ったん？","exampleMeaning":"それで、そのあとはどこへ行ったの？","note":"伊賀から関西一円でよく使われる会話の接続詞です。"},
  {"id":"sa-24-2","word":"〜やん","reading":"やん","meaning":"〜じゃないか・〜だよね","regionId":"kansai","prefecture":"三重県","subArea":"伊勢・志摩地区","category":"expression","example":"伊勢神宮の朝は空気が澄んでて気持ちいいやん。","exampleMeaning":"伊勢神宮の朝は空気が澄んでいて気持ちいいよね。","note":"伊勢・志摩でも親しみのあるテンポでよく使われます。"},
  {"id":"sa-24-3","word":"〜やに","reading":"やに","meaning":"〜だよ・〜なんだよ（念押し）","regionId":"kansai","prefecture":"三重県","subArea":"伊勢・志摩地区","category":"expression","example":"海女さんが獲ったアワビは絶品やに。","exampleMeaning":"海女さんが獲ったアワビは絶品なんだよ。","note":"伊勢志摩地域ならではの温かな響きの語尾表現です。"},
  {"id":"sa-24-4","word":"せんど","reading":"せんど","meaning":"長い間・たくさん・随分","regionId":"kansai","prefecture":"三重県","subArea":"東紀州（尾鷲・熊野）地区","category":"expression","example":"尾鷲の祭りをせんど楽しんできたよ。","exampleMeaning":"尾鷲の祭りを随分楽しんできたよ。","note":"紀伊半島南部から関西にかけて使われる古語由来の副詞です。"},
  {"id":"sa-24-5","word":"あんばよう","reading":"あんばよう","meaning":"ちょうど良く・程よく","regionId":"kansai","prefecture":"三重県","subArea":"東紀州（尾鷲・熊野）地区","category":"feeling","example":"雨が上がってあんばよう涼しくなったね。","exampleMeaning":"雨が上がって程よく涼しくなったね。","note":"「塩梅良く」が変化した西日本の優しい言い回しです。"},
  {"id":"sa-25-1","word":"きばる","reading":"きばる","meaning":"頑張る・奮発する","regionId":"kansai","prefecture":"滋賀県","subArea":"湖南（大津・草津）地区","category":"action","synonymGroup":"try_hard","example":"大津の祭りへ向けて今日もきばろう。","exampleMeaning":"大津の祭りへ向けて今日も頑張ろう。","note":"大津・草津をはじめ関西圏で気合を入れるときに使います。"},
  {"id":"sa-25-2","word":"おいね","reading":"おいね","meaning":"そうだね・はい","regionId":"kansai","prefecture":"滋賀県","subArea":"湖南（大津・草津）地区","category":"greeting","synonymGroup":"thats_right","example":"「今日の琵琶湖は穏やかやね」「おいね。」","exampleMeaning":"「今日の琵琶湖は穏やかだね」「そうだね。」","note":"近江独特の穏やかな返事として県南でも親しまれます。"},
  {"id":"sa-25-3","word":"あんばよう","reading":"あんばよう","meaning":"具合よく・上手に","regionId":"kansai","prefecture":"滋賀県","subArea":"湖北（長浜）地区","category":"feeling","example":"長浜の町並みがあんばよう整ってるね。","exampleMeaning":"長浜の町並みが具合よく整っているね。","note":"近江商人や職人の言葉としても大切にされてきました。"},
  {"id":"sa-25-4","word":"〜やさかい","reading":"やさかい","meaning":"〜だから・〜なので","regionId":"kansai","prefecture":"滋賀県","subArea":"湖北（長浜）地区","category":"expression","synonymGroup":"because","example":"湖北は冬に雪が多いやさかい、備えが大事やよ。","exampleMeaning":"湖北は冬に雪が多いから、備えが大事だよ。","note":"湖北から京都・福井方面にかけて残る理由の接続表現です。"},
  {"id":"sa-25-5","word":"おおきに","reading":"おおきに","meaning":"ありがとう","regionId":"kansai","prefecture":"滋賀県","subArea":"湖西・高島地区","category":"greeting","synonymGroup":"thank_you","example":"高島の美味しい棚田米をほんまにおおきに。","exampleMeaning":"高島の美味しい棚田米を本当にありがとう。","note":"湖西街道で結ばれた京文化の影響が色濃く表れています。"},
  {"id":"sa-25-6","word":"ちょっこし","reading":"ちょっこし","meaning":"少しだけ","regionId":"kansai","prefecture":"滋賀県","subArea":"湖西・高島地区","category":"expression","synonymGroup":"a_little","example":"鯖寿司をちょっこし分けてもらえるかな。","exampleMeaning":"鯖寿司を少しだけ分けてもらえるかな。","note":"若狭に接する高島地域でよく使われる柔らかな副詞です。"},
  {"id":"sa-26-1","word":"ほんで","reading":"ほんで","meaning":"それで・それから","regionId":"kansai","prefecture":"京都府","subArea":"山城（宇治・木津川）地区","category":"expression","example":"ほんで、宇治のお茶も買ってきたんよ。","exampleMeaning":"それで、宇治のお茶も買ってきたんだよ。","note":"山城地域で会話をつなぐ際に自然に出てくる言葉です。"},
  {"id":"sa-26-2","word":"あかん","reading":"あかん","meaning":"ダメだ・いけない","regionId":"kansai","prefecture":"京都府","subArea":"山城（宇治・木津川）地区","category":"expression","synonymGroup":"no_good","example":"宿題を忘れたらあかんえ。","exampleMeaning":"宿題を忘れたらダメだよ。","note":"関西全域と同じく日常会話で頻繁に使われます。"},
  {"id":"sa-26-3","word":"せわしない","reading":"せわしない","meaning":"落ち着きがない・忙しい","regionId":"kansai","prefecture":"京都府","subArea":"丹波・南丹（亀岡・福知山）地区","category":"feeling","example":"師走になると町がせわしないなぁ。","exampleMeaning":"師走になると町が慌ただしいなぁ。","note":"亀岡・福知山などで年末の忙しさなどを表す定番表現です。"},
  {"id":"sa-26-4","word":"だんない","reading":"だんない","meaning":"構わない・大丈夫だ","regionId":"kansai","prefecture":"京都府","subArea":"丹波・南丹（亀岡・福知山）地区","category":"greeting","synonymGroup":"no_problem","example":"それくらいの雨ならだんないよ。","exampleMeaning":"それくらいの雨なら大丈夫だよ。","note":"「大事ない」が変化した丹波・但馬方面の温かい返事です。"},
  {"id":"sa-26-5","word":"だーて","reading":"だーて","meaning":"〜だよ・〜なんだよ（丹後弁）","regionId":"kansai","prefecture":"京都府","subArea":"丹後（舞鶴・宮津）地区","category":"expression","example":"天橋立の景色はほんまにきれいだーて。","exampleMeaning":"天橋立の景色は本当にきれいなんだよ。","note":"丹後地域ならではの語尾表現で東京式アクセントに載ります。"},
  {"id":"sa-26-6","word":"やれやれ","reading":"やれやれ","meaning":"おおきに・本当に（感謝・安堵）","regionId":"kansai","prefecture":"京都府","subArea":"丹後（舞鶴・宮津）地区","category":"greeting","synonymGroup":"thank_you","example":"遠くから来てくれて、やれやれありがとうね。","exampleMeaning":"遠くから来てくれて、本当にありがとうございます。","note":"丹後地方で相手を労い感謝を伝えるときによく添えられます。"},
  {"id":"sa-27-1","word":"めっちゃ","reading":"めっちゃ","meaning":"とても・非常に","regionId":"kansai","prefecture":"大阪府","subArea":"北河内・中河内地区","category":"expression","synonymGroup":"very","example":"このお好み焼き、めっちゃ美味しいやん！","exampleMeaning":"このお好み焼き、とても美味しいじゃないか！","note":"「滅茶苦茶」が縮まった大阪発の代表的な強調表現です。"},
  {"id":"sa-27-2","word":"自分","reading":"じぶん","meaning":"あなた（相手の二人称）","regionId":"kansai","prefecture":"大阪府","subArea":"南河内地区","category":"daily","example":"自分、昨日どこへ遊びに行ってたん？","exampleMeaning":"あなた、昨日どこへ遊びに行っていたの？","note":"河内や関西圏で「私」ではなく親しい相手を指す使い方です。"},
  {"id":"sa-27-5","word":"〜やんけ","reading":"やんけ","meaning":"〜じゃないか（河内弁）","regionId":"kansai","prefecture":"大阪府","subArea":"南河内地区","category":"expression","example":"それ、さっき言うたやんけ！","exampleMeaning":"それ、さっき言ったじゃないか！","note":"威勢が良く人情味のある南河内・河内弁の代表的な語尾です。"},
  {"id":"sa-27-3","word":"〜やちゃ","reading":"やちゃ","meaning":"〜だよ・〜なんだよ（泉州弁）","regionId":"kansai","prefecture":"大阪府","subArea":"泉州（堺・岸和田）地区","category":"expression","example":"岸和田のだんじりは迫力すごいんやちゃ。","exampleMeaning":"岸和田のだんじりは迫力がすごいんだよ。","note":"泉州地方のだんじり祭の掛け声とも親和性の高い語尾です。"},
  {"id":"sa-27-4","word":"おとましい","reading":"おとましい","meaning":"もったいない・惜しい","regionId":"kansai","prefecture":"大阪府","subArea":"泉州（堺・岸和田）地区","category":"feeling","example":"まだ食べられるのに捨てるなんておとましいわ。","exampleMeaning":"まだ食べられるのに捨てるなんてもったいないよ。","note":"泉州や和歌山紀北で「嫌になる・惜しい」気持ちを表します。"},
  {"id":"sa-28-1","word":"〜とう","reading":"とう","meaning":"〜ている（神戸弁）","regionId":"kansai","prefecture":"兵庫県","subArea":"神戸・阪神地区","category":"expression","example":"今ちょうど電車に乗りとうところやねん。","exampleMeaning":"今ちょうど電車に乗っているところなんだよ。","note":"「〜ている→〜ておる→〜とう」と変化した神戸らしい表現です。"},
  {"id":"sa-28-2","word":"だんない","reading":"だんない","meaning":"大丈夫・構わない","regionId":"kansai","prefecture":"兵庫県","subArea":"但馬（豊岡・城崎）地区","category":"greeting","synonymGroup":"no_problem","example":"「遅れてごめんな」「だんない、ゆっくりしてきい。」","exampleMeaning":"「遅れてごめんね」「大丈夫、ゆっくりしていきな。」","note":"「大事ない」が縮まった但馬弁の代表表現です。"},
  {"id":"sa-28-3","word":"きない","reading":"きない","meaning":"来なさい・おいでよ","regionId":"kansai","prefecture":"兵庫県","subArea":"但馬（豊岡・城崎）地区","category":"greeting","synonymGroup":"welcome","example":"城崎の温泉にまた遊びに来ないな。","exampleMeaning":"城崎の温泉にまた遊びにおいでよ。","note":"東京式アクセントの但馬で優しく人を招く言い方です。"},
  {"id":"sa-28-4","word":"〜さかい","reading":"さかい","meaning":"〜だから・〜なので","regionId":"kansai","prefecture":"兵庫県","subArea":"丹波（篠山・丹波）地区","category":"expression","synonymGroup":"because","example":"丹波の黒豆は美味しいさかい、食べてみい。","exampleMeaning":"丹波の黒豆は美味しいから、食べてみな。","note":"京阪文化圏の丹波で落ち着いて理由を述べるときに使います。"},
  {"id":"sa-28-5","word":"ごっつい","reading":"ごっつい","meaning":"すごい・とても","regionId":"kansai","prefecture":"兵庫県","subArea":"丹波（篠山・丹波）地区","category":"feeling","synonymGroup":"very","example":"秋の丹波霧はごっつい幻想的やなぁ。","exampleMeaning":"秋の丹波霧はすごく幻想的だなぁ。","note":"兵庫全域で強さや大きさへの驚きを表す言葉です。"},
  {"id":"sa-28-6","word":"〜だっせ","reading":"だっせ","meaning":"〜ですよ・〜だよ","regionId":"kansai","prefecture":"兵庫県","subArea":"淡路地区","category":"expression","example":"淡路島の玉ねぎはほんまに甘いだっせ。","exampleMeaning":"淡路島の玉ねぎは本当に甘いですよ。","note":"関西・四国の語調が混ざる淡路弁の親しみやすい語尾です。"},
  {"id":"sa-28-7","word":"べっちょない","reading":"べっちょない","meaning":"問題ない・大丈夫だ","regionId":"kansai","prefecture":"兵庫県","subArea":"淡路地区","category":"greeting","synonymGroup":"no_problem","example":"これくらいのことならべっちょないよ。","exampleMeaning":"これくらいのことなら問題ないよ。","note":"播磨から淡路島にかけて広く通じる安心の表現です。"},
  {"id":"sa-29-1","word":"ほんで","reading":"ほんで","meaning":"それで・だから","regionId":"kansai","prefecture":"奈良県","subArea":"中和（橿原・桜井）地区","category":"expression","example":"ほんで、橿原の神宮まで歩いて行ったんよ。","exampleMeaning":"それで、橿原の神宮まで歩いて行ったんだよ。","note":"大和盆地の中和エリアでもよく使われるつなぎ言葉です。"},
  {"id":"sa-29-2","word":"あかん","reading":"あかん","meaning":"ダメだ・いけない","regionId":"kansai","prefecture":"奈良県","subArea":"中和（橿原・桜井）地区","category":"expression","synonymGroup":"no_good","example":"そんなに焦ったらあかんよ。","exampleMeaning":"そんなに焦ったらダメだよ。","note":"奈良県内でも日常的に使われる禁止・否定の表現です。"},
  {"id":"sa-29-3","word":"おらぶ","reading":"おらぶ","meaning":"大声で叫ぶ","regionId":"kansai","prefecture":"奈良県","subArea":"南和・吉野（五條・十津川）地区","category":"action","example":"山の上からヤッホーとおらんでみた。","exampleMeaning":"山の上からヤッホーと大声で叫んでみた。","note":"「喚ぶ（おらぶ）」という古語が吉野や十津川・紀南に残っています。"},
  {"id":"sa-29-4","word":"〜やけ","reading":"やけ","meaning":"〜だから（吉野・十津川）","regionId":"kansai","prefecture":"奈良県","subArea":"南和・吉野（五條・十津川）地区","category":"expression","synonymGroup":"because","example":"山道は暗いけ、早う帰りよ。","exampleMeaning":"山道は暗いから、早く帰りなよ。","note":"近畿の言語島と呼ばれる奥吉野に残る特徴的な接続助詞です。"},
  {"id":"sa-30-1","word":"〜やんか","reading":"やんか","meaning":"〜じゃないか","regionId":"kansai","prefecture":"和歌山県","subArea":"紀中（有田・御坊）地区","category":"expression","example":"有田のみかんは味が濃くて美味しいやんか。","exampleMeaning":"有田のみかんは味が濃くて美味しいじゃないか。","note":"紀中エリアの会話で共感を求める定番語尾です。"},
  {"id":"sa-30-2","word":"なおす","reading":"なおす","meaning":"元の場所へ片付ける","regionId":"kansai","prefecture":"和歌山県","subArea":"紀中（有田・御坊）地区","category":"action","synonymGroup":"tidy","example":"収穫に使った籠を小屋になおしといて。","exampleMeaning":"収穫に使った籠を小屋にしまっておいて。","note":"和歌山全域でも「片付ける＝なおす」が普通に使われます。"},
  {"id":"sa-30-3","word":"おらぶ","reading":"おらぶ","meaning":"大声を出す・叫ぶ","regionId":"kansai","prefecture":"和歌山県","subArea":"紀南（田辺・熊野・新宮）地区","category":"action","example":"遠くにいる友達の名前をおおきくおらんだ。","exampleMeaning":"遠くにいる友達の名前を大きく叫んだ。","note":"熊野の山海で古くから受け継がれている古語由来の動詞です。"},
  {"id":"sa-31-1","word":"〜けぇ","reading":"けぇ","meaning":"〜だから・〜なので","regionId":"chugoku","prefecture":"鳥取県","subArea":"因幡（東部・鳥取市）地区","category":"expression","synonymGroup":"because","example":"今日は砂丘の風が気持ちいいけぇ、散歩しよう。","exampleMeaning":"今日は砂丘の風が気持ちいいから、散歩しよう。","note":"鳥取東部・山陽と共通する親しみのある理由の語尾です。"},
  {"id":"sa-31-2","word":"だんだん","reading":"だんだん","meaning":"ありがとう","regionId":"chugoku","prefecture":"鳥取県","subArea":"中部・東伯耆（倉吉）地区","category":"greeting","synonymGroup":"thank_you","example":"重い荷物を持ってくれてだんだんね。","exampleMeaning":"重い荷物を持ってくれてありがとうね。","note":"倉吉・東伯耆でも感謝を伝えるときに温かく使われます。"},
  {"id":"sa-31-3","word":"ちょんぼし","reading":"ちょんぼし","meaning":"少しだけ","regionId":"chugoku","prefecture":"鳥取県","subArea":"中部・東伯耆（倉吉）地区","category":"expression","synonymGroup":"a_little","example":"倉吉のお茶菓子をちょんぼしいただこうか。","exampleMeaning":"倉吉のお茶菓子を少しだけいただこうか。","note":"雲伯方言の影響を受ける伯耆地方でも定番の表現です。"},
  {"id":"sa-32-1","word":"〜じゃけぇ","reading":"じゃけぇ","meaning":"〜だから・〜なので","regionId":"chugoku","prefecture":"島根県","subArea":"石見（西部）地区","category":"expression","synonymGroup":"because","example":"石見銀山は涼しいじゃけぇ、歩きやすいよ。","exampleMeaning":"石見銀山は涼しいから、歩きやすいよ。","note":"広島や山口に接する石見地方の日常的な語尾です。"},
  {"id":"sa-32-2","word":"たう","reading":"たう","meaning":"手が届く","regionId":"chugoku","prefecture":"島根県","subArea":"石見（西部）地区","category":"action","example":"高い枝の柿に手がたわんわ。","exampleMeaning":"高い枝の柿に手が届かないよ。","note":"広島〜石見の中国山地一円で共通して使われる古語動詞です。"},
  {"id":"sa-32-3","word":"だんだん","reading":"だんだん","meaning":"ありがとう","regionId":"chugoku","prefecture":"島根県","subArea":"隠岐諸島地区","category":"greeting","synonymGroup":"thank_you","example":"島まで来てくれて本当にだんだんね。","exampleMeaning":"島まで来てくれて本当にありがとうね。","note":"隠岐の島々でも古くからの感謝の言葉が大切にされています。"},
  {"id":"sa-32-4","word":"ちーと","reading":"ちーと","meaning":"少し・ちょっと","regionId":"chugoku","prefecture":"島根県","subArea":"隠岐諸島地区","category":"expression","synonymGroup":"a_little","example":"ちーと波が高いから船に気をつけてね。","exampleMeaning":"少し波が高いから船に気をつけてね。","note":"隠岐の離島生活のなかで親しまれている短い副詞です。"},
  {"id":"sa-33-1","word":"でぇれぇ","reading":"でぇれぇ","meaning":"とても・すごく","regionId":"chugoku","prefecture":"岡山県","subArea":"備中（倉敷・西部）地区","category":"expression","synonymGroup":"very","example":"美観地区の夜景、でぇれぇきれいだなぁ。","exampleMeaning":"美観地区の夜景、すごくきれいだなぁ。","note":"「どえらい」が変化した備中・岡山を代表する強調表現です。"},
  {"id":"sa-33-2","word":"もんげぇ","reading":"もんげぇ","meaning":"ものすごい・とても","regionId":"chugoku","prefecture":"岡山県","subArea":"美作（北部・津山）地区","category":"expression","synonymGroup":"very","example":"津山のホルモンうどん、もんげぇうめぇじゃろ！","exampleMeaning":"津山のホルモンうどん、ものすごく美味しいだろ！","note":"アニメ等でも注目された岡山北部・県内の驚嘆表現です。"},
  {"id":"sa-33-3","word":"〜じゃけん","reading":"じゃけん","meaning":"〜だから・〜なので","regionId":"chugoku","prefecture":"岡山県","subArea":"美作（北部・津山）地区","category":"expression","synonymGroup":"because","example":"山の上は涼しいじゃけん、羽織るもん持ちんさい。","exampleMeaning":"山の上は涼しいから、羽織るものを持ちなさい。","note":"備後や山陰境とも響き合う美作の柔らかな語尾です。"},
  {"id":"sa-34-1","word":"〜じゃけん","reading":"じゃけん","meaning":"〜だから・〜なので","regionId":"chugoku","prefecture":"広島県","subArea":"備後（福山・尾道）地区","category":"expression","synonymGroup":"because","example":"尾道の坂道は急じゃけん、ゆっくり歩こうね。","exampleMeaning":"尾道の坂道は急だから、ゆっくり歩こうね。","note":"福山・尾道では安芸の「〜じゃけぇ」に対し「〜じゃけん」が優勢です。"},
  {"id":"sa-34-2","word":"ぶち","reading":"ぶち","meaning":"とても・すごく","regionId":"chugoku","prefecture":"広島県","subArea":"備後（福山・尾道）地区","category":"expression","synonymGroup":"very","example":"瀬戸内のレモンケーキ、ぶち美味しいけん！","exampleMeaning":"瀬戸内のレモンケーキ、とても美味しいよ！","note":"備後から安芸・山口まで広く通じる強調の副詞です。"},
  {"id":"sa-34-3","word":"たいぎい","reading":"たいぎい","meaning":"面倒だ・だるい","regionId":"chugoku","prefecture":"広島県","subArea":"芸北・山間部地区","category":"feeling","synonymGroup":"tired","example":"冬の雪かきは朝からたいぎいねぇ。","exampleMeaning":"冬の雪かきは朝から大変だねぇ。","note":"山間部の生活のなかでも頻繁に使われる形容詞です。"},
  {"id":"sa-34-4","word":"みやすい","reading":"みやすい","meaning":"簡単だ・やりやすい","regionId":"chugoku","prefecture":"広島県","subArea":"芸北・山間部地区","category":"feeling","example":"やり方がわかればこの作業もみやすいよ。","exampleMeaning":"やり方がわかればこの作業も簡単だよ。","note":"備北・芸北でも手仕事のしやすさを褒めるときに使います。"},
  {"id":"sa-34-5","word":"めぐ","reading":"めぐ","meaning":"壊す・割る","regionId":"chugoku","prefecture":"広島県","subArea":"瀬戸内島嶼（呉・江田島・大崎）地区","category":"action","example":"大事なお茶碗をめいでしまった。","exampleMeaning":"大事なお茶碗を割ってしまった。","note":"瀬戸内島嶼部から中国・四国沿岸に残る古語由来の動詞です。"},
  {"id":"sa-34-6","word":"たう","reading":"たう","meaning":"届く・手が届く","regionId":"chugoku","prefecture":"広島県","subArea":"瀬戸内島嶼（呉・江田島・大崎）地区","category":"action","example":"みかんの高い枝にはしごがないとたわん。","exampleMeaning":"みかんの高い枝にはしごがないと届かない。","note":"島のみかん畑など暮らしの場面で今も生きている動詞です。"},
  {"id":"sa-35-1","word":"〜じゃけん","reading":"じゃけん","meaning":"〜だから","regionId":"chugoku","prefecture":"山口県","subArea":"周防東部（岩国・柳井）地区","category":"expression","synonymGroup":"because","example":"錦帯橋の桜が咲いたじゃけん、見に行こう。","exampleMeaning":"錦帯橋の桜が咲いたから、見に行こう。","note":"広島安芸・備後に近い岩国・柳井の優しい表現です。"},
  {"id":"sa-35-2","word":"〜ちょる","reading":"ちょる","meaning":"〜している","regionId":"chugoku","prefecture":"山口県","subArea":"周防中部（山口・防府・周南）地区","category":"expression","example":"もう湯田温泉に着いちょるよ。","exampleMeaning":"もう湯田温泉に着いているよ。","note":"周防中部でも広く使われる親しみのある進行・状態の語尾です。"},
  {"id":"sa-35-3","word":"たいぎい","reading":"たいぎい","meaning":"面倒だ・きつい","regionId":"chugoku","prefecture":"山口県","subArea":"長門北部（萩・長門）地区","category":"feeling","synonymGroup":"tired","example":"長い石段を登るのは少したいぎいねぇ。","exampleMeaning":"長い石段を登るのは少しきついねぇ。","note":"萩・長門から石見にかけて共通する身体感覚の形容詞です。"},
  {"id":"sa-35-4","word":"おいでませ","reading":"おいでませ","meaning":"ようこそお越しください","regionId":"chugoku","prefecture":"山口県","subArea":"長門北部（萩・長門）地区","category":"greeting","synonymGroup":"welcome","example":"萩の城下町へようこそ、おいでませ。","exampleMeaning":"萩の城下町へようこそお越しください。","note":"山口県の観光キャッチフレーズでも知られる格調ある歓迎の言葉です。"},
  {"id":"sa-35-5","word":"ぶち","reading":"ぶち","meaning":"とても・すごく","regionId":"chugoku","prefecture":"山口県","subArea":"長門西部（下関・宇部）地区","category":"expression","synonymGroup":"very","example":"唐戸市場のお寿司はぶちうまいっちゃ！","exampleMeaning":"唐戸市場のお寿司はとても美味しいんだよ！","note":"下関・北九州をつなぐ「ぶち」＋「〜っちゃ」の組み合わせです。"},
  {"id":"sa-36-1","word":"〜けん","reading":"けん","meaning":"〜だから・〜なので","regionId":"shikoku","prefecture":"徳島県","subArea":"南部・海部地区","category":"expression","synonymGroup":"because","example":"海が青いけん、サーフィン日和じゃ。","exampleMeaning":"海が青いから、サーフィン日和だよ。","note":"阿南・海部から高知東部にかけてよく使われる接続助詞です。"},
  {"id":"sa-36-2","word":"こじゃんと","reading":"こじゃんと","meaning":"たくさん・思い切り","regionId":"shikoku","prefecture":"徳島県","subArea":"南部・海部地区","category":"expression","example":"採れたてのすだちをこじゃんと絞ろう。","exampleMeaning":"採れたてのすだちをたっぷり絞ろう。","note":"高知県境に近い県南部でも親しまれる表現です。"},
  {"id":"sa-36-3","word":"ほなけん","reading":"ほなけん","meaning":"それだから・だから","regionId":"shikoku","prefecture":"徳島県","subArea":"西部・山間（祖谷）地区","category":"expression","synonymGroup":"because","example":"橋が揺れるけん、ほなけんゆっくり渡りよ。","exampleMeaning":"橋が揺れるから、だからゆっくり渡りなよ。","note":"祖谷の山あいの暮らしでもよく使われるつなぎ言葉です。"},
  {"id":"sa-37-1","word":"〜けん","reading":"けん","meaning":"〜だから・〜なので","regionId":"shikoku","prefecture":"香川県","subArea":"西讃・丸亀地区","category":"expression","synonymGroup":"because","example":"讃岐うどんが美味しいけん、二玉ぺろりや。","exampleMeaning":"讃岐うどんが美味しいから、二玉ぺろりだよ。","note":"丸亀・観音寺など西讃エリアの歯切れ良い接続助詞です。"},
  {"id":"sa-37-2","word":"なんしょん","reading":"なんしょん","meaning":"何をしているの？","regionId":"shikoku","prefecture":"香川県","subArea":"小豆島地区","category":"greeting","example":"そんな港の端っこでなんしょんな？","exampleMeaning":"そんな港の端っこで何をしているの？","note":"岡山弁・瀬戸内島嶼部と共通する小豆島の挨拶です。"},
  {"id":"sa-37-3","word":"おとましい","reading":"おとましい","meaning":"もったいない・惜しい","regionId":"shikoku","prefecture":"香川県","subArea":"小豆島地区","category":"feeling","example":"島のオリーブを余らせるなんておとましい。","exampleMeaning":"島のオリーブを余らせるなんてもったいない。","note":"関西・瀬戸内海運を通じて小豆島に根付いた表現です。"},
  {"id":"sa-38-1","word":"〜けん","reading":"けん","meaning":"〜だから・〜なので","regionId":"shikoku","prefecture":"愛媛県","subArea":"東予（今治・新居浜）地区","category":"expression","synonymGroup":"because","example":"今治のタオルはふわふわじゃけん気持ちいいよ。","exampleMeaning":"今治のタオルはふわふわだから気持ちいいよ。","note":"愛媛全域・特に東予で勢いよく使われる語尾です。"},
  {"id":"sa-38-2","word":"だんだん","reading":"だんだん","meaning":"ありがとう","regionId":"shikoku","prefecture":"愛媛県","subArea":"中予（松山）地区","category":"greeting","synonymGroup":"thank_you","example":"道後のお湯を教えてくれてだんだんね。","exampleMeaning":"道後のお湯を教えてくれてありがとうね。","note":"愛媛でも年配層や商店街などで「ありがとう」の意味で使われます。"},
  {"id":"sa-38-3","word":"ほいじゃけん","reading":"ほいじゃけん","meaning":"だから・それなので","regionId":"shikoku","prefecture":"愛媛県","subArea":"南予（宇和島・八幡浜）地区","category":"expression","synonymGroup":"because","example":"ほいじゃけん、みかんを箱ごと送ったんよ。","exampleMeaning":"だから、みかんを箱ごと送ったんだよ。","note":"宇和島・南予で話をまとめるときによく使われます。"},
  {"id":"sa-39-1","word":"〜やき","reading":"やき","meaning":"〜だから・〜なので","regionId":"shikoku","prefecture":"高知県","subArea":"東部（安芸・室戸）地区","category":"expression","synonymGroup":"because","example":"室戸の海は大きいやき、心が晴れるねえ。","exampleMeaning":"室戸の海は大きいから、心が晴れるねえ。","note":"土佐弁のなかでも東部から中央で力強く響く接続助詞です。"},
  {"id":"sa-39-2","word":"まっこと","reading":"まっこと","meaning":"本当に・実に","regionId":"shikoku","prefecture":"高知県","subArea":"東部（安芸・室戸）地区","category":"expression","example":"安芸の茄子はまっこと艶があってうまい。","exampleMeaning":"安芸の茄子は本当に艶があって美味しい。","note":"高知県全域で感動や同意を込めるときによく出ます。"},
  {"id":"sa-39-3","word":"おきゃく","reading":"おきゃく","meaning":"宴会・集まって飲み食いすること","regionId":"shikoku","prefecture":"高知県","subArea":"幡多（西部・四万十）地区","category":"daily","example":"今夜は四万十の川魚でおきゃくをしよう。","exampleMeaning":"今夜は四万十の川魚で宴会をしよう。","note":"高知独特の宴会文化を指す言葉として県内広く愛されています。"},
  {"id":"sa-39-4","word":"こじゃんと","reading":"こじゃんと","meaning":"思いっきり・たくさん","regionId":"shikoku","prefecture":"高知県","subArea":"幡多（西部・四万十）地区","category":"expression","example":"幡多の海でこじゃんと泳いで楽しかった。","exampleMeaning":"幡多の海で思いっきり泳いで楽しかった。","note":"西部幡多エリアでも元気よく使われる土佐の定番副詞です。"},
  {"id":"sa-40-1","word":"〜ちゃ","reading":"ちゃ","meaning":"〜だよ・〜なんだ（北九州）","regionId":"kyushu","prefecture":"福岡県","subArea":"北九州（豊前）地区","category":"expression","example":"門司港の焼きカレーは絶品なんちゃ。","exampleMeaning":"門司港の焼きカレーは絶品なんだよ。","note":"北九州から山口下関・大分県北に広がる特徴的な語尾です。"},
  {"id":"sa-40-2","word":"なおす","reading":"なおす","meaning":"元の場所へ片付ける","regionId":"kyushu","prefecture":"福岡県","subArea":"北九州（豊前）地区","category":"action","synonymGroup":"tidy","example":"使い終わった工具を箱になおいちょき。","exampleMeaning":"使い終わった工具を箱にしまっておきな。","note":"北九州〜大分の豊前・豊日方言圏で「〜ちょき」と共に使われます。"},
  {"id":"sa-40-3","word":"〜ばい","reading":"ばい","meaning":"〜だよ（筑後）","regionId":"kyushu","prefecture":"福岡県","subArea":"筑後（久留米・柳川）地区","category":"expression","example":"柳川の川下りはのんびりして気持ちよかばい。","exampleMeaning":"柳川の川下りはのんびりしていて気持ちいいよ。","note":"筑後から佐賀・熊本にかけて広く響く温かな語尾です。"},
  {"id":"sa-40-4","word":"しゃっち","reading":"しゃっち","meaning":"無理やり・どうしても","regionId":"kyushu","prefecture":"福岡県","subArea":"筑後（久留米・柳川）地区","category":"expression","example":"急いでたからしゃっち鞄に詰め込んだよ。","exampleMeaning":"急いでいたから無理やり鞄に詰め込んだよ。","note":"久留米・筑後周辺で使われる「しゃにむに・どうしても」の表現です。"},
  {"id":"sa-40-5","word":"〜け","reading":"け","meaning":"〜か？・〜なのかい？（筑豊弁）","regionId":"kyushu","prefecture":"福岡県","subArea":"筑豊地区","category":"expression","example":"お前も今から飯塚へ行くとけ？","exampleMeaning":"お前も今から飯塚へ行くのかい？","note":"筑豊の気さくで人情味ある会話に欠かせない語尾です。"},
  {"id":"sa-40-6","word":"くらす","reading":"くらす","meaning":"叩く・こらしめる","regionId":"kyushu","prefecture":"福岡県","subArea":"筑豊地区","category":"action","example":"悪さばっかりしてるとくらすぞ！","exampleMeaning":"悪さばかりしていると叩くぞ！","note":"筑豊や北九州で威勢良く冗談や叱責を飛ばす際の定番動詞です。"},
  {"id":"sa-41-1","word":"〜ばい","reading":"ばい","meaning":"〜だよ・〜なんだよ","regionId":"kyushu","prefecture":"佐賀県","subArea":"唐津・松浦（北部）地区","category":"expression","example":"虹の松原の潮風はほんとに気持ちよかばい。","exampleMeaning":"虹の松原の潮風は本当に気持ちいいよ。","note":"博多にも近い唐津・玄界灘沿岸でよく使われる語尾です。"},
  {"id":"sa-41-2","word":"さるく","reading":"さるく","meaning":"ぶらぶら歩き回る","regionId":"kyushu","prefecture":"佐賀県","subArea":"唐津・松浦（北部）地区","category":"action","example":"呼子の朝市を朝からのんびりさるいた。","exampleMeaning":"呼子の朝市を朝からゆっくり歩き回った。","note":"佐賀北部から長崎にかけて親しまれている散策動詞です。"},
  {"id":"sa-41-3","word":"なんしよっと","reading":"なんしよっと","meaning":"何をしているの？","regionId":"kyushu","prefecture":"佐賀県","subArea":"伊万里・鹿島（西部）地区","category":"greeting","example":"祐徳神社の前でさっきからなんしよっと？","exampleMeaning":"祐徳神社の前でさっきから何をしているの？","note":"肥筑方言圏の伊万里・鹿島でも親しく声をかける表現です。"},
  {"id":"sa-41-4","word":"がまだす","reading":"がまだす","meaning":"精を出す・頑張る","regionId":"kyushu","prefecture":"佐賀県","subArea":"伊万里・鹿島（西部）地区","category":"action","synonymGroup":"try_hard","example":"焼き物の窯焚きを朝までがまだしたばい。","exampleMeaning":"焼き物の窯焚きを朝まで頑張ったよ。","note":"佐賀西部から長崎島原・熊本にかけて伝わる努力の動詞です。"},
  {"id":"sa-42-1","word":"がまだす","reading":"がまだす","meaning":"精を出して頑張る","regionId":"kyushu","prefecture":"長崎県","subArea":"島原半島・県央（諫早）地区","category":"action","synonymGroup":"try_hard","example":"地域復興のためにみんなでがまだそうばい！","exampleMeaning":"地域復興のためにみんなで頑張ろうよ！","note":"島原・雲仙の観光・復興スローガンとしても有名な力強い言葉です。"},
  {"id":"sa-42-2","word":"〜ばってん","reading":"ばってん","meaning":"〜だけれども（逆接）","regionId":"kyushu","prefecture":"長崎県","subArea":"島原半島・県央（諫早）地区","category":"expression","example":"ちょっと遠いばってん、行く価値はあるよ。","exampleMeaning":"少し遠いけれども、行く価値はあるよ。","note":"島原・諫早から熊本・佐賀へ広がる九州定番の逆接です。"},
  {"id":"sa-42-3","word":"ばり","reading":"ばり","meaning":"とても・すごく","regionId":"kyushu","prefecture":"長崎県","subArea":"佐世保・県北地区","category":"expression","synonymGroup":"very","example":"佐世保バーガー、具がぎっしりでばりうまいね。","exampleMeaning":"佐世保バーガー、具がぎっしりでとても美味しいね。","note":"福岡・佐世保など長崎県北の若い世代にも根付いています。"},
  {"id":"sa-42-4","word":"からう","reading":"からう","meaning":"背負う","regionId":"kyushu","prefecture":"長崎県","subArea":"佐世保・県北地区","category":"action","synonymGroup":"carry","example":"重いリュックをからって坂道を登った。","exampleMeaning":"重いリュックを背負って坂道を登った。","note":"北部九州一帯で使われる日常動作の言葉です。"},
  {"id":"sa-42-5","word":"きばる","reading":"きばる","meaning":"頑張る・踏ん張る","regionId":"kyushu","prefecture":"長崎県","subArea":"五島・壱岐・対馬地区","category":"action","synonymGroup":"try_hard","example":"島の強い風にも負けず今日もきばろう。","exampleMeaning":"島の強い風にも負けず今日も頑張ろう。","note":"五島や壱岐・対馬でも漁や暮らしのなかでよく掛けられます。"},
  {"id":"sa-42-6","word":"よか","reading":"よか","meaning":"良い・構わない","regionId":"kyushu","prefecture":"長崎県","subArea":"五島・壱岐・対馬地区","category":"expression","synonymGroup":"no_problem","example":"五島の海はいつ来ても本当に色合いがよか。","exampleMeaning":"五島の海はいつ来ても本当に色合いが良い。","note":"離島エリアでも広く親しまれている九州の基本形容詞です。"},
  {"id":"sa-43-1","word":"よかごた","reading":"よかごた","meaning":"良いようだ・よさそうだ","regionId":"kyushu","prefecture":"熊本県","subArea":"阿蘇地区","category":"expression","example":"阿蘇の山は今日天気がよかごたるね。","exampleMeaning":"阿蘇の山は今日天気がよさそうだね。","note":"「ごたる（〜のようだ）」を用いた阿蘇ならではの穏やかな言い方です。"},
  {"id":"sa-43-2","word":"たいぎゃ","reading":"たいぎゃ","meaning":"とても・かなり","regionId":"kyushu","prefecture":"熊本県","subArea":"阿蘇地区","category":"expression","synonymGroup":"very","example":"阿蘇の草原の風はたいぎゃ涼しかよ。","exampleMeaning":"阿蘇の草原の風はとても涼しいよ。","note":"阿蘇の雄大な自然を語るときにもぴったりの副詞です。"},
  {"id":"sa-43-3","word":"〜ばい","reading":"ばい","meaning":"〜だよ","regionId":"kyushu","prefecture":"熊本県","subArea":"県北（玉名・山鹿）地区","category":"expression","example":"山鹿の温泉はお湯がとろっとして良かばい。","exampleMeaning":"山鹿の温泉はお湯がとろっとして良いよ。","note":"筑後境の県北一円で親しみを込めて使われます。"},
  {"id":"sa-43-4","word":"さるく","reading":"さるく","meaning":"歩き回る・散策する","regionId":"kyushu","prefecture":"熊本県","subArea":"県北（玉名・山鹿）地区","category":"action","example":"菊池渓谷の遊歩道をゆっくりさるいてきた。","exampleMeaning":"菊池渓谷の遊歩道をゆっくり歩いてきた。","note":"肥筑方言圏の玉名・山鹿でも馴染み深い動詞です。"},
  {"id":"sa-43-5","word":"がらっぱ","reading":"がらっぱ","meaning":"河童（かっぱ）","regionId":"kyushu","prefecture":"熊本県","subArea":"八代・人吉球磨地区","category":"daily","example":"球磨川には昔からがらっぱの伝説があるんだよ。","exampleMeaning":"球磨川には昔から河童の伝説があるんだよ。","note":"球磨・八代・熊本一円で河童を指すユーモラスな名です。"},
  {"id":"sa-43-6","word":"ばってん","reading":"ばってん","meaning":"〜だけれど","regionId":"kyushu","prefecture":"熊本県","subArea":"八代・人吉球磨地区","category":"expression","example":"人吉の川霧は冷たかばってん、すごくきれいだね。","exampleMeaning":"人吉の川霧は冷たいけれど、すごくきれいだね。","note":"熊本全域・人吉球磨でも頻繁に使われる接続助詞です。"},
  {"id":"sa-43-7","word":"なんばしよっと","reading":"なんばしよっと","meaning":"何をしているの？","regionId":"kyushu","prefecture":"熊本県","subArea":"天草諸島地区","category":"greeting","example":"港の堤防でそんな朝早くなんばしよっと？","exampleMeaning":"港の堤防でそんなに朝早く何をしているの？","note":"島原と海を挟んで向かい合う天草でよく聞かれます。"},
  {"id":"sa-43-8","word":"よかばい","reading":"よかばい","meaning":"いいよ・大丈夫だよ","regionId":"kyushu","prefecture":"熊本県","subArea":"天草諸島地区","category":"greeting","synonymGroup":"no_problem","example":"天草のイルカウォッチング、今日乗ってもよかばい！","exampleMeaning":"天草のイルカウォッチング、今日乗っても大丈夫だよ！","note":"島の温かな人柄がそのまま表れた挨拶です。"},
  {"id":"sa-44-1","word":"〜ちゃ","reading":"ちゃ","meaning":"〜だよ・〜なんだ","regionId":"kyushu","prefecture":"大分県","subArea":"県北（中津・宇佐・国東）地区","category":"expression","example":"中津のからあげは揚げたてが最高なんちゃ。","exampleMeaning":"中津のからあげは揚げたてが最高なんだよ。","note":"北九州と文化圏を共有する豊前（県北）らしい語尾表現です。"},
  {"id":"sa-44-2","word":"〜っち","reading":"っち","meaning":"〜って・〜ということだ","regionId":"kyushu","prefecture":"大分県","subArea":"県北（中津・宇佐・国東）地区","category":"expression","example":"明日は国東で大きなお祭りがあるっち。","exampleMeaning":"明日は国東で大きなお祭りがあるんだって。","note":"大分県北・豊前で伝聞を表すときに可愛らしく添えます。"},
  {"id":"sa-44-3","word":"よだきい","reading":"よだきい","meaning":"面倒だ・おっくうだ","regionId":"kyushu","prefecture":"大分県","subArea":"西部・日田（日田・玖珠）地区","category":"feeling","synonymGroup":"tired","example":"盆地の夏は暑くて外に出るのがよだきい。","exampleMeaning":"盆地の夏は暑くて外に出るのがおっくうだ。","note":"日田・玖珠でも疲労や面倒くささを表す定番語です。"},
  {"id":"sa-44-4","word":"〜ばい","reading":"ばい","meaning":"〜だよ","regionId":"kyushu","prefecture":"大分県","subArea":"西部・日田（日田・玖珠）地区","category":"expression","example":"日田の杉林は空気がきれいかばい。","exampleMeaning":"日田の杉林は空気がきれいだよ。","note":"筑後に隣接する日田ならではの肥筑・豊日混交表現です。"},
  {"id":"sa-44-5","word":"しんけん","reading":"しんけん","meaning":"とても・本気で","regionId":"kyushu","prefecture":"大分県","subArea":"県南・豊肥（佐伯・竹田）地区","category":"expression","synonymGroup":"very","example":"佐伯の海は透明度がしんけん高いわ！","exampleMeaning":"佐伯の海は透明度がものすごく高いよ！","note":"大分県全域・県南でも強く強調するときに使われます。"},
  {"id":"sa-45-1","word":"よだきい","reading":"よだきい","meaning":"面倒くさい・疲れた","regionId":"kyushu","prefecture":"宮崎県","subArea":"県北（延岡・日向・高千穂）地区","category":"feeling","synonymGroup":"tired","example":"高千穂の坂道ばかりでちょっとよだきくなった。","exampleMeaning":"高千穂の坂道ばかりで少し疲れて面倒になった。","note":"大分と隣接する県北エリアで親しまれている言葉です。"},
  {"id":"sa-45-2","word":"あんべわりい","reading":"あんべわりい","meaning":"具合が悪い・居心地が悪い","regionId":"kyushu","prefecture":"宮崎県","subArea":"県北（延岡・日向・高千穂）地区","category":"feeling","example":"冷房に当たりすぎて少しあんべわりいなぁ。","exampleMeaning":"冷房に当たりすぎて少し具合が悪いなぁ。","note":"「塩梅悪い」が変化した延岡・県北の生活表現です。"},
  {"id":"sa-45-3","word":"わっぜ","reading":"わっぜ","meaning":"とても・すごく","regionId":"kyushu","prefecture":"宮崎県","subArea":"都城・諸県（旧薩摩領）地区","category":"expression","synonymGroup":"very","example":"都城の霧島おろしは冬わっぜ寒かど！","exampleMeaning":"都城の霧島おろしは冬とても寒いよ！","note":"旧薩摩藩領である都城・諸県に残る鹿児島系表現です。"},
  {"id":"sa-45-4","word":"てげ","reading":"てげ","meaning":"とても・かなり","regionId":"kyushu","prefecture":"宮崎県","subArea":"日南・串間（県南沿岸）地区","category":"expression","synonymGroup":"very","example":"日南海岸から見る水平線はてげきれいやね。","exampleMeaning":"日南海岸から見る水平線はとてもきれいだね。","note":"宮崎市から日南・串間の海沿いでも日常的に使われます。"},
  {"id":"sa-45-5","word":"きばれ","reading":"きばれ","meaning":"頑張れ！","regionId":"kyushu","prefecture":"宮崎県","subArea":"日南・串間（県南沿岸）地区","category":"greeting","synonymGroup":"try_hard","example":"遠泳大会まであともう少し、きばれよ！","exampleMeaning":"遠泳大会まであともう少し、頑張れよ！","note":"南九州沿岸部で応援するときにかける力強い一言です。"},
  {"id":"sa-46-1","word":"よかにせ","reading":"よかにせ","meaning":"イケメン・好青年","regionId":"kyushu","prefecture":"鹿児島県","subArea":"大隅地区","category":"daily","example":"あの人、背が高くてほんによかにせやね。","exampleMeaning":"あの人、背が高くて本当に好青年だね。","note":"大隅・薩摩一円で「二才（青年）の良い人＝美男子」を指します。"},
  {"id":"sa-46-2","word":"きばれ","reading":"きばれ","meaning":"頑張れ","regionId":"kyushu","prefecture":"鹿児島県","subArea":"熊毛（種子島・屋久島）地区","category":"greeting","synonymGroup":"try_hard","example":"屋久島の縄文杉まで諦めずにきばれよ！","exampleMeaning":"屋久島の縄文杉まで諦めずに頑張れよ！","note":"種子島・屋久島でも薩摩系の掛け声として親しまれます。"},
  {"id":"sa-46-3","word":"おやっとさ","reading":"おやっとさ","meaning":"お疲れさま","regionId":"kyushu","prefecture":"鹿児島県","subArea":"熊毛（種子島・屋久島）地区","category":"greeting","example":"長い山歩き、ほんにおやっとさでした。","exampleMeaning":"長い山歩き、本当にお疲れさまでした。","note":"種子島・屋久島でも温かい労いの言葉として交わされます。"},
  {"id":"sa-46-4","word":"ありがっさまりょーた","reading":"ありがっさまりょーた","meaning":"ありがとうございました","regionId":"kyushu","prefecture":"鹿児島県","subArea":"奄美群島地区","category":"greeting","synonymGroup":"thank_you","example":"島を案内してくれて、ありがっさまりょーた。","exampleMeaning":"島を案内してくれて、ありがとうございました。","note":"奄美大島のシマユムタにおける丁寧な感謝の挨拶です。"},
  {"id":"sa-46-5","word":"うがみんしょーらん","reading":"うがみんしょーらん","meaning":"こんにちは（拝み申し上げます）","regionId":"kyushu","prefecture":"鹿児島県","subArea":"奄美群島地区","category":"greeting","example":"うがみんしょーらん、今日もお元気ですか。","exampleMeaning":"こんにちは、今日もお元気ですか。","note":"「拝み奉る」に由来する奄美特有の敬意ある挨拶です。"},
  {"id":"sa-47-1","word":"はいさい","reading":"はいさい","meaning":"こんにちは・やあ（男性の挨拶）","regionId":"ryukyu","prefecture":"沖縄県","subArea":"沖縄本島中部（沖縄市・読谷）地区","category":"greeting","example":"はいさい！今日もいい天気ださーね。","exampleMeaning":"やあこんにちは！今日もいい天気だね。","note":"本島中部〜全域で親しまれている明るい挨拶です（女性は「はいたい」）。"},
  {"id":"sa-47-2","word":"ちゃーびらさい","reading":"ちゃーびらさい","meaning":"ごめんください（訪問時の挨拶）","regionId":"ryukyu","prefecture":"沖縄県","subArea":"沖縄本島中部（沖縄市・読谷）地区","category":"greeting","example":"ちゃーびらさい、今お邪魔してもいいですか？","exampleMeaning":"ごめんください、今お邪魔してもいいですか？","note":"お宅を訪問するときに玄関先でかける丁寧な沖縄の言葉です。"},
  {"id":"sa-47-3","word":"みへでぃろ","reading":"みへでぃろ","meaning":"ありがとう（北部の感謝）","regionId":"ryukyu","prefecture":"沖縄県","subArea":"沖縄本島北部（やんばる・今帰仁）地区","category":"greeting","synonymGroup":"thank_you","example":"美味しい黒糖をいただいて、みへでぃろ。","exampleMeaning":"美味しい黒糖をいただいて、ありがとうございます。","note":"今帰仁・やんばる地域で「にふぇーでーびる」の古形を保つ感謝表現です。"},
  {"id":"sa-47-4","word":"たんでぃがーたんでぃ","reading":"たんでぃがーたんでぃ","meaning":"ありがとうございます（宮古）","regionId":"ryukyu","prefecture":"沖縄県","subArea":"宮古諸島地区","category":"greeting","synonymGroup":"thank_you","example":"いつも島を支えてくれて、たんでぃがーたんでぃ。","exampleMeaning":"いつも島を支えてくれて、ありがとうございます。","note":"宮古方言「みゃーくふつ」を代表する美しい感謝の挨拶です。"},
  {"id":"sa-47-5","word":"んみゃーち","reading":"んみゃーち","meaning":"ようこそいらっしゃい（宮古）","regionId":"ryukyu","prefecture":"沖縄県","subArea":"宮古諸島地区","category":"greeting","synonymGroup":"welcome","example":"宮古島へ、んみゃーち！ゆっくりしていってね。","exampleMeaning":"宮古島へ、ようこそ！ゆっくりしていってね。","note":"宮古空港や島の歓迎ボードにも掲げられている代表的な挨拶です。"},
  {"id":"sa-47-6","word":"みーふぁいゆー","reading":"みーふぁいゆー","meaning":"ありがとうございます（八重山）","regionId":"ryukyu","prefecture":"沖縄県","subArea":"八重山諸島地区","category":"greeting","synonymGroup":"thank_you","example":"温かいおもてなしを本当にみーふぁいゆー。","exampleMeaning":"温かいおもてなしを本当にありがとうございます。","note":"石垣島など八重山地域で使われる伝統的な感謝の挨拶です。"},
  {"id":"sa-47-7","word":"おーりとーり","reading":"おーりとーり","meaning":"ようこそいらっしゃいませ（八重山）","regionId":"ryukyu","prefecture":"沖縄県","subArea":"八重山諸島地区","category":"greeting","synonymGroup":"welcome","example":"石垣島へ、おーりとーり！","exampleMeaning":"石垣島へ、ようこそいらっしゃいませ！","note":"八重山の島々で来訪者を迎え入れる心温まる歓迎の言葉です。"}
];

/**
 * 方言判定・類似検索用の「地域ごとの語尾・特徴表現パターン」
 * 入力された文章やフレーズの中に、これらの語尾や特徴表現が含まれているかを調べます。
 * 任意フィールド：
 *   - position: "end" のときは文節末・文末のみ一致
 *   - matchRegex: 句読点を残したひらがな文に対する厳密一致正規表現
 *   - weightBonus: 識別力の高い表現への加点補正
 */
const DIALECT_PATTERNS = [
  // 北海道
  { pattern: "っしょ", regionId: "hokkaido", label: "〜っしょ", position: "end", matchRegex: /(?<!で)っしょ(?:ね|や|よ|か)?(?=[\s、。！？!?,.]|$)/, weightBonus: 8, note: "北海道でよく使われる確認・推量の語尾（〜でしょう）" },
  { pattern: "さる", regionId: "hokkaido", label: "〜さる", position: "end", matchRegex: /(?:書か|押さ|食べ|飲ま|見|切ら|折ら|取ら|出|開か|閉じ|使わ|言わ|やら|せ|こ|いか|行か)さ(?:る|った|らない|らん|ります)(?=[\s、。！？!?,.]|$)/, weightBonus: 14, note: "北海道独特の「つい〜してしまう」を表す自発の助動詞" },
  { pattern: "なまら", regionId: "hokkaido", label: "なまら", weightBonus: 12, note: "北海道で「とても・すごく」を意味する強調表現" },
  { pattern: "したっけ", regionId: "hokkaido", label: "したっけ", weightBonus: 12, note: "北海道で「そうしたら・それでは」を意味する接続詞" },
  { pattern: "わや", regionId: "hokkaido", label: "わや", position: "any", matchRegex: /(?:^|[\s、。！？!?,.]|めっちゃ|なまら)わや(?:だ|や|に|な|っしょ|べ)?(?=[\s、。！？!?,.]|$)/, weightBonus: 6, note: "北海道（・青森など）で「めちゃくちゃ・台無し」を意味する表現" },
  { pattern: "あずましい", regionId: "hokkaido", label: "あずましい", weightBonus: 14, note: "北海道・青森などで「居心地がよい・快適だ」を意味する表現" },
  { pattern: "なんも", regionId: "hokkaido", label: "なんも", position: "any", matchRegex: /(?:^|[\s、。！？!?,.])なんも(?:ない|だ|さ|だよ|っしょ)?(?=[\s、。！？!?,.]|$)/, weightBonus: 4, note: "北海道で「どういたしまして・気にしないで」を意味する相づち" },
  { pattern: "おささる", regionId: "hokkaido", label: "おささる", weightBonus: 16, note: "北海道で「（ボタンなどが）つい押されてしまう」を表す表現" },
  { pattern: "ゆるくない", regionId: "hokkaido", label: "ゆるくない", weightBonus: 10, note: "北海道で「大変だ・楽ではない」を意味する表現" },
  { pattern: "しゃっこい", regionId: "hokkaido", label: "しゃっこい", weightBonus: 12, note: "北海道・東北で「（水などが）とても冷たい」を意味する表現" },

  // 東北
  { pattern: "だべ", regionId: "tohoku", label: "〜だべ", position: "end", matchRegex: /だべ(?:さ|な|よ|か|ぇ|っす)?(?=[\s、。！？!?,.]|$)/, weightBonus: 12, note: "東北や北関東で広く使われる推量・確認の語尾" },
  { pattern: "っちゃ", regionId: "tohoku", label: "〜っちゃ", position: "end", matchRegex: /(?:んだ|だ|ね|べ|す|け|な|る|た|い)っちゃ(?:ね|よ|な|け)?(?=[\s、。！？!?,.]|$)/, weightBonus: 10, note: "宮城（仙台弁）や東北で使われる強調・同意の語尾" },
  { pattern: "けろ", regionId: "tohoku", label: "〜けろ", position: "end", matchRegex: /(?:て|で|し|く|い|お)けろ(?:な|や|よ)?(?=[\s、。！？!?,.]|$)/, weightBonus: 12, note: "東北で「〜してください・〜して」を表す丁寧・親しみの表現" },
  { pattern: "んだ", regionId: "tohoku", label: "んだ〜", position: "any", matchRegex: /(?:^|[\s、。！？!?,.])んだ(?:な|ね|よ|べ|っちゃ|がら|ど|じゃ|ばって|けんど|ども|っす)?(?=[\s、。！？!?,.]|$)/, weightBonus: 10, note: "東北で「そうだ・その通り」を意味する相づち・接続" },
  { pattern: "めんこ", regionId: "tohoku", label: "めんこ〜", weightBonus: 10, note: "東北〜北海道で「かわいい」を表す語幹" },
  { pattern: "せば", regionId: "tohoku", label: "せば〜", position: "any", matchRegex: /(?:^|[\s、。！？!?,.])せば(?:な|ね|また|だ|ま|や)?/, weightBonus: 12, note: "青森・東北で「それでは（せばな・せばね）」を表す表現" },
  { pattern: "へば", regionId: "tohoku", label: "へば〜", position: "any", matchRegex: /(?:^|[\s、。！？!?,.])へば(?:な|ね|また|だ|ま|や)?/, weightBonus: 12, note: "青森・東北で「それでは（へばな・へばね）」を表す表現" },
  { pattern: "たんげ", regionId: "tohoku", label: "たんげ", weightBonus: 14, note: "青森（津軽弁）で「とても・すごく」を意味する強調表現" },
  { pattern: "めぇじゃ", regionId: "tohoku", label: "〜めぇじゃ", position: "end", matchRegex: /めぇじゃ(?=[\s、。！？!?,.]|$)/, weightBonus: 16, note: "青森（津軽弁）で「美味しいよ」などを表す表現" },
  { pattern: "はんで", regionId: "tohoku", label: "〜はんで", position: "end", matchRegex: /はんで(?:な|ね|さ)?(?=[\s、。！？!?,.]|$)/, weightBonus: 14, note: "青森（津軽弁）で「〜だから」を表す理由の語尾" },
  { pattern: "だす", regionId: "tohoku", label: "〜だす", position: "end", matchRegex: /(?:ん|の|だ|す)だす(?=[\s、。！？!?,.]|$)/, weightBonus: 8, note: "岩手・秋田・山形などで使われる丁寧な語尾（〜です）" },
  { pattern: "ごしゃぐ", regionId: "tohoku", label: "ごしゃぐ", weightBonus: 14, note: "東北（宮城・山形・福島など）で「怒る・叱る」を意味する動詞" },
  { pattern: "いづい", regionId: "tohoku", label: "いづい", weightBonus: 14, note: "宮城・岩手・山形などで「しっくりこない・違和感がある」を表す表現" },
  { pattern: "がおる", regionId: "tohoku", label: "がおる", weightBonus: 14, note: "東北（秋田・山形など）で「ひどく疲れる・弱る」を表す表現" },

  // 関東
  { pattern: "だっぺ", regionId: "kanto", label: "〜だっぺ", position: "end", matchRegex: /だっぺ(?:よ|な|ね|か|よぉ)?(?=[\s、。！？!?,.]|$)/, weightBonus: 14, note: "茨城・栃木・千葉など関東でよく使われる語尾" },
  { pattern: "じゃん", regionId: "kanto", label: "〜じゃん", position: "end", matchRegex: /じゃん(?:か|ね|よ)?(?=[\s、。！？!?,.]|$)/, weightBonus: 4, note: "神奈川・東海から広まった同意を求める語尾" },
  { pattern: "べらぼう", regionId: "kanto", label: "べらぼう", weightBonus: 14, note: "東京の下町（江戸言葉）の強い強調表現" },
  { pattern: "おっか", regionId: "kanto", label: "おっかない", matchRegex: /おっかな(?:い|ぇ|く|くて|さ|かっ)/, weightBonus: 10, note: "東京・関東圏で使われる「おっかない（怖い）」などの表現" },
  { pattern: "ごじゃっぺ", regionId: "kanto", label: "ごじゃっぺ", weightBonus: 16, note: "茨城で「でたらめ・いい加減」を意味する表現" },
  { pattern: "だいじ", regionId: "kanto", label: "だいじ（大丈夫）", matchRegex: /だいじ(?:だ|だよ|っす|か|け|な)?(?=[\s、。！？!?,.]|$)/, weightBonus: 8, note: "栃木・茨城・北関東で「大丈夫」を意味する表現" },
  { pattern: "てやんでぇ", regionId: "kanto", label: "てやんでぇ", weightBonus: 16, note: "東京の下町（江戸言葉）の威勢のよい感嘆表現" },
  { pattern: "ちばらぎ", regionId: "kanto", label: "ちばらぎ", weightBonus: 10, note: "千葉・茨城エリアの俗称表現" },
  { pattern: "っぺ", regionId: "kanto", label: "〜っぺ", matchRegex: /(?:い|な|る|た|ね|よ|だ)っぺ(?:な|よ|ね|か)?(?=[\s、。！？!?,.]|$)/, weightBonus: 10, note: "茨城・栃木・千葉など関東北部で使われる推量の語尾（〜だろう）" },

  // 北陸
  { pattern: "まいけ", regionId: "hokuriku", label: "〜まいけ", position: "end", matchRegex: /まいけ(?=[\s、。！？!?,.]|$)/, weightBonus: 16, note: "富山・石川など北陸で「〜しませんか」を表す勧誘表現" },
  { pattern: "きときと", regionId: "hokuriku", label: "きときと", weightBonus: 16, note: "富山・北陸で「新鮮な・生き生きした」を表す表現" },
  { pattern: "きのどく", regionId: "hokuriku", label: "きのどく〜", matchRegex: /きのどく(?:な|や|やね|やちゃ|なもん)/, weightBonus: 10, note: "北陸で「ありがとう・すみません」を表す感謝表現" },
  { pattern: "あんやと", regionId: "hokuriku", label: "あんやと", weightBonus: 16, note: "石川（金沢弁）で「ありがとう」を意味する挨拶" },
  { pattern: "ちゃ", regionId: "hokuriku", label: "〜ちゃ（北陸）", position: "end", matchRegex: /(?:だ|や|な|だっ|る)ちゃ(?=[\s、。！？!?,.]|$)/, weightBonus: 6, note: "富山などで使われる語尾（〜だよ・〜だね）" },
  { pattern: "ほや", regionId: "hokuriku", label: "ほや〜", position: "any", matchRegex: /(?:^|[\s、。！？!?,.])ほや(?:ね|な|の|さかい|で|ちゃ|けど|ろ)?(?=[\s、。！？!?,.]|$)/, weightBonus: 10, note: "福井・石川など北陸で「そうだよ・そうだね」を表す相づち" },
  { pattern: "まっし", regionId: "hokuriku", label: "〜まっし", position: "end", matchRegex: /(?:し|き|い|たべ|み|行|言)まっし(?=[\s、。！？!?,.]|$)/, weightBonus: 16, note: "石川（金沢弁）で「〜してください・〜しなさい」を表す表現" },
  { pattern: "だらぶち", regionId: "hokuriku", label: "だらぶち", weightBonus: 16, note: "富山・石川などで「ばか・あほ」を意味する表現" },
  { pattern: "つるつるいっぱい", regionId: "hokuriku", label: "つるつるいっぱい", weightBonus: 18, note: "福井で「（コップに）なみなみ注がれた状態」を表す表現" },
  { pattern: "げんね", regionId: "hokuriku", label: "〜げんね", position: "end", matchRegex: /(?:ん|な|る|た|や|だ)げん(?:ね|よ|て|けど)?(?=[\s、。！？!?,.]|$)/, weightBonus: 12, note: "石川（金沢弁）で「〜なんだよ・〜だから」を表す語尾" },

  // 東海・東山
  { pattern: "ずら", regionId: "tokai_tosan", label: "〜ずら", position: "end", matchRegex: /ずら(?:よ|ね|か|な)?(?=[\s、。！？!?,.]|$)/, weightBonus: 14, note: "山梨・長野・静岡で使われる「〜だろう」の語尾" },
  { pattern: "だら", regionId: "tokai_tosan", label: "〜だら", position: "end", matchRegex: /(?:だ|や|な|る|た|い|ん|じゃ|っ)だら(?:ぁ|よ|ね|か)?(?=[\s、。！？!?,.]|$)/, weightBonus: 10, note: "静岡・三河などで使われる「〜でしょ」の語尾" },
  { pattern: "だに", regionId: "tokai_tosan", label: "〜だに", position: "end", matchRegex: /だに(?:ぃ|ね|よ)?(?=[\s、。！？!?,.]|$)/, weightBonus: 12, note: "長野・静岡・愛知などで使われる「〜だよ」の語尾" },
  { pattern: "だがや", regionId: "tokai_tosan", label: "〜だがや", position: "end", matchRegex: /だが(?:や|ね|ぁ)(?=[\s、。！？!?,.]|$)/, weightBonus: 16, note: "愛知（名古屋弁）で使われる「〜だよ」の強調語尾" },
  { pattern: "みゃあ", regionId: "tokai_tosan", label: "〜みゃあ", position: "end", matchRegex: /みゃ(?:あ|ぁ)(?=[\s、。！？!?,.]|$)/, weightBonus: 16, note: "名古屋弁などで「〜しよう／〜だろう」を表す語尾" },
  { pattern: "でら", regionId: "tokai_tosan", label: "でら〜", matchRegex: /(?:^|[\s、。！？!?,.]|も)でら(?!っ|い|れ|す|し|る|め|き|く)/, weightBonus: 12, note: "愛知・名古屋で「とても・すごく」を意味する強調表現" },
  { pattern: "どえりゃあ", regionId: "tokai_tosan", label: "どえりゃあ", weightBonus: 16, note: "愛知（名古屋弁）で「とても・すごく」を意味する強調表現" },
  { pattern: "やろまい", regionId: "tokai_tosan", label: "〜やろまい", position: "end", matchRegex: /(?:やろ|行こ|食べ|飲も|しよ)まい(?=[\s、。！？!?,.]|$)/, weightBonus: 14, note: "愛知・静岡・長野などで「〜しようよ」を表す勧誘表現" },
  { pattern: "ずく", regionId: "tokai_tosan", label: "ずく", matchRegex: /(?:^|[\s、。！？!?,.])ずく(?:が|を|なし|だ|に|の)/, weightBonus: 14, note: "長野（信州）で「気力・根気・手間を惜しまない心」を意味する言葉" },
  { pattern: "けった", regionId: "tokai_tosan", label: "けった", weightBonus: 12, note: "愛知・岐阜・三重で「自転車（けったましん）」を意味する言葉" },
  { pattern: "こぴっと", regionId: "tokai_tosan", label: "こぴっと", weightBonus: 16, note: "山梨（甲州弁）で「しっかり・きちんと」を意味する副詞" },
  { pattern: "じゃんね", regionId: "tokai_tosan", label: "〜じゃんね", position: "end", matchRegex: /じゃんね(?=[\s、。！？!?,.]|$)/, weightBonus: 6, note: "静岡・長野・愛知東部などで親しみを込めて同意を求める語尾" },

  // 近畿（関西）
  { pattern: "どない", regionId: "kansai", label: "どない", weightBonus: 14, note: "関西圏で「どのように・どう」を意味する疑問詞（どないしたん・どないせっちゅうねん）" },
  { pattern: "こない", regionId: "kansai", label: "こない／そない", matchRegex: /(?:こない|そない)(?:に|な|だ|や|す|し|言|思|なる)/, weightBonus: 10, note: "関西圏で「このように／そのように」を意味する指示詞" },
  { pattern: "っちゅうねん", regionId: "kansai", label: "〜っちゅうねん", position: "end", matchRegex: /(?:っ)?ちゅうねん(?=[\s、。！？!?,.]|$)/, weightBonus: 26, note: "関西圏で「〜だと言っているんだ！」と強くツッコむ・強調する語尾" },
  { pattern: "とんねん", regionId: "kansai", label: "〜とんねん／てんねん", position: "end", matchRegex: /(?:とん|てん|おん|やん)ねん(?=[\s、。！？!?,.]|$)/, weightBonus: 22, note: "関西圏で「〜しているんだ／〜なんだ」を強く表す進行・断定の語尾" },
  { pattern: "なんでやねん", regionId: "kansai", label: "なんでやねん", weightBonus: 26, note: "関西圏を代表するツッコミ表現（どうしてなんだよ）" },
  { pattern: "やねん", regionId: "kansai", label: "〜やねん", position: "end", matchRegex: /やねん(?:けど|な|か|て|もん|わ)?(?=[\s、。！？!?,.]|$)/, weightBonus: 18, note: "大阪・関西圏を代表する断定・説明の語尾" },
  { pattern: "ねん", regionId: "kansai", label: "〜ねん", position: "end", matchRegex: /(?<!きょ|らい|き|ざん|まい|なん|せん|まん|む|り|しゅう|いち|に|さん|し|ご|ろく|はち|く|じゅう|せい|しょう|ろう|しん|ほん|えい|あん|そう|かね|ちょう|じゅく|ぶん|はん|ほう|ゆう|けい|ねん)ねん(?:けど|な|か|て|わ|もん)?(?=[\s、。！？!?,.]|$)/, weightBonus: 14, note: "関西圏で「〜なんだよ／〜だよ」と強調・説明する終助詞（年・念などの漢字語とは区別）" },
  { pattern: "へん", regionId: "kansai", label: "〜へん", position: "end", matchRegex: /(?:[あかさたなはまやらわがざだばぱ]へん|できへん|わからへん|いかへん|こーへん|しーへん|たべへん|みーへん|やれへん|ならへん)(?:よ|な|ね|わ|で|から|けど|ん|し)?(?=[\s、。！？!?,.]|$)/, weightBonus: 10, note: "関西圏で「〜しない」を表す否定表現" },
  { pattern: "やん", regionId: "kansai", label: "〜やん", position: "end", matchRegex: /(?:[あ-んー])やん(?:か|け|な|ね|の|て|わ)?(?=[\s、。！？!?,.]|$)/, weightBonus: 10, note: "関西圏で「〜じゃないか」を表す親しみの語尾" },
  { pattern: "さかい", regionId: "kansai", label: "〜さかい", position: "end", matchRegex: /(?:や|だ|る|た|い|ん|ない|へん|す|で)?さかい(?:に|な|ね)?(?=[\s、。！？!?,.]|$)/, weightBonus: 14, note: "京都・大阪・奈良など関西の伝統的な理由の接続詞（〜だから）" },
  { pattern: "めっちゃ", regionId: "kansai", label: "めっちゃ", weightBonus: 12, note: "関西から全国に広まった「とても」を表す強調語" },
  { pattern: "おおきに", regionId: "kansai", label: "おおきに", weightBonus: 16, note: "京都・大阪で使われる感謝の挨拶（ありがとう）" },
  { pattern: "せや", regionId: "kansai", label: "せや〜", matchRegex: /(?:^|[\s、。！？!?,.])せや(?:な|ねん|ろ|で|から|けど|けどな|わ|さかい|もんな|んか)?(?=[\s、。！？!?,.]|$)/, weightBonus: 14, note: "関西で「そうだよ（せやねん・せやな）」を表す相づち" },
  { pattern: "ほな", regionId: "kansai", label: "ほな", matchRegex: /(?:^|[\s、。！？!?,.])ほな(?:な|ね|また|またな|いくで|いこか|さいなら|ねん)?/, weightBonus: 14, note: "関西で「それでは・じゃあ」を意味する接続詞" },
  { pattern: "ほんで", regionId: "kansai", label: "ほんで", matchRegex: /(?:^|[\s、。！？!?,.])ほんで(?:な|も|また|どない|どう)?/, weightBonus: 12, note: "関西で「それで・そして」を意味する接続詞" },
  { pattern: "しとう", regionId: "kansai", label: "〜しとう／っとう", position: "end", matchRegex: /(?:し|い|き|み|たべ|っ)とう(?:ねん|よ|で|な|か|やん|ん|と)?(?=[\s、。！？!?,.]|$)/, weightBonus: 12, note: "兵庫（神戸弁）などで「〜している」を表す表現" },
  { pattern: "あかん", regionId: "kansai", label: "あかん", weightBonus: 14, note: "関西圏で「ダメだ・いけない」を意味する表現" },
  { pattern: "ほんま", regionId: "kansai", label: "ほんま", weightBonus: 12, note: "関西圏で「本当・本当に」を意味する副詞" },
  { pattern: "なんぼ", regionId: "kansai", label: "なんぼ", weightBonus: 12, note: "関西圏で「いくら・どれほど」を意味する疑問詞" },
  { pattern: "やろ", regionId: "kansai", label: "〜やろ", position: "end", matchRegex: /(?:[あ-んー])やろ(?:う|な|ね|か|が|がい|て|に)?(?=[\s、。！？!?,.]|$)/, weightBonus: 8, note: "関西圏で「〜だろう／〜でしょ」を表す推量の語尾" },
  { pattern: "やで", regionId: "kansai", label: "〜やで", position: "end", matchRegex: /(?:[あ-んー])やで(?:ぇ|な|ほんま|しかし)?(?=[\s、。！？!?,.]|$)/, weightBonus: 10, note: "関西圏で「〜だよ」を表す念押し・親しみの語尾" },
  { pattern: "どす", regionId: "kansai", label: "〜どす", position: "end", matchRegex: /どす(?:え|なぁ|な|か|やろ|なぁ)?(?=[\s、。！？!?,.]|$)/, weightBonus: 14, note: "京都（京言葉）の丁寧な断定語尾（〜です）" },
  { pattern: "はる", regionId: "kansai", label: "〜はる", position: "end", matchRegex: /(?:し|言わ|行か|食べ|飲ま|見|書か|読ま|やら|来|おら|寝|持た|買わ|使わ|乗ら|知ら|持っ|やっ|行っ|食べ|待っ|帰ら)は(?:る|った|り|りやす|ります|らん|れへん)(?=[\s、。！？!?,.]|$)/, weightBonus: 10, note: "京都・大阪など関西で親しみを込めて使う敬語表現（〜なさる）" },
  { pattern: "さらす", regionId: "kansai", label: "〜さらす", matchRegex: /(?:し|言|や|行|書|見|食|乗|ぶっ)さら(?:す|し|せ|した|して|しとん|しやが)/, weightBonus: 14, note: "関西圏で「（乱暴に）〜しやがる」を表す強い動詞表現" },
  { pattern: "べっちょない", regionId: "kansai", label: "べっちょない", weightBonus: 18, note: "兵庫（播州弁）で「大丈夫だ・問題ない」を意味する表現" },
  { pattern: "ごっつい", regionId: "kansai", label: "ごっつい", weightBonus: 14, note: "関西圏（特に兵庫・大阪）で「とても・すごい」を意味する表現" },
  { pattern: "だんない", regionId: "kansai", label: "だんない", weightBonus: 16, note: "京都・滋賀などで「構わない・大丈夫」を意味する表現" },
  { pattern: "やんか", regionId: "kansai", label: "〜やんか", position: "end", matchRegex: /やんか(?:ぁ|な|ね)?(?=[\s、。！？!?,.]|$)/, weightBonus: 14, note: "関西圏で「〜じゃないか」と念押しする語尾" },
  { pattern: "だっせ", regionId: "kansai", label: "〜だっせ", position: "end", matchRegex: /だっせ(?=[\s、。！？!?,.]|$)/, weightBonus: 16, note: "大阪（河内・船場など）で使われる「〜ですよ」を表す表現" },
  { pattern: "どないしたん", regionId: "kansai", label: "〜したん／なんや", position: "end", matchRegex: /(?:どないしたん|なんやねん|なんやそれ|なにしてんねん|何してんねん|あほちゃうか|しばくぞ)/, weightBonus: 18, note: "関西圏でよく使われる定型の問いかけ・ツッコミ表現" },
  { pattern: "てんけど", regionId: "kansai", label: "〜てんけど／ねんけど", matchRegex: /(?:てん|ねん|しとん|しとったん)けど/, weightBonus: 14, note: "関西圏で会話をつなぐ「〜したんだけど／〜なんだけど」の表現" },
  { pattern: "がな", regionId: "kansai", label: "〜がな", position: "end", matchRegex: /(?:ない|やん|ん|だ|や|る|た|い|す|ま)がな(?=[\s、。！？!?,.]|$)/, weightBonus: 16, note: "関西圏で念押し・ツッコミを表す語尾（〜じゃないか／〜だよ）" },
  { pattern: "よし", regionId: "kansai", label: "〜よし", position: "end", matchRegex: /(?:行き|いき|食べ|たべ|見|み|し|来|き|やり|待ち|寝|起き|帰り)よし(?=[\s、。！？!?,.]|$)/, weightBonus: 16, note: "京都・大阪など関西で「〜しなさい／〜していきなさい」を表す柔らかい命令・勧め" },
  { pattern: "かて", regionId: "kansai", label: "〜かて", matchRegex: /(?:言うた|ゆうた|した|行った|見た|食べた|それ|あんた|うち|わし)かて/, weightBonus: 14, note: "関西圏で「〜だって／〜ても」を意味する助詞" },
  { pattern: "しゃあない", regionId: "kansai", label: "しゃあない", weightBonus: 14, note: "関西圏で「仕方がない」を意味する表現" },
  { pattern: "しんどい", regionId: "kansai", label: "しんどい", matchRegex: /しんど(?:い|く|かっ|さ|なる|う)/, weightBonus: 8, note: "関西から広まった「疲れた・つらい」を表す表現" },
  { pattern: "行こか", regionId: "kansai", label: "〜行こか／食べよか", position: "end", matchRegex: /(?:行こ|いこ|食べよ|たべよ|しよ|みよ|帰ろ|かえろ|飲も|のも)か(?=[\s、。！？!?,.]|$)/, weightBonus: 8, note: "関西圏でよく使われる勧誘表現（〜しようか）" },
  { pattern: "んと", regionId: "kansai", label: "〜んと（〜しないと）", matchRegex: /(?:帰ら|かえら|行か|いか|せ|食べ|たべ|やら|言わ|見)んと(?:あかん|怒られ|間に合|いけん|だめ)/, weightBonus: 12, note: "関西・西日本で「〜しないと（ダメ・怒られる）」を表す否定条件の表現" },
  { pattern: "はよう", regionId: "kansai", label: "はよう", matchRegex: /(?:^|[\s、。！？!?,.])はよ(?:う|ぉ)?(?:せ|し|行|い|帰|かえ|来|こ|食|たべ|寝)/, weightBonus: 12, note: "関西・西日本で「早く」を意味する表現" },
  { pattern: "そんなん", regionId: "kansai", label: "そんなん／こんなん", matchRegex: /(?:そんなん|こんなん|あんなん|どんなん)/, weightBonus: 12, note: "関西圏で「そんなの／こんなの」を表す表現" },

  // 中国
  { pattern: "じゃけぇ", regionId: "chugoku", label: "〜じゃけぇ", position: "end", matchRegex: /じゃけ(?:ぇ|え)(?:な|ね|よ)?(?=[\s、。！？!?,.]|$)/, weightBonus: 18, note: "広島・山口など山陽地方を代表する理由の語尾（〜だから）" },
  { pattern: "じゃけん", regionId: "chugoku", label: "〜じゃけん", position: "end", matchRegex: /じゃけん(?:な|ね|よ)?(?=[\s、。！？!?,.]|$)/, weightBonus: 16, note: "広島・岡山・愛媛などで使われる理由の語尾" },
  { pattern: "ほいじゃ", regionId: "chugoku", label: "ほいじゃ〜", matchRegex: /ほいじゃ(?:けぇ|けん|な|また|ぁ)?/, weightBonus: 16, note: "広島・山口などで「それじゃあ／だから」を意味する表現" },
  { pattern: "ぶち", regionId: "chugoku", label: "ぶち", matchRegex: /(?:^|[\s、。！？!?,.])ぶち(?!こ|切|壊|抜|か|当|のめ|ぎれ|あけ)/, weightBonus: 12, note: "山口・広島で「とても・すごく」を意味する強調表現" },
  { pattern: "ぼっけぇ", regionId: "chugoku", label: "ぼっけぇ", weightBonus: 18, note: "岡山で「すごく・ものすごく」を意味する強調表現" },
  { pattern: "もんげー", regionId: "chugoku", label: "もんげー", weightBonus: 18, note: "岡山で「すごい・ものすごい」を意味する強調表現" },
  { pattern: "ちょる", regionId: "chugoku", label: "〜ちょる", position: "end", matchRegex: /(?:し|い|き|み|べ|たべ|っ|ん|り|と)ちょる(?:けぇ|けん|ん|よ|ね|な)?(?=[\s、。！？!?,.]|$)/, weightBonus: 14, note: "山口・中国地方で使われる進行・状態の表現（〜している）" },
  { pattern: "だんだん", regionId: "chugoku", label: "だんだん", matchRegex: /(?:^|[\s、。！？!?,.])だんだん(?:ね|な|です|ございます)?(?=[\s、。！？!?,.]|$)/, weightBonus: 10, note: "島根（出雲地方）で使われる感謝の挨拶（ありがとう）" },
  { pattern: "たう", regionId: "chugoku", label: "たう／たわん", matchRegex: /(?:手が|そこに|まで)?たわ(?:ん|ない)|(?<![あ-ん])たう(?=[\s、。！？!?,.]|$)/, weightBonus: 8, note: "広島・岡山など中国地方で「（手が）届く」を意味する動詞" },
  { pattern: "じゃろ", regionId: "chugoku", label: "〜じゃろ", position: "end", matchRegex: /じゃろ(?:う|ぉ|が|な|ね|ぅ)?(?=[\s、。！？!?,.]|$)/, weightBonus: 12, note: "広島・岡山・山口などで「〜だろう」を表す推量の語尾" },
  { pattern: "てみ", regionId: "chugoku", label: "〜てみ", matchRegex: /(?:食べ|たべ|見|み|行っ|いっ|やっ|聞い|飲ん)てみ(?:ぃ|い)?(?=[\s、。！？!?,.]|$)/, weightBonus: 8, note: "中国・四国など西日本で「〜してみて」を表す勧誘表現" },

  // 四国
  { pattern: "やき", regionId: "shikoku", label: "〜やき", position: "end", matchRegex: /(?:や|だ|る|た|い|ん|ない|じゃ)?やき(?:ね|な|に|え|よ)?(?=[\s、。！？!?,.]|$)/, weightBonus: 14, note: "高知（土佐弁）で「〜だから」を表す理由の語尾" },
  { pattern: "ぜよ", regionId: "shikoku", label: "〜ぜよ", position: "end", matchRegex: /ぜよ(?=[\s、。！？!?,.]|$)/, weightBonus: 18, note: "高知（土佐弁）を代表する断定・念押しの語尾" },
  { pattern: "よる", regionId: "shikoku", label: "〜よる", position: "end", matchRegex: /(?:降り|食べ|飲み|行き|言い|やり|見|し|き|走り|歩き|待ち|書き|読み|鳴り|吹き|遊び|寝|起き|話し|働き|帰り)よる(?:けん|わ|ぞ|よ|ね|な|ん)?(?=[\s、。！？!?,.]|$)/, weightBonus: 14, note: "四国・中国地方で「今〜している最中」を表す進行形" },
  { pattern: "でないで", regionId: "shikoku", label: "〜でないで", position: "end", matchRegex: /でないで(?=[\s、。！？!?,.]|$)/, weightBonus: 18, note: "徳島（阿波弁）で「〜じゃないか」を表す特徴的な語尾" },
  { pattern: "こじゃんと", regionId: "shikoku", label: "こじゃんと", weightBonus: 18, note: "高知（土佐弁）で「思いっきり・たっぷりと」を表す副詞" },
  { pattern: "けん", regionId: "shikoku", label: "〜けん", position: "end", matchRegex: /(?:や|だ|じゃ|る|た|ない|よる|とる|ちょる|っ|おいしい|うまい|さむい|あつい|たかい|やすい|ひろい|せまい|つよい|よわい|はやい|おそい|すごい|いい|よい|わるい|かわいい|たのしい|うれしい|かなしい|さびしい|むずかしい|やさしい|いそがしい|しんどい|ねむい|だるい|いたい|こわい|つらい|おもい|かるい|ながい|みじかい|おおきい|ちいさい|あたらしい|ふるい|近い|遠い|高い|安い|寒い|暑い|旨い|美味い|多い|少ない)けん(?:な|ね|よ|さ|ぞ)?(?=[\s、。！？!?,.]|$)/, weightBonus: 10, note: "四国・九州・中国地方で広く使われる理由の語尾（〜だから）" },
  { pattern: "まっこと", regionId: "shikoku", label: "まっこと", weightBonus: 16, note: "高知（土佐弁）で「本当に・まったく」を表す副詞" },
  { pattern: "やけん", regionId: "shikoku", label: "〜やけん", position: "end", matchRegex: /やけん(?:な|ね|よ|ぞ)?(?=[\s、。！？!?,.]|$)/, weightBonus: 16, note: "愛媛・香川・徳島など四国で広く使われる理由の語尾（〜だから）" },
  { pattern: "なんしょん", regionId: "shikoku", label: "なんしょん", weightBonus: 16, note: "香川（讃岐弁）・愛媛などで「何をしているの？」を表す表現" },
  { pattern: "ぞなもし", regionId: "shikoku", label: "〜ぞなもし", position: "end", matchRegex: /ぞなもし(?=[\s、。！？!?,.]|$)/, weightBonus: 18, note: "愛媛（松山弁）の伝統的な語尾（〜ですよ・〜ですね）" },

  // 九州
  { pattern: "ばい", regionId: "kyushu", label: "〜ばい", position: "end", matchRegex: /(?:だ|や|な|る|た|い|ん|と|か|じゃ|っ)?ばい(?=[\s、。！？!?,.]|$)/, weightBonus: 14, note: "福岡・長崎・熊本など九州全域で親しまれる断定・念押しの語尾" },
  { pattern: "たい", regionId: "kyushu", label: "〜たい", position: "end", matchRegex: /(?<![べみきしりちにもうくぐすつぬふむゆるえけせてねへめれおこそとのほもよろを])(?:と|な|だ|や|じゃ|ん|か|っ|の|る|す)たい(?=[\s、。！？!?,.]|$)/, weightBonus: 12, note: "九州全域で使われる「〜だよ・〜なんだ」を表す語尾（動詞＋たいの希望形とは区別）" },
  { pattern: "とっと", regionId: "kyushu", label: "〜とっと", position: "end", matchRegex: /(?:し|い|き|み|たべ|っ|よ)とっと(?:ね|よ|か)?(?=[\s、。！？!?,.]|$)/, weightBonus: 16, note: "福岡・佐賀などで「〜しているの？」を表す表現" },
  { pattern: "なんしよっと", regionId: "kyushu", label: "なんしよっと", weightBonus: 18, note: "福岡（博多弁）で「何をしているの？」を表す表現" },
  { pattern: "うまか", regionId: "kyushu", label: "うまか", weightBonus: 12, note: "九州のカ語尾（美味しい）を使った表現" },
  { pattern: "よか", regionId: "kyushu", label: "よか〜", matchRegex: /(?:^|[\s、。！？!?,.])よか(?:よ|ばい|たい|ね|な|ろ|ろう|っ|です|ですよ)?(?=[\s、。！？!?,.]|$)/, weightBonus: 10, note: "九州全域で「良い・構わない」を意味するカ語尾" },
  { pattern: "ばり", regionId: "kyushu", label: "ばり", matchRegex: /(?:^|[\s、。！？!?,.])ばり(?!か|こ|ん|り|あ|っ)/, weightBonus: 12, note: "福岡（博多弁）で「とても・すごく」を意味する強調語" },
  { pattern: "てげ", regionId: "kyushu", label: "てげ", matchRegex: /(?:^|[\s、。！？!?,.])てげ(?:な|ぇ|え|だ|や|う)?/, weightBonus: 12, note: "宮崎で「とても・すごく」を意味する強調語" },
  { pattern: "わっぜ", regionId: "kyushu", label: "わっぜ", weightBonus: 16, note: "鹿児島（薩摩弁）で「ものすごく」を意味する強調語" },
  { pattern: "どげん", regionId: "kyushu", label: "どげん", weightBonus: 14, note: "九州で「どのように・どう」を意味する疑問詞" },
  { pattern: "がばい", regionId: "kyushu", label: "がばい", weightBonus: 16, note: "佐賀で「とても・すごく」を意味する強調表現" },
  { pattern: "しんけん", regionId: "kyushu", label: "しんけん", weightBonus: 12, note: "大分で「とても・本気で」を意味する強調表現" },
  { pattern: "じゃっど", regionId: "kyushu", label: "〜じゃっど", position: "end", matchRegex: /(?:じゃっど|ごわんど|もす|じゃんど)(?=[\s、。！？!?,.]|$)/, weightBonus: 18, note: "鹿児島（薩摩弁）を代表する断定の語尾" },
  { pattern: "せからしか", regionId: "kyushu", label: "せからしか", weightBonus: 16, note: "福岡・長崎・佐賀など九州北部で「うるさい・煩わしい」を意味する表現" },
  { pattern: "むしゃんよか", regionId: "kyushu", label: "むしゃんよか", weightBonus: 18, note: "熊本で「かっこいい・凛々しい」を意味する表現" },
  { pattern: "とよ", regionId: "kyushu", label: "〜とよ", position: "end", matchRegex: /(?:た|る|い|ん|っ|だ|や|とっ|しよっ|よっ)とよ(?=[\s、。！？!?,.]|$)/, weightBonus: 18, note: "福岡（博多弁）など九州北部で「〜なんだよ／〜だよ」を表す語尾" },
  { pattern: "とった", regionId: "kyushu", label: "〜とった", matchRegex: /(?:行っ|いっ|待っ|まっ|食べ|たべ|見|み|し|言っ|寝|起き|座っ|立っ|乗っ|走っ|遊ん)とった(?:ん|と|ばい|たい|よ|ね|ろ)?/, weightBonus: 16, note: "九州・西日本で「〜していた」を表す表現" },
  { pattern: "とる", regionId: "kyushu", label: "〜とる", position: "end", matchRegex: /(?:し|い|き|み|たべ|っ|ん|待っ|行っ)とる(?:と|ばい|たい|よ|けん|ん)?(?=[\s、。！？!?,.]|$)/, weightBonus: 10, note: "九州・西日本で「〜している」を表す進行・状態表現" },
  { pattern: "ちゃけど", regionId: "kyushu", label: "〜ちゃけど", matchRegex: /ちゃけど/, weightBonus: 14, note: "九州（福岡・大分・宮崎など）で「〜なんだけど」を表す接続表現" },

  // 琉球・沖縄
  { pattern: "やさ", regionId: "ryukyu", label: "〜やさ", position: "end", matchRegex: /(?:る|い|だ|や|ん|た|な|ない|し|るん)?やさ(?:ぁ|ね|よ)?(?=[\s、。！？!?,.]|$)/, weightBonus: 12, note: "沖縄で「〜だね・〜だよ」を表す柔らかい語尾" },
  { pattern: "びーん", regionId: "ryukyu", label: "〜びーん", position: "end", matchRegex: /(?:い|え|でー|やい|し)びーん(?=[\s、。！？!?,.]|$)/, weightBonus: 18, note: "沖縄の丁寧な語尾（〜でございます）" },
  { pattern: "ちゅら", regionId: "ryukyu", label: "ちゅら", matchRegex: /(?:^|[\s、。！？!?,.])ちゅら(?:さん|かーぎー|うみ|星|島|び|あ)?/, weightBonus: 12, note: "沖縄で「美しい・清らかな」を意味する言葉" },
  { pattern: "めんそーれ", regionId: "ryukyu", label: "めんそーれ", weightBonus: 18, note: "沖縄で「いらっしゃいませ・ようこそ」を意味する挨拶" },
  { pattern: "はいさい", regionId: "ryukyu", label: "はいさい／はいたい", matchRegex: /はい(?:さい|たい)/, weightBonus: 18, note: "沖縄の親しい挨拶（こんにちは・やあ）" },
  { pattern: "なんくる", regionId: "ryukyu", label: "なんくる〜", weightBonus: 16, note: "沖縄で「なんとかなる（なんくるないさ）」の表現" },
  { pattern: "にふぇー", regionId: "ryukyu", label: "にふぇー〜", weightBonus: 18, note: "沖縄本島で「ありがとう（にふぇーでーびる）」の挨拶" },
  { pattern: "ちばりよー", regionId: "ryukyu", label: "ちばりよー", weightBonus: 18, note: "沖縄で「がんばれ！」を意味する応援の言葉" },
  { pattern: "でーじ", regionId: "ryukyu", label: "でーじ", weightBonus: 14, note: "沖縄で「とても・大変だ」を意味する強調表現" },
  { pattern: "いちゃりば", regionId: "ryukyu", label: "いちゃりばちょーでー", weightBonus: 18, note: "沖縄で「一度出会えばみんな兄弟」を意味することわざ" },
];

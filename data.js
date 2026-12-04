/**
 * にほん方言マップ：方言マスターデータ専用ファイル（data.js）
 * ------------------------------------------------------------
 * このファイルは index.html から直接読み込まれます（ビルド不要）。
 * 収録内容：
 *  - MACRO_GROUPS          : 4大分類（東日本・西日本・九州・琉球）
 *  - DIALECT_REGIONS       : 10方言区画
 *  - WORD_CATEGORIES       : 5つのカテゴリ（あいさつ / 感情・様子 / 動作 / 日常・モノ / 語尾・表現）
 *  - PREFECTURES           : 47都道府県の地図タイル座標
 *  - DEFAULT_DIALECT_WORDS : 47都道府県すべてを網羅した145語の方言データ
 *
 * ★ 方言を増やしたいときは、DEFAULT_DIALECT_WORDS に1件追加するか、
 *    アプリ内の「データ追加・連携」画面から CSV / JSON / Googleスプレッドシートで
 *    まとめて取り込むことができます。
 */

const MACRO_GROUPS = [
  {
    id: "east",
    name: "東日本方言",
    description:
      "「〜だ」「〜べ」「〜ない」などの語尾や東京式アクセントが多く見られるグループです。糸魚川〜浜名湖ラインより東側の地域が含まれます。",
    badgeColor: "#2563EB",
  },
  {
    id: "west",
    name: "西日本方言",
    description:
      "「〜や」「〜へん」「〜じゃ／〜けん」などの表現や京阪式・垂井式アクセントなどが広がるグループです。古語の面影を残す語彙も豊富です。",
    badgeColor: "#DC2626",
  },
  {
    id: "kyushu",
    name: "九州方言",
    description:
      "「〜ばい」「〜たい」「〜と」などの多彩な文末表現や、二段活用の残存など独自の文法・語彙が発達したグループです。",
    badgeColor: "#D97706",
  },
  {
    id: "ryukyu",
    name: "琉球方言",
    description:
      "日本語と共通の祖語から早くに分岐した琉球諸語の流れをくみ、独自の音韻・語彙体系を持つグループです。",
    badgeColor: "#0D9488",
  },
];

const DIALECT_REGIONS = [
  {
    id: "hokkaido",
    name: "北海道方言",
    shortName: "北海道",
    macroGroup: "east",
    color: "#BFDBFE",
    activeColor: "#3B82F6",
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
    color: "#BBF7D0",
    activeColor: "#22C55E",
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
    color: "#FEF08A",
    activeColor: "#EAB308",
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
    color: "#DDD6FE",
    activeColor: "#8B5CF6",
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
    color: "#FED7AA",
    activeColor: "#F97316",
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
    color: "#FECACA",
    activeColor: "#EF4444",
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
    color: "#FBCFE8",
    activeColor: "#EC4899",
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
    color: "#A7F3D0",
    activeColor: "#10B981",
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
    color: "#FDE68A",
    activeColor: "#D97706",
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
    color: "#99F6E4",
    activeColor: "#0D9488",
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

// 47都道府県すべてに3〜4語ずつ収録（計145語）
// synonymGroup は4択クイズで同じ意味の選択肢が被らないようにするためのグループ名です
const DEFAULT_DIALECT_WORDS = [
  // 01 北海道 (4)
  { id: "p01-1", word: "なまら", reading: "なまら", meaning: "とても・すごく", regionId: "hokkaido", prefecture: "北海道", category: "expression", synonymGroup: "very", example: "このスープカレー、なまらうまいっしょ！", exampleMeaning: "このスープカレー、すごく美味しいでしょう！", note: "北海道を代表する強調表現。世代を問わず会話に自然に出てきます。" },
  { id: "p01-2", word: "しばれる", reading: "しばれる", meaning: "凍えるほど厳しい寒さだ", regionId: "hokkaido", prefecture: "北海道", category: "feeling", synonymGroup: "cold", example: "今朝はマイナス15度で、耳が痛いくらいしばれるね。", exampleMeaning: "今朝はマイナス15度で、耳が痛いくらい凍える寒さだね。", note: "空気が張り詰めて凍結するほどの厳しい寒さを指します。" },
  { id: "p01-3", word: "押ささる", reading: "おささる", meaning: "意図せず押してしまう", regionId: "hokkaido", prefecture: "北海道", category: "action", example: "カバンの中でスマホのボタンが勝手に押ささってた。", exampleMeaning: "カバンの中でスマホのボタンが意図せず押されていた。", note: "「〜さる」は自分の意志とは無関係に起きてしまう状態を表す北海道独特の文法です。" },
  { id: "p01-4", word: "なげる", reading: "なげる", meaning: "ゴミなどを捨てる", regionId: "hokkaido", prefecture: "北海道", category: "action", synonymGroup: "throw_away", example: "その空き缶、あそこのゴミ箱になげといて。", exampleMeaning: "その空き缶、あそこのゴミ箱に捨てておいて。", note: "北海道や東北ではゴミを捨てることを「投げる」と言います。" },

  // 02 青森県 (3)
  { id: "p02-1", word: "けっぱる", reading: "けっぱる", meaning: "一生懸命に頑張る", regionId: "tohoku", prefecture: "青森県", category: "action", synonymGroup: "try_hard", example: "明日の試合、みんなでけっぱろうな！", exampleMeaning: "明日の試合、みんなで一生懸命頑張ろうな！", note: "「気張る」が変化した言葉。応援の「けっぱれ！」は定番です。" },
  { id: "p02-2", word: "たんげ", reading: "たんげ", meaning: "非常に・ものすごく", regionId: "tohoku", prefecture: "青森県", category: "expression", synonymGroup: "very", example: "このりんご、たんげめぇじゃ！", exampleMeaning: "このりんご、ものすごく美味しいよ！", note: "津軽弁で程度が甚だしいことを表す強調の副詞です。" },
  { id: "p02-3", word: "へばな", reading: "へばな", meaning: "それではまたね（別れの挨拶）", regionId: "tohoku", prefecture: "青森県", category: "greeting", synonymGroup: "bye", example: "今日はありがとう、へばな！", exampleMeaning: "今日はありがとう、またね！", note: "「それでは（せば）」が訛った、温かみのある別れの挨拶です。" },

  // 03 岩手県 (3)
  { id: "p03-1", word: "めんこい", reading: "めんこい", meaning: "かわいい・愛らしい", regionId: "tohoku", prefecture: "岩手県", category: "feeling", synonymGroup: "cute", example: "近所の赤ちゃん、ほんとにめんこいなぁ。", exampleMeaning: "近所の赤ちゃん、本当にかわいいなぁ。", note: "古語「愛（め）ぐし」に由来し、東北・北海道で広く親しまれます。" },
  { id: "p03-2", word: "じぇじぇじぇ", reading: "じぇじぇじぇ", meaning: "えっ！と強く驚く感嘆詞", regionId: "tohoku", prefecture: "岩手県", category: "expression", example: "じぇじぇじぇ、こんな大雪になるなんて！", exampleMeaning: "びっくりした、こんな大雪になるなんて！", note: "岩手県久慈市小袖地区などで使われる驚きの表現です。" },
  { id: "p03-3", word: "わらす", reading: "わらす", meaning: "子ども・やんちゃな子", regionId: "tohoku", prefecture: "岩手県", category: "daily", example: "庭で近所のわらすたちが元気に遊んでる。", exampleMeaning: "庭で近所の子どもたちが元気に遊んでいる。", note: "「童子（わらし）」が変化した言葉で、「座敷わらし」と同じ語源です。" },

  // 04 宮城県 (3)
  { id: "p04-1", word: "おだずな", reading: "おだずな", meaning: "調子に乗るな・ふざけるな", regionId: "tohoku", prefecture: "宮城県", category: "action", example: "テスト前なんだから、いつまでもおだずなよ。", exampleMeaning: "テスト前なんだから、いつまでもふざけるなよ。", note: "「おだつ（騒ぐ・調子に乗る）」の禁止形で、仙台弁の定番です。" },
  { id: "p04-2", word: "いずい", reading: "いずい", meaning: "体に違和感があって落ち着かない", regionId: "tohoku", prefecture: "宮城県", category: "feeling", example: "目にごみが入ったみたいで、ずっと目がいずい。", exampleMeaning: "目にごみが入ったみたいで、ずっと目に違和感がある。", note: "標準語に一言で訳しにくい、東北ならではの絶妙な感覚表現です。" },
  { id: "p04-3", word: "んだっちゃ", reading: "んだっちゃ", meaning: "そうなんだよ（強い同意）", regionId: "tohoku", prefecture: "宮城県", category: "expression", synonymGroup: "thats_right", example: "「今日の牛タン美味しかったね」「んだっちゃ！」", exampleMeaning: "「今日の牛タン美味しかったね」「そうなんだよ！」", note: "同意の「んだ」と語尾の「〜っちゃ」が合わさった宮城らしい相づちです。" },

  // 05 秋田県 (3)
  { id: "p05-1", word: "んだ", reading: "んだ", meaning: "そうだ・はい（肯定の返事）", regionId: "tohoku", prefecture: "秋田県", category: "greeting", synonymGroup: "thats_right", example: "「明日は晴れるかな？」「んだな、晴れそうだ。」", exampleMeaning: "「明日は晴れるかな？」「そうだね、晴れそうだ。」", note: "「そうだ」が短く変化した東北全域で通じる返事です。" },
  { id: "p05-2", word: "まんず", reading: "まんず", meaning: "まず・とりあえず・本当に", regionId: "tohoku", prefecture: "秋田県", category: "expression", example: "まんず、お茶っこでも飲んで休んでけ。", exampleMeaning: "とりあえず、お茶でも飲んで休んでいってね。", note: "会話の冒頭に添えて場を和ませる秋田弁の定番フレーズです。" },
  { id: "p05-3", word: "かっちゃぐ", reading: "かっちゃぐ", meaning: "爪などで引っかく", regionId: "tohoku", prefecture: "秋田県", category: "action", example: "猫と遊んでいたら、うっかり手をかっちゃがれた。", exampleMeaning: "猫と遊んでいたら、うっかり手を引っかかれた。", note: "「かき裂く」に由来する言葉で、日常会話でよく使われます。" },

  // 06 山形県 (3)
  { id: "p06-1", word: "おしょうしな", reading: "おしょうしな", meaning: "ありがとう（感謝の言葉）", regionId: "tohoku", prefecture: "山形県", category: "greeting", synonymGroup: "thank_you", example: "遠くまで迎えに来てくれて、おしょうしな。", exampleMeaning: "遠くまで迎えに来てくれて、ありがとう。", note: "米沢・置賜地方で使われる「お笑止な（申し訳ない＝ありがとう）」に由来する丁寧な感謝表現です。" },
  { id: "p06-2", word: "もっけだの", reading: "もっけだの", meaning: "ありがとう・恐縮です", regionId: "tohoku", prefecture: "山形県", category: "greeting", synonymGroup: "thank_you", example: "おいしいサクランボをいただいて、もっけだの。", exampleMeaning: "おいしいサクランボをいただいて、ありがとうございます。", note: "庄内地方の感謝の挨拶。「勿怪（もっけ＝思いがけない幸運）」が語源です。" },
  { id: "p06-3", word: "こわい", reading: "こわい", meaning: "体が疲れてだるい", regionId: "tohoku", prefecture: "山形県", category: "feeling", synonymGroup: "tired", example: "一日中雪かきをして、体がすっかりこわくなった。", exampleMeaning: "一日中雪かきをして、体がすっかり疲れてしまった。", note: "「怖い」ではなく「強（こわ）い＝体がこわばるほど疲れた」という意味です。" },

  // 07 福島県 (3)
  { id: "p07-1", word: "ごっつぉ", reading: "ごっつぉ", meaning: "ごちそう・豪華な料理", regionId: "tohoku", prefecture: "福島県", category: "daily", example: "お盆に実家へ帰ったら、ごっつぉがたくさん並んでいた。", exampleMeaning: "お盆に実家へ帰ったら、ごちそうがたくさん並んでいた。", note: "「ご馳走」が縮まった言い方で、親しみのある食卓の言葉です。" },
  { id: "p07-2", word: "なじょすっぺ", reading: "なじょすっぺ", meaning: "どうしようか", regionId: "tohoku", prefecture: "福島県", category: "expression", example: "急に雨が降ってきたけど、なじょすっぺな。", exampleMeaning: "急に雨が降ってきたけれど、どうしようかね。", note: "「なじょ（どのように）」＋「すっぺ（しようか）」からなる福島の代表的な表現です。" },
  { id: "p07-3", word: "さすけね", reading: "さすけね", meaning: "問題ない・大丈夫だよ", regionId: "tohoku", prefecture: "福島県", category: "greeting", synonymGroup: "no_problem", example: "「遅れてごめんね！」「さすけね、気にすんな。」", exampleMeaning: "「遅れてごめんね！」「大丈夫だよ、気にしないで。」", note: "「差し支えない」が変化した、相手の気を楽にする優しい言葉です。" },

  // 08 茨城県 (3)
  { id: "p08-1", word: "ごじゃっぺ", reading: "ごじゃっぺ", meaning: "でたらめ・いい加減なこと", regionId: "kanto", prefecture: "茨城県", category: "feeling", example: "そんなごじゃっぺばっかり言ってると信用なくすよ。", exampleMeaning: "そんないでたらめばかり言っていると信用をなくすよ。", note: "茨城弁を代表するユーモラスな言葉で、冗談めかして使うことも多いです。" },
  { id: "p08-2", word: "いじやける", reading: "いじやける", meaning: "腹が立つ・イライラする", regionId: "kanto", prefecture: "茨城県", category: "feeling", synonymGroup: "angry", example: "渋滞が全然進まなくて、ほんといじやけるよ。", exampleMeaning: "渋滞が全然進まなくて、本当にイライラするよ。", note: "「意地が焼ける」が語源。思い通りにならないもどかしさを表します。" },
  { id: "p08-3", word: "あんちゃん", reading: "あんちゃん", meaning: "お兄さん", regionId: "kanto", prefecture: "茨城県", category: "daily", example: "うちのあんちゃん、来月帰省するんだっぺ。", exampleMeaning: "うちのお兄さん、来月帰省するらしいよ。", note: "「兄（あに）ちゃん」が訛った呼び方で、北関東や東北でも使われます。" },

  // 09 栃木県 (3)
  { id: "p09-1", word: "だいじ", reading: "だいじ", meaning: "大丈夫・問題ない", regionId: "kanto", prefecture: "栃木県", category: "expression", synonymGroup: "no_problem", example: "「荷物重くない？」「うん、これくらいならだいじだよ！」", exampleMeaning: "「荷物重くない？」「うん、これくらいなら大丈夫だよ！」", note: "栃木弁では「大丈夫？」を「だいじ？」と短く言います。" },
  { id: "p09-2", word: "ちたばた", reading: "ちたばた", meaning: "バタバタと慌ただしい様子", regionId: "kanto", prefecture: "栃木県", category: "feeling", example: "朝からちたばたして、時計を忘れちゃったよ。", exampleMeaning: "朝からバタバタして、時計を忘れてしまったよ。", note: "「じたばた」が変化した表現で、落ち着かない様子を表します。" },
  { id: "p09-3", word: "おっかく", reading: "おっかく", meaning: "枝や棒などをポキッと折る", regionId: "kanto", prefecture: "栃木県", category: "action", example: "枯れ枝をおっかいちゃったから片付けよう。", exampleMeaning: "枯れ枝を折ってしまったから片付けよう。", note: "「押し欠く」から生まれた、力を入れて折る・割る動作の動詞です。" },

  // 10 群馬県 (3)
  { id: "p10-1", word: "ちっとんべぇ", reading: "ちっとんべぇ", meaning: "ほんの少しだけ", regionId: "kanto", prefecture: "群馬県", category: "expression", synonymGroup: "a_little", example: "その焼きまんじゅう、ちっとんべぇ分けてくんない？", exampleMeaning: "その焼きまんじゅう、ほんの少しだけ分けてくれない？", note: "「ちっとばかり」が訛った群馬らしい愛嬌のある表現です。" },
  { id: "p10-2", word: "おっぴろげる", reading: "おっぴろげる", meaning: "大きく広げる・開け放つ", regionId: "kanto", prefecture: "群馬県", category: "action", example: "新聞をテーブルいっぱいにおっぴろげて読んでる。", exampleMeaning: "新聞をテーブルいっぱいに大きく広げて読んでいる。", note: "「押し広げる」が強まった表現で、上州弁の力強さが表れています。" },
  { id: "p10-3", word: "からっ風", reading: "からっかぜ", meaning: "冬に吹く乾燥した強い北風", regionId: "kanto", prefecture: "群馬県", category: "daily", example: "今日は赤城おろしのからっ風が強くて冷えるね。", exampleMeaning: "今日は赤城山から吹き下ろす乾燥した北風が強くて冷えるね。", note: "群馬県の冬の風物詩「上州のからっ風」として全国的にも知られます。" },

  // 11 埼玉県 (3)
  { id: "p11-1", word: "なんちゅう", reading: "なんちゅう", meaning: "何という・なんて", regionId: "kanto", prefecture: "埼玉県", category: "expression", example: "なんちゅう暑さだ、外に出られないよ。", exampleMeaning: "何という暑さだ、外に出られないよ。", note: "「何という」が縮まった言い方で、驚きを込めるときによく使われます。" },
  { id: "p11-2", word: "ぶっ飛ぶ", reading: "ぶっとぶ", meaning: "勢いよく飛んでいく・驚く", regionId: "kanto", prefecture: "埼玉県", category: "action", example: "強い風が吹いて帽子がぶっ飛んでいった。", exampleMeaning: "強い風が吹いて帽子が勢いよく飛んでいった。", note: "関東では動詞の前に「ぶっ〜」をつけて勢いを強める表現が豊富です。" },
  { id: "p11-3", word: "おっぺす", reading: "おっぺす", meaning: "ぐっと押す・押し込む", regionId: "kanto", prefecture: "埼玉県", category: "action", example: "ドアが閉まりにくいから、もう少し強くおっぺして。", exampleMeaning: "ドアが閉まりにくいから、もう少し強く押して。", note: "埼玉や千葉・茨城などで使われる「押し圧（へ）す」由来の動詞です。" },

  // 12 千葉県 (3)
  { id: "p12-1", word: "あじょ", reading: "あじょ", meaning: "どのように・どうやって", regionId: "kanto", prefecture: "千葉県", category: "expression", example: "この道具はあじょして使うんだっぺ？", exampleMeaning: "この道具はどうやって使うんだろう？", note: "房総半島を中心に残る古風な疑問詞です。" },
  { id: "p12-2", word: "じゃっかん", reading: "じゃっかん", meaning: "じゃんけん", regionId: "kanto", prefecture: "千葉県", category: "daily", example: "誰が先にやるか、みんなでじゃっかんしよう。", exampleMeaning: "誰が先にやるか、みんなでじゃんけんしよう。", note: "千葉の一部地域でじゃんけんを「じゃっかん」と呼ぶことがあります。" },
  { id: "p12-3", word: "あおなじみ", reading: "あおなじみ", meaning: "青あざ・内出血のあと", regionId: "kanto", prefecture: "千葉県", category: "daily", example: "自転車で転んで、ひざに大きなあおなじみができた。", exampleMeaning: "自転車で転んで、ひざに大きな青あざができた。", note: "「青馴染み」と書き、関東圏では標準語だと思われがちな地域語です。" },

  // 13 東京都 (3)
  { id: "p13-1", word: "べらぼう", reading: "べらぼう", meaning: "とんでもなく・並外れて", regionId: "kanto", prefecture: "東京都", category: "expression", example: "この店の天ぷら、べらぼうにうまいね！", exampleMeaning: "この店の天ぷら、とんでもなく美味しいね！", note: "江戸言葉（下町言葉）の代表格で、落語などでもよく登場します。" },
  { id: "p13-2", word: "てやんでぇ", reading: "てやんでぇ", meaning: "何を言ってるんだ（江戸っ子の気合）", regionId: "kanto", prefecture: "東京都", category: "expression", example: "てやんでぇ、そんなことで弱音を吐くなよ！", exampleMeaning: "何を言ってるんだ、そんなことで弱音を吐くなよ！", note: "「何を言ってやがるんでい」が縮まった粋な江戸言葉です。" },
  { id: "p13-3", word: "おっかない", reading: "おっかない", meaning: "怖い・恐ろしい", regionId: "kanto", prefecture: "東京都", category: "feeling", synonymGroup: "scary", example: "夜道が暗くて、ちょっとおっかないね。", exampleMeaning: "夜道が暗くて、ちょっと怖いね。", note: "東京を含む東日本で広く使われる言葉で、西日本ではあまり使われません。" },

  // 14 神奈川県 (3)
  { id: "p14-1", word: "じゃん", reading: "じゃん", meaning: "〜じゃないか（同意を求める語尾）", regionId: "kanto", prefecture: "神奈川県", category: "expression", example: "今日の海、すごくきれいじゃん！", exampleMeaning: "今日の海、すごくきれいじゃないか！", note: "横浜・静岡・山梨などから広まり、今では全国でも使われる語尾です。" },
  { id: "p14-2", word: "うっちゃる", reading: "うっちゃる", meaning: "そのまま放置する・捨てる", regionId: "kanto", prefecture: "神奈川県", category: "action", synonymGroup: "throw_away", example: "壊れた傘は玄関にうっちゃっておかないでね。", exampleMeaning: "壊れた傘は玄関に放置しておかないでね。", note: "「打ち遣る」が変化した言葉。相撲の決まり手「うっちゃり」と同じ語源です。" },
  { id: "p14-3", word: "だべ", reading: "だべ", meaning: "〜だろう・〜でしょう（推量・確認）", regionId: "kanto", prefecture: "神奈川県", category: "expression", synonymGroup: "probably", example: "明日は雨降るだべか？", exampleMeaning: "明日は雨が降るだろうか？", note: "湘南や相模地域など神奈川県西部でも親しまれてきた伝統的な語尾です。" },

  // 15 新潟県 (3)
  { id: "p15-1", word: "なじらね", reading: "なじらね", meaning: "いかがですか・元気ですか", regionId: "tokai_tosan", prefecture: "新潟県", category: "greeting", synonymGroup: "how_are_you", example: "お久しぶりですね、最近なじらね？", exampleMeaning: "お久しぶりですね、最近いかがですか？", note: "新潟・越後地方の温かな挨拶。「どうですか」を尋ねるときに使います。" },
  { id: "p15-2", word: "しょーし", reading: "しょーし", meaning: "恥ずかしい・照れくさい", regionId: "tokai_tosan", prefecture: "新潟県", category: "feeling", example: "みんなの前で名前を呼ばれて、しょーしかった。", exampleMeaning: "みんなの前で名前を呼ばれて、恥ずかしかった。", note: "「笑止（しょうし）」が語源で、照れる気持ちを表現します。" },
  { id: "p15-3", word: "こしょばい", reading: "こしょばい", meaning: "くすぐったい", regionId: "tokai_tosan", prefecture: "新潟県", category: "feeling", example: "首元をくすぐられるとこしょばいよ！", exampleMeaning: "首元をくすぐられるとくすぐったいよ！", note: "新潟から北陸・関西方面にかけて広く使われる感覚の形容詞です。" },

  // 16 富山県 (3)
  { id: "p16-1", word: "きのどくな", reading: "きのどくな", meaning: "ありがとう・お気遣いすみません", regionId: "hokuriku", prefecture: "富山県", category: "greeting", synonymGroup: "thank_you", example: "わざわざお土産を持ってきてくれて、きのどくなね。", exampleMeaning: "わざわざお土産を持ってきてくれて、本当にありがとうね。", note: "相手の手間を気遣う気持ちから生まれた、富山・北陸の温かい感謝表現です。" },
  { id: "p16-2", word: "きときと", reading: "きときと", meaning: "魚などがとても新鮮な様子", regionId: "hokuriku", prefecture: "富山県", category: "feeling", example: "富山湾でとれたきときとの白えびを食べたよ。", exampleMeaning: "富山湾でとれたとても新鮮な白えびを食べたよ。", note: "富山空港の愛称「富山きときと空港」にも使われている有名な方言です。" },
  { id: "p16-3", word: "だいてやる", reading: "だいてやる", meaning: "おごってあげる（代金を出す）", regionId: "hokuriku", prefecture: "富山県", category: "action", example: "今日のランチは俺がだいてやるちゃ！", exampleMeaning: "今日のランチは俺がおごってあげるよ！", note: "「出してやる」が音変化したもので、他地域の人が聞くとびっくりする方言の代表です。" },

  // 17 石川県 (3)
  { id: "p17-1", word: "かたいけの", reading: "かたいけの", meaning: "お元気ですか（挨拶）", regionId: "hokuriku", prefecture: "石川県", category: "greeting", synonymGroup: "how_are_you", example: "久しぶりやね！最近かたいけの？", exampleMeaning: "久しぶりだね！最近お元気ですか？", note: "「堅い（＝丈夫で健康）ですか？」が語源の金沢・加賀地域の挨拶です。" },
  { id: "p17-2", word: "あんやと", reading: "あんやと", meaning: "ありがとう", regionId: "hokuriku", prefecture: "石川県", category: "greeting", synonymGroup: "thank_you", example: "手伝ってくれて本当にあんやとね。", exampleMeaning: "手伝ってくれて本当にありがとうね。", note: "「ありがとう」が柔らかく縮まった金沢弁の感謝の言葉です。" },
  { id: "p17-3", word: "だらぶち", reading: "だらぶち", meaning: "おっちょこちょい・ばか者", regionId: "hokuriku", prefecture: "石川県", category: "feeling", synonymGroup: "fool", example: "また傘を忘れてきたんか、このだらぶちが。", exampleMeaning: "また傘を忘れてきたのか、このおっちょこちょいが。", note: "北陸で「だら」は「ばか・うっかり者」を意味し、親しみを込めて使うこともあります。" },

  // 18 福井県 (3)
  { id: "p18-1", word: "ちょっこし", reading: "ちょっこし", meaning: "少しだけ・ちょっと", regionId: "hokuriku", prefecture: "福井県", category: "expression", synonymGroup: "a_little", example: "そのお菓子、ちょっこし分けてもらえる？", exampleMeaning: "そのお菓子、少しだけ分けてもらえる？", note: "北陸から山陰にかけて使われる、柔らかい響きの副詞です。" },
  { id: "p18-2", word: "つるつるいっぱい", reading: "つるつるいっぱい", meaning: "コップの縁ぎりぎりまで満タンな様子", regionId: "hokuriku", prefecture: "福井県", category: "feeling", example: "お茶をつるつるいっぱい注いでもらったよ。", exampleMeaning: "お茶をこぼれそうなくらい満タンに注いでもらったよ。", note: "表面張力で盛り上がるほどいっぱいの状態を表す、福井ならではの可愛い表現です。" },
  { id: "p18-3", word: "おちょきん", reading: "おちょきん", meaning: "正座すること", regionId: "hokuriku", prefecture: "福井県", category: "action", example: "お客様が来たから、ちゃんとおちょきんしなさい。", exampleMeaning: "お客様が来たから、ちゃんと正座しなさい。", note: "福井県で子どもの頃から教わる、正座を指す独特の方言です。" },

  // 19 山梨県 (3)
  { id: "p19-1", word: "ずら", reading: "ずら", meaning: "〜だろう・〜でしょう（推量）", regionId: "tokai_tosan", prefecture: "山梨県", category: "expression", synonymGroup: "probably", example: "今日の午後から雨が降るずらよ。", exampleMeaning: "今日の午後から雨が降るでしょうよ。", note: "甲州弁（山梨）や信州・静岡エリアを象徴する推量の語尾です。" },
  { id: "p19-2", word: "てっ", reading: "てっ", meaning: "おやっ！びっくりした！", regionId: "tokai_tosan", prefecture: "山梨県", category: "expression", example: "てっ！もうこんなに暗くなっちまったのか。", exampleMeaning: "おやっ！もうこんなに暗くなってしまったのか。", note: "驚いたときに反射的に出る甲州弁の短い感嘆詞です。" },
  { id: "p19-3", word: "わにわにする", reading: "わにわにする", meaning: "ふざける・いたずらをする", regionId: "tokai_tosan", prefecture: "山梨県", category: "action", example: "食事中なんだから、わにわにしないの！", exampleMeaning: "食事中なんだから、ふざけないの！", note: "子どもが落ち着かず騒いでいる様子を指すユニークな甲州弁です。" },

  // 20 長野県 (3)
  { id: "p20-1", word: "ずく", reading: "ずく", meaning: "物事に取り組む気力・根気", regionId: "tokai_tosan", prefecture: "長野県", category: "feeling", example: "今日は寒くて、外へ出るずくが出ないなぁ。", exampleMeaning: "今日は寒くて、外へ出る気力が出ないなぁ。", note: "「ずくを出す（気力を振り絞る）」のように使う、信州で最も愛される言葉の1つです。" },
  { id: "p20-2", word: "おやき", reading: "おやき", meaning: "野菜やあんこを包んだ郷土の焼きまんじゅう", regionId: "tokai_tosan", prefecture: "長野県", category: "daily", example: "野沢菜入りのおやきを温めて食べよう。", exampleMeaning: "野沢菜入りの郷土まんじゅうを温めて食べよう。", note: "信州の食文化を代表する郷土料理の名前として広く知られます。" },
  { id: "p20-3", word: "まめったい", reading: "まめったい", meaning: "よく働く・働き者だ", regionId: "tokai_tosan", prefecture: "長野県", category: "feeling", example: "おばあちゃんはいつもまめったく畑仕事をしている。", exampleMeaning: "おばあちゃんはいつも元気にコツコツ畑仕事をしている。", note: "「まめ（健康的・勤勉）」から来た褒め言葉です。" },

  // 21 岐阜県 (3)
  { id: "p21-1", word: "やろまい", reading: "やろまい", meaning: "一緒にやろうよ", regionId: "tokai_tosan", prefecture: "岐阜県", category: "expression", example: "みんなで力を合わせてやろまい！", exampleMeaning: "みんなで力を合わせてやろうよ！", note: "誘いかけの「〜まい」は岐阜や愛知でよく使われる前向きな表現です。" },
  { id: "p21-2", word: "まわし", reading: "まわし", meaning: "準備・支度", regionId: "tokai_tosan", prefecture: "岐阜県", category: "daily", example: "そろそろ出発するから、まわしをしておいてね。", exampleMeaning: "そろそろ出発するから、準備をしておいてね。", note: "美濃地方などで出かける支度や段取りを「まわし」と言います。" },
  { id: "p21-3", word: "たわけ", reading: "たわけ", meaning: "ばか者・おろか者", regionId: "tokai_tosan", prefecture: "岐阜県", category: "feeling", synonymGroup: "fool", example: "そんな危ないことして、このたわけが！", exampleMeaning: "そんな危ないことをして、このばか者が！", note: "戦国時代から美濃・尾張地域で使われてきた歴史ある言葉です。" },

  // 22 静岡県 (3)
  { id: "p22-1", word: "しょんない", reading: "しょんない", meaning: "仕方がない・どうしようもない", regionId: "tokai_tosan", prefecture: "静岡県", category: "expression", example: "終電を逃しちゃったなら、歩くしかしょんないね。", exampleMeaning: "終電を逃してしまったなら、歩くしか仕方がないね。", note: "「仕様がない」が縮まった表現で、静岡の日常会話の定番です。" },
  { id: "p22-2", word: "ばか", reading: "ばか", meaning: "とても・すごく（強調の副詞）", regionId: "tokai_tosan", prefecture: "静岡県", category: "expression", synonymGroup: "very", example: "この静岡おでん、ばかうまいら！", exampleMeaning: "この静岡おでん、すごく美味しいでしょ！", note: "静岡では悪口ではなく「すごく」という強調の副詞として使われます。" },
  { id: "p22-3", word: "〜だら", reading: "だら", meaning: "〜でしょ・〜だよね（確認）", regionId: "tokai_tosan", prefecture: "静岡県", category: "expression", synonymGroup: "probably", example: "富士山、今日もきれいに見えてるだら？", exampleMeaning: "富士山、今日もきれいに見えているでしょう？", note: "遠州弁や静岡弁で相手の同意を求めるときに語尾につけます。" },

  // 23 愛知県 (3)
  { id: "p23-1", word: "ちんちん", reading: "ちんちん", meaning: "飲み物などが非常に熱い様子", regionId: "tokai_tosan", prefecture: "愛知県", category: "feeling", synonymGroup: "hot", example: "この鉄板ナポリタン、ちんちんだから気をつけてね。", exampleMeaning: "この鉄板ナポリタン、とても熱いから気をつけてね。", note: "お湯が沸騰する音に由来し、最も熱い状態を「ちんちこちん」とも言います。" },
  { id: "p23-2", word: "でら", reading: "でら", meaning: "めちゃくちゃ・非常に", regionId: "tokai_tosan", prefecture: "愛知県", category: "expression", synonymGroup: "very", example: "この味噌カツ、でらうまいがや！", exampleMeaning: "この味噌カツ、めちゃくちゃ美味しいよ！", note: "「どえらい」が縮まった名古屋弁の代表格です。" },
  { id: "p23-3", word: "ケッタ", reading: "けった", meaning: "自転車", regionId: "tokai_tosan", prefecture: "愛知県", category: "daily", example: "駅までケッタで行けば10分で着くよ。", exampleMeaning: "駅まで自転車で行けば10分で着くよ。", note: "「蹴ったくりマシン（ケッタマシン）」が縮まった愛知・岐阜の定番語です。" },

  // 24 三重県 (3)
  { id: "p24-1", word: "やにこい", reading: "やにこい", meaning: "もろい・壊れやすい・大変だ", regionId: "kansai", prefecture: "三重県", category: "feeling", example: "この箱はやにこいから、そっと運んでね。", exampleMeaning: "この箱は壊れやすいから、そっと運んでね。", note: "三重県で幅広く使われ、文脈によって「大変・きつい」という意味にもなります。" },
  { id: "p24-2", word: "ささって", reading: "ささって", meaning: "しあさって（明々後日）", regionId: "kansai", prefecture: "三重県", category: "daily", example: "旅行の出発はささっての朝だよ。", exampleMeaning: "旅行の出発はしあさっての朝だよ。", note: "東海〜三重の一部では「あさって」の次の日を「ささって」と呼びます。" },
  { id: "p24-3", word: "〜やんか", reading: "やんか", meaning: "〜じゃないか（親しい念押し）", regionId: "kansai", prefecture: "三重県", category: "expression", example: "それ、昨日も話したやんか。", exampleMeaning: "それ、昨日も話したじゃないか。", note: "関西寄りのイントネーションと語尾が三重県の魅力です。" },

  // 25 滋賀県 (3)
  { id: "p25-1", word: "おいね", reading: "おいね", meaning: "そうだね・はい（相づち）", regionId: "kansai", prefecture: "滋賀県", category: "greeting", synonymGroup: "thats_right", example: "「琵琶湖の風は気持ちいいね」「おいね、涼しいわ。」", exampleMeaning: "「琵琶湖の風は気持ちいいね」「そうだね、涼しいよ。」", note: "近江弁（滋賀）の穏やかな返事・相づちの言葉です。" },
  { id: "p25-2", word: "ぎょうさん", reading: "ぎょうさん", meaning: "たくさん・大勢", regionId: "kansai", prefecture: "滋賀県", category: "expression", example: "お祭りに人がぎょうさん集まっていたよ。", exampleMeaning: "お祭りに人がたくさん集まっていたよ。", note: "「仰山（ぎょうさん）」と書き、滋賀や関西圏で幅広く使われます。" },
  { id: "p25-3", word: "きばる", reading: "きばる", meaning: "奮発する・気合を入れて頑張る", regionId: "kansai", prefecture: "滋賀県", category: "action", synonymGroup: "try_hard", example: "お祝いだから、今日はちょっといいお肉をきばったよ。", exampleMeaning: "お祝いだから、今日はちょっといいお肉を奮発したよ。", note: "近江商人の文化にも通じる、思い切って頑張る・奮発するという表現です。" },

  // 26 京都府 (3)
  { id: "p26-1", word: "おおきに", reading: "おおきに", meaning: "ありがとう（丁寧な感謝）", regionId: "kansai", prefecture: "京都府", category: "greeting", synonymGroup: "thank_you", example: "いつもお越しいただいて、ほんまにおおきに。", exampleMeaning: "いつもお越しいただいて、本当にありがとうございます。", note: "「大きく（大変）ありがとう」が省略された、京都・大阪の代表的な挨拶です。" },
  { id: "p26-2", word: "おいでやす", reading: "おいでやす", meaning: "いらっしゃいませ・ようこそ", regionId: "kansai", prefecture: "京都府", category: "greeting", synonymGroup: "welcome", example: "おいでやす、ゆっくり見ていってくださいね。", exampleMeaning: "いらっしゃいませ、ゆっくり見ていってくださいね。", note: "京都のお店で初めてのお客様を迎えるときの柔らかな歓迎の言葉です。" },
  { id: "p26-3", word: "はんなり", reading: "はんなり", meaning: "上品で明るく華やかな様子", regionId: "kansai", prefecture: "京都府", category: "feeling", example: "春らしいはんなりした色の着物だね。", exampleMeaning: "春らしい上品で華やかな色の着物だね。", note: "「花なり」が語源と言われ、京都の美意識を象徴する言葉です。" },

  // 27 大阪府 (4)
  { id: "p27-1", word: "なおす", reading: "なおす", meaning: "元の場所に片付ける・しまう", regionId: "kansai", prefecture: "大阪府", category: "action", synonymGroup: "tidy", example: "読み終わった漫画は本棚になおしといて。", exampleMeaning: "読み終わった漫画は本棚にしまっておいて。", note: "乱れた状態を「正しい位置に直す＝片付ける」という意味で西日本広く使われます。" },
  { id: "p27-2", word: "あかん", reading: "あかん", meaning: "ダメだ・いけない", regionId: "kansai", prefecture: "大阪府", category: "expression", synonymGroup: "no_good", example: "そんなところで寝たら風邪ひくからあかんよ。", exampleMeaning: "そんなところで寝たら風邪をひくからダメだよ。", note: "「埒（らち）が明かぬ」の「あかぬ」が省略された言葉とされています。" },
  { id: "p27-3", word: "せやねん", reading: "せやねん", meaning: "そうなんだよ・その通りだ", regionId: "kansai", prefecture: "大阪府", category: "expression", synonymGroup: "thats_right", example: "「駅前に新しいパン屋できたらしいよ」「せやねん！」", exampleMeaning: "「駅前に新しいパン屋できたらしいよ」「そうなんだよ！」", note: "「そうやねん」が縮まった、大阪弁らしいテンポの良い相づちです。" },
  { id: "p27-4", word: "ほな", reading: "ほな", meaning: "それでは・じゃあ", regionId: "kansai", prefecture: "大阪府", category: "greeting", synonymGroup: "bye", example: "ほな、また来週の同じ時間に集まろうか。", exampleMeaning: "それでは、また来週の同じ時間に集まろうか。", note: "「それなら→そなら→ほな」と変化した、別れ際や話題転換の定番語です。" },

  // 28 兵庫県 (3)
  { id: "p28-1", word: "〜しとう", reading: "しとう", meaning: "〜している（進行・状態）", regionId: "kansai", prefecture: "兵庫県", category: "expression", example: "あ、向こうで友達が手ぇ振っとうよ！", exampleMeaning: "あ、向こうで友達が手を振っているよ！", note: "神戸弁を特徴づける優しい響きの表現。「知っとう？（知ってる？）」のように使います。" },
  { id: "p28-2", word: "ごっつい", reading: "ごっつい", meaning: "すごい・並外れて大きい", regionId: "kansai", prefecture: "兵庫県", category: "feeling", synonymGroup: "very", example: "明石海峡大橋、近くで見るとごっつい迫力やな！", exampleMeaning: "明石海峡大橋、近くで見るとすごい迫力だな！", note: "播州や関西一円で使われる、迫力やスケールの大きさを表す言葉です。" },
  { id: "p28-3", word: "べっちょない", reading: "べっちょない", meaning: "問題ない・大丈夫だよ", regionId: "kansai", prefecture: "兵庫県", category: "greeting", synonymGroup: "no_problem", example: "「少し濡れちゃったけど大丈夫？」「べっちょないよ！」", exampleMeaning: "「少し濡れちゃったけど大丈夫？」「全然大丈夫だよ！」", note: "姫路など播州弁の代表格。「別条ない（異常なし）」が語源です。" },

  // 29 奈良県 (3)
  { id: "p29-1", word: "〜さかい", reading: "さかい", meaning: "〜だから・〜なので（理由）", regionId: "kansai", prefecture: "奈良県", category: "expression", synonymGroup: "because", example: "もう暗うなってきたさかい、早う帰ろう。", exampleMeaning: "もう暗くなってきたから、早く帰ろう。", note: "関西の伝統的な接続助詞で、奈良や年配の方の会話に美しい響きを残します。" },
  { id: "p29-2", word: "こそばい", reading: "こそばい", meaning: "くすぐったい・照れくさい", regionId: "kansai", prefecture: "奈良県", category: "feeling", example: "そんなに褒められると、なんだかこそばいわ。", exampleMeaning: "そんなに褒められると、なんだか照れくさいよ。", note: "身体的な感覚だけでなく、気恥ずかしい気持ちにも使われます。" },
  { id: "p29-3", word: "さら", reading: "さら", meaning: "新品・まっさらなもの", regionId: "kansai", prefecture: "奈良県", category: "daily", example: "入学式のためにさらの靴をおろしたよ。", exampleMeaning: "入学式のために新品の靴をおろしたよ。", note: "「まっさら」の「さら」。奈良・関西では新品を日常的に「さら」と呼びます。" },

  // 30 和歌山県 (3)
  { id: "p30-1", word: "もどかしい", reading: "もどかしい", meaning: "面倒くさい・じれったい", regionId: "kansai", prefecture: "和歌山県", category: "feeling", example: "細かいひもを解くのがもどかしいわ。", exampleMeaning: "細かいひもを解くのが面倒くさいよ。", note: "和歌山弁では「じれったい」に加えて「わずらわしい」というニュアンスでも使います。" },
  { id: "p30-2", word: "つれもて", reading: "つれもて", meaning: "一緒に・連れ立って", regionId: "kansai", prefecture: "和歌山県", category: "action", example: "駅までつれもて行こらよ。", exampleMeaning: "駅まで一緒に行こうよ。", note: "「連れもって行こら（一緒に行こう）」は和歌山県民に親しまれる温かいフレーズです。" },
  { id: "p30-3", word: "あが", reading: "あが", meaning: "私・自分", regionId: "kansai", prefecture: "和歌山県", category: "daily", example: "あがの番はまだかな？", exampleMeaning: "私の番はまだかな？", note: "古語の「吾（あ）」に由来する、和歌山の一部に残る歴史ある一人称です。" },

  // 31 鳥取県 (3)
  { id: "p31-1", word: "だらず", reading: "だらず", meaning: "おっちょこちょい・ばか者", regionId: "chugoku", prefecture: "鳥取県", category: "feeling", synonymGroup: "fool", example: "鍵を家に忘れるなんて、ほんにだらずだなぁ。", exampleMeaning: "鍵を家に忘れるなんて、本当におっちょこちょいだなぁ。", note: "鳥取県西部（米子など）や島根東部で使われる、愛嬌のある言葉です。" },
  { id: "p31-2", word: "がいな", reading: "がいな", meaning: "大きい・すごい", regionId: "chugoku", prefecture: "鳥取県", category: "feeling", synonymGroup: "very", example: "鳥取砂丘はがいなスケールでびっくりしたよ。", exampleMeaning: "鳥取砂丘はすごいスケールでびっくりしたよ。", note: "米子市の夏祭り「米子がいな祭」の名前にも使われています。" },
  { id: "p31-3", word: "ばばちゃん", reading: "ばばちゃん", meaning: "おばあちゃん", regionId: "chugoku", prefecture: "鳥取県", category: "daily", example: "夏休みはばばちゃんの家でスイカを食べたよ。", exampleMeaning: "夏休みはおばあちゃんの家でスイカを食べたよ。", note: "鳥取では「タナカゲンゲ」という深海魚の愛称としても有名です。" },

  // 32 島根県 (3)
  { id: "p32-1", word: "だんだん", reading: "だんだん", meaning: "ありがとう（感謝）", regionId: "chugoku", prefecture: "島根県", category: "greeting", synonymGroup: "thank_you", example: "いつも親切にしてくれて、本当にだんだん。", exampleMeaning: "いつも親切にしてくれて、本当にありがとう。", note: "出雲地方を代表する感謝の挨拶。「重ね重ねありがとう」の意味が込められています。" },
  { id: "p32-2", word: "ばんじまして", reading: "ばんじまして", meaning: "こんばんは（夕方の挨拶）", regionId: "chugoku", prefecture: "島根県", category: "greeting", example: "ばんじまして、今夜は少し冷えますね。", exampleMeaning: "こんばんは、今夜は少し冷えますね。", note: "「晩になりまして」が変化した、島根の風情ある夕暮れの挨拶です。" },
  { id: "p32-3", word: "ちょんぼし", reading: "ちょんぼし", meaning: "ほんの少しだけ", regionId: "chugoku", prefecture: "島根県", category: "expression", synonymGroup: "a_little", example: "お醤油をちょんぼし垂らすと美味しいよ。", exampleMeaning: "お醤油をほんの少しだけ垂らすと美味しいよ。", note: "出雲弁らしい柔らかい響きを持つ、少量を表す副詞です。" },

  // 33 岡山県 (3)
  { id: "p33-1", word: "ぼっけぇ", reading: "ぼっけぇ", meaning: "すごく・ものすごく", regionId: "chugoku", prefecture: "岡山県", category: "expression", synonymGroup: "very", example: "この白桃、ぼっけぇ甘いじゃが！", exampleMeaning: "この白桃、ものすごく甘いよ！", note: "岡山弁を代表する強調表現。地域によって「でぇれぇ」「もんげぇ」とも言います。" },
  { id: "p33-2", word: "みやすい", reading: "みやすい", meaning: "簡単だ・たやすい", regionId: "chugoku", prefecture: "岡山県", category: "feeling", example: "このアプリ、ボタンが大きくて操作がみやすいね。", exampleMeaning: "このアプリ、ボタンが大きくて操作が簡単だね。", note: "「見やすい＝分かりやすくて簡単」から来た、岡山・広島で定番の形容詞です。" },
  { id: "p33-3", word: "おえりゃあせん", reading: "おえりゃあせん", meaning: "ダメだ・どうしようもない", regionId: "chugoku", prefecture: "岡山県", category: "expression", synonymGroup: "no_good", example: "こんなに雨が降ったら、遠足はおえりゃあせんな。", exampleMeaning: "こんなに雨が降ったら、遠足はダメだなぁ。", note: "「終える（やり遂げる）」の打ち消しから来た岡山弁の力強い表現です。" },

  // 34 広島県 (3)
  { id: "p34-1", word: "たいぎい", reading: "たいぎい", meaning: "面倒だ・だるい", regionId: "chugoku", prefecture: "広島県", category: "feeling", synonymGroup: "tired", example: "今日は暑すぎて、外に出るのがたいぎいなぁ。", exampleMeaning: "今日は暑すぎて、外に出るのが面倒だなぁ。", note: "漢字では「大儀い」。体や気持ちが重くおっくうなときに頻繁に使います。" },
  { id: "p34-2", word: "たう", reading: "たう", meaning: "高い所などに手が届く", regionId: "chugoku", prefecture: "広島県", category: "action", example: "棚の一番上にあるお皿、背伸びしてもたわんわ。", exampleMeaning: "棚の一番上にあるお皿、背伸びしても届かないよ。", note: "否定形の「たわん（届かない）」の形で日常的によく使われる古語由来の動詞です。" },
  { id: "p34-3", word: "じゃけぇ", reading: "じゃけぇ", meaning: "〜だから・〜なので（理由）", regionId: "chugoku", prefecture: "広島県", category: "expression", synonymGroup: "because", example: "今日は早く帰らんといけんじゃけぇ、先に出るね。", exampleMeaning: "今日は早く帰らないといけないから、先に出るね。", note: "断定の「じゃ」＋理由の「けぇ」からなる、広島弁を象徴する語尾です。" },

  // 35 山口県 (3)
  { id: "p35-1", word: "ぶち", reading: "ぶち", meaning: "とても・すごく", regionId: "chugoku", prefecture: "山口県", category: "expression", synonymGroup: "very", example: "下関のふぐ刺し、ぶち美味しいけぇ食べてみんさい。", exampleMeaning: "下関のふぐ刺し、すごく美味しいから食べてみて。", note: "山口県や広島県西部で最もよく使われる強調の副詞です。" },
  { id: "p35-2", word: "〜ちょる", reading: "ちょる", meaning: "〜している（進行・状態）", regionId: "chugoku", prefecture: "山口県", category: "expression", example: "もう準備はできちょるから、いつでも出発できるよ。", exampleMeaning: "もう準備はできているから、いつでも出発できるよ。", note: "山口県の公式PRキャラクター「ちょるる」の名前の由来にもなっています。" },
  { id: "p35-3", word: "ほいじゃけぇ", reading: "ほいじゃけぇ", meaning: "それだから・だからね", regionId: "chugoku", prefecture: "山口県", category: "expression", example: "ほいじゃけぇ、傘を持って行きんさいって言ったのに。", exampleMeaning: "だからね、傘を持って行きなさいって言ったのに。", note: "「それだから」が山口弁らしく変化した接続表現です。" },

  // 36 徳島県 (3)
  { id: "p36-1", word: "あるでないで", reading: "あるでないで", meaning: "あるじゃないか！", regionId: "shikoku", prefecture: "徳島県", category: "expression", example: "探してた鍵、机の上にあるでないで！", exampleMeaning: "探していた鍵、机の上にあるじゃないか！", note: "阿波弁を代表するリズム感のある表現。語尾の「〜でないで」が特徴です。" },
  { id: "p36-2", word: "ほなけん", reading: "ほなけん", meaning: "それだから・なので", regionId: "shikoku", prefecture: "徳島県", category: "expression", synonymGroup: "because", example: "ほなけん、早めに出発したほうがええよ。", exampleMeaning: "それだから、早めに出発したほうがいいよ。", note: "関西の「ほな」と四国の「けん」が結びついた徳島ならではの接続詞です。" },
  { id: "p36-3", word: "せこい", reading: "せこい", meaning: "息苦しい・体がしんどい", regionId: "shikoku", prefecture: "徳島県", category: "feeling", synonymGroup: "tired", example: "階段を一気に駆け上がったら、ちょっとせこいわ。", exampleMeaning: "階段を一気に駆け上がったら、ちょっと息苦しくてしんどいよ。", note: "「ケチ」ではなく「苦しい・疲れた」という意味で四国や中部の一部で使われます。" },

  // 37 香川県 (3)
  { id: "p37-1", word: "むつごい", reading: "むつごい", meaning: "料理の味が濃くてしつこい", regionId: "shikoku", prefecture: "香川県", category: "feeling", example: "このお肉、脂が乗ってるけど少しむつごいかも。", exampleMeaning: "このお肉、脂が乗っているけれど少し脂っこくてくどいかも。", note: "こってりして胃にもたれる感覚を端的に表す讃岐・四国の味覚表現です。" },
  { id: "p37-2", word: "なんがでっきょんな", reading: "なんがでっきょんな", meaning: "元気にしてる？何してるの？", regionId: "shikoku", prefecture: "香川県", category: "greeting", synonymGroup: "how_are_you", example: "おー久しぶり！最近なんがでっきょんな？", exampleMeaning: "おー久しぶり！最近元気に何してるの？", note: "讃岐弁の親しみやすい挨拶。「何ができているのか」が元になっています。" },
  { id: "p37-3", word: "おとっちゃま", reading: "おとっちゃま", meaning: "怖がり・臆病な人", regionId: "shikoku", prefecture: "香川県", category: "feeling", example: "お化け屋敷の前で固まるなんて、おとっちゃまやな。", exampleMeaning: "お化け屋敷の前で固まるなんて、怖がりだな。", note: "「おどろき（驚き）」に由来するとされる香川の愛嬌ある方言です。" },

  // 38 愛媛県 (3)
  { id: "p38-1", word: "まける", reading: "まける", meaning: "コップなどの水がこぼれる", regionId: "shikoku", prefecture: "愛媛県", category: "action", example: "お茶を入れすぎたから、気をつけないとまけるよ！", exampleMeaning: "お茶を入れすぎたから、気をつけないとこぼれるよ！", note: "「撒（ま）く」の自動詞形。容器から水などがこぼれ落ちる様子を指します。" },
  { id: "p38-2", word: "かまん", reading: "かまん", meaning: "構わない・大丈夫だよ", regionId: "shikoku", prefecture: "愛媛県", category: "expression", synonymGroup: "no_problem", example: "「この席に座ってもいい？」「うん、かまんよ！」", exampleMeaning: "「この席に座ってもいい？」「うん、構わないよ！」", note: "「構わぬ」が短くなった伊予弁の優しい返事です。" },
  { id: "p38-3", word: "がいや", reading: "がいや", meaning: "すごい・並外れている", regionId: "shikoku", prefecture: "愛媛県", category: "feeling", synonymGroup: "very", example: "宇和島の鯛めし、がいや美味しかったけん！", exampleMeaning: "宇和島の鯛めし、すごく美味しかったよ！", note: "愛媛県南予地方で使われ、宇和島の夏祭り「うわじま牛鬼まつり（ガイヤカーニバル）」でも知られます。" },

  // 39 高知県 (3)
  { id: "p39-1", word: "こじゃんと", reading: "こじゃんと", meaning: "思いっきり・たっぷりと", regionId: "shikoku", prefecture: "高知県", category: "expression", example: "土佐の美味しい鰹をこじゃんと食べていってね。", exampleMeaning: "土佐の美味しい鰹をたっぷりと食べていってね。", note: "土佐弁を代表する副詞で、豪快さや歓迎の気持ちを伝えるときにぴったりです。" },
  { id: "p39-2", word: "たっすい", reading: "たっすい", meaning: "物足りない・頼りない・味が薄い", regionId: "shikoku", prefecture: "高知県", category: "feeling", example: "もう少し塩を足さないと、ちょっとたっすいね。", exampleMeaning: "もう少し塩を足さないと、ちょっと物足りないね。", note: "「たるい・薄い」が合わさったような、土佐弁ならではの鋭い感覚語です。" },
  { id: "p39-3", word: "まっこと", reading: "まっこと", meaning: "本当に・誠に", regionId: "shikoku", prefecture: "高知県", category: "expression", example: "四万十川の夕日はまっこときれいやきね。", exampleMeaning: "四万十川の夕日は本当にきれいだからね。", note: "坂本龍馬の手紙やドラマでもおなじみの、誠実さが伝わる土佐弁です。" },

  // 40 福岡県 (4)
  { id: "p40-1", word: "はわく", reading: "はわく", meaning: "ほうきで床を掃く", regionId: "kyushu", prefecture: "福岡県", category: "action", example: "玄関に落ち葉がたまってるから、ほうきではわいといて。", exampleMeaning: "玄関に落ち葉がたまっているから、ほうきで掃いておいて。", note: "九州北部では標準語と思って使っている人も多い日常動詞です。" },
  { id: "p40-2", word: "ばり", reading: "ばり", meaning: "とても・すごく", regionId: "kyushu", prefecture: "福岡県", category: "expression", synonymGroup: "very", example: "この豚骨ラーメン、ばりうまかばい！", exampleMeaning: "この豚骨ラーメン、すごく美味しいよ！", note: "博多弁を代表する強調語。若者を中心に全国にも広がりました。" },
  { id: "p40-3", word: "からう", reading: "からう", meaning: "荷物やリュックを背負う", regionId: "kyushu", prefecture: "福岡県", category: "action", synonymGroup: "carry", example: "小学生たちが大きなランドセルをからって登校している。", exampleMeaning: "小学生たちが大きなランドセルを背負って登校している。", note: "九州全域で「ランドセルをからう」のように日常的に使われる古語由来の動詞です。" },
  { id: "p40-4", word: "なんしよっと", reading: "なんしよっと", meaning: "何をしているの？", regionId: "kyushu", prefecture: "福岡県", category: "greeting", example: "こんな時間に起きて、なんしよっと？", exampleMeaning: "こんな時間に起きて、何をしているの？", note: "博多弁の可愛らしい疑問表現。語尾の「〜と？」が親しみを感じさせます。" },

  // 41 佐賀県 (3)
  { id: "p41-1", word: "がばい", reading: "がばい", meaning: "とても・すごく", regionId: "kyushu", prefecture: "佐賀県", category: "expression", synonymGroup: "very", example: "バルーンフェスタの空はがばいきれいだったよ！", exampleMeaning: "バルーンフェスタの空はとてもきれいだったよ！", note: "小説『佐賀のがばいばあちゃん』で全国的に有名になった佐賀弁です。" },
  { id: "p41-2", word: "よか", reading: "よか", meaning: "良い・構わない", regionId: "kyushu", prefecture: "佐賀県", category: "expression", synonymGroup: "no_problem", example: "「窓を開けてもいい？」「うん、よかよ！」", exampleMeaning: "「窓を開けてもいい？」「うん、構わないよ！」", note: "九州特有の「カ語尾（寒い→さむか、良い→よか）」の代表例です。" },
  { id: "p41-3", word: "ふうけもん", reading: "ふうけもん", meaning: "おっちょこちょい・うっかり者", regionId: "kyushu", prefecture: "佐賀県", category: "feeling", synonymGroup: "fool", example: "財布を忘れて買い物に行くなんて、ふうけもんやね。", exampleMeaning: "財布を忘れて買い物に行くなんて、うっかり者だね。", note: "佐賀・九州北部でちょっと抜けたところがある人を指す言葉です。" },

  // 42 長崎県 (3)
  { id: "p42-1", word: "なんぎ", reading: "なんぎ", meaning: "苦労すること・大変な思い", regionId: "kyushu", prefecture: "長崎県", category: "feeling", example: "坂道ばかり歩いてなんぎしたばい。", exampleMeaning: "坂道ばかり歩いて大変な思いをしたよ。", note: "漢字では「難儀」。坂の多い長崎の日常会話にもぴったりな言葉です。" },
  { id: "p42-2", word: "よかばい", reading: "よかばい", meaning: "いいよ・大丈夫だよ", regionId: "kyushu", prefecture: "長崎県", category: "greeting", synonymGroup: "no_problem", example: "「写真撮ってもいいですか？」「うん、よかばい！」", exampleMeaning: "「写真撮ってもいいですか？」「うん、いいですよ！」", note: "「よか（良い）」＋「ばい（〜だよ）」の温かい長崎弁です。" },
  { id: "p42-3", word: "さるく", reading: "さるく", meaning: "ぶらぶら歩き回る・散策する", regionId: "kyushu", prefecture: "長崎県", category: "action", example: "休日に長崎の街並みをのんびりさるいたよ。", exampleMeaning: "休日に長崎の街並みをのんびり散策したよ。", note: "長崎のまち歩き観光イベント「長崎さるく」の名前にも使われています。" },

  // 43 熊本県 (3)
  { id: "p43-1", word: "むしゃんよか", reading: "むしゃんよか", meaning: "かっこいい・立派だ", regionId: "kyushu", prefecture: "熊本県", category: "feeling", example: "熊本城の石垣、いつ見てもむしゃんよかばい！", exampleMeaning: "熊本城の石垣、いつ見てもかっこいいよ！", note: "「武者（むしゃ）のように良い」が語源とされる、熊本ならではの褒め言葉です。" },
  { id: "p43-2", word: "あとぜき", reading: "あとぜき", meaning: "開けたドアを後ろ手で閉めること", regionId: "kyushu", prefecture: "熊本県", category: "action", example: "寒いから、出入りしたらちゃんとあとぜきしてね。", exampleMeaning: "寒いから、出入りしたらちゃんとドアを閉めてね。", note: "熊本の公共施設や学校のドアには「あとぜき」と書かれた貼り紙がよく見られます。" },
  { id: "p43-3", word: "たいぎゃ", reading: "たいぎゃ", meaning: "かなり・とても", regionId: "kyushu", prefecture: "熊本県", category: "expression", synonymGroup: "very", example: "阿蘇の草原はたいぎゃ広かよ。", exampleMeaning: "阿蘇の草原はとても広いよ。", note: "「大概（たいがい）」が変化した熊本弁の強調表現です。" },

  // 44 大分県 (3)
  { id: "p44-1", word: "しんけん", reading: "しんけん", meaning: "本気で・すごく", regionId: "kyushu", prefecture: "大分県", category: "expression", synonymGroup: "very", example: "別府の温泉、しんけん気持ちよかったわ！", exampleMeaning: "別府の温泉、すごく気持ちよかったよ！", note: "「真剣」がそのまま「とても・すごく」という副詞になった大分弁の代表格です。" },
  { id: "p44-2", word: "よだきい", reading: "よだきい", meaning: "面倒くさい・おっくうだ", regionId: "kyushu", prefecture: "大分県", category: "feeling", synonymGroup: "tired", example: "雨の日に買い物へ行くのはよだきいなぁ。", exampleMeaning: "雨の日に買い物へ行くのは面倒くさいなぁ。", note: "大分・宮崎で使われる、やる気が出ないときの定番の形容詞です。" },
  { id: "p44-3", word: "なおす", reading: "なおす", meaning: "元の場所に片付ける（大分版）", regionId: "kyushu", prefecture: "大分県", category: "action", synonymGroup: "tidy", example: "使ったはさみは引き出しになおいちょって。", exampleMeaning: "使ったはさみは引き出しにしまっておいて。", note: "大分県でも関西と同じく片付けることを「なおす」と言い、「〜ちょって」と組み合わせます。" },

  // 45 宮崎県 (3)
  { id: "p45-1", word: "てげ", reading: "てげ", meaning: "とても・すごく", regionId: "kyushu", prefecture: "宮崎県", category: "expression", synonymGroup: "very", example: "宮崎の完熟マンゴー、てげうまいっちゃが！", exampleMeaning: "宮崎の完熟マンゴー、とても美味しいんだよ！", note: "「大概（たいがい）」が縮まった、宮崎弁で最もよく耳にする強調語です。" },
  { id: "p45-2", word: "どげんかせんといかん", reading: "どげんかせんといかん", meaning: "何とかしないといけない", regionId: "kyushu", prefecture: "宮崎県", category: "expression", example: "散らかった部屋を、休みのうちにどげんかせんといかん。", exampleMeaning: "散らかった部屋を、休みのうちに何とかしないといけない。", note: "「どげんか（何とか）」＋「せんといかん（しないとダメ）」からなる宮崎の有名フレーズです。" },
  { id: "p45-3", word: "ひんだれた", reading: "ひんだれた", meaning: "くたくたに疲れた", regionId: "kyushu", prefecture: "宮崎県", category: "feeling", synonymGroup: "tired", example: "一日中歩き回って、もうひんだれたわ。", exampleMeaning: "一日中歩き回って、もうくたくたに疲れたよ。", note: "体力が尽きてぐったりした様子を表す宮崎らしい動詞です。" },

  // 46 鹿児島県 (3)
  { id: "p46-1", word: "わっぜ", reading: "わっぜ", meaning: "ものすごく・大変", regionId: "kyushu", prefecture: "鹿児島県", category: "expression", synonymGroup: "very", example: "今日の桜島、わっぜくっきり見えっど！", exampleMeaning: "今日の桜島、ものすごくくっきり見えるよ！", note: "薩摩弁の代表的な強調表現。「わっぜか」と言うこともあります。" },
  { id: "p46-2", word: "きばれ", reading: "きばれ", meaning: "頑張れ！気合を入れろ！", regionId: "kyushu", prefecture: "鹿児島県", category: "greeting", synonymGroup: "try_hard", example: "明日の試験、最後まであきらめずにきばれよ！", exampleMeaning: "明日の試験、最後まであきらめずに頑張れよ！", note: "鹿児島で応援するときに力強くかける掛け声です。" },
  { id: "p46-3", word: "おやっとさぁ", reading: "おやっとさぁ", meaning: "お疲れさま（労いの挨拶）", regionId: "kyushu", prefecture: "鹿児島県", category: "greeting", example: "今日も一日お仕事おやっとさぁでした。", exampleMeaning: "今日も一日お仕事お疲れさまでした。", note: "鹿児島で最も温かい夕方の労いの挨拶。焼酎の銘柄名としても親しまれます。" },

  // 47 沖縄県 (4)
  { id: "p47-1", word: "ちゅら", reading: "ちゅら", meaning: "美しい・清らかだ", regionId: "ryukyu", prefecture: "沖縄県", category: "feeling", synonymGroup: "cute", example: "沖縄の海はいつ見ても本当にちゅらさんだね。", exampleMeaning: "沖縄の海はいつ見ても本当に美しいね。", note: "「清（きよ）ら」が琉球の音韻変化によって「ちゅら」になった言葉です。" },
  { id: "p47-2", word: "なんくるないさ", reading: "なんくるないさ", meaning: "きっと大丈夫・何とかなるよ", regionId: "ryukyu", prefecture: "沖縄県", category: "expression", synonymGroup: "no_problem", example: "精一杯準備したんだから、あとはなんくるないさ。", exampleMeaning: "精一杯準備したんだから、あとはきっと大丈夫だよ。", note: "本来は「まくとぅそーけー なんくるないさ（正しいことをしていれば自然と道は開ける）」という前向きな格言の一部です。" },
  { id: "p47-3", word: "めんそーれ", reading: "めんそーれ", meaning: "いらっしゃいませ・ようこそ", regionId: "ryukyu", prefecture: "沖縄県", category: "greeting", synonymGroup: "welcome", example: "めんそーれ！ゆっくりくつろいでくださいね。", exampleMeaning: "ようこそいらっしゃいました！ゆっくりくつろいでくださいね。", note: "沖縄の空港や商店などで歓迎の言葉として広く掲げられている温かみのある表現です。" },
  { id: "p47-4", word: "にふぇーでーびる", reading: "にふぇーでーびる", meaning: "ありがとうございます（感謝）", regionId: "ryukyu", prefecture: "沖縄県", category: "greeting", synonymGroup: "thank_you", example: "いつも親切にしてくれて、にふぇーでーびる。", exampleMeaning: "いつも親切にしてくれて、ありがとうございます。", note: "「にふぇー（感謝）」＋「でーびる（〜でございます）」からなる沖縄本島の丁寧な感謝の挨拶です。" },
];

/**
 * 方言判定・類似検索用の「地域ごとの語尾・特徴表現パターン」
 * 入力された文章やフレーズの中に、これらの語尾や特徴表現が含まれているかを調べます。
 */
const DIALECT_PATTERNS = [
  // 北海道
  { pattern: "っしょ", regionId: "hokkaido", label: "〜っしょ", note: "北海道でよく使われる確認・推量の語尾（〜でしょう）" },
  { pattern: "さる", regionId: "hokkaido", label: "〜さる", note: "北海道独特の「つい〜してしまう」を表す自発の助動詞" },
  { pattern: "なまら", regionId: "hokkaido", label: "なまら", note: "北海道で「とても・すごく」を意味する強調表現" },
  { pattern: "したっけ", regionId: "hokkaido", label: "したっけ", note: "北海道で「そうしたら・それでは」を意味する接続詞" },

  // 東北
  { pattern: "だべ", regionId: "tohoku", label: "〜だべ", note: "東北や北関東で広く使われる推量・確認の語尾" },
  { pattern: "っちゃ", regionId: "tohoku", label: "〜っちゃ", note: "宮城（仙台弁）や東北で使われる強調・同意の語尾" },
  { pattern: "けろ", regionId: "tohoku", label: "〜けろ", note: "東北で「〜してください・〜して」を表す丁寧・親しみの表現" },
  { pattern: "んだ", regionId: "tohoku", label: "んだ〜", note: "東北で「そうだ・その通り」を意味する相づち・接続" },
  { pattern: "めんこ", regionId: "tohoku", label: "めんこ〜", note: "東北〜北海道で「かわいい」を表す語幹" },
  { pattern: "せば", regionId: "tohoku", label: "せば〜", note: "青森・東北で「それでは（せばな・せばね）」を表す表現" },
  { pattern: "へば", regionId: "tohoku", label: "へば〜", note: "青森・東北で「それでは（へばな・へばね）」を表す表現" },

  // 関東
  { pattern: "だっぺ", regionId: "kanto", label: "〜だっぺ", note: "茨城・栃木・千葉など関東でよく使われる語尾" },
  { pattern: "じゃん", regionId: "kanto", label: "〜じゃん", note: "神奈川・東海から広まった同意を求める語尾" },
  { pattern: "べらぼう", regionId: "kanto", label: "べらぼう", note: "東京の下町（江戸言葉）の強い強調表現" },
  { pattern: "おっか", regionId: "kanto", label: "おっか〜", note: "東京・関東圏で使われる「おっかない（怖い）」などの語幹" },

  // 北陸
  { pattern: "まいけ", regionId: "hokuriku", label: "〜まいけ", note: "富山・石川など北陸で「〜しませんか」を表す勧誘表現" },
  { pattern: "きときと", regionId: "hokuriku", label: "きときと", note: "富山・北陸で「新鮮な・生き生きした」を表す表現" },
  { pattern: "きのどく", regionId: "hokuriku", label: "きのどく〜", note: "北陸で「ありがとう・すみません」を表す感謝表現" },
  { pattern: "あんやと", regionId: "hokuriku", label: "あんやと", note: "石川（金沢弁）で「ありがとう」を意味する挨拶" },

  // 東海・東山
  { pattern: "ずら", regionId: "tokai_tosan", label: "〜ずら", note: "山梨・長野・静岡で使われる「〜だろう」の語尾" },
  { pattern: "だら", regionId: "tokai_tosan", label: "〜だら", note: "静岡・三河などで使われる「〜でしょ」の語尾" },
  { pattern: "だに", regionId: "tokai_tosan", label: "〜だに", note: "長野・静岡・愛知などで使われる「〜だよ」の語尾" },
  { pattern: "だがや", regionId: "tokai_tosan", label: "〜だがや", note: "愛知（名古屋弁）で使われる「〜だよ」の強調語尾" },
  { pattern: "みゃあ", regionId: "tokai_tosan", label: "〜みゃあ", note: "名古屋弁などで「〜しよう／〜だろう」を表す語尾" },
  { pattern: "でら", regionId: "tokai_tosan", label: "でら〜", note: "愛知・名古屋で「とても・すごく」を意味する強調表現" },

  // 近畿（関西）
  { pattern: "やねん", regionId: "kansai", label: "〜やねん", note: "大阪・関西圏を代表する断定・説明の語尾" },
  { pattern: "へん", regionId: "kansai", label: "〜へん", note: "関西圏で「〜しない」を表す否定表現" },
  { pattern: "やん", regionId: "kansai", label: "〜やん", note: "関西圏で「〜じゃないか」を表す親しみの語尾" },
  { pattern: "さかい", regionId: "kansai", label: "〜さかい", note: "京都・大阪・奈良など関西の伝統的な理由の接続詞（〜だから）" },
  { pattern: "めっちゃ", regionId: "kansai", label: "めっちゃ", note: "関西から全国に広まった「とても」を表す強調語" },
  { pattern: "おおきに", regionId: "kansai", label: "おおきに", note: "京都・大阪で使われる感謝の挨拶（ありがとう）" },
  { pattern: "せや", regionId: "kansai", label: "せや〜", note: "関西で「そうだよ（せやねん・せやな）」を表す相づち" },
  { pattern: "ほな", regionId: "kansai", label: "ほな", note: "関西で「それでは・じゃあ」を意味する接続詞" },
  { pattern: "しとう", regionId: "kansai", label: "〜しとう", note: "兵庫（神戸弁）などで「〜している」を表す表現" },
  { pattern: "あかん", regionId: "kansai", label: "あかん", note: "関西圏で「ダメだ・いけない」を意味する表現" },

  // 中国
  { pattern: "じゃけぇ", regionId: "chugoku", label: "〜じゃけぇ", note: "広島・山口など山陽地方を代表する理由の語尾（〜だから）" },
  { pattern: "じゃけん", regionId: "chugoku", label: "〜じゃけん", note: "広島・岡山・愛媛などで使われる理由の語尾" },
  { pattern: "ぶち", regionId: "chugoku", label: "ぶち", note: "山口・広島で「とても・すごく」を意味する強調表現" },
  { pattern: "ぼっけぇ", regionId: "chugoku", label: "ぼっけぇ", note: "岡山で「すごく・ものすごく」を意味する強調表現" },
  { pattern: "ちょる", regionId: "chugoku", label: "〜ちょる", note: "山口・中国地方で使われる進行・状態の表現（〜している）" },
  { pattern: "だんだん", regionId: "chugoku", label: "だんだん", note: "島根（出雲地方）で使われる感謝の挨拶（ありがとう）" },

  // 四国
  { pattern: "やき", regionId: "shikoku", label: "〜やき", note: "高知（土佐弁）で「〜だから」を表す理由の語尾" },
  { pattern: "ぜよ", regionId: "shikoku", label: "〜ぜよ", note: "高知（土佐弁）を代表する断定・念押しの語尾" },
  { pattern: "よる", regionId: "shikoku", label: "〜よる", note: "四国・中国地方で「今〜している最中」を表す進行形" },
  { pattern: "でないで", regionId: "shikoku", label: "〜でないで", note: "徳島（阿波弁）で「〜じゃないか」を表す特徴的な語尾" },
  { pattern: "こじゃんと", regionId: "shikoku", label: "こじゃんと", note: "高知（土佐弁）で「思いっきり・たっぷりと」を表す副詞" },
  { pattern: "けん", regionId: "shikoku", label: "〜けん", note: "四国・九州・中国地方で広く使われる理由の語尾（〜だから）" },

  // 九州
  { pattern: "ばい", regionId: "kyushu", label: "〜ばい", note: "福岡・長崎・熊本など九州全域で親しまれる断定・念押しの語尾" },
  { pattern: "たい", regionId: "kyushu", label: "〜たい", note: "九州全域で使われる「〜だよ・〜なんだ」を表す語尾" },
  { pattern: "とっと", regionId: "kyushu", label: "〜とっと", note: "福岡・佐賀などで「〜しているの？」を表す表現" },
  { pattern: "うまか", regionId: "kyushu", label: "うまか", note: "九州のカ語尾（美味しい）を使った表現" },
  { pattern: "よか", regionId: "kyushu", label: "よか〜", note: "九州全域で「良い・構わない」を意味するカ語尾" },
  { pattern: "ばり", regionId: "kyushu", label: "ばり", note: "福岡（博多弁）で「とても・すごく」を意味する強調語" },
  { pattern: "てげ", regionId: "kyushu", label: "てげ", note: "宮崎で「とても・すごく」を意味する強調語" },
  { pattern: "わっぜ", regionId: "kyushu", label: "わっぜ", note: "鹿児島（薩摩弁）で「ものすごく」を意味する強調語" },
  { pattern: "どげん", regionId: "kyushu", label: "どげん", note: "九州で「どのように・どう」を意味する疑問詞" },
  { pattern: "がばい", regionId: "kyushu", label: "がばい", note: "佐賀で「とても・すごく」を意味する強調表現" },
  { pattern: "しんけん", regionId: "kyushu", label: "しんけん", note: "大分で「とても・本気で」を意味する強調表現" },

  // 琉球・沖縄
  { pattern: "やさ", regionId: "ryukyu", label: "〜やさ", note: "沖縄で「〜だね・〜だよ」を表す柔らかい語尾" },
  { pattern: "びーん", regionId: "ryukyu", label: "〜びーん", note: "沖縄の丁寧な語尾（〜でございます）" },
  { pattern: "ちゅら", regionId: "ryukyu", label: "ちゅら", note: "沖縄で「美しい・清らかな」を意味する言葉" },
  { pattern: "めんそーれ", regionId: "ryukyu", label: "めんそーれ", note: "沖縄で「いらっしゃいませ・ようこそ」を意味する挨拶" },
  { pattern: "はいさい", regionId: "ryukyu", label: "はいさい", note: "沖縄で男性が使う親しい挨拶（こんにちは・やあ）" },
  { pattern: "なんくる", regionId: "ryukyu", label: "なんくる〜", note: "沖縄で「なんとかなる（なんくるないさ）」の表現" },
  { pattern: "にふぇー", regionId: "ryukyu", label: "にふぇー〜", note: "沖縄本島で「ありがとう（にふぇーでーびる）」の挨拶" },
];

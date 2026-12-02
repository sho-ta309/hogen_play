/**
 * にほん方言マップ（ビルド不要・HTML/CSS/JS 3ファイル版）
 * ------------------------------------------------------------
 * このファイルには以下をシンプルにまとめています：
 *  1. マスターデータ（4大分類・10方言区画・47都道府県・36方言）
 *  2. アプリの状態（いま選んでいるタブや地域、覚えた単語など）
 *  3. 便利な補助関数（文字のエスケープ・音声読み上げ・シャッフル）
 *  4. 画面を描画する関数（マップ・詳細パネル・図鑑・4択クイズ）
 *  5. 最初の起動処理
 *
 * ★ 方言を増やしたいときは、DIALECT_WORDS 配列に同じ形で追加するだけです！
 */

/* ============================================================
   1. マスターデータ
   ============================================================ */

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
      "「押ささる」「書かさる」のように、自分の意志ではなく「つい〜してしまう」を表す自発の助動詞「〜さる」が非常に発達しています。",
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
      "現代の標準語の基盤となった首都圏の言葉に加え、北関東を中心に「〜だっぺ」「〜ない？」の平板なイントネーションなど個性的な表現が息づいています。",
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
      "「きのどくな（ありがとう）」のように、江戸時代の町人文化や相手の労苦をいたわる表現がそのまま感謝の挨拶として定着しています。",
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
      "越後（新潟）や信州（長野）、甲州（山梨）、三河・尾張・遠州など地形が険しいため、盆地や川を境に語尾が大きく変わります。",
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
      "同じ近畿でも、京都の柔らかい敬語表現、大阪の軽快なツッコミ表現、神戸・和歌山の語尾など府県ごとに細かな違いが楽しめます。",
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

// 47都道府県の地図タイル座標（col: 横の位置, row: 縦の位置）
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

const DIALECT_WORDS = [
  { id: "hk-01", word: "なまら", reading: "なまら", meaning: "とても・すごく", regionId: "hokkaido", prefecture: "北海道", example: "このスープカレー、なまらうまいっしょ！", exampleMeaning: "このスープカレー、すごく美味しいでしょう！", note: "元は北海道や東北の一部の古い表現が道内で広く定着したと言われ、世代を超えて使われる定番の強調語です。" },
  { id: "hk-02", word: "しばれる", reading: "しばれる", meaning: "凍えるほど厳しい寒さだ", regionId: "hokkaido", prefecture: "北海道", example: "今朝はマイナス15度で、耳が痛いくらいしばれるね。", exampleMeaning: "今朝はマイナス15度で、耳が痛いくらい凍える寒さだね。", note: "単なる「寒い」ではなく、空気が張り詰めて凍結するような厳しさを表します。" },
  { id: "hk-03", word: "押ささる", reading: "おささる", meaning: "意図せず押してしまう", regionId: "hokkaido", prefecture: "北海道", example: "カバンの中でスマホのボタンが勝手に押ささってた。", exampleMeaning: "カバンの中でスマホのボタンが意図せず押されていた。", note: "動詞に「〜さる」をつける北海道独特の自発表現。「書かさる」「消えさる」などもよく使われます。" },

  { id: "th-01", word: "めんこい", reading: "めんこい", meaning: "かわいい・愛らしい", regionId: "tohoku", prefecture: "青森県・岩手県・宮城県など", example: "近所に引っ越してきた子犬、ほんとにめんこいなぁ。", exampleMeaning: "近所に引っ越してきた子犬、本当にかわいいなぁ。", note: "「愛（め）ぐし」から変化した古語に由来するとされ、東北から北海道にかけて広く親しまれています。" },
  { id: "th-02", word: "けっぱる", reading: "けっぱる", meaning: "一生懸命に頑張る", regionId: "tohoku", prefecture: "青森県・秋田県など", example: "明日の大会、みんなでけっぱろうな！", exampleMeaning: "明日の大会、みんなで一生懸命頑張ろうな！", note: "「気張る（きばる）」が訛った言葉で、応援するときの「けっぱれ！」は定番フレーズです。" },
  { id: "th-03", word: "おだずな", reading: "おだずな", meaning: "調子に乗るな・ふざけるな", regionId: "tohoku", prefecture: "宮城県・福島県・山形県など", example: "テスト前なんだから、いつまでもおだずなよ。", exampleMeaning: "テスト前なんだから、いつまでもふざけるなよ。", note: "「おだつ（ふざける・騒ぐ）」の禁止形。子どもを叱るときなどに愛嬌を込めて使われることもあります。" },
  { id: "th-04", word: "わらす", reading: "わらす", meaning: "子ども・やんちゃな子", regionId: "tohoku", prefecture: "岩手県・山形県・青森県など", example: "庭で近所のわらすたちが元気に遊んでる。", exampleMeaning: "庭で近所の子どもたちが元気に遊んでいる。", note: "「童子（わらし）」が変化した言葉で、「座敷わらし」の「わらし」と同じ語源です。" },

  { id: "kt-01", word: "いじやける", reading: "いじやける", meaning: "腹が立つ・イライラする", regionId: "kanto", prefecture: "茨城県・栃木県", example: "電車が何度も止まって、ほんといじやけちゃうよ。", exampleMeaning: "電車が何度も止まって、本当にイライラしちゃうよ。", note: "「意地（いじ）が焼ける」が元になっており、思わずカッとなる気持ちを表現します。" },
  { id: "kt-02", word: "ごじゃっぺ", reading: "ごじゃっぺ", meaning: "でたらめ・いい加減なこと", regionId: "kanto", prefecture: "茨城県", example: "そんなごじゃっぺばっかり言ってると信用なくすよ。", exampleMeaning: "そんないでたらめばかり言っていると信用をなくすよ。", note: "「ごじゃ（滅茶苦茶）」と「ほっぺ／べ」などが結びついたとされ、茨城弁を代表するユーモラスな言葉です。" },
  { id: "kt-03", word: "あおなじみ", reading: "あおなじみ", meaning: "青あざ・内出血のあと", regionId: "kanto", prefecture: "東京都・千葉県・埼玉県など", example: "机の角に足をぶつけて、大きなあおなじみができた。", exampleMeaning: "机の角に足をぶつけて、大きな青あざができた。", note: "「青馴染み」と書き、関東圏では共通語だと思って使っている人が多い伝統的な地域語です。" },

  { id: "hr-01", word: "きのどくな", reading: "きのどくな", meaning: "ありがとう・お気遣いすみません", regionId: "hokuriku", prefecture: "富山県・石川県", example: "わざわざお土産まで持ってきてくれて、きのどくなね。", exampleMeaning: "わざわざお土産まで持ってきてくれて、本当にありがとうね。", note: "相手が自分のために手間をかけてくれたことへの「申し訳ない＝ありがとう」という北陸ならではの温かい表現です。" },
  { id: "hr-02", word: "かたいけの", reading: "かたいけの", meaning: "お元気ですか（挨拶）", regionId: "hokuriku", prefecture: "石川県・富山県", example: "久しぶりやね！最近かたいけの？", exampleMeaning: "久しぶりだね！最近お元気ですか？", note: "「堅い（＝丈夫・健康）ですか？」が語源。金沢など加賀地域を中心に親しまれる挨拶です。" },
  { id: "hr-03", word: "ちょっこし", reading: "ちょっこし", meaning: "少しだけ・ちょっと", regionId: "hokuriku", prefecture: "福井県・石川県・富山県", example: "そのお菓子、ちょっこし分けてもらえる？", exampleMeaning: "そのお菓子、少しだけ分けてもらえる？", note: "北陸から山陰の日本海側にかけて見られる表現で、柔らかい語感が特徴です。" },

  { id: "tt-01", word: "たわけ", reading: "たわけ", meaning: "ばか者・おろか者", regionId: "tokai_tosan", prefecture: "愛知県・岐阜県", example: "そんな危ないことして、このたわけが！", exampleMeaning: "そんな危ないことをして、このばか者が！", note: "「田分け（田を分けすぎて家が傾く）」という説が有名な、尾張・美濃地域を代表する古い言葉です。" },
  { id: "tt-02", word: "ずら", reading: "ずら", meaning: "〜だろう・〜でしょう（推量）", regionId: "tokai_tosan", prefecture: "山梨県・長野県・静岡県", example: "今日の午後から雨が降るずらよ。", exampleMeaning: "今日の午後から雨が降るでしょうよ。", note: "推量の助動詞「〜つら／〜づら」から生まれた語尾で、甲信・静岡エリアを象徴する言葉です。" },
  { id: "tt-03", word: "ちんちん", reading: "ちんちん", meaning: "飲み物などが非常に熱い様子", regionId: "tokai_tosan", prefecture: "愛知県・岐阜県", example: "この鉄板ナポリタン、ちんちんだから気をつけてね。", exampleMeaning: "この鉄板ナポリタン、とても熱いから気をつけてね。", note: "やかんのお湯が沸騰して「ちんちん」と音を立てる様子が由来と言われ、最も熱い状態を「ちんちこちん」とも言います。" },
  { id: "tt-04", word: "しょんない", reading: "しょんない", meaning: "仕方がない・どうしようもない", regionId: "tokai_tosan", prefecture: "静岡県・新潟県", example: "終電を逃しちゃったなら、歩いて帰るしかしょんないね。", exampleMeaning: "終電を逃してしまったなら、歩いて帰るしか仕方がないね。", note: "「仕様（しょう）がない」が縮まった表現で、あきらめや納得を表す日常会話の定番です。" },

  { id: "ks-01", word: "なおす", reading: "なおす", meaning: "元の場所に片付ける・しまう", regionId: "kansai", prefecture: "大阪府・京都府・兵庫県など", example: "読み終わった漫画は本棚になおしといて。", exampleMeaning: "読み終わった漫画は本棚にしまっておいて。", note: "壊れたものを「直す」ではなく、乱れた状態を「正しい位置に直す＝片付ける」という意味で西日本広くで使われます。" },
  { id: "ks-02", word: "あかん", reading: "あかん", meaning: "ダメだ・いけない", regionId: "kansai", prefecture: "大阪府・兵庫県・奈良県など", example: "そんなところで寝たら風邪ひくからあかんよ。", exampleMeaning: "そんなところで寝たら風邪ひくからダメだよ。", note: "「埒（らち）が明かぬ」の「あかぬ」が省略された言葉とされています。" },
  { id: "ks-03", word: "せやねん", reading: "せやねん", meaning: "そうなんだよ・その通りだ", regionId: "kansai", prefecture: "大阪府・兵庫県・滋賀県など", example: "「駅前に新しいパン屋できたらしいよ」「せやねん、昨日行ってきた！」", exampleMeaning: "「駅前に新しいパン屋できたらしいよ」「そうなんだよ、昨日行ってきた！」", note: "「そうやねん」が縮まった共感の相づち。会話のリズムを作る関西弁らしいフレーズです。" },
  { id: "ks-04", word: "ほな", reading: "ほな", meaning: "それでは・じゃあ", regionId: "kansai", prefecture: "京都府・大阪府・和歌山県など", example: "ほな、また来週の同じ時間に集まろうか。", exampleMeaning: "それでは、また来週の同じ時間に集まろうか。", note: "「それなら→そなら→ほな」と音変化した接続詞で、別れ際や話題を切り替えるときに使います。" },

  { id: "cg-01", word: "たいぎい", reading: "たいぎい", meaning: "面倒だ・だるい", regionId: "chugoku", prefecture: "広島県・岡山県・山口県", example: "今日は暑すぎて、外に出るのがたいぎいなぁ。", exampleMeaning: "今日は暑すぎて、外に出るのが面倒だなぁ。", note: "漢字では「大儀い」。体や気持ちが重くおっくうなときによく使われます。" },
  { id: "cg-02", word: "みやすい", reading: "みやすい", meaning: "簡単だ・たやすい", regionId: "chugoku", prefecture: "広島県・岡山県・鳥取県", example: "この問題、コツをつかめば意外とみやすいよ。", exampleMeaning: "この問題、コツをつかめば意外と簡単だよ。", note: "「見やすい（理解しやすい・やりやすい）」から来た表現で、西日本で広く見られます。" },
  { id: "cg-03", word: "たう", reading: "たう", meaning: "高い所などに手が届く", regionId: "chugoku", prefecture: "広島県・岡山県・山口県", example: "棚の一番上にあるお皿、背伸びしてもたわんわ。", exampleMeaning: "棚の一番上にあるお皿、背伸びしても届かないよ。", note: "否定形の「たわん（届かない）」の形で使うことが多く、四国や九州の一部でも使われる古語由来の動詞です。" },
  { id: "cg-04", word: "じゃけぇ", reading: "じゃけぇ", meaning: "〜だから・〜なので", regionId: "chugoku", prefecture: "広島県・岡山県", example: "今日は早く帰らんといけんじゃけぇ、先に出るね。", exampleMeaning: "今日は早く帰らないといけないから、先に出るね。", note: "断定の「じゃ」と理由の「けぇ（＝けん）」が組み合わさった山陽地方の象徴的な語尾です。" },

  { id: "sk-01", word: "むつごい", reading: "むつごい", meaning: "料理の味が濃くてしつこい", regionId: "shikoku", prefecture: "香川県・愛媛県・徳島県", example: "このお肉、脂が乗ってるけど少しむつごいかも。", exampleMeaning: "このお肉、脂が乗っているけれど少し脂っこくてくどいかも。", note: "「むつかしい／むつこい」から転じた味覚の表現で、こってりして胃にもたれる感覚を端的に表します。" },
  { id: "sk-02", word: "まける", reading: "まける", meaning: "コップなどの水がこぼれる", regionId: "shikoku", prefecture: "愛媛県・香川県・高知県", example: "お茶を入れすぎたから、気をつけないとまけるよ！", exampleMeaning: "お茶を入れすぎたから、気をつけないとこぼれるよ！", note: "「撒（ま）く」の自動詞形。容器から水や米などがこぼれ落ちる様子を指します。" },
  { id: "sk-03", word: "こじゃんと", reading: "こじゃんと", meaning: "思いっきり・たっぷりと", regionId: "shikoku", prefecture: "高知県", example: "土佐の美味しい鰹をこじゃんと食べていってね。", exampleMeaning: "土佐の美味しい鰹をたっぷりと食べていってね。", note: "土佐弁を代表する副詞で、豪快さや歓迎の気持ちを伝えるときにぴったりです。" },

  { id: "ky-01", word: "なんぎ", reading: "なんぎ", meaning: "苦労すること・大変な思い", regionId: "kyushu", prefecture: "福岡県・長崎県・佐賀県など", example: "坂道ばかり歩いてなんぎしたばい。", exampleMeaning: "坂道ばかり歩いて大変な思いをしたよ。", note: "漢字では「難儀」。関西などでも使われますが、九州では日常のちょっとした大変さにも頻繁に用います。" },
  { id: "ky-02", word: "よか", reading: "よか", meaning: "良い・構わない", regionId: "kyushu", prefecture: "福岡県・佐賀県・長崎県・熊本県など", example: "「窓を開けてもいい？」「うん、よかよ！」", exampleMeaning: "「窓を開けてもいい？」「うん、構わないよ！」", note: "九州特有の「カ語尾」と呼ばれる形容詞の形で、「寒い→さむか」「美味しい→うまか」のように変化します。" },
  { id: "ky-03", word: "からう", reading: "からう", meaning: "荷物やリュックを背負う", regionId: "kyushu", prefecture: "福岡県・大分県・熊本県・宮崎県", example: "小学生たちが大きなランドセルをからって登校している。", exampleMeaning: "小学生たちが大きなランドセルを背負って登校している。", note: "古語の「負う／絡う」に由来し、九州全域で「ランドセルをからう」のように日常的に使われます。" },
  { id: "ky-04", word: "はわく", reading: "はわく", meaning: "ほうきで床を掃く", regionId: "kyushu", prefecture: "福岡県・佐賀県・熊本県など", example: "玄関に落ち葉がたまってるから、ほうきではわいといて。", exampleMeaning: "玄関に落ち葉がたまっているから、ほうきで掃いておいて。", note: "「掃く」の古い形や強調形とされ、九州では標準語と思って使っている人も多い言葉です。" },

  { id: "rk-01", word: "ちゅら", reading: "ちゅら", meaning: "美しい・清らかだ", regionId: "ryukyu", prefecture: "沖縄県", example: "沖縄の海はいつ見ても本当にちゅらさんだね。", exampleMeaning: "沖縄の海はいつ見ても本当に美しいね。", note: "「清（きよ）ら」が琉球の音韻変化によって「ちゅら」になった言葉。「美ら海水族館」でもおなじみです。" },
  { id: "rk-02", word: "なんくるないさ", reading: "なんくるないさ", meaning: "きっと大丈夫・何とかなるよ", regionId: "ryukyu", prefecture: "沖縄県", example: "精一杯準備したんだから、あとはなんくるないさ。", exampleMeaning: "精一杯準備したんだから、あとはきっと大丈夫だよ。", note: "本来は「まくとぅそーけー なんくるないさ（正しいことをしていれば、自然と道は開ける）」という前向きな格言の一部です。" },
  { id: "rk-03", word: "めんそーれ", reading: "めんそーれ", meaning: "いらっしゃいませ・ようこそ", regionId: "ryukyu", prefecture: "沖縄県", example: "めんそーれ！ゆっくりくつろいでくださいね。", exampleMeaning: "ようこそいらっしゃいました！ゆっくりくつろいでくださいね。", note: "沖縄の空港や商店などで歓迎の言葉として広く掲げられている、温かみのある敬語表現です。" },
  { id: "rk-04", word: "にふぇーでーびる", reading: "にふぇーでーびる", meaning: "ありがとうございます（感謝）", regionId: "ryukyu", prefecture: "沖縄県", example: "いつも親切にしてくれて、にふぇーでーびる。", exampleMeaning: "いつも親切にしてくれて、ありがとうございます。", note: "「にふぇー（感謝・お礼）」＋「でーびる（〜でございます）」からなる、沖縄本島の丁寧な感謝の挨拶です。" },
];

// IDから地域データをすぐ引き出せる連想配列
const REGION_BY_ID = {};
for (const region of DIALECT_REGIONS) {
  REGION_BY_ID[region.id] = region;
}

/* ============================================================
   2. アプリの状態（State）と保存処理
   ============================================================ */

const STORAGE_KEY = "dialect-map-checked-words";

function loadCheckedWords() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

function saveCheckedWords(ids) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
  } catch {
    // プライベートブラウズなどで保存できなくても動作を止めない
  }
}

const state = {
  activeTab: "map",             // "map" | "dictionary" | "quiz"
  selectedRegionId: "kansai",   // 地図で選択中の方言区画
  selectedPrefecture: null,     // 地図で注目中の都道府県名
  hoveredPrefCode: null,        // マウスが乗っている都道府県コード
  macroFilter: "all",           // 大分類フィルター
  showBoundary: true,           // 東西境界線を表示するか
  dictSearch: "",               // 図鑑の検索文字
  dictRegion: "all",            // 図鑑の地域絞り込み
  dictStatus: "all",            // 図鑑の覚えた状態フィルター
  checkedWordIds: loadCheckedWords(),
  quiz: {
    phase: "setup",             // "setup" | "playing" | "result"
    mode: "meaning",            // "meaning" | "region"
    scopeRegionId: "all",
    questionCount: 5,
    questions: [],
    currentIndex: 0,
    selectedChoice: null,
    showHint: false,
    answersLog: [],
  },
};

/* ============================================================
   3. 便利な補助関数
   ============================================================ */

// HTMLとして安全に表示するための文字エスケープ関数
function escapeHtml(text) {
  return String(text)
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

// 日本語テキストを読み上げる関数
function speakJapanese(text) {
  if (!isSpeechSupported() || !text) return;
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "ja-JP";
    utterance.rate = 0.95;
    window.speechSynthesis.speak(utterance);
  } catch {
    // 再生できない環境では無視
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

// 「覚えた！」のオン・オフを切り替える関数
function toggleWordChecked(wordId) {
  if (state.checkedWordIds.includes(wordId)) {
    state.checkedWordIds = state.checkedWordIds.filter((id) => id !== wordId);
  } else {
    state.checkedWordIds = [...state.checkedWordIds, wordId];
  }
  saveCheckedWords(state.checkedWordIds);
  renderHeader();
  if (state.activeTab === "map") renderRegionDetail();
  if (state.activeTab === "dictionary") renderDictionary();
}

// タブを切り替える関数
function switchTab(tabName) {
  state.activeTab = tabName;
  document.getElementById("tab-map").hidden = tabName !== "map";
  document.getElementById("tab-dictionary").hidden = tabName !== "dictionary";
  document.getElementById("tab-quiz").hidden = tabName !== "quiz";

  renderHeader();
  if (tabName === "map") {
    renderMap();
    renderRegionDetail();
  } else if (tabName === "dictionary") {
    renderDictionary();
  } else if (tabName === "quiz") {
    renderQuiz();
  }
}

/* ============================================================
   4. 画面描画関数
   ============================================================ */

// ヘッダーのタブ見た目とチェック数バッジを更新
function renderHeader() {
  const badge = document.getElementById("header-checked-badge");
  badge.textContent = `${state.checkedWordIds.length}/${DIALECT_WORDS.length}`;

  const buttons = document.querySelectorAll(".nav-tab");
  buttons.forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.tab === state.activeTab);
  });
}

// ---------- SVG地図とフィルター・凡例の描画 ----------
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
    bar.innerHTML = `<strong>${escapeHtml(hoveredPref.name)}</strong> は <strong style="color:${region.activeColor}">${escapeHtml(region.name)}</strong> エリアです（クリックで詳しく見る）`;
  } else {
    bar.textContent =
      "地図上の気になる県をクリックして、言葉の特徴を比べてみましょう";
  }
}

function renderMap() {
  // 1. 境界線ボタンの見た目
  const boundaryBtn = document.getElementById("boundary-toggle-btn");
  boundaryBtn.classList.toggle("is-on", state.showBoundary);

  // 2. 4大分類フィルターボタン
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

  // 大分類の説明ボックス
  const descBox = document.getElementById("macro-description-box");
  const activeMacro = MACRO_GROUPS.find((m) => m.id === state.macroFilter);
  if (activeMacro) {
    descBox.hidden = false;
    descBox.innerHTML = `<strong>${escapeHtml(activeMacro.name)}：</strong>${escapeHtml(activeMacro.description)}`;
  } else {
    descBox.hidden = true;
  }

  // 3. SVG日本地図の描画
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

  // 4. 10区画の凡例ボタン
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

// ---------- 右側：地域詳細パネルの描画 ----------
function renderRegionDetail() {
  const panel = document.getElementById("region-detail");
  const region = REGION_BY_ID[state.selectedRegionId] || DIALECT_REGIONS[0];
  const macroGroup = MACRO_GROUPS.find((m) => m.id === region.macroGroup);
  const regionPrefs = PREFECTURES.filter((p) => p.regionId === region.id);
  const regionWords = DIALECT_WORDS.filter((w) => w.regionId === region.id);

  // 特定の県が選ばれていたら、その県に関連する単語を上に並べる
  const sortedWords = [...regionWords].sort((a, b) => {
    if (!state.selectedPrefecture) return 0;
    const aMatch = a.prefecture.includes(state.selectedPrefecture);
    const bMatch = b.prefecture.includes(state.selectedPrefecture);
    if (aMatch && !bMatch) return -1;
    if (!aMatch && bMatch) return 1;
    return 0;
  });

  const canSpeak = isSpeechSupported();

  const prefChipsHtml = regionPrefs
    .map((p) => {
      const isSelected = state.selectedPrefecture === p.name;
      return `<button type="button" class="pref-chip ${isSelected ? "is-selected" : ""}" data-pref-name="${escapeHtml(p.name)}">${escapeHtml(p.name)}</button>`;
    })
    .join("");

  const wordsHtml = sortedWords
    .map((item) => {
      const isChecked = state.checkedWordIds.includes(item.id);
      const isHighlighted =
        state.selectedPrefecture &&
        item.prefecture.includes(state.selectedPrefecture);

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
              <div class="word-pref-label">${escapeHtml(item.prefecture)}</div>
            </div>
            <div class="word-card-actions">
              ${
                canSpeak
                  ? `<button type="button" class="icon-action-btn" data-speak="${escapeHtml(item.example)}" title="例文を音声で聞く">🔊 聞く</button>`
                  : ""
              }
              <button type="button" class="check-btn ${isChecked ? "is-checked" : ""}" data-check-word="${item.id}">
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

    <div class="pref-chips-section">
      <div class="sub-heading">含まれる都道府県（クリックで注目）</div>
      <div class="pref-chips">${prefChipsHtml}</div>
    </div>

    <div class="words-section">
      <div class="sub-heading">代表的な方言（${sortedWords.length}語）</div>
      <div class="word-preview-list">${wordsHtml}</div>
    </div>

    <div class="detail-cta-row">
      <button type="button" class="btn-secondary" data-open-dict="${region.id}">この地域を図鑑で見る</button>
      <button type="button" class="btn-primary" data-start-quiz="${region.id}">この地域でクイズに挑戦</button>
    </div>
  `;
}

// ---------- 方言図鑑の描画 ----------
function populateDictionaryRegionSelect() {
  const select = document.getElementById("region-select");
  let options = `<option value="all">すべての地域（${DIALECT_WORDS.length}語）</option>`;
  for (const r of DIALECT_REGIONS) {
    options += `<option value="${r.id}">${escapeHtml(r.name)}</option>`;
  }
  select.innerHTML = options;
}

function renderDictionary() {
  // 進捗バーを更新
  const total = DIALECT_WORDS.length;
  const checkedCount = state.checkedWordIds.length;
  const percent = Math.round((checkedCount / total) * 100);
  document.getElementById("dict-progress-count").textContent =
    `${checkedCount} / ${total} 語チェック済み`;
  document.getElementById("dict-progress-percent").textContent = `${percent}%`;
  document.getElementById("dict-progress-fill").style.width = `${percent}%`;

  // フォーム状態を同期
  document.getElementById("dialect-search").value = state.dictSearch;
  document.getElementById("region-select").value = state.dictRegion;
  document.querySelectorAll("#status-pills .status-pill").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.status === state.dictStatus);
  });

  // 絞り込みを実行
  const query = state.dictSearch.trim().toLowerCase();
  const filteredWords = DIALECT_WORDS.filter((item) => {
    if (state.dictRegion !== "all" && item.regionId !== state.dictRegion) {
      return false;
    }
    const isChecked = state.checkedWordIds.includes(item.id);
    if (state.dictStatus === "checked" && !isChecked) return false;
    if (state.dictStatus === "unchecked" && isChecked) return false;
    if (query !== "") {
      const target =
        `${item.word} ${item.reading} ${item.meaning} ${item.prefecture}`.toLowerCase();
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
    state.dictStatus !== "all";
  document.getElementById("dict-reset-btn").hidden = !hasFilter;

  const grid = document.getElementById("dictionary-grid");
  if (filteredWords.length === 0) {
    grid.innerHTML = `
      <div class="card empty-state" style="grid-column: 1 / -1;">
        <p>条件に一致する方言が見つかりませんでした。</p>
        <p class="empty-sub">検索キーワードや地域の絞り込みを変更してみてください。</p>
      </div>
    `;
    return;
  }

  const canSpeak = isSpeechSupported();
  grid.innerHTML = filteredWords
    .map((item) => {
      const region = REGION_BY_ID[item.regionId];
      const isChecked = state.checkedWordIds.includes(item.id);
      return `
        <article class="card dictionary-card ${isChecked ? "is-checked-card" : ""}">
          <div class="dict-card-header">
            <span class="dict-region-tag" style="background-color:${region.color};border-color:${region.activeColor}">
              ${escapeHtml(region.shortName)}
            </span>
            <button type="button" class="check-btn ${isChecked ? "is-checked" : ""}" data-check-word="${item.id}">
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
        </article>
      `;
    })
    .join("");
}

// ---------- 4択クイズの生成と描画 ----------
function buildQuizQuestions() {
  const { mode, scopeRegionId, questionCount } = state.quiz;
  const effectiveScope = mode === "region" ? "all" : scopeRegionId;
  const candidates =
    effectiveScope === "all"
      ? DIALECT_WORDS
      : DIALECT_WORDS.filter((w) => w.regionId === effectiveScope);

  const actualCount = Math.min(questionCount, candidates.length);
  const selectedWords = shuffleArray(candidates).slice(0, actualCount);

  return selectedWords.map((wordItem) => {
    const region = REGION_BY_ID[wordItem.regionId];
    if (mode === "meaning") {
      const correctAnswer = wordItem.meaning;
      const pool = shuffleArray(
        DIALECT_WORDS.filter((other) => other.meaning !== correctAnswer)
      );
      const wrongChoices = [];
      for (const candidate of pool) {
        if (!wrongChoices.includes(candidate.meaning)) {
          wrongChoices.push(candidate.meaning);
        }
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
  return "方言ビギナー（マップで復習しよう！）";
}

function renderQuiz() {
  const container = document.getElementById("quiz-container");
  const qState = state.quiz;

  // 1. 設定画面
  if (qState.phase === "setup") {
    const effectiveScope =
      qState.mode === "region" ? "all" : qState.scopeRegionId;
    const availableCount =
      effectiveScope === "all"
        ? DIALECT_WORDS.length
        : DIALECT_WORDS.filter((w) => w.regionId === effectiveScope).length;

    const regionOptions = [
      `<option value="all">全国すべて（${DIALECT_WORDS.length}語）</option>`,
      ...DIALECT_REGIONS.map((r) => {
        const count = DIALECT_WORDS.filter((w) => w.regionId === r.id).length;
        return `<option value="${r.id}" ${qState.scopeRegionId === r.id ? "selected" : ""}>${escapeHtml(r.name)}（${count}語）</option>`;
      }),
    ].join("");

    container.innerHTML = `
      <div class="card quiz-setup-card">
        <h2 class="section-title">方言 4択クイズ</h2>
        <p class="section-subtitle">出題形式や地域を選んでクイズにチャレンジしましょう！</p>

        <div class="quiz-form-group">
          <span class="filter-label">1. クイズの形式</span>
          <div class="quiz-option-row">
            <button type="button" class="quiz-select-btn ${qState.mode === "meaning" ? "is-active" : ""}" data-quiz-mode="meaning">
              <strong>意味当てクイズ</strong>
              <span>方言から標準語の意味を当てる</span>
            </button>
            <button type="button" class="quiz-select-btn ${qState.mode === "region" ? "is-active" : ""}" data-quiz-mode="region">
              <strong>地域当てクイズ</strong>
              <span>方言がどこの地域で使われるか当てる</span>
            </button>
          </div>
        </div>

        <div class="quiz-form-group">
          <label for="quiz-scope-select" class="filter-label">2. 出題エリア</label>
          ${
            qState.mode === "region"
              ? `<div class="quiz-note-box">地域当てクイズでは、4つの地域を比較するため自動的に「全国すべて」から出題されます。</div>`
              : `<select id="quiz-scope-select" class="select-input">${regionOptions}</select>`
          }
        </div>

        <div class="quiz-form-group">
          <span class="filter-label">3. 問題数</span>
          <div class="status-pills">
            ${[5, 10]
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

  // 2. プレイ画面
  if (qState.phase === "playing") {
    const currentQ = qState.questions[qState.currentIndex];
    const isAnswered = qState.selectedChoice !== null;
    const isCorrect = qState.selectedChoice === currentQ.correctAnswer;
    const score = qState.answersLog.filter((item) => item.isCorrect).length;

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
                <button type="button" id="quiz-next-btn" class="btn-primary quiz-next-btn">
                  ${qState.currentIndex + 1 < qState.questions.length ? "次の問題へ →" : "結果を見る"}
                </button>
              </div>`
            : ""
        }
      </div>
    `;
    return;
  }

  // 3. 結果画面
  const score = qState.answersLog.filter((item) => item.isCorrect).length;
  const reviewHtml = qState.answersLog
    .map(
      (entry, idx) => `
      <div class="review-item ${entry.isCorrect ? "is-correct" : "is-wrong"}">
        <div class="review-top">
          <span>${entry.isCorrect ? "⭕" : "❌"} 第${idx + 1}問：<strong>${escapeHtml(entry.question.wordItem.word)}</strong></span>
          <span class="review-region">${escapeHtml(entry.question.region.name)}</span>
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
        <button type="button" id="quiz-back-map-btn" class="btn-secondary">方言マップに戻る</button>
      </div>
    </div>
  `;
}

/* ============================================================
   5. イベント設定と起動処理
   ============================================================ */

function setupEvents() {
  // ヘッダーのロゴ・タブクリック
  document
    .getElementById("brand-btn")
    .addEventListener("click", () => switchTab("map"));
  document.querySelectorAll(".nav-tab").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  // 東西境界線の切り替え
  document
    .getElementById("boundary-toggle-btn")
    .addEventListener("click", () => {
      state.showBoundary = !state.showBoundary;
      renderMap();
    });

  // 大分類フィルターのクリック
  document
    .getElementById("macro-filter-bar")
    .addEventListener("click", (e) => {
      const btn = e.target.closest("[data-macro]");
      if (!btn) return;
      state.macroFilter = btn.dataset.macro;
      renderMap();
    });

  // SVG地図のクリック・ホバー・キーボード操作
  const svgMap = document.getElementById("japan-map");
  svgMap.addEventListener("click", (e) => {
    const group = e.target.closest(".pref-tile-group");
    if (!group) return;
    const pref = PREFECTURES.find((p) => p.code === group.dataset.code);
    if (!pref) return;
    state.selectedRegionId = pref.regionId;
    state.selectedPrefecture =
      state.selectedPrefecture === pref.name ? null : pref.name;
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
    renderMap();
    renderRegionDetail();
  });

  // 地図下の凡例クリック
  document.getElementById("legend-grid").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-region-id]");
    if (!btn) return;
    state.selectedRegionId = btn.dataset.regionId;
    state.selectedPrefecture = null;
    renderMap();
    renderRegionDetail();
  });

  // 詳細パネル内のボタン操作
  document.getElementById("region-detail").addEventListener("click", (e) => {
    const prefBtn = e.target.closest("[data-pref-name]");
    if (prefBtn) {
      const name = prefBtn.dataset.prefName;
      state.selectedPrefecture =
        state.selectedPrefecture === name ? null : name;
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
      switchTab("dictionary");
      return;
    }

    const startQuizBtn = e.target.closest("[data-start-quiz]");
    if (startQuizBtn) {
      state.quiz.scopeRegionId = startQuizBtn.dataset.startQuiz;
      state.quiz.mode = "meaning";
      state.quiz.phase = "setup";
      switchTab("quiz");
    }
  });

  // 方言図鑑の操作
  document.getElementById("dialect-search").addEventListener("input", (e) => {
    state.dictSearch = e.target.value;
    renderDictionary();
  });

  document.getElementById("region-select").addEventListener("change", (e) => {
    state.dictRegion = e.target.value;
    renderDictionary();
  });

  document.getElementById("status-pills").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-status]");
    if (!btn) return;
    state.dictStatus = btn.dataset.status;
    renderDictionary();
  });

  document.getElementById("dict-reset-btn").addEventListener("click", () => {
    state.dictSearch = "";
    state.dictRegion = "all";
    state.dictStatus = "all";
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

  // クイズ画面の操作（ボタン類をまとめて処理）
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
      state.quiz.scopeRegionId = e.target.value;
      renderQuiz();
    }
  });
}

// ページ読み込み完了後に初期表示を行う
document.addEventListener("DOMContentLoaded", () => {
  populateDictionaryRegionSelect();
  setupEvents();
  switchTab("map");
});

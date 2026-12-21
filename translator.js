/**
 * にほん方言マップ：方言変換エンジン（translator.js）
 * ------------------------------------------------------------
 * ビルド不要・オフライン（file:///）対応の日本語方言変換モジュールです。
 * 自分の地域の言葉（標準語 または 47都道府県）で入力した文章を、
 * 「共通語の中間表現」を経由して、選んだ地域の方言・語尾に変換します。
 */

const TRANSLATE_PROFILES = {
  standard: {
    id: "standard",
    label: "標準語（共通語）",
    regionId: "kanto",
    prefecture: "東京都",
    vocab: {},
    strongVocab: {},
    endings: {},
    strongEndings: {},
    notes: "全国で通じる共通語です。",
  },
  hokkaido: {
    id: "hokkaido",
    label: "北海道（北海道弁）",
    regionId: "hokkaido",
    prefecture: "北海道",
    vocab: {
      "とても": "なまら",
      "すごく": "なまら",
      "非常に": "なまら",
      "めちゃくちゃ": "なまら",
      "本当に": "ほんと",
      "寒い": "しばれる",
      "凍える寒さ": "しばれる",
      "捨てる": "なげる",
      "捨てて": "なげて",
      "捨てた": "なげた",
      "手袋": "てぶくろ",
      "かわいい": "めんこい",
      "そうしたら": "したっけ",
      "それでは": "したっけ",
      "またね": "したっけ、またね",
      "疲れた": "こわい",
      "くすぐったい": "こちょばい",
      "頑張る": "けっぱる",
      "頑張って": "けっぱって",
    },
    strongVocab: {
      "押してしまった": "押ささった",
      "書いてしまった": "書かさった",
      "やってしまった": "やらさった",
    },
    endings: {
      darou: "っしょ",
      deshou: "っしょ",
      dayone: "だべ",
      desuyone: "っしょ",
      dayo: "だよ",
      nandayo: "なんだっしょ",
      desuyo: "っしょ",
      dakara: "だからさ",
      dane: "だね",
      kaQ: "かい？",
      noQ: "のかい？",
      teiru: "てる",
      shiyou: "しよう",
    },
    strongEndings: {
      dayo: "だべ",
      dakara: "だもんで",
      dane: "だべね",
      shiyou: "しょ",
    },
    sourceToStd: [
      ["なまら", "とても"],
      ["しばれる", "寒い"],
      ["めんこい", "かわいい"],
      ["したっけ", "それでは"],
      ["押ささった", "押してしまった"],
      ["押ささる", "押してしまう"],
      ["なげて", "捨てて"],
      ["なげる", "捨てる"],
    ],
  },
  aomori: {
    id: "aomori",
    label: "青森（津軽・南部弁）",
    regionId: "tohoku",
    prefecture: "青森県",
    vocab: {
      "とても": "たんげ",
      "すごく": "たんげ",
      "非常に": "たんげ",
      "めちゃくちゃ": "たんげ",
      "美味しい": "めぇ",
      "おいしい": "めぇ",
      "うまい": "めぇ",
      "またね": "へばな",
      "それでは": "せば",
      "さようなら": "へばな",
      "頑張る": "けっぱる",
      "頑張って": "けっぱれ",
      "頑張ろう": "けっぱろう",
      "かわいい": "めんこい",
      "ありがとう": "ありがとさん",
      "子ども": "わらし",
      "私": "わ",
      "自分": "わ",
      "そうだ": "んだ",
      "そうです": "んだ",
      "冷たい": "しゃっこい",
      "捨てる": "なげる",
    },
    strongVocab: {
      "本当に": "ほんだに",
      "少し": "ちっと",
      "ちょっと": "ちっと",
    },
    endings: {
      darou: "だべ",
      deshou: "だべ",
      dayone: "だべな",
      desuyone: "だべな",
      dayo: "だじゃ",
      nandayo: "んだじゃ",
      desuyo: "だじゃ",
      dakara: "だはんで",
      dane: "だなぁ",
      kaQ: "け？",
      noQ: "んず？",
      teiru: "てる",
      shiyou: "すべ",
    },
    strongEndings: {
      dayo: "だおん",
      dakara: "はんで",
      kaQ: "べか？",
    },
    sourceToStd: [
      ["たんげ", "とても"],
      ["へばな", "またね"],
      ["せばな", "またね"],
      ["せばね", "またね"],
      ["けっぱる", "頑張る"],
      ["けっぱれ", "頑張れ"],
      ["めぇじゃ", "美味しいよ"],
      ["めぇ", "美味しい"],
      ["しゃっこい", "冷たい"],
      ["めんこい", "かわいい"],
      ["だはんで", "だから"],
      ["はんで", "から"],
    ],
  },
  iwate: {
    id: "iwate",
    label: "岩手（盛岡・三陸ことば）",
    regionId: "tohoku",
    prefecture: "岩手県",
    vocab: {
      "とても": "がんづに",
      "すごく": "ほんづに",
      "かわいい": "めんこい",
      "子ども": "わらす",
      "びっくり": "じぇじぇじぇ",
      "驚いた": "じぇじぇじぇ、おどろいた",
      "頑張る": "けっぱる",
      "頑張って": "けっぱって",
      "ありがとう": "ありがどがんす",
      "そうだ": "んだ",
      "疲れた": "こわい",
      "またね": "せばまたな",
    },
    strongVocab: {},
    endings: {
      darou: "だべ",
      deshou: "だべ",
      dayone: "だべな",
      desuyone: "だべな",
      dayo: "だじゃ",
      nandayo: "んだべ",
      desuyo: "だんす",
      dakara: "だすけ",
      dane: "だなぁ",
      kaQ: "が？",
      noQ: "のが？",
      teiru: "てる",
      shiyou: "すべ",
    },
    strongEndings: {
      dayo: "だがんす",
    },
    sourceToStd: [
      ["じぇじぇじぇ", "びっくり"],
      ["めんこい", "かわいい"],
      ["わらす", "子ども"],
      ["けっぱる", "頑張る"],
      ["だんす", "ですよ"],
    ],
  },
  miyagi: {
    id: "miyagi",
    label: "宮城（仙台弁）",
    regionId: "tohoku",
    prefecture: "宮城県",
    vocab: {
      "とても": "いぎなり",
      "すごく": "いぎなり",
      "非常に": "いぎなり",
      "めちゃくちゃ": "いぎなり",
      "そうだよ": "んだっちゃ",
      "そうだ": "んだ",
      "違和感がある": "いずい",
      "落ち着かない": "いずい",
      "ふざけるな": "おだずな",
      "調子に乗るな": "おだずな",
      "かわいい": "めんこい",
      "疲れた": "こわい",
      "ありがとう": "ありがとね",
      "またね": "ほんだらまたな",
    },
    strongVocab: {
      "少し": "ちょっとばり",
      "片付ける": "しまっておく",
    },
    endings: {
      darou: "だべ",
      deshou: "だべ",
      dayone: "だべっちゃ",
      desuyone: "だべっちゃ",
      dayo: "だっちゃ",
      nandayo: "んだっちゃ",
      desuyo: "だっちゃ",
      dakara: "だっちゃから",
      dane: "だっちゃね",
      kaQ: "け？",
      noQ: "のけ？",
      teiru: "てる",
      shiyou: "すっぺ",
    },
    strongEndings: {
      dakara: "だすぺ",
    },
    sourceToStd: [
      ["いぎなり", "とても"],
      ["んだっちゃ", "そうだよ"],
      ["おだずな", "ふざけるな"],
      ["いずい", "落ち着かない"],
      ["だっちゃ", "だよ"],
    ],
  },
  akita: {
    id: "akita",
    label: "秋田（秋田弁）",
    regionId: "tohoku",
    prefecture: "秋田県",
    vocab: {
      "とても": "しったげ",
      "すごく": "しったげ",
      "めちゃくちゃ": "しったげ",
      "そうだ": "んだ",
      "はい": "んだ",
      "まず": "まんず",
      "とりあえず": "まんず",
      "引っかく": "かっちゃぐ",
      "かわいい": "めんこい",
      "疲れた": "こわい",
      "またね": "せばな",
      "ありがとう": "あんがと",
    },
    strongVocab: {},
    endings: {
      darou: "だべ",
      deshou: "だべ",
      dayone: "だべな",
      desuyone: "だべな",
      dayo: "だや",
      nandayo: "んだや",
      desuyo: "だんし",
      dakara: "だすけ",
      dane: "だなぁ",
      kaQ: "け？",
      noQ: "のが？",
      teiru: "てる",
      shiyou: "すべ",
    },
    strongEndings: {},
    sourceToStd: [
      ["しったげ", "とても"],
      ["まんず", "とりあえず"],
      ["かっちゃぐ", "引っかく"],
      ["んだ", "そうだ"],
    ],
  },
  yamagata: {
    id: "yamagata",
    label: "山形（庄内・置賜・村山弁）",
    regionId: "tohoku",
    prefecture: "山形県",
    vocab: {
      "ありがとうございます": "おしょうしな",
      "ありがとう": "おしょうしな",
      "恐縮です": "もっけだの",
      "疲れた": "こわい",
      "だるい": "こわい",
      "とても": "がっぱ",
      "すごく": "ずんだ",
      "かわいい": "めんごい",
      "そうだ": "んだ",
      "またね": "せばな",
      "してください": "してけろ",
    },
    strongVocab: {
      "美味しい": "んめ",
      "おいしい": "んめ",
    },
    endings: {
      darou: "だべ",
      deshou: "だべ",
      dayone: "だべず",
      desuyone: "だべず",
      dayo: "だず",
      nandayo: "んだず",
      desuyo: "だず",
      dakara: "ださげ",
      dane: "だにゃ",
      kaQ: "け？",
      noQ: "のが？",
      teiru: "てる",
      shiyou: "すべ",
    },
    strongEndings: {},
    sourceToStd: [
      ["おしょうしな", "ありがとう"],
      ["もっけだの", "ありがとう"],
      ["めんごい", "かわいい"],
      ["こわい", "疲れた"],
    ],
  },
  fukushima: {
    id: "fukushima",
    label: "福島（中通り・会津・浜通り）",
    regionId: "tohoku",
    prefecture: "福島県",
    vocab: {
      "大丈夫": "さすけね",
      "問題ない": "さすけね",
      "どうしよう": "なじょすっぺ",
      "ごちそう": "ごっつぉ",
      "とても": "どでかく",
      "すごく": "ばか",
      "そうだ": "んだ",
      "疲れた": "こわい",
      "ありがとう": "ありがとなし",
      "またね": "ほんだらまたな",
    },
    strongVocab: {},
    endings: {
      darou: "だべ",
      deshou: "だべ",
      dayone: "だべな",
      desuyone: "だべない",
      dayo: "だべ",
      nandayo: "んだべ",
      desuyo: "だがらな",
      dakara: "だっから",
      dane: "だない",
      kaQ: "かい？",
      noQ: "のかい？",
      teiru: "てる",
      shiyou: "すっぺ",
    },
    strongEndings: {},
    sourceToStd: [
      ["さすけね", "大丈夫"],
      ["なじょすっぺ", "どうしよう"],
      ["ごっつぉ", "ごちそう"],
    ],
  },
  kitakanto: {
    id: "kitakanto",
    label: "北関東（茨城・栃木・群馬）",
    regionId: "kanto",
    prefecture: "茨城県",
    vocab: {
      "大丈夫": "だいじ",
      "問題ない": "だいじ",
      "少し": "ちっとんべぇ",
      "ちょっと": "ちっとんべぇ",
      "イライラする": "いじやける",
      "腹が立つ": "いじやける",
      "でたらめ": "ごじゃっぺ",
      "いい加減": "ごじゃっぺ",
      "お兄さん": "あんちゃん",
      "怖い": "おっかない",
      "とても": "ぼっこ",
      "すごく": "なまら",
      "広げる": "おっぴろげる",
      "押す": "おっぺす",
      "折り": "おっかき",
      "折る": "おっかく",
    },
    strongVocab: {
      "すごく": "べらぼうに",
    },
    endings: {
      darou: "だっぺ",
      deshou: "だっぺ",
      dayone: "だっぺな",
      desuyone: "だっぺよ",
      dayo: "だっぺ",
      nandayo: "んだっぺ",
      desuyo: "だっぺよ",
      dakara: "だっぺから",
      dane: "だね",
      kaQ: "け？",
      noQ: "んけ？",
      teiru: "てる",
      shiyou: "すっぺ",
    },
    strongEndings: {},
    sourceToStd: [
      ["ごじゃっぺ", "でたらめ"],
      ["いじやける", "イライラする"],
      ["ちっとんべぇ", "少し"],
      ["だいじ", "大丈夫"],
      ["おっぺす", "押す"],
      ["おっぴろげる", "広げる"],
      ["だっぺ", "だよ"],
    ],
  },
  kanto_metro: {
    id: "kanto_metro",
    label: "首都圏・江戸ことば（東京・神奈川・埼玉・千葉）",
    regionId: "kanto",
    prefecture: "東京都",
    vocab: {
      "とんでもなく": "べらぼうに",
      "とても": "べらぼうに",
      "すごく": "べらぼうに",
      "怖い": "おっかない",
      "恐ろしい": "おっかない",
      "捨てる": "うっちゃる",
      "放置する": "うっちゃる",
      "押す": "おっぺす",
      "青あざ": "あおなじみ",
      "じゃんけん": "じゃっかん",
    },
    strongVocab: {
      "何を言っている": "てやんでぇ",
    },
    endings: {
      darou: "じゃん",
      deshou: "じゃん",
      dayone: "じゃんね",
      desuyone: "じゃんね",
      dayo: "だぜ",
      nandayo: "なんだよな",
      desuyo: "ですよ",
      dakara: "だからさ",
      dane: "じゃん",
      kaQ: "かい？",
      noQ: "のかい？",
      teiru: "てる",
      shiyou: "しようぜ",
    },
    strongEndings: {},
    sourceToStd: [
      ["べらぼうに", "とても"],
      ["おっかない", "怖い"],
      ["うっちゃる", "捨てる"],
      ["おっぺす", "押す"],
      ["てやんでぇ", "何を言ってるんだ"],
    ],
  },
  niigata: {
    id: "niigata",
    label: "新潟（越後・佐渡弁）",
    regionId: "tokai_tosan",
    prefecture: "新潟県",
    vocab: {
      "いかがですか": "なじらね",
      "元気ですか": "なじらね",
      "恥ずかしい": "しょーし",
      "照れくさい": "しょーし",
      "くすぐったい": "こしょばい",
      "とても": "いっぺ",
      "すごく": "がんこ",
      "たくさん": "ぎょうさん",
      "ありがとう": "あんがとね",
      "またね": "ほんじゃまたね",
    },
    strongVocab: {},
    endings: {
      darou: "らて",
      deshou: "ろうて",
      dayone: "だよね",
      desuyone: "だて",
      dayo: "だてば",
      nandayo: "んだてば",
      desuyo: "だて",
      dakara: "だすけ",
      dane: "だね",
      kaQ: "かね？",
      noQ: "のかね？",
      teiru: "てる",
      shiyou: "しようて",
    },
    strongEndings: {},
    sourceToStd: [
      ["なじらね", "元気ですか"],
      ["しょーし", "恥ずかしい"],
      ["こしょばい", "くすぐったい"],
      ["だてば", "だよ"],
    ],
  },
  hokuriku: {
    id: "hokuriku",
    label: "北陸（富山・石川・福井弁）",
    regionId: "hokuriku",
    prefecture: "石川県",
    vocab: {
      "ありがとうございます": "きのどくなね",
      "ありがとう": "あんやと",
      "お元気ですか": "かたいけの",
      "元気ですか": "かたいけの",
      "新鮮": "きときと",
      "とても": "まっつぐ",
      "すごく": "がいな",
      "少し": "ちょっこし",
      "ちょっと": "ちょっこし",
      "おごる": "だいてやる",
      "おごって": "だいて",
      "正座": "おちょきん",
      "いっぱい": "つるつるいっぱい",
      "またね": "ほんならまたね",
    },
    strongVocab: {
      "ばか": "だらぶち",
    },
    endings: {
      darou: "やろ",
      deshou: "やろ",
      dayone: "やちゃね",
      desuyone: "やちゃね",
      dayo: "やちゃ",
      nandayo: "なんやちゃ",
      desuyo: "やちゃ",
      dakara: "やから",
      dane: "やね",
      kaQ: "け？",
      noQ: "んけ？",
      teiru: "とる",
      shiyou: "しまいけ",
    },
    strongEndings: {
      shiyou: "やろまいけ",
    },
    sourceToStd: [
      ["きのどくな", "ありがとう"],
      ["かたいけの", "元気ですか"],
      ["あんやと", "ありがとう"],
      ["きときと", "新鮮"],
      ["ちょっこし", "少し"],
      ["おちょきん", "正座"],
      ["つるつるいっぱい", "いっぱい"],
      ["だいてやる", "おごってあげる"],
      ["だらぶち", "うっかり者"],
    ],
  },
  shinshu_koshu: {
    id: "shinshu_koshu",
    label: "信州・甲州（長野・山梨弁）",
    regionId: "tokai_tosan",
    prefecture: "長野県",
    vocab: {
      "気力": "ずく",
      "根気": "ずく",
      "働き者": "まめったい",
      "よく働く": "まめったい",
      "おや": "てっ！",
      "びっくり": "てっ！",
      "ふざける": "わにわにする",
      "とても": "ごっそり",
      "すごく": "えらく",
      "ありがとう": "ありがとごわす",
      "またね": "ほんならまたな",
    },
    strongVocab: {},
    endings: {
      darou: "ずら",
      deshou: "ずら",
      dayone: "ずらよ",
      desuyone: "ずらね",
      dayo: "だに",
      nandayo: "なんだに",
      desuyo: "だに",
      dakara: "だもんで",
      dane: "だね",
      kaQ: "かい？",
      noQ: "のかい？",
      teiru: "てる",
      shiyou: "しようや",
    },
    strongEndings: {
      dayo: "だえ",
    },
    sourceToStd: [
      ["ずく", "気力"],
      ["まめったい", "よく働く"],
      ["わにわにする", "ふざける"],
      ["だもんで", "だから"],
      ["ずら", "だろう"],
      ["だに", "だよ"],
    ],
  },
  shizuoka: {
    id: "shizuoka",
    label: "静岡（静岡・遠州弁）",
    regionId: "tokai_tosan",
    prefecture: "静岡県",
    vocab: {
      "とても": "ばか",
      "すごく": "ばか",
      "非常に": "ばか",
      "仕方がない": "しょんない",
      "どうしようもない": "しょんない",
      "美味しい": "うまいら",
      "またね": "ほんならまたね",
      "ありがとう": "ありがとね",
    },
    strongVocab: {},
    endings: {
      darou: "だら",
      deshou: "だら",
      dayone: "だら？",
      desuyone: "だら？",
      dayo: "だに",
      nandayo: "んだに",
      desuyo: "だに",
      dakara: "だもんで",
      dane: "だねぇ",
      kaQ: "ら？",
      noQ: "んら？",
      teiru: "てる",
      shiyou: "しようや",
    },
    strongEndings: {},
    sourceToStd: [
      ["しょんない", "仕方がない"],
      ["だもんで", "だから"],
      ["だら", "でしょ"],
    ],
  },
  aichi_gifu: {
    id: "aichi_gifu",
    label: "尾張・美濃・三河（愛知・岐阜）",
    regionId: "tokai_tosan",
    prefecture: "愛知県",
    vocab: {
      "とても": "でら",
      "すごく": "でら",
      "非常に": "どえりゃあ",
      "めちゃくちゃ": "でら",
      "自転車": "ケッタ",
      "熱い": "ちんちん",
      "準備": "まわし",
      "支度": "まわし",
      "ばか": "たわけ",
      "おろか者": "たわけ",
      "一緒にやろう": "やろまい",
      "ありがとう": "ありがとね",
      "またね": "ほんならまたな",
      "くすぐったい": "こそばゆい",
    },
    strongVocab: {
      "本当": "ほんと",
      "美味しい": "うみゃあ",
      "おいしい": "うみゃあ",
    },
    endings: {
      darou: "だら",
      deshou: "だら",
      dayone: "だがね",
      desuyone: "だがね",
      dayo: "だがや",
      nandayo: "んだがや",
      desuyo: "だがね",
      dakara: "だもんで",
      dane: "だねぇ",
      kaQ: "かね？",
      noQ: "のかね？",
      teiru: "とる",
      shiyou: "やろまい",
    },
    strongEndings: {
      shiyou: "しみゃあ",
      dayo: "だがね",
    },
    sourceToStd: [
      ["でら", "とても"],
      ["どえりゃあ", "とても"],
      ["ケッタ", "自転車"],
      ["やろまい", "一緒にやろう"],
      ["まわし", "準備"],
      ["たわけ", "ばか"],
      ["だがや", "だよ"],
      ["だがね", "だよね"],
    ],
  },
  kyoto: {
    id: "kyoto",
    label: "京都（京ことば）",
    regionId: "kansai",
    prefecture: "京都府",
    vocab: {
      "ありがとうございます": "ほんまにおおきに",
      "ありがとう": "おおきに",
      "いらっしゃいませ": "おいでやす",
      "ようこそ": "おいでやす",
      "上品で華やか": "はんなり",
      "とても": "ほんまに",
      "すごく": "えらい",
      "本当に": "ほんまに",
      "片付ける": "なおす",
      "片付けて": "なおして",
      "ダメ": "あかん",
      "いけない": "あかん",
      "それでは": "ほな",
      "またね": "ほな、さいなら",
      "たくさん": "ぎょうさん",
    },
    strongVocab: {
      "くすぐったい": "こそばい",
      "新品": "さら",
    },
    endings: {
      darou: "やろ",
      deshou: "どすやろ",
      dayone: "やなぁ",
      desuyone: "どすなぁ",
      dayo: "やで",
      nandayo: "なんどす",
      desuyo: "どすえ",
      dakara: "やさかい",
      dane: "やねぇ",
      kaQ: "どすか？",
      noQ: "なん？",
      teiru: "てる",
      shiyou: "しよ",
    },
    strongEndings: {
      dayo: "どす",
      dakara: "さかい",
    },
    sourceToStd: [
      ["おおきに", "ありがとう"],
      ["おいでやす", "いらっしゃいませ"],
      ["はんなり", "上品で華やか"],
      ["どすえ", "ですよ"],
      ["どす", "です"],
      ["さかい", "だから"],
      ["ほんまに", "本当に"],
    ],
  },
  osaka: {
    id: "osaka",
    label: "大阪・関西（大阪弁）",
    regionId: "kansai",
    prefecture: "大阪府",
    vocab: {
      "ありがとうございます": "ほんまにおおきに",
      "ありがとう": "おおきに",
      "とても": "めっちゃ",
      "すごく": "めっちゃ",
      "非常に": "めっちゃ",
      "めちゃくちゃ": "めっちゃ",
      "本当に": "ほんまに",
      "本当": "ほんま",
      "そうだよ": "せやねん",
      "そうなんだ": "せやねん",
      "そうですね": "せやなぁ",
      "それでは": "ほな",
      "じゃあ": "ほな",
      "またね": "ほなまたな",
      "さようなら": "ほなな",
      "片付ける": "なおす",
      "片付けて": "なおして",
      "片付けた": "なおした",
      "ダメ": "あかん",
      "いけない": "あかん",
      "違う": "ちゃう",
      "違うよ": "ちゃうで",
      "面白い": "おもろい",
      "たくさん": "ぎょうさん",
      "少し": "ちょっと",
      "くすぐったい": "こそばい",
      "新品": "さら",
      "私": "うち",
      "ばか": "あほ",
      "分からない": "わからへん",
      "知らない": "知らへん",
      "できない": "できへん",
      "行かない": "行かへん",
      "食べない": "食べへん",
    },
    strongVocab: {
      "どうしよう": "どないしょ",
      "なんで": "なんでやねん",
    },
    endings: {
      darou: "やろ",
      deshou: "やろ",
      dayone: "やん",
      desuyone: "やんね",
      dayo: "やで",
      nandayo: "やねん",
      desuyo: "やで",
      dakara: "やから",
      dane: "やな",
      kaQ: "なん？",
      noQ: "ん？",
      teiru: "とる",
      shiyou: "しよ",
    },
    strongEndings: {
      dayo: "やねん",
      dakara: "やさかい",
    },
    sourceToStd: [
      ["めっちゃ", "とても"],
      ["ほんまに", "本当に"],
      ["ほんま", "本当"],
      ["せやねん", "そうだよ"],
      ["ほなまたな", "またね"],
      ["ほなまた", "またね"],
      ["ほな", "それでは"],
      ["あかん", "ダメ"],
      ["おおきに", "ありがとう"],
      ["やねん", "なんだよ"],
      ["やんか", "じゃないか"],
      ["わからへん", "分からない"],
      ["できへん", "できない"],
      ["知らへん", "知らない"],
      ["さかい", "だから"],
      ["ぎょうさん", "たくさん"],
    ],
  },
  hyogo: {
    id: "hyogo",
    label: "兵庫（神戸・播州弁）",
    regionId: "kansai",
    prefecture: "兵庫県",
    vocab: {
      "大丈夫": "べっちょない",
      "問題ない": "べっちょない",
      "すごい": "ごっつい",
      "とても": "ごっつい",
      "すごく": "ごっつい",
      "本当に": "ほんまに",
      "ありがとう": "おおきに",
      "またね": "ほなまたね",
      "片付ける": "なおす",
      "ダメ": "あかん",
      "そうだよ": "せやねん",
    },
    strongVocab: {},
    endings: {
      darou: "やろ",
      deshou: "やろ",
      dayone: "やんな",
      desuyone: "やんな",
      dayo: "やで",
      nandayo: "やねん",
      desuyo: "やで",
      dakara: "やから",
      dane: "やな",
      kaQ: "とう？",
      noQ: "っとう？",
      teiru: "とう",
      shiyou: "しよ",
    },
    strongEndings: {},
    sourceToStd: [
      ["べっちょない", "大丈夫"],
      ["ごっつい", "すごい"],
      ["しとう", "している"],
      ["っとう", "っている"],
    ],
  },
  kansai_other: {
    id: "kansai_other",
    label: "奈良・滋賀・三重・和歌山（近畿ことば）",
    regionId: "kansai",
    prefecture: "奈良県",
    vocab: {
      "ありがとう": "おおきに",
      "そうだね": "おいね",
      "たくさん": "ぎょうさん",
      "とても": "めっちゃ",
      "すごく": "えらい",
      "くすぐったい": "こそばい",
      "新品": "さら",
      "一緒に": "つれもて",
      "面倒くさい": "もどかしい",
      "壊れやすい": "やにこい",
      "しあさって": "ささって",
      "私": "あが",
      "またね": "ほなまたな",
    },
    strongVocab: {},
    endings: {
      darou: "やろ",
      deshou: "やろ",
      dayone: "やんか",
      desuyone: "やんか",
      dayo: "やで",
      nandayo: "やねん",
      desuyo: "やで",
      dakara: "やさかい",
      dane: "やな",
      kaQ: "なん？",
      noQ: "ん？",
      teiru: "とる",
      shiyou: "いこら",
    },
    strongEndings: {},
    sourceToStd: [
      ["おいね", "そうだね"],
      ["つれもて", "一緒に"],
      ["もどかしい", "面倒くさい"],
      ["やにこい", "壊れやすい"],
      ["ささって", "しあさって"],
    ],
  },
  sanin: {
    id: "sanin",
    label: "山陰（鳥取・島根・出雲弁）",
    regionId: "chugoku",
    prefecture: "島根県",
    vocab: {
      "ありがとうございます": "ほんにだんだん",
      "ありがとう": "だんだん",
      "こんばんは": "ばんじまして",
      "少し": "ちょんぼし",
      "ちょっと": "ちょんぼし",
      "すごい": "がいな",
      "大きい": "がいな",
      "とても": "がいな",
      "すごく": "がいな",
      "おっちょこちょい": "だらず",
      "おばあちゃん": "ばばちゃん",
      "またね": "ほんならまたな",
    },
    strongVocab: {},
    endings: {
      darou: "だわね",
      deshou: "でしょうが",
      dayone: "だわね",
      desuyone: "だがね",
      dayo: "だわ",
      nandayo: "んだわ",
      desuyo: "だわね",
      dakara: "だけん",
      dane: "だなぁ",
      kaQ: "かね？",
      noQ: "のかね？",
      teiru: "ちょる",
      shiyou: "しようや",
    },
    strongEndings: {},
    sourceToStd: [
      ["だんだん", "ありがとう"],
      ["ばんじまして", "こんばんは"],
      ["ちょんぼし", "少し"],
      ["がいな", "すごい"],
      ["だらず", "おっちょこちょい"],
    ],
  },
  okayama: {
    id: "okayama",
    label: "岡山（岡山弁）",
    regionId: "chugoku",
    prefecture: "岡山県",
    vocab: {
      "とても": "ぼっけぇ",
      "すごく": "ぼっけぇ",
      "非常に": "でぇれぇ",
      "めちゃくちゃ": "もんげぇ",
      "簡単": "みやすい",
      "たやすい": "みやすい",
      "ダメ": "おえりゃあせん",
      "どうしようもない": "おえりゃあせん",
      "ありがとう": "ありがとな",
      "またね": "ほんならまたな",
    },
    strongVocab: {},
    endings: {
      darou: "じゃろ",
      deshou: "じゃろ",
      dayone: "じゃが",
      desuyone: "じゃろが",
      dayo: "じゃが",
      nandayo: "んじゃが",
      desuyo: "じゃけん",
      dakara: "じゃけん",
      dane: "じゃなぁ",
      kaQ: "ん？",
      noQ: "ん？",
      teiru: "とる",
      shiyou: "しようや",
    },
    strongEndings: {},
    sourceToStd: [
      ["ぼっけぇ", "とても"],
      ["でぇれぇ", "とても"],
      ["もんげぇ", "すごい"],
      ["みやすい", "簡単"],
      ["おえりゃあせん", "ダメ"],
    ],
  },
  hiroshima_yamaguchi: {
    id: "hiroshima_yamaguchi",
    label: "広島・山口（広島弁・山口弁）",
    regionId: "chugoku",
    prefecture: "広島県",
    vocab: {
      "とても": "ぶち",
      "すごく": "ぶち",
      "非常に": "ぶち",
      "めちゃくちゃ": "ばり",
      "面倒だ": "たいぎい",
      "だるい": "たいぎい",
      "疲れた": "たいぎい",
      "届く": "たう",
      "届かない": "たわん",
      "それだから": "ほいじゃけぇ",
      "だからね": "ほいじゃけぇ",
      "ありがとう": "ありがとね",
      "またね": "ほいじゃまたね",
      "片付ける": "なおす",
      "分からない": "わからん",
    },
    strongVocab: {
      "本当": "ほんま",
      "すごい": "ぶちすごい",
    },
    endings: {
      darou: "じゃろ",
      deshou: "じゃろ",
      dayone: "じゃろ？",
      desuyone: "じゃろ？",
      dayo: "じゃけぇ",
      nandayo: "んじゃけぇ",
      desuyo: "じゃけぇね",
      dakara: "じゃけぇ",
      dane: "じゃねぇ",
      kaQ: "ん？",
      noQ: "ん？",
      teiru: "ちょる",
      shiyou: "しようや",
    },
    strongEndings: {
      dayo: "じゃけぇの",
    },
    sourceToStd: [
      ["ほいじゃけぇ", "それだから"],
      ["じゃけぇ", "だから"],
      ["じゃけん", "だから"],
      ["たいぎい", "だるい"],
      ["たわん", "届かない"],
      ["ぶち", "とても"],
      ["ちょる", "ている"],
    ],
  },
  shikoku_north: {
    id: "shikoku_north",
    label: "徳島・香川・愛媛（阿波・讃岐・伊予弁）",
    regionId: "shikoku",
    prefecture: "愛媛県",
    vocab: {
      "あるじゃないか": "あるでないで",
      "それだから": "ほなけん",
      "息苦しい": "せこい",
      "しんどい": "せこい",
      "くどい": "むつごい",
      "元気ですか": "なんがでっきょんな",
      "怖がり": "おとっちゃま",
      "こぼれる": "まける",
      "構わない": "かまん",
      "大丈夫": "かまん",
      "すごい": "がいや",
      "とても": "がいや",
      "すごく": "まんでがん",
      "ありがとう": "ありがとね",
      "またね": "ほなまたね",
    },
    strongVocab: {},
    endings: {
      darou: "やろ",
      deshou: "やろ",
      dayone: "やん",
      desuyone: "やんな",
      dayo: "やけん",
      nandayo: "なんよ",
      desuyo: "やけんね",
      dakara: "けん",
      dane: "やねぇ",
      kaQ: "ん？",
      noQ: "ん？",
      teiru: "よる",
      shiyou: "しよ",
    },
    strongEndings: {
      dayo: "でないで",
    },
    sourceToStd: [
      ["あるでないで", "あるじゃないか"],
      ["ほなけん", "それだから"],
      ["なんがでっきょんな", "元気ですか"],
      ["かまん", "構わない"],
      ["がいや", "すごい"],
      ["まける", "こぼれる"],
    ],
  },
  kochi: {
    id: "kochi",
    label: "高知（土佐弁）",
    regionId: "shikoku",
    prefecture: "高知県",
    vocab: {
      "思いっきり": "こじゃんと",
      "たっぷりと": "こじゃんと",
      "とても": "こじゃんと",
      "すごく": "こじゃんと",
      "物足りない": "たっすい",
      "味が薄い": "たっすい",
      "本当に": "まっこと",
      "本当": "まっこと",
      "ありがとう": "ありがとね",
      "またね": "ほんならまたね",
    },
    strongVocab: {},
    endings: {
      darou: "やろう",
      deshou: "やろう",
      dayone: "やきね",
      desuyone: "やきね",
      dayo: "ぜよ",
      nandayo: "がやき",
      desuyo: "ぜよ",
      dakara: "やき",
      dane: "やねぇ",
      kaQ: "が？",
      noQ: "が？",
      teiru: "よる",
      shiyou: "しようや",
    },
    strongEndings: {
      dayo: "やきね",
      dakara: "きに",
    },
    sourceToStd: [
      ["こじゃんと", "たっぷりと"],
      ["たっすい", "物足りない"],
      ["まっこと", "本当に"],
      ["ぜよ", "だよ"],
      ["やき", "だから"],
    ],
  },
  fukuoka: {
    id: "fukuoka",
    label: "福岡（博多弁・筑前・豊前）",
    regionId: "kyushu",
    prefecture: "福岡県",
    vocab: {
      "とても": "ばり",
      "すごく": "ばり",
      "非常に": "ばり",
      "めちゃくちゃ": "ばり",
      "本当に": "ほんと",
      "掃く": "はわく",
      "背負う": "からう",
      "背負って": "からって",
      "何をしているの": "なんしよっと",
      "何してるの": "なんしよっと",
      "大丈夫": "よかよ",
      "良い": "よか",
      "いいよ": "よかばい",
      "美味しい": "うまか",
      "おいしい": "うまか",
      "うまい": "うまか",
      "寒い": "さむか",
      "暑い": "あつか",
      "ありがとう": "ありがとね",
      "またね": "じゃあまたね",
      "どうして": "なんで",
      "片付ける": "なおす",
    },
    strongVocab: {
      "すごい": "ばりすごか",
      "かわいい": "ばりかわい",
    },
    endings: {
      darou: "やろ",
      deshou: "やろ",
      dayone: "やろ？",
      desuyone: "やろ？",
      dayo: "ばい",
      nandayo: "とよ",
      desuyo: "ばい",
      dakara: "けん",
      dane: "やね",
      kaQ: "と？",
      noQ: "と？",
      teiru: "とる",
      shiyou: "しようばい",
    },
    strongEndings: {
      dayo: "たい",
      dakara: "やけん",
    },
    sourceToStd: [
      ["なんしよっと", "何をしているの"],
      ["ばり", "とても"],
      ["はわく", "掃く"],
      ["からう", "背負う"],
      ["うまかばい", "美味しいよ"],
      ["うまか", "美味しい"],
      ["よかばい", "いいよ"],
      ["ばい", "だよ"],
    ],
  },
  saga_nagasaki: {
    id: "saga_nagasaki",
    label: "佐賀・長崎（肥前・長崎弁）",
    regionId: "kyushu",
    prefecture: "長崎県",
    vocab: {
      "とても": "がばい",
      "すごく": "がばい",
      "良い": "よか",
      "大丈夫": "よかばい",
      "いいよ": "よかばい",
      "大変": "なんぎ",
      "苦労": "なんぎ",
      "歩き回る": "さるく",
      "散策する": "さるく",
      "散歩": "さるく",
      "おっちょこちょい": "ふうけもん",
      "美味しい": "うまか",
      "おいしい": "うまか",
      "背負う": "からう",
      "ありがとう": "ありがとね",
      "またね": "また今度ばい",
    },
    strongVocab: {},
    endings: {
      darou: "やろ",
      deshou: "やろ",
      dayone: "やろ？",
      desuyone: "ばいね",
      dayo: "ばい",
      nandayo: "とばい",
      desuyo: "ばい",
      dakara: "けん",
      dane: "ばいね",
      kaQ: "と？",
      noQ: "と？",
      teiru: "とる",
      shiyou: "さるこばい",
    },
    strongEndings: {},
    sourceToStd: [
      ["がばい", "とても"],
      ["よかばい", "大丈夫"],
      ["なんぎ", "大変"],
      ["さるく", "散策する"],
      ["ふうけもん", "うっかり者"],
    ],
  },
  kumamoto: {
    id: "kumamoto",
    label: "熊本（熊本弁）",
    regionId: "kyushu",
    prefecture: "熊本県",
    vocab: {
      "かっこいい": "むしゃんよか",
      "立派だ": "むしゃんよか",
      "とても": "たいぎゃ",
      "かなり": "たいぎゃ",
      "すごく": "まうごつ",
      "ドアを閉める": "あとぜきする",
      "閉めて": "あとぜきして",
      "美味しい": "うまか",
      "おいしい": "うまか",
      "良い": "よか",
      "広い": "ひろか",
      "背負う": "からう",
      "ありがとう": "ありがとばい",
      "またね": "ほんならまたな",
    },
    strongVocab: {},
    endings: {
      darou: "やろ",
      deshou: "やろ",
      dayone: "ばいた",
      desuyone: "ばいね",
      dayo: "ばい",
      nandayo: "とたい",
      desuyo: "ばい",
      dakara: "けん",
      dane: "ばいな",
      kaQ: "と？",
      noQ: "と？",
      teiru: "とる",
      shiyou: "しようばい",
    },
    strongEndings: {},
    sourceToStd: [
      ["むしゃんよか", "かっこいい"],
      ["あとぜき", "ドアを閉めること"],
      ["たいぎゃ", "とても"],
    ],
  },
  oita_miyazaki: {
    id: "oita_miyazaki",
    label: "大分・宮崎（豊日・日向弁）",
    regionId: "kyushu",
    prefecture: "大分県",
    vocab: {
      "とても": "しんけん",
      "すごく": "てげ",
      "本気で": "しんけん",
      "面倒くさい": "よだきい",
      "だるい": "よだきい",
      "疲れた": "ひんだれた",
      "くたくた": "ひんだれた",
      "片付ける": "なおす",
      "片付けて": "なおいちょって",
      "何とかしないと": "どげんかせんといかん",
      "ありがとう": "ありがとね",
      "またね": "ほんならまたちゃ",
    },
    strongVocab: {},
    endings: {
      darou: "やろ",
      deshou: "やろ",
      dayone: "っちゃが",
      desuyone: "っちゃね",
      dayo: "っちゃが",
      nandayo: "んっちゃ",
      desuyo: "っちゃが",
      dakara: "きぃ",
      dane: "やね",
      kaQ: "の？",
      noQ: "ん？",
      teiru: "ちょる",
      shiyou: "しようや",
    },
    strongEndings: {},
    sourceToStd: [
      ["しんけん", "とても"],
      ["てげ", "とても"],
      ["よだきい", "面倒くさい"],
      ["ひんだれた", "疲れた"],
      ["どげんかせんといかん", "何とかしないといけない"],
    ],
  },
  kagoshima: {
    id: "kagoshima",
    label: "鹿児島（薩摩・大隅弁）",
    regionId: "kyushu",
    prefecture: "鹿児島県",
    vocab: {
      "とても": "わっぜ",
      "すごく": "わっぜ",
      "ものすごく": "わっぜ",
      "非常に": "ずんばい",
      "頑張って": "きばれ",
      "頑張れ": "きばれ",
      "頑張ろう": "きばっど",
      "お疲れさま": "おやっとさぁ",
      "お疲れさまでした": "おやっとさぁでした",
      "ありがとう": "あいがとさげもす",
      "またね": "またな",
      "美味しい": "うんまか",
      "おいしい": "うんまか",
    },
    strongVocab: {},
    endings: {
      darou: "じゃろ",
      deshou: "じゃろ",
      dayone: "じゃっどな",
      desuyone: "ごわんどな",
      dayo: "じゃっど",
      nandayo: "んじゃっど",
      desuyo: "ごわんど",
      dakara: "じゃっで",
      dane: "じゃっなぁ",
      kaQ: "け？",
      noQ: "け？",
      teiru: "とっ",
      shiyou: "きばっど",
    },
    strongEndings: {},
    sourceToStd: [
      ["わっぜ", "とても"],
      ["きばれ", "頑張れ"],
      ["おやっとさぁ", "お疲れさま"],
      ["じゃっど", "だよ"],
    ],
  },
  okinawa: {
    id: "okinawa",
    label: "沖縄（うちなーぐち・島ことば）",
    regionId: "ryukyu",
    prefecture: "沖縄県",
    vocab: {
      "ありがとうございます": "にふぇーでーびる",
      "ありがとう": "にふぇーでーびる",
      "いらっしゃいませ": "めんそーれ",
      "ようこそ": "めんそーれ",
      "美しい": "ちゅらさん",
      "きれい": "ちゅら",
      "かわいい": "ちゅら",
      "大丈夫だよ": "なんくるないさ",
      "大丈夫ですよ": "なんくるないさ",
      "大丈夫": "なんくるないさ",
      "何とかなる": "なんくるないさ",
      "とても": "でーじ",
      "すごく": "でーじ",
      "非常に": "いっぺー",
      "こんにちは": "はいさい",
      "美味しい": "まーさん",
      "おいしい": "まーさん",
      "またね": "またやーさい",
      "元気ですか": "がんじゅーね？",
    },
    strongVocab: {
      "本当": "ふんとー",
      "たくさん": "いっぺー",
    },
    endings: {
      darou: "はずやさ",
      deshou: "やさ",
      dayone: "やさね",
      desuyone: "やいびーんね",
      dayo: "やさ",
      nandayo: "やさ",
      desuyo: "やいびーん",
      dakara: "やしが",
      dane: "やさね",
      kaQ: "やみ？",
      noQ: "ぬ？",
      teiru: "とーん",
      shiyou: "さびら",
    },
    strongEndings: {
      dayo: "さー",
    },
    sourceToStd: [
      ["にふぇーでーびる", "ありがとうございます"],
      ["めんそーれ", "いらっしゃいませ"],
      ["なんくるないさ", "大丈夫"],
      ["ちゅらさん", "美しい"],
      ["ちゅら", "美しい"],
      ["でーじ", "とても"],
      ["まーさん", "美味しい"],
      ["はいさい", "こんにちは"],
    ],
  },
};

const PREF_TO_PROFILE_ID = {
  北海道: "hokkaido",
  青森県: "aomori",
  岩手県: "iwate",
  宮城県: "miyagi",
  秋田県: "akita",
  山形県: "yamagata",
  福島県: "fukushima",
  茨城県: "kitakanto",
  栃木県: "kitakanto",
  群馬県: "kitakanto",
  埼玉県: "kanto_metro",
  千葉県: "kanto_metro",
  東京都: "kanto_metro",
  神奈川県: "kanto_metro",
  新潟県: "niigata",
  富山県: "hokuriku",
  石川県: "hokuriku",
  福井県: "hokuriku",
  山梨県: "shinshu_koshu",
  長野県: "shinshu_koshu",
  岐阜県: "aichi_gifu",
  静岡県: "shizuoka",
  愛知県: "aichi_gifu",
  三重県: "kansai_other",
  滋賀県: "kansai_other",
  京都府: "kyoto",
  大阪府: "osaka",
  兵庫県: "hyogo",
  奈良県: "kansai_other",
  和歌山県: "kansai_other",
  鳥取県: "sanin",
  島根県: "sanin",
  岡山県: "okayama",
  広島県: "hiroshima_yamaguchi",
  山口県: "hiroshima_yamaguchi",
  徳島県: "shikoku_north",
  香川県: "shikoku_north",
  愛媛県: "shikoku_north",
  高知県: "kochi",
  福岡県: "fukuoka",
  佐賀県: "saga_nagasaki",
  長崎県: "saga_nagasaki",
  熊本県: "kumamoto",
  大分県: "oita_miyazaki",
  宮崎県: "oita_miyazaki",
  鹿児島県: "kagoshima",
  沖縄県: "okinawa",
};

// 全方言プロフィールを横断して使える入力方言→標準語の安全ルール（長い順）
const COMMON_DIALECT_TO_STANDARD = [
  ["にふぇーでーびる", "ありがとうございます"],
  ["なんくるないさ", "大丈夫"],
  ["おやっとさぁ", "お疲れさま"],
  ["おしょうしな", "ありがとう"],
  ["ほいじゃけぇ", "それだから"],
  ["おいでやす", "いらっしゃいませ"],
  ["めんそーれ", "いらっしゃいませ"],
  ["べっちょない", "大丈夫"],
  ["なんしよっと", "何をしているの"],
  ["むしゃんよか", "かっこいい"],
  ["きのどくな", "ありがとう"],
  ["もっけだの", "ありがとう"],
  ["こじゃんと", "たっぷりと"],
  ["いぎなり", "とても"],
  ["ぼっけぇ", "とても"],
  ["じゃけぇ", "だから"],
  ["じゃけん", "だから"],
  ["おおきに", "ありがとう"],
  ["せやねん", "そうだよ"],
  ["めっちゃ", "とても"],
  ["ほんまに", "本当に"],
  ["へばな", "またね"],
  ["せばな", "またね"],
  ["せばね", "またね"],
  ["たんげ", "とても"],
  ["なまら", "とても"],
  ["めんこい", "かわいい"],
  ["めんごい", "かわいい"],
  ["しょんない", "仕方がない"],
  ["たいぎい", "だるい"],
  ["よだきい", "面倒くさい"],
  ["しんけん", "とても"],
  ["がばい", "とても"],
  ["わっぜ", "とても"],
  ["ちゅら", "美しい"],
  ["あんやと", "ありがとう"],
  ["だんだん", "ありがとう"],
  ["あかん", "ダメ"],
  ["ほな", "それでは"],
  ["ぶち", "とても"],
  ["ばり", "とても"],
  ["てげ", "とても"],
  ["でら", "とても"],
  ["だいじ", "大丈夫"],
  ["けっぱる", "頑張る"],
  ["けっぱれ", "頑張れ"],
  ["はわく", "掃く"],
  ["からう", "背負う"],
  ["なおす", "片付ける"],
  ["やねん", "なんだよ"],
  ["だっぺ", "だろう"],
  ["だべ", "だろう"],
  ["ずら", "だろう"],
  ["ばい", "だよ"],
];

const ENDING_SLOT_PATTERNS = [
  { slot: "nandayo", regex: /(?:なんです|なんだよ|なのだ|のです|のだ)(?=[\s、。！？!?]|$)/g },
  { slot: "desuyone", regex: /(?:ですよね|ますよね)(?=[\s、。！？!?]|$)/g },
  { slot: "dayone", regex: /(?:だよね)(?=[\s、。！？!?]|$)/g },
  { slot: "deshou", regex: /(?:でしょう)(?=[\s、。！？!?]|$)/g },
  { slot: "darou", regex: /(?:だろう)(?=[\s、。！？!?]|$)/g },
  { slot: "dakara", regex: /(?:だから|なので)(?=[\s、。！？!?]|$)/g },
  { slot: "desuyo", regex: /(?:ですよ)(?=[\s、。！？!?]|$)/g },
  { slot: "dayo", regex: /(?:だよ)(?=[\s、。！？!?]|$)/g },
  { slot: "dane", regex: /(?:だね|ですね)(?=[\s、。！？!?]|$)/g },
  { slot: "noQ", regex: /(?:なの？|なの\?|の？|の\?)(?=[\s、。！？!?]|$)/g },
  { slot: "kaQ", regex: /(?:ですか？|ですか\?|ますか？|ますか\?)(?=[\s、。！？!?]|$)/g },
  { slot: "shiyou", regex: /(?:しましょう|しよう)(?=[\s、。！？!?]|$)/g },
];

const STANDARD_TARGET_ENDINGS = {
  darou: "だろう",
  deshou: "でしょう",
  dayone: "だよね",
  desuyone: "ですよね",
  dayo: "だよ",
  nandayo: "なんだよ",
  desuyo: "ですよ",
  dakara: "だから",
  dane: "だね",
  kaQ: "ですか？",
  noQ: "の？",
  teiru: "ている",
  shiyou: "しよう",
};

function escapeRegExpForTranslator(text) {
  return String(text || "").replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function getTranslateProfile(locationKey) {
  if (!locationKey || locationKey === "standard") {
    return TRANSLATE_PROFILES.standard;
  }
  const profileId = PREF_TO_PROFILE_ID[locationKey] || locationKey;
  return TRANSLATE_PROFILES[profileId] || TRANSLATE_PROFILES.standard;
}

function resolveLocationLabel(locationKey) {
  if (locationKey === "auto") {
    return "自動判定";
  }
  if (!locationKey || locationKey === "standard") {
    return "標準語（共通語）";
  }
  const prof = getTranslateProfile(locationKey);
  if (typeof PREFECTURES !== "undefined") {
    const matchedPref = PREFECTURES.find((p) => p.name === locationKey);
    if (matchedPref) {
      return `${matchedPref.name}（${prof.label}）`;
    }
  }
  return prof.label;
}

function replaceWithTokens(text, rules, tokenList, stage, changes) {
  let current = text;
  for (const { pattern, replacement, label } of rules) {
    if (!pattern || replacement === undefined) continue;
    current = current.replace(pattern, (matched) => {
      if (matched === replacement) return matched;
      const idx = tokenList.length;
      tokenList.push(replacement);
      changes.push({ from: matched, to: replacement, stage, label });
      return `\uE000${idx}\uE001`;
    });
  }
  return current;
}

function unpackTokens(text, tokenList) {
  return text.replace(/\uE000(\d+)\uE001/g, (_, idxStr) => {
    const idx = Number(idxStr);
    return tokenList[idx] !== undefined ? tokenList[idx] : "";
  });
}

/**
 * 入力元の地域表現を共通語（標準語）の中間表現へ整えます。
 */
function normalizeSourceToStandard(rawText, sourceKey, changes) {
  if (!sourceKey || sourceKey === "standard") {
    return rawText;
  }

  const profile = getTranslateProfile(sourceKey);
  const tokens = [];
  const rules = [];

  // 1. 入力元プロフィール固有の変換ルール
  if (Array.isArray(profile.sourceToStd)) {
    for (const [dialectWord, stdWord] of profile.sourceToStd) {
      rules.push({
        pattern: new RegExp(escapeRegExpForTranslator(dialectWord), "g"),
        replacement: stdWord,
        label: "地域の言葉→共通語",
      });
    }
  }

  // 2. 収録データ（DEFAULT_DIALECT_WORDS）で該当県/区画の語（3文字以上）を補完
  if (typeof DEFAULT_DIALECT_WORDS !== "undefined") {
    const prefWords = DEFAULT_DIALECT_WORDS.filter(
      (w) =>
        w.prefecture === sourceKey ||
        w.regionId === profile.regionId
    ).sort((a, b) => b.word.length - a.word.length);

    for (const w of prefWords) {
      const cleanWord = w.word.replace(/^〜/, "");
      if (cleanWord.length < 3) continue;
      const stdMeaning = String(w.meaning || "")
        .split("・")[0]
        .replace(/（.*?）/g, "")
        .trim();
      if (!stdMeaning || stdMeaning.length > 10) continue;
      rules.push({
        pattern: new RegExp(escapeRegExpForTranslator(cleanWord), "g"),
        replacement: stdMeaning,
        label: "図鑑語彙→共通語",
      });
    }
  }

  // 3. 全国共通の方言→標準語ルール
  for (const [dialectWord, stdWord] of COMMON_DIALECT_TO_STANDARD) {
    rules.push({
      pattern: new RegExp(escapeRegExpForTranslator(dialectWord), "g"),
      replacement: stdWord,
      label: "方言→共通語",
    });
  }

  // 4. 方言の進行形・語尾を共通語へ（複合表現から順に安全に変換）
  rules.push(
    { pattern: /(?<=っ)(?:ちょる|とる|とう|とーん)(?=[\s、。！？!?]|けん|けぇ|やき|さかい|ばい|$)/g, replacement: "ている", label: "進行形→共通語" },
    { pattern: /(?<=ん)(?:じょる|どる|どう|どーん)(?=[\s、。！？!?]|けん|けぇ|やき|さかい|ばい|$)/g, replacement: "でいる", label: "進行形→共通語" },
    { pattern: /(?<=し)(?:ちょる|とる|とう|とーん|よる)(?=[\s、。！？!?]|けん|けぇ|やき|さかい|ばい|$)/g, replacement: "ている", label: "進行形→共通語" },
    { pattern: /降りよる(?=[\s、。！？!?]|けん|けぇ|やき|さかい|ばい|$)/g, replacement: "降っている", label: "進行形→共通語" },
    { pattern: /食べ(?:よる|とる|ちょる|とう)(?=[\s、。！？!?]|けん|けぇ|やき|さかい|ばい|$)/g, replacement: "食べている", label: "進行形→共通語" },
    { pattern: /(?:じゃけぇ|じゃけん|やさかい|やから|だはんで|だすけ|だすぺ|だもんで|だっから|ださげ|じゃっで)(?=[\s、。！？!?]|$)/g, replacement: "だから", label: "理由の語尾→共通語" },
    { pattern: /(?:さかい|やき|けん|けぇ)(?=[\s、。！？!?]|$)/g, replacement: "から", label: "理由の語尾→共通語" },
    { pattern: /(?:やねん|なんだっしょ|んだっちゃ|んだじゃ|んだ)(?=[\s、。！？!?]|$)/g, replacement: "なんだよ", label: "断定の語尾→共通語" },
    { pattern: /(?:っしょ|だっぺ|だべ|ずら|だら|やろ|じゃろ)(?=[\s、。！？!?]|$)/g, replacement: "だろう", label: "推量の語尾→共通語" },
    { pattern: /(?:ばい|やで|やさ|ぜよ|だっちゃ|だがや|じゃっど)(?=[\s、。！？!?]|$)/g, replacement: "だよ", label: "文末の語尾→共通語" }
  );

  const tokenized = replaceWithTokens(rawText, rules, tokens, "source", changes);
  return unpackTokens(tokenized, tokens);
}

/**
 * 共通語テキストを指定地域（または地区プロフィール）の言葉・語尾へ変換します。
 */
function convertStandardToTarget(standardText, targetOrProfile, intensity, changes) {
  if (!targetOrProfile || targetOrProfile === "standard") {
    return standardText;
  }

  const profile =
    typeof targetOrProfile === "object"
      ? targetOrProfile
      : getTranslateProfile(targetOrProfile);
  const tokens = [];
  const rules = [];

  // Layer 1 & 2: 語彙（強めオプション時は strongVocab を優先合成）
  const baseVerbsByProfile = {
    osaka: {
      "行かない": "行かへん",
      "食べない": "食べへん",
      "分からない": "わからへん",
      "わからない": "わからへん",
      "できない": "できへん",
      "来ない": "けえへん",
      "見ない": "みいへん",
      "知らない": "知らへん",
      "言わない": "言わへん",
      "飲まない": "飲まへん",
      "降らない": "降らへん",
      "てしまう": "てまう",
      "ちゃう": "てまう",
      "けれど": "けど",
    },
    kyoto: {
      "行かない": "行かへん",
      "食べない": "食べへん",
      "分からない": "わからへん",
      "わからない": "わからへん",
      "できない": "できへん",
      "知らない": "知らへん",
    },
    hyogo: {
      "行かない": "行かへん",
      "食べない": "食べへん",
      "分からない": "わからへん",
      "わからない": "わからへん",
      "できない": "できへん",
    },
    hiroshima_yamaguchi: {
      "行かない": "行かん",
      "食べない": "食べん",
      "分からない": "わからん",
      "わからない": "わからん",
      "できない": "できん",
      "知らない": "知らん",
      "来ない": "こん",
      "飲まない": "飲まん",
    },
    okayama: {
      "行かない": "行かん",
      "食べない": "食べん",
      "分からない": "わからん",
      "わからない": "わからん",
      "できない": "できん",
      "知らない": "知らん",
    },
    fukuoka: {
      "行かない": "行かん",
      "食べない": "食べん",
      "分からない": "わからん",
      "わからない": "わからん",
      "できない": "できん",
      "知らない": "知らん",
      "来ない": "こん",
    },
    saga_nagasaki: {
      "行かない": "行かん",
      "分からない": "わからん",
      "わからない": "わからん",
      "知らない": "知らん",
    },
    kumamoto: {
      "行かない": "行かん",
      "分からない": "わからん",
      "わからない": "わからん",
      "知らない": "知らん",
    },
    aomori: {
      "てしまう": "てしまうじゃ",
      "けれど": "ばって",
    },
  };

  const vocabMap =
    intensity === "strong"
      ? { ...(baseVerbsByProfile[profile.id] || {}), ...profile.vocab, ...(profile.strongVocab || {}) }
      : { ...(baseVerbsByProfile[profile.id] || {}), ...profile.vocab };

  const vocabEntries = Object.entries(vocabMap).sort(
    (a, b) => b[0].length - a[0].length
  );
  for (const [stdWord, targetWord] of vocabEntries) {
    rules.push({
      pattern: new RegExp(escapeRegExpForTranslator(stdWord), "g"),
      replacement: targetWord,
      label: "語彙の言い換え",
    });
  }

  // Layer 3: 進行形・文末語尾
  const endingMap =
    intensity === "strong"
      ? { ...profile.endings, ...(profile.strongEndings || {}) }
      : { ...profile.endings };

  for (const { slot, regex } of ENDING_SLOT_PATTERNS) {
    const replacement = endingMap[slot] || STANDARD_TARGET_ENDINGS[slot];
    if (!replacement) continue;
    rules.push({
      pattern: regex,
      replacement,
      label: "文末・語尾の変換",
    });
  }

  // 「〜ている / 〜てる」および動詞・形容詞直後の「から」の変換
  const teTarget = endingMap.teiru || "ている";
  if (teTarget !== "ている") {
    rules.push({
      pattern: /(?:てい?る)(?=[\s、。！？!?]|から|ので|$)/g,
      replacement: teTarget,
      label: "進行形の変換",
    });
    const voicedMap = { とる: "どる", とう: "どう", ちょる: "じょる", とーん: "どーん" };
    if (voicedMap[teTarget]) {
      rules.push({
        pattern: /(?:でい?る)(?=[\s、。！？!?]|から|ので|$)/g,
        replacement: voicedMap[teTarget],
        label: "進行形の変換",
      });
    }
  }

  const bareReasonMap = {
    aomori: "はんで",
    iwate: "すけ",
    akita: "すけ",
    yamagata: "さげ",
    shinshu_koshu: "もんで",
    shizuoka: "もんで",
    aichi_gifu: "もんで",
    kyoto: "さかい",
    osaka: "さかい",
    hyogo: "さかい",
    kansai_other: "さかい",
    okayama: "けん",
    hiroshima_yamaguchi: "けぇ",
    shikoku_north: "けん",
    kochi: "やき",
    fukuoka: "けん",
    saga_nagasaki: "けん",
    kumamoto: "けん",
    oita_miyazaki: "きぃ",
    kagoshima: "で",
    okinawa: "やしが",
  };
  const bareReason = profile.bareReason || bareReasonMap[profile.id];
  if (bareReason) {
    rules.push({
      pattern: /(?<=寒い|暑い|熱い|眠い|だるい|つらい|疲れた|降った|行った|来た|食べた|見た|した|ない|なかった|たい|できる|わかる|帰る|行く|来る|食べる|見る|する|ある|いる|なる|\uE001)から(?=[\s、。！？!?]|$)/g,
      replacement: bareReason,
      label: "理由の語尾の変換",
    });
  }

  // 動詞・形容詞の文末「〜よ」（行くよ・着くよ）を「〜ばい / 〜で / 〜けぇ」等に
  if (endingMap.dayo && endingMap.dayo !== "だよ") {
    const bareYoTarget = endingMap.dayo.replace(/^(?:じゃ|だ|や)/, "");
    if (bareYoTarget) {
      rules.push({
        pattern: /(?<=行く|着く|来る|帰る|食べる|見る|する|ある|いる|なる|いい|すごい|うまい|寒い|暑い|熱い|楽しい|嬉しい)よ(?=[\s、。！？!?]|$)/g,
        replacement: bareYoTarget,
        label: "文末の語尾の変換",
      });
    }
  }

  const tokenized = replaceWithTokens(standardText, rules, tokens, "target", changes);
  let unpacked = unpackTokens(tokenized, tokens);

  // 「とてもすごい」等が連続同一語（例：ごっついごっつい）になった場合の整理
  unpacked = unpacked.replace(/(ごっつい|めっちゃ|ばり|なまら|たんげ|てげ|わっぜ)\1+/g, "$1");

  // ナ形容詞系（例：ちんちん・でら・ばか）に「から」が直結した不自然な接続を補正
  if (profile.id === "aichi_gifu") {
    unpacked = unpacked.replace(/ちんちんから(?=[\s、。！？!?]|$)/g, "ちんちんだもんで");
  }

  return unpacked;
}

/* ============================================================
   県内「〇〇地区」別 方言プロフィール差分 & 比較エンジン
   ============================================================ */

const SUBAREA_PROFILE_OVERRIDES = {
  // 01 北海道
  doou: { vocab: { "とても": "なまら", "そうしたら": "したっけ", "またね": "したっけ、またね" }, endings: { darou: "っしょ", deshou: "っしょ", dayo: "だよ" }, point: "札幌中心。「〜っしょ」「なまら」「したっけ」が定番" },
  donan: { vocab: { "とても": "なまら", "そうしたら": "したっけ", "またね": "したっけまたね", "かわいい": "めんこい", "私": "わ" }, endings: { darou: "だべ", deshou: "だべ", dayo: "だべ", dayone: "だべな" }, point: "函館・松前。「〜だべ」や北奥羽に近い浜ことばが残る" },
  dohoku: { vocab: { "とても": "なまら", "寒い": "しばれる", "いじる": "ちょす", "触る": "ちょす" }, endings: { darou: "っしょ", dayo: "だべさ" }, point: "旭川・稚内。「しばれる」「ちょす」など寒地・内陸語が豊か" },
  okhotsk: { vocab: { "とても": "なまら", "心地よい": "あずましい", "棒": "ぼっこ" }, endings: { darou: "っしょ", dayone: "だべさ" }, point: "北見・網走。「あずましい」「ぼっこ」など生活語が息づく" },
  doto: { vocab: { "とても": "なまら", "寒い": "しばれる", "鍵": "じょっぴん", "ばんそうこう": "サビオ" }, endings: { darou: "っしょ", dayo: "だよさ" }, point: "十勝・釧路・根室。「じょっぴん」「サビオ」などが親しまれる" },

  // 02 青森県
  tsugaru: { vocab: { "とても": "たんげ", "すごく": "たんげ", "またね": "へばな", "さようなら": "へばな", "それでは": "せば", "恥ずかしい": "おしょす" }, endings: { dayo: "じゃ", nandayo: "んだじゃ", dayone: "だじゃ", darou: "だべ" }, bareReason: "はんで", point: "弘前・津軽。「たんげ」「へばな」「〜はんで」「〜じゃ」" },
  aomori_tosei: { vocab: { "とても": "たんげ", "びっくりした": "わいは", "とりあえず": "まんず", "またね": "へばな" }, endings: { dayo: "じゃ", darou: "だべ", dane: "だべな" }, bareReason: "はんで", point: "青森市周辺。津軽語彙に加え「わいは」「まんず」をよく使う" },
  nanbu: { vocab: { "とても": "がい", "すごく": "がい", "またね": "せばね", "さようなら": "せばね", "私": "おれ", "恥ずかしい": "おしょす" }, endings: { dayo: "だおん", nandayo: "んだおん", dayone: "だおんな", darou: "だべ" }, bareReason: "すけ", point: "八戸・三戸。「せばね」「〜だおん」「〜すけ」の南部弁" },
  shimokita: { vocab: { "とても": "たんげ", "大変だ": "わいさ", "親友": "けやぐ", "友達": "けやぐ", "またね": "せばな" }, endings: { dayo: "だおん", darou: "だべ" }, bareReason: "すけ", point: "下北半島。南部系を軸に「けやぐ」「わいさ」などの古語が残る" },

  // 03 岩手県
  morioka_kenou: { vocab: { "かわいい": "めんこい", "子ども": "わらす", "そうだ": "んだ" }, endings: { dayo: "だおん", darou: "だべ" }, bareReason: "すけ", point: "盛岡周辺。「めんこい」「わらす」など落ち着いた南部弁" },
  iwate_kenpoku: { vocab: { "元気ですか": "まめでらが", "そうだ": "んだ", "恥ずかしい": "おしょす" }, endings: { dayo: "だおん", darou: "だべ" }, bareReason: "すけ", point: "二戸・久慈。「まめでらが」「〜すけ」「〜だおん」が色濃い" },
  engan_sanriku: { vocab: { "びっくりした": "じぇじぇじぇ", "すごい": "じぇじぇじぇ", "おなかいっぱい": "はらくっち" }, endings: { dayo: "だべ", darou: "だべ" }, bareReason: "すけ", point: "宮古・久慈・釜石。「じぇじぇじぇ」「はらくっち」の浜ことば" },
  kennan_date: { vocab: { "かわいい": "めんこい", "恥ずかしい": "おしょす", "そうだ": "んだっちゃ" }, endings: { dayo: "っちゃ", nandayo: "んだっちゃ", dayone: "だっちゃな" }, bareReason: "から", point: "一関・奥州（旧伊達領）。宮城に近い「〜っちゃ」が特徴" },

  // 04 宮城県
  sendai_kenou: { vocab: { "調子に乗るな": "おだずな", "ふざけるな": "おだずな", "そうだ": "んだっちゃ" }, endings: { dayo: "っちゃ", nandayo: "んだっちゃ" }, point: "仙台周辺。「〜っちゃ」「いずい」「おだずな」が中心" },
  kenpoku: { vocab: { "こんばんは": "おばんです", "うっかり者": "ほでなす", "そうだ": "んだ" }, endings: { dayo: "っちゃ", darou: "だべ" }, point: "登米・栗原。岩手南部に接し「〜だべ」「おばんです」が多い" },
  miyagi_sanriku: { vocab: { "たくさん": "がっぱり", "とても": "がっぱり", "ぎっしり": "むっつり" }, endings: { dayo: "っちゃ", dayone: "だべね" }, point: "石巻・気仙沼。「がっぱり」など漁港の勢いある言い回し" },
  miyagi_kennan: { vocab: { "とても": "いきなり", "すごく": "いきなり", "腹が立つ": "ごせっぱら焼ける" }, endings: { dayo: "っちゃ", darou: "だべ" }, point: "白石・角田。「いきなり」「〜だべ」など南東北らしい柔らかな語調" },

  // 05 秋田県
  akita_chuo: { vocab: { "まず": "まんず", "とりあえず": "まんず", "そうだ": "んだ" }, endings: { dayo: "だ", darou: "だべ" }, bareReason: "すけ", point: "秋田市周辺。「まんず」「んだ」「〜すけ」が標準的" },
  akita_kenpoku: { vocab: { "またね": "へばな", "触る": "ちょす", "いじる": "ちょす" }, endings: { dayo: "じゃ", darou: "だべ" }, bareReason: "はんで", point: "能代・大館。津軽に近く「へばな」「ちょす」もよく使う" },
  kazuno: { vocab: { "元気ですか": "まめでらが", "恥ずかしい": "おしょす", "そうだ": "んだ" }, endings: { dayo: "だおん", darou: "だべ" }, bareReason: "すけ", point: "鹿角地域（旧南部領）。「まめでら」「おしょす」の南部系語彙" },
  akita_kennan: { vocab: { "引っかく": "かっちゃぐ", "ください": "けろ", "ちょうだい": "けろ" }, endings: { dayo: "だべ", dayone: "だべな" }, bareReason: "さげ", point: "横手・雄勝。山間・豪雪地の語彙や「〜けろ」「〜さげ」が残る" },

  // 06 山形県
  murayama: { vocab: { "疲れた": "こわい", "ください": "けろ", "ちょうだい": "けろ" }, endings: { dayo: "だべ", darou: "だず" }, bareReason: "さげ", point: "山形・天童。「こわい」「〜だず」「〜けろ」の内陸語" },
  mogami: { vocab: { "かわいい": "めごい", "上がってください": "あがらっしゃい" }, endings: { dayo: "だ", darou: "だべ" }, bareReason: "さげ", point: "新庄・最上。「めごい」「あがらっしゃい」など古風な語り口" },
  shonai: { vocab: { "ありがとう": "もっけだの", "怠け者": "のめしこき" }, endings: { dayo: "だの", dayone: "だのう", darou: "だべ" }, bareReason: "さげ", point: "鶴岡・酒田。「もっけだの」「〜だの」の北前船文化圏" },
  okitama: { vocab: { "ありがとう": "おしょうしな", "ふざけるな": "おだつな" }, endings: { dayo: "だごて", darou: "だべ" }, bareReason: "から", point: "米沢・置賜。「おしょうしな」など城下町の丁寧な表現" },

  // 07 福島県
  nakadori: { vocab: { "どうしようか": "なじょすっぺ", "ごちそう": "ごっつぉ" }, endings: { dayo: "だべ", darou: "だべ" }, point: "福島・郡山。「なじょすっぺ」「〜だべ」など県中北部の中心" },
  kennan_shirakawa: { vocab: { "大丈夫": "さすけねぇ", "いいだろう": "いがっぺ" }, endings: { dayo: "だっぺ", darou: "だっぺ" }, point: "白河・県南。北関東に近い「〜だっぺ」「いがっぺ」が使われる" },
  aizu: { vocab: { "大丈夫": "さすけね", "問題ない": "さすけね", "いやだ": "やんだ", "嫌いだ": "やんだ" }, endings: { dayo: "なし", desuyo: "しゃんせ", dayone: "だなし" }, point: "会津若松。「さすけね」「〜なし」「〜しゃんせ」の会津藩圏" },
  hamadori: { vocab: { "とても": "がっぱ", "すごく": "がっぱ", "そう": "んだ" }, endings: { dayo: "だべ", darou: "だっぺ" }, point: "いわき・相馬。太平洋側の「がっぱ」「〜だっぺ」が響く" },

  // 08〜14 関東
  ibaraki_kenpoku: { vocab: { "怖い": "おっかねぇ", "お兄さん": "あんちゃん" }, endings: { dayo: "だっぺ", darou: "だっぺ" }, point: "日立・大子。「おっかねぇ」や東北に近い無アクセント" },
  ibaraki_kenou: { vocab: { "でたらめ": "ごじゃっぺ", "腹が立つ": "いじやける", "イライラする": "いじやける" }, endings: { dayo: "だっぺ", darou: "だっぺ" }, point: "水戸・笠間。「ごじゃっぺ」「いじやける」「〜だっぺ」の本場" },
  rokko: { vocab: { "青あざ": "あおなじみ", "押す": "おっぺす" }, endings: { dayo: "だっぺ", darou: "だべ" }, point: "鹿嶋・潮来。千葉北東部とも通じる水郷の表現" },
  ibaraki_kensei_nan: { vocab: { "少し": "ちっとべ", "ちょっと": "ちっとべ", "お兄さん": "あんちゃん" }, endings: { dayo: "だっぺ", dayone: "だんべ" }, point: "つくば・古河。栃木・埼玉寄りの「〜だんべ」「ちっとべ」も混じる" },
  utsunomiya_chuo: { vocab: { "大丈夫": "だいじ", "慌ただしい": "ちたばた" }, endings: { dayo: "だっぺ", darou: "だべ" }, point: "宇都宮周辺。「だいじ」「ちたばた」と尻上がりの抑揚" },
  tochigi_kenpoku: { vocab: { "大丈夫": "だいじ", "とぼける": "そらっとぼけ" }, endings: { dayo: "だんべ", darou: "だべ" }, point: "那須・日光。福島南部に連なる「〜だんべ」「そらっとぼけ」" },
  tochigi_kennan: { vocab: { "折る": "おっかく", "おいでよ": "きない" }, endings: { dayo: "だんべ", darou: "だんべ" }, point: "足利・栃木・小山。両毛・群馬と文化圏を共有する" },
  chumo: { vocab: { "大きく広げる": "おっぴろげる", "とても": "なっから" }, endings: { dayo: "だんべ", darou: "だんべ" }, point: "前橋・伊勢崎。上州弁の中核「からっ風」「おっぴろげる」" },
  seimo: { vocab: { "少し": "ちっとんべぇ", "ちょっと": "ちっとんべぇ" }, endings: { dayo: "だいね", dayone: "だいね" }, point: "高崎・富岡。「ちっとんべぇ」「〜だいね」など西毛の語り口" },
  tomo: { vocab: { "もう少し": "もそっと", "とても": "なっから" }, endings: { dayo: "だんべ", darou: "だべ" }, point: "桐生・太田。足利と通じる「なっから」「もそっと」" },
  agatsuma_tone: { vocab: { "怖い": "おっかない", "気力": "ずく" }, endings: { dayo: "だんべ", darou: "ずら" }, point: "吾妻・利根沼田。信州境らしく「おっかない」「ずく」も残る" },
  saitama_chuo: { vocab: { "何という": "なんちゅう", "飛ぶ": "ぶっ飛ぶ" }, endings: { dayo: "だよ", darou: "だべ" }, point: "さいたま・川越。「ぶっ〜」「なんちゅう」などの強調表現" },
  chichibu: { vocab: { "押す": "おっぺす", "大丈夫": "だいじ" }, endings: { dayo: "だんべぇ", darou: "だんべぇ", dayone: "だんべぇ" }, point: "秩父盆地。「〜だんべぇ」「おっぺす」など伝統的な秩父弁" },
  saitama_kenpoku: { vocab: { "棒": "ぼっこ", "とても": "なっから" }, endings: { dayo: "だんべ", darou: "んべ" }, point: "熊谷・本庄。群馬上州に近い「〜んべ」「ぼっこ」" },
  saitama_kento: { vocab: { "どのように": "あじょ", "青あざ": "あおなじみ" }, endings: { dayo: "だっぺ", darou: "だべ" }, point: "春日部・行田。茨城・千葉西部に通じる「あじょ」「〜だっぺ」" },
  chiba_hokusei: { vocab: { "青あざ": "あおなじみ", "押す": "おっぺす" }, endings: { dayo: "だよ", darou: "だべ" }, point: "東葛飾。東京下町に近く「あおなじみ」「おっぺす」が使われる" },
  chiba_kenou: { vocab: { "捨てる": "うっちゃる", "捨てて": "うっちゃって" }, endings: { dayo: "だっぺ", darou: "だっぺ" }, point: "千葉・市原。「〜だっぺ」「うっちゃる」など上総の言い回し" },
  kujukuri_hokuto: { vocab: { "じゃんけん": "じゃっかん", "ぶつかる": "ぶっつかる" }, endings: { dayo: "だっぺ", darou: "だべ" }, point: "九十九里・北東部。「じゃっかん」など下総・漁村の言葉" },
  boso_nanbu: { vocab: { "どのように": "あじょ", "疲れた": "こわい", "疲れている": "こわい" }, endings: { dayo: "だっぺ", dayone: "だっぺな" }, point: "南房総・安房。「あじょ」「こわい（疲れた）」など古語が残る" },
  shitamachi_edo: { vocab: { "とても": "べらぼうに", "すごく": "べらぼうに", "何と言っている": "てやんでぇ" }, endings: { dayo: "だい", dayone: "だねぇ" }, point: "23区東部・下町。「べらぼう」「てやんでぇ」の江戸言葉" },
  yamanote: { vocab: { "ありがとうございます": "ありがとうございます", "さようなら": "ごきげんよう" }, endings: { desuyo: "ざます", deshou: "ざましょう" }, point: "23区西部・山の手。標準語の母体と旧山の手ことば（「ごきげんよう」等）" },
  tama: { vocab: { "怖い": "おっかない", "捨てる": "うっちゃる" }, endings: { dayo: "だんべ", darou: "だんべ" }, point: "多摩・八王子。「おっかない」「〜だんべ」の関東山麓表現" },
  tokyo_islands: { vocab: { "ようこそ": "おじゃりやれ", "いらっしゃいませ": "おじゃりやれ", "かわいい": "きょうけ" }, endings: { dayo: "じゃろ", darou: "け" }, point: "伊豆・小笠原諸島。「おじゃりやれ」「きょうけ」など上代東国語系" },
  yokohama_kawasaki: { vocab: { "捨てる": "うっちゃる" }, endings: { dayone: "じゃん", dayo: "じゃん", desuyone: "じゃんね" }, point: "横浜・川崎。「〜じゃん」「うっちゃる」の港町・都市圏表現" },
  miura: { vocab: { "少しずつ": "ちょびちょび", "怖い": "おっかない" }, endings: { dayone: "じゃん", dayo: "だべ" }, point: "横須賀・鎌倉。海に開かれた「〜じゃん」と「〜だべ」の混交" },
  sagami_kenou: { vocab: { "捨てる": "うっちゃる" }, endings: { dayo: "だべ", darou: "だべ" }, point: "相模原・藤沢。「〜だべ」「うっちゃる」の伝統的な相模弁" },
  kanagawa_kensei: { vocab: { "お調子者": "おだっくい", "怖い": "おっかない" }, endings: { dayo: "だんべ", darou: "ずら" }, point: "小田原・足柄。伊豆・富士に近く「〜ずら」「おだっくい」も使う" },

  // 15 新潟県
  kaetsu: { vocab: { "いかがですか": "なじらね", "田舎の人": "ざいごもん" }, endings: { dayo: "らて", dayone: "らね", darou: "ろうて" }, point: "新潟市周辺。「なじらね」「〜らて」と北奥羽〜越後の柔らかな語調" },
  chuetsu: { vocab: { "恥ずかしい": "しょーし", "ちょっと": "ちょっくら", "少し": "ちょっくら" }, endings: { dayo: "てば", nandayo: "んだてば", darou: "だべ" }, point: "長岡・中越。「しょーし」「〜てば」など豪雪地の温かな語尾" },
  joetsu: { vocab: { "くすぐったい": "こしょばい", "大変": "なんぎ" }, endings: { dayo: "だすけ", darou: "ずら" }, bareReason: "すけ", point: "上越・糸魚川。東西方言境界に位置し北陸・信州の影響が交わる" },
  sado: { vocab: { "恥ずかしい": "しょーしい", "すごく": "ぎょうさん" }, endings: { dayo: "だっちゃ", nandayo: "んだっちゃ", dayone: "だっちゃね" }, point: "佐渡島。「〜だっちゃ」と北前船で伝わった京阪系の古語が残る" },

  // 16 富山県
  goto_toyama: { vocab: { "ありがとう": "きのどくな", "新鮮": "きときと" }, endings: { dayo: "ちゃ", nandayo: "なんちゃ" }, point: "富山・新川。「きときと」「きのどくな」「〜ちゃ」が代表的" },
  gosei_takaoka: { vocab: { "おごってあげる": "だいてやる", "少し": "ちょっこし", "ちょっと": "ちょっこし" }, endings: { dayo: "ちゃ", shiyou: "まいけ" }, point: "高岡・射水。加賀に近く「だいてやる」「〜まいけ」も響く" },
  tonami_gokayama: { vocab: { "ありがとう": "あんやと", "ばか": "だら" }, endings: { dayo: "ちゃ", dayone: "ちゃね" }, point: "砺波・五箇山。金沢や飛騨とも接する古風な「あんやと」「だら」" },

  // 17 石川県
  kaga_kanazawa: { vocab: { "ありがとう": "あんやと", "お元気ですか": "かたいけの" }, endings: { dayo: "やよ", dayone: "やね", desuyo: "まっし" }, point: "金沢・加賀。「あんやと」「かたいけの」「〜まっし」の雅な城下言葉" },
  minamikaga: { vocab: { "少し": "ちょっこし", "ちょっと": "ちょっこし", "ありがとう": "あんやと" }, endings: { dayo: "やぞね", dayone: "やぞね" }, point: "小松・加賀。福井嶺北とも近く「ちょっこし」「〜やぞね」が親しまれる" },
  kuchinoto: { vocab: { "新鮮": "きときと", "ありがとう": "あんやと" }, endings: { shiyou: "ま", dayo: "やさかい" }, bareReason: "さかい", point: "七尾・羽咋。「〜ま（しよう）」「〜さかい」と能登らしい表現" },
  okunoto: { vocab: { "ありがとう": "あんやと", "ばか": "だらぶち" }, endings: { dayo: "やぞ", shiyou: "ま" }, bareReason: "さかい", point: "輪島・珠洲。半島の古語や「だらぶち」「あんやと」が深く残る" },

  // 18 福井県
  reihoku: { vocab: { "少し": "ちょっこし", "満タン": "つるつるいっぱい" }, endings: { dayo: "やざ", dayone: "やの" }, point: "福井・越前。「ちょっこし」「つるつるいっぱい」「〜やざ」" },
  okuetsu: { vocab: { "正座": "おちょきん", "砂嵐": "じゃみじゃみ" }, endings: { dayo: "やざ", dayone: "やのう" }, point: "大野・勝山。奥越の山間特有の「おちょきん」「じゃみじゃみ」" },
  reinan: { vocab: { "ありがとう": "おおきに", "少し": "ちょっこし" }, endings: { dayo: "やで", dayone: "やね" }, bareReason: "さかい", point: "若狭・敦賀。近畿圏と連続し「おおきに」「〜さかい」が使われる" },

  // 19 山梨県
  kuninaka: { vocab: { "びっくりした": "てっ" }, endings: { darou: "ずら", deshou: "ずら", dayone: "だよね" }, point: "甲府盆地。「ずら」「てっ」などの典型的な甲州弁" },
  kyonan_kyohoku: { vocab: { "少しずつ": "ちょびちょび", "怖い": "おっかない" }, endings: { darou: "ずら", dayo: "だに" }, point: "身延・北杜。信州・駿河と連続し「おっかない」「〜ずら」が響く" },
  gunnai: { vocab: { "ふざける": "わにわにする", "とても": "すごい" }, endings: { dayone: "じゃん", darou: "だべ" }, point: "富士五湖・大月。多摩・相模に近く「〜じゃん」「〜だべ」が多い" },

  // 20 長野県
  hokushin: { vocab: { "苦しい": "せつない", "大変だ": "せつない" }, endings: { darou: "ずら", dayo: "だに" }, point: "長野・飯山。「おやき」「せつない（息苦しい）」の北信濃語" },
  toshin: { vocab: { "とても": "なっから" }, endings: { dayo: "だに", darou: "ずら" }, point: "上田・佐久。上州境にも接し「〜だに」「〜ずら」を併用" },
  chushin: { vocab: { "疲れた": "ごしたい", "気力": "ずく", "働き者": "まめったい" }, endings: { darou: "ずら", dayo: "だじ" }, point: "松本・安曇野。「ずく」「ごしたい」「まめったい」の松本平" },
  nanshin: { vocab: { "それでは": "ほいじゃ", "またね": "ほいじゃ、またな" }, endings: { dayo: "だに", darou: "だら", dayone: "だに" }, point: "伊那・諏訪・飯田。三河・遠州につながる「〜だに」「〜だら」" },

  // 21 岐阜県
  mino: { vocab: { "一緒にやろう": "やろまい", "準備": "まわし", "ばか": "たわけ" }, endings: { shiyou: "まい", dayo: "やて" }, point: "岐阜・西濃。尾張とも重なる「やろまい」「まわし」「たわけ」" },
  chuno: { vocab: { "安心": "あんき", "大丈夫": "あんきだ" }, endings: { dayo: "やさ", dayone: "やさな" }, point: "関・郡上。「〜やさ（〜だよ）」「あんき」など素朴な中濃の語り口" },
  tono: { vocab: { "熱い": "ちんちん", "とても熱い": "ちんちん" }, endings: { dayo: "だに", dayone: "だに" }, point: "多治見・中津川。木曽谷・三河に近く「〜だに」「ちんちん」を使う" },
  hida: { vocab: { "寂しい": "さぼしい", "ありがとう": "おおきに" }, endings: { dayo: "やさ", desuyo: "なも", dayone: "やさな" }, point: "高山・飛騨。京文化の雅やかさを残す「〜やさ」「〜なも」「さぼしい」" },

  // 22 静岡県
  izu: { vocab: { "仕方がない": "しょんない", "すごく": "ばか" }, endings: { darou: "だべ", dayone: "じゃん" }, point: "伊豆半島。相模に近く「〜だべ」「〜じゃん」が自然に出る" },
  shizuoka_tobu: { vocab: { "半端な": "はんば", "仕方がない": "しょんない" }, endings: { darou: "ら", deshou: "ら", dayone: "じゃん" }, point: "沼津・富士。富士麓の「〜ら」「はんば」が特徴的" },
  chubu_suruga: { vocab: { "仕方がない": "しょんない", "とても": "ばか", "すごく": "ばか" }, endings: { dayo: "だに", darou: "ら", dayone: "じゃん" }, point: "静岡・駿河。「しょんない」「ばか（とても）」の本場" },
  enshu: { vocab: { "仕方がない": "しょんない", "とても": "ばか" }, endings: { darou: "だら", dayo: "だに", dayone: "だら" }, point: "浜松・遠州。東三河とつながる「〜だら」「〜だに」の軽やかな語尾" },

  // 23 愛知県
  owari: { vocab: { "とても": "でら", "すごく": "でら", "自転車": "ケッタ", "熱い": "ちんちん" }, endings: { dayo: "だがや", nandayo: "なんだがや", darou: "だがね" }, point: "名古屋・尾張。「でら」「ちんちん」「〜だがや」の名古屋弁" },
  chita: { vocab: { "自転車": "ケッタ", "とても": "でら" }, endings: { dayo: "だがや", shiyou: "まい" }, point: "知多半島。尾張語彙に加え三河系の「〜りん」なども交わる" },
  nishimikawa: { vocab: { "とても": "どえらい", "すごく": "どえらい" }, endings: { darou: "だら", dayone: "じゃん", dayo: "だに" }, point: "岡崎・豊田。「じゃん・だら・りん」の三河弁三種の神器" },
  higashimikawa: { vocab: { "熱い": "ちんちん", "とても": "どえらい" }, endings: { dayone: "のん", dayo: "だに", darou: "だら" }, point: "豊橋・東三河。遠州と響き合う「〜のん」「〜だに」の柔らかな語尾" },

  // 24 三重県
  hokusei_chusei: { vocab: { "もろい": "やにこい", "しあさって": "ささって" }, endings: { dayo: "やに", dayone: "やんか" }, point: "四日市・津。「やにこい」「ささって」など東海と近畿の交差地帯" },
  iga: { vocab: { "それで": "ほんで", "たくさん": "ぎょうさん" }, endings: { dayo: "やで", dayone: "やんか" }, bareReason: "さかい", point: "伊賀盆地。奈良・大阪と結びつく純粋な関西系の語り口" },
  ise_shima: { vocab: { "とても": "めっちゃ" }, endings: { dayo: "やに", dayone: "やん", nandayo: "なんやに" }, point: "伊勢・志摩。「〜やに」「〜やん」の穏やかな伊勢ことば" },
  higashikishu: { vocab: { "たくさん": "せんど", "ちょうどよく": "あんばよう" }, endings: { dayo: "やよ", dayone: "やね" }, point: "尾鷲・熊野。和歌山熊野と連なり「せんど」「あんばよう」など古語が残る" },

  // 25 滋賀県
  konan: { vocab: { "そうだ": "おいね", "頑張る": "きばる" }, endings: { dayo: "やで", dayone: "やね" }, bareReason: "さかい", point: "大津・草津。京言葉に近く「おいね」「きばる」が日常に息づく" },
  koto: { vocab: { "たくさん": "ぎょうさん", "ちょうどよく": "あんばよう" }, endings: { dayo: "やさかい", dayone: "やね" }, bareReason: "さかい", point: "彦根・東近江。近江商人ゆかりの「ぎょうさん」「あんばよう」" },
  kohoku: { vocab: { "ちょうどよく": "あんばよう", "たくさん": "ぎょうさん" }, endings: { dayo: "やさかい", dayone: "やね" }, bareReason: "やさかい", point: "長浜・湖北。「〜やさかい」や濃尾・北陸境の表現が混じる" },
  kosei: { vocab: { "ありがとう": "おおきに", "少し": "ちょっこし" }, endings: { dayo: "やで", dayone: "やね" }, bareReason: "さかい", point: "高島・湖西。若狭街道・京都との交流が色濃い「おおきに」「ちょっこし」" },

  // 26 京都府
  kyoto_rakuchu: { vocab: { "ありがとう": "おおきに", "いらっしゃいませ": "おいでやす", "上品": "はんなり" }, endings: { dayo: "どす", desuyo: "どすえ", teiru: "はる" }, bareReason: "さかい", point: "京都市内。「おおきに」「おいでやす」「〜どす」「〜はる」の京言葉" },
  yamashiro: { vocab: { "それで": "ほんで", "ダメだ": "あかん", "ありがとう": "おおきに" }, endings: { dayo: "やで", dayone: "やね" }, bareReason: "さかい", point: "宇治・木津川。市内より親しみやすく河内・奈良とも響き合う山城弁" },
  tanba_nantan: { vocab: { "忙しい": "せわしない", "大丈夫": "だんない", "ありがとう": "おおきに" }, endings: { dayo: "やで", dayone: "やな" }, bareReason: "さかい", point: "亀岡・福知山。「せわしない」「だんない」など気さくな丹波ことば" },
  tango: { vocab: { "ありがとう": "やれやれ", "すごく": "ぎょうさん" }, endings: { dayo: "だーて", nandayo: "んだーて", dayone: "だーてな" }, point: "舞鶴・宮津。東京式アクセントで語尾「〜だーて」を使う丹後弁" },

  // 27 大阪府
  osaka_settsu: { vocab: { "片付ける": "なおす", "ダメだ": "あかん", "そうだ": "せやねん", "それでは": "ほな" }, endings: { dayo: "やで", nandayo: "やねん" }, bareReason: "さかい", point: "大阪市内・摂津。「せやねん」「ほな」「あかん」の商都大阪弁" },
  kitakawachi_nakakawachi: { vocab: { "とても": "めっちゃ", "すごく": "めっちゃ", "ダメだ": "あかん" }, endings: { dayo: "やで", dayone: "やんか" }, bareReason: "から", point: "北・中河内。大阪市内よりテンポよく「めっちゃ」「〜やん」を多用" },
  minamikawachi: { vocab: { "あなた": "自分", "ダメだ": "あかん" }, endings: { dayo: "やんけ", nandayo: "なんやんけ", dayone: "やんか" }, bareReason: "から", point: "富田林・河内長野。威勢の良さが光る「自分（＝あなた）」「〜やんけ」" },
  senshu: { vocab: { "もったいない": "おとましい", "ダメだ": "あかん" }, endings: { dayo: "やちゃ", nandayo: "んやちゃ", kaQ: "け？" }, point: "堺・岸和田。だんじり文化とともに親しまれる「〜やちゃ」「〜け」の泉州弁" },

  // 28 兵庫県
  kobe_hanshin: { vocab: { "とても": "めっちゃ", "ダメだ": "あかん" }, endings: { teiru: "とう", dayo: "やで", dayone: "やね" }, point: "神戸・阪神。進行形「〜しとう（〜とう）」が特徴的な神戸弁" },
  harima: { vocab: { "すごい": "ごっつい", "とても": "ごっつい", "大丈夫": "べっちょない", "問題ない": "べっちょない" }, endings: { dayo: "やで", nandayo: "なんや" }, point: "姫路・明石。「べっちょない」「ごっつい」の歯切れ良い播州弁" },
  tajima: { vocab: { "大丈夫": "だんない", "問題ない": "だんない", "おいでよ": "きない" }, endings: { dayo: "だわ", dayone: "だなぁ" }, point: "豊岡・城崎。山陰系に近い「だんない」「〜だわ」と東京式アクセント" },
  hyogo_tanba: { vocab: { "すごい": "ごっつい", "大丈夫": "だんない" }, endings: { dayo: "やで", dayone: "やな" }, bareReason: "さかい", point: "篠山・丹波。京都丹波と連続する落ち着いた「〜さかい」「ごっつい」" },
  awaji: { vocab: { "大丈夫": "べっちょない", "とても": "めっちゃ" }, endings: { dayo: "だっせ", desuyo: "だっせ", dayone: "やな" }, point: "淡路島。四国・関西を結ぶ海上交通から生まれた「〜だっせ」" },

  // 29 奈良県
  hokuwa: { vocab: { "くすぐったい": "こそばい", "新品": "さら" }, endings: { dayo: "やで", dayone: "やね" }, bareReason: "さかい", point: "奈良・大和郡山。「〜さかい」「こそばい」など古風な大和の言葉" },
  chuwa: { vocab: { "それで": "ほんで", "ダメだ": "あかん", "新品": "さら" }, endings: { dayo: "やで", dayone: "やな" }, bareReason: "さかい", point: "橿原・桜井。「ほんで」「さら」が息づく奈良盆地中部" },
  nanwa_yoshino: { vocab: { "叫ぶ": "おらぶ", "とても": "えらい" }, endings: { dayo: "やよ", darou: "じゃろ" }, bareReason: "け", point: "五條・十津川。近畿の言語島と呼ばれ「おらぶ」「〜け」の古語を保つ" },

  // 30 和歌山県
  kihoku: { vocab: { "面倒くさい": "もどかしい", "一緒に": "つれもて" }, endings: { shiyou: "らよ", dayo: "やよ" }, point: "和歌山市・伊都。「つれもて行こら」「もどかしい」の親しみある紀州弁" },
  kichu: { vocab: { "片付ける": "なおす" }, endings: { dayone: "やんか", dayo: "やよ" }, point: "有田・御坊。紀北と紀南をつなぐ穏やかな「〜やんか」「〜やよ」" },
  kinan: { vocab: { "私": "あが", "自分": "あが", "叫ぶ": "おらぶ" }, endings: { dayo: "やよ", darou: "じゃろ" }, point: "田辺・熊野・新宮。「あが（私）」「おらぶ」など古語と独特音韻が残る" },

  // 31 鳥取県
  inaba: { vocab: { "おばあちゃん": "ばばちゃん" }, endings: { dayo: "だで", darou: "けぇ" }, bareReason: "けぇ", point: "鳥取市周辺。兵庫県但馬にやや近く「〜だで」「〜けぇ」が響く" },
  higashihoki: { vocab: { "ありがとう": "だんだん", "少し": "ちょんぼし" }, endings: { dayo: "だわ", dayone: "だね" }, bareReason: "けん", point: "倉吉周辺。因幡と西伯耆が交差する「だんだん」「ちょんぼし」" },
  nishihoki: { vocab: { "ばか": "だらず", "大きい": "がいな", "すごい": "がいな" }, endings: { dayo: "だわ", darou: "だらず" }, bareReason: "けん", point: "米子・境港。出雲と文化を共有する雲伯方言「だらず」「がいな」" },

  // 32 島根県
  izumo: { vocab: { "ありがとう": "だんだん", "こんばんは": "ばんじまして", "少し": "ちょんぼし" }, endings: { dayo: "だわ", dayone: "だね" }, bareReason: "けん", point: "松江・出雲。「だんだん」「ばんじまして」「ちょんぼし」の出雲弁" },
  iwami: { vocab: { "届く": "たう", "届くよ": "たうよ" }, endings: { dayo: "じゃけぇ", nandayo: "なんじゃけぇ" }, bareReason: "じゃけぇ", point: "浜田・益田（石見）。広島・山口に近く「〜じゃけぇ」「たう」を使う" },
  oki: { vocab: { "ありがとう": "だんだん", "少し": "ちーと", "ちょっと": "ちーと" }, endings: { dayo: "だわ", dayone: "だね" }, bareReason: "けん", point: "隠岐諸島。日本海交易の古語「ちーと」「だんだん」と島の抑揚" },

  // 33 岡山県
  bizen: { vocab: { "とても": "ぼっけぇ", "すごく": "ぼっけぇ", "簡単": "みやすい" }, endings: { dayo: "じゃが", dayone: "じゃろ" }, bareReason: "けん", point: "岡山市・南部。「ぼっけぇ」「みやすい」「〜じゃが」が中心" },
  bitchu: { vocab: { "とても": "でぇれぇ", "すごく": "でぇれぇ", "ダメだ": "おえりゃあせん" }, endings: { dayo: "じゃけん", dayone: "じゃなぁ" }, bareReason: "じゃけん", point: "倉敷・西部。備後にも連なる「でぇれぇ」「おえりゃあせん」" },
  mimasaka: { vocab: { "とても": "もんげぇ", "ものすごい": "もんげぇ" }, endings: { dayo: "じゃけん", dayone: "じゃろう" }, bareReason: "じゃけん", point: "津山・北部。中国山地の素朴な「もんげぇ」「〜じゃけん」" },

  // 34 広島県
  aki: { vocab: { "とても": "ぶち", "すごく": "ぶち", "面倒": "たいぎい", "疲れた": "たいぎい", "届く": "たう" }, endings: { dayo: "じゃけぇ", dakara: "じゃけぇ" }, bareReason: "じゃけぇ", point: "広島市・西部（安芸）。「じゃけぇ」「たいぎい」「たう」の代表圏" },
  bingo: { vocab: { "とても": "ぶち", "すごく": "ぶち", "疲れた": "たいぎい" }, endings: { dayo: "じゃけん", dakara: "じゃけん" }, bareReason: "じゃけん", point: "福山・尾道（備後）。安芸のじゃけぇに対し「〜じゃけん」が優勢" },
  geihoku: { vocab: { "面倒": "たいぎい", "疲れた": "たいぎい", "簡単": "みやすい" }, endings: { dayo: "じゃけぇ", darou: "じゃろう" }, bareReason: "じゃけぇ", point: "芸北・山間部。石見とも隣接し山あいの素朴な語彙が残る" },
  setouchi_islands: { vocab: { "壊す": "めぐ", "割る": "めぐ", "届く": "たう" }, endings: { dayo: "じゃけぇ", dayone: "じゃね" }, bareReason: "けぇ", point: "呉・芸予諸島。「めぐ（壊す）」「たう」など瀬戸内の海運古語" },

  // 35 山口県
  suo_tobu: { vocab: { "それだから": "ほいじゃけぇ", "だから": "ほいじゃけぇ" }, endings: { dayo: "じゃけん", teiru: "ちょる" }, bareReason: "じゃけん", point: "岩国・柳井。広島文化と連続する「〜じゃけん」「ほいじゃけぇ」" },
  suo_chubu: { vocab: { "とても": "ぶち", "すごく": "ぶち", "それだから": "ほいじゃけぇ" }, endings: { teiru: "ちょる", dayo: "じゃけぇ" }, bareReason: "けぇ", point: "山口・防府・周南。「ぶち」「〜ちょる」の落ち着いた県央語" },
  nagato_hokubu: { vocab: { "面倒": "たいぎい", "ようこそ": "おいでませ", "いらっしゃいませ": "おいでませ" }, endings: { teiru: "ちょる", dayo: "ちゃ" }, bareReason: "けぇ", point: "萩・長門。城下町の「おいでませ」と石見・北浦の語彙が交わる" },
  nagato_seibu: { vocab: { "とても": "ぶち", "すごく": "ぶち" }, endings: { teiru: "ちょる", dayo: "っちゃ", dayone: "っちゃ" }, bareReason: "けぇ", point: "下関・宇部。北九州と海峡を挟み「〜っちゃ」「〜ちょる」が響く" },

  // 36 徳島県
  awa_yoshinogawa: { vocab: { "あるじゃないか": "あるでないで", "それだから": "ほなけん" }, endings: { dayo: "でないで", dayone: "やけん" }, bareReason: "けん", point: "徳島・吉野川流域。「あるでないで」「ほなけん」の阿波弁中心" },
  tokushima_nanbu: { vocab: { "たくさん": "こじゃんと", "思いっきり": "こじゃんと" }, endings: { dayo: "じゃ", darou: "じゃろ" }, bareReason: "けん", point: "阿南・海部。高知東部に近い「〜けん」「こじゃんと」が混じる" },
  tokushima_seibu: { vocab: { "苦しい": "せこい", "疲れた": "せこい", "それだから": "ほなけん" }, endings: { dayo: "じゃ", dayone: "じゃの" }, bareReason: "けん", point: "祖谷・山間。古い特殊アクセントと「せこい」「ほなけん」を残す" },

  // 37 香川県
  tosan_takamatsu: { vocab: { "味が濃い": "むつごい", "元気にしてる": "なんがでっきょんな" }, endings: { dayo: "やけん", kaQ: "んな？" }, bareReason: "けん", point: "東讃・高松。歯切れ良い讃岐式アクセントの「なんがでっきょんな」" },
  seisan_marugame: { vocab: { "怖がり": "おとっちゃま" }, endings: { dayo: "じゃけん", darou: "じゃろ" }, bareReason: "けん", point: "西讃・丸亀。瀬戸内西部寄りで「〜じゃ」「〜けん」「おとっちゃま」" },
  shodoshima: { vocab: { "何しているの": "なんしょんな", "もったいない": "おとましい" }, endings: { dayo: "やけん", dayone: "やね" }, bareReason: "けん", point: "小豆島。岡山・関西の海運と結び「なんしょん」「おとましい」" },

  // 38 愛媛県
  toyo: { vocab: { "こぼれる": "まける", "構わない": "かまん" }, endings: { dayo: "じゃけん", teiru: "とる" }, bareReason: "けん", point: "今治・新居浜。「まける（こぼれる）」「〜けん」の東予表現" },
  chuyo: { vocab: { "構わない": "かまん", "大丈夫": "かまん", "ありがとう": "だんだん" }, endings: { dayo: "ぞなもし", desuyo: "ぞなもし", dayone: "やね" }, bareReason: "けん", point: "松山・中予。『坊っちゃん』にも登場する「かまん」「〜ぞなもし」" },
  nanyo: { vocab: { "すごい": "がいや", "とても": "がいや", "だから": "ほいじゃけん" }, endings: { dayo: "けん", teiru: "とる" }, bareReason: "ほいじゃけん", point: "宇和島・八幡浜。「がいや」「ほいじゃけん」と南予独特の抑揚" },

  // 39 高知県
  tosa_chuo: { vocab: { "たっぷり": "こじゃんと", "物足りない": "たっすい", "本当に": "まっこと" }, endings: { dayo: "やき", dakara: "やき" }, bareReason: "やき", point: "高知・土佐。「こじゃんと」「たっすい」「〜やき」の土佐弁本場" },
  kochi_tobu: { vocab: { "本当に": "まっこと", "たくさん": "こじゃんと" }, endings: { dayo: "やき", dayone: "やきねえ" }, bareReason: "やき", point: "安芸・室戸。太平洋沿岸の素朴な響きと「〜やきねえ」" },
  hata: { vocab: { "宴会": "おきゃく", "たくさん": "こじゃんと" }, endings: { dayo: "けん", teiru: "とる" }, bareReason: "けん", point: "四万十・幡多。愛媛南予と同じ系統のアクセントと「おきゃく」" },

  // 40 福岡県
  hakata_chikuzen: { vocab: { "とても": "ばり", "すごく": "ばり", "掃く": "はわく", "何してるの": "なんしよっと" }, endings: { dayo: "とよ", nandayo: "とよ", dane: "とね", desuyone: "とよね", kaQ: "と？" }, bareReason: "けん", point: "福岡・博多。「ばり」「〜と？」「なんしよっと」の博多弁" },
  kitakyushu_buzen: { vocab: { "片付ける": "なおす", "とても": "ばり" }, endings: { dayo: "ちゃ", nandayo: "なんちゃ", dayone: "ちゃね", dane: "ちゃね", desuyone: "ちゃね" }, bareReason: "きぃ", point: "北九州・豊前。山口・大分に連続する「〜ちゃ」「なおしちょき」" },
  chikugo: { vocab: { "無理やり": "しゃっち", "良い": "よか", "いい": "よか" }, endings: { dayo: "ばい", dayone: "ばいね", dane: "ばいね", desuyone: "ばいね", darou: "やろ" }, bareReason: "けん", point: "久留米・柳川。佐賀・熊本とつながる「〜ばい」「しゃっち」の肥筑圏" },
  chikuho: { vocab: { "叩く": "くらす", "とても": "ばり" }, endings: { dayo: "やん", dane: "やんね", desuyone: "やんね", kaQ: "け？", noQ: "とけ？" }, bareReason: "けん", point: "飯塚・田川（筑豊）。旧炭鉱町の活気ある「〜け？」「くらす」" },

  // 41 佐賀県
  saga_chuo: { vocab: { "とても": "がばい", "すごく": "がばい", "良い": "よか", "おっちょこちょい": "ふうけもん" }, endings: { dayo: "ばい", dayone: "ばいね" }, bareReason: "けん", point: "佐賀市・東部。「がばい」「よか」「ふうけもん」の典型的な佐賀弁" },
  karatsu_matsuura: { vocab: { "歩く": "さるく", "良い": "よか" }, endings: { dayo: "ばい", teiru: "とる" }, bareReason: "けん", point: "唐津・松浦。博多に近い軽快な「〜ばい」と「さるく」" },
  imari_kashima: { vocab: { "何してるの": "なんしよっと", "頑張る": "がまだす" }, endings: { dayo: "ばい", darou: "やろ" }, bareReason: "けん", point: "伊万里・鹿島。長崎境に接する「がまだす」「なんしよっと」" },

  // 42 長崎県
  nagasaki_nishisonogi: { vocab: { "大変": "なんぎ", "いいよ": "よかばい", "歩く": "さるく" }, endings: { dayo: "ばい", dayone: "ばいね" }, bareReason: "けん", point: "長崎市周辺。「よかばい」「さるく」「なんぎ」の交易港ことば" },
  shimabara_isahaya: { vocab: { "頑張る": "がまだす", "頑張って": "がまだせ", "だけれど": "ばってん" }, endings: { dayo: "ばってん", teiru: "とる" }, bareReason: "けん", point: "島原・諫早。有明海沿岸と響き合う「がまだす」「〜ばってん」" },
  sasebo_kenpoku: { vocab: { "とても": "ばり", "すごく": "ばり", "背負う": "からう" }, endings: { dayo: "ばい", kaQ: "と？" }, bareReason: "けん", point: "佐世保・県北。博多・佐賀県境にも近く「ばり」「からう」を使う" },
  nagasaki_islands: { vocab: { "頑張る": "きばる", "良い": "よか" }, endings: { dayo: "ばい", dayone: "よね" }, bareReason: "けん", point: "五島・壱岐・対馬。離島の古語・海事語彙と「きばる」「よか」" },

  // 43 熊本県
  kumamoto_chuo: { vocab: { "かっこいい": "むしゃんよか", "とても": "たいぎゃ", "ドアを閉める": "あとぜきする" }, endings: { dayo: "ばい", dayone: "たい" }, bareReason: "けん", point: "熊本市・県央。「むしゃんよか」「あとぜき」「たいぎゃ」" },
  aso: { vocab: { "良いようだ": "よかごたる", "とても": "たいぎゃ" }, endings: { dayo: "ばい", darou: "ごたる" }, bareReason: "けん", point: "阿蘇カルデラ圏。「〜ごたる（〜ようだ）」「たいぎゃ」の穏やかな口調" },
  kumamoto_kenpoku: { vocab: { "歩く": "さるく", "とても": "たいぎゃ" }, endings: { dayo: "ばい", dayone: "たい" }, bareReason: "けん", point: "玉名・山鹿。筑後・佐賀とつながる「〜ばい」「さるく」の肥筑圏" },
  yatsushiro_kuma: { vocab: { "河童": "がらっぱ", "だけれど": "ばってん" }, endings: { dayo: "ばってん", dayone: "たい" }, bareReason: "けん", point: "八代・人吉球磨。「がらっぱ」「ばってん」と山あいの古語" },
  amakusa: { vocab: { "何してるの": "なんばしよっと", "大丈夫": "よかばい" }, endings: { dayo: "ばい", kaQ: "と？" }, bareReason: "けん", point: "天草諸島。島原とも海路でつながる「なんばしよっと」「よかばい」" },

  // 44 大分県
  oita_chuo: { vocab: { "とても": "しんけん", "すごく": "しんけん", "片付ける": "なおす" }, endings: { teiru: "ちょる", dayo: "わ" }, bareReason: "きぃ", point: "大分・別府。「しんけん」「なおす」「〜きぃ」の豊日方言中心" },
  oita_kenpoku: { vocab: { "とても": "しんけん" }, endings: { dayo: "ちゃ", nandayo: "なんちゃ", dayone: "っち" }, bareReason: "きぃ", point: "中津・宇佐・国東。北九州と文化圏を共有する「〜ちゃ」「〜っち」" },
  oita_hita: { vocab: { "面倒": "よだきい", "疲れた": "よだきい" }, endings: { dayo: "ばい", dayone: "ばいね" }, bareReason: "けん", point: "日田・玖珠。筑後久留米にも接し「〜ばい」「よだきい」が混じる" },
  oita_kennan_hohi: { vocab: { "とても": "しんけん", "面倒": "よだきい" }, endings: { dayo: "わ", teiru: "ちょる" }, bareReason: "きぃ", point: "佐伯・竹田。宮崎県北と連続する「よだきい」「しんけん」" },

  // 45 宮崎県
  miyazaki_chuo: { vocab: { "とても": "てげ", "すごく": "てげ", "何とかなる": "どげんかなる" }, endings: { dayo: "っちゃが", dayone: "やね" }, bareReason: "きぃ", point: "宮崎市・県央。「てげ」「〜っちゃが」と平坦で明るい抑揚" },
  miyazaki_kenpoku: { vocab: { "面倒": "よだきい", "具合が悪い": "あんべわりい" }, endings: { dayo: "っちゃが", teiru: "ちょる" }, bareReason: "きぃ", point: "延岡・高千穂。大分豊日系に近く「よだきい」「あんべわりい」" },
  miyakonojo_morokata: { vocab: { "とても": "わっぜ", "すごく": "わっぜ", "疲れた": "ひんだれた" }, endings: { dayo: "ど", nandayo: "じゃっど" }, bareReason: "で", point: "都城・諸県（旧薩摩領）。鹿児島に近い「わっぜ」「〜じゃっど」" },
  nichinan_kushima: { vocab: { "とても": "てげ", "頑張れ": "きばれ" }, endings: { dayo: "やね", dayone: "っちゃが" }, bareReason: "で", point: "日南・串間。県央の「てげ」と大隅・薩摩の「きばれ」が交わる" },

  // 46 鹿児島県
  satsuma: { vocab: { "とても": "わっぜ", "すごく": "わっぜ", "頑張れ": "きばれ" }, endings: { dayo: "ど", nandayo: "じゃっど" }, bareReason: "で", point: "薩摩半島。「わっぜ」「きばれ」「〜じゃっど」の薩摩弁" },
  osumi: { vocab: { "お疲れさま": "おやっとさぁ", "イケメン": "よかにせ", "とても": "わっぜ" }, endings: { dayo: "じゃっど", dayone: "やね" }, bareReason: "で", point: "大隅半島。薩摩と共通しつつ「おやっとさぁ」「よかにせ」の語り口" },
  kumage: { vocab: { "頑張れ": "きばれ", "お疲れさま": "おやっとさ" }, endings: { dayo: "じゃっど", dayone: "じゃろ" }, bareReason: "で", point: "種子島・屋久島。薩摩・琉球・京文化が交わる「きばれ」「おやっとさ」" },
  amami: { vocab: { "ありがとう": "ありがっさまりょーた", "ありがとうございます": "ありがっさまりょーた", "こんにちは": "うがみんしょーらん" }, endings: { dayo: "やが", desuyo: "ありょーり" }, bareReason: "てぃ", point: "奄美群島。琉球諸語に属する「ありがっさまりょーた」「うがみんしょーらん」" },

  // 47 沖縄県
  shuri_naha: { vocab: { "ありがとう": "にふぇーでーびる", "ありがとうございます": "にふぇーでーびる", "ようこそ": "めんそーれ", "いらっしゃいませ": "めんそーれ", "きれい": "ちゅら", "美しい": "ちゅら", "大丈夫": "なんくるないさ" }, endings: { dayo: "さー", desuyo: "やいびーん", dayone: "やさ" }, bareReason: "やしが", point: "首里・那覇。「にふぇーでーびる」「めんそーれ」の標準うちなーぐち" },
  okinawa_chubu: { vocab: { "こんにちは": "はいさい", "ごめんください": "ちゃーびらさい", "ありがとう": "にふぇーでーびる", "大丈夫": "なんくるないさ" }, endings: { dayo: "ださーね", dayone: "ださー" }, bareReason: "やしが", point: "沖縄市・読谷。「はいさい」「ちゃーびらさい」と本島中部の語り口" },
  yanbaru: { vocab: { "ありがとう": "みへでぃろ", "ありがとうございます": "みへでぃろ", "きれい": "きゅら", "美しい": "きゅら" }, endings: { dayo: "さー", dayone: "さーに" }, bareReason: "やしが", point: "やんばる・今帰仁。「みへでぃろ」や古いp音など北部国頭語の特徴" },
  miyako: { vocab: { "ありがとう": "たんでぃがーたんでぃ", "ありがとうございます": "たんでぃがーたんでぃ", "ようこそ": "んみゃーち", "いらっしゃいませ": "んみゃーち", "きれい": "かぎ" }, endings: { dayo: "どぅ", dayone: "だーら" }, bareReason: "ば", point: "宮古諸島。「たんでぃがーたんでぃ」「んみゃーち」のみゃーくふつ" },
  yaeyama: { vocab: { "ありがとう": "みーふぁいゆー", "ありがとうございます": "みーふぁいゆー", "ようこそ": "おーりとーり", "いらっしゃいませ": "おーりとーり", "きれい": "みしゃん" }, endings: { dayo: "さー", dayone: "やー" }, bareReason: "やしが", point: "石垣・八重山。「みーふぁいゆー」「おーりとーり」のやいまむに" },
};

const SUBAREA_SYNONYM_STD_MAP = {
  thank_you: ["ありがとう", "ありがとうございます"],
  welcome: ["ようこそ", "いらっしゃいませ"],
  bye: ["またね", "さようなら"],
  very: ["とても", "すごく"],
  no_problem: ["大丈夫"],
  tired: ["疲れた"],
  try_hard: ["頑張る"],
  a_little: ["少し", "ちょっと"],
  cute: ["かわいい"],
};

function buildSubAreaProfile(baseProfile, prefName, subAreaObj) {
  if (!baseProfile || !subAreaObj) return baseProfile;
  const override = SUBAREA_PROFILE_OVERRIDES[subAreaObj.id] || {};
  const synVocab = {};

  if (typeof DEFAULT_DIALECT_WORDS !== "undefined") {
    const subWords = DEFAULT_DIALECT_WORDS.filter(
      (w) => w.prefecture === prefName && w.subArea === subAreaObj.name
    );
    for (const w of subWords) {
      const cleanWord = String(w.word || "").replace(/^〜/, "");
      if (!cleanWord) continue;
      if (w.synonymGroup && SUBAREA_SYNONYM_STD_MAP[w.synonymGroup]) {
        for (const stdKey of SUBAREA_SYNONYM_STD_MAP[w.synonymGroup]) {
          if (!synVocab[stdKey]) synVocab[stdKey] = cleanWord;
        }
      }
    }
  }

  return {
    ...baseProfile,
    vocab: {
      ...(baseProfile.vocab || {}),
      ...synVocab,
      ...(override.vocab || {}),
    },
    strongVocab: {
      ...(baseProfile.strongVocab || {}),
      ...(override.strongVocab || {}),
    },
    endings: {
      ...(baseProfile.endings || {}),
      ...(override.endings || {}),
    },
    strongEndings: {
      ...(baseProfile.strongEndings || {}),
      ...(override.strongEndings || {}),
    },
    bareReason: override.bareReason || baseProfile.bareReason,
  };
}

function findSubAreaSampleWords(prefName, subAreaName) {
  if (typeof DEFAULT_DIALECT_WORDS === "undefined") return [];
  return DEFAULT_DIALECT_WORDS.filter(
    (w) => w.prefecture === prefName && w.subArea === subAreaName
  )
    .slice(0, 2)
    .map((w) => ({
      id: w.id,
      word: w.word,
      meaning: w.meaning,
    }));
}

function buildLocalSubAreaComparisons(
  intermediateStandard,
  targetKey,
  intensity = "natural",
  activeSubArea = "all"
) {
  if (
    !intermediateStandard ||
    !targetKey ||
    targetKey === "standard" ||
    typeof PREFECTURES === "undefined" ||
    typeof PREFECTURE_SUBAREAS === "undefined"
  ) {
    return [];
  }
  const prefObj = PREFECTURES.find((p) => p.name === targetKey);
  if (!prefObj) return [];
  const subAreas = PREFECTURE_SUBAREAS[prefObj.code] || [];
  if (subAreas.length < 2) return [];

  const baseProfile = getTranslateProfile(targetKey);
  return subAreas.map((sub) => {
    const subProfile = buildSubAreaProfile(baseProfile, prefObj.name, sub);
    const subChanges = [];
    const outputText = convertStandardToTarget(
      intermediateStandard,
      subProfile,
      intensity,
      subChanges
    );
    const override = SUBAREA_PROFILE_OVERRIDES[sub.id] || {};
    const sampleWords = findSubAreaSampleWords(prefObj.name, sub.name);
    const point =
      override.point ||
      (sampleWords.length > 0
        ? `代表語彙：${sampleWords.map((sw) => `${sw.word}（${sw.meaning}）`).join("・")}`
        : String(sub.note || "").split("。")[0]);

    return {
      subAreaId: sub.id,
      subArea: sub.name,
      shortName: sub.shortName || sub.name.replace(/地区$/, ""),
      outputText,
      point,
      isSelected: activeSubArea === sub.name,
      sampleWords,
    };
  });
}

/**
 * メイン変換関数：自分の地域の文章を、対象地域の方言（および県内全地区の比較）に変換します。
 */
function translateDialectText(
  rawText,
  sourceKey = "auto",
  targetKey = "福岡県",
  intensity = "natural",
  targetSubArea = "all"
) {
  const input = String(rawText || "").trim();
  const targetProfile = getTranslateProfile(targetKey);
  const matchedPref =
    typeof PREFECTURES !== "undefined"
      ? PREFECTURES.find((p) => p.name === targetKey)
      : null;

  if (!input) {
    return {
      inputText: "",
      intermediateStandard: "",
      outputText: "",
      sourceKey,
      effectiveSourceKey: sourceKey === "auto" ? "standard" : sourceKey,
      effectiveSourceLabel: resolveLocationLabel(sourceKey === "auto" ? "standard" : sourceKey),
      detectedSource: null,
      targetKey,
      targetSubArea: targetSubArea || "all",
      sourceLabel: resolveLocationLabel(sourceKey),
      targetLabel: resolveLocationLabel(targetKey),
      targetRegionId: targetProfile.regionId,
      targetPrefecture: matchedPref ? matchedPref.name : targetProfile.prefecture,
      changes: [],
      subAreaComparisons: [],
    };
  }

  let detectedSource = null;
  let effectiveSourceKey = sourceKey;
  if (sourceKey === "auto") {
    detectedSource = autoDetectInputDialect(input);
    effectiveSourceKey = detectedSource.detectedKey || "standard";
  }

  const effectiveSourceLabel = resolveLocationLabel(effectiveSourceKey);
  const sourceLabel =
    sourceKey === "auto"
      ? `自動判定（${effectiveSourceLabel}）`
      : resolveLocationLabel(sourceKey);

  const changes = [];
  const intermediateStandard = normalizeSourceToStandard(input, effectiveSourceKey, changes);

  let effectiveTargetProfile = targetProfile;
  if (
    matchedPref &&
    targetSubArea &&
    targetSubArea !== "all" &&
    typeof PREFECTURE_SUBAREAS !== "undefined"
  ) {
    const subObj = (PREFECTURE_SUBAREAS[matchedPref.code] || []).find(
      (s) => s.name === targetSubArea
    );
    if (subObj) {
      effectiveTargetProfile = buildSubAreaProfile(targetProfile, matchedPref.name, subObj);
    }
  }

  const outputText =
    effectiveSourceKey === targetKey && (!targetSubArea || targetSubArea === "all")
      ? input
      : convertStandardToTarget(
          intermediateStandard,
          effectiveTargetProfile,
          intensity,
          changes
        );

  const subAreaComparisons = buildLocalSubAreaComparisons(
    intermediateStandard,
    targetKey,
    intensity,
    targetSubArea || "all"
  );

  return {
    inputText: input,
    intermediateStandard,
    outputText,
    sourceKey,
    effectiveSourceKey,
    effectiveSourceLabel,
    detectedSource,
    targetKey,
    targetSubArea: targetSubArea || "all",
    sourceLabel,
    targetLabel: resolveLocationLabel(targetKey),
    targetRegionId: targetProfile.regionId,
    targetPrefecture: matchedPref ? matchedPref.name : targetProfile.prefecture,
    changes,
    subAreaComparisons,
  };
}

const TRANSLATE_PRESETS = [
  {
    label: "標準語 → 福岡県（博多）",
    source: "standard",
    target: "福岡県",
    text: "このラーメン、とても美味しいですね！今日はありがとう、またね。",
  },
  {
    label: "大阪 → 青森（津軽）",
    source: "大阪府",
    target: "青森県",
    text: "めっちゃ疲れたわ。明日も頑張るで、ほなまたな！",
  },
  {
    label: "広島 → 京都",
    source: "広島県",
    target: "京都府",
    text: "今日はぶち寒いじゃけぇ、早く片付けて帰ろうや。ありがとう。",
  },
  {
    label: "青森 → 沖縄",
    source: "青森県",
    target: "沖縄県",
    text: "この海はたんげきれいだなぁ！心配しなくても大丈夫だよ、へばな！",
  },
  {
    label: "標準語 → 愛知県（名古屋）",
    source: "standard",
    target: "愛知県",
    text: "自転車で行けばすぐ着くよ！すごく熱いから気をつけてね。",
  },
];

/* ============================================================
   自動方言判定（文章がどこの方言か・標準語かを判定）
   ============================================================ */

const HOMOGRAPH_STANDARD_WORDS = new Set([
  "こわい",
  "なおす",
  "ばか",
  "だいじ",
  "せこい",
  "まける",
  "たう",
  "さら",
]);

const DISTINCTIVE_CLAUSE_ENDINGS = [
  { regex: /(?:じゃけぇ|じゃけん)(?=[\s、。！？!?]|$)/, pref: "広島県", regionId: "chugoku", label: "〜じゃけぇ／じゃけん", weight: 22 },
  { regex: /(?:ほいじゃけぇ)(?=[\s、。！？!?]|$)/, pref: "山口県", regionId: "chugoku", label: "ほいじゃけぇ", weight: 22 },
  { regex: /(?:どない)(?:[しせやなすだ]|$)/, pref: "大阪府", regionId: "kansai", label: "どない", weight: 22 },
  { regex: /(?:っちゅうねん|ちゅうねん|とんねん|てんねん|なんでやねん)(?=[\s、。！？!?]|$)/, pref: "大阪府", regionId: "kansai", label: "〜っちゅうねん／とんねん", weight: 26 },
  { regex: /(?:やねん|やんか|やねんけど)(?=[\s、。！？!?]|$)/, pref: "大阪府", regionId: "kansai", label: "〜やねん／やんか", weight: 22 },
  { regex: /(?:[あ-んー])やん(?:か|け|な|ね|の|て|わ)?(?=[\s、。！？!?]|$)/, pref: "大阪府", regionId: "kansai", label: "〜やん", weight: 16 },
  { regex: /(?:^|[\s、。！？!?])せや(?:な|ねん|ろ|で|から|けど|わ|さかい)/, pref: "大阪府", regionId: "kansai", label: "せや〜", weight: 16 },
  { regex: /(?<!きょ|らい|き|ざん|まい|なん|せん|まん|む|り|しゅう|いち|に|さん|し|ご|ろく|はち|く|じゅう|せい|しょう|ろう|しん|ほん|えい|あん|そう|かね|ちょう|じゅく|ぶん|はん|ほう|ゆう|けい|ねん)ねん(?:けど|な|か|て|わ|もん)?(?=[\s、。！？!?]|$)/, pref: "大阪府", regionId: "kansai", label: "〜ねん", weight: 18 },
  { regex: /(?:ほんま)(?:に|や|で|か|？|\?|!|！|。|$)/, pref: "大阪府", regionId: "kansai", label: "ほんま", weight: 16 },
  { regex: /(?:[あ-んー])(?:やろ|やで)(?=[\s、。！？!?]|$)/, pref: "大阪府", regionId: "kansai", label: "〜やろ／やで", weight: 14 },
  { regex: /(?:[あかさたなはまやらわ]へん|できへん|わからへん|いかへん)(?=[\s、。！？!?]|$)/, pref: "大阪府", regionId: "kansai", label: "〜へん（否定）", weight: 18 },
  { regex: /(?:どすえ|どすなぁ|おいでやす)(?=[\s、。！？!?]|$)/, pref: "京都府", regionId: "kansai", label: "〜どすえ／おいでやす", weight: 22 },
  { regex: /(?:やさかい|さかい)(?=[\s、。！？!?]|$)/, pref: "京都府", regionId: "kansai", label: "〜さかい", weight: 18 },
  { regex: /(?:しとう|っとう|べっちょない)(?=[\s、。！？!?]|$)/, pref: "兵庫県", regionId: "kansai", label: "〜しとう／べっちょない", weight: 20 },
  { regex: /(?:[っん]|り|し|食べ)よるけん(?=[\s、。！？!?]|$)/, pref: "広島県", regionId: "chugoku", label: "〜よるけん", weight: 20 },
  { regex: /(?:ばい|とばい|とよ|なんしよっと)(?=[\s、。！？!?]|$)/, pref: "福岡県", regionId: "kyushu", label: "〜ばい／とよ", weight: 20 },
  { regex: /(?:[っとなだや]たい)(?=[\s、。！？!?]|$)/, pref: "福岡県", regionId: "kyushu", label: "〜たい", weight: 16 },
  { regex: /(?:やきね|やき|ぜよ)(?=[\s、。！？!?]|$)/, pref: "高知県", regionId: "shikoku", label: "〜やき／ぜよ", weight: 22 },
  { regex: /(?:でないで)(?=[\s、。！？!?]|$)/, pref: "徳島県", regionId: "shikoku", label: "〜でないで", weight: 22 },
  { regex: /(?:じゃっど|ごわんど)(?=[\s、。！？!?]|$)/, pref: "鹿児島県", regionId: "kyushu", label: "〜じゃっど", weight: 22 },
  { regex: /(?:だがや|だがね|みゃあ|やろまい)(?=[\s、。！？!?]|$)/, pref: "愛知県", regionId: "tokai_tosan", label: "〜だがや／だがね", weight: 22 },
  { regex: /(?:だっぺ)(?=[\s、。！？!?]|$)/, pref: "茨城県", regionId: "kanto", label: "〜だっぺ", weight: 20 },
  { regex: /(?:っしょ)(?=[\s、。！？!?]|$)/, pref: "北海道", regionId: "hokkaido", label: "〜っしょ", weight: 18 },
  { regex: /(?:だべ|めぇじゃ|はんで|へばな|せばな|せばね)(?=[\s、。！？!?]|$)/, pref: "青森県", regionId: "tohoku", label: "〜だべ／はんで／へばな", weight: 18 },
  { regex: /(?:て|で|し|く|い|お)けろ(?:な|や|よ)?(?=[\s、。！？!?]|$)/, pref: "宮城県", regionId: "tohoku", label: "〜けろ", weight: 18 },
  { regex: /(?:んだっちゃ|だっちゃ)(?=[\s、。！？!?]|$)/, pref: "宮城県", regionId: "tohoku", label: "〜んだっちゃ", weight: 20 },
  { regex: /(?:ずら)(?=[\s、。！？!?]|$)/, pref: "山梨県", regionId: "tokai_tosan", label: "〜ずら", weight: 18 },
  { regex: /(?:やさ|やいびーん|なんくるないさ|にふぇーでーびる)(?=[\s、。！？!?]|$)/, pref: "沖縄県", regionId: "ryukyu", label: "うちなーぐち表現", weight: 20 },
];

const UNAMBIGUOUS_TWO_CHAR_WORDS = new Set([
  "ばり",
  "てげ",
  "でら",
  "ぶち",
  "ほな",
  "せや",
  "ずく",
  "たう",
  "めぐ",
  "よか",
]);

const DEFAULT_PREF_BY_REGION = {
  hokkaido: "北海道",
  tohoku: "宮城県",
  kanto: "茨城県",
  hokuriku: "石川県",
  tokai_tosan: "愛知県",
  kansai: "大阪府",
  chugoku: "広島県",
  shikoku: "高知県",
  kyushu: "福岡県",
  ryukyu: "沖縄県",
};

/**
 * 文章を読み取り、どこの方言か（または標準語か）をオフライン内蔵ロジックで自動判定します。
 */
function autoDetectInputDialect(rawText) {
  const input = String(rawText || "").trim();
  if (!input) {
    return {
      isStandard: true,
      detectedKey: "standard",
      detectedPrefecture: "標準語",
      detectedSubArea: "",
      regionId: "kanto",
      confidence: "高",
      reason: "文章が未入力のため標準語として扱います。",
      clues: [],
      engine: "local",
    };
  }

  const prefScores = {};
  const prefClues = {};
  const prefSubAreas = {};

  const addScore = (prefName, pts, clue, subArea = "") => {
    if (!prefName || prefName === "東京都" && pts < 15) {
      // 東京都は特徴語（べらぼう等）以外で過剰反応しないよう控えめに
    }
    prefScores[prefName] = (prefScores[prefName] || 0) + pts;
    if (!prefClues[prefName]) prefClues[prefName] = [];
    if (clue && !prefClues[prefName].includes(clue)) {
      prefClues[prefName].push(clue);
    }
    if (subArea && subArea !== "県内全域" && subArea !== "県内全域・その他" && !prefSubAreas[prefName]) {
      prefSubAreas[prefName] = subArea;
    }
  };

  // 1. 翻訳プロフィールの地域語彙（sourceToStd）と照合
  for (const prof of Object.values(TRANSLATE_PROFILES)) {
    if (!Array.isArray(prof.sourceToStd)) continue;
    for (const [dialectWord] of prof.sourceToStd) {
      if (dialectWord.length < 2) continue;
      if (HOMOGRAPH_STANDARD_WORDS.has(dialectWord)) continue;
      if (input.includes(dialectWord)) {
        const weight = 12 + dialectWord.length * 2.5;
        addScore(prof.prefecture, weight, dialectWord);
      }
    }
  }

  // 2. 文節末・文末の特徴的な語尾ルールと照合
  for (const rule of DISTINCTIVE_CLAUSE_ENDINGS) {
    if (rule.regex.test(input)) {
      addScore(rule.pref, rule.weight, rule.label);
    }
  }

  // 3. 収録方言（DEFAULT_DIALECT_WORDS）が文中に含まれるか照合
  //    ・「〜」で始まる語尾は文節末・文末でのみ一致させ、語中への誤爆（例：〜っち vs せっちゅう）を防ぐ
  //    ・5文字以上の文章では、誤爆しやすい一般2文字語を除外する
  if (typeof DEFAULT_DIALECT_WORDS !== "undefined") {
    for (const w of DEFAULT_DIALECT_WORDS) {
      const rawWord = String(w.word || "").trim();
      const isSuffix = /^[〜~～]/.test(rawWord);
      const clean = rawWord.replace(/^[〜~～]+/, "");
      if (clean.length < 2) continue;
      if (HOMOGRAPH_STANDARD_WORDS.has(clean)) continue;
      if (isSuffix) {
        const escaped = clean.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        const suffixRe = new RegExp(`${escaped}(?=[\\s、。！？!?,.]|$)`);
        if (suffixRe.test(input)) {
          const pts = clean.length >= 3 ? 16 : 9;
          addScore(w.prefecture, pts, rawWord, w.subArea || "");
        }
      } else {
        if (clean.length === 2 && input.length >= 5 && !UNAMBIGUOUS_TWO_CHAR_WORDS.has(clean)) {
          continue;
        }
        if (input.includes(clean)) {
          const pts = clean.length >= 3 ? 16 : 11;
          addScore(w.prefecture, pts, clean, w.subArea || "");
        }
      }
    }
  }

  // 4. 音の近さ・補助分析（analyzeDialectInput が使える場合）
  if (typeof analyzeDialectInput === "function") {
    const analysis = analyzeDialectInput(input);
    if (analysis && analysis.bestWord && analysis.bestWord.score >= 86) {
      const bw = analysis.bestWord.item;
      if (!HOMOGRAPH_STANDARD_WORDS.has(bw.word.replace(/^〜/, ""))) {
        const matchedPref =
          typeof PREFECTURES !== "undefined" &&
          PREFECTURES.find((p) => p.name === bw.prefecture);
        const targetPref = matchedPref
          ? matchedPref.name
          : DEFAULT_PREF_BY_REGION[bw.regionId];
        if (targetPref) {
          addScore(targetPref, 14, `${bw.word}（類似${analysis.bestWord.score}%）`, bw.subArea || "");
        }
      }
    }
  }

  const ranked = Object.entries(prefScores).sort((a, b) => b[1] - a[1]);
  if (ranked.length === 0 || ranked[0][1] < 14) {
    return {
      isStandard: true,
      detectedKey: "standard",
      detectedPrefecture: "標準語",
      detectedSubArea: "",
      regionId: "kanto",
      confidence: "高",
      reason: "方言特有の語彙や語尾が見つからないため、標準語（共通語）の文章と判定しました。",
      clues: [],
      engine: "local",
    };
  }

  const [topPref, topScore] = ranked[0];
  const matchedPrefObj =
    typeof PREFECTURES !== "undefined"
      ? PREFECTURES.find((p) => p.name === topPref)
      : null;
  const clues = prefClues[topPref] || [];
  const confidence = topScore >= 28 ? "高" : topScore >= 18 ? "中" : "低";

  return {
    isStandard: false,
    detectedKey: topPref,
    detectedPrefecture: topPref,
    detectedSubArea: prefSubAreas[topPref] || "",
    regionId: matchedPrefObj ? matchedPrefObj.regionId : getTranslateProfile(topPref).regionId,
    confidence,
    reason: `文中の「${clues.slice(0, 3).join("・")}」から ${topPref} の方言と判定しました。`,
    clues: clues.slice(0, 5),
    engine: "local",
  };
}

/* ============================================================
   無料 Gemini API ハイブリッド連携（Vercel / ブラウザ無料キー / 内蔵フォールバック）
   ============================================================ */

const FREE_GEMINI_MODELS = [
  "gemini-3.5-flash-lite",
  "gemini-3.5-flash",
];

function extractClientCandidateText(data) {
  const parts = data?.candidates?.[0]?.content?.parts;
  if (!Array.isArray(parts)) return "";
  const primary = parts
    .filter((p) => p && !p.thought && typeof p.text === "string")
    .map((p) => p.text)
    .join("")
    .trim();
  if (primary) return primary;
  return parts
    .filter((p) => p && typeof p.text === "string")
    .map((p) => p.text)
    .join("")
    .trim();
}

function stripClientJsonFence(rawText) {
  let cleaned = String(rawText || "").trim();
  if (cleaned.startsWith("```")) {
    cleaned = cleaned.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/i, "").trim();
  }
  return cleaned;
}

function parseClientJsonSafely(rawText) {
  const cleaned = stripClientJsonFence(rawText);
  try {
    return JSON.parse(cleaned);
  } catch {
    const s = cleaned.indexOf("{");
    const e = cleaned.lastIndexOf("}");
    if (s !== -1 && e > s) {
      return JSON.parse(cleaned.slice(s, e + 1));
    }
    throw new Error("AI応答のJSON解析に失敗しました。");
  }
}

const MAX_TRANSLATE_CACHE = 60;
const TRANSLATE_CACHE = new Map();

function buildTranslateCacheKey({
  input,
  sourceKey,
  targetKey,
  targetSubArea,
  intensity,
  mode,
}) {
  return JSON.stringify([mode, sourceKey, targetKey, targetSubArea || "all", intensity, input]);
}

function getCachedTranslate(key) {
  if (!TRANSLATE_CACHE.has(key)) return null;
  const val = TRANSLATE_CACHE.get(key);
  TRANSLATE_CACHE.delete(key);
  TRANSLATE_CACHE.set(key, val);
  return { ...val };
}

function setCachedTranslate(key, val) {
  if (TRANSLATE_CACHE.has(key)) {
    TRANSLATE_CACHE.delete(key);
  }
  TRANSLATE_CACHE.set(key, val);
  if (TRANSLATE_CACHE.size > MAX_TRANSLATE_CACHE) {
    const oldestKey = TRANSLATE_CACHE.keys().next().value;
    TRANSLATE_CACHE.delete(oldestKey);
  }
}

function collectTargetHints(targetKey, targetSubArea) {
  if (!targetKey || targetKey === "standard") return [];
  const hints = [];
  const prof = getTranslateProfile(targetKey);
  if (prof && Array.isArray(prof.sourceToStd)) {
    for (const [d, s] of prof.sourceToStd.slice(0, 3)) {
      hints.push(`${s}→${d}`);
    }
  }
  if (typeof DEFAULT_DIALECT_WORDS !== "undefined") {
    const words = DEFAULT_DIALECT_WORDS.filter((w) => w.prefecture === targetKey);
    const prioritized =
      targetSubArea && targetSubArea !== "all"
        ? [
            ...words.filter((w) => w.subArea === targetSubArea),
            ...words.filter((w) => w.subArea !== targetSubArea),
          ]
        : words;
    for (const w of prioritized.slice(0, 4)) {
      hints.push(`${w.word}(${w.meaning})`);
    }
  }
  if (
    targetSubArea &&
    targetSubArea !== "all" &&
    typeof PREFECTURE_SUBAREAS !== "undefined" &&
    typeof PREFECTURES !== "undefined"
  ) {
    const prefObj = PREFECTURES.find((p) => p.name === targetKey);
    const subObj = prefObj
      ? (PREFECTURE_SUBAREAS[prefObj.code] || []).find((s) => s.name === targetSubArea)
      : null;
    if (subObj) {
      hints.push(`${subObj.name}: ${subObj.note}`);
    }
  }
  return hints.slice(0, 8);
}

function buildBrowserAiPrompts(action, payload) {
  const text = String(payload.text || "").trim();
  if (action === "translate") {
    const isAutoSource =
      Boolean(payload.sourceAuto) ||
      String(payload.sourceLabel || "").includes("自動判定");
    const subAreaLine =
      payload.targetSubArea && payload.targetSubArea !== "all"
        ? `県内地区「${payload.targetSubArea}」の特徴を意識。`
        : "";
    const targetSubAreas = Array.isArray(payload.targetSubAreas)
      ? payload.targetSubAreas.slice(0, 6)
      : [];
    const subCompareListLine =
      targetSubAreas.length >= 2
        ? `また同県内の各地区（${targetSubAreas
            .map((s) => `${s.name}:${String(s.note || "").slice(0, 45)}`)
            .join(" / ")}）での言い回しの違いも subAreaComparisons に全地区分出力すること。`
        : "";
    const subCompareJsonLine =
      targetSubAreas.length >= 2
        ? ',"subAreaComparisons":[{"subArea":"上記の地区名","outputText":"その地区での自然な変換文","point":"違いの一言(25字以内)"}]'
        : "";
    const strengthLine =
      payload.intensity === "strong"
        ? "語彙・語尾・音変化を濃いめに表現（意味が読める範囲）。"
        : "会話として自然な範囲で変換。";
    const hintsLine =
      Array.isArray(payload.hints) && payload.hints.length > 0
        ? `語彙ヒント: ${payload.hints.slice(0, 8).join(" / ")}`
        : "";

    if (isAutoSource) {
      return {
        systemInstruction:
          "日本各地47都道府県・各地区の方言と標準語に精通した方言翻訳家。入力文の地域を自動判別しつつ指定地域へ自然に変換し、指定JSONのみを返すこと。",
        userPrompt: [
          `入力元: 自動判定（標準語またはいずれかの地域方言）`,
          `変換先: ${payload.targetLabel || "標準語"}`,
          subAreaLine,
          subCompareListLine,
          strengthLine,
          hintsLine,
          `文章: ${text}`,
          `出力JSON形式: {"outputText":"...","intermediateStandard":"...","detectedSourcePrefecture":"標準語または都道府県名","detectedSourceSubArea":"","detectedSourceRegionId":"hokkaido|tohoku|kanto|hokuriku|tokai_tosan|kansai|chugoku|shikoku|kyushu|ryukyu","detectedConfidence":"高|中|低","detectedReason":"1文の判定根拠","changes":[{"from":"...","to":"...","label":"..."}]${subCompareJsonLine},"explanation":"1文の解説"}`,
        ]
          .filter(Boolean)
          .join("\n"),
      };
    }

    return {
      systemInstruction:
        "日本各地47都道府県・各地区の方言に精通した専門家。入力文の意味や敬語度を保ち指定地域へ自然に変換し、指定JSONのみを返すこと。",
      userPrompt: [
        `入力元: ${payload.sourceLabel || "不明"}`,
        `変換先: ${payload.targetLabel || "標準語"}`,
        subAreaLine,
        subCompareListLine,
        strengthLine,
        hintsLine,
        `文章: ${text}`,
        `出力JSON形式: {"outputText":"...","intermediateStandard":"...","changes":[{"from":"...","to":"...","label":"..."}]${subCompareJsonLine},"explanation":"1文の解説"}`,
      ]
        .filter(Boolean)
        .join("\n"),
    };
  }
  if (action === "detect") {
    return {
      systemInstruction:
        "あなたは日本語方言の識別専門家です。文章が標準語かどの都道府県・地区の方言かを判定し、一般的な標準語文には isStandard: true を返し、指定JSONのみ返してください。",
      userPrompt: [
        `判定対象の文章: ${text}`,
        '出力JSON形式: {"isStandard":false,"detectedPrefecture":"標準語または都道府県名","detectedSubArea":"","regionId":"hokkaido|tohoku|kanto|hokuriku|tokai_tosan|kansai|chugoku|shikoku|kyushu|ryukyu","confidence":"高|中|低","reason":"...","clues":[]}',
      ].join("\n"),
    };
  }
  return {
    systemInstruction:
      "あなたは日本語方言の専門家です。調べたい方言やフレーズの意味・地域・語源ニュアンスを解説し、指定JSONのみ返してください。",
    userPrompt: [
      `調べたい表現: ${text}`,
      '出力JSON形式: {"standardTranslation":"...","regionId":"...","prefecture":"...","subArea":"","confidence":"高|中|低","explanation":"..."}',
    ].join("\n"),
  };
}

async function checkServerAiStatus() {
  if (
    typeof window === "undefined" ||
    !window.location ||
    !["http:", "https:"].includes(window.location.protocol)
  ) {
    return false;
  }
  try {
    const res = await fetch("/api/dialect-ai", { method: "GET" });
    if (!res.ok) return false;
    const json = await res.json();
    return Boolean(json && json.configured);
  } catch {
    return false;
  }
}

async function callGeminiDirectFromBrowser(action, payload, apiKey, signal = null) {
  const key = String(apiKey || "").trim();
  if (!key) throw new Error("Gemini APIキーが設定されていません。");

  const { systemInstruction, userPrompt } = buildBrowserAiPrompts(action, payload);
  let lastErrorMsg = "Gemini APIの呼び出しに失敗しました。";
  const attemptErrors = [];

  for (const model of FREE_GEMINI_MODELS) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
      model
    )}:generateContent?key=${encodeURIComponent(key)}`;

    const hasSubCompare =
      action === "translate" &&
      Array.isArray(payload?.targetSubAreas) &&
      payload.targetSubAreas.length >= 2;
    const generationConfig = {
      responseMimeType: "application/json",
      maxOutputTokens: hasSubCompare ? 760 : 450,
    };
    if (model.startsWith("gemini-3")) {
      generationConfig.thinkingConfig = { thinkingLevel: "MINIMAL" };
    }

    const fetchOpts = {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemInstruction }] },
        contents: [{ role: "user", parts: [{ text: userPrompt }] }],
        generationConfig,
      }),
    };
    if (signal) fetchOpts.signal = signal;

    const res = await fetch(url, fetchOpts);

    if (!res.ok) {
      let msg = `HTTP ${res.status}`;
      try {
        const errJson = await res.json();
        if (errJson?.error?.message) msg = errJson.error.message;
      } catch {
        // ignore
      }
      lastErrorMsg = msg;
      attemptErrors.push(`[${model}] ${msg}`);
      if ([404, 429, 503].includes(res.status)) continue;
      throw new Error(msg);
    }

    const data = await res.json();
    const rawText = extractClientCandidateText(data);
    if (!rawText) {
      lastErrorMsg = "AIから有効なテキスト応答が得られませんでした。";
      attemptErrors.push(`[${model}] ${lastErrorMsg}`);
      continue;
    }

    const parsed = parseClientJsonSafely(rawText);
    return { ...parsed, modelUsed: model, provider: "gemini-free-tier" };
  }

  throw new Error(attemptErrors.join(" / ") || lastErrorMsg);
}

async function invokeAiBackend({
  action,
  payload,
  serverConfigured,
  browserApiKey,
  signal = null,
}) {
  if (serverConfigured) {
    const fetchOpts = {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action, ...payload }),
    };
    if (signal) fetchOpts.signal = signal;
    const res = await fetch("/api/dialect-ai", fetchOpts);
    const json = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(json?.error || `HTTP ${res.status}`);
    }
    return { data: json, engine: "ai-server" };
  }

  if (browserApiKey && String(browserApiKey).trim()) {
    const json = await callGeminiDirectFromBrowser(
      action,
      payload,
      browserApiKey,
      signal
    );
    return { data: json, engine: "ai-browser" };
  }

  return null;
}

function buildAiDetectedSourceInfo(d, fallbackDetected) {
  if (!d) return fallbackDetected || null;
  const rawPref = String(d.detectedSourcePrefecture || "").trim();
  if (!rawPref && !d.detectedSourceRegionId) {
    return fallbackDetected || null;
  }
  const isStandard =
    rawPref === "標準語" || rawPref === "共通語" || rawPref === "standard";
  let matchedPrefName = "";
  if (!isStandard && typeof PREFECTURES !== "undefined" && rawPref) {
    const found = PREFECTURES.find(
      (p) =>
        p.name === rawPref ||
        p.shortName === rawPref ||
        rawPref.includes(p.shortName)
    );
    if (found) matchedPrefName = found.name;
  }
  const detectedKey = isStandard
    ? "standard"
    : matchedPrefName || fallbackDetected?.detectedKey || "standard";
  const prefObj =
    typeof PREFECTURES !== "undefined"
      ? PREFECTURES.find((p) => p.name === detectedKey)
      : null;

  return {
    isStandard: detectedKey === "standard",
    detectedKey,
    detectedPrefecture: detectedKey === "standard" ? "標準語" : detectedKey,
    detectedSubArea: String(d.detectedSourceSubArea || "").trim(),
    regionId:
      (prefObj && prefObj.regionId) ||
      d.detectedSourceRegionId ||
      fallbackDetected?.regionId ||
      "kanto",
    confidence: d.detectedConfidence || "高",
    reason: d.detectedReason || fallbackDetected?.reason || "",
    clues: fallbackDetected?.clues || [],
    engine: "ai",
  };
}

/**
 * ハイブリッド自動判定：AIが有効なら文脈から判定し、未設定・失敗時は内蔵エンジンへフォールバックします。
 */
async function detectDialectHybrid({
  text,
  serverConfigured,
  browserApiKey,
  signal = null,
}) {
  const input = String(text || "").trim();
  const localResult = autoDetectInputDialect(input);
  if (!input) return localResult;

  if (!serverConfigured && !String(browserApiKey || "").trim()) {
    return localResult;
  }

  try {
    const aiResp = await invokeAiBackend({
      action: "detect",
      payload: { text: input },
      serverConfigured,
      browserApiKey,
      signal,
    });
    if (!aiResp || !aiResp.data) return localResult;

    const d = aiResp.data;
    const isStandard = Boolean(d.isStandard) || d.detectedPrefecture === "標準語";
    let matchedPrefName = "";
    if (!isStandard && typeof PREFECTURES !== "undefined") {
      const rawPref = String(d.detectedPrefecture || "").trim();
      const found = PREFECTURES.find(
        (p) => p.name === rawPref || p.shortName === rawPref || rawPref.includes(p.shortName)
      );
      if (found) matchedPrefName = found.name;
    }

    const detectedKey = isStandard
      ? "standard"
      : matchedPrefName || localResult.detectedKey || "standard";

    const detectedPrefObj =
      typeof PREFECTURES !== "undefined"
        ? PREFECTURES.find((p) => p.name === detectedKey)
        : null;

    return {
      isStandard: detectedKey === "standard",
      detectedKey,
      detectedPrefecture: detectedKey === "standard" ? "標準語" : detectedKey,
      detectedSubArea: String(d.detectedSubArea || "").trim(),
      regionId:
        (detectedPrefObj && detectedPrefObj.regionId) ||
        d.regionId ||
        localResult.regionId,
      confidence: d.confidence || "高",
      reason: d.reason || localResult.reason,
      clues: Array.isArray(d.clues) ? d.clues : localResult.clues,
      engine: aiResp.engine,
      modelUsed: d.modelUsed || "",
    };
  } catch (err) {
    if (err?.name === "AbortError") throw err;
    return {
      ...localResult,
      aiNotice: `AI自動判定に失敗したため内蔵判定を使用しました（${err.message}）`,
    };
  }
}

function collectTargetSubAreasForAi(targetKey) {
  if (
    !targetKey ||
    targetKey === "standard" ||
    typeof PREFECTURES === "undefined" ||
    typeof PREFECTURE_SUBAREAS === "undefined"
  ) {
    return [];
  }
  const prefObj = PREFECTURES.find((p) => p.name === targetKey);
  if (!prefObj) return [];
  return (PREFECTURE_SUBAREAS[prefObj.code] || []).map((s) => ({
    name: s.name,
    shortName: s.shortName,
    note: String(s.note || "").slice(0, 60),
  }));
}

function mergeAiSubAreaComparisons(aiList, localList, activeSubArea = "all") {
  if (!Array.isArray(localList) || localList.length === 0) return [];
  const safeAiList = Array.isArray(aiList) ? aiList : [];
  return localList.map((loc) => {
    const matched = safeAiList.find((item) => {
      if (!item || typeof item !== "object") return false;
      const name = String(item.subArea || "").trim();
      return (
        name === loc.subArea ||
        name === loc.shortName ||
        (loc.shortName && name.includes(loc.shortName))
      );
    });
    return {
      ...loc,
      outputText:
        matched && String(matched.outputText || "").trim()
          ? String(matched.outputText).trim()
          : loc.outputText,
      point:
        matched && String(matched.point || "").trim()
          ? String(matched.point).trim()
          : loc.point,
      isSelected: activeSubArea === loc.subArea,
    };
  });
}

/**
 * ハイブリッド方言変換：AIが有効ならGemini無料枠で高速変換（自動判定＋県内全地区比較を1回で実行）し、
 * キャッシュ・最適化パラメータ・内蔵フォールバックで滞りなく応答します。
 */
async function translateDialectHybrid({
  text,
  sourceKey = "auto",
  targetKey,
  targetSubArea = "all",
  intensity = "natural",
  serverConfigured = false,
  browserApiKey = "",
  signal = null,
}) {
  const input = String(text || "").trim();
  const localResult = translateDialectText(
    input,
    sourceKey,
    targetKey,
    intensity,
    targetSubArea
  );
  if (!input) {
    return { ...localResult, engine: "local", targetSubArea };
  }

  if (
    sourceKey !== "auto" &&
    sourceKey === targetKey &&
    (!targetSubArea || targetSubArea === "all")
  ) {
    return { ...localResult, engine: "local", targetSubArea };
  }

  const hasAi = serverConfigured || Boolean(String(browserApiKey || "").trim());
  if (!hasAi) {
    return { ...localResult, engine: "local", targetSubArea };
  }

  const cacheKey = buildTranslateCacheKey({
    input,
    sourceKey,
    targetKey,
    targetSubArea,
    intensity,
    mode: serverConfigured ? "srv" : "brw",
  });
  const cached = getCachedTranslate(cacheKey);
  if (cached) {
    return cached;
  }

  try {
    const hints = collectTargetHints(targetKey, targetSubArea);
    const targetSubAreas = collectTargetSubAreasForAi(targetKey);
    const aiResp = await invokeAiBackend({
      action: "translate",
      payload: {
        text: input,
        sourceAuto: sourceKey === "auto",
        sourceLabel:
          sourceKey === "auto"
            ? "自動判定"
            : resolveLocationLabel(sourceKey),
        targetLabel: resolveLocationLabel(targetKey),
        targetSubArea,
        targetSubAreas,
        intensity,
        hints,
      },
      serverConfigured,
      browserApiKey,
      signal,
    });

    if (!aiResp || !aiResp.data || !aiResp.data.outputText) {
      return { ...localResult, engine: "local", targetSubArea };
    }

    const d = aiResp.data;
    let detectedSource = localResult.detectedSource;
    let effectiveSourceKey = localResult.effectiveSourceKey;
    let effectiveSourceLabel = localResult.effectiveSourceLabel;
    let sourceLabel = localResult.sourceLabel;

    if (sourceKey === "auto") {
      detectedSource = buildAiDetectedSourceInfo(d, localResult.detectedSource);
      if (detectedSource) {
        effectiveSourceKey = detectedSource.detectedKey || effectiveSourceKey;
        effectiveSourceLabel = resolveLocationLabel(effectiveSourceKey);
        sourceLabel = `自動判定（${effectiveSourceLabel}）`;
        detectedSource.engine = aiResp.engine;
      }
    }

    const mergedComparisons = mergeAiSubAreaComparisons(
      d.subAreaComparisons,
      localResult.subAreaComparisons,
      targetSubArea
    );

    const finalResult = {
      ...localResult,
      sourceLabel,
      effectiveSourceKey,
      effectiveSourceLabel,
      detectedSource,
      outputText: String(d.outputText).trim(),
      intermediateStandard: String(
        d.intermediateStandard || localResult.intermediateStandard || ""
      ).trim(),
      changes: Array.isArray(d.changes) ? d.changes : localResult.changes,
      explanation: String(d.explanation || "").trim(),
      targetSubArea,
      subAreaComparisons: mergedComparisons,
      engine: aiResp.engine,
      modelUsed: d.modelUsed || "",
    };

    setCachedTranslate(cacheKey, finalResult);
    return { ...finalResult };
  } catch (err) {
    if (err?.name === "AbortError") throw err;
    return {
      ...localResult,
      targetSubArea,
      engine: "local",
      aiNotice: `AI変換に接続できなかったため内蔵ルール変換を使用しました（${err.message}）`,
    };
  }
}

/**
 * 方言判定画面からのAI詳細解説リクエスト
 */
async function analyzeDialectWithAi({
  text,
  serverConfigured,
  browserApiKey,
  signal = null,
}) {
  const input = String(text || "").trim();
  if (!input) throw new Error("判定する言葉が入力されていません。");

  const aiResp = await invokeAiBackend({
    action: "analyze",
    payload: { text: input },
    serverConfigured,
    browserApiKey,
    signal,
  });

  if (!aiResp || !aiResp.data) {
    throw new Error("無料のGemini APIキーが設定されていません。");
  }
  return {
    ...aiResp.data,
    engine: aiResp.engine,
  };
}


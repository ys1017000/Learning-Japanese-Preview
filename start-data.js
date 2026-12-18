/* 🌱 はじめの一歩（v116）：N5 の 前 の 4ステップ。ひらがな → かず・あいさつ → ことば → みじかい 文
   日本語 は [ひらがな（スペース 区切り）, ローマ字, 漢字（{漢字|よみ} の 書き方）]。英語 は 平易 に。
   すすみ は 設定（cj_prefs の startDone）に 入れる。バックアップ の 形 は 変えない */
(function () {
  // ① ひらがな：行 ごと（[かな, ローマ字]）
  const KANA_ROWS = [
    [['あ', 'a'], ['い', 'i'], ['う', 'u'], ['え', 'e'], ['お', 'o']],
    [['か', 'ka'], ['き', 'ki'], ['く', 'ku'], ['け', 'ke'], ['こ', 'ko']],
    [['さ', 'sa'], ['し', 'shi'], ['す', 'su'], ['せ', 'se'], ['そ', 'so']],
    [['た', 'ta'], ['ち', 'chi'], ['つ', 'tsu'], ['て', 'te'], ['と', 'to']],
    [['な', 'na'], ['に', 'ni'], ['ぬ', 'nu'], ['ね', 'ne'], ['の', 'no']],
    [['は', 'ha'], ['ひ', 'hi'], ['ふ', 'fu'], ['へ', 'he'], ['ほ', 'ho']],
    [['ま', 'ma'], ['み', 'mi'], ['む', 'mu'], ['め', 'me'], ['も', 'mo']],
    [['や', 'ya'], null, ['ゆ', 'yu'], null, ['よ', 'yo']],
    [['ら', 'ra'], ['り', 'ri'], ['る', 'ru'], ['れ', 're'], ['ろ', 'ro']],
    [['わ', 'wa'], null, null, null, ['を', 'o (wo)']],
    [['ん', 'n'], null, null, null, null]
  ];
  // てんてん・まる（゛゜）
  const KANA_DAKU = [
    [['が', 'ga'], ['ぎ', 'gi'], ['ぐ', 'gu'], ['げ', 'ge'], ['ご', 'go']],
    [['ざ', 'za'], ['じ', 'ji'], ['ず', 'zu'], ['ぜ', 'ze'], ['ぞ', 'zo']],
    [['だ', 'da'], ['ぢ', 'ji'], ['づ', 'zu'], ['で', 'de'], ['ど', 'do']],
    [['ば', 'ba'], ['び', 'bi'], ['ぶ', 'bu'], ['べ', 'be'], ['ぼ', 'bo']],
    [['ぱ', 'pa'], ['ぴ', 'pi'], ['ぷ', 'pu'], ['ぺ', 'pe'], ['ぽ', 'po']]
  ];

  // ② かず と あいさつ：[ひらがな, ローマ字, 漢字, 英語]
  const NUMBERS = [
    ['いち', 'ichi', '{一|いち}', '1'], ['に', 'ni', '{二|に}', '2'], ['さん', 'san', '{三|さん}', '3'], ['よん', 'yon', '{四|よん}', '4 (also し shi)'],
    ['ご', 'go', '{五|ご}', '5'], ['ろく', 'roku', '{六|ろく}', '6'], ['なな', 'nana', '{七|なな}', '7 (also しち shichi)'], ['はち', 'hachi', '{八|はち}', '8'],
    ['きゅう', 'kyuu', '{九|きゅう}', '9 (also く ku)'], ['じゅう', 'juu', '{十|じゅう}', '10'], ['ひゃく', 'hyaku', '{百|ひゃく}', '100'], ['せん', 'sen', '{千|せん}', '1,000']
  ];
  const GREETINGS = [
    ['おはよう', 'ohayou', 'おはよう', 'Good morning (casual)'],
    ['こんにちは', 'konnichiwa', 'こんにちは', 'Hello / Good afternoon'],
    ['こんばんは', 'konbanwa', 'こんばんは', 'Good evening'],
    ['ありがとう', 'arigatou', 'ありがとう', 'Thank you (casual)'],
    ['すみません', 'sumimasen', 'すみません', 'Excuse me / Sorry'],
    ['はい', 'hai', 'はい', 'Yes'],
    ['いいえ', 'iie', 'いいえ', 'No'],
    ['おやすみ', 'oyasumi', 'おやすみ', 'Good night (casual)'],
    ['じゃあ ね', 'jaa ne', 'じゃあね', 'See you! / Bye (casual)'],
    ['いただきます', 'itadakimasu', 'いただきます', 'Said before eating'],
    ['ごちそうさま', 'gochisousama', 'ごちそうさま', 'Said after eating (thanks for the food)'],
    ['よろしく', 'yoroshiku', 'よろしく', 'Nice to meet you / Thanks in advance (casual)']
  ];

  // ③ よく つかう ことば
  const WORDS = [
    ['みず', 'mizu', '{水|みず}', 'water'], ['おちゃ', 'ocha', 'お{茶|ちゃ}', 'tea'], ['ごはん', 'gohan', 'ごはん', 'rice / a meal'],
    ['パン', 'pan', 'パン', 'bread'], ['ねこ', 'neko', '{猫|ねこ}', 'cat'], ['いぬ', 'inu', '{犬|いぬ}', 'dog'],
    ['ひと', 'hito', '{人|ひと}', 'person'], ['ともだち', 'tomodachi', '{友|とも}だち', 'friend'], ['いえ', 'ie', '{家|いえ}', 'house / home'],
    ['えき', 'eki', '{駅|えき}', 'station'], ['がっこう', 'gakkou', '{学校|がっこう}', 'school'], ['しごと', 'shigoto', '{仕事|しごと}', 'work / job'],
    ['あさ', 'asa', '{朝|あさ}', 'morning'], ['ひる', 'hiru', '{昼|ひる}', 'noon / daytime'], ['よる', 'yoru', '{夜|よる}', 'night'],
    ['きょう', 'kyou', '{今日|きょう}', 'today'], ['あした', 'ashita', '{明日|あした}', 'tomorrow'], ['きのう', 'kinou', '{昨日|きのう}', 'yesterday'],
    ['おいしい', 'oishii', 'おいしい', 'tasty'], ['たのしい', 'tanoshii', '{楽|たの}しい', 'fun'], ['おおきい', 'ookii', '{大|おお}きい', 'big'],
    ['ちいさい', 'chiisai', '{小|ちい}さい', 'small'], ['いく', 'iku', '{行|い}く', 'to go'], ['たべる', 'taberu', '{食|た}べる', 'to eat']
  ];

  // ④ みじかい 文：c = ふつう（ともだち）、p = ていねい。同じ なら 片方 だけ
  const SENTENCES = [
    { en: 'Water, please.', c: ['みず ちょうだい', 'mizu choudai', '{水|みず}ちょうだい'], p: ['みず を ください', 'mizu o kudasai', '{水|みず}をください'] },
    { en: 'What is this?', c: ['これ なに？', 'kore nani?', 'これ{何|なに}？'], p: ['これ は なん です か？', 'kore wa nan desu ka?', 'これは{何|なん}ですか？'] },
    { en: 'It\'s tasty!', c: ['おいしい！', 'oishii!', 'おいしい！'], p: ['おいしい です！', 'oishii desu!', 'おいしいです！'] },
    { en: 'Where is the toilet?', c: ['トイレ どこ？', 'toire doko?', 'トイレどこ？'], p: ['トイレ は どこ です か？', 'toire wa doko desu ka?', 'トイレはどこですか？'] },
    { en: 'What time is it now?', c: ['いま なんじ？', 'ima nanji?', '{今|いま}{何時|なんじ}？'], p: ['いま なんじ です か？', 'ima nanji desu ka?', '{今|いま}{何時|なんじ}ですか？'] },
    { en: 'I\'m Anna.', c: ['アンナ だよ', 'anna da yo', 'アンナだよ'], p: ['アンナ です', 'anna desu', 'アンナです'] },
    { en: 'Japanese is difficult.', c: ['にほんご むずかしい', 'nihongo muzukashii', '{日本語|にほんご}{難|むずか}しい'], p: ['にほんご は むずかしい です', 'nihongo wa muzukashii desu', '{日本語|にほんご}は{難|むずか}しいです'] },
    { en: 'See you tomorrow!', c: ['また あした！', 'mata ashita!', 'また{明日|あした}！'], p: ['また あした！', 'mata ashita!', 'また{明日|あした}！'] },
    { en: 'Let\'s go together!', c: ['いっしょに いこう！', 'issho ni ikou!', '{一緒|いっしょ}に{行|い}こう！'], p: ['いっしょに いきましょう！', 'issho ni ikimashou!', '{一緒|いっしょ}に{行|い}きましょう！'] },
    { en: 'I like cats.', c: ['ねこ が すき', 'neko ga suki', '{猫|ねこ}が{好|す}き'], p: ['ねこ が すき です', 'neko ga suki desu', '{猫|ねこ}が{好|す}きです'] },
    { en: 'I don\'t understand.', c: ['わからない', 'wakaranai', 'わからない'], p: ['わかりません', 'wakarimasen', 'わかりません'] },
    { en: 'Please say it again.', c: ['もう いっかい いって', 'mou ikkai itte', 'もう{一回|いっかい}{言|い}って'], p: ['もう いちど いって ください', 'mou ichido itte kudasai', 'もう{一度|いちど}{言|い}ってください'] }
  ];

  const STEPS = [
    { n: 1, icon: '🔤', key: 'kana' },
    { n: 2, icon: '🔢', key: 'basic' },
    { n: 3, icon: '📝', key: 'words' },
    { n: 4, icon: '💬', key: 'sent' }
  ];
  window.CJ_START = { KANA_ROWS, KANA_DAKU, NUMBERS, GREETINGS, WORDS, SENTENCES, STEPS, PASS: 0.8 };
})();

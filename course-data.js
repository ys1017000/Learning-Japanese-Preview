/* 📚 コース（v117）：ユニット → レッスン。1 から じゅんばん に 日本語 を 学ぶ
   ・かな の レッスン：k = [[文字, ローマ字], ...]
   ・ことば の レッスン：w = [[ひらがな（スペース 区切り）, ローマ字, 漢字（{漢字|よみ}）, 英語], ...]
   ・レッスン の 最後 に まとめ テスト（コード が 自動 で 足す）
   ・きろく は cj_data.course['u1.l2'] = { s: ★, d: 日付 }。この ファイル の id は かえない こと（かえる と 記録 が つながらない） */
(function () {
  const K = s => s.trim().split(/\s+/).map(x => x.split(':'));   // 'あ:a い:i' → [['あ','a'], ...]

  const UNITS = [
    { id: 'u1', icon: '🔤', t: 'Hiragana', tJa: 'ひらがな', d: 'The basic Japanese letters. One letter = one sound.', dJa: 'にほんご の きほん の もじ。 1もじ が 1つ の おと。', lessons: [
      { id: 'l1', t: 'あ か', tJa: 'あ・か', k: K('あ:a い:i う:u え:e お:o か:ka き:ki く:ku け:ke こ:ko') },
      { id: 'l2', t: 'さ た', tJa: 'さ・た', k: K('さ:sa し:shi す:su せ:se そ:so た:ta ち:chi つ:tsu て:te と:to') },
      { id: 'l3', t: 'な は', tJa: 'な・は', k: K('な:na に:ni ぬ:nu ね:ne の:no は:ha ひ:hi ふ:fu へ:he ほ:ho') },
      { id: 'l4', t: 'ま や ら わ ん', tJa: 'ま・や・ら・わ・ん', k: K('ま:ma み:mi む:mu め:me も:mo や:ya ゆ:yu よ:yo ら:ra り:ri る:ru れ:re ろ:ro わ:wa を:wo ん:n') },
      { id: 'l5', t: '゛ ゜ (ga, pa…)', tJa: '゛と゜', k: K('が:ga ぎ:gi ぐ:gu げ:ge ご:go ざ:za じ:ji ず:zu ぜ:ze ぞ:zo だ:da で:de ど:do ば:ba び:bi ぶ:bu べ:be ぼ:bo ぱ:pa ぴ:pi ぷ:pu ぺ:pe ぽ:po') },
      { id: 'l6', t: 'きゃ っ ー', tJa: 'きゃ・っ', k: K('きゃ:kya きゅ:kyu きょ:kyo しゃ:sha しゅ:shu しょ:sho ちゃ:cha ちゅ:chu ちょ:cho にゃ:nya りょ:ryo じゃ:ja'), w: [
        ['きって', 'kitte', '{切手|きって}', 'stamp'], ['ちょっと', 'chotto', 'ちょっと', 'a little'], ['がっこう', 'gakkou', '{学校|がっこう}', 'school'], ['おちゃ', 'ocha', 'お{茶|ちゃ}', 'tea']
      ] }
    ] },
    { id: 'u2', icon: '🅰️', t: 'Katakana', tJa: 'カタカナ', d: 'Letters for words from other languages, like コーヒー (coffee).', dJa: 'ほか の くに から きた ことば の もじ。 たとえば コーヒー。', lessons: [
      { id: 'l1', t: 'ア カ', tJa: 'ア・カ', k: K('ア:a イ:i ウ:u エ:e オ:o カ:ka キ:ki ク:ku ケ:ke コ:ko') },
      { id: 'l2', t: 'サ タ', tJa: 'サ・タ', k: K('サ:sa シ:shi ス:su セ:se ソ:so タ:ta チ:chi ツ:tsu テ:te ト:to') },
      { id: 'l3', t: 'ナ ハ', tJa: 'ナ・ハ', k: K('ナ:na ニ:ni ヌ:nu ネ:ne ノ:no ハ:ha ヒ:hi フ:fu ヘ:he ホ:ho') },
      { id: 'l4', t: 'マ ヤ ラ ワ ン', tJa: 'マ・ヤ・ラ・ワ・ン', k: K('マ:ma ミ:mi ム:mu メ:me モ:mo ヤ:ya ユ:yu ヨ:yo ラ:ra リ:ri ル:ru レ:re ロ:ro ワ:wa ン:n') },
      { id: 'l5', t: 'Katakana words', tJa: 'カタカナ の ことば', w: [
        ['コーヒー', 'koohii', 'コーヒー', 'coffee'], ['ケーキ', 'keeki', 'ケーキ', 'cake'], ['テレビ', 'terebi', 'テレビ', 'TV'], ['カメラ', 'kamera', 'カメラ', 'camera'],
        ['ホテル', 'hoteru', 'ホテル', 'hotel'], ['タクシー', 'takushii', 'タクシー', 'taxi'], ['バス', 'basu', 'バス', 'bus'], ['トイレ', 'toire', 'トイレ', 'toilet'],
        ['ジュース', 'juusu', 'ジュース', 'juice'], ['アイス', 'aisu', 'アイス', 'ice cream'], ['ゲーム', 'geemu', 'ゲーム', 'game'], ['パン', 'pan', 'パン', 'bread']
      ] }
    ] },
    { id: 'u3', icon: '👋', t: 'Greetings', tJa: 'あいさつ', d: 'Hello, thank you, sorry — the words you use every day.', dJa: 'こんにちは・ありがとう・ごめん。 まいにち つかう ことば。', lessons: [
      { id: 'l1', t: 'Hello & bye', tJa: 'こんにちは・バイバイ', w: [
        ['おはよう', 'ohayou', 'おはよう', 'good morning (casual)'], ['おはよう ございます', 'ohayou gozaimasu', 'おはようございます', 'good morning (polite)'],
        ['こんにちは', 'konnichiwa', 'こんにちは', 'hello'], ['こんばんは', 'konbanwa', 'こんばんは', 'good evening'],
        ['さようなら', 'sayounara', 'さようなら', 'goodbye'], ['じゃあ ね', 'jaa ne', 'じゃあね', 'see you (casual)'], ['また ね', 'mata ne', 'またね', 'see you again'], ['おやすみ', 'oyasumi', 'おやすみ', 'good night (casual)']
      ] },
      { id: 'l2', t: 'Thanks & sorry', tJa: 'ありがとう・ごめん', w: [
        ['ありがとう', 'arigatou', 'ありがとう', 'thank you (casual)'], ['ありがとう ございます', 'arigatou gozaimasu', 'ありがとうございます', 'thank you (polite)'],
        ['ごめん', 'gomen', 'ごめん', 'sorry (casual)'], ['ごめんなさい', 'gomennasai', 'ごめんなさい', 'I\'m sorry'], ['すみません', 'sumimasen', 'すみません', 'excuse me / sorry'],
        ['だいじょうぶ', 'daijoubu', '{大丈夫|だいじょうぶ}', 'it\'s OK / are you OK?'], ['いいえ', 'iie', 'いいえ', 'no / not at all'], ['はい', 'hai', 'はい', 'yes']
      ] },
      { id: 'l3', t: 'Meeting people', tJa: 'はじめまして', w: [
        ['はじめまして', 'hajimemashite', 'はじめまして', 'nice to meet you (first time)'], ['よろしく', 'yoroshiku', 'よろしく', 'nice to meet you (casual)'],
        ['よろしく おねがいします', 'yoroshiku onegaishimasu', 'よろしくお{願|ねが}いします', 'nice to meet you (polite)'], ['おなまえ は？', 'onamae wa?', 'お{名前|なまえ}は？', 'what\'s your name?'],
        ['わたし は アンナ です', 'watashi wa anna desu', '{私|わたし}はアンナです', 'I\'m Anna'], ['ドイツ から きました', 'doitsu kara kimashita', 'ドイツから{来|き}ました', 'I came from Germany']
      ] },
      { id: 'l4', t: 'Home & meals', tJa: 'いえ と ごはん', w: [
        ['いってきます', 'ittekimasu', '{行|い}ってきます', 'I\'m leaving (said at home)'], ['いってらっしゃい', 'itterasshai', '{行|い}ってらっしゃい', 'have a good day (to someone leaving)'],
        ['ただいま', 'tadaima', 'ただいま', 'I\'m home'], ['おかえり', 'okaeri', 'おかえり', 'welcome home'],
        ['いただきます', 'itadakimasu', 'いただきます', 'said before eating'], ['ごちそうさま', 'gochisousama', 'ごちそうさま', 'said after eating']
      ] }
    ] },
    { id: 'u4', icon: '🔢', t: 'Numbers', tJa: 'かず', d: 'Count, pay and tell the time.', dJa: 'かぞえる・おかね・じかん。', lessons: [
      { id: 'l1', t: '1 – 10', tJa: '1〜10', w: [
        ['いち', 'ichi', '{一|いち}', 'one (1)'], ['に', 'ni', '{二|に}', 'two (2)'], ['さん', 'san', '{三|さん}', 'three (3)'], ['よん', 'yon', '{四|よん}', 'four (4)'], ['ご', 'go', '{五|ご}', 'five (5)'],
        ['ろく', 'roku', '{六|ろく}', 'six (6)'], ['なな', 'nana', '{七|なな}', 'seven (7)'], ['はち', 'hachi', '{八|はち}', 'eight (8)'], ['きゅう', 'kyuu', '{九|きゅう}', 'nine (9)'], ['じゅう', 'juu', '{十|じゅう}', 'ten (10)']
      ] },
      { id: 'l2', t: '11 – 1000', tJa: '11〜1000', w: [
        ['じゅういち', 'juuichi', '{十一|じゅういち}', 'eleven (11)'], ['にじゅう', 'nijuu', '{二十|にじゅう}', 'twenty (20)'], ['さんじゅうご', 'sanjuugo', '{三十五|さんじゅうご}', 'thirty-five (35)'],
        ['ひゃく', 'hyaku', '{百|ひゃく}', 'hundred (100)'], ['さんびゃく', 'sanbyaku', '{三百|さんびゃく}', 'three hundred (300)'], ['せん', 'sen', '{千|せん}', 'thousand (1,000)'], ['ゼロ', 'zero', 'ゼロ', 'zero (0)']
      ] },
      { id: 'l3', t: 'Money', tJa: 'おかね', w: [
        ['えん', 'en', '{円|えん}', 'yen'], ['ひゃく えん', 'hyaku en', '{百円|ひゃくえん}', '100 yen'], ['せん えん', 'sen en', '{千円|せんえん}', '1,000 yen'], ['いちまん えん', 'ichiman en', '{一万円|いちまんえん}', '10,000 yen'],
        ['いくら？', 'ikura?', 'いくら？', 'how much?'], ['たかい', 'takai', '{高|たか}い', 'expensive'], ['やすい', 'yasui', '{安|やす}い', 'cheap']
      ] },
      { id: 'l4', t: 'Time', tJa: 'じかん', w: [
        ['いちじ', 'ichiji', '{一時|いちじ}', '1 o\'clock'], ['よじ', 'yoji', '{四時|よじ}', '4 o\'clock'], ['くじ', 'kuji', '{九時|くじ}', '9 o\'clock'], ['じゅうにじ', 'juuniji', '{十二時|じゅうにじ}', '12 o\'clock'],
        ['はん', 'han', '{半|はん}', 'half past'], ['ごふん', 'gofun', '{五分|ごふん}', '5 minutes'], ['じゅっぷん', 'juppun', '{十分|じゅっぷん}', '10 minutes'], ['なんじ？', 'nanji?', '{何時|なんじ}？', 'what time?']
      ] }
    ] },
    { id: 'u5', icon: '👨‍👩‍👧', t: 'People & family', tJa: 'ひと と かぞく', d: 'Me, you, friends and family.', dJa: 'わたし・あなた・ともだち・かぞく。', lessons: [
      { id: 'l1', t: 'People', tJa: 'ひと', w: [
        ['わたし', 'watashi', '{私|わたし}', 'I / me'], ['あなた', 'anata', 'あなた', 'you'], ['ひと', 'hito', '{人|ひと}', 'person'], ['ともだち', 'tomodachi', '{友|とも}だち', 'friend'],
        ['おとこ の ひと', 'otoko no hito', '{男|おとこ}の{人|ひと}', 'man'], ['おんな の ひと', 'onna no hito', '{女|おんな}の{人|ひと}', 'woman'], ['こども', 'kodomo', '{子|こ}ども', 'child'],
        ['おとな', 'otona', '{大人|おとな}', 'adult'], ['あかちゃん', 'akachan', '{赤|あか}ちゃん', 'baby'], ['おとこ の こ', 'otoko no ko', '{男|おとこ}の{子|こ}', 'boy'], ['おんな の こ', 'onna no ko', '{女|おんな}の{子|こ}', 'girl']
      ] },
      { id: 'l2', t: 'Family', tJa: 'かぞく', w: [
        ['かぞく', 'kazoku', '{家族|かぞく}', 'family'], ['おとうさん', 'otousan', 'お{父|とう}さん', 'father'], ['おかあさん', 'okaasan', 'お{母|かあ}さん', 'mother'],
        ['おにいさん', 'oniisan', 'お{兄|にい}さん', 'older brother'], ['おねえさん', 'oneesan', 'お{姉|ねえ}さん', 'older sister'], ['おとうと', 'otouto', '{弟|おとうと}', 'younger brother'],
        ['いもうと', 'imouto', '{妹|いもうと}', 'younger sister'], ['おじいさん', 'ojiisan', 'おじいさん', 'grandfather'], ['おばあさん', 'obaasan', 'おばあさん', 'grandmother']
      ] },
      { id: 'l3', t: 'School & work', tJa: 'がっこう と しごと', w: [
        ['せんせい', 'sensei', '{先生|せんせい}', 'teacher'], ['がくせい', 'gakusei', '{学生|がくせい}', 'student'], ['かいしゃいん', 'kaishain', '{会社員|かいしゃいん}', 'office worker'],
        ['いしゃ', 'isha', '{医者|いしゃ}', 'doctor'], ['てんいん', 'ten-in', '{店員|てんいん}', 'shop staff'], ['しごと', 'shigoto', '{仕事|しごと}', 'work / job']
      ] }
    ] }
  ];
  window.CJ_COURSE = { UNITS, PASS: 0.8 };
})();

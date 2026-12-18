/* 🧱 きほん（つまずきやすい ところ）のデータ。説明 は 英語＋ ひらがな。
   例文 は [ひらがな, ローマ字, 英語, 漢字の書き方]。PARTICLE_Q と SOUNDS は クイズ（quiz.html）でも つかう */
(function () {
  const SECTIONS = [
    { id: 'particles', icon: '🧷', title: 'Particles: は が を に で と も', titleJa: 'じょし：は が を に で と も',
      intro: 'Particles are small words after a noun. They show its job in the sentence. Most learners mix up は/が and に/で — that\'s normal!',
      introJa: 'じょし は めいし の うしろ の ちいさい ことば。ぶん の なか の やくわり を あらわします。は／が、に／で は みんな まよう ので だいじょうぶ！',
      rows: [
        ['は (wa)', 'The topic: "As for ~". Use it for what you are talking about.', 'わたし は アンナ です', 'watashi wa anna desu', 'I am Anna.', 'わたしはアンナです'],
        ['が', 'The subject — new info, or after question words (だれ が？). Also with すき／ほしい／わかる.', 'ねこ が すき', 'neko ga suki', 'I like cats.', '{猫|ねこ}が{好|す}き'],
        ['を (o)', 'The object: what you eat, see, do.', 'パスタ を たべる', 'pasuta o taberu', 'I eat pasta.', 'パスタを{食|た}べる'],
        ['に', 'A point: time (6じ に), place you go to / are at (いる・ある), person you meet or give to.', 'ろくじ に おきた', 'rokuji ni okita', 'I got up at six.', '{六時|ろくじ}に{起|お}きた'],
        ['で', 'Where an action happens, or "by / with" (train, phone).', 'カフェ で べんきょう する', 'kafe de benkyou suru', 'I study at a café.', 'カフェで{勉強|べんきょう}する'],
        ['と', '"and" (between nouns) or "with" someone.', 'ともだち と えいが を みた', 'tomodachi to eiga o mita', 'I watched a movie with a friend.', '{友|とも}だちと{映画|えいが}を{見|み}た'],
        ['も', '"also / too". It replaces は, が, を.', 'わたし も いきたい', 'watashi mo ikitai', 'I want to go too.', 'わたしも{行|い}きたい']
      ],
      tips: [
        ['は vs が: は = "talking about…", が = "it is THIS one". Question words always take が: だれ が きた？ (Who came?). The answer too: たなか さん が きた.', 'は ＝ 「〜について いうと」、が ＝ 「これ が」。だれ・なに など の あと は いつも が：「だれ が きた？」→「たなか さん が きた」。'],
        ['に vs で: に = where something IS or GOES (えき に いる), で = where something HAPPENS (えき で まつ).', 'に ＝ ある・いる・いく ばしょ（えき に いる）、で ＝ なにか を する ばしょ（えき で まつ）。'],
        ['In casual talk, は and を are often dropped: パスタ たべる？ ／ これ なに？', 'ふつう の かいわ では、は と を は よく はぶきます：「パスタ たべる？」「これ なに？」']
      ] },
    { id: 'verbs', icon: '🔧', title: 'Verb types: る-verbs, う-verbs, する／くる', titleJa: 'どうし の しゅるい：る・う・する／くる',
      intro: 'Every verb belongs to one of three groups. The group tells you how to change it (polite, て, ない, past).',
      introJa: 'どうし は 3つ の グループ。グループ で かわりかた（ていねい・て・ない・かこ）が きまります。',
      table: { head: ['', 'dictionary', 'polite', 'て', 'ない', 'past'], rows: [
        ['る-verb', 'たべる', 'たべます', 'たべて', 'たべない', 'たべた'],
        ['る-verb', 'みる', 'みます', 'みて', 'みない', 'みた'],
        ['う-verb', 'のむ', 'のみます', 'のんで', 'のまない', 'のんだ'],
        ['う-verb', 'いく', 'いきます', 'いって ⚠️', 'いかない', 'いった'],
        ['う-verb', 'かう', 'かいます', 'かって', 'かわない ⚠️', 'かった'],
        ['う-verb', 'かえる', 'かえります', 'かえって', 'かえらない', 'かえった'],
        ['irregular', 'する', 'します', 'して', 'しない', 'した'],
        ['irregular', 'くる', 'きます', 'きて', 'こない', 'きた']
      ] },
      tips: [
        ['る-verbs: drop る and add the ending (たべる → たべ + ます / て / ない / た). Most end in -iru or -eru.', 'る どうし：る を とって つける（たべる → たべます／たべて／たべない／たべた）。'],
        ['う-verbs: the last sound changes (のむ → のみます, のんで). Some look like る-verbs but are う-verbs: かえる (go home), はいる, しる.', 'う どうし：さいご の おと が かわる（のむ → のみます、のんで）。かえる・はいる・しる は う どうし！'],
        ['Only 2 irregular verbs: する and くる. Many verbs are "noun + する": べんきょう する, りょうり する.', 'とくべつ な の は する と くる だけ。「めいし ＋ する」 が たくさん：べんきょう する、りょうり する。']
      ] },
    { id: 'shortcuts', icon: '💨', title: 'Casual shortcuts: てる・ちゃう・じゃん', titleJa: 'はなしことば の みじかい かたち',
      intro: 'In real conversation, Japanese people shorten words. Textbooks don\'t teach these much, but you hear them all the time.',
      introJa: 'ほんとう の かいわ では、ことば を みじかく します。きょうかしょ には あまり ない けど、いつも きこえます。',
      rows: [
        ['〜ている → 〜てる', 'is ~ing / has ~ed', 'いま なに してる？', 'ima nani shiteru?', 'What are you doing now?', '{今|いま}{何|なに}してる？'],
        ['〜てしまう → 〜ちゃう', 'end up ~ / completely (often regret)', 'ぜんぶ たべちゃった', 'zenbu tabechatta', 'I ate it all (oops).', '{全部|ぜんぶ}{食|た}べちゃった'],
        ['〜ではない → 〜じゃない', 'is not', 'それ、 わたし の じゃない', 'sore, watashi no janai', 'That\'s not mine.', 'それ、わたしのじゃない'],
        ['〜のだ → 〜んだ', 'explaining / feeling', 'あした やすみ なんだ', 'ashita yasumi nanda', 'I\'m off tomorrow, you know.', '{明日|あした}{休|やす}みなんだ'],
        ['〜という → 〜って', '"(someone) said / called"', 'あした あめ だって', 'ashita ame datte', 'They say it\'ll rain tomorrow.', '{明日|あした}{雨|あめ}だって'],
        ['〜ておく → 〜とく', 'do ~ in advance', 'よやく しとく ね', 'yoyaku shitoku ne', 'I\'ll make a reservation (beforehand).', '{予約|よやく}しとくね'],
        ['〜なければ → 〜なきゃ', 'have to', 'もう かえらなきゃ', 'mou kaeranakya', 'I have to go home now.', 'もう{帰|かえ}らなきゃ'],
        ['じゃん', '"isn\'t it? / you see!"', 'いい じゃん！', 'ii jan!', 'That\'s nice!', 'いいじゃん！']
      ] },
    { id: 'slang', icon: '🔥', title: 'Slang with friends: マジ・ガチ・めっちゃ', titleJa: 'ともだち と の スラング：マジ・ガチ・めっちゃ',
      intro: 'Young people use these with close friends all the time. Use them only with friends — never at work, in shops, or with people you just met.',
      introJa: 'わかい ひと が なかよし の ともだち と いつも つかう ことば。ともだち だけ に つかおう。しごと・おみせ・はじめて の ひと には つかわない。',
      rows: [
        ['マジ（で）', '"for real / seriously" = ほんとう（に）', 'マジ で？', 'maji de?', 'Really?', 'マジで？'],
        ['ガチ（で）', 'same as マジ — "seriously / totally"', 'ガチ で たのしかった！', 'gachi de tanoshikatta!', 'It was seriously fun!', 'ガチで{楽|たの}しかった！'],
        ['めっちゃ', '"so / really" = とても・すごく', 'めっちゃ おいしい！', 'meccha oishii!', 'It\'s so good!', 'めっちゃおいしい！'],
        ['ちょー（超）', '"super ~"', 'ちょー かわいい！', 'choo kawaii!', 'Super cute!', '{超|ちょー}かわいい！'],
        ['やばい・やば', 'good OR bad surprise: "wow!" / "oh no!"', 'やば、 きれい すぎ！', 'yaba, kirei sugi!', 'Wow, it\'s so beautiful!', 'やば、きれいすぎ！'],
        ['うまい・うまっ', '= おいしい (casual)', 'うまっ！', 'uma!', 'Yum!', 'うまっ！'],
        ['〜っ！（さむっ・やすっ）', 'cut an い-adjective short for a quick reaction', 'さむっ！', 'samu!', 'So cold!', '{寒|さむ}っ！'],
        ['〜すぎ', '"too ~ / so ~" (strong feeling)', 'かわいすぎ！', 'kawaisugi!', 'Too cute!', 'かわいすぎ！'],
        ['それ な', '"exactly! / so true!"', 'それ な！', 'sore na!', 'So true!', 'それな！'],
        ['りょ・おつ・ごち', 'short りょうかい／おつかれ／ごちそうさま (mostly in messages)', 'りょ！', 'ryo!', 'Got it!', 'りょ！'],
        ['よゆう', '"easy / no problem at all"', 'ぜんぜん よゆう！', 'zenzen yoyuu!', 'No problem at all!', '{全然|ぜんぜん}{余裕|よゆう}！'],
        ['ビビる', 'to get scared', 'え、 ビビってる？', 'e, bibitteru?', 'Wait, are you scared?', 'え、ビビってる？'],
        ['〜っしょ', '= でしょ "right? / probably"', 'いける っしょ！', 'ikeru ssho!', 'We can do it, right?', 'いけるっしょ！'],
        ['〜は（派）', '"team ~ / I\'m a ~ person"', 'わたし は パスタ は！', 'watashi wa pasuta ha!', 'I\'m team pasta!', 'わたしはパスタ{派|は}！']
      ],
      tips: [
        ['In the app, slang appears as a 3rd form: tap a card → casual → 🔥 slang → polite. Not every sentence has slang — only the ones where friends really talk like that.', 'アプリ では、カード を タップ すると ふつう → 🔥 スラング → ていねい と かわります。スラング は、ともだち が ほんとう に そう いう ぶん だけ に あります。'],
        ['Slang changes fast. If a word sounds strange, ask a Japanese friend!', 'スラング は すぐ かわります。へん に きこえたら にほんじん の ともだち に きいて ね！']
      ] },
    { id: 'omit', icon: '🫥', title: 'Leaving words out', titleJa: 'いわなくて いい ことば',
      intro: 'Japanese often drops "I" and "you" when it\'s clear. Saying わたし は… every time sounds stiff. Let the situation do the work.',
      introJa: 'にほんご は、わかる とき は 「わたし」「あなた」 を いいません。まいかい 「わたし は…」 だと かたく きこえます。',
      rows: [
        ['(あなた は) もう たべた？', 'you → dropped', 'もう たべた？', 'mou tabeta?', 'Did (you) eat already?', 'もう{食|た}べた？'],
        ['(わたし は) つかれた', 'I → dropped', 'つかれた〜', 'tsukareta~', '(I\'m) tired~', '{疲|つか}れた〜'],
        ['(それ は) おいしい', 'it → dropped', 'おいしい！', 'oishii!', '(It\'s) delicious!', 'おいしい！'],
        ['あなた → name', 'あなた can sound cold. Use the person\'s name.', 'たなか さん は なに に する？', 'tanaka san wa nani ni suru?', 'What will you (Tanaka-san) have?', '{田中|たなか}さんは{何|なに}にする？']
      ] },
    { id: 'numbers', icon: '🔢', title: 'Numbers, counters, time & dates', titleJa: 'かず・かぞえかた・じかん・ひにち',
      intro: 'Japanese counts things with "counters". The most useful ones are below. ⚠️ = special reading.',
      introJa: 'にほんご は もの に よって かぞえかた が かわります。よく つかう もの だけ。⚠️ ＝ とくべつ な よみかた。',
      table: { head: ['', 'things', 'people', 'o\'clock', 'minutes', 'date'], rows: [
        ['1', 'ひとつ', 'ひとり ⚠️', 'いちじ', 'いっぷん', 'ついたち ⚠️'],
        ['2', 'ふたつ', 'ふたり ⚠️', 'にじ', 'にふん', 'ふつか ⚠️'],
        ['3', 'みっつ', 'さんにん', 'さんじ', 'さんぷん', 'みっか ⚠️'],
        ['4', 'よっつ', 'よにん ⚠️', 'よじ ⚠️', 'よんぷん', 'よっか ⚠️'],
        ['5', 'いつつ', 'ごにん', 'ごじ', 'ごふん', 'いつか ⚠️'],
        ['6', 'むっつ', 'ろくにん', 'ろくじ', 'ろっぷん', 'むいか ⚠️'],
        ['7', 'ななつ', 'ななにん', 'しちじ ⚠️', 'ななふん', 'なのか ⚠️'],
        ['8', 'やっつ', 'はちにん', 'はちじ', 'はっぷん', 'ようか ⚠️'],
        ['9', 'ここのつ', 'きゅうにん', 'くじ ⚠️', 'きゅうふん', 'ここのか ⚠️'],
        ['10', 'とお', 'じゅうにん', 'じゅうじ', 'じゅっぷん', 'とおか ⚠️']
      ] },
      rows: [
        ['〜つ (things)', 'Use for most things when ordering. After 10 just use numbers.', 'コーヒー ふたつ ください', 'koohii futatsu kudasai', 'Two coffees, please.', 'コーヒー{二|ふた}つください'],
        ['〜じ はん', 'half past', 'しちじ はん に あおう', 'shichiji han ni aou', 'Let\'s meet at 7:30.', '{七時半|しちじはん}に{会|あ}おう'],
        ['〜えん', 'yen. ⚠️ 4 = よえん', 'ぜんぶ で せんえん', 'zenbu de sen en', '1,000 yen in total.', '{全部|ぜんぶ}で{千円|せんえん}']
      ] },
    { id: 'sounds', icon: '👂', title: 'Small っ, long sounds, ん', titleJa: 'ちいさい っ・のばす おと・ん',
      intro: 'One small sound changes the meaning! っ = a tiny pause. Long sounds (おお, いい, ー) are held twice as long. Try the listening quiz.',
      introJa: 'ちいさい おと ひとつ で いみ が かわります！ っ ＝ ちいさく とまる。のばす おと（おお・いい・ー）は 2ばい ながく。きく クイズ で ためして みて ね。',
      pairsTitle: true }
  ];
  // 聞き分け の ペア：[[かな, 英語], [かな, 英語]]
  // [ひらがな, 英語, 漢字（あれば。表示 は いつも ふりがな つき）]
  const SOUNDS = [
    [['きて', 'come (te-form)', '{来|き}て'], ['きって', 'stamp', '{切手|きって}']],
    [['おばさん', 'aunt / middle-aged woman'], ['おばあさん', 'grandmother']],
    [['おじさん', 'uncle'], ['おじいさん', 'grandfather']],
    [['びょういん', 'hospital', '{病院|びょういん}'], ['びよういん', 'hair salon', '{美容院|びよういん}']],
    [['しゅじん', 'husband', '{主人|しゅじん}'], ['しゅうじん', 'prisoner', '{囚人|しゅうじん}']],
    [['かこ', 'the past', '{過去|かこ}'], ['かっこ', 'brackets / cool']],
    [['いえ', 'house', '{家|いえ}'], ['いいえ', 'no']],
    [['ここ', 'here'], ['こうこう', 'high school', '{高校|こうこう}']],
    [['さか', 'slope', '{坂|さか}'], ['さっか', 'writer', '{作家|さっか}']],
    [['ゆき', 'snow', '{雪|ゆき}'], ['ゆうき', 'courage', '{勇気|ゆうき}']],
    [['きた', 'came', '{来|き}た'], ['きいた', 'heard', '{聞|き}いた']],
    [['とり', 'bird', '{鳥|とり}'], ['とおり', 'street', '{通|とお}り']],
    [['きねん', 'memorial', '{記念|きねん}'], ['きんえん', 'no smoking', '{禁煙|きんえん}']]
  ];
  // 助詞 クイズ：[前, 正解, 後, 英語, まちがい の 選択肢, 理由(英), 漢字の書き方(前), 漢字(後)]
  const PARTICLE_Q = [
    ['わたし', 'は', 'アンナ です', 'I am Anna.', ['が', 'を', 'に'], 'は = topic ("as for me…")'],
    ['パスタ', 'を', 'たべる', 'I eat pasta.', ['が', 'に', 'で'], 'を = the thing you eat'],
    ['えき', 'で', 'まってる ね', 'I\'ll wait at the station.', ['に', 'を', 'は'], 'で = where you DO something (wait)'],
    ['いま えき', 'に', 'いる よ', 'I\'m at the station now.', ['で', 'を', 'が'], 'に = where you ARE (いる)'],
    ['カフェ', 'で', 'べんきょう する', 'I study at a café.', ['に', 'を', 'が'], 'で = where an action happens'],
    ['ともだち', 'と', 'えいが を みた', 'I watched a movie with a friend.', ['に', 'を', 'で'], 'と = with someone'],
    ['わたし', 'も', 'いきたい', 'I want to go too.', ['は', 'を', 'に'], 'も = too / also'],
    ['だれ', 'が', 'きた の？', 'Who came?', ['は', 'を', 'で'], 'Question words take が, never は'],
    ['ろくじ', 'に', 'おきた', 'I got up at six.', ['で', 'を', 'が'], 'に = a point in time'],
    ['ねこ', 'が', 'すき', 'I like cats.', ['を', 'に', 'で'], 'すき takes が (not を)'],
    ['でんしゃ', 'で', 'いく', 'I\'ll go by train.', ['に', 'を', 'が'], 'で = by / with (a tool or transport)'],
    ['ともだち', 'に', 'あう', 'I\'ll meet a friend.', ['を', 'で', 'が'], 'あう takes に (the person you meet)'],
    ['あめ', 'が', 'ふってる', 'It\'s raining.', ['を', 'に', 'で'], 'Weather and things you see happening: が'],
    ['てがみ', 'を', 'かいた', 'I wrote a letter.', ['が', 'に', 'で'], 'を = the thing you write'],
    ['うち', 'に', 'かえる', 'I\'m going home.', ['で', 'を', 'が'], 'に = where you go (へ is OK too)'],
    ['にほんご', 'が', 'わかる？', 'Do you understand Japanese?', ['を', 'に', 'で'], 'わかる takes が'],
    ['ともだち', 'に', 'プレゼント を あげた', 'I gave my friend a present.', ['を', 'で', 'と'], 'に = the person you give to'],
    ['スマホ', 'で', 'しゃしん を とった', 'I took a photo with my phone.', ['に', 'を', 'が'], 'で = with a tool']
  ];
  window.CJ_BASICS = { SECTIONS, SOUNDS, PARTICLE_Q };
})();

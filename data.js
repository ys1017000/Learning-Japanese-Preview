/* マルちゃんのペースでいいよ - 学習データ（カード・語尾・クイズ）
   日本語は ひらがな のみ（漢字なし）。読みやすいように単語の間にスペースを入れている。
   読み上げのときはスペースと「〜」を取り除いて読む。
   画面の言語が日本語のときは、〜Ja の項目（ひらがな・カタカナの説明）を使う。無ければ英語を出す。 */
(function () {
  "use strict";

  /* 場面（カードの絞り込み用） */
  const SCENES = [
    { id: 'meet', label: '📍 Meeting up', labelJa: '📍 まちあわせ' },
    { id: 'food', label: '🍜 Food', labelJa: '🍜 ごはん' },
    { id: 'date', label: '✨ Going out', labelJa: '✨ おでかけ' },
    { id: 'msg', label: '💬 Messages / DM', labelJa: '💬 メッセージ・DM' },
    { id: 'yoh', label: '🤗 With close friends', labelJa: '🤗 なかよし の ともだち と' },   // とても したしい 人 に だけ 使う ことば。ぜんぶ ふつう だけ
    { id: 'care', label: '🤍 Caring', labelJa: '🤍 きづかい' },
    { id: 'daily', label: '☀️ Everyday', labelJa: '☀️ まいにち' },
    { id: 'work', label: '🏫 At work', labelJa: '🏫 しょくば' }   // しょくば の きまり もんく（ぜんぶ ていねい だけ）
  ];

  /* 話す相手（クイズ用）。reg: 'casual' = ふつう（タメ口） / 'polite' = ていねい */
  const PEOPLE = {
    yoh: { icon: '🤗', label: 'your best friend', labelJa: 'しんゆう', reg: 'casual' },
    friend: { icon: '🧋', label: 'a close friend', labelJa: 'なかよし の ともだち', reg: 'casual' },
    boss: { icon: '👔', label: 'your boss at school', labelJa: 'がっこう の じょうし', reg: 'polite' },
    teacher: { icon: '📚', label: 'your Japanese teacher', labelJa: 'にほんご の せんせい', reg: 'polite' },
    cowork: { icon: '👩‍💼', label: 'a coworker', labelJa: 'しょくば の ひと', reg: 'polite' },
    shop: { icon: '🛍️', label: 'a shop or restaurant staff member', labelJa: 'おみせ の ひと', reg: 'polite' },
    new: { icon: '🤝', label: 'someone you just met', labelJa: 'はじめて あった ひと', reg: 'polite' }
  };

  /* Polite ⇔ Casual カード
     id, s: 場面, p: [ていねい, ローマ字, 漢字の書き方], c: [ふつう, ローマ字, 漢字の書き方], en: 英語の意味,
     note / noteJa: 使い方のメモ, r: 答え方 [[ひらがな, ローマ字, 英語, 漢字の書き方], ...],
     pw: ていねいに言う相手（クイズで使う）。空なら「ふつう」の場面だけ出題 */
  const CARDS = [
    { id: 'genki', s: 'daily', p: ['げんき ですか？', 'genki desu ka?', '{元気|げんき}ですか？'], c: ['げんき？', 'genki?', '{元気|げんき}？'], en: 'How are you?',
      note: 'With friends, げんき？ is fine anytime — even when you see each other often. It\'s a light "How are you? / You OK?". The polite げんき です か？ (or おげんき です か？) sounds more formal and is mostly for people you haven\'t seen for a while.',
      noteJa: 'ともだち には、よく あって いても 「げんき？」 で OK。かるい 「げんき？・だいじょうぶ？」 の かんじ です。ていねい な 「げんき です か？（おげんき です か？）」 は かたく きこえる ので、しばらく あって いない ひと に よく つかいます。',
      r: [['げんき だよ！', 'genki da yo!', 'I\'m good!', '{元気|げんき}だよ！', ['げんき です！', 'genki desu!', '{元気|げんき}です！']], ['まあまあ かな', 'maamaa ka na', 'So-so, I guess.', 'まあまあかな', ['まあまあ です', 'maamaa desu', 'まあまあです']], ['ちょっと つかれた', 'chotto tsukareta', 'A little tired.', 'ちょっと{疲|つか}れた', ['ちょっと つかれました', 'chotto tsukaremashita', 'ちょっと{疲|つか}れました']]],
      pw: ['boss', 'teacher', 'new'] },
    { id: 'doudatta', s: 'daily', p: ['きょう は どう でした か？', 'kyou wa dou deshita ka?', '{今日|きょう}はどうでしたか？'], c: ['きょう どう だった？', 'kyou dou datta?', '{今日|きょう}どうだった？'], en: 'How was your day?',
      note: 'A great question at the end of the day — it shows you care about their day.',
      noteJa: 'いちにち の おわり に ぴったり の しつもん。あいて の いちにち を きに かけて いる こと が つたわります。',
      r: [['たのしかった よ！', 'tanoshikatta yo!', 'It was fun!', '{楽|たの}しかったよ！', ['たのしかった です！', 'tanoshikatta desu!', '{楽|たの}しかったです！']], ['いそがしかった〜', 'isogashikatta~', 'It was busy~', '{忙|いそが}しかった〜', ['いそがしかった です', 'isogashikatta desu', '{忙|いそが}しかったです']], ['ふつう かな', 'futsuu ka na', 'Normal, I guess.', '{普通|ふつう}かな', ['ふつう でした', 'futsuu deshita', '{普通|ふつう}でした']]],
      pw: ['boss', 'teacher'] },
    { id: 'iku', s: 'date', p: ['いきます か？', 'ikimasu ka?', '{行|い}きますか？'], c: ['いく？', 'iku?', '{行|い}く？'], en: 'Are you going? / Shall we go?',
      note: 'In casual Japanese, a question is often just the word with a rising voice ↗. You don\'t need か.',
      noteJa: 'カジュアル な しつもん は、さいご を あげて ↗ いう だけ で OK。「か」 は いりません。',
      r: [['いく！', 'iku!', 'Yes, I\'ll go!', '{行|い}く！', ['いきます！', 'ikimasu!', '{行|い}きます！']], ['うん、いこう！', 'un, ikou!', 'Yeah, let\'s go!', 'うん、{行|い}こう！', ['はい、いきましょう！', 'hai, ikimashou!', 'はい、{行|い}きましょう！']], ['きょう は やめとく', 'kyou wa yametoku', 'I\'ll skip it today.', '{今日|きょう}はやめとく', ['きょう は やめて おきます', 'kyou wa yamete okimasu', '{今日|きょう}はやめておきます']]],
      pw: ['boss', 'teacher', 'new'] },
    { id: 'doko', s: 'meet', p: ['いま どこ です か？', 'ima doko desu ka?', '{今|いま}どこですか？'], c: ['いま どこ？', 'ima doko?', '{今|いま}どこ？'], en: 'Where are you now?',
      note: 'The #1 message before meeting up!', noteJa: 'まちあわせ の まえ に いちばん よく おくる メッセージ！',
      r: [['ついた よ！', 'tsuita yo!', 'I\'m here!', '{着|つ}いたよ！', ['つきました！', 'tsukimashita!', '{着|つ}きました！']], ['もう すぐ つく よ', 'mou sugu tsuku yo', 'I\'m almost there.', 'もうすぐ{着|つ}くよ', ['もう すぐ つきます', 'mou sugu tsukimasu', 'もうすぐ{着|つ}きます']], ['でんしゃ の なか だよ', 'densha no naka da yo', 'I\'m on the train.', '{電車|でんしゃ}の{中|なか}だよ', ['でんしゃ の なか です', 'densha no naka desu', '{電車|でんしゃ}の{中|なか}です']]],
      pw: ['boss', 'teacher'] },
    { id: 'tsuita', s: 'meet', p: ['つきました', 'tsukimashita', '{着|つ}きました'], c: ['ついた よ！', 'tsuita yo!', '{着|つ}いたよ！'], en: 'I\'ve arrived!',
      note: 'よ tells the other person news they don\'t know yet: "I\'m here — just so you know!"',
      noteJa: '「よ」 は、あいて が まだ しらない こと を おしえる とき に つかいます。',
      pw: ['boss', 'teacher'] },
    { id: 'matte', s: 'meet', p: ['ちょっと まって ください', 'chotto matte kudasai', 'ちょっと{待|ま}ってください'], c: ['ちょっと まって！', 'chotto matte!', 'ちょっと{待|ま}って！'], en: 'Wait a moment, please.',
      note: 'ください (kudasai) makes a request polite. With friends, just まって (matte).',
      noteJa: '「ください」 で ていねい に なります。ともだち には 「まって」 だけ で OK。',
      pw: ['boss', 'teacher', 'shop', 'new'] },
    { id: 'okurete', s: 'meet', p: ['おくれて すみません', 'okurete sumimasen', '{遅|おく}れてすみません'], c: ['おくれて ごめん！', 'okurete gomen!', '{遅|おく}れてごめん！'], en: 'Sorry I\'m late!',
      note: 'ごめん (gomen) = sorry, casual. ごめん ね (gomen ne) sounds even softer and sweeter.',
      noteJa: '「ごめん」 は カジュアル な 「すみません」。「ごめん ね」 は もっと やわらかくて かわいい。',
      pw: ['boss', 'teacher', 'new'] },
    { id: 'taberu', s: 'food', p: ['なに を たべます か？', 'nani o tabemasu ka?', '{何|なに}を{食|た}べますか？'], c: ['なに たべる？', 'nani taberu?', '{何|なに}{食|た}べる？'], en: 'What shall we eat?',
      note: 'Casual talk often drops small words like を (o).', noteJa: 'カジュアル な かいわ では、「を」 など の ちいさい ことば を よく はぶきます。',
      r: [['おすし が いい！', 'osushi ga ii!', 'Sushi, please!', 'おすしがいい！', ['おすし が いい です！', 'osushi ga ii desu!', 'お{寿司|すし}がいいです！']], ['なんでも いい よ', 'nandemo ii yo', 'Anything is fine.', 'なんでもいいよ', ['なんでも いい です よ', 'nandemo ii desu yo', '{何|なん}でもいいですよ']], ['うどん かな', 'udon ka na', 'Udon, maybe?', 'うどんかな', ['うどん が いい です', 'udon ga ii desu', 'うどんがいいです']]],
      pw: ['boss', 'teacher'] },
    { id: 'tabetai', s: 'food', p: ['たべたい です', 'tabetai desu', '{食|た}べたいです'], c: ['たべたい！', 'tabetai!', '{食|た}べたい！'], en: 'I want to eat it!',
      note: 'Point at the menu and say これ たべたい！ (kore tabetai!) — "I want this!"', noteJa: 'メニュー を ゆびさして 「これ たべたい！」 と いって みよう。',
      pw: ['boss', 'teacher'] },
    { id: 'oishii', s: 'food', p: ['おいしい です', 'oishii desu', 'おいしいです'], c: ['おいしい！', 'oishii!', 'おいしい！'], en: 'It\'s delicious!',
      note: 'Say おいしい ね！ (oishii ne!) to share the feeling with a friend: "It\'s good, isn\'t it?"', noteJa: 'ともだち と きもち を わけあう なら 「おいしい ね！」。',
      pw: ['boss', 'teacher', 'shop', 'new'] },
    { id: 'onaka', s: 'food', p: ['おなか が すきました', 'onaka ga sukimashita', 'お{腹|なか}が{空|す}きました'], c: ['おなか すいた〜', 'onaka suita~', 'お{腹|なか}{空|す}いた〜'], en: 'I\'m hungry.',
      note: 'Again, casual Japanese drops が (ga). The long 〜 makes it sound a little cute.', noteJa: 'ここ でも 「が」 を はぶきます。さいご の 「〜」 で すこし かわいく きこえます。',
      pw: ['boss', 'teacher'] },
    { id: 'gochisou', s: 'food', p: ['ごちそうさま でした', 'gochisousama deshita', 'ごちそうさまでした'], c: ['ごちそうさま！', 'gochisousama!', 'ごちそうさま！'], en: 'Thank you for the meal! (after eating)',
      note: 'Say it to the restaurant staff when you leave — they will be happy. To a friend who cooks or pays, too!',
      noteJa: 'おみせ を でる とき に おみせ の ひと に いう と よろこばれます。ともだち が りょうり したり、はらって くれた とき にも！',
      pw: ['boss', 'teacher', 'shop', 'new'] },
    { id: 'kirei', s: 'date', p: ['きれい です ね', 'kirei desu ne', 'きれいですね'], c: ['きれい だね！', 'kirei da ne!', 'きれいだね！'], en: 'It\'s beautiful, isn\'t it?',
      note: 'Perfect for looking at the Christmas lights together — casual with friends, polite with coworkers. ね = "isn\'t it?" — you share the feeling.',
      noteJa: 'イルミネーション を いっしょ に みる とき に ぴったり。ともだち には ふつう、どうりょう には ていねい。「ね」 で きもち を わけあいます。',
      pw: ['boss', 'teacher', 'new'] },
    { id: 'tanoshikatta', s: 'date', p: ['たのしかった です', 'tanoshikatta desu', '{楽|たの}しかったです'], c: ['たのしかった！', 'tanoshikatta!', '{楽|たの}しかった！'], en: 'That was fun!',
      note: 'After going out or a trip: きょう たのしかった ね！ (kyou tanoshikatta ne!) = "Today was fun, wasn\'t it?" After a work party, say it politely: たのしかった です.', noteJa: 'おでかけ や りょこう の あと に：「きょう たのしかった ね！」。しょくば の のみかい の あと は ていねい に：「たのしかった です」。',
      pw: ['boss', 'teacher', 'new'] },
    { id: 'samui', s: 'date', p: ['さむい です ね', 'samui desu ne', '{寒|さむ}いですね'], c: ['さむい ね〜', 'samui ne~', '{寒|さむ}いね〜'], en: 'It\'s cold, isn\'t it?',
      note: 'The weather is the easiest small talk in Japan — with anyone!', noteJa: 'てんき の はなし は、だれ と でも つかえる いちばん かんたん な ざつだん です。',
      r: [['うん、さむい！', 'un, samui!', 'Yeah, so cold!', 'うん、{寒|さむ}い！', ['はい、さむい です ね', 'hai, samui desu ne', 'はい、{寒|さむ}いですね']], ['あったかい もの のもう', 'attakai mono nomou', 'Let\'s drink something warm.', 'あったかいもの{飲|の}もう', ['あたたかい もの を のみましょう', 'atatakai mono o nomimashou', '{温|あたた}かいものを{飲|の}みましょう']]],
      pw: ['boss', 'teacher', 'shop', 'new'] },
    { id: 'aitai', s: 'yoh', only: 'c', p: ['あいたい な', 'aitai na', '{会|あ}いたいな'], c: ['あいたい な', 'aitai na', '{会|あ}いたいな'], en: 'I want to see you. / I miss you (a close friend or family).',
      note: 'Only for someone very close (family, close friends). You don\'t say this politely. な at the end = a soft feeling, like you are saying it to yourself. Very common in messages and DMs.',
      noteJa: 'とても したしい ひと（かぞく・なかよし の ともだち）に だけ つかう ことば。ていねい には いいません。さいご の 「な」 は、ひとりごと の ような やわらかい きもち。メッセージ や DM で よく つかいます。',
      pw: [] },
    { id: 'kaetta', s: 'yoh', only: 'c', p: ['いま かえった よ', 'ima kaetta yo', '{今|いま}{帰|かえ}ったよ'], c: ['いま かえった よ', 'ima kaetta yo', '{今|いま}{帰|かえ}ったよ'], en: 'I just got home.',
      note: 'A message to send after you get home from hanging out. Only for close people.', noteJa: 'あそんだ あと、いえ に ついたら おくる メッセージ。したしい ひと に だけ。',
      r: [['おかえり！', 'okaeri!', 'Welcome home!', 'おかえり！'], ['おつかれさま！', 'otsukaresama!', 'Good job today! / You must be tired!', 'お{疲|つか}れさま！']],
      pw: [] },
    { id: 'nanishiteru', s: 'yoh', only: 'c', p: ['いま なに してる？', 'ima nani shiteru?', '{今|いま}{何|なに}してる？'], c: ['いま なに してる？', 'ima nani shiteru?', '{今|いま}{何|なに}してる？'], en: 'What are you doing now?',
      note: 'してる (shiteru) is the short, spoken form of して いる (shite iru).', noteJa: '「してる」 は 「して いる」 を みじかく した はなしことば です。',
      r: [['べんきょう してる よ', 'benkyou shiteru yo', 'I\'m studying.', '{勉強|べんきょう}してるよ'], ['ごろごろ してる〜', 'gorogoro shiteru~', 'Just relaxing at home~', 'ごろごろしてる〜']],
      pw: [] },
    { id: 'aete', s: 'yoh', only: 'c', p: ['あえて うれしい！', 'aete ureshii!', '{会|あ}えてうれしい！'], c: ['あえて うれしい！', 'aete ureshii!', '{会|あ}えてうれしい！'], en: 'I\'m so happy to see you!',
      note: 'Say it when you meet after some days apart. あえて = "being able to meet".', noteJa: 'しばらく あえなかった あと に あった とき に。「あえて」 ＝ あう こと が できて。',
      r: [['わたし も！', 'watashi mo!', 'Me too!', '{私|わたし}も！']], pw: [] },
    { id: 'mataaou', s: 'yoh', only: 'c', p: ['また すぐ あおう ね', 'mata sugu aou ne', 'またすぐ{会|あ}おうね'], c: ['また すぐ あおう ね', 'mata sugu aou ne', 'またすぐ{会|あ}おうね'], en: 'Let\'s meet again soon.',
      note: 'A warm way to say goodbye after hanging out with friends. ね makes it warm.', noteJa: 'ともだち と あそんだ あと の わかれぎわ に。「ね」 で あたたかく なります。',
      r: [['うん、またね！', 'un, mata ne!', 'Yeah, see you!', 'うん、またね！']], pw: [] },
    { id: 'ohayou', s: 'msg', p: ['おはよう ございます', 'ohayou gozaimasu', 'おはようございます'], c: ['おはよう！', 'ohayou!', 'おはよう！'], en: 'Good morning!',
      note: 'At work, people say おはよう ございます all morning — even to coworkers.', noteJa: 'しょくば では、ごぜん ちゅう は ずっと 「おはよう ございます」。どうりょう にも つかいます。',
      pw: ['boss', 'teacher', 'new'] },
    { id: 'oyasumi', s: 'msg', p: ['おやすみ なさい', 'oyasumi nasai', 'おやすみなさい'], c: ['おやすみ〜', 'oyasumi~', 'おやすみ〜'], en: 'Good night.',
      r: [['おやすみ！ また あした ね', 'oyasumi! mata ashita ne', 'Good night! See you tomorrow.', 'おやすみ！また{明日|あした}ね']],
      pw: ['boss', 'teacher'] },
    { id: 'matane', s: 'msg', p: ['では、また', 'dewa, mata', 'では、また'], c: ['またね！', 'mata ne!', 'またね！'], en: 'See you!',
      note: 'When you leave work before your boss, say おさきに しつれい します (osaki ni shitsurei shimasu) — "Excuse me for leaving first."',
      noteJa: 'じょうし より さき に かえる とき は 「おさきに しつれい します」 と いいます。',
      pw: ['teacher', 'new'] },
    { id: 'daijoubu', s: 'care', p: ['だいじょうぶ です か？', 'daijoubu desu ka?', '{大丈夫|だいじょうぶ}ですか？'], c: ['だいじょうぶ？', 'daijoubu?', '{大丈夫|だいじょうぶ}？'], en: 'Are you OK?',
      r: [['だいじょうぶ だよ', 'daijoubu da yo', 'I\'m OK.', '{大丈夫|だいじょうぶ}だよ', ['だいじょうぶ です', 'daijoubu desu', '{大丈夫|だいじょうぶ}です']], ['ありがとう、へいき だよ', 'arigatou, heiki da yo', 'Thanks, I\'m fine.', 'ありがとう、{平気|へいき}だよ', ['ありがとう ございます、へいき です', 'arigatou gozaimasu, heiki desu', 'ありがとうございます、{平気|へいき}です']], ['ちょっと つかれた', 'chotto tsukareta', 'A little tired.', 'ちょっと{疲|つか}れた', ['すこし つかれました', 'sukoshi tsukaremashita', '{少|すこ}し{疲|つか}れました']]],
      pw: ['boss', 'teacher', 'shop', 'new'] },
    { id: 'muri', s: 'care', p: ['むり しないで ください', 'muri shinaide kudasai', '{無理|むり}しないでください'], c: ['むり しないで ね', 'muri shinaide ne', '{無理|むり}しないでね'], en: 'Don\'t push yourself too hard.',
      note: 'A kind message when a friend is busy with work.', noteJa: 'ともだち が しごと で いそがしい とき の やさしい メッセージ。',
      pw: ['boss', 'teacher'] },
    { id: 'ganbatte', s: 'care', p: ['がんばって ください', 'ganbatte kudasai', '{頑張|がんば}ってください'], c: ['がんばって ね！', 'ganbatte ne!', '{頑張|がんば}ってね！'], en: 'Good luck! / You can do it!',
      note: 'To your boss, がんばって can sound a little strange (like you are above them). With friends, it\'s perfect.',
      noteJa: 'じょうし に 「がんばって」 は すこし へん に きこえる こと が あります（うえ から いって いる みたい）。ともだち には ぴったり。',
      pw: ['teacher', 'new'] },
    { id: 'arigatou', s: 'daily', p: ['ありがとう ございます', 'arigatou gozaimasu', 'ありがとうございます'], c: ['ありがとう！', 'arigatou!', 'ありがとう！'], en: 'Thank you!',
      pw: ['boss', 'teacher', 'shop', 'new'] },
    { id: 'gomen', s: 'daily', p: ['すみません', 'sumimasen', 'すみません'], c: ['ごめん ね', 'gomen ne', 'ごめんね'], en: 'I\'m sorry.',
      note: 'すみません also means "Excuse me" — use it to call the staff in a restaurant.',
      noteJa: '「すみません」 は 「Excuse me」 の いみ でも つかいます。レストラン で おみせ の ひと を よぶ とき にも。',
      pw: ['boss', 'teacher', 'shop', 'new'] },
    { id: 'wakatta', s: 'daily', p: ['わかりました', 'wakarimashita', '{分|わ}かりました'], c: ['わかった！', 'wakatta!', '{分|わ}かった！'], en: 'Got it! / OK!',
      note: 'うん、わかった (un, wakatta) sounds very natural with friends.', noteJa: '「うん、わかった」 は ともだち との かいわ で とても しぜん。',
      pw: ['boss', 'teacher', 'shop', 'new'] },
    { id: 'souda', s: 'daily', p: ['そう です ね', 'sou desu ne', 'そうですね'], c: ['そう だね', 'sou da ne', 'そうだね'], en: 'That\'s right. / I agree.',
      pw: ['boss', 'teacher', 'new'] },
    { id: 'honto', s: 'daily', p: ['ほんとう です か？', 'hontou desu ka?', '{本当|ほんとう}ですか？'], c: ['ほんと？', 'honto?', '{本当|ほんと}？'], en: 'Really?',
      note: 'ほんと？ with a surprised voice ↗ = "No way, really?!"', noteJa: 'おどろいた こえ で 「ほんと？」↗ ＝「えっ、ほんとう に？！」',
      pw: ['boss', 'teacher', 'new'] },
    { id: 'iiyo', s: 'daily', p: ['いい です よ', 'ii desu yo', 'いいですよ'], c: ['いい よ！', 'ii yo!', 'いいよ！'], en: 'Sure! / That\'s fine!',
      pw: ['boss', 'teacher', 'new'] },
    { id: 'otsukare', s: 'work', only: 'p', p: ['おつかれさま です', 'otsukaresama desu', 'お{疲|つか}れさまです'], c: ['おつかれさま です', 'otsukaresama desu', 'お{疲|つか}れさまです'], en: 'Thanks for your hard work. (greeting at work)',
      note: 'The all-purpose work greeting: passing a coworker, after a meeting, when someone leaves. Casual with friends: おつかれ！',
      noteJa: 'しょくば の ばんのう あいさつ。すれちがう とき、かいぎ の あと、かえる ひと に。ともだち には 「おつかれ！」。',
      r: [['おつかれさま です', 'otsukaresama desu', 'Thanks, you too.', 'お{疲|つか}れさまです']],
      pw: ['boss', 'teacher', 'new'] },
    { id: 'yoroshiku', s: 'work', only: 'p', p: ['よろしく おねがい します', 'yoroshiku onegai shimasu', 'よろしくお{願|ねが}いします'], c: ['よろしく おねがい します', 'yoroshiku onegai shimasu', 'よろしくお{願|ねが}いします'], en: 'Nice to work with you. / Thanks in advance.',
      note: 'Used on the first day, when you ask for help, and at the end of emails. Very important in Japan.',
      noteJa: 'はじめて の ひ、なにか を たのむ とき、メール の さいご に。にほん で とても だいじ な ことば。',
      r: [['こちら こそ、よろしく おねがい します', 'kochira koso, yoroshiku onegai shimasu', 'Likewise, nice to work with you.', 'こちらこそ、よろしくお{願|ねが}いします']],
      pw: ['boss', 'teacher', 'new'] },
    { id: 'osaki', s: 'work', only: 'p', p: ['おさき に しつれい します', 'osaki ni shitsurei shimasu', 'お{先|さき}に{失礼|しつれい}します'], c: ['おさき に しつれい します', 'osaki ni shitsurei shimasu', 'お{先|さき}に{失礼|しつれい}します'], en: 'Excuse me for leaving before you. (leaving work)',
      note: 'Say it when you go home before others. They answer おつかれさま です.',
      noteJa: 'ほか の ひと より さき に かえる とき に。こたえ は 「おつかれさま です」。',
      r: [['おつかれさま でした', 'otsukaresama deshita', 'Good work today.', 'お{疲|つか}れさまでした']],
      pw: ['boss', 'teacher', 'new'] },
    { id: 'shitsurei', s: 'work', only: 'p', p: ['しつれい します', 'shitsurei shimasu', '{失礼|しつれい}します'], c: ['しつれい します', 'shitsurei shimasu', '{失礼|しつれい}します'], en: 'Excuse me. (entering a room)',
      note: 'Knock, open the door, and say this when you enter the teachers\' room or an office.',
      noteJa: 'しょくいんしつ や へや に はいる とき、ノック して この ことば。',
      pw: ['boss', 'teacher', 'new'] },
    { id: 'chotto', s: 'work', only: 'p', p: ['すみません、 いま ちょっと いい です か？', 'sumimasen, ima chotto ii desu ka?', 'すみません、{今|いま}ちょっといいですか？'], c: ['すみません、 いま ちょっと いい です か？', 'sumimasen, ima chotto ii desu ka?', 'すみません、{今|いま}ちょっといいですか？'], en: 'Excuse me, do you have a minute?',
      note: 'The polite way to start a question to a busy coworker.',
      noteJa: 'いそがしい どうりょう に しつもん する まえ の ひとこと。',
      r: [['はい、 どうぞ', 'hai, douzo', 'Sure, go ahead.', 'はい、どうぞ']],
      pw: ['boss', 'teacher', 'new'] },
    { id: 'tasukarimasu', s: 'work', only: 'p', p: ['ありがとう ございます、 たすかります', 'arigatou gozaimasu, tasukarimasu', 'ありがとうございます、{助|たす}かります'], c: ['ありがとう ございます、 たすかります', 'arigatou gozaimasu, tasukarimasu', 'ありがとうございます、{助|たす}かります'], en: 'Thank you, that really helps.',
      note: 'たすかります = "you saved me". Warmer than just ありがとう ございます.',
      noteJa: '「たすかります」 ＝ たすけて くれて うれしい。ありがとう だけ より あたたかい。',
      pw: ['boss', 'teacher', 'new'] },
    { id: 'kakunin', s: 'work', only: 'p', p: ['かくにん します', 'kakunin shimasu', '{確認|かくにん}します'], c: ['かくにん します', 'kakunin shimasu', '{確認|かくにん}します'], en: 'I\'ll check.',
      note: 'Useful when you are not sure yet. Also: しらべて みます (I\'ll look into it).',
      noteJa: 'まだ わからない とき に べんり。「しらべて みます」 も。',
      pw: ['boss', 'teacher', 'new'] },
    { id: 'shoushou', s: 'work', only: 'p', p: ['しょうしょう おまち ください', 'shoushou omachi kudasai', '{少々|しょうしょう}お{待|ま}ちください'], c: ['しょうしょう おまち ください', 'shoushou omachi kudasai', '{少々|しょうしょう}お{待|ま}ちください'], en: 'One moment, please.',
      note: 'Very polite "please wait". Also: ちょっと まって ください (less formal).',
      noteJa: 'とても ていねい な 「まって ください」。',
      pw: ['boss', 'teacher', 'new'] }
  ];

  /* 語尾（Sentence endings）。ex: [ひらがな, ローマ字, 英語, ニュアンス(英), ニュアンス(日), 漢字の書き方] */
  const ENDINGS = [
    { id: 'yo', mark: '〜よ', romaji: '~yo', title: 'Telling news', titleJa: 'ニュース を おしえる',
      meaning: '"Just so you know!" — you tell the other person something new they don\'t know yet.',
      meaningJa: '「おしえて あげる ね！」 — あいて が まだ しらない あたらしい こと を つたえます。',
      ex: [['ついた よ！', 'tsuita yo!', 'I\'m here!', 'Your friend doesn\'t know you arrived — you tell them.', 'あなた が ついた こと を ともだち は まだ しらない。', '{着|つ}いたよ！'],
        ['これ おいしい よ', 'kore oishii yo', 'This is tasty!', 'Your friend hasn\'t tried it yet — "you should try it!"', 'ともだち は まだ たべて いない —「たべて みて！」', 'これおいしいよ'],
        ['もう すぐ つく よ', 'mou sugu tsuku yo', 'I\'ll be there soon.', 'New info for your friend.', 'あいて に とって あたらしい じょうほう。', 'もうすぐ{着|つ}くよ']],
      tip: 'Too many よ can sound pushy, like "I\'m telling you!". Use it for real news.',
      tipJa: '「よ」 が おおすぎる と、おしつけて いる ように きこえる ことも。ほんとう の ニュース に つかおう。' },
    { id: 'ne', mark: '〜ね', romaji: '~ne', title: 'Sharing a feeling', titleJa: 'きもち を わけあう',
      meaning: '"…isn\'t it?" / "…right?" — you both see it or feel it. It makes you sound warm and friendly.',
      meaningJa: '「〜だよね？」 — ふたり とも みて いる、かんじて いる こと。あたたかく、やさしく きこえます。',
      ex: [['きれい だね', 'kirei da ne', 'It\'s beautiful, isn\'t it?', 'You are both looking at the lights.', 'ふたり で イルミネーション を みて いる。', 'きれいだね'],
        ['さむい ね', 'samui ne', 'It\'s cold, isn\'t it?', 'You both feel the cold.', 'ふたり とも さむい。', '{寒|さむ}いね'],
        ['また あした ね', 'mata ashita ne', 'See you tomorrow, OK?', 'A soft, warm goodbye.', 'やわらかくて あたたかい さようなら。', 'また{明日|あした}ね']],
      tip: 'If you are not sure which ending to use, ね is often the safest and kindest choice.',
      tipJa: 'どれ を つかう か まよったら、「ね」 が いちばん あんぜん で やさしい こと が おおい です。' },
    { id: 'dayo', mark: '〜だよ', romaji: '~da yo', title: 'Soft statement (after a noun)', titleJa: 'やわらかく いいきる（めいし の あと）',
      meaning: 'Same as よ, but after a noun or a "na-word" (げんき, だいじょうぶ, きれい…) you add だ first.',
      meaningJa: '「よ」 と おなじ。でも めいし や 「な」 の ことば（げんき、だいじょうぶ、きれい…） の あと は 「だ」 を いれます。',
      ex: [['げんき だよ', 'genki da yo', 'I\'m good!', 'げんき is a na-word → だよ', 'げんき は 「な」 の ことば → だよ', '{元気|げんき}だよ'],
        ['だいじょうぶ だよ', 'daijoubu da yo', 'I\'m OK. / It\'s OK.', 'To calm your friend down.', 'ともだち を あんしん させる。', '{大丈夫|だいじょうぶ}だよ'],
        ['いま えき だよ', 'ima eki da yo', 'I\'m at the station now.', 'えき (station) is a noun → だよ', 'えき は めいし → だよ', '{今|いま}{駅|えき}だよ']],
      tip: 'After words ending in -い like おいしい or さむい, use only よ: おいしい よ ✓ / おいしい だよ ✗',
      tipJa: '「おいしい」「さむい」 の ような 「い」 で おわる ことば の あと は 「よ」 だけ：おいしい よ ✓ / おいしい だよ ✗' },
    { id: 'kana', mark: '〜かな', romaji: '~ka na', title: 'Wondering', titleJa: 'まよう・かんがえる',
      meaning: '"I wonder…" / "Maybe…" — you are thinking out loud and you are not sure.',
      meaningJa: '「〜かなあ」 — こえ に だして かんがえて いる。じしん が ない とき。',
      ex: [['まにあう かな', 'maniau ka na', 'I wonder if I\'ll make it in time.', 'You\'re worried about being late.', 'ちこく が しんぱい。', '{間|ま}に{合|あ}うかな'],
        ['なに たべよう かな', 'nani tabeyou ka na', 'Hmm, what should I eat?', 'Looking at the menu.', 'メニュー を みながら。', '{何|なに}{食|た}べようかな'],
        ['あした はれる かな', 'ashita hareru ka na', 'I wonder if it\'ll be sunny tomorrow.', 'Before a day out.', 'おでかけ の まえ の ひ に。', '{明日|あした}{晴|は}れるかな']],
      tip: 'Also good for a soft answer: まあまあ かな = "So-so, I guess."', tipJa: 'やわらかい こたえ にも：「まあまあ かな」。' },
    { id: 'no', mark: '〜の？', romaji: '~no?', title: 'Soft question', titleJa: 'やさしい しつもん',
      meaning: 'A gentle, curious question. Very common between close friends.',
      meaningJa: 'やわらかくて、きょうみ の ある しつもん。なかよし の ともだち の あいだ で よく つかいます。',
      ex: [['どこ いく の？', 'doko iku no?', 'Where are you going?', 'Curious, not strict.', 'きびしく なく、しりたい だけ。', 'どこ{行|い}くの？'],
        ['つかれてる の？', 'tsukareteru no?', 'Are you tired?', 'You notice your friend looks tired.', 'ともだち が つかれて いる ように みえる。', '{疲|つか}れてるの？'],
        ['ほんと なの？', 'honto na no?', 'Is that really true?', 'After a noun or na-word → なの？', 'めいし の あと → なの？', '{本当|ほんと}なの？']],
      tip: 'Say it with a rising voice ↗. After a noun or na-word, use なの？ (げんき なの？).',
      tipJa: 'さいご を あげて ↗ いおう。めいし や 「な」 の ことば の あと は 「なの？」（げんき なの？）。' },
    { id: 'na', mark: '〜な', romaji: '~na', title: 'Soft wish (to yourself)', titleJa: 'やわらかい ねがい（ひとりごと）',
      meaning: 'A soft feeling, like you are saying it to yourself. Great for wishes in messages.',
      meaningJa: 'じぶん に いう ような やわらかい きもち。メッセージ で ねがい を いう とき に ぴったり。',
      ex: [['あいたい な', 'aitai na', 'I want to see you…', 'A sweet DM to send.', 'あまい DM の ひとこと。', '{会|あ}いたいな'],
        ['いきたい な', 'ikitai na', 'I\'d love to go…', 'A soft hint.', 'やわらかい ヒント。', '{行|い}きたいな'],
        ['いい な〜', 'ii na~', 'Lucky you! / That\'s nice~', 'When a friend tells you good news.', 'いい ニュース を きいた とき。', 'いいな〜']],
      tip: 'Some men use な a lot when talking to themselves. For wishes like あいたい な, anyone can use it.',
      tipJa: 'ひとりごと で 「な」 を よく つかう おとこ の ひと も います。「あいたい な」 の ような ねがい は、だれ でも つかえます。' }
  ];

  /* 同じ言葉で、語尾だけ変える比較。rows: [ひらがな, ローマ字, 英語, 日本語の説明, 漢字の書き方] */
  const COMPARE = [
    { base: 'いく (iku) = go', rows: [
      ['いく よ', 'iku yo', 'I\'m going! (telling you)', 'いく って！（つたえる）', '{行|い}くよ'],
      ['いく ね', 'iku ne', 'I\'ll go, OK? (soft)', 'いく ね（やさしく）', '{行|い}くね'],
      ['いく かな', 'iku ka na', 'Will I go? Hmm…', 'いく かなあ…（まよい）', '{行|い}くかな'],
      ['いく の？', 'iku no?', 'Are you going? (asking)', 'いく の？（しつもん）', '{行|い}くの？']] },
    { base: 'さむい (samui) = cold', rows: [
      ['さむい よ', 'samui yo', 'It\'s cold! (you\'ll need a coat)', 'さむい よ！（コート が いる よ）', '{寒|さむ}いよ'],
      ['さむい ね', 'samui ne', 'It\'s cold, isn\'t it? (we both feel it)', 'さむい ね（ふたり とも）', '{寒|さむ}いね'],
      ['さむい かな', 'samui ka na', 'I wonder if it will be cold.', 'さむい かなあ（まよい）', '{寒|さむ}いかな'],
      ['さむい の？', 'samui no?', 'Are you cold? (asking your friend)', 'さむい の？（ともだち に きく）', '{寒|さむ}いの？']] }
  ];

  /* 語尾クイズ。a が正解、w が まちがい（表示のときにシャッフルする） */
  const ENDING_QUIZ = [
    { id: 'e1', q: 'You tell a friend news they don\'t know: you have arrived.', qJa: 'ともだち が しらない ニュース：あなた は ついた。',
      a: ['ついた よ！', 'tsuita yo!'], w: [['ついた ね', 'tsuita ne'], ['ついた かな', 'tsuita ka na'], ['ついた の？', 'tsuita no?']],
      why: 'よ = you give new information. Your friend doesn\'t know you are there yet.', whyJa: '「よ」 = あたらしい じょうほう を つたえる。ともだち は あなた が ついた こと を まだ しらない。' },
    { id: 'e2', q: 'You are looking at the Christmas lights together. You share the feeling.', qJa: 'ふたり で イルミネーション を みて いる。きもち を わけあう。',
      a: ['きれい だね', 'kirei da ne'], w: [['きれい だよ', 'kirei da yo'], ['きれい かな', 'kirei ka na'], ['きれい なの？', 'kirei na no?']],
      why: 'ね = you both see it and feel it.', whyJa: '「ね」 = ふたり とも みて、かんじて いる。' },
    { id: 'e3', q: 'The train is slow. You are not sure you will be on time.', qJa: 'でんしゃ が おそい。まにあう か わからない。',
      a: ['まにあう かな', 'maniau ka na'], w: [['まにあう よ', 'maniau yo'], ['まにあう ね', 'maniau ne'], ['まにあう の？', 'maniau no?']],
      why: 'かな = "I wonder…" You are not sure.', whyJa: '「かな」 = まよって いる。じしん が ない。' },
    { id: 'e4', q: 'Gently ask a friend where they are going.', qJa: 'ともだち に どこ に いく か やさしく きく。',
      a: ['どこ いく の？', 'doko iku no?'], w: [['どこ いく よ', 'doko iku yo'], ['どこ いく ね', 'doko iku ne'], ['どこ いく だよ', 'doko iku da yo']],
      why: 'の？ = a soft, curious question.', whyJa: '「の？」 = やさしい しつもん。' },
    { id: 'e5', q: 'Your friend hasn\'t tried this cake yet. Tell them it\'s tasty.', qJa: 'ともだち は この ケーキ を まだ たべて いない。おいしい と おしえる。',
      a: ['これ おいしい よ', 'kore oishii yo'], w: [['これ おいしい だよ', 'kore oishii da yo'], ['これ おいしい かな', 'kore oishii ka na'], ['これ おいしい の？', 'kore oishii no?']],
      why: 'New info → よ. After -い words like おいしい, don\'t add だ: おいしい だよ is wrong.', whyJa: 'あたらしい じょうほう → 「よ」。「おいしい」 の あと に 「だ」 は いれない（おいしい だよ ✗）。' },
    { id: 'e6', q: 'Your friend is worried about you. Tell them you are fine.', qJa: 'ともだち が しんぱい して いる。だいじょうぶ だ と つたえる。',
      a: ['だいじょうぶ だよ', 'daijoubu da yo'], w: [['だいじょうぶ かな', 'daijoubu ka na'], ['だいじょうぶ の？', 'daijoubu no?'], ['だいじょうぶ だね', 'daijoubu da ne']],
      why: 'You tell your friend something they don\'t know (you are OK) → だよ. だいじょうぶ is a na-word, so だ comes first.', whyJa: 'ともだち が しらない こと を つたえる → 「だよ」。だいじょうぶ は 「な」 の ことば なので 「だ」 が はいる。' },
    { id: 'e7', q: 'You are both shivering on the street.', qJa: 'ふたり とも みち で ふるえて いる。',
      a: ['さむい ね', 'samui ne'], w: [['さむい よ', 'samui yo'], ['さむい かな', 'samui ka na'], ['さむい の？', 'samui no?']],
      why: 'You both feel it → ね.', whyJa: 'ふたり とも かんじて いる → 「ね」。' },
    { id: 'e8', q: 'Looking at the menu, thinking out loud.', qJa: 'メニュー を みながら、ひとりごと。',
      a: ['なに たべよう かな', 'nani tabeyou ka na'], w: [['なに たべよう よ', 'nani tabeyou yo'], ['なに たべよう ね', 'nani tabeyou ne'], ['なに たべよう だよ', 'nani tabeyou da yo']],
      why: 'かな = thinking to yourself, "Hmm, what should I…"', whyJa: '「かな」 = じぶん に きいて いる 「うーん、どうしよう…」。' },
    { id: 'e9', q: 'Your friend looks tired. Ask them softly.', qJa: 'ともだち が つかれて いる ように みえる。やさしく きく。',
      a: ['つかれてる の？', 'tsukareteru no?'], w: [['つかれてる よ', 'tsukareteru yo'], ['つかれてる かな', 'tsukareteru ka na'], ['つかれてる だよ', 'tsukareteru da yo']],
      why: 'の？ = a gentle question when you notice something.', whyJa: '「の？」 = きづいた こと を やさしく きく。' },
    { id: 'e10', q: 'Saying goodbye warmly: "See you tomorrow!"', qJa: 'あたたかい さようなら：「また あした！」',
      a: ['また あした ね', 'mata ashita ne'], w: [['また あした かな', 'mata ashita ka na'], ['また あした の？', 'mata ashita no?'], ['また あした だよ', 'mata ashita da yo']],
      why: 'ね makes a goodbye soft and warm.', whyJa: '「ね」 で さようなら が やわらかく、あたたかく なる。' },
    { id: 'e11', q: 'DM a close friend: you want to see them (a soft wish).', qJa: 'DM で 「あいたい」 きもち を おくる（やわらかい ねがい）。',
      a: ['あいたい な', 'aitai na'], w: [['あいたい だよ', 'aitai da yo'], ['あいたい の？', 'aitai no?'], ['あいたい かな', 'aitai ka na']],
      why: 'な = a soft feeling to yourself. あいたい ends in -い, so no だ.', whyJa: '「な」 = じぶん への やわらかい きもち。「あいたい」 は 「い」 で おわる ので 「だ」 は いらない。' },
    { id: 'e12', q: 'Your friend asks "げんき？". Answer that you are good.', qJa: 'ともだち が 「げんき？」 と きいた。げんき だ と こたえる。',
      a: ['げんき だよ！', 'genki da yo!'], w: [['げんき よ！', 'genki yo!'], ['げんき かな', 'genki ka na'], ['げんき の？', 'genki no?']],
      why: 'げんき is a na-word → だよ. (げんき よ sounds like an old-fashioned lady.)', whyJa: 'げんき は 「な」 の ことば → だよ。（「げんき よ」 は むかし の おくさま みたい。）' }
  ];

  /* only: 'c' = したしい ひと と だけ（🤗）、'p' = しごと・おみせ で だけ（🏫）。もう一方 は 同じ文 に そろえる */
  CARDS.forEach(c => { if (c.only === 'c') { c.p = c.c; c.pw = []; } else if (c.only === 'p') c.c = c.p; });

  /* ていねい に 話す 相手（文 に 合う 人 だけ）。key = 練習 の 文 の key。ない 文 は PW_DEFAULT（v75）
     言いかえ練習・クイズ「だれ と 話してる？」で 使う */
  const PW_DEFAULT = ['cowork', 'teacher', 'new'];
  const PW = {};
  const pwSet = (keys, who) => keys.split(' ').forEach(k => { PW[k] = who; });
  pwSet('card:doko card:tsuita card:okurete rd:meet:0 rd:meet:1 rd:meet:2 rd:meet:3 rd:meet:4 rp:doko:0 rp:doko:1 rp:doko:2 ex:e13 ex:e30 ex:e51 ex:e52 ex:e53 ex:e86 ex:e87', ['cowork']);
  pwSet('gr:lets:4 ex:e05 card:taberu ex:e06 ex:e01 ex:e09 rd:dinner:0 rd:dinner:1 rd:dinner:3 rd:dinner:5 gr:lets:2 gr:lets:3 gr:want:3 rp:taberu:0 rp:taberu:1 rp:taberu:2 gr:comp:1', ['cowork', 'boss']);
  pwSet('card:muri ex:e42 card:iku rp:iku:0 rp:iku:1 rp:iku:2', ['cowork']);
  pwSet('ex:e29', ['boss', 'cowork']);
  pwSet('card:gochisou', ['shop', 'boss', 'teacher']);
  pwSet('card:arigatou card:samui', ['shop', 'cowork', 'teacher', 'new']);
  pwSet('card:matte', ['shop', 'cowork', 'boss']);
  pwSet('card:wakatta card:ohayou', ['boss', 'cowork', 'teacher']);
  pwSet('rd:cafe:1', ['shop']);
  pwSet('rd:intro:0 rd:intro:1 rd:intro:2 rd:intro:3 rd:intro:4 ex:e40 ex:e20 ex:e23 ex:e24 ex:e55 ex:e75 ex:e81 card:oyasumi', ['new']);
  pwSet('ex:e39 ex:e43 ex:e62', ['new', 'cowork']);
  pwSet('ex:e120', ['teacher', 'new']);
  const pwFor = key => PW[key] || PW_DEFAULT;

  window.CJ_DATA = { SCENES, PEOPLE, CARDS, ENDINGS, COMPARE, ENDING_QUIZ, pwFor };
})();

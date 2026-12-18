/* 🔁 型（入れかえ）＋ 🔍 くわしく（v106）
   カード の 裏 で、文 の「型」を 見つけて、ほか の ことば に 入れかえた 例 を 3つ 見せる。英語 アプリ の「型（入れかえ）」と 同じ 考え。
   KATA：[id, 正規表現（スペース を 消した かな。文末 の ！。〜 は 消す、？ は のこす）, 型 の 名前（英語）, 型 の 名前（ひらがな）,
          ひとこと（英語）, ひとこと（ひらがな）, 例 [[ひらがな, 漢字(ふりがな), 英語] ×3], 型 の 練習 の id（あれば）]
   上 から じゅん に しらべて、さいしょ に あった 1つ を 出す（くわしい 型 → ふつう の 型 の じゅん）
   CJ_TIPS.moreHtml(x, f)：ニュアンス・言いかえ・文法・型 を「🔍 くわしく」に まとめて 返す
   読み込み：common.js・cardtips-data.js・hints-data.js の あと */
(function () {
  "use strict";
  const KATA = [
    ['tai', /たい(な|なあ|の|ん)?[？?]?$/, '〜たい(な) — I want to…', '〜たい(な) ＝ 〜したい', 'Verb stem + たい. Add な to sound soft, like thinking out loud.', 'ます の かたち ＋ たい。 な を つける と やわらかい。',
      [['ラーメン たべたい な', 'ラーメン{食|た}べたいな', 'I want to eat ramen.'], ['うみ が みたい な', '{海|うみ}が{見|み}たいな', 'I want to see the sea.'], ['はやく あいたい な', '{早|はや}く{会|あ}いたいな', 'I want to see you soon.']], 'tai'],
    ['temoii', /[てで]も?いい(です)?か?[？?]$/, '〜てもいい？ — May I…?', '〜ても いい？ ＝ して いい？', 'て-form + もいい？ asks if it\'s OK. Polite: 〜てもいいですか？', 'て の かたち ＋ も いい？ で きょか を きく。',
      [['しゃしん とって も いい？', '{写真|しゃしん}{撮|と}ってもいい？', 'Can I take a photo?'], ['ここ すわって も いい？', 'ここ{座|すわ}ってもいい？', 'Can I sit here?'], ['まど あけて も いい？', '{窓|まど}{開|あ}けてもいい？', 'Can I open the window?']], 'te-mo-ii'],
    ['tekureru', /[てで](くれる|くれない|もらえる|もらえない|もらえます|くれます)か?[？?]$/, '〜てくれる？ — Could you…?', '〜て くれる？ ＝ おねがい', 'A friendly request. Softer: 〜てくれない？ Polite: 〜てもらえますか？', 'ともだち へ の おねがい。 ていねい：〜て もらえますか？',
      [['これ おしえて くれる？', 'これ{教|おし}えてくれる？', 'Can you teach me this?'], ['えき まで きて くれる？', '{駅|えき}まで{来|き}てくれる？', 'Could you come to the station?'], ['しお とって くれる？', '{塩|しお}{取|と}ってくれる？', 'Could you pass the salt?']], 'te-kureru'],
    ['kudasai', /ください$/, '〜ください — …, please', '〜ください ＝ ていねい な おねがい', 'Asking for a thing (を ください) or asking someone to do something (〜て ください).', 'もの を たのむ（〜を ください）、 して もらう（〜て ください）。',
      [['おみず ください', 'お{水|みず}ください', 'Water, please.'], ['メニュー ください', 'メニューください', 'The menu, please.'], ['ちょっと まって ください', 'ちょっと{待|ま}ってください', 'Please wait a moment.']], 'kudasai'],
    ['naide', /ないで(ね|ください)?$/, '〜ないで — Please don\'t…', '〜ないで ＝ しないで ね', 'ない-form + で = please don\'t. With ね it sounds caring.', 'ない の かたち ＋ で。 ね を つける と やさしい。',
      [['わすれないで ね', '{忘|わす}れないでね', 'Don\'t forget, OK?'], ['むり しないで ね', '{無理|むり}しないでね', 'Don\'t push yourself.'], ['しんぱい しないで', '{心配|しんぱい}しないで', 'Don\'t worry.']]],
    ['shinai', /([^わ]ない|ません)か?[？?]$/, '〜ない？ — Want to…?', '〜ない？ ＝ やわらかい さそい', 'Inviting with a negative question is soft — easy to say no. Polite: 〜ませんか？', 'ひてい で きく と、 ことわりやすい やさしい さそい。',
      [['いっしょ に いかない？', '{一緒|いっしょ}に{行|い}かない？', 'Want to go together?'], ['おちゃ しない？', 'お{茶|ちゃ}しない？', 'Want to grab a tea?'], ['えいが みない？', '{映画|えいが}{見|み}ない？', 'Want to watch a movie?']], 'shinai'],
    ['arigatou', /(ありがとう|ありがと)(ね|ございます)?$/, '〜てくれてありがとう — Thanks for…', '〜て くれて ありがとう', 'て-form + くれて ありがとう = thanks for doing it (for me).', 'して くれた こと に かんしゃ。',
      [['きて くれて ありがとう', '{来|き}てくれてありがとう', 'Thanks for coming.'], ['まって くれて ありがとう', '{待|ま}ってくれてありがとう', 'Thanks for waiting.'], ['おしえて くれて ありがとう', '{教|おし}えてくれてありがとう', 'Thanks for telling me.']]],
    ['gomen', /(ごめん|ごめんね|ごめんなさい|すみません)$/, '〜てごめん — Sorry for…', '〜て ごめん', 'て-form + ごめん = sorry for doing it. Polite: 〜て すみません.', 'した こと を あやまる。 ていねい：〜て すみません。',
      [['おくれて ごめん', '{遅|おく}れてごめん', 'Sorry I\'m late.'], ['へんじ おそく なって ごめん', '{返事|へんじ}{遅|おそ}くなってごめん', 'Sorry for the late reply.'], ['まって もらって ごめん ね', '{待|ま}ってもらってごめんね', 'Sorry to make you wait.']]],
    ['greet', /(おはよう|おめでとう|ごちそうさま|おやすみ|こんにちは|こんばんは|かんぱい)(ございます|なさい|でした)?$/, '', '', '', '', null],
    ['sou', /([しい]そう|なさそう)(だね|だよ|だ|です|ね)?$/, '〜そう — looks…', '〜そう ＝ 〜に みえる', 'Adjective stem + そう = it looks… (from what you see).', 'みた かんじ で いう。 おいしい → おいしそう。',
      [['おいしそう！', 'おいしそう！', 'That looks delicious!'], ['たのしそう だね', '{楽|たの}しそうだね', 'You look like you\'re having fun.'], ['あめ が ふりそう', '{雨|あめ}が{降|ふ}りそう', 'It looks like it\'s going to rain.']]],
    ['omou', /と?おも(う|います|って)/, '〜とおもう — I think…', '〜と おもう', 'Plain sentence + と おもう = I think (that)…', 'ふつう の ぶん ＋ と おもう。',
      [['いい と おもう', 'いいと{思|おも}う', 'I think it\'s good.'], ['あした は はれる と おもう', '{明日|あした}は{晴|は}れると{思|おも}う', 'I think it\'ll be sunny tomorrow.'], ['もう ついた と おもう', 'もう{着|つ}いたと{思|おも}う', 'I think they\'ve already arrived.']]],
    ['lets', /(しよう|よう|おう|[こそとのもろぼご]う)(っか|か|よ|ね)?[？?]?$/, '〜よう／〜おう — Let\'s…', '〜よう ＝ さそう', 'Volitional form = let\'s. Add か (〜しよっか) to sound softer. Polite: 〜ましょう.', 'さそう かたち。 〜ましょう は ていねい。',
      [['カフェ に いこう', 'カフェに{行|い}こう', 'Let\'s go to a café.'], ['しゃしん とろう', '{写真|しゃしん}{撮|と}ろう', 'Let\'s take a photo.'], ['そろそろ かえろっか', 'そろそろ{帰|かえ}ろっか', 'Shall we head home soon?']], 'ni-ikou'],
    ['suki', /(だい)?すき(だよ|だね|だ|です|なの|な|じゃない)?[？?]?$/, '〜が好き — I like…', '〜が すき', 'Use が with すき: 〜が すき. Stronger: だいすき.', 'すき の まえ は が。 もっと つよく：だいすき。',
      [['まっちゃ が すき', '{抹茶|まっちゃ}が{好|す}き', 'I like matcha.'], ['ねこ が だいすき', '{猫|ねこ}が{大好|だいす}き', 'I love cats.'], ['どんな おんがく が すき？', 'どんな{音楽|おんがく}が{好|す}き？', 'What music do you like?']], 'ga-suki'],
    ['teru', /[てで](る|いる|います)(よ|ね|の|よね|ん)?[？?]?$/, '〜てる — doing now / a state', '〜てる ＝ 〜して いる', 'て-form + いる (spoken: てる) = doing right now, or a state that continues.', 'いま して いる こと、 つづいて いる こと。',
      [['いま えき で まってる よ', '{今|いま}{駅|えき}で{待|ま}ってるよ', 'I\'m waiting at the station now.'], ['あめ ふってる ね', '{雨|あめ}{降|ふ}ってるね', 'It\'s raining, huh.'], ['なに してる の？', '{何|なに}してるの？', 'What are you doing?']]],
    ['katta', /(?<!わ|つ|む|ぶつ|な)かった(よ|ね|な|の)?[？?]?$/, '〜かった — was… (adjectives)', '〜かった ＝ い けいようし の かこ', 'い-adjective: drop い, add かった. たのしい → たのしかった.', 'い を とって かった。',
      [['たのしかった！', '{楽|たの}しかった！', 'That was fun!'], ['きょう は さむかった ね', '{今日|きょう}は{寒|さむ}かったね', 'It was cold today, huh.'], ['ケーキ おいしかった', 'ケーキおいしかった', 'The cake was good.']], 'ga-tanoshikatta'],
    ['chau', /(ちゃう|ちゃった|じゃう|じゃった)(よ|ね|の)?[？?]?$/, '〜ちゃった — ended up…', '〜ちゃった ＝ 〜して しまった', 'Spoken 〜てしまった: did it completely, or didn\'t mean to.', 'はなし ことば の「〜して しまった」。',
      [['ねぼう しちゃった', '{寝坊|ねぼう}しちゃった', 'I overslept.'], ['ぜんぶ たべちゃった', '{全部|ぜんぶ}{食|た}べちゃった', 'I ate it all.'], ['かさ わすれちゃった', '{傘|かさ}{忘|わす}れちゃった', 'I forgot my umbrella.']]],
    ['nakya', /(なきゃ|なくちゃ)(ね)?$/, '〜なきゃ — I have to…', '〜なきゃ ＝ しないと', 'Spoken form of 〜なければ(いけない).', 'はなし ことば の「しなければ いけない」。',
      [['もう かえらなきゃ', 'もう{帰|かえ}らなきゃ', 'I have to go home now.'], ['あした はやく おきなきゃ', '{明日|あした}{早|はや}く{起|お}きなきゃ', 'I have to get up early tomorrow.'], ['べんきょう しなきゃ', '{勉強|べんきょう}しなきゃ', 'I have to study.']]],
    ['kotoaru', /(こと|ことが)(ある|あります|ない|ありません)(よ|の)?[？?]?$/, '〜たことある？ — Have you ever…?', '〜た こと ある？', 'Past + ことある = have done (ever).', 'いままで に した こと が ある か。',
      [['すし たべた こと ある？', '{寿司|すし}{食|た}べたことある？', 'Have you ever eaten sushi?'], ['きょうと に いった こと ある？', '{京都|きょうと}に{行|い}ったことある？', 'Have you ever been to Kyoto?'], ['ゆき みた こと ある？', '{雪|ゆき}{見|み}たことある？', 'Have you ever seen snow?']], 'ta-koto-aru'],
    ['tsumori', /つもり/, '〜つもり — I plan to…', '〜つもり ＝ よてい', 'Your plan or intention. It can still change.', 'じぶん の けいかく。 かわる こと も ある。',
      [['らいねん にほん に いく つもり', '{来年|らいねん}{日本|にほん}に{行|い}くつもり', 'I plan to go to Japan next year.'], ['きょう は はやく ねる つもり', '{今日|きょう}は{早|はや}く{寝|ね}るつもり', 'I plan to go to bed early tonight.'], ['ケーキ を つくる つもり', 'ケーキを{作|つく}るつもり', 'I\'m planning to bake a cake.']], 'tsumori'],
    ['doko', /どこ/, '〜はどこ？ — Where is…?', '〜は どこ？', 'Put the place or thing first, then は どこ？', 'さがして いる もの ＋ は どこ？',
      [['トイレ は どこ？', 'トイレはどこ？', 'Where\'s the toilet?'], ['いま どこ？', '{今|いま}どこ？', 'Where are you now?'], ['えき は どこ です か？', '{駅|えき}はどこですか？', 'Where is the station?']], 'wa-doko'],
    ['nani', /なに|なんで(?!も)|なんの|なんじ|なんにん|なんさい/, '〜は何？ — What…?', '〜は なに？', 'なに = what. Before で/の/だ it becomes なん.', 'なに。 で・の・だ の まえ は なん。',
      [['これ なに？', 'これ{何|なに}？', 'What\'s this?'], ['なに たべたい？', '{何|なに}{食|た}べたい？', 'What do you want to eat?'], ['しゅうまつ なに する？', '{週末|しゅうまつ}{何|なに}する？', 'What are you doing this weekend?']], 'wa-nani'],
    ['dou', /どう(?!ぞ)/, '〜はどう？ — How about…?', '〜は どう？', 'どう？ = how is it / how about it?', 'どう？ ＝ どんな かんじ？ ／ これ は どう？',
      [['これ は どう？', 'これはどう？', 'How about this?'], ['しごと どう だった？', '{仕事|しごと}どうだった？', 'How was work?'], ['あした は どう？', '{明日|あした}はどう？', 'How about tomorrow?']], 'wa-dou'],
    ['dotchi', /どっち|どちら|(?<!ん)どれ(?!く)|(?<!ん)どの/, '〜とどっちがいい？ — Which one…?', '〜と 〜、 どっち が いい？', 'Choosing between things: A と B、どっち が いい？ Polite: どちら が いいですか？', 'えらぶ とき。 ていねい：どちら が いいですか？',
      [['ワイン と ビール、 どっち が いい？', 'ワインとビール、どっちがいい？', 'Wine or beer — which do you want?'], ['どっち に する？', 'どっちにする？', 'Which one will you go with?'], ['どの でぐち？', 'どの{出口|でぐち}？', 'Which exit?']]],
    ['tara', /[ただ]ら([、, ]|$)/, '〜たら — if / when…', '〜たら ＝ もし・〜した とき', 'Past + ら = if… / when… happens.', 'かこ の かたち ＋ ら。',
      [['ついたら れんらく して ね', '{着|つ}いたら{連絡|れんらく}してね', 'Message me when you arrive.'], ['あめ だったら いえ に いよう', '{雨|あめ}だったら{家|いえ}にいよう', 'If it rains, let\'s stay home.'], ['ひま だったら あそぼう', '{暇|ひま}だったら{遊|あそ}ぼう', 'If you\'re free, let\'s hang out.']], null, 'sp'],
    ['kara', /(?<!きょ|きの|ほ|ど|ちゅ|そ)(い|だ|た|[うくぐすつぬぶむる]|ない|です|ます)(から|ので)/, '〜から — because…', '〜から ＝ りゆう', 'Reason + から (casual) / ので (softer). The reason comes first.', 'りゆう が さき。 から は ふつう、 ので は やわらかい。',
      [['さむい から、 なか に はいろう', '{寒|さむ}いから、{中|なか}に{入|はい}ろう', 'It\'s cold, so let\'s go in.'], ['つかれた から、 もう ねる ね', '{疲|つか}れたから、もう{寝|ね}るね', 'I\'m tired, so I\'ll go to sleep.'], ['すぐ いく から まってて', 'すぐ{行|い}くから{待|ま}ってて', 'I\'m coming right away, so wait.']]],
    ['kedo', /けど|けれど/, '〜けど — but… / softening', '〜けど ＝ でも', 'けど = but. At the end of a sentence it softens what you say.', 'でも の いみ。 ぶん の おわり に つける と やわらかく なる。',
      [['ちょっと たかい けど、 かう', 'ちょっと{高|たか}いけど、{買|か}う', 'It\'s a bit pricey, but I\'ll buy it.'], ['さむい けど、 たのしい', '{寒|さむ}いけど、{楽|たの}しい', 'It\'s cold, but fun.'], ['あした なんだ けど…', '{明日|あした}なんだけど…', 'About tomorrow…']]],
    ['hou', /ほうが|より/, '〜のほうが — …is more (comparing)', '〜の ほう が ＝ くらべる', 'A より B の ほう が … = B is more … than A.', 'A より B の ほう が 〜。',
      [['こっち の ほう が すき', 'こっちの{方|ほう}が{好|す}き', 'I like this one better.'], ['バス より でんしゃ の ほう が はやい', 'バスより{電車|でんしゃ}の{方|ほう}が{速|はや}い', 'The train is faster than the bus.'], ['あした の ほう が いい', '{明日|あした}の{方|ほう}がいい', 'Tomorrow is better.']]],
    ['sugi', /すぎ/, '〜すぎ — too…', '〜すぎ ＝ 〜しすぎ', 'Stem + すぎる = too much. 〜すぎ！ alone is a casual reaction.', 'ふつう より おおすぎ。 〜すぎ！ だけ でも つかう。',
      [['たべすぎた', '{食|た}べすぎた', 'I ate too much.'], ['かわいすぎ！', 'かわいすぎ！', 'Way too cute!'], ['これ、 ちょっと からすぎる', 'これ、ちょっと{辛|から}すぎる', 'This is a bit too spicy.']]],
    ['kana', /かな[？?]?$|かなあ$/, '〜かな — I wonder…', '〜かな ＝ 〜だろう か', 'かな at the end = I wonder / maybe. Soft and unsure.', 'ぶん の おわり の かな ＝ はっきり しない きもち。',
      [['あした はれる かな', '{明日|あした}{晴|は}れるかな', 'I wonder if it\'ll be sunny tomorrow.'], ['なに に しよう かな', '{何|なに}にしようかな', 'What should I get, I wonder.'], ['もう ねて る かな', 'もう{寝|ね}てるかな', 'I wonder if they\'re asleep already.']]],
    ['hoshii', /ほしい/, '〜がほしい・〜てほしい — I want…', '〜が ほしい・〜て ほしい', 'もの + が ほしい = I want (a thing). て-form + ほしい = I want you to…', 'もの が ほしい。 〜して ほしい ＝ あいて に して もらいたい。',
      [['あたらしい かばん が ほしい', '{新|あたら}しいかばんがほしい', 'I want a new bag.'], ['いっしょ に きて ほしい', '{一緒|いっしょ}に{来|き}てほしい', 'I want you to come with me.'], ['じかん が ほしい', '{時間|じかん}がほしい', 'I want more time.']]],
    ['naru', /(に|く)(なった|なる|なりました|なります|なりたい)/, '〜になった・〜くなった — became…', '〜に なった・〜く なった', 'Things change: な-adj/noun + に なる, い-adj → く なる.', 'へんか。 な・めいし ＋ に なる、 い → く なる。',
      [['さむく なった ね', '{寒|さむ}くなったね', 'It\'s gotten cold, huh.'], ['げんき に なった', '{元気|げんき}になった', 'I feel better now.'], ['せんせい に なりたい', '{先生|せんせい}になりたい', 'I want to become a teacher.']]],
    ['nisuru', /に(する|します|しよう|した)/, '〜にする — I\'ll have / go with…', '〜に する ＝ きめる', 'Choosing: これ に する = I\'ll go with this.', 'えらぶ とき。 これ に する ＝ これ に きめる。',
      [['これ に する', 'これにする', 'I\'ll go with this one.'], ['まっちゃ ラテ に する', '{抹茶|まっちゃ}ラテにする', 'I\'ll have a matcha latte.'], ['あした に しよう', '{明日|あした}にしよう', 'Let\'s make it tomorrow.']]],
    ['nda', /(なん|[うくぐすつぬぶむるい]ん)だ(よ|ね|よね)?[？?]?$/, '〜んだ — explaining (you see…)', '〜んだ ＝ せつめい', 'ん だ (の だ) adds a reason or background — like "you see…". Polite: 〜んです.', 'りゆう や じじょう を せつめい する。 ていねい：〜んです。',
      [['あした テスト なんだ', '{明日|あした}テストなんだ', 'I have a test tomorrow, you see.'], ['いま いそがしい んだ', '{今|いま}{忙|いそが}しいんだ', 'I\'m busy right now, you see.'], ['ここ、 よく くる んだ', 'ここ、よく{来|く}るんだ', 'I come here a lot, actually.']]],
    ['ta', /(?<!あ|ま)([っんいしきちりぎびべめせけてねれえげみ]た|[っん]だ)(よ|ね|の|ん)?[？?]?$/, '〜た — did / happened', '〜た ＝ かこ', 'The past form of verbs. い-adjectives use 〜かった.', 'どうし の かこ。 い けいようし は 〜かった。',
      [['いま ついた よ', '{今|いま}{着|つ}いたよ', 'I just arrived.'], ['ひるごはん たべた？', '{昼|ひる}ご{飯|はん}{食|た}べた？', 'Did you eat lunch?'], ['きのう えいが みた', '{昨日|きのう}{映画|えいが}{見|み}た', 'I watched a movie yesterday.']]],
    ['nai', /(ない|なかった|ません)(よ|ね|の|な|ん)?[？?]?$/, '〜ない — not / don\'t', '〜ない ＝ ひてい', 'The negative form. Polite: 〜ません.', 'ひてい の かたち。 ていねい：〜ません。',
      [['きょう は いけない', '{今日|きょう}は{行|い}けない', 'I can\'t go today.'], ['よく わからない', 'よく{分|わ}からない', 'I don\'t really get it.'], ['おさけ は のまない', 'お{酒|さけ}は{飲|の}まない', 'I don\'t drink alcohol.']]],
    ['te', /[てで](ね|よ)?$/, '〜て(ね) — please… (casual)', '〜て(ね) ＝ して', 'て-form alone is a casual request. With ね it sounds friendly. Polite: 〜て ください.', 'て の かたち だけ で ともだち へ の おねがい。 ていねい：〜て ください。',
      [['ちょっと まって！', 'ちょっと{待|ま}って！', 'Wait a sec!'], ['これ みて！', 'これ{見|み}て！', 'Look at this!'], ['ついたら れんらく して ね', '{着|つ}いたら{連絡|れんらく}してね', 'Message me when you get there.']]],
    ['dayo', /(だ|です)(よ|ね|よね)$/, '〜だよ・〜だね — it\'s…', '〜だよ・〜だね', 'Noun / な-adj + だよ (telling) or だね (agreeing). Polite: 〜ですよ / 〜ですね.', 'めいし・な けいようし ＋ だよ（つたえる）／ だね（きょうかん）。',
      [['きょう は やすみ だよ', '{今日|きょう}は{休|やす}みだよ', 'I\'m off today.'], ['きれい だね', 'きれいだね', 'It\'s beautiful, isn\'t it?'], ['あした は あめ だって', '{明日|あした}は{雨|あめ}だって', 'They say it\'ll rain tomorrow.']]],
    ['yo', /よ$/, '〜よ — telling something new', '〜よ ＝ つたえる', 'よ at the end = "I\'m telling you" — new info for the listener.', 'あいて が しらない こと を つたえる。',
      [['いま いく よ', '{今|いま}{行|い}くよ', 'I\'m coming now.'], ['これ、 おいしい よ', 'これ、おいしいよ', 'This is good, you know.'], ['あした は ひま だ よ', '{明日|あした}は{暇|ひま}だよ', 'I\'m free tomorrow.']]],
    ['ne', /ね$/, '〜ね — sharing a feeling', '〜ね ＝ きょうかん', 'ね at the end = "right? / isn\'t it?" — you share the feeling.', 'おなじ きもち を わけあう。',
      [['いい てんき だ ね', 'いい{天気|てんき}だね', 'Nice weather, isn\'t it?'], ['おいしい ね', 'おいしいね', 'It\'s good, isn\'t it?'], ['また ね', 'またね', 'See you!']]],
    ['masu', /(です|ます|ました|でした)か?[？?]?$/, '〜です・〜ます — polite', '〜です・〜ます ＝ ていねい', 'The polite ending — for shops, work, and people you just met.', 'おみせ・しごと・はじめて の ひと に。',
      [['にほんご を べんきょう して います', '{日本語|にほんご}を{勉強|べんきょう}しています', 'I\'m studying Japanese.'], ['よろしく おねがい します', 'よろしくお{願|ねが}いします', 'Nice to meet you.'], ['これ は いくら です か？', 'これはいくらですか？', 'How much is this?']]]
  ];

  // 文（かな）から 型 を 1つ さがす
  function kataFor(kana) {
    const sp = String(kana || '').trim().replace(/[！!。〜~ー…♪]+$/, ''), s = sp.replace(/\s/g, '');   // sp ＝ スペース つき（ことば の 切れ目 が いる 型 用）
    if (!s) return null;
    for (const k of KATA) if (k[1].test(k[8] === 'sp' ? sp : s)) return k[6] ? k : null;   // ex が null（あいさつ）は 型 なし
    return null;
  }

  // 🔍 くわしく の 開け閉め（描き直して も そのまま）
  // v121：「🔍 くわしく」は さいしょ は とじて いる（Duolingo の「Explain」の ように タップ で ひらく）。
  // おなじ カード の あいだ だけ ひらいた ところ を おぼえる（カード が かわったら ぜんぶ とじる）
  const openSec = new Set(); let openKey = '';
  document.addEventListener('toggle', e => { const d = e.target; if (d && d.dataset && d.dataset.mo) { if (d.open) openSec.add(d.dataset.mo); else openSec.delete(d.dataset.mo); } }, true);

  // 📖 文法 の id と 🔁 型 の id の 対応（おなじ なら 型 の せつめい は はぶく）
  const SAME = { temoii: 'temoii', tekureru: 'tekureru', kudasai: 'tekudasai', tai: 'tai', shinai: 'naiInvite', lets: 'lets', teru: 'teiru', kotoaru: 'exp', tsumori: 'plan', kara: 'kara', kedo: 'kedo', tara: 'tara', omou: 'omou', hou: 'comp', sugi: 'sugi', kana: 'kana', chau: 'chau', nakya: 'nakya' };
  function kataHtml(k, skipNote) {
    const esc = CJ.esc, ja = CJ.lang() === 'ja';
    return (skipNote ? '' : '<div class="mo-note">' + esc(ja ? CJ.jaText(k[5]) : k[4]) + '</div>') + k[6].map(e =>
      '<div class="mo-ex"><button type="button" class="tiny-btn" data-say="' + esc(e[0]) + '" aria-label="' + esc(CJ.t('say.play')) + '">🔊</button> <span class="ja">' + CJ.jaHtml([e[0], '', e[1]]) + '</span><div class="muted">' + esc(e[2]) + '</div></div>').join('') +
      (k[7] ? '<a class="mo-link" href="pattern.html">' + esc(CJ.t('mo.toPat')) + '</a>' : '');
  }
  // x：文 の 倉庫 の item、f：いま 見せて いる 言い方 [かな, ローマ字, 漢字]
  function moreSecs(x, f) { return moreHtml(x, f, true); }   // v122：「🔍 くわしく」の 画面 用（[{id, head, body}]）
  function moreHtml(x, f, asList) {
    if (!window.CJ) return '';
    const esc = CJ.esc, t = CJ.t, T = window.CJ_TIPS, ja = CJ.lang() === 'ja', form = f || x.c;
    if (openKey !== (x.key || x.c[0])) { openSec.clear(); openKey = x.key || x.c[0]; }
    const sec = (id, cls, head, sub, body) => body ? '<details class="mo-sec ' + cls + '" data-mo="' + id + '"' + (openSec.has(id) ? ' open' : '') + '><summary><b>' + esc(head) + '</b>' + (sub ? ' <span class="mo-sub">' + sub + '</span>' : '') + '</summary><div class="mo-body">' + body + '</div></details>' : '';
    // 🎨 ニュアンス
    const nu = CJ.nuanceOf ? CJ.nuanceOf(x.key) : '';
    const nuHtml = nu ? String(nu).split(/(?<=[.!?])\s+(?=[A-Z〜ぁ-んァ-ヶ一-龯"(“])/).map(l => '<div class="mo-line">' + esc(l) + '</div>').join('') : '';
    // 🔄 言いかえ：💡 こうも いえる（ヒント）＋ ことば の 入れかえ ＋ 🙇 ていねい ＋ 🔥 スラング
    const HN = window.CJ_HINTS, h = HN && HN.get && HN.get(x.key, x.pid), sw = T.swapFor(form[0]);
    const alt = (h && h[1] ? '<div class="mo-also">💡 ' + esc(h[1]) + '</div>' : '') + T.swapHtml(x, form) + (x.only ? '' : CJ.politeHtml(x.c[0], x.p) + CJ.slangHtml(x.c[0]));
    // 📖 文法
    const rs = T.grammarFor([x.c && x.c[0], x.p && x.p[0]]);
    // 🔁 型
    const k = kataFor(form[0]) || kataFor(x.c[0]);
    const grBody = rs.length ? rs.map(r => '<div class="mo-gr-item"><b>' + esc(ja ? CJ.jaText(r[5]) : r[2]) + '</b><div>' + esc(ja ? CJ.jaText(r[6]) : r[3]) + (r[4] ? ' <a href="grammar.html?g=' + r[4] + '">' + esc(t('ct.more')) + ' →</a>' : '') + '</div></div>').join('') : '';
    const secs = [];
    const add = (id, head, sub, body) => { if (body) secs.push({ id, head, sub, body }); };
    add('nu', t('mo.nu'), '', nuHtml);
    add('alt', t('mo.alt'), '', alt);
    add('gr', t('mo.gr'), '', grBody);
    add('pr', t('mo.pr'), '', '<div class="mo-pr-r">' + esc(form[1] || '') + '</div><div>' + CJ.sayBtns(form[0]) + '</div><div class="muted mo-pr-tip">' + esc(t('mo.prTip')) + '</div>' +
      '<a class="mo-link" target="_blank" rel="noopener" href="https://youglish.com/pronounce/' + encodeURIComponent(CJ.plain(form[2] || form[0])) + '/japanese">🎧 YouGlish ↗</a>');
    add('kata', t('mo.kata'), '', k ? kataHtml(k, rs.some(r => r[0] === SAME[k[0]])) : '');
    if (asList) return secs;
    const body =
      sec('nu', 'mo-nu', t('mo.nu'), '', nuHtml) +
      sec('alt', 'mo-alt', t('mo.alt'), sw.length ? '<span class="ja">' + esc(sw.map(s => s.w).join('・')) + '</span>' : '', alt) +
      sec('gr', 'mo-gr', t('mo.gr'), rs.length ? esc(rs.map(r => ja ? CJ.jaText(r[5]).split(' ＝')[0] : r[2].split(' = ')[0]).join('・')) : '', grBody) +
      // 🗣️ はつおん：ローマ字・ふつう／ゆっくり・YouGlish
      sec('pr', 'mo-pr', t('mo.pr'), '<span class="romaji">' + esc(form[1] || '') + '</span>', '<div class="mo-pr-r">' + esc(form[1] || '') + '</div><div>' + CJ.sayBtns(form[0]) + '</div><div class="muted mo-pr-tip">' + esc(t('mo.prTip')) + '</div>' +
        '<a class="mo-link" target="_blank" rel="noopener" href="https://youglish.com/pronounce/' + encodeURIComponent(CJ.plain(form[2] || form[0])) + '/japanese">🎧 YouGlish ↗</a>') +
      sec('kata', 'mo-kata', t('mo.kata'), k ? esc(ja ? CJ.jaText(k[3]).split(' ＝')[0] : k[2].split(' — ')[0]) : '', k ? kataHtml(k, rs.some(r => r[0] === SAME[k[0]])) : '');
    if (!body) return '';
    return '<details class="mo-wrap" data-mo="more"' + (openSec.has('more') ? ' open' : '') + '><summary><b>' + esc(t('mo.title')) + '</b> <span class="mo-sub">' + esc(t('mo.subs')) + '</span></summary>' + body + '</details>';
  }

  window.CJ_TIPS = Object.assign(window.CJ_TIPS || {}, { KATA, kataFor, moreHtml, moreSecs });
})();

/* 🎧 長文リスニング（listen.html）のデータ
   ともだち が あなた に 話す、ふだん の 話し言葉 の 長文（作った文。実際 の 会話 では ない）。
   s: [日本語, 英語]
     日本語 は ことば ごと に スペース で 区切る（ひらがな 表示 の とき だけ スペース を 見せる）。漢字 は {漢字|よみ}。
     [[表示]] が 聞き取り の ターゲット。活用 した 形 は [[表示=辞書の形]]（例：[[{寒|さむ}かった=さむい]]）
   q: [[質問 英語, 質問 ひらがな], [[選択肢 英語, ひらがな], …], 正解 の 番号]
   LISTEN_WORDS: { 辞書の形（ひらがな）: [種類 i=い形容詞・na=な形容詞・adv=副詞・verb=動詞, 意味（英語）, ローマ字, 漢字(ふりがな)] } */
(function () {
  window.LISTEN_WORDS = {
    // い形容詞
    'いそがしい': ['i', 'busy', 'isogashii', '{忙|いそが}しい'], 'おいしい': ['i', 'tasty, delicious', 'oishii', 'おいしい'],
    'さむい': ['i', 'cold (weather)', 'samui', '{寒|さむ}い'], 'あたたかい': ['i', 'warm', 'atatakai', '{温|あたた}かい'],
    'こわい': ['i', 'scary', 'kowai', '{怖|こわ}い'], 'たのしい': ['i', 'fun', 'tanoshii', '{楽|たの}しい'],
    'ひろい': ['i', 'spacious, wide', 'hiroi', '{広|ひろ}い'], 'うれしい': ['i', 'happy, glad', 'ureshii', '{嬉|うれ}しい'],
    'さびしい': ['i', 'lonely', 'sabishii', '{寂|さび}しい'], 'ねむい': ['i', 'sleepy', 'nemui', '{眠|ねむ}い'],
    'やさしい': ['i', 'kind, gentle', 'yasashii', '{優|やさ}しい'], 'かわいい': ['i', 'cute', 'kawaii', 'かわいい'],
    'あつい': ['i', 'hot (weather)', 'atsui', '{暑|あつ}い'], 'たかい': ['i', 'expensive, high', 'takai', '{高|たか}い'],
    // な形容詞
    'げんき': ['na', 'energetic, well', 'genki', '{元気|げんき}'], 'すき': ['na', 'liked, favorite', 'suki', '{好|す}き'],
    'だいじ': ['na', 'important, precious', 'daiji', '{大事|だいじ}'], 'きれい': ['na', 'beautiful, clean', 'kirei', 'きれい'],
    'ゆうめい': ['na', 'famous', 'yuumei', '{有名|ゆうめい}'], 'ざんねん': ['na', 'too bad, disappointing', 'zannen', '{残念|ざんねん}'],
    'しずか': ['na', 'quiet', 'shizuka', '{静|しず}か'], 'ひま': ['na', 'free (not busy)', 'hima', '{暇|ひま}'],
    'たいへん': ['na', 'hard, tough', 'taihen', '{大変|たいへん}'], 'じょうず': ['na', 'good at', 'jouzu', '{上手|じょうず}'],
    // 副詞
    'すごく': ['adv', 'really, very', 'sugoku', 'すごく'], 'ずっと': ['adv', 'all the time, the whole time', 'zutto', 'ずっと'],
    'ちょっと': ['adv', 'a little', 'chotto', 'ちょっと'], 'やっと': ['adv', 'finally', 'yatto', 'やっと'],
    'ほんとうに': ['adv', 'really, truly', 'hontou ni', '{本当|ほんとう}に'], 'いつも': ['adv', 'always', 'itsumo', 'いつも'],
    'ゆっくり': ['adv', 'slowly, relaxed', 'yukkuri', 'ゆっくり'], 'たぶん': ['adv', 'probably', 'tabun', 'たぶん'],
    'たまに': ['adv', 'once in a while', 'tama ni', 'たまに'], 'きっと': ['adv', 'surely', 'kitto', 'きっと'],
    'ぜったい': ['adv', 'definitely', 'zettai', '{絶対|ぜったい}'], 'いっしょに': ['adv', 'together', 'issho ni', '{一緒|いっしょ}に'],
    'また': ['adv', 'again', 'mata', 'また'], 'もう': ['adv', 'already', 'mou', 'もう'], 'すぐ': ['adv', 'soon, right away', 'sugu', 'すぐ'],
    'まだ': ['adv', 'still, not yet', 'mada', 'まだ'], 'けっこう': ['adv', 'quite, pretty', 'kekkou', 'けっこう'],
    // 動詞
    'たべる': ['verb', 'to eat', 'taberu', '{食|た}べる'], 'かえる': ['verb', 'to go home', 'kaeru', '{帰|かえ}る'],
    'みる': ['verb', 'to see, to watch', 'miru', '{見|み}る'], 'がんばる': ['verb', 'to do your best', 'ganbaru', '{頑張|がんば}る'],
    'ねる': ['verb', 'to sleep', 'neru', '{寝|ね}る'], 'まつ': ['verb', 'to wait', 'matsu', '{待|ま}つ'],
    'あう': ['verb', 'to meet', 'au', '{会|あ}う'], 'つくる': ['verb', 'to make, to cook', 'tsukuru', '{作|つく}る'],
    'いく': ['verb', 'to go', 'iku', '{行|い}く'], 'でかける': ['verb', 'to go out', 'dekakeru', '{出|で}かける'],
    'あるく': ['verb', 'to walk', 'aruku', '{歩|ある}く'], 'わすれる': ['verb', 'to forget', 'wasureru', '{忘|わす}れる'],
    'よやくする': ['verb', 'to book, to reserve', 'yoyaku suru', '{予約|よやく}する'], 'おもう': ['verb', 'to think', 'omou', '{思|おも}う'],
    'のむ': ['verb', 'to drink', 'nomu', '{飲|の}む'], 'きにする': ['verb', 'to worry about, to mind', 'ki ni suru', '{気|き}にする'],
    'つかれる': ['verb', 'to get tired', 'tsukareru', '{疲|つか}れる'],
    // v97：N4・N3 の 長文 用
    'かんたん': ['na', 'easy, simple', 'kantan', '{簡単|かんたん}'], 'からい': ['i', 'spicy, hot', 'karai', '{辛|から}い'], 'とおい': ['i', 'far', 'tooi', '{遠|とお}い'],
    'はじめて': ['adv', 'for the first time', 'hajimete', '{初|はじ}めて'], 'ぜんぜん': ['adv', '(not) at all', 'zenzen', '{全然|ぜんぜん}'], 'おもいきって': ['adv', 'boldly, making up your mind', 'omoikitte', '{思|おも}い{切|き}って'],
    'おしえる': ['verb', 'to teach, to tell', 'oshieru', '{教|おし}える'], 'ひっこす': ['verb', 'to move (house)', 'hikkosu', '{引|ひ}っ{越|こ}す'], 'くる': ['verb', 'to come', 'kuru', '{来|く}る'], 'おごる': ['verb', 'to treat (pay for someone)', 'ogoru', 'おごる'],
    // 🔥 スラング（友だち どうし）
    'やばい': ['i', 'amazing / crazy (good or bad) — slang', 'yabai', 'やばい'], 'うまい': ['i', 'tasty (casual)', 'umai', 'うまい'],
    'だるい': ['i', 'tiring, ugh, a drag — slang', 'darui', 'だるい'], 'エモい': ['i', 'emotional, nostalgic, touching — slang', 'emoi', 'エモい'],
    'よゆう': ['na', 'easy, no problem — slang', 'yoyuu', '{余裕|よゆう}'],
    'マジで': ['adv', 'seriously, for real — slang', 'maji de', 'マジで'], 'ガチで': ['adv', 'seriously, totally — slang', 'gachi de', 'ガチで'],
    'めっちゃ': ['adv', 'so, really — slang', 'meccha', 'めっちゃ'], 'ちょー': ['adv', 'super — slang', 'choo', '{超|ちょー}'],
    'ビビる': ['verb', 'to get scared — slang', 'bibiru', 'ビビる'], 'ばえる': ['verb', 'to look great in photos — slang', 'baeru', '{映|ば}える']
  };

  window.LISTEN_LONG = [
    { id: 'J01', lv: 1, title: ['A busy day at work', 'しごと が いそがしかった ひ'],
      q: [[['How was your friend\'s day?', 'ともだち の いちにち は どうだった？'], [['Very busy', 'すごく いそがしかった'], ['Relaxing', 'ゆっくり できた'], ['He was sick', 'びょうき だった']], 0],
          [['What will he do tonight?', 'こんや は なに を する？'], [['Go to bed early', 'はやく ねる'], ['Go out to eat', 'ごはん を たべに いく'], ['Study', 'べんきょう する']], 0]],
      s: [
        ['{今日|きょう} は {仕事|しごと} が [[すごく]] [[{忙|いそが}しかった=いそがしい]]。', 'Work was really busy today.'],
        ['{朝|あさ} から [[ずっと]] {会議|かいぎ} だった よ。', 'I had meetings all day, from the morning on.'],
        ['{昼|ひる}ご{飯|はん} も [[ちょっと]] しか [[{食|た}べられなかった=たべる]]。', 'I could only eat a little lunch.'],
        ['{今|いま} [[やっと]] {家|いえ} に [[{帰|かえ}った=かえる]]。', 'I finally got home just now.'],
        ['[[{本当|ほんとう}に=ほんとうに]] [[{疲|つか}れた=つかれる]]〜。', 'I\'m really tired.'],
        ['でも メッセージ を [[{見|み}て=みる]] [[{元気|げんき}=げんき]] に なった。', 'But your message cheered me up.'],
        ['{今日|きょう} は {早|はや}く [[{寝|ね}る=ねる]] ね。', 'I\'ll go to bed early tonight.'],
        ['そっち も {勉強|べんきょう} [[{頑張|がんば}って=がんばる]] ね！', 'Good luck with your studies too!']
      ] },
    { id: 'J02', lv: 1, title: ['What to eat tonight?', 'こんや なに たべる？'],
      q: [[['What does your friend want to eat?', 'ともだち は なに が たべたい？'], [['Ramen', 'ラーメン'], ['Sushi', 'おすし'], ['Pizza', 'ピザ']], 0],
          [['Where will they meet?', 'どこ で あう？'], [['At the station', 'えき'], ['At the restaurant', 'おみせ'], ['At home', 'いえ']], 0]],
      s: [
        ['ねえ、{今夜|こんや} {何|なに} [[{食|た}べたい=たべる]]？', 'Hey, what do you want to eat tonight?'],
        ['{僕|ぼく} は ラーメン が いい な。', 'I\'d like ramen.'],
        ['{駅|えき} の {近|ちか}く に [[すごく]] [[おいしい]] お{店|みせ} が ある んだ。', 'There\'s a really good place near the station.'],
        ['でも [[いつも]] {混|こ}んでる から、[[ちょっと]] [[{待|ま}つ=まつ]] かも。', 'But it\'s always busy, so we might wait a bit.'],
        ['[[{寒|さむ}い=さむい]] から、[[{温|あたた}かい=あたたかい]] もの が いい よね。', 'It\'s cold, so something warm sounds good, right?'],
        ['いや なら、イタリアン でも いい よ。', 'If you don\'t feel like it, Italian is fine too.'],
        ['7{時|じ} に {駅|えき} で [[{会|あ}おう=あう]]！', 'Let\'s meet at the station at 7!']
      ] },
    { id: 'J03', lv: 1, title: ['A lazy Sunday at home', 'いえ で ゆっくり する にちようび'],
      q: [[['What will they do?', 'ふたり は なに を する？'], [['Watch a movie at home', 'いえ で えいが を みる'], ['Go hiking', 'ハイキング に いく'], ['Go shopping', 'かいもの に いく']], 0],
          [['Who will make lunch?', 'ひるごはん は だれ が つくる？'], [['Your friend', 'ともだち'], ['You', 'あなた'], ['They will eat out', 'そと で たべる']], 0]],
      s: [
        ['{今日|きょう} は {一日|いちにち} [[ゆっくり]] したい な。', 'I want to take it easy all day today.'],
        ['{外|そと} は [[{寒|さむ}い=さむい]] し、{家|いえ} で {映画|えいが} を [[{見|み}よう=みる]] よ。', 'It\'s cold outside, so let\'s watch a movie at home.'],
        ['たしか、[[{怖|こわ}い=こわい]] {映画|えいが} が [[{好|す}き=すき]] だよね。', 'If I remember right, you like scary movies.'],
        ['{僕|ぼく} は [[ちょっと]] [[{怖|こわ}い=こわい]] けど、[[{一緒|いっしょ}に=いっしょに]] {見|み}れば {大丈夫|だいじょうぶ}。', 'They scare me a little, but if we watch together, I\'ll be okay.'],
        ['{昼|ひる}ご{飯|はん} は {僕|ぼく} が [[{作|つく}る=つくる]] ね。', 'I\'ll make lunch.'],
        ['[[たぶん]] カレー に する。', 'Probably curry.'],
        ['[[たまに]] は こういう {日|ひ} も [[{大事|だいじ}=だいじ]] だよね。', 'Days like this are important once in a while, aren\'t they?']
      ] },
    { id: 'J04', lv: 2, title: ['A day trip to Kyoto', 'きょうと に ひがえり りょこう'],
      q: [[['Why should they leave early?', 'どうして あさ はやく でかける？'], [['There will be many people', 'ひと が おおい から'], ['The train is expensive', 'でんしゃ が たかい から'], ['It will rain', 'あめ が ふる から']], 0],
          [['What shouldn\'t you forget?', 'なに を わすれないで？'], [['Warm clothes', 'あたたかい ふく'], ['Her ticket', 'きっぷ'], ['An umbrella', 'かさ']], 0]],
      s: [
        ['{今度|こんど} の {土曜日|どようび}、{京都|きょうと} に [[{行|い}かない=いく]]？', 'Do you want to go to Kyoto this Saturday?'],
        ['{今|いま} {紅葉|こうよう} が [[すごく]] [[きれい]] らしい よ。', 'I heard the autumn leaves are really beautiful right now.'],
        ['でも {人|ひと} が {多|おお}い から、{朝|あさ} {早|はや}く [[{出|で}かけよう=でかける]]。', 'But there will be lots of people, so let\'s leave early in the morning.'],
        ['お{寺|てら} を [[{見|み}たら=みる]]、[[ゆっくり]] [[{歩|ある}いて=あるく]] {抹茶|まっちゃ} の お{店|みせ} に [[{行|い}こう=いく]]。', 'After seeing the temples, let\'s take a slow walk to a matcha café.'],
        ['あそこ の パフェ は [[{本当|ほんとう}に=ほんとうに]] [[{有名|ゆうめい}=ゆうめい]] なんだ。', 'Their parfait is really famous.'],
        ['{夜|よる} は [[きっと]] [[{寒|さむ}く=さむい]] なる から、[[{暖|あたた}かい=あたたかい]] {服|ふく} を [[{忘|わす}れないで=わすれる]] ね。', 'It will surely get cold at night, so don\'t forget warm clothes.'],
        ['{新幹線|しんかんせん} の {切符|きっぷ} は {僕|ぼく} が [[{予約|よやく}して=よやくする]] おく ね。', 'I\'ll book the bullet train tickets.'],
        ['[[{絶対|ぜったい}=ぜったい]] [[{楽|たの}しい=たのしい]] と [[{思|おも}う=おもう]]！', 'I think it will definitely be fun!']
      ] },
    { id: 'J05', lv: 2, title: ['Winter lights', 'ふゆ の イルミネーション'],
      q: [[['When did your friend see the lights?', 'ともだち は いつ イルミネーション を みた？'], [['On the way home from work', 'しごと の かえり'], ['On Sunday', 'にちようび'], ['Last year', 'きょねん']], 0],
          [['What will they drink after?', 'みた あと に なに を のむ？'], [['Something warm', 'あたたかい のみもの'], ['Beer', 'ビール'], ['Nothing', 'なにも のまない']], 0]],
      s: [
        ['{最近|さいきん} {急|きゅう}に [[{寒|さむ}く=さむい]] なった ね。', 'It suddenly got cold recently, didn\'t it?'],
        ['{駅|えき} の {前|まえ} で イルミネーション が {始|はじ}まった よ。', 'The illuminations started in front of the station.'],
        ['{昨日|きのう} {仕事|しごと} の {帰|かえ}り に [[ちょっと]] [[{見|み}た=みる]] けど、[[すごく]] [[きれい]] だった。', 'I saw them for a bit on my way home from work yesterday — they were really beautiful.'],
        ['{今度|こんど} [[{一緒|いっしょ}に=いっしょに]] [[{行|い}こう=いく]] よ。', 'Let\'s go together next time.'],
        ['{夜|よる} は {人|ひと} が {多|おお}い けど、{平日|へいじつ} なら [[たぶん]] {大丈夫|だいじょうぶ}。', 'It\'s crowded at night, but on a weekday it\'s probably okay.'],
        ['[[{見|み}た=みる]] あと は [[{温|あたた}かい=あたたかい]] {飲|の}み{物|もの} を [[{飲|の}もう=のむ]]。', 'After we see them, let\'s have a warm drink.'],
        ['[[{一緒|いっしょ}=いっしょに]] だと、[[{寒|さむ}くても=さむい]] [[{楽|たの}しい=たのしい]] な。', 'With you, it\'s fun even when it\'s cold.'],
        ['{写真|しゃしん} も いっぱい {撮|と}ろう ね！', 'Let\'s take lots of photos too!']
      ] },
    { id: 'J06', lv: 3, title: ['Change of plans', 'よてい を かえよう'],
      q: [[['Why are they changing plans?', 'どうして よてい を かえる？'], [['Rain is forecast', 'あめ の よほう だから'], ['The friend is sick', 'ともだち が びょうき だから'], ['The café is closed', 'カフェ が やすみ だから']], 0],
          [['What is the new plan?', 'あたらしい よてい は？'], [['Sleep in and go to a café', 'ゆっくり ねて カフェ に いく'], ['Go hiking anyway', 'やっぱり ハイキング に いく'], ['Stay home all day', 'いちにち いえ に いる']], 0]],
      s: [
        ['{明日|あした} の ハイキング なんだ けど、{天気予報|てんきよほう} を [[{見|み}たら=みる]] {雨|あめ} だって。', 'About tomorrow\'s hike — I checked the forecast, and it says rain.'],
        ['[[すごく]] {楽|たの}しみ に して た から、[[{本当|ほんとう}に=ほんとうに]] [[{残念|ざんねん}=ざんねん]]。', 'I was really looking forward to it, so it\'s a real shame.'],
        ['{山|やま} は {滑|すべ}りやすい し、{無理|むり} しない ほう が いい と [[{思|おも}う=おもう]]。', 'The mountain gets slippery, so I think we shouldn\'t push it.'],
        ['{代|か}わり に、{昼|ひる} まで [[ゆっくり]] [[{寝|ね}て=ねる]]、カフェ で まったり しない？', 'Instead, why don\'t we sleep in until noon and relax at a café?'],
        ['[[{静|しず}か=しずか]] で [[{広|ひろ}い=ひろい]] カフェ を {見|み}つけた んだ。', 'I found a quiet, spacious café.'],
        ['ハイキング は {来週|らいしゅう}、{晴|は}れたら [[また]] [[{行|い}こう=いく]]。', 'Let\'s try the hike again next week if it\'s sunny.'],
        ['あ、でも どうしても [[{行|い}きたい=いく]] なら、[[{気|き}にしないで=きにする]] {言|い}って ね。', 'Oh, but if you really want to go, just tell me — don\'t worry about it.'],
        ['{僕|ぼく} は どっち でも [[{嬉|うれ}しい=うれしい]] から。', 'Either way makes me happy.']
      ] },
    // 📚 v97：N4・N3 の 長文
    { id: 'J07', lv: 2, title: ['Cooking for the first time', 'はじめて の りょうり'],
      q: [[['What did your friend cook?', 'ともだち は なに を つくった？'], [['Curry', 'カレー'], ['Pasta', 'パスタ'], ['Ramen', 'ラーメン']], 0],
          [['How did it taste?', 'あじ は どうだった？'], [['A bit too spicy, but good', 'ちょっと からすぎた けど おいしかった'], ['Too sweet', 'あますぎた'], ['Not good', 'おいしくなかった']], 0]],
      s: [
        ['{昨日|きのう}、[[{初|はじ}めて=はじめて]] カレー を [[{作|つく}って=つくる]] みた よ。', 'Yesterday I tried making curry for the first time.'],
        ['スーパー で {野菜|やさい} を {買|か}う の を [[{忘|わす}れて=わすれる]]、もう {一回|いっかい} {行|い}った。', 'I forgot to buy vegetables at the supermarket, so I went back again.'],
        ['{作|つく}り{方|かた} は [[{簡単|かんたん}=かんたん]] だ と {思|おも}って た けど、[[{結構|けっこう}=けっこう]] [[{大変|たいへん}=たいへん]] だった。', 'I thought it would be easy, but it was quite hard.'],
        ['[[ちょっと]] [[{辛|から}すぎた=からい]] けど、[[おいしかった=おいしい]]！', 'It was a little too spicy, but it was good!'],
        ['{今度|こんど} [[{食|た}べて=たべる]] みて ほしい な。', 'I\'d like you to try it next time.'],
        ['{料理|りょうり} が [[{上手|じょうず}=じょうず]] に なったら、パスタ も {作|つく}れる よう に なりたい。', 'Once I get better at cooking, I want to be able to make pasta too.'],
        ['そっち の {好|す}きな {料理|りょうり} も [[{教|おし}えて=おしえる]] くれる？', 'Will you tell me your favorite dish, too?']
      ] },
    { id: 'J08', lv: 3, title: ['Moving to a new place', 'ひっこし'],
      q: [[['Why is your friend moving?', 'どうして ひっこす？'], [['The current place is far from the station', 'いま の へや は えき から とおい'], ['The rent is too high', 'やちん が たかすぎる'], ['The neighbors are noisy', 'となり が うるさい']], 0],
          [['What will your friend do to thank you for helping?', 'てつだったら、 おれい に なに を する？'], [['Treat you to dinner', 'ゆうはん を おごる'], ['Bake bread', 'パン を やく'], ['Buy you clothes', 'ふく を かう']], 0]],
      s: [
        ['{実|じつ} は、{来月|らいげつ} [[{引|ひ}っ{越|こ}す=ひっこす]] こと に なった んだ。', 'Actually, it\'s been decided that I\'m moving next month.'],
        ['{今|いま} の {部屋|へや} は {駅|えき} から [[{遠|とお}くて=とおい]]、{毎朝|まいあさ} [[{大変|たいへん}=たいへん]] だった から。', 'My current place is far from the station, so every morning was hard.'],
        ['{新|あたら}しい {部屋|へや} は {前|まえ} より [[{広|ひろ}い=ひろい]] し、{窓|まど} から {公園|こうえん} が {見|み}える らしい。', 'The new place is bigger than before, and apparently you can see a park from the window.'],
        ['ただ、{荷物|にもつ} が {多|おお}すぎて、{片付|かたづ}け が [[{全然|ぜんぜん}=ぜんぜん]] {終|お}わらない。', 'But I have too much stuff, and the packing just won\'t end.'],
        ['{要|い}らない {服|ふく} は [[{思|おも}い{切|き}って=おもいきって]] {捨|す}てる こと に した。', 'I made up my mind to throw away clothes I don\'t need.'],
        ['{引|ひ}っ{越|こ}し が {終|お}わったら、[[{絶対|ぜったい}=ぜったい]] {遊|あそ}び に [[{来|き}て=くる]] ね。', 'When the move is done, you have to come over.'],
        ['{近|ちか}く に おいしそう な パン{屋|や} も ある から、[[{一緒|いっしょ}に=いっしょに]] {行|い}こう。', 'There\'s a bakery nearby that looks good, so let\'s go together.'],
        ['{手伝|てつだ}って くれたら、お{礼|れい} に {夕飯|ゆうはん} [[おごる=おごる]] よ！', 'If you help me, I\'ll treat you to dinner as a thank-you!']
      ] },
    // 🔥 スラング たっぷり の 長文（友だち どうし の ノリ。作った 会話）
    { id: 'S01', lv: 1, slang: true, title: ['🔥 Ramen this weekend?', '🔥 しゅうまつ ラーメン いこ'],
      q: [[['What is the plan?', 'よてい は？'], [['Ramen, then a café', 'ラーメン の あと カフェ'], ['A movie', 'えいが'], ['Hiking', 'ハイキング']], 0],
          [['When will they meet?', 'いつ あう？'], [['Saturday at 12', 'どようび の 12じ'], ['Sunday at 12', 'にちようび の 12じ'], ['Saturday night', 'どようび の よる']], 0]],
      s: [
        ['おつ〜！ {今日|きょう} [[マジで=マジで]] [[{寒|さむ}すぎ=さむい]] じゃない？', 'Hey! Isn\'t it seriously way too cold today?'],
        ['{週末|しゅうまつ}、[[{暇|ひま}=ひま]]？', 'Are you free this weekend?'],
        ['{駅前|えきまえ} の {新|あたら}しい ラーメン {屋|や}、[[めっちゃ]] [[うまい]] らしい よ。', 'They say the new ramen place by the station is super good.'],
        ['ちょっと {並|なら}ぶ かも だけど、[[{余裕|よゆう}=よゆう]] っしょ。', 'We might have to wait a bit, but that\'s no problem, right?'],
        ['{食|た}べたら、カフェ で [[ゆっくり]] しよ。', 'After eating, let\'s chill at a café.'],
        ['じゃ、{土曜日|どようび} の 12{時|じ} に {駅|えき} で！ [[{超|ちょー}=ちょー]] {楽|たの}しみ〜！', 'So, Saturday at 12 at the station! Super excited!']
      ] },
    { id: 'S02', lv: 2, slang: true, title: ['🔥 That café was amazing', '🔥 あの カフェ やばかった'],
      q: [[['How was the parfait?', 'パフェ は どうだった？'], [['Really good', 'めっちゃ うまかった'], ['Too sweet', 'あますぎた'], ['Sold out', 'うりきれ だった']], 0],
          [['What was not so good?', 'よく なかった の は？'], [['The crowded train home', 'かえり の でんしゃ が こんでた'], ['The price', 'ねだん'], ['The rain', 'あめ']], 0]],
      s: [
        ['{昨日|きのう} の カフェ、[[マジで=マジで]] [[やばかった=やばい]]。', 'Yesterday\'s café was seriously amazing.'],
        ['パフェ が [[めっちゃ]] [[うまかった=うまい]] よね。', 'The parfait was so good, right?'],
        ['しかも お{店|みせ} の {中|なか}、[[{超|ちょー}=ちょー]] [[ばえてた=ばえる]] し。', 'And the inside looked super great in photos.'],
        ['でも {帰|かえ}り の {電車|でんしゃ} は [[ガチで=ガチで]] {混|こ}んでて、[[だるかった=だるい]]〜。', 'But the train home was seriously crowded — what a drag.'],
        ['{今日|きょう} は [[ずっと]] [[{眠|ねむ}すぎる=ねむい]]。', 'I\'ve been so sleepy all day today.'],
        ['また {行|い}こ！ {次|つぎ} は [[{絶対|ぜったい}=ぜったい]] チーズケーキ [[{食|た}べる=たべる]]！', 'Let\'s go again! Next time I\'m definitely having the cheesecake!'],
        ['あ、あそこ の {夜景|やけい} も [[エモい=エモい]] らしい よ。', 'Oh, and they say the night view there is really moving.']
      ] },
    { id: 'S03', lv: 3, slang: true, title: ['🔥 Horror movie night', '🔥 ホラー えいが の よる'],
      q: [[['How was the movie for your friend?', 'ともだち に とって えいが は どうだった？'], [['Seriously scary', 'ガチで こわかった'], ['Boring', 'つまらなかった'], ['Funny', 'おもしろかった']], 0],
          [['What does he want to watch next time?', 'つぎ は なに を みたい？'], [['A really moving movie', 'エモい えいが'], ['Another horror movie', 'また ホラー'], ['A comedy', 'コメディ']], 0]],
      s: [
        ['ねえ、{昨日|きのう} の ホラー {映画|えいが}、[[ガチで=ガチで]] [[{怖|こわ}かった=こわい]] んだけど。', 'Hey, that horror movie yesterday was seriously scary.'],
        ['{最初|さいしょ} は [[{余裕|よゆう}=よゆう]] だと [[{思|おも}ってた=おもう]] のに、{途中|とちゅう} から [[めっちゃ]] [[ビビってた=ビビる]]。', 'At first I thought it would be easy, but halfway through I was totally freaking out.'],
        ['{特|とく}に あの {音|おと}、[[やばくなかった=やばい]]？', 'Especially that sound — wasn\'t it crazy?'],
        ['そっち は [[ずっと]] {笑|わら}ってた よね。[[マジで=マジで]] {強|つよ}すぎ。', 'You were laughing the whole time. You\'re seriously too tough.'],
        ['おかげ で {夜|よる}、[[ちょっと]] {眠|ねむ}れなかった。', 'Thanks to that, I couldn\'t sleep much last night.'],
        ['{今日|きょう} の {仕事|しごと}、[[だるすぎ=だるい]]〜。', 'Work today is such a drag.'],
        ['でも {来週|らいしゅう} も [[{絶対|ぜったい}=ぜったい]] [[{見|み}よう=みる]] ね。', 'But let\'s definitely watch one again next week.'],
        ['{次|つぎ} は [[{超|ちょー}=ちょー]] [[エモい=エモい]] {映画|えいが} に しよ〜。', 'Next time, let\'s pick a super moving movie.']
      ] }
  ];
})();

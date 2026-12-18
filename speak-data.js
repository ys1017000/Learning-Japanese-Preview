/* 🗣️ スピーキング の ユニット（v127）：場面 ごと に「まねして 言う → 英語 を 見て 言う → ていねい ⇔ ふつう」
   1行 =「ていねい / ふつう / 英語」。ふつう が「=」なら ていねい と おなじ（店員さん に 言う 文 など。言いかえ は しない）
   ・文 は ことば の かたまり を スペース で 区切る。漢字 は {漢字|よみ}
   ・きろく は cj_data.course['sp:s1.l1'] = { s: ★, d: 日付 }（コース と おなじ 入れもの。キー の 先頭 が sp:）
   ・ユニット・レッスン の id は かえない（記録 が つながらなく なる） */
(function () {
  const S = s => s.trim().split('\n').map(line => {
    const a = line.split(' / ').map(x => x.trim());
    return { p: a[0], c: a[1] === '=' ? null : a[1], en: a.slice(2).join(' / ') };
  });
  const U = (id, icon, t, tJa, d, dJa, lessons) => ({ id, icon, t, tJa, d, dJa, lv: 'n5', lessons });
  const L = (id, ic, t, tJa, lines) => ({ id, ic, t, tJa, s: S(lines) });

  const UNITS = [
    U('s1', '🙋', 'Greetings', 'あいさつ', 'Hello, thank you, sorry, see you.', 'こんにちは・ありがとう・ごめん・またね。', [
      L('l1', '👋', 'Hello', 'こんにちは', `
おはよう ございます / おはよう / Good morning.
お{元気|げんき} です か / {元気|げんき}？ / How are you doing?
はい、{元気|げんき} です / うん、{元気|げんき} だよ / Yes, I'm doing well.
{最近|さいきん} どう です か / {最近|さいきん} どう？ / How have you been lately?
{久|ひさ}しぶり です ね / {久|ひさ}しぶり！ / Long time no see.`),
      L('l2', '🙏', 'Thanks & sorry', 'ありがとう・ごめん', `
ありがとう ございます / ありがとう / Thank you.
{手伝|てつだ}って くれて ありがとう ございます / {手伝|てつだ}って くれて ありがとう / Thanks for helping me.
すみません、{遅|おく}れました / ごめん、{遅|おく}れた / Sorry, I'm late.
{大丈夫|だいじょうぶ} です / {大丈夫|だいじょうぶ} だよ / It's okay.
{本当|ほんとう}に すみません でした / ほんと ごめんね / I'm really sorry.`),
      L('l3', '🌙', 'See you', 'またね', `
では、また {明日|あした} / じゃあ、また {明日|あした} ね / See you tomorrow.
お{疲|つか}れさま です / お{疲|つか}れ / Good work today.
お{先|さき}に {失礼|しつれい}します / {先|さき}に {帰|かえ}る ね / I'm leaving first.
{気|き}を つけて {帰|かえ}って ください / {気|き}を つけて {帰|かえ}って ね / Get home safely.
おやすみなさい / おやすみ / Good night.`)
    ]),
    U('s2', '🧑', 'About me', 'じこしょうかい', 'Your name, where you are from, what you do and like.', 'なまえ・くに・しごと・すき な こと。', [
      L('l1', '🪪', 'Name & country', 'なまえ と くに', `
はじめまして、アンナ です / はじめまして、アンナ だよ / Nice to meet you, I'm Anna.
ドイツ から {来|き}ました / ドイツ から {来|き}た よ / I'm from Germany.
よろしく おねがいします / よろしく ね / Nice to meet you.
お{名前|なまえ} は {何|なん} です か / {名前|なまえ} {何|なん}て いう の？ / What's your name?
どこ から {来|き}ました か / どこ から {来|き}た の？ / Where are you from?`),
      L('l2', '🎓', 'Study & work', 'べんきょう と しごと', `
{学生|がくせい} です / {学生|がくせい} だよ / I'm a student.
{日本語|にほんご} を {勉強|べんきょう}して います / {日本語|にほんご} {勉強|べんきょう}してる / I'm studying Japanese.
{英語|えいご} の {先生|せんせい} に なりたい です / {英語|えいご} の {先生|せんせい} に なりたい / I want to be an English teacher.
お{仕事|しごと} は {何|なん} です か / {仕事|しごと} {何|なに} してる の？ / What do you do for work?
{東京|とうきょう} に {住|す}んで います / {東京|とうきょう} に {住|す}んでる / I live in Tokyo.`),
      L('l3', '💚', 'What I like', 'すき な こと', `
{趣味|しゅみ} は キャンプ です / {趣味|しゅみ} は キャンプ だよ / My hobby is camping.
{抹茶|まっちゃ} が {大好|だいす}き です / {抹茶|まっちゃ} {大好|だいす}き / I love matcha.
ホラー {映画|えいが} を よく {見|み}ます / ホラー {映画|えいが} よく {見|み}る / I often watch horror movies.
{日本|にほん} の {何|なに} が {好|す}き です か / {日本|にほん} の {何|なに} が {好|す}き？ / What do you like about Japan?
{週末|しゅうまつ} は {何|なに} を します か / {週末|しゅうまつ} {何|なに} する？ / What do you do on weekends?`)
    ]),
    U('s3', '☕', 'At a café', 'カフェ', 'Order a drink and talk with a friend.', 'のみもの を ちゅうもん して、ともだち と はなす。', [
      L('l1', '🧾', 'Ordering', 'ちゅうもん', `
{抹茶|まっちゃ} ラテ を ひとつ ください / = / One matcha latte, please.
ホット で おねがいします / = / Hot, please.
{店内|てんない} で {飲|の}みます / = / I'll drink it here.
テイクアウト で おねがいします / = / To go, please.
カード で {払|はら}えます か / = / Can I pay by card?`),
      L('l2', '🍰', 'With a friend', 'ともだち と', `
{何|なに} に します か / {何|なに} に する？ / What will you have?
{私|わたし} は コーヒー に します / {私|わたし} は コーヒー に する / I'll have coffee.
この ケーキ、おいしそう です ね / この ケーキ、おいしそう だね / This cake looks good.
{半分|はんぶん}こ しません か / {半分|はんぶん}こ しない？ / Want to share it?
ここ、すごく おしゃれ です ね / ここ、すごく おしゃれ だね / This place is really stylish.`),
      L('l3', '😋', 'How is it?', 'あじ', `
おいしい です / おいしい！ / It's delicious.
ちょっと {甘|あま}い です / ちょっと {甘|あま}い / It's a little sweet.
{苦|にが}くない です / {苦|にが}くない / It's not bitter.
もう {一杯|いっぱい} {飲|の}みたい です / もう {一杯|いっぱい} {飲|の}みたい / I want another cup.
また {来|き}たい です ね / また {来|き}たい ね / I want to come again.`)
    ]),
    U('s4', '🍜', 'Eating out', 'ごはん', 'At a restaurant, and talking about food.', 'レストラン と たべもの の はなし。', [
      L('l1', '🍽️', 'At a restaurant', 'レストラン', `
{二人|ふたり} です / = / Two people.
メニュー を ください / = / The menu, please.
おすすめ は {何|なん} です か / = / What do you recommend?
これ を ふたつ ください / = / Two of these, please.
お{会計|かいけい} を おねがいします / = / The check, please.`),
      L('l2', '🤤', 'What to eat?', 'なに たべる？', `
お{腹|なか} が すきました / お{腹|なか} すいた / I'm hungry.
{何|なに} が {食|た}べたい です か / {何|なに} {食|た}べたい？ / What do you want to eat?
{焼肉|やきにく} は どう です か / {焼肉|やきにく} は どう？ / How about yakiniku?
{辛|から}い もの は {苦手|にがて} です / {辛|から}い の は {苦手|にがて} / I'm not good with spicy food.
イタリアン が {食|た}べたい です / イタリアン が {食|た}べたい な / I want Italian food.`),
      L('l3', '🙏', 'Before & after', 'たべる まえ・あと', `
いただきます / = / (said before eating)
ごちそうさま でした / ごちそうさま / Thank you for the meal.
お{腹|なか} いっぱい です / お{腹|なか} いっぱい / I'm full.
すごく おいしかった です / すごく おいしかった / It was really good.
{今日|きょう} は {私|わたし} が {払|はら}います / {今日|きょう} は {私|わたし} が {払|はら}う ね / I'll pay today.`)
    ]),
    U('s5', '🛍️', 'Shopping', 'かいもの', 'Ask the price, try things on, pay.', 'ねだん を きく・きて みる・はらう。', [
      L('l1', '🏷️', 'In a shop', 'おみせ で', `
これ は いくら です か / = / How much is this?
{見|み}て いる だけ です / = / I'm just looking.
{試着|しちゃく}して も いい です か / = / Can I try it on?
もう {少|すこ}し {大|おお}きい の は あります か / = / Do you have a slightly bigger one?
これ に します / = / I'll take this.`),
      L('l2', '👗', 'With a friend', 'ともだち と', `
この {服|ふく}、かわいい です ね / この {服|ふく}、かわいい ね / These clothes are cute.
{私|わたし} に {似合|にあ}います か / {似合|にあ}う？ / Does it look good on me?
{緑|みどり} の ほう が いい と {思|おも}います / {緑|みどり} の ほう が いい と {思|おも}う / I think the green one is better.
ちょっと {高|たか}い です ね / ちょっと {高|たか}い ね / It's a bit expensive.
{他|ほか} の {店|みせ} も {見|み}ましょう / {他|ほか} の {店|みせ} も {見|み}よう / Let's look at other shops too.`),
      L('l3', '💳', 'Paying', 'はらう', `
ふくろ は いりません / = / I don't need a bag.
カード で おねがいします / = / By card, please.
レシート を ください / = / A receipt, please.
プレゼント {用|よう} に できます か / = / Can you wrap it as a gift?
ありがとう ございました / = / Thank you very much.`)
    ]),
    U('s6', '🚃', 'Getting around', 'みち・でんしゃ', 'Ask the way, take the train, meet up.', 'みち を きく・でんしゃ・まちあわせ。', [
      L('l1', '🧭', 'Asking the way', 'みち を きく', `
すみません、{駅|えき} は どこ です か / = / Excuse me, where is the station?
ここ から {遠|とお}い です か / = / Is it far from here?
{歩|ある}いて {何分|なんぷん} ぐらい です か / = / About how many minutes on foot?
{次|つぎ} の {角|かど} を {右|みぎ} です か / = / Right at the next corner?
{地図|ちず} を {見|み}せて ください / = / Please show me on the map.`),
      L('l2', '🚉', 'On the train', 'でんしゃ', `
この {電車|でんしゃ} は {渋谷|しぶや} に {行|い}きます か / = / Does this train go to Shibuya?
{何番線|なんばんせん} です か / = / Which platform is it?
{乗|の}り{換|か}え は あります か / {乗|の}り{換|か}え ある？ / Do I need to change trains?
{次|つぎ} の {駅|えき} で {降|お}ります / {次|つぎ} の {駅|えき} で {降|お}りる / I'll get off at the next station.
{電車|でんしゃ} が {遅|おく}れて います / {電車|でんしゃ} {遅|おく}れてる / The train is late.`),
      L('l3', '📍', 'Meeting up', 'まちあわせ', `
{今|いま}、どこ です か / {今|いま} どこ？ / Where are you now?
{改札|かいさつ} の {前|まえ} に います / {改札|かいさつ} の {前|まえ} に いる よ / I'm in front of the ticket gate.
あと {五分|ごふん} で {着|つ}きます / あと {五分|ごふん} で {着|つ}く / I'll be there in five minutes.
{先|さき}に {入|はい}って いて ください / {先|さき}に {入|はい}ってて / Go in first.
{待|ま}たせて すみません / {待|ま}たせて ごめん / Sorry to keep you waiting.`)
    ]),
    U('s7', '🤝', 'Making plans', 'さそう', 'Invite a friend, say yes or no, decide when and where.', 'さそう・こたえる・いつ どこ で。', [
      L('l1', '💌', 'Inviting', 'さそう', `
{週末|しゅうまつ}、{一緒|いっしょ}に {出|で}かけません か / {週末|しゅうまつ}、{一緒|いっしょ}に {出|で}かけない？ / Want to go out together this weekend?
{映画|えいが} を {見|み}に {行|い}きましょう / {映画|えいが} {見|み}に {行|い}こう / Let's go see a movie.
キャンプ に {行|い}きたい です / キャンプ {行|い}きたい な / I want to go camping.
{時間|じかん} は あります か / {時間|じかん} ある？ / Do you have time?
{今度|こんど}、カフェ に {行|い}きません か / {今度|こんど}、カフェ {行|い}かない？ / Want to go to a café sometime?`),
      L('l2', '🙆', 'Yes or no', 'こたえる', `
いい です ね / いい ね！ / Sounds good.
ぜひ {行|い}きたい です / ぜひ {行|い}きたい / I'd love to go.
{土曜日|どようび} なら {大丈夫|だいじょうぶ} です / {土曜日|どようび} なら {大丈夫|だいじょうぶ} / Saturday works for me.
ごめんなさい、その {日|ひ} は ちょっと… / ごめん、その {日|ひ} は ちょっと… / Sorry, that day is a bit…
また {今度|こんど} {行|い}きましょう / また {今度|こんど} {行|い}こう / Let's go another time.`),
      L('l3', '⏰', 'When & where', 'いつ・どこ', `
{何時|なんじ} に {会|あ}いましょう か / {何時|なんじ} に {会|あ}う？ / What time shall we meet?
{六時|ろくじ} は どう です か / {六時|ろくじ} は どう？ / How about six?
{駅|えき} で {会|あ}いましょう / {駅|えき} で {会|あ}おう / Let's meet at the station.
{楽|たの}しみ に して います / {楽|たの}しみ に してる / I'm looking forward to it.
{着|つ}いたら {連絡|れんらく}します / {着|つ}いたら {連絡|れんらく}する ね / I'll message you when I arrive.`)
    ]),
    U('s8', '📅', 'Time & weather', 'じかん・てんき', 'The time, the day, and small talk about the weather.', 'じかん・ようび・てんき の はなし。', [
      L('l1', '🕒', 'What time?', 'なんじ？', `
{今|いま} {何時|なんじ} です か / {今|いま} {何時|なんじ}？ / What time is it now?
{三時|さんじ} {半|はん} です / {三時|さんじ} {半|はん} だよ / It's three thirty.
{毎朝|まいあさ} {七時|しちじ} に {起|お}きます / {毎朝|まいあさ} {七時|しちじ} に {起|お}きる / I get up at seven every morning.
{授業|じゅぎょう} は {何時|なんじ} に {終|お}わります か / {授業|じゅぎょう} {何時|なんじ} に {終|お}わる？ / What time does class end?
{少|すこ}し {遅|おく}れます / ちょっと {遅|おく}れる / I'll be a little late.`),
      L('l2', '🗓️', 'Days', 'ひ・ようび', `
{今日|きょう} は {何曜日|なんようび} です か / {今日|きょう} {何曜日|なんようび}？ / What day is it today?
{明日|あした} は {休|やす}み です / {明日|あした} は {休|やす}み だよ / I'm off tomorrow.
{来週|らいしゅう} は {忙|いそが}しい です / {来週|らいしゅう} は {忙|いそが}しい / I'm busy next week.
{誕生日|たんじょうび} は いつ です か / {誕生日|たんじょうび} いつ？ / When is your birthday?
{昨日|きのう} は {何|なに} を しました か / {昨日|きのう} {何|なに} した？ / What did you do yesterday?`),
      L('l3', '☀️', 'Weather', 'てんき', `
{今日|きょう} は いい {天気|てんき} です ね / {今日|きょう} いい {天気|てんき} だね / Nice weather today.
{明日|あした} は {雨|あめ} らしい です / {明日|あした} {雨|あめ} らしい よ / I heard it'll rain tomorrow.
すごく {寒|さむ}い です ね / すごく {寒|さむ}い ね / It's really cold.
{傘|かさ} を {持|も}って います か / {傘|かさ} {持|も}ってる？ / Do you have an umbrella?
{暑|あつ}く なって きました ね / {暑|あつ}く なって きた ね / It's getting hot.`)
    ]),
    U('s9', '💗', 'Feelings & health', 'きもち・からだ', 'Say how you feel, and care for someone who is sick.', 'きもち を いう・ぐあい が わるい とき。', [
      L('l1', '😊', 'Feelings', 'きもち', `
うれしい です / うれしい！ / I'm happy.
ちょっと {疲|つか}れました / ちょっと {疲|つか}れた / I'm a little tired.
{眠|ねむ}い です / {眠|ねむ}い / I'm sleepy.
{緊張|きんちょう}して います / {緊張|きんちょう}してる / I'm nervous.
{楽|たの}しかった です / {楽|たの}しかった！ / That was fun.`),
      L('l2', '🤒', 'Not feeling well', 'ぐあい', `
{頭|あたま} が {痛|いた}い です / {頭|あたま} {痛|いた}い / I have a headache.
{風邪|かぜ} を ひきました / {風邪|かぜ} ひいた / I caught a cold.
{熱|ねつ} が あります / {熱|ねつ} ある / I have a fever.
{今日|きょう} は {休|やす}みます / {今日|きょう} は {休|やす}む ね / I'll stay home today.
{薬|くすり} を {飲|の}みました / {薬|くすり} {飲|の}んだ / I took some medicine.`),
      L('l3', '🫶', 'Caring', 'きづかう', `
{大丈夫|だいじょうぶ} です か / {大丈夫|だいじょうぶ}？ / Are you okay?
ゆっくり {休|やす}んで ください / ゆっくり {休|やす}んで ね / Get some good rest.
お{大事|だいじ}に / お{大事|だいじ}に ね / Get well soon.
{無理|むり}しないで ください / {無理|むり}しないで ね / Don't push yourself.
{何|なに}か できる こと は あります か / {何|なに}か できる こと ある？ / Is there anything I can do?`)
    ]),
    U('s10', '🎨', 'Likes & hobbies', 'すき な こと', 'Talk about movies, music and things you want to try.', 'えいが・おんがく・やって みたい こと。', [
      L('l1', '💬', 'What do you like?', 'なに が すき？', `
{何|なに} が {好|す}き です か / {何|なに} が {好|す}き？ / What do you like?
{自然|しぜん} が {好|す}き です / {自然|しぜん} が {好|す}き / I like nature.
{料理|りょうり} を する の が {好|す}き です / {料理|りょうり} する の が {好|す}き / I like cooking.
{虫|むし} は ちょっと {苦手|にがて} です / {虫|むし} は ちょっと {苦手|にがて} / I'm not good with bugs.
{一番|いちばん} {好|す}き な {食|た}べ{物|もの} は {何|なん} です か / {一番|いちばん} {好|す}き な {食|た}べ{物|もの} {何|なに}？ / What's your favorite food?`),
      L('l2', '🎬', 'Movies & music', 'えいが・おんがく', `
どんな {映画|えいが} が {好|す}き です か / どんな {映画|えいが} が {好|す}き？ / What kind of movies do you like?
ホラー が {一番|いちばん} {好|す}き です / ホラー が {一番|いちばん} {好|す}き / I like horror the most.
その {映画|えいが}、もう {見|み}ました / その {映画|えいが}、もう {見|み}た / I already saw that movie.
{一緒|いっしょ}に {見|み}ません か / {一緒|いっしょ}に {見|み}ない？ / Want to watch it together?
どんな {音楽|おんがく} を {聞|き}きます か / どんな {音楽|おんがく} {聞|き}く？ / What music do you listen to?`),
      L('l3', '✨', 'Things to try', 'やって みたい', `
{富士山|ふじさん} を {見|み}て みたい です / {富士山|ふじさん} {見|み}て みたい / I want to see Mt. Fuji.
{着物|きもの} を {着|き}て みたい です / {着物|きもの} {着|き}て みたい / I want to try wearing a kimono.
{写真|しゃしん} を {撮|と}る の が {好|す}き です / {写真|しゃしん} {撮|と}る の が {好|す}き / I like taking photos.
タロット が できます / タロット できる よ / I can read tarot.
{今度|こんど} {教|おし}えて ください / {今度|こんど} {教|おし}えて ね / Please teach me next time.`)
    ])
  ];
  /* 🔍 くわしく の なかみ（v128）。キー は ていねい の 文（上 の 1行目 と まったく おなじ）。
     a：ほか の 言いかた [書き方, 英語]／tip：💡 まめちしき [英語, ひらがな（{漢字|よみ} 可）]。
     「よく 言われる」こと は 事実 の ように 書かず「〜と 言われる」「〜ことが 多い」に する */
  const NOTES = {
    'おはよう ございます': {
      a: [['おはよう', 'Morning! (casual)'], ['おはよっす', 'Mornin\' (very casual, mostly young men)']],
      tip: ['In some jobs with night shifts — restaurants, hospitals, TV and show business — people say おはようございます when they arrive, even at night. The idea is: "my workday is starting now."',
        'よる の しごと が ある ところ（いんしょくてん・びょういん・テレビ の しごと など）では、よる でも しごと に きた とき に「おはよう ございます」と いう ことが あります。「いま から わたし の 一日 が はじまる」という かんがえ だ と 言われます。'] },
    'お{元気|げんき} です か': {
      a: [['{最近|さいきん} どう？', 'How\'s it going lately?'], ['{調子|ちょうし} は どう？', 'How are things?']],
      tip: ['お元気ですか sounds a bit formal for people you see often — it is more for someone you have not seen for a while, or in letters. With friends, 最近どう？ is more natural.',
        '「お{元気|げんき} です か」は、よく あう ひと には すこし かたい ひびき。 ひさしぶり に あう ひと や てがみ で よく つかいます。 ともだち には「{最近|さいきん} どう？」の ほう が しぜん。'] },
    'はい、{元気|げんき} です': {
      a: [['まあまあ です', 'So-so.'], ['ぼちぼち です', 'Not bad (a bit Kansai-style).'], ['{元気|げんき} だよ、ありがとう', 'Good, thanks! (casual)']] },
    '{久|ひさ}しぶり です ね': {
      a: [['お{久|ひさ}しぶり です', 'Long time no see (polite)'], ['{久|ひさ}しぶり！ {元気|げんき} だった？', 'Long time! Have you been well?']] },
    'ありがとう ございます': {
      a: [['どうも', 'Thanks (short, light)'], ['すみません', 'Thank you / sorry for the trouble'], ['{助|たす}かりました', 'That really helped.']],
      tip: ['すみません can also mean "thank you" — when someone did something for you, Japanese people often say "sorry for the trouble" instead of "thank you."',
        '「すみません」は「ありがとう」の いみ でも つかいます。 なにか して もらった とき、「めいわく を かけて ごめんね」という きもち で「すみません」と いう ことが おおい です。'] },
    'すみません、{遅|おく}れました': {
      a: [['{遅|おそ}く なって すみません', 'Sorry for being late (polite)'], ['ごめん、{遅|おく}れちゃった', 'Sorry, I ended up late (casual)']],
      tip: ['In Japan, even 5 minutes late is a big deal for many people. It is polite to send a message before the time if you will be late.',
        'にほん では 5ふん の ちこく でも きに する ひと が おおい です。 おくれ そう な とき は、じかん の まえ に れんらく する の が マナー です。'] },
    '{大丈夫|だいじょうぶ} です': {
      tip: ['大丈夫です can also mean "No, thank you." If a shop staff asks "Do you need a bag?" and you say 大丈夫です, it means you do not need it.',
        '「{大丈夫|だいじょうぶ} です」は「いりません」の いみ にも なります。 おみせ で「ふくろ は いります か」と きかれて「{大丈夫|だいじょうぶ} です」と いう と、「いらない」という いみ です。'] },
    '{本当|ほんとう}に すみません でした': {
      a: [['{申|もう}し{訳|わけ}ありません', 'I\'m terribly sorry (very polite, business)'], ['ほんと ごめん', 'I\'m really sorry (casual)']] },
    'では、また {明日|あした}': {
      a: [['じゃあね', 'Bye! (casual)'], ['またね', 'See you!'], ['また {来週|らいしゅう}', 'See you next week.']],
      tip: ['さようなら sounds like a long goodbye, so adults rarely use it with friends or coworkers. じゃあね or またね is much more common.',
        '「さようなら」は ながい わかれ の ような ひびき が あって、おとな は ともだち や しごと の ひと には あまり つかいません。「じゃあね」「またね」の ほう が よく つかいます。'] },
    'お{疲|つか}れさま です': {
      a: [['お{疲|つか}れ', 'Hey / good work (casual)'], ['お{疲|つか}れさま でした', 'Thank you for your hard work (when someone finishes)']],
      tip: ['Students often start using お疲れ around university (clubs and part-time jobs). Many people even greet friends with お疲れ on a day off — it works like "hey!" more than "you must be tired."',
        '「お{疲|つか}れ」は だいがくせい くらい から（サークル や バイト で）つかい はじめる ひと が おおい と 言われます。 しごと が ない 日 でも、ともだち に あった とき「お{疲|つか}れ〜」から はじめる ことが よく あります。「つかれた でしょう」より「やあ」に ちかい かんじ です。'] },
    'お{先|さき}に {失礼|しつれい}します': {
      a: [['お{先|さき}に', 'I\'m off first (short)'], ['お{先|さき}に {失礼|しつれい}いたします', 'Even more polite']],
      tip: ['When you leave work before others, Japanese people say お先に失礼します. The others often answer お疲れさまでした.',
        'ほか の ひと より さき に しごと を でる とき に「お{先|さき}に {失礼|しつれい}します」と いいます。 まわり の ひと は「お{疲|つか}れさま でした」と こたえる ことが おおい です。'] },
    '{気|き}を つけて {帰|かえ}って ください': {
      a: [['{気|き}を つけて ね', 'Take care (casual)'], ['{帰|かえ}ったら {連絡|れんらく} して ね', 'Message me when you get home.']] },
    'おやすみなさい': {
      tip: ['おやすみなさい is said when going to bed — and also at night when you part with someone you live with or in a late chat. It is not used as "good evening" (that is こんばんは).',
        '「おやすみなさい」は ねる まえ や、よる の チャット の おわり に いいます。「こんばんは」の かわり には つかいません。'] },
    'はじめまして、アンナ です': {
      a: [['アンナ と {申|もう}します', 'My name is Anna (very polite)'], ['アンナ って {呼|よ}んで ね', 'Call me Anna (casual)']] },
    'よろしく おねがいします': {
      tip: ['よろしくおねがいします has no exact English word. It means something like "I hope we get along / please treat me well," and is used when meeting people, starting work together, or asking a favor.',
        '「よろしく おねがいします」に ぴったり の 英語 は ありません。「これから なかよく して ください」「どうぞ よろしく」の ような いみ で、はじめて あう とき・いっしょ に しごと を はじめる とき・おねがい する とき に つかいます。'] },
    'お{名前|なまえ} は {何|なん} です か': {
      a: [['お{名前|なまえ}、{聞|き}いて も いい です か', 'May I ask your name?']],
      tip: ['In Japan, people usually call each other by family name + さん, even at work. Using first names is for close friends.',
        'にほん では しごと でも「みょうじ ＋ さん」で よぶ ことが おおい です。 したの なまえ で よぶ の は なかよし の ともだち が おおい です。'] },
    '{東京|とうきょう} に {住|す}んで います': {
      tip: ['"I live in ~" uses 住んでいます (te-form + います), not 住みます. 住みます sounds like "I will live there (from now)."',
        '「すんで います」を つかいます。「すみます」と いう と「これから すむ」という いみ に なります。'] },
    '{抹茶|まっちゃ} が {大好|だいす}き です': {
      a: [['{抹茶|まっちゃ} に ハマって います', 'I\'m hooked on matcha.'], ['{抹茶|まっちゃ} {系|けい} が {好|す}き', 'I like matcha-flavored things.']] },
    '{抹茶|まっちゃ} ラテ を ひとつ ください': {
      a: [['{抹茶|まっちゃ} ラテ ひとつ で', 'One matcha latte (common short way)'], ['{抹茶|まっちゃ} ラテ を おねがいします', 'A matcha latte, please.']] },
    '{店内|てんない} で {飲|の}みます': {
      tip: ['At many cafés, staff ask 店内でお召し上がりですか？ ("Will you eat/drink here?"). Answer 店内で or テイクアウトで.',
        'カフェ では「{店内|てんない} で お{召|め}し{上|あ}がり です か」と きかれる ことが おおい です。「{店内|てんない} で」か「テイクアウト で」と こたえれば OK。'] },
    '{半分|はんぶん}こ しません か': {
      tip: ['半分こ is a cute, friendly word for "split it in half." Sharing food is common among friends in Japan.',
        '「{半分|はんぶん}こ」は「はんぶん に わける」の かわいい いいかた です。 ともだち {同士|どうし} で たべもの を わける ことは よく あります。'] },
    'いただきます': {
      tip: ['いただきます is said before eating, even when you paid for the food yourself. It is often explained as thanks to the people who made the food and to the life of the food itself.',
        'じぶん で おかね を はらった とき でも、たべる まえ に「いただきます」と いいます。 つくった ひと や、たべもの の いのち への ありがとう の きもち だ と 言われます。'] },
    'ごちそうさま でした': {
      tip: ['You can also say ごちそうさまでした to the staff when you leave a small restaurant. It is a nice way to say "thank you, it was good."',
        'ちいさな おみせ を でる とき、おみせ の ひと に「ごちそうさま でした」と いう ことも あります。「おいしかった、ありがとう」の きもち が つたわります。'] },
    'お{会計|かいけい} を おねがいします': {
      a: [['すみません、お{会計|かいけい} で', 'Excuse me, the check please (common short way)']],
      tip: ['In many Japanese restaurants you pay at the register near the exit, not at the table. Tipping is not usual.',
        'にほん の おみせ では、テーブル では なく でぐち の レジ で はらう ことが おおい です。 チップ は ふつう いりません。'] },
    '{今日|きょう} は {私|わたし} が {払|はら}います': {
      a: [['{今日|きょう} は おごります', 'It\'s my treat today.'], ['{割|わ}り{勘|かん} に しよう', 'Let\'s split the bill.']],
      tip: ['割り勘 (splitting the bill evenly) is very common among friends in Japan.',
        'ともだち {同士|どうし} では「{割|わ}り{勘|かん}」（おなじ だけ はらう）が よく あります。'] },
    'これ は いくら です か': {
      a: [['これ、いくら です か', 'How much is this? (common short way)']] },
    'ふくろ は いりません': {
      a: [['ふくろ、{大丈夫|だいじょうぶ} です', 'No bag, thanks (very common)']],
      tip: ['Since 2020, plastic bags at shops in Japan usually cost a few yen, so cashiers ask 袋はご利用ですか？',
        '2020{年|ねん} から、おみせ の ビニール ぶくろ は ふつう おかね が かかる ので、レジ で「ふくろ は ご{利用|りよう} です か」と きかれます。'] },
    'すみません、{駅|えき} は どこ です か': {
      a: [['{駅|えき} まで の {道|みち} を {教|おし}えて ください', 'Could you tell me the way to the station?']],
      tip: ['すみません works like "Excuse me" to get someone\'s attention — at a shop, on the street, or to call a waiter.',
        '「すみません」は ひと に こえ を かける とき の「Excuse me」にも なります。 みち で きく とき や、おみせ の ひと を よぶ とき に つかいます。'] },
    '{何番線|なんばんせん} です か': {
      tip: ['番線 is the platform number at a station. Signs say things like 3番線.',
        '「〜{番線|ばんせん}」は えき の ホーム の ばんごう です。'] },
    '{改札|かいさつ} の {前|まえ} に います': {
      tip: ['Big stations have many ticket gates (改札), each with a name like 東口 (east exit). When meeting, say which one!',
        'おおきな えき には {改札|かいさつ} が たくさん あります。 まちあわせ では「{東口|ひがしぐち}」の ように どの {改札|かいさつ} か いう と あんしん。'] },
    '{待|ま}たせて すみません': {
      a: [['お{待|ま}たせ しました', 'Sorry to have kept you waiting (polite)'], ['お{待|ま}たせ！', 'Sorry to keep you waiting! (casual)']] },
    'ごめんなさい、その {日|ひ} は ちょっと…': {
      tip: ['Japanese people often refuse softly by trailing off with ちょっと… instead of saying "no." Listeners understand it as a no.',
        'にほん では「むり」と はっきり いわず、「ちょっと…」と ことば を とめて やわらかく ことわる ことが おおい です。 きく ほう も「ことわり」だ と わかります。'] },
    'いい です ね': {
      a: [['いい ね！', 'Nice! (casual)'], ['ぜひ！', 'I\'d love to!'], ['{楽|たの}しそう！', 'Sounds fun!']] },
    '{楽|たの}しみ に して います': {
      a: [['{楽|たの}しみ！', 'Can\'t wait! (casual)'], ['{楽|たの}しみ です', 'I\'m looking forward to it.']] },
    '{今日|きょう} は いい {天気|てんき} です ね': {
      tip: ['Talking about the weather is a very common way to start small talk in Japan, with neighbors, coworkers or shop staff.',
        'てんき の はなし は、ちかく の ひと・しごと の ひと・おみせ の ひと と の ざつだん の はじまり に よく つかいます。'] },
    '{傘|かさ} を {持|も}って います か': {
      tip: ['In Japan many people carry a small folding umbrella (折りたたみ傘) in their bag, just in case.',
        'にほん では、かばん に ちいさい「おりたたみ {傘|がさ}」を いれて いる ひと が おおい です。'] },
    '{頭|あたま} が {痛|いた}い です': {
      a: [['{頭|あたま} が ちょっと {痛|いた}くて…', 'My head hurts a bit… (softer)']] },
    '{風邪|かぜ} を ひきました': {
      tip: ['You "pull" a cold in Japanese: 風邪をひく. Many people wear a mask when they have a cold, to protect others.',
        '「{風邪|かぜ} を ひく」と いいます。 {風邪|かぜ} の とき は、まわり の ため に マスク を する ひと が おおい です。'] },
    'お{大事|だいじ}に': {
      a: [['お{大事|だいじ}に して ください', 'Please take care of yourself (more polite)']],
      tip: ['お大事に is said to someone who is sick or hurt — and pharmacists and doctors often say it as you leave.',
        '「お{大事|だいじ}に」は ぐあい が わるい ひと に いいます。 びょういん や くすりや で かえる とき にも よく いわれます。'] },
    '{無理|むり}しないで ください': {
      tip: ['無理しないで is a kind phrase you will hear a lot. It means "don\'t overdo it / take it easy."',
        '「{無理|むり}しないで」は「がんばりすぎ ないで」という やさしい ことば で、よく つかいます。'] },
    '{一番|いちばん} {好|す}き な {食|た}べ{物|もの} は {何|なん} です か': {
      a: [['{好|す}き な {食|た}べ{物|もの} は？', 'Favorite food? (short)']] },
    '{今度|こんど} {教|おし}えて ください': {
      a: [['{今度|こんど} {教|おし}えて ほしい です', 'I\'d like you to teach me sometime.']] }
  };
  const key = (u, l) => 'sp:' + u.id + '.' + l.id;
  window.CJ_SPEAK = { UNITS, key, NOTES };
})();

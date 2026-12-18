/* 📚 コース の つづき（v119）：✏️ 文法 ユニット（g1〜g10）と ✍️ 漢字 ユニット（k1〜k6）、ならび順、レベル
   ・文 の 1行 =「文（ことば の かたまり を スペース で 区切る。漢字 は {漢字|よみ}） / 英語」。かたまり ＝ 並べかえ問題 の タイル
   ・g の レッスン には ポイント（note）が つく。レッスン の はじめ に 出る
   ・漢字 レッスン は kj = 'ABC…'（kanji-data.js の 字）
   ・ユニット・レッスン の id は かえない（記録 が つながらなく なる）。ならび順（ORDER）は かえて よい */
(function () {
  const S = s => s.trim().split('\n').map(line => { const i = line.lastIndexOf(' / '); return { m: line.slice(0, i).trim(), en: line.slice(i + 3).trim() }; });
  const G = (id, ic, t, tJa, note, noteJa, lines) => ({ id, ic, t, tJa, note, noteJa, s: S(lines) });
  const U = (id, icon, t, tJa, d, dJa, lessons, kind) => ({ id, icon, t, tJa, d, dJa, lessons, kind });

  const GRAMMAR = [
    U('g1', '🪧', 'X は Y です', 'X は Y です', 'Your first sentences: "I am…", "This is…", "Is it…?"', 'はじめて の ぶん：「わたし は 〜 です」「これ は 〜 です」。', [
      G('l1', '🙋', 'X は Y です', 'X は Y です', 'は (wa) shows what you are talking about. です ends the sentence politely. わたし は アンナ です = I am Anna.', 'は（わ と よむ）は はなし の テーマ。 です で ていねい に おわる。', `
{私|わたし} は {学生|がくせい} です / I am a student.
{私|わたし} は アンナ です / I'm Anna.
{田中|たなか}さん は {先生|せんせい} です / Mr. Tanaka is a teacher.
これ は {本|ほん} です / This is a book.
{今日|きょう} は {月曜日|げつようび} です / Today is Monday.
{山田|やまだ}さん は {医者|いしゃ} です / Ms. Yamada is a doctor.`),
      G('l2', '❓', 'Not… / …?', 'じゃないです・か', 'Add か at the end to make a question. じゃないです = "is not".', 'さいご に か を つける と しつもん。 じゃないです は「〜 では ない」。', `
{私|わたし} は {先生|せんせい} じゃないです / I'm not a teacher.
これ は {水|みず} じゃないです / This isn't water.
{学生|がくせい} です か / Are you a student?
それ は {何|なん} です か / What is that?
あの {人|ひと} は だれ です か / Who is that person?
トイレ は どこ です か / Where is the toilet?`),
      G('l3', '👉', 'これ・それ・あれ・の', 'これ・それ・あれ・の', 'これ = this (near me), それ = that (near you), あれ = that over there. の links two nouns: わたし の ほん = my book.', 'これ（ちかい）・それ（あいて の ちかく）・あれ（とおい）。 の で ことば を つなぐ：わたし の ほん。', `
これ は {私|わたし} の {本|ほん} です / This is my book.
それ は {友|とも}だち の かばん です / That is my friend's bag.
あれ は {駅|えき} です / That over there is the station.
{日本|にほん} の {車|くるま} です / It's a Japanese car.
この {傘|かさ} は {私|わたし} の です / This umbrella is mine.
あの {店|みせ} は {高|たか}い です / That shop over there is expensive.`)
    ]),
    U('g2', '🐈', 'There is…', 'あります・います', '"There is a cat", "I have time", and where things are.', '「ねこ が います」「じかん が あります」と、ばしょ の いいかた。', [
      G('l1', '📦', 'あります・います', 'あります・います', 'あります is for things, います is for people and animals. が marks the thing that is there.', 'もの は あります、 ひと と どうぶつ は います。 が は「なに が あるか」。', `
{猫|ねこ} が います / There is a cat.
{本|ほん} が あります / There is a book.
{子|こ}ども が います / There are children.
お{金|かね} が ありません / I have no money.
{時間|じかん} が あります か / Do you have time?
{兄|あに} が います / I have an older brother.`),
      G('l2', '📍', 'Place に', 'ばしょ に', '[place] に [thing] が あります = there is [thing] at [place]. つくえ の うえ = on the desk.', '[ばしょ] に [もの] が あります。 つくえ の うえ ＝ つくえ の うえ の ところ。', `
{机|つくえ} の {上|うえ} に {本|ほん} が あります / There's a book on the desk.
いす の {下|した} に {猫|ねこ} が います / There's a cat under the chair.
{駅|えき} の {前|まえ} に コンビニ が あります / There's a convenience store in front of the station.
{部屋|へや} に だれ が います か / Who is in the room?
かばん の {中|なか} に {財布|さいふ} が あります / The wallet is in the bag.
{公園|こうえん} に {犬|いぬ} が います / There's a dog in the park.`),
      G('l3', '🔎', 'Where is it?', 'どこ に ある？', 'X は どこ に あります か = where is X? Answer: X は [place] に あります.', 'X は どこ に あります か。 こたえ：X は [ばしょ] に あります。', `
トイレ は どこ に あります か / Where is the toilet?
{先生|せんせい} は どこ に います か / Where is the teacher?
{銀行|ぎんこう} は {駅|えき} の となり に あります / The bank is next to the station.
{猫|ねこ} は ベッド の {上|うえ} に います / The cat is on the bed.
ここ に {何|なに} が あります か / What is here?`)
    ]),
    U('g3', '🍜', 'Verbs with ます', 'どうし の ます', 'Eat, go, study — polite verbs and the particles を・に・で.', 'たべます・いきます・べんきょう します。 を・に・で。', [
      G('l1', '🍙', 'を (o)', 'を', 'Polite verbs end in ます. を (read "o") marks what you eat, drink, see…', 'ていねい な どうし は ます で おわる。 を（お と よむ）は「なに を」。', `
ごはん を {食|た}べます / I eat rice.
{水|みず} を {飲|の}みます / I drink water.
テレビ を {見|み}ます / I watch TV.
{本|ほん} を {読|よ}みます / I read a book.
{音楽|おんがく} を {聞|き}きます / I listen to music.
{日本語|にほんご} を {勉強|べんきょう}します / I study Japanese.`),
      G('l2', '➡️', 'に (to / at a time)', 'に', 'に shows where you go (がっこう に いきます) and at what time (7じ に).', 'に は「どこ へ いく か」と「なんじ に」。', `
{学校|がっこう} に {行|い}きます / I go to school.
{家|いえ} に {帰|かえ}ります / I go home.
{友|とも}だち が {来|き}ます / My friend is coming.
{七時|しちじ} に {起|お}きます / I get up at seven.
{毎日|まいにち} {会社|かいしゃ} に {行|い}きます / I go to the office every day.
{十一時|じゅういちじ} に {寝|ね}ます / I go to bed at eleven.`),
      G('l3', '🏠', 'で (at / by)', 'で', 'で shows where you do something (カフェ で) or how (バス で = by bus).', 'で は「どこ で する か」と「なに で（どうやって）」。', `
カフェ で コーヒー を {飲|の}みます / I drink coffee at a café.
{図書館|としょかん} で {勉強|べんきょう}します / I study at the library.
バス で {行|い}きます / I go by bus.
{家|いえ} で {映画|えいが} を {見|み}ます / I watch movies at home.
はし で {食|た}べます / I eat with chopsticks.
スーパー で {野菜|やさい} を {買|か}います / I buy vegetables at the supermarket.`)
    ]),
    U('g4', '⏪', "Don't / did", 'ません・ました', 'Say "I don\'t…", "I did…" and "I didn\'t…".', '「〜ません」「〜ました」「〜ませんでした」。', [
      G('l1', '🚫', 'ません', 'ません', 'ます → ません = don\'t / won\'t. たべます → たべません.', 'ます → ません で「しない」。', `
{肉|にく} を {食|た}べません / I don't eat meat.
お{酒|さけ} を {飲|の}みません / I don't drink alcohol.
テレビ を {見|み}ません / I don't watch TV.
{明日|あした} は {行|い}きません / I won't go tomorrow.
{日曜日|にちようび} は {働|はたら}きません / I don't work on Sundays.`),
      G('l2', '✅', 'ました', 'ました', 'ます → ました = did (past). みます → みました.', 'ます → ました で「した」（すぎた こと）。', `
{昨日|きのう} {映画|えいが} を {見|み}ました / I watched a movie yesterday.
{朝|あさ}ごはん を {食|た}べました / I ate breakfast.
{友|とも}だち に {会|あ}いました / I met a friend.
{京都|きょうと} に {行|い}きました / I went to Kyoto.
{日本語|にほんご} を {勉強|べんきょう}しました / I studied Japanese.`),
      G('l3', '❌', 'ませんでした', 'ませんでした', 'ません + でした = didn\'t.', 'ません ＋ でした で「しなかった」。', `
{昨日|きのう} は {勉強|べんきょう}しませんでした / I didn't study yesterday.
{朝|あさ}ごはん を {食|た}べませんでした / I didn't eat breakfast.
よく {寝|ね}ませんでした / I didn't sleep well.
だれ も {来|き}ませんでした / Nobody came.
{電話|でんわ} しませんでした / I didn't call.`)
    ]),
    U('g5', '🌡️', 'Describing', 'けいようし の かたち', 'Is / isn\'t / was — with describing words.', 'おいしい・おいしくない・おいしかった。', [
      G('l1', '🍰', 'い-words', 'い の ことば', 'い-words: おいしい です (is tasty), おいしくない です (isn\'t). いい → よくない.', 'い の ことば：おいしい です／おいしくない です。 いい は よくない。', `
この ケーキ は おいしい です / This cake is tasty.
{今日|きょう} は {暑|あつ}い です / It's hot today.
{日本語|にほんご} は {難|むずか}しい です / Japanese is difficult.
この {部屋|へや} は {広|ひろ}くない です / This room isn't big.
{今日|きょう} は {寒|さむ}くない です / It's not cold today.
いい です ね / That's nice.`),
      G('l2', '⏮️', 'was / wasn\'t', 'かった', 'Past: おいしかった です (was tasty), おいしくなかった です (wasn\'t). いい → よかった.', 'すぎた こと：おいしかった です。 いい は よかった。', `
{昨日|きのう} は {寒|さむ}かった です / It was cold yesterday.
{映画|えいが} は {面白|おもしろ}かった です / The movie was interesting.
テスト は {難|むずか}しくなかった です / The test wasn't difficult.
{旅行|りょこう} は {楽|たの}しかった です / The trip was fun.
とても よかった です / It was very good.`),
      G('l3', '🌸', 'な-words', 'な の ことば', 'な-words: しずか です, しずか じゃないです, しずか でした. Before a noun: きれい な はな.', 'な の ことば：しずか です／じゃないです／でした。 きれい な はな。', `
この {公園|こうえん} は {静|しず}か です / This park is quiet.
{私|わたし} は {猫|ねこ} が {好|す}き です / I like cats.
{今日|きょう} は {暇|ひま} じゃないです / I'm not free today.
{駅|えき} は {便利|べんり} です / The station is convenient.
{昨日|きのう} は {暇|ひま} でした / I was free yesterday.
きれい な {花|はな} です / It's a pretty flower.`)
    ]),
    U('g6', '🙋', 'Want to / let\'s', 'たい・ましょう', '"I want to…", "Let\'s…", "Would you like to…?"', '「〜たい」「〜ましょう」「〜ませんか」。', [
      G('l1', '💭', 'たい', 'たい', 'ます → たい = want to. いきます → いきたい です.', 'ます → たい で「〜したい」。', `
{日本|にほん} に {行|い}きたい です / I want to go to Japan.
ラーメン が {食|た}べたい です / I want to eat ramen.
{何|なに} が {飲|の}みたい です か / What do you want to drink?
{映画|えいが} を {見|み}たい です / I want to see a movie.
{早|はや}く {寝|ね}たい / I want to go to bed early.`),
      G('l2', '🤝', "Let's / Won't you?", 'ましょう・ませんか', 'ましょう = let\'s. ませんか = won\'t you…? (a soft invitation)', 'ましょう は「いっしょ に しよう」。 ませんか は やさしい さそい。', `
{一緒|いっしょ}に {行|い}きましょう / Let's go together.
ちょっと {休|やす}みましょう / Let's take a little break.
コーヒー を {飲|の}みませんか / Won't you have some coffee?
{週末|しゅうまつ} {映画|えいが} を {見|み}ませんか / Shall we watch a movie this weekend?
{駅|えき} で {会|あ}いましょう / Let's meet at the station.`)
    ]),
    U('g7', '🙏', 'The て-form', 'て の かたち', 'Please…, I\'m doing…, and "do A and then B".', '「〜て ください」「〜て います」「〜て、〜」。', [
      G('l1', '🙏', 'てください', 'て ください', 'て + ください = please do. まって ください = please wait.', 'て ＋ ください で おねがい。', `
ちょっと {待|ま}って ください / Please wait a moment.
ゆっくり {話|はな}して ください / Please speak slowly.
ここ に {名前|なまえ} を {書|か}いて ください / Please write your name here.
もう {一度|いちど} {言|い}って ください / Please say it again.
{窓|まど} を {開|あ}けて ください / Please open the window.`),
      G('l2', '🔄', 'ています', 'て います', 'て + います = doing now, or a state (live, work somewhere).', 'て ＋ います は「いま して いる」と「ずっと そう」。', `
{今|いま} ごはん を {食|た}べて います / I'm eating now.
{雨|あめ} が {降|ふ}って います / It's raining.
{東京|とうきょう} に {住|す}んで います / I live in Tokyo.
{日本語|にほんご} を {勉強|べんきょう}して います / I'm studying Japanese.
{兄|あに} は {銀行|ぎんこう} で {働|はたら}いて います / My brother works at a bank.`),
      G('l3', '⛓️', 'A て B', 'A て B', 'Join actions in order with て: かえって ねます = go home and sleep.', 'て で じゅんばん に つなぐ：かえって ねます。', `
{家|いえ} に {帰|かえ}って {寝|ね}ます / I go home and sleep.
{駅|えき} に {行|い}って {電車|でんしゃ} に {乗|の}ります / I go to the station and take a train.
{手|て} を {洗|あら}って {食|た}べます / I wash my hands and eat.
{公園|こうえん} に {行|い}って {遊|あそ}びましょう / Let's go to the park and play.
{朝|あさ} {起|お}きて コーヒー を {飲|の}みます / In the morning I get up and drink coffee.`)
    ]),
    U('g8', '💬', 'Casual talk', 'ふつう の はなしかた', 'How friends talk: ない, た and short questions.', 'ともだち と の はなしかた：ない・た・みじかい しつもん。', [
      G('l1', '🙅', 'ない', 'ない', 'With friends, ません becomes ない: たべない = don\'t eat. いかない = not going.', 'ともだち と は ません の かわり に ない：たべない。', `
{肉|にく} {食|た}べない / I don't eat meat.
{今日|きょう} は {行|い}かない / I'm not going today.
{全然|ぜんぜん} わからない / I don't understand at all.
お{酒|さけ} {飲|の}まない / I don't drink alcohol.
{時間|じかん} が ない / I don't have time.`),
      G('l2', '✔️', 'た', 'た', 'With friends, ました becomes た: たべた = ate. つかれた = I\'m tired.', 'ともだち と は ました の かわり に た：たべた。', `
もう {食|た}べた / I already ate.
{昨日|きのう} {映画|えいが} {見|み}た / I saw a movie yesterday.
{駅|えき} に {着|つ}いた / I arrived at the station.
{疲|つか}れた / I'm tired.
{宿題|しゅくだい} {終|お}わった / I finished my homework.`),
      G('l3', '❔', 'Casual questions', 'みじかい しつもん', 'Friends often drop を and か, and just raise their voice: なに たべる？', 'ともだち と は を や か を はぶいて、 こえ を あげる：なに たべる？', `
{何|なに} {食|た}べる / What will you eat?
{明日|あした} {来|く}る / Are you coming tomorrow?
どこ {行|い}く / Where are you going?
{一緒|いっしょ}に {行|い}こう / Let's go together.
{今|いま} {何|なに} してる / What are you doing now?`)
    ]),
    U('g9', '🔢', 'Counting', 'かぞえかた', 'Count things and people, and say times and dates.', 'もの と ひと の かぞえかた、 じかん と ひづけ。', [
      G('l1', '🍎', 'つ・人', 'つ・にん', 'Things: ひとつ, ふたつ, みっつ… People: ひとり, ふたり, さんにん…', 'もの：ひとつ・ふたつ・みっつ。 ひと：ひとり・ふたり・さんにん。', `
りんご を {三|みっ}つ ください / Three apples, please.
{一|ひと}つ ください / One, please.
{二人|ふたり} です / Two people.
{家族|かぞく} は {四人|よにん} です / There are four people in my family.
{学生|がくせい} が {五人|ごにん} います / There are five students.`),
      G('l2', '🎟️', '本・枚・杯・回', 'ほん・まい・はい・かい', 'Long things: ほん (pens). Flat things: まい (tickets). Cups: はい. Times: かい.', 'ながい もの は ほん、 うすい もの は まい、 コップ は はい、 かいすう は かい。', `
ペン が {二本|にほん} あります / There are two pens.
きっぷ を {一枚|いちまい} ください / One ticket, please.
ビール を {一杯|いっぱい} ください / A beer, please.
{週|しゅう} に {三回|さんかい} {走|はし}ります / I run three times a week.
{写真|しゃしん} を {一枚|いちまい} {撮|と}りました / I took one photo.`),
      G('l3', '🕒', 'Times & dates', 'じかん と ひづけ', 'じ = o\'clock, はん = half past, がつ = month, から〜まで = from… to…', 'じ・はん・がつ・にち。 から 〜 まで。', `
{今|いま} {三時|さんじ} です / It's three o'clock now.
{七時半|しちじはん} に {起|お}きます / I get up at seven thirty.
{誕生日|たんじょうび} は {五月|ごがつ} {十日|とおか} です / My birthday is May 10.
{毎朝|まいあさ} {八時|はちじ} ごろ {出|で}ます / I leave around eight every morning.
{会議|かいぎ} は {二時|にじ} から {四時|よじ} まで です / The meeting is from two to four.`)
    ]),
    U('g10', '❓', 'Asking questions', 'しつもん の ことば', 'What, who, where, when, how, why, how much.', 'なに・だれ・どこ・いつ・どう・どうして・いくら。', [
      G('l1', '🗺️', 'What / who / where / when', 'なに・だれ・どこ・いつ', 'Put the question word where the answer goes, and end with か.', 'こたえ が はいる ところ に しつもん の ことば を おいて、 か で おわる。', `
{誕生日|たんじょうび} は いつ です か / When is your birthday?
{趣味|しゅみ} は {何|なん} です か / What are your hobbies?
どこ に {住|す}んで います か / Where do you live?
だれ と {行|い}きます か / Who are you going with?
{何時|なんじ} に {寝|ね}ます か / What time do you go to bed?`),
      G('l2', '🤔', 'How / why / how much', 'どう・どうして・いくら', 'どう = how, どうして = why, いくら = how much, どれ = which one, どんな = what kind of.', 'どう・どうして・いくら・どれ・どんな。', `
{日本|にほん} は どう です か / How do you like Japan?
どうして {日本語|にほんご} を {勉強|べんきょう}して います か / Why are you studying Japanese?
これ は いくら です か / How much is this?
どれ が いい です か / Which one is good?
どんな {音楽|おんがく} が {好|す}き です か / What kind of music do you like?`)
    ])
  ];

  const K = (id, ic, t, tJa, kj) => ({ id, ic, t, tJa, kj });
  const KANJI = [
    U('k1', '🈷️', 'Kanji: numbers', 'かんじ：かず', 'The number kanji. You will see them on prices and dates.', 'かず の かんじ。 ねだん や ひづけ で よく みる。', [
      K('l1', '一', '一 – 五', '一〜五', '一二三四五'), K('l2', '六', '六 – 十', '六〜十', '六七八九十'), K('l3', '円', '百・千・万・円', '百・千・万・円', '百千万円')
    ], 'kanji'),
    U('k2', '📅', 'Kanji: days & time', 'かんじ：ひ と じかん', 'Days of the week, year, hour, minute, now.', 'ようび・とし・じかん・いま。', [
      K('l1', '日', '日 月 火 水', '日・月・火・水', '日月火水'), K('l2', '木', '木 金 土 年', '木・金・土・年', '木金土年'), K('l3', '時', '時 分 半 今 何', '時・分・半・今・何', '時分半今何')
    ], 'kanji'),
    U('k3', '👤', 'Kanji: people & body', 'かんじ：ひと と からだ', 'Person, man, woman, child, mother, father, eye, hand…', 'ひと・おとこ・おんな・こ・はは・ちち・め・て…', [
      K('l1', '人', '人 男 女 子', '人・男・女・子', '人男女子'), K('l2', '父', '父 母 友 名', '父・母・友・名', '父母友名'), K('l3', '目', '口 目 耳 手 足', '口・目・耳・手・足', '口目耳手足')
    ], 'kanji'),
    U('k4', '🧭', 'Kanji: places & directions', 'かんじ：ばしょ と ほうこう', 'Up, down, inside, left, right, east, west, mountain, river…', 'うえ・した・なか・ひだり・みぎ・ひがし・にし・やま・かわ…', [
      K('l1', '上', '上 下 中 外', '上・下・中・外', '上下中外'), K('l2', '右', '右 左 前 後', '右・左・前・後', '右左前後'), K('l3', '東', '東 西 南 北', '東・西・南・北', '東西南北'), K('l4', '山', '山 川 天 気 雨', '山・川・天・気・雨', '山川天気雨')
    ], 'kanji'),
    U('k5', '🏃', 'Kanji: action words', 'かんじ：うごき', 'Go, come, eat, drink, see, hear, read, write, talk…', 'いく・くる・たべる・のむ・みる・きく・よむ・かく・はなす…', [
      K('l1', '行', '行 来 帰 入 出', '行・来・帰・入・出', '行来帰入出'), K('l2', '食', '食 飲 見 聞', '食・飲・見・聞', '食飲見聞'), K('l3', '書', '読 書 話 言 買 休', '読・書・話・言・買・休', '読書話言買休')
    ], 'kanji'),
    U('k6', '🏫', 'Kanji: everyday words', 'かんじ：まいにち の ことば', 'Big, small, school, student, car, station, country, language, book…', 'おおきい・ちいさい・がっこう・くるま・えき・くに・ことば・ほん…', [
      K('l1', '大', '大 小 長 高 安', '大・小・長・高・安', '大小長高安'), K('l2', '学', '学 生 先 校 本', '学・生・先・校・本', '学生先校本'), K('l3', '車', '車 電 駅 店 道', '車・電・駅・店・道', '車電駅店道'), K('l4', '国', '国 語 新 古 白', '国・語・新・古・白', '国語新古白')
    ], 'kanji')
  ];

  // kanji-data.js に ない 字 の 予備（漢字 ユニット 用）
  const KJ_EXTRA = {
    '万': { on: 'まん・ばん', kun: '', m: 'ten thousand', words: [['{一万円|いちまんえん}', 'ichiman en', '10,000 yen'], ['{一万|いちまん}', 'ichiman', 'ten thousand']] },
    '父': { on: 'ふ', kun: 'ちち', m: 'father', words: [['{父|ちち}', 'chichi', '(my) father'], ['お{父|とう}さん', 'otousan', 'father']] },
    '母': { on: 'ぼ', kun: 'はは', m: 'mother', words: [['{母|はは}', 'haha', '(my) mother'], ['お{母|かあ}さん', 'okaasan', 'mother']] },
    '長': { on: 'ちょう', kun: 'なが(い)', m: 'long', words: [['{長|なが}い', 'nagai', 'long'], ['{社長|しゃちょう}', 'shachou', 'company president']] },
    '国': { on: 'こく', kun: 'くに', m: 'country', words: [['{国|くに}', 'kuni', 'country'], ['{外国|がいこく}', 'gaikoku', 'foreign country']] },
    '古': { on: 'こ', kun: 'ふる(い)', m: 'old', words: [['{古|ふる}い', 'furui', 'old (things)'], ['{中古|ちゅうこ}', 'chuuko', 'secondhand']] }
  };
  const C = window.CJ_COURSE;
  C.KJ_EXTRA = KJ_EXTRA;
  const byId = {}; C.UNITS.concat(GRAMMAR, KANJI).forEach(u => { byId[u.id] = u; });
  GRAMMAR.forEach(u => { u.kind = 'grammar'; });
  // ならび順：ことば を おぼえて → すぐ 文 で つかう
  const ORDER = ['u1', 'u2', 'u3', 'u4', 'k1', 'u5', 'g1', 'u6', 'u7', 'g2', 'u8', 'u9', 'g3', 'k2', 'u10', 'g4', 'u11', 'k3', 'u12', 'g5', 'u13', 'u14', 'k4', 'g6', 'u15', 'g7', 'k5', 'u16', 'g8', 'g9', 'u17', 'u18', 'k6', 'g10', 'u19', 'u20'];
  C.UNITS = ORDER.map(id => byId[id]).filter(Boolean);
  C.UNITS.forEach(u => { u.lv = u.lv || 'n5'; });
  // N4 より の ことば が おおい レッスン は「おまけ」（やらなくても つぎ に すすめる）
  // 🎯 できる こと（v121）：この ユニット を おえる と できる こと。きろく ページ の「できる こと」に 出る
  C.CANDO = [
    ['u1', '🔤', 'Read hiragana', 'ひらがな が よめる'],
    ['u3', '👋', 'Greet people, say thank you and sorry', 'あいさつ・おれい・あやまる こと が できる'],
    ['u4', '💴', 'Count, pay and tell the time', 'かず・おかね・じかん が わかる'],
    ['g1', '🙋', 'Introduce yourself', 'じこしょうかい が できる'],
    ['u9', '☕', 'Order at a café', 'カフェ で ちゅうもん できる'],
    ['g3', '🍜', 'Talk about your day', 'まいにち の こと を はなせる'],
    ['g4', '⏪', 'Talk about yesterday', '{昨日|きのう} の こと を はなせる'],
    ['u14', '🧭', 'Ask the way', 'みち を きける'],
    ['g6', '🤝', 'Invite a friend', 'ともだち を さそえる'],
    ['g7', '🙏', 'Ask someone to do something politely', 'ていねい に おねがい できる'],
    ['g8', '💬', 'Chat casually with friends', 'ともだち と ふつう に はなせる'],
    ['g10', '❓', 'Ask all kinds of questions', 'いろいろ な しつもん が できる'],
    ['u20', '🛍️', 'Shop and travel in Japan', 'にほん で かいもの と りょこう が できる'],
    ['n5', '🏆', 'N5 complete — the first big goal!', 'N5 クリア — さいしょ の おおきな ゴール！']
  ];
  // ユニット を おえた か（おまけ を のぞく レッスン ＋ まとめ テスト）。rec = cj_data.course
  C.unitDone = (u, rec) => u.lessons.every(l => l.opt || rec[u.id + '.' + l.id]) && !!rec[u.id + '.t'];
  const OPT = { 'u16.l4': 1, 'u17.l1': 1, 'u17.l3': 1, 'u19.l3': 1, 'u20.l3': 1 };
  C.UNITS.forEach(u => u.lessons.forEach(l => { if (OPT[u.id + '.' + l.id]) { l.opt = true; l.lv = 'n4'; } }));
})();
/* 🖼️ ことば の 絵（v124）：絵 に できる ことば（ばしょ・のりもの・たべもの・どうぶつ など）に 絵文字 を つける。
   キー は 英語（course-data*.js の 4つめ）。英語 が かわったら ここ も なおす。絵 が ない ことば は 出さない */
(function () {
  const P = {
    'stamp': '📮', 'school': '🏫', 'tea': '🍵', 'coffee': '☕', 'cake': '🍰', 'TV': '📺', 'camera': '📷', 'hotel': '🏨', 'taxi': '🚕', 'bus': '🚌', 'toilet': '🚻', 'juice': '🧃', 'ice cream': '🍨', 'game': '🎮', 'bread': '🍞',
    'good morning (casual)': '🌅', 'good morning (polite)': '🌅', 'good evening': '🌆', 'good night (casual)': '🌙', 'said before eating': '🍽️',
    'yen': '💴', '100 yen': '🪙', '1,000 yen': '💴', '10,000 yen': '💴',
    'friend': '🧑‍🤝‍🧑', 'man': '👨', 'woman': '👩', 'child': '🧒', 'adult': '🧑', 'baby': '👶', 'boy': '👦', 'girl': '👧',
    'family': '👨‍👩‍👧', 'father': '👨', 'mother': '👩', 'grandfather': '👴', 'grandmother': '👵',
    'teacher': '🧑‍🏫', 'student': '🧑‍🎓', 'office worker': '🧑‍💼', 'doctor': '🧑‍⚕️', 'shop staff': '🧑‍💼',
    'red': '🔴', 'blue': '🔵', 'white': '⚪', 'black': '⚫', 'yellow': '🟡', 'green': '🟢', 'color': '🎨', 'pink': '🩷', 'purple': '🟣', 'brown': '🟤', 'orange': '🟠', 'gray': '🩶', 'gold': '🥇', 'silver': '🥈',
    'circle': '⭕', 'square': '🟥', 'triangle': '🔺', 'star': '⭐', 'heart': '❤️',
    'dog': '🐶', 'cat': '🐱', 'rabbit': '🐰', 'bird': '🐦', 'horse': '🐴', 'cow': '🐮', 'pig': '🐷', 'sheep': '🐑',
    'elephant': '🐘', 'lion': '🦁', 'tiger': '🐯', 'bear': '🐻', 'monkey': '🐵', 'panda': '🐼', 'giraffe': '🦒', 'fox': '🦊',
    'fish': '🐟', 'dolphin': '🐬', 'whale': '🐳', 'turtle': '🐢', 'octopus': '🐙', 'frog': '🐸', 'bug / insect': '🐛', 'butterfly': '🦋',
    'animal': '🐾', 'pet': '🐕', 'zoo': '🦁',
    'rice / meal': '🍚', 'meat': '🥩', 'egg': '🥚', 'breakfast': '🍳', 'lunch': '🍱', 'dinner': '🍽️',
    'fruit': '🍎', 'apple': '🍎', 'mandarin orange': '🍊', 'strawberry': '🍓', 'banana': '🍌', 'grapes': '🍇', 'peach': '🍑', 'watermelon': '🍉',
    'vegetables': '🥬', 'carrot': '🥕', 'onion': '🧅', 'potato': '🥔', 'tomato': '🍅', 'cabbage': '🥬', 'mushroom': '🍄', 'daikon radish': '🥕',
    'sushi': '🍣', 'ramen': '🍜', 'rice ball': '🍙', 'tempura': '🍤', 'miso soup': '🥣', 'Japanese BBQ': '🥩', 'tofu': '🧈', 'boxed lunch': '🍱',
    'chocolate': '🍫', 'sweets / snacks': '🍬', 'spicy': '🌶️',
    'drink': '🥤', 'water': '💧', 'black tea': '🫖', 'milk': '🥛', 'beer': '🍺', 'alcohol / sake': '🍶', 'matcha': '🍵',
    'menu': '📋', 'hot (drink)': '♨️', 'iced (drink)': '🧊', 'the bill': '🧾', 'takeout': '🥡',
    'plate': '🍽️', 'glass / cup': '🥛', 'chopsticks': '🥢', 'spoon': '🥄', 'fork': '🍴', 'knife': '🔪',
    'birthday': '🎂', 'spring': '🌸', 'summer': '☀️', 'autumn': '🍂', 'winter': '⛄', 'cherry blossom': '🌸', 'autumn leaves': '🍁', 'New Year': '🎍',
    'face': '🙂', 'eye': '👁️', 'ear': '👂', 'nose': '👃', 'mouth': '👄', 'tooth': '🦷', 'hair': '💇',
    'hand': '✋', 'foot / leg': '🦵', 'finger': '☝️', 'arm': '💪',
    'fever': '🤒', 'a cold': '🤧', 'medicine': '💊', 'hospital': '🏥', 'tired': '😩',
    'clothes': '👕', 'shirt': '👔', 'T-shirt': '👕', 'trousers': '👖', 'skirt': '👗', 'dress': '👗', 'coat': '🧥', 'sweater': '🧶',
    'shoes': '👟', 'socks': '🧦', 'hat': '👒', 'glasses': '👓', 'bag': '👜', 'watch / clock': '⌚', 'wallet': '👛', 'umbrella': '☂️',
    'house / home': '🏠', 'room': '🚪', 'kitchen': '🍳', 'bath': '🛁', 'window': '🪟', 'door': '🚪',
    'table': '🪑', 'chair': '🪑', 'sofa': '🛋️', 'bed': '🛏️', 'pillow': '🛏️', 'light / electricity': '💡', 'air conditioner': '❄️',
    'fridge': '🧊', 'pot': '🍲', 'frying pan': '🍳', 'kitchen knife': '🔪', 'glass': '🥛', 'cooking / dish': '🍳',
    'shower': '🚿', 'towel': '🧻', 'toothbrush': '🪥', 'soap': '🧼', 'mirror': '🪞', 'shampoo': '🧴',
    'station': '🚉', 'shop': '🏬', 'convenience store': '🏪', 'supermarket': '🛒', 'bank': '🏦', 'post office': '🏣', 'park': '🏞️', 'library': '📚',
    'train': '🚃', 'subway': '🚇', 'car': '🚗', 'bicycle': '🚲', 'airplane': '✈️', 'ship': '🚢',
    'right': '➡️', 'left': '⬅️', 'straight': '⬆️',
    'to eat': '🍽️', 'to drink': '🥤', 'to read': '📖', 'to write': '✍️', 'to walk': '🚶', 'to run': '🏃', 'to sleep': '😴', 'to buy': '🛍️', 'to work': '💼',
    'hot (weather)': '🥵', 'cold (weather)': '🥶', 'heavy': '🏋️',
    'happy (glad)': '😊', 'sad': '😢', 'fun': '😆', 'lonely': '🥺', 'scary': '😱', 'embarrassed': '😳', 'sleepy': '😪',
    'nurse': '🧑‍⚕️', 'police officer': '👮', 'engineer': '🧑‍💻', 'cook / chef': '🧑‍🍳', 'lawyer': '🧑‍⚖️',
    'university': '🎓', 'classroom': '🏫', 'homework': '📝', 'exam': '📝', 'book': '📕', 'pencil': '✏️',
    'company': '🏢', 'meeting': '👥', 'computer': '💻', 'email': '📧', 'phone': '📱',
    'movie': '🎬', 'music': '🎵', 'photo': '📸', 'travel': '🧳', 'camping': '🏕️', 'reading': '📖',
    'sports': '🏅', 'soccer': '⚽', 'baseball': '⚾', 'tennis': '🎾', 'swimming': '🏊', 'yoga': '🧘', 'to swim': '🏊',
    'song': '🎤', 'to sing': '🎤', 'guitar': '🎸', 'piano': '🎹', 'concert': '🎫', 'karaoke': '🎤', 'to dance': '💃',
    'weather': '🌤️', 'sunny': '☀️', 'rain': '🌧️', 'cloudy': '☁️', 'snow': '❄️', 'wind': '🌬️', 'typhoon': '🌀',
    'nature': '🌿', 'mountain': '⛰️', 'river': '🏞️', 'sea': '🌊', 'forest': '🌲', 'tree': '🌳', 'flower': '🌸', 'sky': '🌌',
    'sun': '☀️', 'moon': '🌙', 'rainbow': '🌈', 'cloud': '☁️', 'space': '🪐', 'morning sun': '🌅', 'sunset': '🌇',
    'shopping': '🛍️', 'sale': '🏷️', 'cash register': '🧾', 'bag (plastic / paper)': '🛍️', 'card': '💳', 'cash': '💵',
    'trip': '🧳', 'reservation': '📅', 'ticket': '🎫', 'airport': '🛫', 'passport': '🛂', 'luggage': '🧳', 'souvenir': '🎁',
    'entrance': '🚪', 'exit': '🚪', 'no smoking': '🚭', 'restroom': '🚻'
  };
  window.CJ_COURSE.PIC = P;
})();

/* 📝 JLPT 形式 の 練習（v135-p1、N5-NEXT 段階1）：N5・🍽️ 食べもの・外食（📚 u8）
   ・カフェ（jlpt-data-n5.js）と 同じ 形・同じ きまり。独自 作問 の 練習 で、公式 の 問題 では ない
   ・CJ_JLPT.THEMES に 足す（jlpt.html?t=food）。カフェ の 問題 は 変えない
   ・問題 id は q:n5f-…。中身 を 変えたら 新しい id（台帳 は lex-ids.js の Q）
   ・22問：文字語彙 8（読み2・表記2・文脈2・言い換え2）／文法 6（形式2・★2・文章2）／読解 4（内容2・情報2）／聴解 4（課題・ポイント・発話・即時応答 各1） */
(function () {
  const J = window.CJ_JLPT; if (!J || !J.THEMES) return;
  const TABLE = [['レストラン さくら', ''], ['ランチ', '11:00〜14:00'], ['ディナー', '17:00〜21:00'], ['{水曜日|すいようび}', 'やすみ'], ['ラーメン', '800{円|えん}'], ['すし', '1,200{円|えん}'], ['サラダ', '300{円|えん}']];
  const Q = [
    // ---- 文字・語彙 ----
    { id: 'q:n5f-yomi-1', fmt: 'yomi', tgt: 'w000037', stem: 'ばんごはんに [[魚]]を {食|た}べました。', opts: ['さかな', 'さがな', 'さなか', 'ざかな'], ans: 0,
      why: ['魚 alone is read さかな.', '{魚|さかな}だけ の とき は「«さかな»」と よみます。'], wrong: { 3: ['ざかな appears only inside some words, like 焼き魚 (やきざかな).', '「«ざかな»」は {焼|や}き{魚|ざかな} の よう に、ことば の なか で だけ に なります。'] }, en: 'I ate fish for dinner.' },
    { id: 'q:n5f-yomi-2', fmt: 'yomi', tgt: 'w000036', stem: 'スーパーで [[肉]]を {買|か}いました。', opts: ['にく', 'にこ', 'みく', 'ぬく'], ans: 0,
      why: ['肉 is にく (meat).', '{肉|にく}は「«にく»」です。'], en: 'I bought meat at the supermarket.' },
    { id: 'q:n5f-hyoki-1', fmt: 'hyoki', tgt: 'w000037', stem: 'きょうの ばんごはんは [[さかな]]です。', opts: ['魚', '鳥', '黒', '角'], ans: 0,
      why: ['さかな is 魚. 鳥 (とり, bird) and 黒 (くろ, black) look a little like it.', '「«さかな»」は {魚|さかな}。{鳥|とり}・{黒|くろ}は かたち が すこし にて います。'], wrong: { 1: ['鳥 is とり (bird).', '{鳥|とり}は「«とり»」です。'] }, en: 'Today\'s dinner is fish.' },
    { id: 'q:n5f-hyoki-2', fmt: 'hyoki', tgt: 'w000036', stem: 'わたしは [[にく]]が すきです。', opts: ['肉', '内', '円', '同'], ans: 0,
      why: ['にく is 肉. 内 (うち, inside) has a similar shape.', '「«にく»」は {肉|にく}。{内|うち}は かたち が にて います。'], en: 'I like meat.' },
    { id: 'q:n5f-ctx-1', fmt: 'ctx', tgt: 'w000073', stem: 'この ケーキは とても（　）です。また {食|た}べたいです。', opts: ['おいしい', 'からい', 'まずい', 'いたい'], ans: 0,
      why: ['You want to eat it again, so it is おいしい (tasty).', 'また {食|た}べたい ので「おいしい」です。'], wrong: { 2: ['まずい means it tastes bad — then you wouldn\'t want it again.', '「まずい」は あじ が わるい。また {食|た}べたく なりません。'] }, en: 'This cake is very (good). I want to eat it again.' },
    { id: 'q:n5f-ctx-2', fmt: 'ctx', tgt: 'w000071', stem: 'この カレーは（　）です。{水|みず}を たくさん {飲|の}みました。', opts: ['からい', 'あまい', 'ひくい', 'やすい'], ans: 0,
      why: ['Spicy curry makes you drink a lot of water.', 'からい ので {水|みず}を たくさん {飲|の}みました。'], en: 'This curry is (spicy). I drank a lot of water.' },
    { id: 'q:n5f-para-1', fmt: 'para', tgt: 'w000041', stem: '[[ばんごはん]]を {食|た}べました。', opts: ['よるの ごはんを {食|た}べました。', 'あさの ごはんを {食|た}べました。', 'ひるの ごはんを {食|た}べました。', 'おかしを {食|た}べました。'], ans: 0,
      why: ['ばんごはん is the evening meal (dinner).', '「ばんごはん」は よる の ごはん です。'], en: 'I ate dinner.' },
    { id: 'q:n5f-para-2', fmt: 'para', tgt: 'w000042', stem: '[[くだもの]]が すきです。', opts: ['りんごや みかんが すきです。', 'にくや さかなが すきです。', 'ケーキや チョコレートが すきです。', 'パンや ごはんが すきです。'], ans: 0,
      why: ['りんご (apple) and みかん (mandarin) are fruit.', 'りんご も みかん も くだもの です。'], en: 'I like fruit.' },
    // ---- 文法 ----
    { id: 'q:n5f-gram-1', fmt: 'gram', tgt: 'c000022', stem: 'わたしは ラーメン（　）{食|た}べたいです。', opts: ['が', 'で', 'に', 'へ'], ans: 0,
      why: ['〜が食べたい = I want to eat ~. (〜を食べたい is also used, but it is not one of the choices.)', '「〜が {食|た}べたい」。（「〜を {食|た}べたい」とも いいます が、ここ には ありません）'], en: 'I want to eat ramen.', card: { p: 'ラーメン が {食|た}べたい です', c: 'ラーメン {食|た}べたい', en: 'I want to eat ramen.' } },
    { id: 'q:n5f-gram-2', fmt: 'gram', tgt: 'c000024', stem: 'きのう {食|た}べた すしは とても（　）。', opts: ['おいしかったです', 'おいしいでした', 'おいしくです', 'おいしいだった'], ans: 0,
      why: ['Past of おいしいです is おいしかったです (い-words change い → かった).', 'おいしい です の かこ は「おいしかった です」（い → かった）。'], wrong: { 1: ['おいしいでした is a common mistake. い-words don\'t use でした.', '「おいしい でした」は よく ある まちがい です。'] }, en: 'The sushi I ate yesterday was very good.' },
    { id: 'q:n5f-star-1', fmt: 'star', type: 'star', tgt: 'c000020', pre: 'わたしは', pieces: ['{辛|から}い', 'もの', 'が', '{苦手|にがて}'], order: [0, 1, 2, 3], alts: [], star: 2, post: 'です。',
      why: ['The usual order is 辛い ＋ もの ＋ が ＋ 苦手.', 'ふつう の 語順 は「{辛|から}い もの が {苦手|にがて}」です。'], en: 'I\'m not good with spicy food.' },
    { id: 'q:n5f-star-2', fmt: 'star', type: 'star', tgt: 'c000018', pre: 'すみません、', pieces: ['おすすめ', 'は', '{何|なん}', 'です'], order: [0, 1, 2, 3], alts: [], star: 2, post: 'か。',
      why: ['The usual order is おすすめ ＋ は ＋ 何 ＋ ですか.', 'ふつう の 語順 は「おすすめ は {何|なん} です か」です。'], en: 'Excuse me, what do you recommend?' },
    { id: 'q:n5f-text-1', fmt: 'text', tgt: 'q:n5f-text-1', passage: '{朝|あさ}ごはんは パンを {食|た}べました。{昼|ひる}ごはん（　）おにぎりを {食|た}べました。', opts: ['は', 'を', 'が', 'へ'], ans: 0,
      why: ['は compares: breakfast was bread, and lunch was onigiri.', '「は」で くらべます：{朝|あさ}ごはん は パン、{昼|ひる}ごはん は おにぎり。'], en: 'For breakfast I had bread. For lunch I had onigiri.' },
    { id: 'q:n5f-text-2', fmt: 'text', tgt: 'q:n5f-text-2', passage: '{肉|にく}も {魚|さかな}も すきです。（　）、{野菜|やさい}は あまり {食|た}べません。', opts: ['でも', 'だから', 'それから', 'じゃあ'], ans: 0,
      why: ['でも = "but": I like meat and fish, but I don\'t eat many vegetables.', '「でも」＝ はんたい の こと。{肉|にく}も {魚|さかな}も すき、でも {野菜|やさい}は あまり {食|た}べない。'], wrong: { 1: ['だから shows a reason and its result. Liking meat is not a reason to skip vegetables.', '「だから」は りゆう と けっか。{肉|にく}が すき だから {野菜|やさい}を {食|た}べない、では ありません。'] }, en: 'I like both meat and fish. (But) I don\'t eat many vegetables.' },
    // ---- 読解 ----
    { id: 'q:n5f-rc-1', fmt: 'rc', tgt: 'q:n5f-rc-1', passage: 'ゆいさんは {朝|あさ}ごはんに パンと たまごを {食|た}べました。{昼|ひる}ごはんは {食|た}べませんでした。{晩|ばん}ごはんに ラーメンを {食|た}べました。',
      stem: 'ゆいさんは {昼|ひる}ごはんに {何|なに}を {食|た}べましたか。', opts: ['{何|なに}も {食|た}べませんでした', 'パンと たまご', 'ラーメン', 'パンと ラーメン'], ans: 0,
      why: ['She didn\'t eat lunch (昼ごはんは 食べませんでした).', '「{昼|ひる}ごはん は {食|た}べません でした」と あります。'], en: 'What did Yui eat for lunch?' },
    { id: 'q:n5f-rc-2', fmt: 'rc', tgt: 'q:n5f-rc-2', passage: 'アンナさんへ\nこんばん、{駅|えき}の {近|ちか}くの レストランで ごはんを {食|た}べませんか。その {店|みせ}は すしが おいしいです。でも、わたしは {生|なま}の {魚|さかな}が {苦手|にがて}なので、てんぷらを {食|た}べます。7{時|じ}に {駅|えき}で {会|あ}いましょう。\nゆい',
      stem: 'ゆいさんは {何|なに}を {食|た}べますか。', opts: ['てんぷら', 'すし', '{生|なま}の {魚|さかな}', 'ラーメン'], ans: 0,
      why: ['The sushi is good, but Yui doesn\'t like raw fish, so she will eat tempura.', 'すし は おいしい です が、ゆいさん は {生|なま}の {魚|さかな}が {苦手|にがて}。だから てんぷら を {食|た}べます。'], en: 'A message from Yui: what will she eat?' },
    { id: 'q:n5f-info-1', fmt: 'info', tgt: 'q:n5f-info-1', table: TABLE, stem: 'ラーメンと サラダを {一|ひと}つずつ たのみます。いくらですか。', opts: ['1,100{円|えん}', '800{円|えん}', '1,200{円|えん}', '1,500{円|えん}'], ans: 0,
      why: ['Ramen 800 ＋ salad 300 ＝ 1,100 yen.', 'ラーメン 800{円|えん} ＋ サラダ 300{円|えん} ＝ 1,100{円|えん}。'], en: 'One ramen and one salad. How much?' },
    { id: 'q:n5f-info-2', fmt: 'info', tgt: 'q:n5f-info-2', table: TABLE, stem: '{月曜日|げつようび}の ごご 3{時|じ}に この {店|みせ}で {食|た}べられますか。',
      opts: ['{食|た}べられません。つぎは 5{時|じ}からです。', '{食|た}べられます。ランチです。', '{食|た}べられません。{月曜日|げつようび}は やすみです。', '{食|た}べられます。ディナーです。'], ans: 0,
      why: ['Lunch ends at 14:00 and dinner starts at 17:00. Only Wednesday is closed.', 'ランチ は 14{時|じ}まで、ディナー は 17{時|じ}から。やすみ は {水曜日|すいようび}だけ です。'], en: 'Can you eat here on Monday at 3 p.m.?' },
    // ---- 聴解（音声 は 機械 の 声）----
    { id: 'q:n5f-lc-task', fmt: 'lc-task', tgt: 'q:n5f-lc-task',
      audio: { lines: [{ who: 'staff', s: 'ご{注文|ちゅうもん}は お{決|き}まりですか。' }, { who: 'man', s: 'ラーメンを {二|ふた}つ ください。' }, { who: 'staff', s: 'はい。' }, { who: 'man', s: 'あ、すみません。ラーメンは {一|ひと}つで、すしを {一|ひと}つ お{願|ねが}いします。' }], ask: '{男|おとこ}の {人|ひと}は {何|なに}を {注文|ちゅうもん}しましたか。' },
      stem: '{男|おとこ}の {人|ひと}は {何|なに}を {注文|ちゅうもん}しましたか。', opts: ['ラーメン {一|ひと}つと すし {一|ひと}つ', 'ラーメン {二|ふた}つ', 'ラーメン {二|ふた}つと すし {一|ひと}つ', 'すし {二|ふた}つ'], ans: 0,
      why: ['He changed two ramen to one ramen and one sushi.', 'さいしょ は ラーメン {二|ふた}つ。そのあと「ラーメン は {一|ひと}つ で、すし を {一|ひと}つ」と かえました。'], en: 'What did the man order?' },
    { id: 'q:n5f-lc-point', fmt: 'lc-point', tgt: 'q:n5f-lc-point',
      audio: { lines: [{ who: 'woman', s: 'この カレー、{辛|から}いですか。' }, { who: 'staff', s: 'はい、すこし {辛|から}いです。こちらの {野菜|やさい}カレーは {辛|から}くないですよ。' }, { who: 'woman', s: 'じゃあ、{野菜|やさい}カレーに します。' }], ask: '{女|おんな}の {人|ひと}は どうして {野菜|やさい}カレーに しましたか。' },
      stem: '{女|おんな}の {人|ひと}は どうして {野菜|やさい}カレーに しましたか。', opts: ['{辛|から}くないから', '{安|やす}いから', '{野菜|やさい}が すきだから', '{人気|にんき}だから'], ans: 0,
      why: ['The staff says the vegetable curry is not spicy, and she chooses it.', '{店員|てんいん}が「{野菜|やさい}カレー は {辛|から}くない」と いいました。'], en: 'Why did the woman choose the vegetable curry?' },
    { id: 'q:n5f-lc-say', fmt: 'lc-say', tgt: 'q:n5f-lc-say', audio: { lines: [], optAudio: true },
      stem: '（レストランで）{食|た}べおわりました。お{金|かね}を はらいたいです。{店員|てんいん}に {何|なん}と {言|い}いますか。', opts: ['すみません、お{会計|かいけい} お{願|ねが}いします。', 'いただきます。', '{何名様|なんめいさま}ですか。'], ans: 0,
      why: ['お会計 = the bill. いただきます is said before eating. 何名様ですか is what staff say.', 'お{会計|かいけい}＝ はらう こと。「いただきます」は {食|た}べる まえ。「{何名様|なんめいさま} です か」は {店員|てんいん}の ことば です。'], en: 'You finished eating and want to pay. What do you say?' },
    { id: 'q:n5f-lc-resp', fmt: 'lc-resp', tgt: 'q:n5f-lc-resp', audio: { lines: [{ who: 'friend', s: 'これ、おいしいね。' }], optAudio: true },
      opts: ['うん、おいしいね。', 'はい、いただきます。', 'いいえ、ごちそうさま。'], ans: 0,
      why: ['Your friend says "This is good, isn\'t it?" Agree with うん、おいしいね.', '「おいしい ね」と いわれたら「うん、おいしい ね」と こたえます。'], en: 'Friend: "This is good, isn\'t it?"' }
  ];
  Q.forEach(q => { q.sk = J.SK[q.fmt]; q.prompt = (J.P || {})[q.fmt] || q.prompt; if (q.type === 'star') q.ans = q.order[q.star]; if (!q.type) q.type = 'choice'; q.lv = 'n5'; q.scene = 'food'; q.unit = 'u8'; });
  J.THEMES.push({ id: 'food', icon: '🍽️', unit: 'u8', tn: ['Food', 'たべもの'], t: ['N5 · Food & eating out (trial)', 'N5・たべもの と {外食|がいしょく}（ためし）'],
    note: ['Uses the words of Course unit "Food" and the Speaking unit "Eating out". Some basic N5 words outside the theme also appear.', 'コース の「たべもの」と スピーキング の「ごはん」の ことば を つかいます。テーマ の そと の N5 の きほん の ことば も でます。'], Q });
  const L5 = (J.LEVELS || []).find(L => L.id === 'n5'); if (L5 && L5.units && L5.units.indexOf('u8') < 0) L5.units.push('u8');
})();

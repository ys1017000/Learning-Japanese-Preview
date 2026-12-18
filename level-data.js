/* マルちゃんのペースでいいよ - レベル別（JLPT N5〜N3 ／ CEFR A1〜B1）の データ と 道具。v89
   読み込み：いちばん 最初（data.js より 前）。このあと level-cards-n5/n4/n3.js
   ・romaji(kana)：ひらがな → ローマ字（スペース 区切り。助詞 の は・へ・を は wa・e・o）
   ・form(書き方)：'{漢字|よみ} ことば' → [ひらがな, ローマ字, 漢字 の 書き方]
   ・WORDS：レベル別 の 単語（'書き方|英語|ジャンル'）→ words-data.js が いっしょ に する
   ・KANJI：JLPT レベル ごと の 漢字（kanji-data.js の 字 に レベル を つける）
   ・GRAMMAR_LV：文法 ページ の 項目 → レベル
   ・FILL：🧩 文法 の あなうめ クイズ [レベル, 英語, まえ, 正解, うしろ, [まちがい…], ひとこと] */
(function () {
  "use strict";
  const RM = {
    あ: 'a', い: 'i', う: 'u', え: 'e', お: 'o', か: 'ka', き: 'ki', く: 'ku', け: 'ke', こ: 'ko', さ: 'sa', し: 'shi', す: 'su', せ: 'se', そ: 'so',
    た: 'ta', ち: 'chi', つ: 'tsu', て: 'te', と: 'to', な: 'na', に: 'ni', ぬ: 'nu', ね: 'ne', の: 'no', は: 'ha', ひ: 'hi', ふ: 'fu', へ: 'he', ほ: 'ho',
    ま: 'ma', み: 'mi', む: 'mu', め: 'me', も: 'mo', や: 'ya', ゆ: 'yu', よ: 'yo', ら: 'ra', り: 'ri', る: 'ru', れ: 're', ろ: 'ro', わ: 'wa', を: 'o', ん: 'n',
    が: 'ga', ぎ: 'gi', ぐ: 'gu', げ: 'ge', ご: 'go', ざ: 'za', じ: 'ji', ず: 'zu', ぜ: 'ze', ぞ: 'zo', だ: 'da', ぢ: 'ji', づ: 'zu', で: 'de', ど: 'do',
    ば: 'ba', び: 'bi', ぶ: 'bu', べ: 'be', ぼ: 'bo', ぱ: 'pa', ぴ: 'pi', ぷ: 'pu', ぺ: 'pe', ぽ: 'po', ぁ: 'a', ぃ: 'i', ぅ: 'u', ぇ: 'e', ぉ: 'o', ゔ: 'vu',
    '、': ',', '。': '.', '？': '?', '！': '!', '〜': '~', '「': '"', '」': '"', '…': '...', '・': ' '
  };
  const SM = { ゃ: 'ya', ゅ: 'yu', ょ: 'yo' };
  const EXTRA = { てぃ: 'ti', でぃ: 'di', ふぁ: 'fa', ふぃ: 'fi', ふぇ: 'fe', ふぉ: 'fo', うぃ: 'wi', うぇ: 'we', うぉ: 'wo', しぇ: 'she', じぇ: 'je', ちぇ: 'che', ゔぁ: 'va' };
  function word(w) {
    const h = String(w).replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt(0) - 0x60));
    let out = '';
    for (let i = 0; i < h.length; i++) {
      const c = h[i], n = h[i + 1];
      if (EXTRA[c + n]) { out += EXTRA[c + n]; i++; continue; }
      if (n && SM[n] && RM[c] && /i$/.test(RM[c]) && c !== 'い') {
        const base = RM[c]; out += (/^(shi|chi|ji)$/.test(base) ? base.slice(0, -1) + SM[n].slice(1) : base.slice(0, -1) + SM[n]); i++; continue;
      }
      if (c === 'っ') { const nx = word(h.slice(i + 1, i + 3)); out += nx ? (nx.startsWith('ch') ? 't' : nx[0]) : ''; continue; }
      if (c === 'ー') { out += out.slice(-1) || ''; continue; }
      if (c === 'ん' && /^[aiueoy]/.test(RM[n] || '')) { out += "n'"; continue; }
      out += RM[c] != null ? RM[c] : c;
    }
    return out;
  }
  const PART = { は: 'wa', へ: 'e', を: 'o' };
  function romaji(kana) {
    return String(kana || '').split(/\s+/).filter(Boolean).map(tk => {
      const m = tk.match(/^(.*?)([、。？！…]*)$/), core = m[1];
      return (PART[core] || word(core).replace(/(konnichi|konban)ha$/, '$1wa')) + word(m[2]);
    }).join(' ').replace(/ ([,.?!])/g, '$1');
  }
  const reading = s => String(s).replace(/\{([^|}]+)\|([^}]+)\}/g, '$2');
  function form(s) {
    const kana = reading(s).replace(/\s+/g, ' ').trim();
    return [kana, romaji(kana), String(s).replace(/\s+/g, '').replace(/,/g, '、')];
  }
  // 英語 から 作る みじかい 番号（カード の キー。ならびかえ ても かわらない）
  function hash(s) { let h = 5381; for (const ch of String(s)) h = ((h << 5) + h + ch.charCodeAt(0)) >>> 0; return h.toString(36); }

  /* ---------- 単語（'書き方|英語|ジャンル'） ---------- */
  const W = {
    n5: [
      '{朝|あさ}|morning|time', '{昼|ひる}|noon, daytime|time', '{夜|よる}|night|time', '{今日|きょう}|today|time', '{明日|あした}|tomorrow|time', '{昨日|きのう}|yesterday|time',
      '{今|いま}|now|time', '{毎日|まいにち}|every day|time', '{週末|しゅうまつ}|weekend|time', '{時間|じかん}|time, hours|time', '{前|まえ}|before, in front|time', '{後|あと}|after, later|time',
      '{水|みず}|water|food', 'お{茶|ちゃ}|tea|food', 'ごはん|rice, meal|food', 'パン|bread|food', '{肉|にく}|meat|food', '{魚|さかな}|fish|food', 'たまご|egg|food',
      'やさい|vegetables|food', 'くだもの|fruit|food', 'おかし|snacks, sweets|food', 'あまい|sweet|food', 'からい|spicy|food', 'おいしい|delicious|food', '{飲|の}む|drink|food', '{食|た}べる|eat|food',
      '{駅|えき}|station|town', '{電車|でんしゃ}|train|town', 'バス|bus|town', '{道|みち}|road, way|town', '{店|みせ}|shop|town', 'コンビニ|convenience store|town', '{右|みぎ}|right|town', '{左|ひだり}|left|town',
      'ちかい|near|town', 'とおい|far|town', '{行|い}く|go|town', '{来|く}る|come|town', '{帰|かえ}る|go home|town', '{歩|ある}く|walk|town', '{買|か}う|buy|town', '{高|たか}い|expensive, tall|town', 'やすい|cheap|town',
      '{雨|あめ}|rain|nature', '{雪|ゆき}|snow|nature', '{天気|てんき}|weather|nature', '{山|やま}|mountain|nature', '{川|かわ}|river|nature', '{海|うみ}|sea|nature', '{花|はな}|flower|nature', '{木|き}|tree|nature',
      'あつい|hot|nature', 'さむい|cold (weather)|nature', 'つめたい|cold (to touch)|nature', 'あたたかい|warm|nature', '{春|はる}|spring|nature', '{夏|なつ}|summer|nature', '{秋|あき}|autumn|nature', '{冬|ふゆ}|winter|nature',
      '{友|とも}だち|friend|feel', '{家族|かぞく}|family|feel', '{母|はは}|(my) mother|feel', '{父|ちち}|(my) father|feel', '{子|こ}ども|child|feel', '{人|ひと}|person|feel',
      'うれしい|happy|feel', 'かなしい|sad|feel', 'たのしい|fun|feel', 'さびしい|lonely|feel', 'いたい|painful, it hurts|feel', '{元気|げんき}|well, energetic|feel', '{好|す}き|like|feel', 'きらい|dislike|feel',
      '{学校|がっこう}|school|work', '{先生|せんせい}|teacher|work', '{学生|がくせい}|student|work', '{勉強|べんきょう}|study|work', '{本|ほん}|book|work', '{読|よ}む|read|work', '{書|か}く|write|work',
      '{話|はな}す|speak|work', '{聞|き}く|listen, ask|work', 'わかる|understand|work', 'しごと|work, job|work', '{会社|かいしゃ}|company|work',
      '{映画|えいが}|movie|hobby', '{音楽|おんがく}|music|hobby', 'しゃしん|photo|hobby', 'さんぽ|walk, stroll|hobby', 'りょこう|trip|hobby', 'うた|song|hobby', '{見|み}る|see, watch|hobby', 'あそぶ|play, hang out|hobby',
      '{大|おお}きい|big|hobby', '{小|ちい}さい|small|hobby', 'あたらしい|new|hobby', 'ふるい|old (things)|hobby', 'いい|good|feel', 'わるい|bad|feel'
    ],
    n4: [
      'よやく|reservation|town', 'ちかてつ|subway|town', 'のりかえ|transfer (trains)|town', 'きっぷ|ticket|town', 'こうさてん|intersection|town', 'びょういん|hospital|town', 'ぎんこう|bank|town',
      'ゆうびんきょく|post office|town', 'としょかん|library|town', 'くうこう|airport|town', 'ちず|map|town', 'ばしょ|place|town', 'まがる|turn|town', 'わたる|cross (a road)|town', 'とまる|stop, stay|town',
      'りょうり|cooking, dish|food', 'あじ|taste|food', 'におい|smell|food', 'しょくじ|meal|food', 'ぎゅうにゅう|milk|food', 'さとう|sugar|food', 'しお|salt|food', 'やく|grill, bake|food', 'にる|boil, simmer|food',
      'ひえる|get cold|food', 'うすい|thin, weak (taste)|food', 'こい|thick, strong (taste)|food',
      'よてい|plan, schedule|time', 'さいきん|recently|time', 'このあいだ|the other day|time', 'これから|from now|time', 'はじめて|for the first time|time', 'ひさしぶり|long time no see|time', 'ずっと|all the time|time',
      'もうすぐ|soon|time', 'まにあう|be in time|time', 'おくれる|be late|time', 'いそぐ|hurry|time', 'しめきり|deadline|time',
      'きせつ|season|nature', 'たいふう|typhoon|nature', 'じしん|earthquake|nature', 'くうき|air|nature', 'けしき|scenery|nature', 'もみじ|autumn leaves|nature', 'はれる|clear up (weather)|nature',
      'くもる|get cloudy|nature', 'ほし|star|nature', 'つき|moon|nature', 'みずうみ|lake|nature', 'もり|forest|nature',
      'きもち|feeling|feel', 'しんぱい|worry|feel', 'あんしん|relief|feel', 'はずかしい|embarrassed|feel', 'こわい|scary|feel', 'うらやましい|jealous (in a nice way)|feel', 'ねむい|sleepy|feel',
      'やさしい|kind, gentle|feel', 'まじめ|serious, diligent|feel', 'しんせつ|kind, helpful|feel', 'けんか|fight, quarrel|feel', 'なかなおり|make up (after a fight)|feel', 'おこる|get angry|feel', 'わらう|laugh|feel', 'なく|cry|feel',
      'じゅぎょう|class, lesson|work', 'しゅくだい|homework|work', 'しけん|exam|work', 'せつめい|explanation|work', 'しつもん|question|work', 'こたえ|answer|work', 'れんしゅう|practice|work', 'ふくしゅう|review|work',
      'かいぎ|meeting|work', 'しりょう|documents|work', 'てつだう|help|work', 'やめる|quit, stop|work', 'はたらく|work (verb)|work', 'きゅうりょう|salary|work',
      'しゅみ|hobby|hobby', 'キャンプ|camping|hobby', 'つり|fishing|hobby', 'およぐ|swim|hobby', 'おどる|dance|hobby', 'ひく|play (an instrument)|hobby', 'あつめる|collect|hobby', 'えらぶ|choose|hobby',
      'さがす|look for|hobby', 'わすれる|forget|hobby', 'おもいだす|remember, recall|hobby', 'きめる|decide|hobby', 'つたえる|tell, convey|hobby', 'つづける|continue|hobby'
    ],
    n3: [
      'けいけん|experience|work', 'じゅんび|preparation|work', 'せきにん|responsibility|work', 'たんとう|in charge of|work', 'めんせつ|interview|work', 'そつぎょう|graduation|work', 'しゅうしょく|getting a job|work',
      'けいやく|contract|work', 'ほうこく|report|work', 'そうだん|consultation, talk over|work', 'れんらく|contact|work', 'へんこう|change|work', 'かくにん|confirmation|work', 'しじ|instruction|work', 'せいせき|grades, results|work',
      'ちょきん|savings|town', 'やちん|rent|town', 'けいたい|mobile phone|town', 'てつづき|procedure|town', 'もうしこむ|apply|town', 'しょるい|papers, forms|town', 'まどぐち|counter, window|town', 'ぶんべつ|sorting (garbage)|town',
      'こむ|be crowded|town', 'すく|be empty|town', 'ひっこし|moving house|town', 'きんじょ|neighborhood|town', 'こうつう|traffic, transport|town',
      'かんどう|being moved (emotion)|feel', 'こうふん|excitement|feel', 'がっかり|disappointed|feel', 'ほっと|relieved|feel', 'いらいら|irritated|feel', 'どきどき|heart racing|feel', 'わくわく|excited|feel',
      'ざんねん|too bad, a pity|feel', 'なつかしい|nostalgic|feel', 'くやしい|frustrated (I lost)|feel', 'したしい|close (friends)|feel', 'しんらい|trust|feel', 'かんしゃ|gratitude|feel', 'ごかい|misunderstanding|feel',
      'あいて|the other person, partner|feel', 'せいかく|personality|feel', '{自信|じしん}|confidence|feel', 'がまん|endure, put up with|feel',
      '{自然|しぜん}|nature|nature', 'かんきょう|environment|nature', 'おんせん|hot spring|nature', 'ちょうじょう|summit|nature', 'みごろ|best time to see|nature', 'ゆうひ|sunset|nature', 'かみなり|thunder|nature', 'ていでん|power outage|nature',
      'ぶっか|prices (of goods)|town', 'ねだん|price|town', 'わりびき|discount|town', 'ねあげ|price increase|town',
      'あじわう|savor, taste|food', 'こってり|rich, heavy (food)|food', 'あっさり|light (food)|food', 'たべほうだい|all-you-can-eat|food', 'のみほうだい|all-you-can-drink|food', 'わりかん|splitting the bill|food', 'おごる|treat (someone)|food',
      'さいご|the last|time', 'とつぜん|suddenly|time', 'いつのまにか|before I knew it|time', 'しばらく|for a while|time', 'とうとう|finally, at last|time', 'すでに|already|time', 'ふだん|usually|time', 'たまに|once in a while|time',
      'じつは|actually, to tell the truth|hobby', 'とにかく|anyway|hobby', 'つまり|in other words|hobby', 'そういえば|that reminds me|hobby', 'たしか|if I remember right|hobby', 'やっぱり|as expected, after all|hobby',
      'どうせ|anyway (I know it will…)|hobby', 'せっかく|since we went to the trouble|hobby', 'なるべく|as much as possible|hobby', 'わざわざ|go out of one\'s way|hobby', 'ぜったい|absolutely|hobby', 'きっと|surely|hobby',
      'ためす|try out|hobby', 'くらべる|compare|hobby', 'えんりょ|holding back, reserve|feel', 'まかせる|leave it to|feel', 'うたがう|doubt|feel', 'みとめる|admit, accept|feel', 'あやまる|apologize|feel', 'ゆるす|forgive|feel',
      'ほめる|praise|feel', 'しかる|scold|feel', 'はげます|encourage|feel', 'ささえる|support|feel'
    ]
  };
  const WORDS = [];
  Object.keys(W).forEach(lv => W[lv].forEach(s => { const parts = s.split('|'), cat = parts.pop(), en = parts.pop(), kj = parts.join('|'); const kana = reading(kj); WORDS.push([kj, word(kana), en, cat, null, lv]); }));

  /* ---------- 漢字 の JLPT レベル（よく 言われる めやす） ---------- */
  const KANJI = {
    n5: '一二三四五六七八九十百千万円日月火水木金土年時分半午前後今何上下中外右左大小長高安新古白多少山川天気雨電車駅道店社校学生先名人男女子父母友目耳口手足見行来帰食飲言話読書聞休入出立会買東西南北国語本毎週',
    n4: '朝昼夜夕方春夏秋冬寒暑暗明強弱早遅近遠重軽太低広悪良親兄弟姉妹家族私自主町村森林花草犬牛馬鳥魚肉茶米料理飯音楽歌映画写真紙絵色赤青黒茶黄銀春仕事工場医院病薬始終借貸教習勉研究質問題答用意思考知同計待持送着切開閉起寝洗歩走急止注発乗運動届特別旅館試験英字漢使便利不以',
    n3: '感情愛恋喜悲怒笑泣決定調査経験準備責任担当連絡相談確認変更予約面接卒業就職契約報告指示成績貯金家賃携帯手続申込書類窓口分別混空引越近所交通物価値段割引値上味濃薄放題割勘最後突然暫到既普段偶実際結局例必要果信頼感謝誤解相手性格自信我慢遠慮任疑認謝許褒叱励支然環境温泉頂夕日雷停'
  };
  // 文法 ページ の 項目 の レベル（ない もの は n5）
  const GRAMMAR_LV = { past: 'n5', neg: 'n5', want: 'n5', lets: 'n5', te: 'n5', teiru: 'n5', suki: 'n5', kara: 'n5', kedo: 'n5', plan: 'n4', comp: 'n4', exp: 'n4', tara: 'n4', omou: 'n4' };
  // 型 の 練習 の レベル
  const PATTERN_LV = { 'te-mo-ii': 'n5', 'te-kureru': 'n5', kudasai: 'n5', tai: 'n5', 'ni-ikou': 'n5', shinai: 'n5', 'ga-suki': 'n5', 'ga-oishii': 'n5', 'ga-tanoshikatta': 'n5', 'wa-doko': 'n5', 'wa-nani': 'n5', 'wa-dou': 'n5', 'ta-koto-aru': 'n4', tsumori: 'n4', 'kara-made': 'n5' };

  /* ---------- 🧩 文法 の あなうめ [レベル, 英語, まえ, 正解, うしろ, [まちがい], ひとこと] ---------- */
  const FILL = [
    // N5
    ['n5', 'I want to eat sushi.', 'すし が {食|た}べ', 'たい', '。', ['たり', 'て', 'ない'], 'Verb stem + たい = want to.'],
    ['n5', "Let's go to the park.", '{公園|こうえん} に {行|い}', 'こう', '！', ['きたい', 'って', 'かない'], 'Volitional: いく → いこう = let\'s go.'],
    ['n5', 'I went to Kyoto yesterday.', '{昨日|きのう}、 {京都|きょうと} に {行|い}', 'った', '。', ['く', 'こう', 'かない'], 'Past of いく is いった (special!).'],
    ['n5', "I don't drink coffee.", 'コーヒー は {飲|の}', 'まない', '。', ['んだ', 'みたい', 'もう'], 'Negative: のむ → のまない.'],
    ['n5', 'Please wait a moment.', 'ちょっと {待|ま}っ', 'て', ' ください。', ['た', 'たい', 'ちゃ'], 'て-form + ください = please do.'],
    ['n5', "I'm reading a book now.", '{今|いま}、 {本|ほん} を {読|よ}ん', 'でる', '。', ['だ', 'だら', 'ない'], 'て-form + る (いる) = doing now.'],
    ['n5', 'I go to school by train.', '{電車|でんしゃ}', ' で ', '{学校|がっこう} に {行|い}く。', [' に ', ' を ', ' が '], 'で = by (means).'],
    ['n5', 'I eat breakfast at 7.', '7{時|じ}', ' に ', '{朝|あさ}ごはん を {食|た}べる。', [' で ', ' を ', ' は '], 'に marks a time point.'],
    ['n5', 'There is a cat over there.', 'あそこ に ねこ が', ' いる', '。', [' ある', ' する', ' なる'], 'いる for living things, ある for things.'],
    ['n5', 'This is my bag.', 'これ は わたし', ' の ', 'かばん です。', [' が ', ' を ', ' に '], 'の = my / of.'],
    ['n5', 'It was fun!', 'たのし', 'かった', '！', ['い', 'くない', 'だった'], 'い-adjective past: たのしい → たのしかった.'],
    ['n5', "It wasn't cold.", 'さむ', 'くなかった', '。', ['かった', 'くない', 'いだった'], 'い-adjective past negative: さむくなかった.'],
    ['n5', 'Shall we eat together?', 'いっしょ に {食|た}べ', 'ない', '？', ['たい', 'た', 'よう'], '〜ない？ is a soft invitation.'],
    ['n5', 'I like cats.', 'ねこ', ' が ', '{好|す}き。', [' を ', ' で ', ' に '], 'すき uses が.'],
    ['n5', 'It is quiet and pretty.', 'しずか', ' で ', 'きれい。', [' て ', ' くて ', ' に '], 'な-adjective + で = and.'],
    ['n5', 'It is cheap and delicious.', 'やす', 'くて', ' おいしい。', ['いで', 'いて', 'かった'], 'い-adjective + くて = and.'],
    // N4
    ['n4', 'If it rains, I will stay home.', '{雨|あめ}', 'だったら', '、 {家|いえ} に いる。', ['だから', 'なのに', 'でも'], '〜たら = if / when.'],
    ['n4', 'Even if it rains, I will go.', '{雨|あめ} が {降|ふ}っ', 'ても', ' {行|い}く。', ['たら', 'て', 'たり'], '〜ても = even if.'],
    ['n4', 'I listen to music while studying.', '{音楽|おんがく} を {聞|き}き', 'ながら', ' {勉強|べんきょう} する。', ['たら', 'たい', 'すぎ'], 'Stem + ながら = while doing.'],
    ['n4', 'That looks delicious!', 'おいし', 'そう', '！', ['らしい', 'すぎ', 'たい'], 'Adjective stem + そう = looks ~.'],
    ['n4', 'I have been to Japan.', '{日本|にほん} に {行|い}った', ' こと が ある', '。', [' つもり', ' ところ', ' はず'], '〜たことがある = have done.'],
    ['n4', 'I plan to go camping.', 'キャンプ に {行|い}く', ' つもり', '。', [' こと', ' ほう', ' そう'], '〜つもり = intend to.'],
    ['n4', 'You should rest.', '{休|やす}んだ', ' ほう が いい', ' よ。', [' つもり', ' ばかり', ' こと'], '〜たほうがいい = you should.'],
    ['n4', 'I forgot my umbrella!', 'かさ を わすれ', 'ちゃった', '！', ['ながら', 'たい', 'よう'], '〜ちゃった = oops, did it (〜てしまった).'],
    ['n4', 'I have to go home.', '{帰|かえ}ら', 'なきゃ', '。', ['ない', 'たい', 'せて'], '〜なきゃ = must (casual).'],
    ['n4', 'I can read hiragana.', 'ひらがな が {読|よ}', 'める', '。', ['んだ', 'まない', 'もう'], 'Potential: よむ → よめる.'],
    ['n4', 'Summer is hotter than spring.', '{夏|なつ} は {春|はる}', ' より ', 'あつい。', [' ほど ', ' まで ', ' から '], 'A は B より… = A is more… than B.'],
    ['n4', 'My friend gave me a present.', '{友|とも}だち が プレゼント を', ' くれた', '。', [' あげた', ' もらった', ' やった'], 'くれる = someone gives to me.'],
    ['n4', 'I got a present from my friend.', '{友|とも}だち から プレゼント を', ' もらった', '。', [' くれた', ' あげた', ' おくった'], 'もらう = I receive. "From" is から (に also works: ともだち に もらった).'],
    ['n4', 'It might snow.', '{雪|ゆき} が {降|ふ}る', ' かもしれない', '。', [' つもり', ' ほう', ' ばかり'], '〜かもしれない = might.'],
    ['n4', 'I ate too much.', '{食|た}べ', 'すぎた', '。', ['ながら', 'たい', 'そう'], 'Stem + すぎる = too much.'],
    ['n4', 'I try to walk every day.', '{毎日|まいにち} {歩|ある}く', ' よう に して', 'る。', [' こと に なって', ' つもり で', ' ばかり'], '〜ようにしている = I make a habit of.'],
    ['n4', "I'll book it in advance.", 'よやく して', ' おく', ' ね。', [' しまう', ' みる', ' いく'], '〜ておく = do in advance.'],
    ['n4', "Let me try it.", 'ちょっと やって', ' みる', '。', [' おく', ' しまう', ' くる'], '〜てみる = try doing.'],
    ['n4', 'When I was a child…', '{子|こ}ども', ' の とき', '、 …', [' の ため', ' の ほう', ' の まま'], 'N + の とき = when (I was) N.'],
    ['n4', 'Because it was cheap, I bought it.', 'やすかった', ' ので', '、 {買|か}った。', [' のに', ' けど', ' ても'], 'ので = because (soft).'],
    // N3
    ['n3', 'She should be here soon.', 'もう すぐ {来|く}る', ' はず', ' だよ。', [' わけ', ' ばかり', ' ところ'], '〜はず = should (I expect).'],
    ['n3', 'I just arrived.', '{今|いま} ついた', ' ところ', '。', [' はず', ' つもり', ' ほう'], '〜たところ = just did.'],
    ['n3', 'You are always on your phone.', 'いつも スマホ', ' ばかり', ' {見|み}てる。', [' だけ', ' しか', ' まで'], 'N + ばかり = nothing but.'],
    ['n3', "It's not that I don't like it.", '{好|す}き じゃない', ' わけ じゃない', '。', [' はず じゃない', ' こと じゃない', ' ところ じゃない'], '〜わけじゃない = it\'s not that…'],
    ['n3', "I've decided to quit sugar.", 'さとう を やめる', ' こと に した', '。', [' こと に なった', ' よう に なった', ' はず だった'], '〜ことにする = I decide.'],
    ['n3', 'It was decided I will work in Tokyo.', '{東京|とうきょう} で はたらく', ' こと に なった', '。', [' こと に した', ' つもり だった', ' ばかり だ'], '〜ことになる = it was decided (not only by me).'],
    ['n3', 'I was praised by my teacher.', '{先生|せんせい} に ほめ', 'られた', '。', ['させた', 'たい', 'ている'], 'Passive: ほめる → ほめられる.'],
    ['n3', 'Let me pay.', 'わたし に はらわ', 'せて', '。', ['れて', 'なくて', 'ないで'], 'Causative + て = let me.'],
    ['n3', 'I was made to wait for an hour.', '1じかん も {待|ま}', 'たされた', '。', ['たせた', 'たれた', 'てた'], 'Causative-passive: まつ → またされる.'],
    ['n3', 'Thanks to you, it went well.', 'あなた の', ' おかげ で', ' うまく いった。', [' せい で', ' ため に', ' かわり に'], 'おかげで = thanks to (good).'],
    ['n3', 'Because of the rain, it was cancelled.', '{雨|あめ} の', ' せい で', ' ちゅうし に なった。', [' おかげ で', ' ように', ' くせ に'], 'せいで = because of (bad).'],
    ['n3', 'The more you practice, the better you get.', 'れんしゅう すれば する', ' ほど', ' じょうず に なる。', [' だけ', ' まで', ' より'], '〜ば〜ほど = the more… the more.'],
    ['n3', 'It depends on the person.', '{人|ひと}', ' に よる', '。', [' に ついて', ' に とって', ' として'], '〜による = depends on.'],
    ['n3', 'For me, family is most important.', 'わたし', ' に とって', '、 かぞく が いちばん だいじ。', [' に よって', ' に ついて', ' として'], '〜にとって = for (from my view).'],
    ['n3', "Let's eat while it's hot.", 'あたたかい', ' うち に', ' {食|た}べよう。', [' あいだ', ' まま', ' たび に'], '〜うちに = while (before it changes).'],
    ['n3', 'I fell asleep with the TV on.', 'テレビ を つけた', ' まま', ' {寝|ね}ちゃった。', [' うち に', ' ところ', ' ばかり'], '〜たまま = with (it) still…'],
    ['n3', 'What was his name again?', '{名前|なまえ}、 なん だ', 'っけ', '？', ['よね', 'かな', 'って'], '〜っけ = I forgot, what was it?'],
    ['n3', 'I heard that shop is famous.', 'あの お{店|みせ}、 ゆうめい', ' らしい', ' よ。', [' そう', ' みたい に', ' っぽく'], 'らしい = I heard / it seems.'],
    ['n3', 'Every time I come here, I feel calm.', 'ここ に {来|く}る', ' たび に', ' おちつく。', [' うち に', ' まま', ' くせ に'], '〜たびに = every time.'],
    ['n3', 'I left without saying anything.', 'なにも {言|い}わ', 'ず に', ' {出|で}た。', ['なくて', 'ないで も', 'せて'], '〜ずに = without doing (= ないで).'],
    ['n3', "There's no need to apologize.", 'あやまる', ' こと ない', ' よ。', [' はず ない', ' わけ ない', ' ほう ない'], '〜ことはない = no need to.'],
    ['n3', 'I try not to eat at night.', '{夜|よる} は {食|た}べない', ' よう に して', 'る。', [' こと に なって', ' はず で', ' ばかり'], '〜ないようにする = try not to.']
  ];

  /* ---------- 🔁 型 の 練習 に くわえる N4・N3 の 型（pattern-data.js が いっしょ に する） ----------
     slots: [英語, 書き方（スペース あり）, ひらがな]。REG: [ていねい の うしろ, スラング の うしろ] */
  const PT_GROUP = { id: 'next', label: '📈 Next step (N4・N3)', labelJa: '📈 つぎ の ステップ（N4・N3）' };
  const PATTERNS = [
    { id: 'hou-ga-ii', lv: 'n4', chunk: '〜たほうがいい', group: 'next', pre: '', post: 'ほう が いい よ', join: ' ', en: 'You should {}.', note: 'Past form + ほうがいい = you should (advice). Not: 〜ない ほう が いい = you should not.',
      slots: [['rest', '{休|やす}んだ', 'やすんだ'], ['go to the hospital', 'びょういん に {行|い}った', 'びょういん に いった'], ['take an umbrella', 'かさ を {持|も}って いった', 'かさ を もって いった'], ['go to bed early', 'はやく {寝|ね}た', 'はやく ねた'], ['book in advance', 'よやく した', 'よやく した']],
      notes: [['Your friend looks tired', 'Softer: やすんで ね'], ['A friend has a fever', ''], ['Before going out on a cloudy day', ''], ['The night before a big day', ''], ['Talking about a popular restaurant', '']] },
    { id: 'te-miru', lv: 'n4', chunk: '〜てみる', group: 'next', pre: '', post: 'みる', join: ' ', en: "I'll try {}.", note: 'て-form + みる = try doing (to see how it is). みて！ = try it!',
      slots: [['eating natto', 'なっとう {食|た}べて', 'なっとう たべて'], ['asking the staff', 'お{店|みせ} の {人|ひと} に きいて', 'おみせ の ひと に きいて'], ['wearing a kimono', 'きもの を きて', 'きもの を きて'], ['making it myself', 'じぶん で {作|つく}って', 'じぶん で つくって'], ['saying it in Japanese', '{日本語|にほんご} で {言|い}って', 'にほんご で いって']],
      notes: [['At a Japanese breakfast', ''], ['Lost in a big store', ''], ['Sightseeing in Kyoto', ''], ['After eating something tasty', ''], ['Practicing with a friend', '']] },
    { id: 'kamo', lv: 'n4', chunk: '〜かも', group: 'next', pre: '', post: 'かも', join: ' ', en: 'Maybe {}.', note: 'かも (かもしれない) = maybe / might. Very common in casual talk.',
      slots: [["it'll rain", '{雨|あめ} {降|ふ}る', 'あめ ふる'], ["I'll be a little late", 'ちょっと おくれる', 'ちょっと おくれる'], ["it's closed today", '{今日|きょう} やすみ', 'きょう やすみ'], ["I caught a cold", 'かぜ ひいた', 'かぜ ひいた'], ["that's right", 'そう', 'そう']],
      notes: [['Looking at dark clouds', ''], ['Texting on the train', ''], ['In front of a quiet shop', ''], ['Feeling a bit sick', ''], ['Thinking about what a friend said', '']] },
    { id: 'nakya', lv: 'n4', chunk: '〜なきゃ', group: 'next', pre: '', post: 'なきゃ', join: '', en: 'I have to {}.', note: 'ない-stem + なきゃ = I have to (casual). Polite: 〜なければ なりません.',
      slots: [['go home', '{帰|かえ}ら', 'かえら'], ['get up early tomorrow', '{明日|あした} はやく {起|お}き', 'あした はやく おき'], ['study', '{勉強|べんきょう} し', 'べんきょう し'], ['reply', 'へんじ し', 'へんじ し'], ['buy a ticket', 'チケット {買|か}わ', 'チケット かわ']],
      notes: [['Late at night', ''], ['Before an early trip', ''], ['The week before an exam', ''], ['You saw a message', ''], ['Before a concert', '']] },
    { id: 'hazu', lv: 'n3', chunk: '〜はず', group: 'next', pre: '', post: 'はず だよ', join: ' ', en: 'It should be that {}.', note: 'はず = should (I expect it, based on what I know).',
      slots: [['she comes soon', 'もう すぐ {来|く}る', 'もう すぐ くる'], ["it's open today", '{今日|きょう} は {開|あ}いてる', 'きょう は あいてる'], ['the train is on time', '{電車|でんしゃ} は {時間|じかん} どおり', 'でんしゃ は じかん どおり'], ['he knows', '{知|し}ってる', 'しってる'], ["it's on the table", 'テーブル の {上|うえ} に ある', 'テーブル の うえ に ある']],
      notes: [['Waiting at the station', ''], ['Checking a shop online', ''], ['Before leaving home', ''], ['Talking about a coworker', ''], ['Looking for your keys', '']] },
    { id: 'tokoro', lv: 'n3', chunk: '〜たところ', group: 'next', pre: '', post: 'ところ', join: ' ', en: 'I just {}.', note: 'Past + ところ = just did (a moment ago).',
      slots: [['arrived', '{今|いま} ついた', 'いま ついた'], ['woke up', '{今|いま} {起|お}きた', 'いま おきた'], ['finished work', 'しごと が おわった', 'しごと が おわった'], ['ate lunch', '{昼|ひる}ごはん {食|た}べた', 'ひるごはん たべた'], ['saw your message', 'メッセージ {見|み}た', 'メッセージ みた']],
      notes: [['Meeting a friend', ''], ['A late morning call', ''], ['Leaving the office', ''], ['A friend asks you out', ''], ['Replying to a text', '']] },
    { id: 'you-ni', lv: 'n3', chunk: '〜ようにしてる', group: 'next', pre: '', post: 'よう に してる', join: ' ', en: 'I make a point to {}.', note: 'Dictionary / ない form + ようにしている = I try to (as a habit).',
      slots: [['walk every day', '{毎日|まいにち} {歩|ある}く', 'まいにち あるく'], ['not eat late at night', 'おそく {食|た}べない', 'おそく たべない'], ['read Japanese a little every day', '{毎日|まいにち} すこし {日本語|にほんご} を {読|よ}む', 'まいにち すこし にほんご を よむ'], ['go to bed before 12', '12{時|じ} {前|まえ} に {寝|ね}る', '12じ まえ に ねる'], ['drink water', 'お{水|みず} を {飲|の}む', 'おみず を のむ']],
      notes: [['Talking about health', ''], ['Talking about diet', ''], ['Talking about study', ''], ['Talking about sleep', ''], ['On a hot day', '']] },
    { id: 'koto-ni', lv: 'n3', chunk: '〜ことにした', group: 'next', pre: '', post: 'こと に した', join: ' ', en: 'I decided to {}.', note: 'Dictionary / ない form + ことにした = I decided (my choice).',
      slots: [['move to Tokyo', '{東京|とうきょう} に ひっこす', 'とうきょう に ひっこす'], ['quit sugar', 'さとう を やめる', 'さとう を やめる'], ['go camping next month', '{来月|らいげつ} キャンプ に {行|い}く', 'らいげつ キャンプ に いく'], ['take the JLPT', 'JLPT を うける', 'JLPT を うける'], ['not drink today', '{今日|きょう} は {飲|の}まない', 'きょう は のまない']],
      notes: [['Big news', ''], ['A new goal', ''], ['Planning with friends', ''], ['Talking about study', ''], ['At a party', '']] }
  ];
  const PT_REG = {
    'hou-ga-ii': ['ほう が いい です よ', 'ほう が いい って！'], 'te-miru': ['みます', 'みよっかな'], kamo: ['かもしれません', 'かも ね〜'], nakya: ['なければ なりません', 'なきゃ！ やば！'],
    hazu: ['はず です', 'はず じゃん'], tokoro: ['ところ です', 'ところ〜'], 'you-ni': ['よう に して います', 'よう に してる んだ〜'], 'koto-ni': ['こと に しました', 'こと に した！']
  };
  PATTERNS.forEach(p => { PATTERN_LV[p.id] = p.lv; });

  /* ---------- 🤖 もと から ある 文 の レベル を 自動 で きめる（v91） ----------
     いちばん 高い もの に する：① 文法 の 形（下 の 一覧）② レベル別 単語（上 の WORDS）（漢字 は ふりがな が つく ので 見ない） */
  const GR_RULES = {
    n4: [/[っんいきしちにびみりぎ][ただ]ら(?!ない|ず)/, /(?<!ん)[てで]も(いい|だいじょうぶ)|くても/, /ながら/, /[いきしちにひみりえけせてねめれげべ]そう(だ|です|！|!|。|$|な|に)/, 
      /かもしれ|かも[。！？!?ね]?$/, /ほうが(いい|いいです)/, /つもり/, /[てで]おく|[てで]おいた|[とど]く(ね|よ)?$/, /[てで]しま[うっい]|ちゃ[うっ]|じゃ[うっ]/, /なきゃ|なければ|なくちゃ/, /[ただ]ことが?(ある|あります|ない)/,
      /[っいきしちにびみりぎ][ただ]り/, /ように(なっ|なる|なり|して|する|し)/, /ことに(する|した|しま)/, /すぎ/, /[いきしちにみりびぎえけせてねめれ]にくい/, /[てで](くれ|もらっ|もらえ|あげ)/, /いただけ|くださって|いらっしゃ|おります|いたします|まいります|もうします/,
      /られ(る|ない|ます|ません)/, /のに/, /[けれせてえ]ば(いい|いいの)/],
    n3: [/はず/, /わけ(じゃ|では|だ|です|ない)/, /ばかり/, /たところ|るところ/, /(?<![たばずぶめや])らしい/, /っぽい/, /のせいで/, /おかげ/, /によって|によると|にとって|について|として/, /(?<!お)うちに/, /まま/, /っけ/, /[わかさたなまらが]ずに/,
      /[わかさたなまらが]せて(ください|くれ|もらう|いただ)|させて/, /させられ|[わかさたなまらが]され(た|る)/, /たびに/, /くせに/, /ついでに/, /(?<![たっ])ことは?ない/, /どうせ|せっかく|さすが/, /しだい/, /かわりに/]
  };
  const LVW = { n4: new Set(), n3: new Set() };
  const SKIP_W = new Set(['あいて', 'キャンプ']);   // 空いて と まちがえる
  WORDS.forEach(r => { const w = r[0].replace(/\{([^|}]+)\|([^}]+)\}/g, '$1'); if (r[5] !== 'n5' && !SKIP_W.has(w) && (w.length >= 3 || /[\u4e00-\u9fff]/.test(w))) LVW[r[5]].add(w); });   // 2文字 の かな（なく・すく など）は まちがい やすい ので 使わない
  // もと から ある 文 に 出て くる ことば で、レベル が 高い もの
  ['営業中', '営業', 'えいぎょうちゅう', 'えいぎょう', 'かいさつ', 'まどぐち', 'のりば', 'ちゅうし', 'えんき', 'げんてい', 'ほうふ'].forEach(w => LVW.n3.add(w));
  function why(forms) { const out = []; const flat = forms.map(f => String(f[0] || '').replace(/[\s、。]/g, '')); ['n3', 'n4'].forEach(lv => GR_RULES[lv].forEach(r => { if (flat.some(s => r.test(s))) out.push(lv + ' ' + r); })); const toks = new Set(); forms.forEach(f => String(f[0]).split(/\s+/).forEach(t => toks.add(t.replace(/[？?！!。、〜ー…]+$/, '')))); ['n3', 'n4'].forEach(lv => LVW[lv].forEach(w => { if (toks.has(w)) out.push(lv + ' word ' + w); })); return out; }
  function classify(forms) {
    let n = 1;
    const kanaAll = forms.map(f => String(f[0] || '')), flat = kanaAll.map(k => k.replace(/[\s、。]/g, ''));
    const toks = new Set(); kanaAll.forEach(k => k.split(/\s+/).forEach(tk => toks.add(tk.replace(/[？?！!。、〜ー…]+$/, ''))));
    const kjTxt = forms.map(f => String(f[2] || '').replace(/\{([^|}]+)\|([^}]+)\}/g, '$1')).join(' ');
    if (GR_RULES.n3.some(r => flat.some(s => r.test(s)))) n = 3;
    else if (GR_RULES.n4.some(r => flat.some(s => r.test(s)))) n = 2;
    if (n < 3 && Array.from(LVW.n3).some(w => toks.has(w) || (w.length > 1 && /[\u4e00-\u9fff]/.test(w) && kjTxt.includes(w)))) n = 3;
    if (n < 2 && Array.from(LVW.n4).some(w => toks.has(w) || (w.length > 1 && /[\u4e00-\u9fff]/.test(w) && kjTxt.includes(w)))) n = 2;
    return ['', 'n5', 'n4', 'n3'][n];
  }

  // 👀 見直し で なおした レベル（自動 の けっか より こちら が 優先。v91）
  const LV_FIX = {
    // N4
    'card:osaki': 'n4', 'card:tasukarimasu': 'n4', 'card:shoushou': 'n4', 'rp:daijoubu:1': 'n4', 'rp:nanishiteru:1': 'n4', 'rd:dinner:2': 'n4', 'rd:intro:2': 'n4', 'ex:e11': 'n4', 'ex:e19': 'n4', 'ex:e21': 'n4', 'ex:e22': 'n4', 'ex:e23': 'n4', 'ex:e31': 'n4', 'ex:e55': 'n4', 'ex:e58': 'n4', 'ex:e61': 'n4', 'ex:e63': 'n4', 'ex:e68': 'n4', 'ex:e69': 'n4', 'ex:e71': 'n4', 'ex:e73': 'n4', 'ex:e74': 'n4', 'ex:e78': 'n4', 'ex:e84': 'n4', 'ex:e88': 'n4', 'ex:e92': 'n4', 'ex:e93': 'n4', 'ex:e98': 'n4', 'ex:e101': 'n4', 'ex:e112': 'n4', 'ex:e114': 'n4', 'ex:e119': 'n4', 'ex:e124': 'n4', 'ex:e43': 'n4', 'ex:e59': 'n4',
    // N3
    'rd:late:1': 'n3', 'rd:late:2': 'n3', 'rd:future:3': 'n3',   // v97：らしい（伝聞）・慌てる・向いている
    'rd:cafe:4': 'n3', 'ex:e24': 'n3', 'ex:e45': 'n3', 'ex:e80': 'n3', 'ex:e91': 'n3', 'ex:e94': 'n3', 'ex:e96': 'n3', 'ex:e97': 'n3', 'ex:e100': 'n3', 'ex:e102': 'n3', 'ex:e103': 'n3', 'ex:e105': 'n3', 'ex:e107': 'n3', 'ex:e109': 'n3', 'ex:e113': 'n3', 'ex:e116': 'n3', 'ex:e117': 'n3', 'ex:e118': 'n3', 'ex:e120': 'n3', 'ex:e121': 'n3', 'ex:e123': 'n3'
  };

  // 🈁 ひらがな の まま に なりやすい ことば の 漢字（bank.js の 漢字 うめ が つかう。v96）
  const KJ_MORE = { 'あかるい': '{明|あか}るい', 'あたたまろう': '{温|あたた}まろう', 'あたたまりましょう': '{温|あたた}まりましょう', 'あつめよう': '{集|あつ}めよう', 'あつめましょう': '{集|あつ}めましょう', 'あとで': '{後|あと}で', 'あまい': '{甘|あま}い', 'あやまる': '{謝|あやま}る', 'いそがしくても': '{忙|いそが}しくても', 'いそがなくても': '{急|いそ}がなくても', 'いなか': '{田舎|いなか}', 'うたったり': '{歌|うた}ったり', 'おおくり': 'お{送|おく}り', 'おこって': '{怒|おこ}って', 'おこってる': '{怒|おこ}ってる', 'おしらせ': 'お{知|し}らせ', 'おすと': '{押|お}すと', 'おそく': '{遅|おそ}く', 'おちつく': '{落|お}ち{着|つ}く', 'おちつきます': '{落|お}ち{着|つ}きます', 'おどったり': '{踊|おど}ったり', 'おねがいします': 'お{願|ねが}いします', 'おふろ': 'お{風呂|ふろ}', 'おまかせ': 'お{任|まか}せ', 'おもしろい': '{面白|おもしろ}い', 'およぐ': '{泳|およ}ぐ', 'およげる': '{泳|およ}げる', 'かえて': '{変|か}えて', 'かして': '{貸|か}して', 'かぜ': '{風邪|かぜ}', 'かち': '{価値|かち}', 'かんどう': '{感動|かんどう}', 'がんばる': '{頑張|がんば}る', 'がんばります': '{頑張|がんば}ります', 'きかれた': '{聞|き}かれた', 'きかれました': '{聞|き}かれました', 'きめよう': '{決|き}めよう', 'きめましょう': '{決|き}めましょう', 'きんちょう': '{緊張|きんちょう}', 'ぎゅうにゅう': '{牛乳|ぎゅうにゅう}', 'ぎんこう': '{銀行|ぎんこう}', 'くすり': '{薬|くすり}', 'くらく': '{暗|くら}く', 'けしき': '{景色|けしき}', 'こうざ': '{口座|こうざ}', 'こうねつひ': '{光熱費|こうねつひ}', 'こんでる': '{混|こ}んでる', 'ごめいわく': 'ご{迷惑|めいわく}', 'めいわく': '{迷惑|めいわく}', 'ごれんらく': 'ご{連絡|れんらく}', 'さいきん': '{最近|さいきん}', 'さいふ': '{財布|さいふ}', 'さがしてる': '{探|さが}してる', 'さきます': '{咲|さ}きます', 'ささえて': '{支|ささ}えて', 'さしみ': '{刺身|さしみ}', 'さとう': '{砂糖|さとう}', 'さむく': '{寒|さむ}く', 'ざいりゅう': '{在留|ざいりゅう}', 'ざんねん': '{残念|ざんねん}', 'しかたない': '{仕方|しかた}ない', 'しけん': '{試験|しけん}', 'しちじ': '{七時|しちじ}', 'しちゃく': '{試着|しちゃく}', 'しめきり': '{締|し}め{切|き}り', 'しめて': '{閉|し}めて', 'しゅうでん': '{終電|しゅうでん}', 'しょくご': '{食後|しょくご}', 'じこ': '{事故|じこ}', 'じゅぎょう': '{授業|じゅぎょう}', 'じゅんび': '{準備|じゅんび}', 'すわって': '{座|すわ}って', 'すわれる': '{座|すわ}れる', 'すわれます': '{座|すわ}れます', 'せき': '{席|せき}', 'せんたく': '{洗濯|せんたく}', 'そうじ': '{掃除|そうじ}', 'そつぎょう': '{卒業|そつぎょう}', 'たいふう': '{台風|たいふう}', 'たのしく': '{楽|たの}しく', 'たのしみ': '{楽|たの}しみ', 'たのしければ': '{楽|たの}しければ', 'たのし': '{楽|たの}し', 'たてよう': '{立|た}てよう', 'たてましょう': '{立|た}てましょう', 'たてられた': '{建|た}てられた', 'たてられました': '{建|た}てられました', 'たんとう': '{担当|たんとう}', 'ちゅうし': '{中止|ちゅうし}', 'ちょうじょう': '{頂上|ちょうじょう}', 'ちょきん': '{貯金|ちょきん}', 'つかれたら': '{疲|つか}れたら', 'つつんで': '{包|つつ}んで', 'てつだって': '{手伝|てつだ}って', 'てつだおう': '{手伝|てつだ}おう', 'てつだいましょう': '{手伝|てつだ}いましょう', 'てんちょう': '{店長|てんちょう}', 'とおい': '{遠|とお}い', 'とまった': '{止|と}まった', 'とまりました': '{止|と}まりました', 'なっとう': '{納豆|なっとう}', 'なみ': '{波|なみ}', 'ねつ': '{熱|ねつ}', 'ねぼう': '{寝坊|ねぼう}', 'ねむい': '{眠|ねむ}い', 'はいけん': '{拝見|はいけん}', 'はじめた': '{始|はじ}めた', 'はずかしい': '{恥|は}ずかしい', 'はたらき': '{働|はたら}き', 'はたらきます': '{働|はたら}きます', 'はらえる': '{払|はら}える', 'はらえます': '{払|はら}えます', 'はらわせて': '{払|はら}わせて', 'はりましょう': '{張|は}りましょう', 'はろう': '{張|は}ろう', 'ひっこす': '{引|ひ}っ{越|こ}す', 'ひるごはん': '{昼|ひる}ごはん', 'ふくまれて': '{含|ふく}まれて', 'ぶんべつ': '{分別|ぶんべつ}', 'へんこう': '{変更|へんこう}', 'へんじ': '{返事|へんじ}', 'ほこり': '{誇|ほこ}り', 'ほめられた': '{褒|ほ}められた', 'ほめられました': '{褒|ほ}められました', 'まがって': '{曲|ま}がって', 'まかせる': '{任|まか}せる', 'まちがえない': '{間違|まちが}えない', 'まど': '{窓|まど}', 'みごろ': '{見頃|みごろ}', 'むかえ': '{迎|むか}え', 'めしあがって': '{召|め}し{上|あ}がって', 'めんせつ': '{面接|めんせつ}', 'もうしこむ': '{申|もう}し{込|こ}む', 'もうしこみます': '{申|もう}し{込|こ}みます', 'もうします': '{申|もう}します', 'もえる': '{燃|も}える', 'もつ': '{持|も}つ', 'もみじ': '{紅葉|もみじ}', 'やさし': '{優|やさ}し', 'やさしかった': '{優|やさ}しかった', 'やすければ': '{安|やす}ければ', 'やすませて': '{休|やす}ませて', 'やちん': '{家賃|やちん}', 'よるごはん': '{夜|よる}ごはん', 'わすれた': '{忘|わす}れた', 'わすれちゃった': '{忘|わす}れちゃった', 'わすれない': '{忘|わす}れない', 'わりかん': '{割|わ}り{勘|かん}', 'わからなく': '{分|わ}からなく', 'はやく': '{早|はや}く', 'ときどき': '{時々|ときどき}', 'からい': '{辛|から}い', 'わたしたち': '{私|わたし}たち' };

  window.CJ_LV = { romaji, form, reading, hash, WORDS, KANJI, GRAMMAR_LV, PATTERN_LV, FILL, PATTERNS, PT_REG, PT_GROUP, classify, why, LV_FIX, KJ_MORE };
})();

/* マルちゃんのペースでいいよ - 単語（くらしの中でよく見る・使う言葉）
   1行 = [漢字の書き方（{漢字|よみ}）, ローマ字, 英語, ジャンル, 例文さがし用の文字（省略可）]
   例文は「文の倉庫」（カード・文法・よむ・例文）から、この単語をふくむ文を自動で集めて表示する。
   活用する言葉（たのしい → たのしかった）は、5つ目に「楽し」のような さがす文字 を入れる */
(function () {
  "use strict";
  const CATS = [
    { id: 'food', label: '🍽️ Food & drinks', labelJa: '🍽️ たべもの・のみもの' },
    { id: 'town', label: '🚉 Town & station', labelJa: '🚉 まち・えき' },
    { id: 'time', label: '🕒 Time & plans', labelJa: '🕒 じかん・よてい' },
    { id: 'nature', label: '🌿 Nature & seasons', labelJa: '🌿 しぜん・きせつ' },
    { id: 'feel', label: '💕 Feelings & people', labelJa: '💕 きもち・ひと' },
    { id: 'work', label: '🏫 Work & school', labelJa: '🏫 しごと・がっこう' },
    { id: 'hobby', label: '🔮 Hobbies & fun', labelJa: '🔮 しゅみ・あそび' },
    { id: 'yours', label: '💬 Your English words → Japanese', labelJa: '💬 えいご で よく つかう ことば を にほんご で' }
  ];
  const RAW = [
    // たべもの・のみもの
    ['{抹茶|まっちゃ}', 'maccha', 'matcha', 'food'],
    ['{焼肉|やきにく}', 'yakiniku', 'Japanese BBQ', 'food'],
    ['{食|た}べ{物|もの}', 'tabemono', 'food', 'food'],
    ['{飲|の}み{物|もの}', 'nomimono', 'drink', 'food'],
    ['お{水|みず}', 'omizu', 'water', 'food'],
    ['お{茶|ちゃ}', 'ocha', 'tea', 'food'],
    ['{朝|あさ}ごはん', 'asagohan', 'breakfast', 'food'],
    ['{昼|ひる}ごはん', 'hirugohan', 'lunch', 'food'],
    ['{夜|よる}ごはん', 'yorugohan', 'dinner', 'food'],
    ['{肉|にく}', 'niku', 'meat', 'food'],
    ['{魚|さかな}', 'sakana', 'fish', 'food'],
    ['{野菜|やさい}', 'yasai', 'vegetables', 'food'],
    ['お{酒|さけ}', 'osake', 'alcohol / sake', 'food'],
    ['{赤|あか}ワイン', 'aka wain', 'red wine', 'food'],
    ['{生|なま}ビール', 'nama biiru', 'draft beer', 'food'],
    ['お{会計|かいけい}', 'okaikei', 'the bill', 'food'],
    ['{店員|てんいん}', 'ten\'in', 'shop staff', 'food'],
    ['{予約|よやく}', 'yoyaku', 'reservation', 'food'],
    // まち・えき
    ['{駅|えき}', 'eki', 'station', 'town'],
    ['{出口|でぐち}', 'deguchi', 'exit', 'town'],
    ['{入口|いりぐち}', 'iriguchi', 'entrance', 'town'],
    ['{北口|きたぐち}', 'kitaguchi', 'north exit', 'town'],
    ['{改札|かいさつ}', 'kaisatsu', 'ticket gate', 'town'],
    ['{電車|でんしゃ}', 'densha', 'train', 'town'],
    ['{地下鉄|ちかてつ}', 'chikatetsu', 'subway', 'town'],
    ['{切符|きっぷ}', 'kippu', 'ticket', 'town'],
    ['{右|みぎ}', 'migi', 'right', 'town'],
    ['{左|ひだり}', 'hidari', 'left', 'town'],
    ['{道|みち}', 'michi', 'road, way', 'town'],
    ['{営業中|えいぎょうちゅう}', 'eigyouchuu', 'open (shop sign)', 'town'],
    ['{押|お}す', 'osu', 'push (door sign: 押)', 'town', '押'],
    ['{引|ひ}く', 'hiku', 'pull (door sign: 引)', 'town', '引'],
    ['{禁煙|きんえん}', 'kin\'en', 'no smoking', 'town'],
    ['{無料|むりょう}', 'muryou', 'free (no charge)', 'town'],
    ['{現金|げんきん}', 'genkin', 'cash', 'town'],
    ['お{手洗|てあら}い', 'otearai', 'restroom', 'town'],
    ['{近|ちか}く', 'chikaku', 'nearby', 'town'],
    // じかん・よてい
    ['{今日|きょう}', 'kyou', 'today', 'time'],
    ['{明日|あした}', 'ashita', 'tomorrow', 'time'],
    ['{昨日|きのう}', 'kinou', 'yesterday', 'time'],
    ['{今|いま}', 'ima', 'now', 'time'],
    ['{今週|こんしゅう}', 'konshuu', 'this week', 'time'],
    ['{来週|らいしゅう}', 'raishuu', 'next week', 'time'],
    ['{週末|しゅうまつ}', 'shuumatsu', 'weekend', 'time'],
    ['{今夜|こんや}', 'kon\'ya', 'tonight', 'time'],
    ['{予定|よてい}', 'yotei', 'plan, schedule', 'time'],
    ['{時間|じかん}', 'jikan', 'time', 'time'],
    ['{遅刻|ちこく}', 'chikoku', 'being late', 'time'],
    ['{待|ま}ち{合|あ}わせ', 'machiawase', 'meeting up', 'time'],
    ['{約束|やくそく}', 'yakusoku', 'promise / plan', 'time'],
    ['{連絡|れんらく}', 'renraku', 'contact, message', 'time'],
    // しぜん・きせつ
    ['{山|やま}', 'yama', 'mountain', 'nature'],
    ['{川|かわ}', 'kawa', 'river', 'nature'],
    ['{空|そら}', 'sora', 'sky', 'nature'],
    ['{森|もり}', 'mori', 'forest', 'nature'],
    ['{自然|しぜん}', 'shizen', 'nature', 'nature'],
    ['{天気|てんき}', 'tenki', 'weather', 'nature'],
    ['{雨|あめ}', 'ame', 'rain', 'nature'],
    ['{雪|ゆき}', 'yuki', 'snow', 'nature'],
    ['{晴|は}れ', 'hare', 'sunny weather', 'nature'],
    ['{桜|さくら}', 'sakura', 'cherry blossoms', 'nature'],
    ['お{花見|はなみ}', 'ohanami', 'cherry blossom viewing', 'nature', '花見'],
    ['{紅葉|こうよう}', 'kouyou', 'autumn leaves', 'nature'],
    ['{春|はる}', 'haru', 'spring', 'nature'],
    ['{夏|なつ}', 'natsu', 'summer', 'nature'],
    ['{秋|あき}', 'aki', 'autumn', 'nature'],
    ['{冬|ふゆ}', 'fuyu', 'winter', 'nature'],
    ['{緑色|みどりいろ}', 'midoriiro', 'green', 'nature'],
    ['{水色|みずいろ}', 'mizuiro', 'light blue', 'nature'],
    // きもち・ひと
    ['{元気|げんき}', 'genki', 'fine, healthy', 'feel'],
    ['{大丈夫|だいじょうぶ}', 'daijoubu', 'OK, all right', 'feel'],
    ['{好|す}き', 'suki', 'like', 'feel', '好'],
    ['{大好|だいす}き', 'daisuki', 'love, really like', 'feel', '大好'],
    ['{楽|たの}しい', 'tanoshii', 'fun', 'feel', '楽し'],
    ['{怖|こわ}い', 'kowai', 'scary', 'feel', '怖'],
    ['{寒|さむ}い', 'samui', 'cold', 'feel', '寒'],
    ['{疲|つか}れる', 'tsukareru', 'get tired', 'feel', '疲'],
    ['{忙|いそが}しい', 'isogashii', 'busy', 'feel', '忙し'],
    ['{会|あ}いたい', 'aitai', 'I want to see you', 'feel', '会いた'],
    ['{友|とも}だち', 'tomodachi', 'friend', 'feel'],
    ['{家族|かぞく}', 'kazoku', 'family', 'feel'],
    ['{名前|なまえ}', 'namae', 'name', 'feel'],
    // しごと・がっこう
    ['{学校|がっこう}', 'gakkou', 'school', 'work'],
    ['{先生|せんせい}', 'sensei', 'teacher', 'work'],
    ['{英語|えいご}', 'eigo', 'English', 'work'],
    ['{日本語|にほんご}', 'nihongo', 'Japanese', 'work'],
    ['{仕事|しごと}', 'shigoto', 'work, job', 'work'],
    ['{勉強|べんきょう}', 'benkyou', 'study', 'work'],
    ['{学生|がくせい}', 'gakusei', 'student', 'work'],
    ['{教師|きょうし}', 'kyoushi', 'teacher (job title)', 'work'],
    // しゅみ・あそび
    ['{映画|えいが}', 'eiga', 'movie', 'hobby'],
    ['{写真|しゃしん}', 'shashin', 'photo', 'hobby'],
    ['{占|うらな}い', 'uranai', 'fortune-telling', 'hobby', '占'],
    ['{旅行|りょこう}', 'ryokou', 'trip, travel', 'hobby'],
    ['{日帰|ひがえ}り', 'higaeri', 'day trip', 'hobby'],
    ['{散歩|さんぽ}', 'sanpo', 'walk, stroll', 'hobby'],
    ['{音楽|おんがく}', 'ongaku', 'music', 'hobby'],
    // 💬 マルちゃん が 英語 で よく 使う 言葉（形容詞・副詞・熟語）を 日本語 で（v71）
    ["{価値観|かちかん}", "kachikan", "values (what matters to you)", "yours"],
    ["{似|に}ている", "nite iru", "similar", "yours", "似"],
    ["{違|ちが}う", "chigau", "different", "yours", "違"],
    ["{文化|ぶんか}", "bunka", "culture", "yours"],
    ["{考|かんが}え{方|かた}", "kangaekata", "way of thinking, mindset", "yours"],
    ["{丁寧|ていねい}", "teinei", "polite", "yours"],
    ["{気楽|きらく}", "kiraku", "relaxed, comfortable", "yours"],
    ["{正直|しょうじき}", "shoujiki", "honest / to be honest", "yours"],
    ["{率直|そっちょく}", "socchoku", "direct, frank", "yours"],
    ["{意識|いしき}する", "ishiki suru", "be conscious of", "yours", "意識"],
    ["{自由|じゆう}", "jiyuu", "free", "yours"],
    ["{心|こころ}が{狭|せま}い", "kokoro ga semai", "narrow-minded", "yours", "心が狭"],
    ["{不安|ふあん}", "fuan", "uneasy, unsure", "yours"],
    ["{普通|ふつう}", "futsuu", "normal", "yours"],
    ["{大変|たいへん}", "taihen", "hard, challenging", "yours"],
    ["{自信|じしん}がない", "jishin ga nai", "not confident, unsure", "yours", "自信"],
    ["{相性|あいしょう}", "aishou", "compatibility, a good match", "yours"],
    ["ときどき", "tokidoki", "sometimes", "yours"],
    ["{完全|かんぜん}に", "kanzen ni", "completely", "yours", "完全"],
    ["{自然|しぜん}に", "shizen ni", "naturally", "yours", "自然に"],
    ["むしろ", "mushiro", "rather (A rather than B)", "yours"],
    ["ずっと", "zutto", "always, the whole time", "yours"],
    ["だんだん", "dandan", "little by little, increasingly", "yours"],
    ["かなり", "kanari", "quite, considerable", "yours"],
    ["{賛成|さんせい}", "sansei", "agree", "yours"],
    ["{誤解|ごかい}", "gokai", "misunderstanding", "yours"],
    ["{慣|な}れる", "nareru", "get used to", "yours", "慣"],
    ["{当|あ}たり{前|まえ}", "atarimae", "taken for granted, obvious", "yours"],
    ["{共感|きょうかん}", "kyoukan", "relate to, empathy", "yours"],
    ["{大切|たいせつ}にする", "taisetsu ni suru", "take good care of", "yours", "大切"],
    ["{仲良|なかよ}くなる", "nakayoku naru", "get to know, become close", "yours", "仲良"],
    ["わざと", "wazato", "on purpose (わざと じゃ ない = I didn't mean to)", "yours"],
    ["{長|なが}い{目|め}で{見|み}る", "nagai me de miru", "in the long run", "yours", "長い目で見"],
    ["{直接|ちょくせつ}", "chokusetsu", "directly, in person", "yours"]
  ];
  const plain = s => String(s).replace(/\{([^|}]+)\|([^}]+)\}/g, '$1');
  const reading = s => String(s).replace(/\{([^|}]+)\|([^}]+)\}/g, '$2');
  const WORDS = RAW.map(r => ({ id: plain(r[0]), kj: r[0], kana: reading(r[0]), r: r[1], en: r[2], cat: r[3], m: r[4] || plain(r[0]) }));
  // 📚 レベル（v89）：もと から ある 単語 は 漢字 の レベル で（漢字 なし は N5）。level-data.js の 単語 を くわえる（おなじ 単語 は レベル だけ つける）
  const LV = window.CJ_LV;
  if (LV) {
    const kLv = {}; ['n5', 'n4', 'n3'].forEach(lv => Array.from(LV.KANJI[lv]).forEach(ch => { if (!kLv[ch]) kLv[ch] = lv; }));
    const N = { n5: 1, n4: 2, n3: 3 };
    WORDS.forEach(w => { let m = 1; Array.from(w.id).forEach(ch => { if (/[\u4e00-\u9fff]/.test(ch)) m = Math.max(m, N[kLv[ch]] || 3); }); w.lv = ['', 'n5', 'n4', 'n3'][m]; });
    const have = {}; WORDS.forEach(w => { have[w.id] = w; });
    LV.WORDS.forEach(r => { const id = plain(r[0]); if (have[id]) { have[id].lv = r[5]; return; } const w = { id, kj: r[0], kana: reading(r[0]), r: r[1], en: r[2], cat: r[3], m: id, lv: r[5] }; WORDS.push(w); have[id] = w; });
  }
  window.CJ_WORDS = { CATS, WORDS };
})();

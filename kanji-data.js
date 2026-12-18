/* マルちゃんのペースでいいよ - 漢字データ（小学1年の80字 ＋ 2年の字 ＋ アプリの文に出てくる字・くらしの字）
   1行 = [漢字, 学年, 意味(英), 音読み(ひらがな), 訓読み(ひらがな・()は送りがな), イメージ(英), コツ(英), 言葉]
   言葉の書き方：{漢字|よみ} がふりがな付き。例 {学|がっ}{校|こう}、まとめて読む言葉は {今日|きょう}
   言葉 = [ふりがな付きの書き方, ローマ字, 英語] */
(function () {
  "use strict";
  const RAW = [
    // ---- 1年生（80字）: 数 ----
    ['一', 1, 'one', 'いち・いつ', 'ひと(つ)', 'One line = one.', '', [['{一|ひと}つ', 'hitotsu', 'one (thing)'], ['{一人|ひとり}', 'hitori', 'one person / alone']]],
    ['二', 1, 'two', 'に', 'ふた(つ)', 'Two lines = two.', '', [['{二|ふた}つ', 'futatsu', 'two (things)'], ['{二人|ふたり}', 'futari', 'two people / the two of us']]],
    ['三', 1, 'three', 'さん', 'み・みっ(つ)', 'Three lines = three.', '', [['{三|みっ}つ', 'mittsu', 'three (things)'], ['{三|さん}{月|がつ}', 'sangatsu', 'March']]],
    ['四', 1, 'four', 'し', 'よ・よん・よっ(つ)', 'A room with four walls and something inside.', 'し sounds like "death" (死), so people usually say よん.', [['{四|よっ}つ', 'yottsu', 'four (things)'], ['{四|よ}{時|じ}', 'yoji', "four o'clock"]]],
    ['五', 1, 'five', 'ご', 'いつ(つ)', 'Like a 5 standing on a flat base.', '', [['{五|いつ}つ', 'itsutsu', 'five (things)'], ['{五|ご}{分|ふん}', 'gofun', 'five minutes']]],
    ['六', 1, 'six', 'ろく', 'む・むっ(つ)', 'A little house: a roof on top and two legs.', '', [['{六|むっ}つ', 'muttsu', 'six (things)'], ['{六|ろく}{時|じ}', 'rokuji', "six o'clock"]]],
    ['七', 1, 'seven', 'しち', 'なな', 'Looks like an upside-down 7.', 'しち sounds like いち (1), so people often say なな.', [['{七|なな}つ', 'nanatsu', 'seven (things)'], ['{七|しち}{時|じ}', 'shichiji', "seven o'clock"]]],
    ['八', 1, 'eight', 'はち', 'や・やっ(つ)', 'Two lines opening wide, like the bottom of an 8.', 'In Japan, 八 is a lucky number — it gets wider toward the bottom, like a future that opens up.', [['{八|やっ}つ', 'yattsu', 'eight (things)'], ['{八|はち}{月|がつ}', 'hachigatsu', 'August']]],
    ['九', 1, 'nine', 'きゅう・く', 'ここの(つ)', 'A person bending down — almost at ten.', "For the time, say く: 九時 = くじ (9 o'clock).", [['{九|ここの}つ', 'kokonotsu', 'nine (things)'], ['{九|く}{時|じ}', 'kuji', "nine o'clock"]]],
    ['十', 1, 'ten', 'じゅう', 'とお', 'A cross = ten. (A plus sign: 5 + 5!)', '', [['{十|とお}', 'too', 'ten (things)'], ['{十日|とおか}', 'tooka', 'the 10th day of the month']]],
    ['百', 1, 'hundred', 'ひゃく', '', 'One (一) on top of white (白) = one hundred.', 'The sound changes: 三百 さんびゃく, 六百 ろっぴゃく, 八百 はっぴゃく.', [['{百|ひゃく}{円|えん}', 'hyaku en', '100 yen'], ['{三|さん}{百|びゃく}', 'sanbyaku', 'three hundred']]],
    ['千', 1, 'thousand', 'せん', 'ち', 'Ten (十) with a small line on top — a much bigger number.', '三千 = さんぜん (not さんせん).', [['{千|せん}{円|えん}', 'sen en', '1,000 yen'], ['{三|さん}{千|ぜん}', 'sanzen', 'three thousand']]],
    ['円', 1, 'yen, circle', 'えん', 'まる(い)', 'A window or a wallet — think of a round yen coin.', 'You see 円 on every price tag: 500円.', [['{百|ひゃく}{円|えん}', 'hyaku en', '100 yen'], ['{千|せん}{円|えん}', 'sen en', '1,000 yen']]],
    // ---- 1年生: 時・自然 ----
    ['日', 1, 'sun, day', 'にち・じつ', 'ひ・か', 'The sun: a box with a line in the middle.', '日 has many readings. Learn it in words: 毎日 まいにち, 日本 にほん, 今日 きょう (special).', [['{毎|まい}{日|にち}', 'mainichi', 'every day'], ['{日|に}{本|ほん}', 'nihon', 'Japan']]],
    ['月', 1, 'moon, month', 'げつ・がつ', 'つき', 'A crescent moon with two little clouds.', 'Months: 一月 いちがつ… Monday is 月曜日 げつようび (moon day).', [['{月|つき}', 'tsuki', 'the moon'], ['{一|いち}{月|がつ}', 'ichigatsu', 'January']]],
    ['火', 1, 'fire', 'か', 'ひ', 'A fire with sparks flying out on both sides.', 'Tuesday = 火曜日 かようび (fire day).', [['{火|ひ}', 'hi', 'fire'], ['{花|はな}{火|び}', 'hanabi', 'fireworks']]],
    ['水', 1, 'water', 'すい', 'みず', 'A river in the middle with water splashing out.', 'Wednesday = 水曜日 すいようび. 氵 on the left of a kanji also means water.', [['{水|みず}', 'mizu', 'water'], ['お{水|みず}', 'omizu', 'water (polite, in restaurants)']]],
    ['木', 1, 'tree, wood', 'もく・ぼく', 'き', 'A tree: branches up, roots down.', 'Thursday = 木曜日 もくようび. Two trees = 林 (woods), three = 森 (forest)!', [['{木|き}', 'ki', 'tree'], ['{木|もく}{曜|よう}{日|び}', 'mokuyoubi', 'Thursday']]],
    ['金', 1, 'gold, money', 'きん', 'かね', 'Shiny gold nuggets under a roof.', 'Friday = 金曜日 きんようび. おかね = money.', [['お{金|かね}', 'okane', 'money'], ['{金|きん}{曜|よう}{日|び}', 'kin\'youbi', 'Friday']]],
    ['土', 1, 'soil, earth', 'ど・と', 'つち', 'A plant coming up out of the ground.', 'Saturday = 土曜日 どようび. Careful: 士 has a longer top line.', [['{土|つち}', 'tsuchi', 'soil'], ['{土|ど}{曜|よう}{日|び}', 'doyoubi', 'Saturday']]],
    ['年', 1, 'year', 'ねん', 'とし', 'A farmer carrying the rice harvest — once a year.', '', [['{今年|ことし}', 'kotoshi', 'this year'], ['{一|いち}{年|ねん}', 'ichinen', 'one year']]],
    ['夕', 1, 'evening', 'せき', 'ゆう', 'A half moon coming out at dusk.', '', [['{夕|ゆう}{方|がた}', 'yuugata', 'early evening'], ['{夕|ゆう}ごはん', 'yuugohan', 'dinner']]],
    ['早', 1, 'early, fast', 'そう', 'はや(い)', 'The sun (日) rising over a little sprout (十) — early morning.', 'おはよう comes from はやい — "it\'s early!"', [['{早|はや}い', 'hayai', 'early / fast'], ['{早|はや}く', 'hayaku', 'quickly / soon']]],
    ['天', 1, 'sky, heaven', 'てん', 'あま', 'A big person (大) with the sky (一) above their head.', '', [['{天|てん}{気|き}', 'tenki', 'weather'], ['{天|てん}ぷら', 'tenpura', 'tempura']]],
    ['空', 1, 'sky, empty', 'くう', 'そら・あ(く)', 'A hole in the roof — you can see the empty sky.', '', [['{空|そら}', 'sora', 'sky'], ['{空|くう}{港|こう}', 'kuukou', 'airport']]],
    ['雨', 1, 'rain', 'う', 'あめ', 'A window with raindrops (the four dots) falling.', '雨 on top of other kanji is about weather: 雪 snow, 電 electricity (lightning).', [['{雨|あめ}', 'ame', 'rain'], ['{大|おお}{雨|あめ}', 'ooame', 'heavy rain']]],
    ['気', 1, 'spirit, air, feeling', 'き・け', '', 'Steam rising — energy you can\'t see but can feel.', 'You already know it! げんき = 元気, てんき = 天気, きを つけて = 気をつけて.', [['{元|げん}{気|き}', 'genki', 'healthy / fine'], ['{天|てん}{気|き}', 'tenki', 'weather']]],
    ['山', 1, 'mountain', 'さん', 'やま', 'Three mountain peaks — the middle one is the tallest.', 'さん after a mountain name: 富士山 ふじさん.', [['{山|やま}', 'yama', 'mountain'], ['{富|ふ}{士|じ}{山|さん}', 'fujisan', 'Mt. Fuji']]],
    ['川', 1, 'river', 'せん', 'かわ', 'Three lines of water flowing down.', '', [['{川|かわ}', 'kawa', 'river'], ['{小|お}{川|がわ}', 'ogawa', 'stream']]],
    ['田', 1, 'rice field', 'でん', 'た', 'A rice field seen from above, cut into four parts.', 'Very common in family names: 田中 たなか, 山田 やまだ.', [['{田|た}んぼ', 'tanbo', 'rice field'], ['{田|た}{中|なか}', 'Tanaka', 'Tanaka (family name)']]],
    ['石', 1, 'stone', 'せき', 'いし', 'A rock (口) at the foot of a cliff.', '', [['{石|いし}', 'ishi', 'stone']]],
    ['花', 1, 'flower', 'か', 'はな', 'Grass (艹 on top) that changes into a flower.', '艹 on top = plants: 花, 草.', [['{花|はな}', 'hana', 'flower'], ['{花|はな}{火|び}', 'hanabi', 'fireworks ("fire flowers")']]],
    ['草', 1, 'grass', 'そう', 'くさ', 'Grass (艹) growing in the early (早) morning.', '', [['{草|くさ}', 'kusa', 'grass'], ['{草|くさ}{花|ばな}', 'kusabana', 'wild flowers']]],
    ['竹', 1, 'bamboo', 'ちく', 'たけ', 'Two bamboo stalks with leaves at the top.', '', [['{竹|たけ}', 'take', 'bamboo']]],
    ['林', 1, 'woods', 'りん', 'はやし', 'Two trees = a small woods.', '', [['{林|はやし}', 'hayashi', 'woods']]],
    ['森', 1, 'forest', 'しん', 'もり', 'Three trees = a big, deep forest.', '', [['{森|もり}', 'mori', 'forest'], ['{森|しん}{林|りん}', 'shinrin', 'forests']]],
    // ---- 1年生: 生き物・もの ----
    ['犬', 1, 'dog', 'けん', 'いぬ', 'Big (大) + a dot — the dog\'s ear!', 'Watch the dot: 大 big, 太 fat, 犬 dog.', [['{犬|いぬ}', 'inu', 'dog'], ['{子|こ}{犬|いぬ}', 'koinu', 'puppy']]],
    ['虫', 1, 'bug, insect', 'ちゅう', 'むし', 'A bug with a big head, a body and a little tail.', '', [['{虫|むし}', 'mushi', 'bug']]],
    ['貝', 1, 'shellfish', '', 'かい', 'An open shell with two little feet.', 'Long ago shells were money, so 貝 inside a kanji is often about money.', [['{貝|かい}', 'kai', 'shellfish / seashell']]],
    ['玉', 1, 'ball, jewel', 'ぎょく', 'たま', 'A king (王) with a jewel (the dot).', '', [['{玉|たま}ねぎ', 'tamanegi', 'onion'], ['お{年|とし}{玉|だま}', 'otoshidama', 'New Year money for kids']]],
    ['王', 1, 'king', 'おう', '', 'Three lines (sky, people, earth) joined by one line — the king connects them.', '', [['{王|おう}{様|さま}', 'ousama', 'king']]],
    ['糸', 1, 'thread', 'し', 'いと', 'A twisted thread hanging down.', '', [['{糸|いと}', 'ito', 'thread']]],
    ['車', 1, 'car, vehicle', 'しゃ', 'くるま', 'An old cart seen from above: the box and the wheel axle.', '', [['{車|くるま}', 'kuruma', 'car'], ['{電|でん}{車|しゃ}', 'densha', 'train']]],
    ['本', 1, 'book, origin', 'ほん', 'もと', 'A tree (木) with a mark at the root — the origin.', '日本 = "origin of the sun" = Japan!', [['{本|ほん}', 'hon', 'book'], ['{日|に}{本|ほん}', 'nihon', 'Japan']]],
    ['音', 1, 'sound', 'おん', 'おと・ね', 'Someone standing (立) and saying something (日).', '', [['{音|おと}', 'oto', 'sound'], ['{音|おん}{楽|がく}', 'ongaku', 'music']]],
    ['文', 1, 'writing, sentence', 'ぶん・もん', 'ふみ', 'A person with a pattern drawn on their chest.', '', [['{文|ぶん}', 'bun', 'sentence'], ['{文|も}{字|じ}', 'moji', 'letters, characters']]],
    ['字', 1, 'character, letter', 'じ', 'あざ', 'A child (子) under a roof, learning letters.', '', [['{漢|かん}{字|じ}', 'kanji', 'kanji'], ['{文|も}{字|じ}', 'moji', 'letters']]],
    ['学', 1, 'study, learning', 'がく', 'まな(ぶ)', 'A child (子) under a roof, with knowledge shining on top.', 'がく + こう = がっこう (the sound gets small っ).', [['{学|がっ}{校|こう}', 'gakkou', 'school'], ['{大|だい}{学|がく}', 'daigaku', 'university']]],
    ['校', 1, 'school', 'こう', '', 'A tree (木) next to people meeting (交) — a wooden school.', '', [['{学|がっ}{校|こう}', 'gakkou', 'school'], ['{高|こう}{校|こう}', 'koukou', 'high school']]],
    ['先', 1, 'ahead, before', 'せん', 'さき', 'Feet walking ahead of everyone.', '先生 = "born before" = teacher.', [['{先|せん}{生|せい}', 'sensei', 'teacher'], ['{先|せん}{週|しゅう}', 'senshuu', 'last week']]],
    ['生', 1, 'life, be born, raw', 'せい・しょう', 'い(きる)・う(まれる)・なま', 'A plant growing out of the ground — life!', '生 has MANY readings. Learn it in words.', [['{学|がく}{生|せい}', 'gakusei', 'student'], ['{誕|たん}{生|じょう}{日|び}', 'tanjoubi', 'birthday']]],
    ['正', 1, 'correct', 'せい・しょう', 'ただ(しい)', 'Stop (止) at the line — exactly the right place.', '', [['{正|ただ}しい', 'tadashii', 'correct'], ['お{正|しょう}{月|がつ}', 'oshougatsu', 'New Year']]],
    // ---- 1年生: 人・体 ----
    ['人', 1, 'person', 'じん・にん', 'ひと', 'A person walking — two legs.', 'Nationality = じん: ドイツ人. Counting people = にん: 三人 さんにん (but 一人 ひとり, 二人 ふたり).', [['ドイツ{人|じん}', 'doitsujin', 'German (person)'], ['{三|さん}{人|にん}', 'sannin', 'three people']]],
    ['女', 1, 'woman', 'じょ', 'おんな', 'A woman sitting gracefully with crossed legs.', 'On toilet doors: 女 = women, 男 = men. Very useful!', [['{女|おんな}の{人|ひと}', 'onna no hito', 'woman'], ['{女|おんな}の{子|こ}', 'onna no ko', 'girl']]],
    ['男', 1, 'man', 'だん', 'おとこ', 'Rice field (田) + power (力) — working hard in the field.', '', [['{男|おとこ}の{人|ひと}', 'otoko no hito', 'man'], ['{男|だん}{子|し}', 'danshi', 'boys, men']]],
    ['子', 1, 'child', 'し', 'こ', 'A baby wrapped up, with its arms open.', '', [['{子|こ}ども', 'kodomo', 'child'], ['{女|おんな}の{子|こ}', 'onna no ko', 'girl']]],
    ['目', 1, 'eye', 'もく', 'め', 'An eye turned on its side.', '', [['{目|め}', 'me', 'eye'], ['{一|ひと}つ{目|め}', 'hitotsume', 'the first one']]],
    ['耳', 1, 'ear', 'じ', 'みみ', 'Looks like an ear.', '', [['{耳|みみ}', 'mimi', 'ear']]],
    ['口', 1, 'mouth, opening', 'こう', 'くち', 'An open mouth.', 'At every station: 出口 でぐち = exit, 入口 いりぐち = entrance.', [['{出|で}{口|ぐち}', 'deguchi', 'exit'], ['{入|いり}{口|ぐち}', 'iriguchi', 'entrance']]],
    ['手', 1, 'hand', 'しゅ', 'て', 'A hand with fingers spread out.', 'て つなご？ = 手つなご？', [['{手|て}', 'te', 'hand'], ['{上手|じょうず}', 'jouzu', 'good at (something)']]],
    ['足', 1, 'foot, leg; enough', 'そく', 'あし・た(りる)', 'A knee (口) on top of a foot.', '', [['{足|あし}', 'ashi', 'foot / leg'], ['{一|いっ}{足|そく}', 'issoku', 'one pair (of shoes)']]],
    ['力', 1, 'power', 'りょく・りき', 'ちから', 'A strong arm flexing.', 'Looks just like katakana カ!', [['{力|ちから}', 'chikara', 'power, strength']]],
    ['見', 1, 'see, look', 'けん', 'み(る)', 'An eye (目) on legs — walking around looking.', '', [['{見|み}る', 'miru', 'to see'], ['{見|み}て！', 'mite!', 'Look!']]],
    ['休', 1, 'rest', 'きゅう', 'やす(む)', 'A person (亻) resting against a tree (木).', '亻 on the left = person.', [['{休|やす}み', 'yasumi', 'day off, break'], ['{休|やす}む', 'yasumu', 'to rest']]],
    ['立', 1, 'stand', 'りつ', 'た(つ)', 'A person standing on the ground.', '', [['{立|た}つ', 'tatsu', 'to stand']]],
    ['名', 1, 'name', 'めい・みょう', 'な', 'Evening (夕) + mouth (口): in the dark you must say your name.', '', [['{名|な}{前|まえ}', 'namae', 'name'], ['{有|ゆう}{名|めい}', 'yuumei', 'famous']]],
    // ---- 1年生: 位置・大きさ・色 ----
    ['大', 1, 'big', 'だい・たい', 'おお(きい)', 'A person stretching their arms out wide.', '', [['{大|おお}きい', 'ookii', 'big'], ['{大|だい}{丈|じょう}{夫|ぶ}', 'daijoubu', 'OK, all right']]],
    ['小', 1, 'small', 'しょう', 'ちい(さい)・こ・お', 'Something small broken into little pieces.', '', [['{小|ちい}さい', 'chiisai', 'small'], ['{小|しょう}{学|がっ}{校|こう}', 'shougakkou', 'elementary school']]],
    ['中', 1, 'middle, inside', 'ちゅう', 'なか', 'A line going through the middle of a box.', '', [['{中|なか}', 'naka', 'inside'], ['{中|ちゅう}{国|ごく}', 'chuugoku', 'China']]],
    ['上', 1, 'up, above', 'じょう', 'うえ・あ(がる)', 'A line pointing up from the ground.', '', [['{上|うえ}', 'ue', 'up, above'], ['{上手|じょうず}', 'jouzu', 'good at']]],
    ['下', 1, 'down, below', 'か・げ', 'した・さ(がる)・くだ(さい)', 'A line pointing down from the ceiling.', 'ください is sometimes written 下さい.', [['{下|した}', 'shita', 'down, below'], ['{地|ち}{下|か}{鉄|てつ}', 'chikatetsu', 'subway']]],
    ['右', 1, 'right', 'う・ゆう', 'みぎ', 'A hand + a mouth (口): the hand you eat with.', '右 and 左 look alike! 右 has 口 (mouth – eat), 左 has 工 (work).', [['{右|みぎ}', 'migi', 'right']]],
    ['左', 1, 'left', 'さ', 'ひだり', 'A hand + a tool (工): the hand that helps with work.', '', [['{左|ひだり}', 'hidari', 'left']]],
    ['入', 1, 'enter', 'にゅう', 'はい(る)・い(る)', 'A person stepping into a door.', 'Don\'t mix it up with 人 (person)! In 入, the left line is on top.', [['{入|はい}る', 'hairu', 'to enter'], ['{入|いり}{口|ぐち}', 'iriguchi', 'entrance']]],
    ['出', 1, 'go out, exit', 'しゅつ', 'で(る)・だ(す)', 'Two mountains stacked — going out over the hills.', '', [['{出|で}る', 'deru', 'to go out'], ['{出|で}{口|ぐち}', 'deguchi', 'exit']]],
    ['村', 1, 'village', 'そん', 'むら', 'Trees (木) and a hand (寸) — a small village in the woods.', '', [['{村|むら}', 'mura', 'village']]],
    ['町', 1, 'town', 'ちょう', 'まち', 'Rice fields (田) next to a road (丁) — a town.', '', [['{町|まち}', 'machi', 'town']]],
    ['青', 1, 'blue (green)', 'せい', 'あお(い)', 'A young plant over the moon — a fresh blue-green color.', 'In Japan, the green traffic light is called あお (blue)!', [['{青|あお}い', 'aoi', 'blue'], ['{青|あお}{信|しん}{号|ごう}', 'aoshingou', 'green traffic light']]],
    ['赤', 1, 'red', 'せき', 'あか(い)', 'Earth (土) with fire under it — glowing red.', '', [['{赤|あか}い', 'akai', 'red'], ['{赤|あか}ちゃん', 'akachan', 'baby']]],
    ['白', 1, 'white', 'はく', 'しろ(い)', 'The sun (日) with one ray of light — bright white.', '', [['{白|しろ}い', 'shiroi', 'white']]],

    // ---- 2年生（日常でよく見る字）: 時間 ----
    ['今', 2, 'now', 'こん', 'いま', 'A roof over one single moment — right now.', 'Special words: 今日 きょう (today), 今年 ことし (this year).', [['{今|いま}', 'ima', 'now'], ['{今日|きょう}', 'kyou', 'today']]],
    ['何', 2, 'what', 'か', 'なに・なん', 'A person (亻) holding a box: "What is this?"', 'なに or なん? Before t, d, n sounds and counters → なん: 何時 なんじ.', [['{何|なに}', 'nani', 'what'], ['{何|なん}{時|じ}', 'nanji', 'what time']]],
    ['時', 2, 'time, hour', 'じ', 'とき', 'Sun (日) + temple (寺): the temple bell tells the time.', '', [['{時|じ}{間|かん}', 'jikan', 'time'], ['{三|さん}{時|じ}', 'sanji', "three o'clock"]]],
    ['分', 2, 'minute; divide; understand', 'ぶん・ふん・ぷん', 'わ(かる)', 'A knife (刀) cutting something in two.', 'わかる is 分かる! Minutes change sound: 一分 いっぷん, 三分 さんぷん, 五分 ごふん.', [['{分|わ}かる', 'wakaru', 'to understand'], ['{五|ご}{分|ふん}', 'gofun', 'five minutes']]],
    ['半', 2, 'half', 'はん', 'なか(ば)', 'A line cutting something exactly in half.', '', [['{三|さん}{時|じ}{半|はん}', 'sanji han', 'three thirty'], ['{半|はん}{分|ぶん}', 'hanbun', 'half']]],
    ['週', 2, 'week', 'しゅう', '', 'A road (⻌) going around — the week goes round and round.', '⻌ at the bottom-left = moving, roads.', [['{今|こん}{週|しゅう}', 'konshuu', 'this week'], ['{来|らい}{週|しゅう}', 'raishuu', 'next week']]],
    ['毎', 2, 'every', 'まい', '', 'A mother doing the same thing every single day.', '', [['{毎|まい}{日|にち}', 'mainichi', 'every day'], ['{毎|まい}{週|しゅう}', 'maishuu', 'every week']]],
    ['朝', 2, 'morning', 'ちょう', 'あさ', 'The sun rising between grass, while the moon (月) is still in the sky.', '', [['{朝|あさ}', 'asa', 'morning'], ['{朝|あさ}ごはん', 'asagohan', 'breakfast']]],
    ['昼', 2, 'noon, daytime', 'ちゅう', 'ひる', 'The sun (日) high above the ground.', '', [['{昼|ひる}', 'hiru', 'noon'], ['{昼|ひる}ごはん', 'hirugohan', 'lunch']]],
    ['夜', 2, 'night', 'や', 'よる・よ', 'A person under a roof, with the moon outside.', '', [['{夜|よる}', 'yoru', 'night'], ['{今|こん}{夜|や}', 'kon\'ya', 'tonight']]],
    ['午', 2, 'noon', 'ご', '', 'Like a clock hand pointing straight up at 12.', '午前 ごぜん = a.m. (before noon), 午後 ごご = p.m. (after noon).', [['{午|ご}{前|ぜん}', 'gozen', 'a.m.'], ['{午|ご}{後|ご}', 'gogo', 'p.m.']]],
    ['前', 2, 'before, front', 'ぜん', 'まえ', 'A boat with its nose pointing forward.', '', [['{前|まえ}', 'mae', 'front, before'], ['{名|な}{前|まえ}', 'namae', 'name']]],
    ['後', 2, 'after, behind', 'ご・こう', 'あと・うし(ろ)', 'A person walking slowly at the back.', '', [['{後|あと}で', 'ato de', 'later'], ['{午|ご}{後|ご}', 'gogo', 'p.m.']]],
    // ---- 2年生: 方角・場所 ----
    ['東', 2, 'east', 'とう', 'ひがし', 'The sun (日) rising behind a tree (木) — in the east.', '', [['{東|とう}{京|きょう}', 'toukyou', 'Tokyo ("east capital")'], ['{東|ひがし}{口|ぐち}', 'higashiguchi', 'east exit']]],
    ['西', 2, 'west', 'せい・さい', 'にし', 'A bird going back to its nest at sunset (in the west).', '', [['{西|にし}', 'nishi', 'west'], ['{関|かん}{西|さい}', 'kansai', 'Kansai (Osaka, Kyoto area)']]],
    ['南', 2, 'south', 'なん', 'みなみ', 'A warm tent in the sunny south.', '', [['{南|みなみ}', 'minami', 'south'], ['{南|みなみ}{口|ぐち}', 'minamiguchi', 'south exit']]],
    ['北', 2, 'north', 'ほく', 'きた', 'Two people sitting back to back, hiding from the cold north wind.', 'At big stations, look for 北口 (north exit), 南口, 東口, 西口.', [['{北|きた}', 'kita', 'north'], ['{北|きた}{口|ぐち}', 'kitaguchi', 'north exit']]],
    ['京', 2, 'capital', 'きょう・けい', '', 'A tall building on a hill — the capital city.', '', [['{東|とう}{京|きょう}', 'toukyou', 'Tokyo'], ['{京|きょう}{都|と}', 'kyouto', 'Kyoto']]],
    ['店', 2, 'shop', 'てん', 'みせ', 'A roof (广) over a little stand — a shop.', '', [['お{店|みせ}', 'omise', 'shop, restaurant'], ['{店|てん}{員|いん}', 'ten\'in', 'shop staff']]],
    ['家', 2, 'house, family', 'か・け', 'いえ・うち', 'A roof (宀) over a pig — a farmhouse long ago.', '宀 on top = roof, house.', [['{家|いえ}', 'ie', 'house, home'], ['{家|か}{族|ぞく}', 'kazoku', 'family']]],
    ['道', 2, 'road, way', 'どう', 'みち', 'A head (首) walking along a road (⻌).', '', [['{道|みち}', 'michi', 'road, way'], ['{北|ほっ}{海|かい}{道|どう}', 'hokkaidou', 'Hokkaido']]],
    ['外', 2, 'outside', 'がい・げ', 'そと', 'Evening (夕) + a fortune-teller outside.', '', [['{外|そと}', 'soto', 'outside'], ['{外|がい}{国|こく}', 'gaikoku', 'foreign country']]],
    ['近', 2, 'near', 'きん', 'ちか(い)', 'A short road (⻌) — it\'s close!', '', [['{近|ちか}い', 'chikai', 'near'], ['{近|ちか}く', 'chikaku', 'nearby']]],
    // ---- 2年生: 動き ----
    ['行', 2, 'go', 'こう・ぎょう', 'い(く)・おこな(う)', 'A crossroads seen from above.', 'いく = 行く! You saw いく？ in the cards.', [['{行|い}く', 'iku', 'to go'], ['{銀|ぎん}{行|こう}', 'ginkou', 'bank']]],
    ['来', 2, 'come', 'らい', 'く(る)・き(ます)', 'Wheat coming toward you in the wind.', '来週 らいしゅう = next week, 来年 らいねん = next year.', [['{来|く}る', 'kuru', 'to come'], ['{来|らい}{週|しゅう}', 'raishuu', 'next week']]],
    ['帰', 2, 'return home', 'き', 'かえ(る)', 'Coming back home and picking up a broom.', 'かえった よ = 帰ったよ!', [['{帰|かえ}る', 'kaeru', 'to go home'], ['{帰|かえ}った', 'kaetta', 'went home']]],
    ['食', 2, 'eat, food', 'しょく', 'た(べる)', 'A roof over a good bowl of food.', '', [['{食|た}べる', 'taberu', 'to eat'], ['{食|た}べ{物|もの}', 'tabemono', 'food']]],
    ['会', 2, 'meet', 'かい・え', 'あ(う)', 'People gathering under one roof.', 'あいたい = 会いたい!', [['{会|あ}う', 'au', 'to meet'], ['{会|あ}いたい', 'aitai', 'I want to see you']]],
    ['言', 2, 'say, word', 'げん・ごん', 'い(う)・こと', 'Words coming out of a mouth (口).', '言 on the left of a kanji = about words: 話, 読, 語.', [['{言|い}う', 'iu', 'to say']]],
    ['話', 2, 'talk, story', 'わ', 'はな(す)・はなし', 'Words (言) + tongue (舌).', '', [['{話|はな}す', 'hanasu', 'to talk'], ['{電|でん}{話|わ}', 'denwa', 'phone call']]],
    ['読', 2, 'read', 'どく', 'よ(む)', 'Words (言) + selling (売): reading out loud like a market seller.', '', [['{読|よ}む', 'yomu', 'to read']]],
    ['書', 2, 'write', 'しょ', 'か(く)', 'A hand holding a brush over paper.', '', [['{書|か}く', 'kaku', 'to write']]],
    ['聞', 2, 'hear, ask', 'ぶん', 'き(く)', 'An ear (耳) at the gate (門) — listening.', '', [['{聞|き}く', 'kiku', 'to listen, to ask']]],
    // ---- 2年生: その他 ----
    ['電', 2, 'electricity', 'でん', '', 'Rain (雨) + lightning coming down.', '', [['{電|でん}{車|しゃ}', 'densha', 'train'], ['{電|でん}{話|わ}', 'denwa', 'phone']]],
    ['新', 2, 'new', 'しん', 'あたら(しい)', 'Cutting fresh, new wood with an axe (斤).', '', [['{新|あたら}しい', 'atarashii', 'new'], ['{新|しん}{宿|じゅく}', 'shinjuku', 'Shinjuku']]],
    ['楽', 2, 'fun, music, easy', 'がく・らく', 'たの(しい)', 'A tree with drums on it — music is fun!', 'たのしかった = 楽しかった!', [['{楽|たの}しい', 'tanoshii', 'fun'], ['{音|おん}{楽|がく}', 'ongaku', 'music']]],
    ['友', 2, 'friend', 'ゆう', 'とも', 'Two hands helping each other.', '', [['{友|とも}だち', 'tomodachi', 'friend']]],
    ['明', 2, 'bright', 'めい・みょう', 'あか(るい)・あ(した)', 'Sun (日) + moon (月) = super bright.', 'Special word: 明日 = あした (tomorrow).', [['{明|あか}るい', 'akarui', 'bright'], ['{明日|あした}', 'ashita', 'tomorrow']]],
    ['晴', 2, 'clear weather', 'せい', 'は(れる)', 'Sun (日) + blue (青) sky = sunny.', 'あした はれる かな？ = 明日晴れるかな？', [['{晴|は}れ', 'hare', 'sunny'], ['{晴|は}れる', 'hareru', 'to clear up']]],
    ['雪', 2, 'snow', 'せつ', 'ゆき', 'Rain (雨) that you can sweep up with a broom.', '', [['{雪|ゆき}', 'yuki', 'snow']]],
    // ---- アプリの文に出てくる漢字・くらしの漢字（学年 0 = 1・2年以外。2年の字は 2 にしている） ----
    ['元', 2, 'origin, source', 'げん・がん', 'もと', 'Two lines on top of legs — a person at the very beginning.', 'You know it from 元気 (genki)!', [['{元気|げんき}', 'genki', 'fine, healthy']]],
    ['疲', 0, 'tired', 'ひ', 'つか(れる)', 'The "sick" roof (疒) over skin (皮) — your body feels worn out.', '疒 on the outside = sickness or pain: 痛, 病.', [['{疲|つか}れた', 'tsukareta', 'I\'m tired'], ['お{疲|つか}れさま', 'otsukaresama', 'good job / you must be tired']]],
    ['忙', 0, 'busy', 'ぼう', 'いそが(しい)', 'Heart (忄) + lost (亡): so busy you lose your heart.', '', [['{忙|いそが}しい', 'isogashii', 'busy']]],
    ['普', 0, 'general, usual', 'ふ', '', 'Two people standing side by side over the sun — the usual scene.', '', [['{普通|ふつう}', 'futsuu', 'normal, usual']]],
    ['通', 2, 'pass through, commute', 'つう', 'とお(る)・かよ(う)', 'A road (⻌) you pass through every day.', '', [['{普通|ふつう}', 'futsuu', 'normal'], ['{通|かよ}う', 'kayou', 'to commute']]],
    ['着', 0, 'arrive; wear', 'ちゃく', 'つ(く)・き(る)', 'A sheep (⺶) over an eye — finally you see it: arrived!', 'つく = arrive (着いた). きる = wear clothes.', [['{着|つ}く', 'tsuku', 'to arrive'], ['{着|き}る', 'kiru', 'to wear']]],
    ['待', 0, 'wait', 'たい', 'ま(つ)', 'A person walking (彳) to the temple (寺) and waiting there.', '', [['{待|ま}つ', 'matsu', 'to wait'], ['{待|ま}ち{合|あ}わせ', 'machiawase', 'meeting up']]],
    ['遅', 0, 'late, slow', 'ち', 'おく(れる)・おそ(い)', 'Moving (⻌) slowly, like a sheep under a roof.', '遅れる = be late, 遅い = slow / late, 遅刻 = being late.', [['{遅|おく}れる', 'okureru', 'to be late'], ['{遅刻|ちこく}', 'chikoku', 'being late']]],
    ['腹', 0, 'stomach', 'ふく', 'はら', 'Body (月 = flesh) on the left — your belly.', 'お腹 is read おなか (special).', [['お{腹|なか}', 'onaka', 'stomach, tummy']]],
    ['寒', 0, 'cold', 'かん', 'さむ(い)', 'A house (宀) with ice (⺀) at the bottom — so cold!', '', [['{寒|さむ}い', 'samui', 'cold']]],
    ['勉', 0, 'effort', 'べん', '', 'Making an effort with power (力).', '', [['{勉強|べんきょう}', 'benkyou', 'study']]],
    ['強', 2, 'strong', 'きょう', 'つよ(い)', 'A bow (弓) + a bug (虫) — small but strong!', '', [['{強|つよ}い', 'tsuyoi', 'strong'], ['{勉強|べんきょう}', 'benkyou', 'study']]],
    ['丈', 0, 'length; sturdy', 'じょう', 'たけ', 'A hand holding a measuring stick.', 'You mostly see it in 大丈夫 (daijoubu).', [['{大丈夫|だいじょうぶ}', 'daijoubu', 'OK']]],
    ['夫', 0, 'husband, man', 'ふ・ぶ', 'おっと', 'A big person (大) with a hairpin — a grown man.', '', [['{大丈夫|だいじょうぶ}', 'daijoubu', 'OK'], ['{夫|おっと}', 'otto', 'husband']]],
    ['平', 0, 'flat, calm', 'へい・びょう', 'たい(ら)・ひら', 'A flat scale, perfectly balanced.', '', [['{平気|へいき}', 'heiki', 'fine, no problem']]],
    ['無', 0, 'nothing, without', 'む・ぶ', 'な(い)', 'Fire (灬) burned everything — nothing left.', 'On signs: 無料 = free of charge.', [['{無理|むり}', 'muri', 'impossible / too much'], ['{無料|むりょう}', 'muryou', 'free']]],
    ['理', 2, 'reason, logic', 'り', '', 'King (王) + village (里): the rules that keep things in order.', '', [['{無理|むり}', 'muri', 'impossible / too much'], ['{料理|りょうり}', 'ryouri', 'cooking']]],
    ['頑', 0, 'stubborn', 'がん', '', 'A head (頁) that won\'t move.', 'With 張: 頑張る = do your best.', [['{頑張|がんば}る', 'ganbaru', 'to do one\'s best']]],
    ['張', 0, 'stretch', 'ちょう', 'は(る)', 'A bow (弓) stretched long.', '', [['{頑張|がんば}って', 'ganbatte', 'good luck / do your best']]],
    ['当', 2, 'hit; right', 'とう', 'あ(たる)', 'Something small hitting the target.', '', [['{本当|ほんとう}', 'hontou', 'really, true'], ['{当|あ}たる', 'ataru', 'to come true / to hit']]],
    ['駅', 0, 'station', 'えき', '', 'A horse (馬) on the left — long ago, stations were where travelers changed horses.', 'One of the most useful kanji in Japan!', [['{駅|えき}', 'eki', 'station'], ['{駅員|えきいん}', 'ekiin', 'station staff']]],
    ['間', 2, 'between, space, time', 'かん・けん', 'あいだ・ま', 'The sun (日) seen through a gate (門) — the space between.', '', [['{時間|じかん}', 'jikan', 'time'], ['{間|ま}に{合|あ}う', 'ma ni au', 'to be on time']]],
    ['合', 2, 'fit, match', 'ごう・がっ', 'あ(う)', 'A lid that fits on a box (口).', '', [['{待|ま}ち{合|あ}わせ', 'machiawase', 'meeting up'], ['{間|ま}に{合|あ}う', 'ma ni au', 'to make it in time']]],
    ['昨', 0, 'previous', 'さく', '', 'Sun (日) + "a moment ago" — the day before.', '', [['{昨日|きのう}', 'kinou', 'yesterday']]],
    ['映', 0, 'reflect, project', 'えい', 'うつ(る)', 'The sun (日) + the center — light on a screen.', '', [['{映画|えいが}', 'eiga', 'movie']]],
    ['画', 2, 'picture', 'が・かく', '', 'A picture in a frame.', '', [['{映画|えいが}', 'eiga', 'movie']]],
    ['紅', 0, 'crimson', 'こう', 'べに', 'Thread (糸) dyed deep red.', '', [['{紅葉|こうよう}', 'kouyou', 'autumn leaves'], ['{紅茶|こうちゃ}', 'koucha', 'black tea']]],
    ['葉', 0, 'leaf', 'よう', 'は', 'Plants (艹) growing on a tree (木) — leaves.', '', [['{葉|は}っぱ', 'happa', 'leaf'], ['{紅葉|こうよう}', 'kouyou', 'autumn leaves']]],
    ['怖', 0, 'scary', 'ふ', 'こわ(い)', 'Heart (忄) on the left — your heart is shaking.', '', [['{怖|こわ}い', 'kowai', 'scary']]],
    ['飲', 0, 'drink', 'いん', 'の(む)', 'Food (飠) + a big open mouth (欠).', '', [['{飲|の}む', 'nomu', 'to drink'], ['{飲|の}み{物|もの}', 'nomimono', 'drink']]],
    ['抹', 0, 'rub, powder', 'まつ', '', 'A hand (扌) grinding something into powder.', 'You mostly see it in 抹茶 (matcha)!', [['{抹茶|まっちゃ}', 'maccha', 'matcha']]],
    ['茶', 2, 'tea', 'ちゃ・さ', '', 'Plants (艹) on top and a tree below — tea leaves.', '', [['お{茶|ちゃ}', 'ocha', 'tea'], ['{抹茶|まっちゃ}', 'maccha', 'matcha']]],
    ['焼', 0, 'grill, burn', 'しょう', 'や(く)', 'Fire (火) on the left — something grilling.', '', [['{焼肉|やきにく}', 'yakiniku', 'Japanese BBQ'], ['{焼|や}く', 'yaku', 'to grill, to bake']]],
    ['肉', 2, 'meat', 'にく', '', 'A piece of meat with lines of fat.', '', [['{肉|にく}', 'niku', 'meat'], ['{焼肉|やきにく}', 'yakiniku', 'Japanese BBQ']]],
    ['写', 0, 'copy', 'しゃ', 'うつ(す)', 'A cover over something — copying an image.', '', [['{写真|しゃしん}', 'shashin', 'photo']]],
    ['真', 0, 'true, exact', 'しん', 'ま', 'An eye (目) looking very carefully.', '真っ赤 = bright red, 真ん中 = right in the middle.', [['{写真|しゃしん}', 'shashin', 'photo'], ['{真|ま}っ{赤|か}', 'makka', 'bright red']]],
    ['撮', 0, 'take (a photo)', 'さつ', 'と(る)', 'A hand (扌) catching a moment.', '写真を撮る = take a photo.', [['{撮|と}る', 'toru', 'to take (a photo)']]],
    ['好', 0, 'like', 'こう', 'す(き)', 'A woman (女) holding a child (子) — love!', '', [['{好|す}き', 'suki', 'like'], ['{大好|だいす}き', 'daisuki', 'love']]],
    ['教', 2, 'teach', 'きょう', 'おし(える)', 'A child (子) learning while someone guides them.', '', [['{教|おし}える', 'oshieru', 'to teach / to tell'], ['{教師|きょうし}', 'kyoushi', 'teacher']]],
    ['降', 0, 'fall; get off', 'こう', 'ふ(る)・お(りる)', 'Steps (阝) going down.', 'On trains: 降りる = get off. Rain: 雨が降る.', [['{降|ふ}る', 'furu', 'to fall (rain, snow)'], ['{降|お}りる', 'oriru', 'to get off']]],
    ['度', 0, 'time, degree', 'ど', '', 'A hand measuring under a roof.', '', [['{今度|こんど}', 'kondo', 'next time'], ['もう{一度|いちど}', 'mou ichido', 'once more']]],
    ['末', 0, 'end', 'まつ', 'すえ', 'A tree (木) with a long top line — the very end.', '', [['{週末|しゅうまつ}', 'shuumatsu', 'weekend']]],
    ['都', 0, 'capital, city', 'と・つ', 'みやこ', 'A big town (阝 on the right = village).', '', [['{京都|きょうと}', 'kyouto', 'Kyoto'], ['{東京都|とうきょうと}', 'toukyouto', 'Tokyo Metropolis']]],
    ['予', 0, 'in advance', 'よ', '', 'A hand pushing something forward — planning ahead.', '', [['{予定|よてい}', 'yotei', 'plan'], ['{予約|よやく}', 'yoyaku', 'reservation']]],
    ['定', 0, 'fixed, decide', 'てい', 'さだ(める)', 'A house (宀) where things are settled.', '', [['{予定|よてい}', 'yotei', 'plan']]],
    ['涼', 0, 'cool', 'りょう', 'すず(しい)', 'Water (氵) + a tall building — a cool breeze.', '', [['{涼|すず}しい', 'suzushii', 'cool (weather)']]],
    ['番', 2, 'number, turn', 'ばん', '', 'A rice field (田) with seeds planted in order.', '', [['{一番|いちばん}', 'ichiban', 'number one, the most'], ['{交番|こうばん}', 'kouban', 'police box']]],
    ['占', 0, 'fortune-telling', 'せん', 'うらな(う)', 'A divining stick (卜) over a mouth (口) — telling the future.', 'Very you! タロット占い = tarot reading.', [['{占|うらな}い', 'uranai', 'fortune-telling']]],
    ['富', 0, 'rich', 'ふ', 'と(む)', 'A full house (宀) — rich.', '', [['{富士山|ふじさん}', 'fujisan', 'Mt. Fuji']]],
    ['士', 0, 'gentleman, samurai', 'し', '', 'Like 土, but the top line is longer.', 'Careful: 土 (soil) has the longer line at the bottom.', [['{富士山|ふじさん}', 'fujisan', 'Mt. Fuji']]],
    ['登', 0, 'climb', 'と・とう', 'のぼ(る)', 'Two feet (癶) going up the steps.', '', [['{登|のぼ}る', 'noboru', 'to climb'], ['{登山|とざん}', 'tozan', 'mountain climbing']]],
    ['温', 0, 'warm', 'おん', 'あたた(かい)', 'Water (氵) + sun (日) — warm water.', '温泉 = hot spring!', [['{温|あたた}かい', 'atatakai', 'warm'], ['{温泉|おんせん}', 'onsen', 'hot spring']]],
    ['高', 2, 'tall; expensive', 'こう', 'たか(い)', 'A tall tower with floors.', 'たかい means tall AND expensive.', [['{高|たか}い', 'takai', 'tall / expensive'], ['{高校|こうこう}', 'koukou', 'high school']]],
    ['少', 2, 'a little', 'しょう', 'すこ(し)・すく(ない)', 'Small (小) with one more line — just a little.', '', [['{少|すこ}し', 'sukoshi', 'a little']]],
    ['緑', 0, 'green', 'りょく', 'みどり', 'Thread (糸) dyed green.', 'Your favorite color!', [['{緑|みどり}', 'midori', 'green'], ['{緑色|みどりいろ}', 'midoriiro', 'green (color)']]],
    ['色', 2, 'color', 'しょく', 'いろ', 'Two people close together — color and life.', '', [['{色|いろ}', 'iro', 'color'], ['{水色|みずいろ}', 'mizuiro', 'light blue']]],
    ['自', 2, 'self', 'じ・し', 'みずか(ら)', 'A nose — in Japan, people point to their nose to say "me".', '', [['{自然|しぜん}', 'shizen', 'nature'], ['{自分|じぶん}', 'jibun', 'oneself']]],
    ['然', 0, 'so; nature', 'ぜん・ねん', '', 'Meat (月) and a dog (犬) over a fire (灬).', '', [['{自然|しぜん}', 'shizen', 'nature']]],
    ['歩', 2, 'walk', 'ほ', 'ある(く)', 'Stop (止) on top + a moving foot — step by step.', '', [['{歩|ある}く', 'aruku', 'to walk'], ['{散歩|さんぽ}', 'sanpo', 'walk, stroll']]],
    ['連', 0, 'connect', 'れん', 'つ(れる)', 'A car (車) on a road (⻌) — connected like a train.', '', [['{連絡|れんらく}', 'renraku', 'contact, message']]],
    ['絡', 0, 'tangle, connect', 'らく', 'から(む)', 'Threads (糸) tied to each other.', '', [['{連絡|れんらく}', 'renraku', 'contact, message']]],
    ['桜', 0, 'cherry tree', 'おう', 'さくら', 'A tree (木) decorated with blossoms.', '', [['{桜|さくら}', 'sakura', 'cherry blossoms'], ['{夜桜|よざくら}', 'yozakura', 'cherry blossoms at night']]],
    ['咲', 0, 'bloom', '', 'さ(く)', 'A mouth (口) smiling — a flower opening.', '', [['{咲|さ}く', 'saku', 'to bloom']]],
    ['思', 2, 'think', 'し', 'おも(う)', 'A field (田) over a heart (心) — thinking.', '', [['{思|おも}う', 'omou', 'to think']]],
    ['私', 0, 'I, private', 'し', 'わたし', 'Rice (禾) + "me" (厶).', '', [['{私|わたし}', 'watashi', 'I, me']]],
    ['違', 0, 'differ', 'い', 'ちが(う)', 'Feet going different ways on a road (⻌).', 'ちがう = different / wrong. Useful in discussions!', [['{違|ちが}う', 'chigau', 'to be different / wrong']]],
    ['春', 2, 'spring', 'しゅん', 'はる', 'The sun (日) under growing plants.', '', [['{春|はる}', 'haru', 'spring']]],
    ['持', 0, 'hold, have', 'じ', 'も(つ)', 'A hand (扌) + temple (寺): holding something.', '', [['{持|も}つ', 'motsu', 'to hold, to carry'], ['{力持|ちからも}ち', 'chikaramochi', 'strong person']]],
    ['枚', 0, 'counter for flat things', 'まい', '', 'A tree (木) cut into thin boards.', 'Count tickets, cards, photos: 一枚, 二枚.', [['{一枚|いちまい}', 'ichimai', 'one (flat thing)']]],
    ['選', 0, 'choose', 'せん', 'えら(ぶ)', 'Moving (⻌) around to pick the best ones.', '', [['{選|えら}ぶ', 'erabu', 'to choose']]],
    ['英', 0, 'England; excellent', 'えい', '', 'Plants (艹) at the center — a beautiful flower.', '', [['{英語|えいご}', 'eigo', 'English']]],
    ['語', 2, 'language, word', 'ご', 'かた(る)', 'Words (言) + "I" (吾).', 'Add 語 to a country: ドイツ語, 日本語.', [['{日本語|にほんご}', 'nihongo', 'Japanese'], ['ドイツ{語|ご}', 'doitsugo', 'German']]],
    ['師', 0, 'teacher, master', 'し', '', 'A master with many students.', '', [['{教師|きょうし}', 'kyoushi', 'teacher'], ['{医師|いし}', 'ishi', 'doctor']]],
    ['願', 0, 'wish, request', 'がん', 'ねが(う)', 'A head (頁) bowed in a wish.', 'お願いします = please — you\'ll see it everywhere.', [['お{願|ねが}いします', 'onegai shimasu', 'please'], ['お{願|ねが}い', 'onegai', 'a favor']]],
    ['物', 0, 'thing', 'ぶつ・もつ', 'もの', 'A cow (牛) — long ago, animals were the most important "things".', '', [['{食|た}べ{物|もの}', 'tabemono', 'food'], ['{飲|の}み{物|もの}', 'nomimono', 'drink']]],
    ['魚', 2, 'fish', 'ぎょ', 'さかな', 'A fish: head, body, and tail (灬).', '', [['{魚|さかな}', 'sakana', 'fish']]],
    ['野', 2, 'field', 'や', 'の', 'A village (里) in the open field.', '', [['{野菜|やさい}', 'yasai', 'vegetables']]],
    ['菜', 0, 'vegetable', 'さい', 'な', 'Plants (艹) picked by hand from a tree (木).', '', [['{野菜|やさい}', 'yasai', 'vegetables']]],
    ['酒', 0, 'alcohol', 'しゅ', 'さけ・さか', 'Water (氵) + a jar (酉).', '酉 in a kanji = alcohol or fermenting.', [['お{酒|さけ}', 'osake', 'alcohol, sake'], ['{居酒屋|いざかや}', 'izakaya', 'Japanese pub']]],
    ['員', 0, 'member, worker', 'いん', '', 'A mouth (口) over money (貝) — a worker.', '', [['{店員|てんいん}', 'ten\'in', 'shop staff'], ['{駅員|えきいん}', 'ekiin', 'station staff']]],
    ['約', 0, 'promise; about', 'やく', '', 'A thread (糸) that ties two people together.', '', [['{約束|やくそく}', 'yakusoku', 'promise'], ['{予約|よやく}', 'yoyaku', 'reservation']]],
    ['改', 0, 'change, check', 'かい', 'あらた(める)', 'Self (己) + a hand with a stick — checking again.', '', [['{改札|かいさつ}', 'kaisatsu', 'ticket gate']]],
    ['札', 0, 'ticket, bill', 'さつ', 'ふだ', 'A wooden (木) tag.', '', [['{改札|かいさつ}', 'kaisatsu', 'ticket gate'], ['お{札|さつ}', 'osatsu', 'paper money']]],
    ['地', 2, 'ground', 'ち・じ', '', 'Soil (土) on the left — the ground.', '', [['{地下鉄|ちかてつ}', 'chikatetsu', 'subway'], ['{地図|ちず}', 'chizu', 'map']]],
    ['鉄', 0, 'iron', 'てつ', '', 'Metal (金) on the left.', '', [['{地下鉄|ちかてつ}', 'chikatetsu', 'subway']]],
    ['切', 2, 'cut', 'せつ', 'き(る)', 'A knife (刀) cutting seven (七) times.', '', [['{切符|きっぷ}', 'kippu', 'ticket'], ['{大切|たいせつ}', 'taisetsu', 'precious']]],
    ['符', 0, 'sign, ticket', 'ふ', '', 'Bamboo (竹) on top — old tickets were made of bamboo.', '', [['{切符|きっぷ}', 'kippu', 'ticket']]],
    ['買', 2, 'buy', 'ばい', 'か(う)', 'A net over money (貝) — buying.', '', [['{買|か}う', 'kau', 'to buy'], ['{買|か}い{物|もの}', 'kaimono', 'shopping']]],
    ['営', 0, 'run (a business)', 'えい', 'いとな(む)', 'Lights under a roof — a shop that is open.', '', [['{営業中|えいぎょうちゅう}', 'eigyouchuu', 'open (sign)']]],
    ['業', 0, 'business, work', 'ぎょう', '', 'A busy tree full of tools.', '', [['{営業中|えいぎょうちゅう}', 'eigyouchuu', 'open (sign)'], ['{授業|じゅぎょう}', 'jugyou', 'class, lesson']]],
    ['押', 0, 'push', 'おう', 'お(す)', 'A hand (扌) pressing down.', 'On doors: 押 = push.', [['{押|お}す', 'osu', 'to push']]],
    ['引', 2, 'pull', 'いん', 'ひ(く)', 'A bow (弓) being pulled.', 'On doors: 引 = pull.', [['{引|ひ}く', 'hiku', 'to pull']]],
    ['開', 0, 'open', 'かい', 'あ(ける)・ひら(く)', 'Hands opening a gate (門).', '', [['{開|あ}ける', 'akeru', 'to open']]],
    ['禁', 0, 'forbid', 'きん', '', 'Woods (林) over a sign (示) — no entry!', '', [['{禁煙|きんえん}', 'kin\'en', 'no smoking'], ['{禁止|きんし}', 'kinshi', 'prohibited']]],
    ['煙', 0, 'smoke', 'えん', 'けむり', 'Fire (火) on the left — smoke.', '', [['{禁煙|きんえん}', 'kin\'en', 'no smoking']]],
    ['料', 0, 'fee; material', 'りょう', '', 'Rice (米) measured with a scoop (斗).', '', [['{無料|むりょう}', 'muryou', 'free'], ['{料理|りょうり}', 'ryouri', 'cooking']]],
    ['使', 0, 'use', 'し', 'つか(う)', 'A person (亻) working with a tool.', '', [['{使|つか}う', 'tsukau', 'to use']]],
    ['現', 0, 'now; appear', 'げん', 'あらわ(れる)', 'A jewel (王) you can see (見).', '', [['{現金|げんきん}', 'genkin', 'cash']]],
    ['洗', 0, 'wash', 'せん', 'あら(う)', 'Water (氵) + first (先): wash first.', '', [['お{手洗|てあら}い', 'otearai', 'restroom'], ['{洗|あら}う', 'arau', 'to wash']]],
    ['刻', 0, 'carve; time', 'こく', 'きざ(む)', 'A knife (刂) carving.', '', [['{遅刻|ちこく}', 'chikoku', 'being late'], ['{時刻|じこく}', 'jikoku', 'time (on a timetable)']]],
    ['束', 0, 'bundle', 'そく', 'たば', 'A tree (木) tied in the middle.', '', [['{約束|やくそく}', 'yakusoku', 'promise'], ['{花束|はなたば}', 'hanataba', 'bouquet']]],
    ['忘', 0, 'forget', 'ぼう', 'わす(れる)', 'Lost (亡) over a heart (心).', '', [['{忘|わす}れる', 'wasureru', 'to forget']]],
    ['秋', 2, 'autumn', 'しゅう', 'あき', 'Rice (禾) + fire (火) — harvest and red leaves.', '', [['{秋|あき}', 'aki', 'autumn']]],
    ['夏', 2, 'summer', 'か', 'なつ', 'A person under the hot sun.', '', [['{夏|なつ}', 'natsu', 'summer'], ['{夏休|なつやす}み', 'natsuyasumi', 'summer vacation']]],
    ['暑', 0, 'hot (weather)', 'しょ', 'あつ(い)', 'The sun (日) on top — hot!', '暑い = hot weather. 熱い = hot to the touch.', [['{暑|あつ}い', 'atsui', 'hot (weather)']]],
    ['冬', 2, 'winter', 'とう', 'ふゆ', 'Ice (two dots) at the bottom.', '', [['{冬|ふゆ}', 'fuyu', 'winter']]],
    ['族', 0, 'family, tribe', 'ぞく', '', 'People gathering under a flag.', '', [['{家族|かぞく}', 'kazoku', 'family']]],
    ['仕', 0, 'serve', 'し', 'つか(える)', 'A person (亻) + a gentleman (士) — someone who works.', '', [['{仕事|しごと}', 'shigoto', 'work, job']]],
    ['事', 0, 'thing, matter', 'じ', 'こと', 'A hand holding a brush — doing your job.', '', [['{仕事|しごと}', 'shigoto', 'work, job'], ['{大事|だいじ}', 'daiji', 'important']]],
    ['院', 0, 'institution', 'いん', '', 'Steps (阝) up to a big building.', '病院 = hospital.', [['{大学院|だいがくいん}', 'daigakuin', 'graduate school'], ['{病院|びょういん}', 'byouin', 'hospital']]],
    ['旅', 0, 'trip', 'りょ', 'たび', 'People walking under a flag — a journey.', '', [['{旅行|りょこう}', 'ryokou', 'trip'], ['{旅|たび}', 'tabi', 'journey']]],
    ['散', 0, 'scatter', 'さん', 'ち(る)', 'Leaves scattering in the wind.', '', [['{散歩|さんぽ}', 'sanpo', 'walk, stroll']]],
    ['計', 2, 'measure, total', 'けい', 'はか(る)', 'Words (言) + ten (十) — counting.', '', [['お{会計|かいけい}', 'okaikei', 'the bill'], ['{時計|とけい}', 'tokei', 'clock, watch']]],
    ['安', 0, 'cheap; calm', 'あん', 'やす(い)', 'A woman (女) at home (宀) — safe and calm.', 'やすい = cheap. 安心 = relief.', [['{安|やす}い', 'yasui', 'cheap'], ['{安心|あんしん}', 'anshin', 'relief']]],
    ['曜', 2, 'day of the week', 'よう', '', 'The sun (日) + feathers — the days flying by.', '月曜日, 火曜日, 水曜日…', [['{月曜日|げつようび}', 'getsuyoubi', 'Monday'], ['{日曜日|にちようび}', 'nichiyoubi', 'Sunday']]],
    ['方', 2, 'direction; person', 'ほう', 'かた', 'A flag pointing in one direction.', 'ほう in comparisons (〜のほうが), かた = polite "person".', [['{夕方|ゆうがた}', 'yuugata', 'early evening'], ['{男|おとこ}の{方|かた}', 'otoko no kata', 'gentleman (polite)']]],
    ['海', 2, 'sea', 'かい', 'うみ', 'Water (氵) + mother (母) — the mother sea.', '', [['{海|うみ}', 'umi', 'sea']]],
    ['様', 0, 'Mr./Ms. (very polite)', 'よう', 'さま', 'A tree (木) + a sheep + water.', '〜様 is a very polite 〜さん. Shops say お客様.', [['{王様|おうさま}', 'ousama', 'king'], ['お{客様|きゃくさま}', 'okyakusama', 'customer']]],
    ['服', 0, 'clothes', 'ふく', '', 'Body (月) + a hand — putting on clothes.', '', [['{服|ふく}', 'fuku', 'clothes'], ['{洋服|ようふく}', 'youfuku', 'clothes']]],
    ['漢', 0, 'China (Han)', 'かん', '', 'Water (氵) on the left — named after the Han river in China.', '', [['{漢字|かんじ}', 'kanji', 'kanji']]],
    ['痛', 0, 'pain', 'つう', 'いた(い)', 'Sickness (疒) going through — it hurts!', '', [['{痛|いた}い', 'itai', 'it hurts']]],
    ['雲', 2, 'cloud', 'うん', 'くも', 'Rain (雨) on top + clouds rising.', '', [['{雲|くも}', 'kumo', 'cloud']]]
  ];

  const KANJI = RAW.map(r => ({ k: r[0], g: r[1], m: r[2], on: r[3], kun: r[4], img: r[5], tip: r[6], words: r[7] }));

  /* くらしの漢字（駅・お店・看板・たべもの・方角など）。学年の一覧と重なってもよい */
  const LIFE = '駅出入口改札切符電車地鉄東西南北右左上下中男女手洗店営業休押引開禁煙無料現金円安高食飲肉魚野菜茶酒水予約会計時分半今日明昨週末雨晴';

  /* 漢字を読むときのコツ */
  const KANJI_TIPS = [
    { en: '<b>How do Japanese people know the reading?</b> They don\'t decide kanji by kanji. They know the <b>word</b>. 食事 is しょくじ and 食べる is たべる because they know those words — like you know “read” (now) and “read” (past) from the sentence. So: <b>learn words, not lists of readings.</b>',
      ja: '<b>にほんじん は どう やって よみかた が わかる の？</b> 1こ ずつ 「これは おんよみ」 と きめて いる わけ では ありません。<b>ことば</b> を しって いる から です。食事 は しょくじ、食べる は たべる、と ことば で おぼえて います。えいご の read（いま） と read（かこ） を 文 で よみわける の と おなじ。だから <b>よみかた の リスト より、ことば で おぼえよう。</b>' },
    { en: '<b>Japanese people can\'t read every word either!</b> When they see a kanji word for the first time, they often <b>don\'t know</b> the reading. They guess with the clues below — and sometimes they guess wrong. Place names and people\'s names are hard for everyone, and there are even TV quiz shows about reading kanji. Japanese people guess a lot too. So it\'s totally okay to guess, be wrong, and ask.',
      ja: '<b>にほんじん も ぜんぶ よめる わけ じゃ ない よ！</b> はじめて みる かんじ の ことば は、にほんじん も よみかた が <b>わからない</b> こと が よく あります。した の ヒント で すいそく して よんで いて、まちがえる こと も あります。ちめい や なまえ は みんな むずかしい し、かんじ の よみかた の クイズ ばんぐみ も ある くらい。にほんじん も よく すいそく で よんで います。だから、すいそく して、まちがえて、きいて いい んだ よ。' },
    { en: '<b>Two kinds of readings.</b> <span class="rt rt-kun">訓 kun</span> = the Japanese word (山 やま, 食べる たべる). <span class="rt rt-on">音 on</span> = the old Chinese sound (山 さん in 富士山, 食 しょく in 食事). In this app, every word shows which one it uses.',
      ja: '<b>よみかた は 2しゅるい。</b> <span class="rt rt-kun">訓 くん</span> ＝ にほん の ことば（山 やま、食べる たべる）。<span class="rt rt-on">音 おん</span> ＝ むかし の ちゅうごく の おと（富士山 の さん、食事 の しょく）。この アプリ では、ことば ごと に どっち か が でて います。' },
    { en: '<b>Clue 1: kanji + hiragana → kun.</b> 食べる, 大きい, 行く. The hiragana after the kanji (<i>okurigana</i>) is a strong sign of a kun reading.',
      ja: '<b>ヒント1：かんじ ＋ ひらがな → 訓。</b> 食べる、大きい、行く。かんじ の うしろ の ひらがな（おくりがな） が あったら、だいたい 訓 です。' },
    { en: '<b>Clue 2: one kanji alone → usually kun.</b> 山 やま, 雨 あめ, 花 はな, 手 て. (Some exceptions: 駅 えき, 肉 にく.)',
      ja: '<b>ヒント2：かんじ 1つ だけ → だいたい 訓。</b> 山 やま、雨 あめ、花 はな、手 て。（れいがい：駅 えき、肉 にく）' },
    { en: '<b>Clue 3: two or more kanji together → usually on.</b> 食事 しょくじ, 電車 でんしゃ, 大学 だいがく. Exceptions: 手紙 てがみ, 花火 はなび (kun + kun), 焼肉 やきにく (mixed).',
      ja: '<b>ヒント3：かんじ が 2つ いじょう ならぶ → だいたい 音。</b> 食事 しょくじ、電車 でんしゃ、大学 だいがく。れいがい：手紙 てがみ、花火 はなび（訓＋訓）、焼肉 やきにく（まざってる）。' },
    { en: '<b>Listen to the sound.</b> On readings are short and often end in ん, う, い, く, つ, き, or have small ゃゅょ (でん, がく, しょう, きゅう). Kun readings sound like normal Japanese words (やま, たべる, はな). With these clues you guess right about 8 times out of 10.',
      ja: '<b>おと を きいて みよう。</b> 音 は みじかくて、ん・う・い・く・つ・き で おわる こと が おおい。ちいさい ゃゅょ も よく ある（でん、がく、しょう、きゅう）。訓 は ふつう の にほんご の ことば（やま、たべる、はな）。この ヒント で、10かい に 8かい くらい は あたります。' },
    { en: '<b>Look for parts you know.</b> 亻 person, 氵 water, 木 tree, 日 sun, 口 mouth, 言 words, 艹 plants, ⻌ road / moving, 宀 roof. Like German compound words (Hand + Schuh), kanji are built from smaller pieces!',
      ja: '<b>しって いる パーツ を さがそう。</b> 亻 ひと、氵 みず、木 き、日 ひ、口 くち、言 ことば、艹 くさ、⻌ みち、宀 やね。ドイツご の ふくごうご（Hand ＋ Schuh） の ように、かんじ も ちいさい パーツ で できて います！' },
    { en: '<b>Sounds change in words.</b> さん + ひゃく → さんびゃく, いち + ふん → いっぷん, がく + こう → がっこう. Don\'t worry — your ear will learn it.',
      ja: '<b>ことば の なか で おと が かわる。</b> さん ＋ ひゃく → さんびゃく、いち ＋ ふん → いっぷん、がく ＋ こう → がっこう。みみ で だんだん なれます。' },
    { en: '<b>Some words are special.</b> 今日 きょう, 明日 あした, 一人 ひとり, 上手 じょうず. Just remember these as one whole word.',
      ja: '<b>とくべつ な よみかた の ことば も ある。</b> 今日 きょう、明日 あした、一人 ひとり、上手 じょうず。ことば ぜんたい で おぼえよう。' },
    { en: '<b>You don\'t need to read everything.</b> On signs, find the kanji you know (出口, 北, 円…) and guess the rest from the picture and context.',
      ja: '<b>ぜんぶ よめなくて だいじょうぶ。</b> かんばん では、しって いる かんじ（出口、北、円…） を みつけて、のこり は ばめん から そうぞう しよう。' }
  ];


  /* {漢字|よみ} の書き方を変換するヘルパー */
  function rubyHtml(s, esc) {
    return String(s).split(/(\{[^|}]+\|[^}]+\})/).map(part => {
      const m = /^\{([^|}]+)\|([^}]+)\}$/.exec(part);
      return m ? '<ruby>' + esc(m[1]) + '<rt>' + esc(m[2]) + '</rt></ruby>' : esc(part);
    }).join('');
  }
  function reading(s) { return String(s).replace(/\{([^|}]+)\|([^}]+)\}/g, '$2'); }
  function plain(s) { return String(s).replace(/\{([^|}]+)\|([^}]+)\}/g, '$1'); }

  /* ---- 音読み・訓読み の 見分け（単語ごと）----
     {学|がっ}{校|こう} のような 書き方 から、それぞれの漢字の よみ が 音 か 訓 か を 調べる。
     ことばの中では 音がかわる（さん＋ほ→さんぽ、がく→がっ）ので、にごり・小さい っ も 同じ とみなす。
     どちらでもない まとめ読み（今日 きょう、大人 おとな）は「とくべつ」 */
  const KBY = {}; KANJI.forEach(x => { KBY[x.k] = x; });
  // 一覧に のって いない 漢字の よみ（音・訓 の 見分け 用 だけ）
  const EXTRA = { 港: ['こう', 'みなと'], 誕: ['たん', ''], 有: ['ゆう', 'あ(る)'], 国: ['こく', 'くに'], 信: ['しん', ''], 号: ['ごう', ''], 関: ['かん', 'せき'],
    銀: ['ぎん', ''], 宿: ['しゅく', 'やど'], 交: ['こう', 'まじ(わる)'], 泉: ['せん', 'いずみ'], 医: ['い', ''], 居: ['きょ', 'い(る)'], 屋: ['おく', 'や'],
    図: ['ず・と', ''], 授: ['じゅ', ''], 止: ['し', 'と(まる)'], 病: ['びょう', 'やまい'], 心: ['しん', 'こころ'], 客: ['きゃく', ''], 洋: ['よう', ''] };
  Object.keys(EXTRA).forEach(k => { if (!KBY[k]) KBY[k] = { k, on: EXTRA[k][0], kun: EXTRA[k][1] }; });
  const VOICE = { か:'が', き:'ぎ', く:'ぐ', け:'げ', こ:'ご', さ:'ざ', し:'じ', す:'ず', せ:'ぜ', そ:'ぞ', た:'だ', ち:'ぢじ', つ:'づず', て:'で', と:'ど', は:'ばぱ', ひ:'びぴ', ふ:'ぶぷ', へ:'べぺ', ほ:'ぼぽ' };
  function variants(r) {
    const out = new Set([r]);
    const add = x => { out.add(x); (VOICE[x[0]] || '').split('').forEach(v => out.add(v + x.slice(1))); };
    add(r);
    if (/[くつちきり]$/.test(r) && r.length > 1) add(r.slice(0, -1) + 'っ');   // いち → いっ、がく → がっ
    if (/ゅう$/.test(r)) add(r.slice(0, -2) + 'っ');                             // じゅう → じっ
    if (r === 'にち') add('に');                                                  // 日本 にほん
    return Array.from(out);
  }
  function readsOf(k) {
    const x = KBY[k]; if (!x) return null;
    const list = [];
    const push = (str, type) => String(str || '').split('・').filter(Boolean).forEach(r => {
      const stem = r.replace(/\(.*\)/, ''), ok = /\((.)/.exec(r);
      if (stem) variants(stem).forEach(v => list.push([type, v, v === stem]));
      // やく → やき（焼肉）、いる → いり（入口）のように、ことばの中で 送りがな が いっしょに 読まれる 形
      const I = { く:'き', ぐ:'ぎ', す:'し', つ:'ち', ぬ:'に', ぶ:'び', む:'み', る:'り', う:'い' };
      if (type === 'kun' && stem && ok && I[ok[1]]) variants(stem + I[ok[1]]).forEach(v => list.push([type, v, false]));
    });
    push(x.on, 'on'); push(x.kun, 'kun');
    return list.sort((a, b) => (b[1].length - a[1].length) || (b[2] - a[2]));   // 長い よみ・そのままの形 を先に
  }
  function splitGroup(chars, yomi) {
    if (!chars.length) return yomi === '' ? [] : null;
    const k = chars[0] === '々' ? chars.prev : chars[0], list = readsOf(k);
    if (!list) return undefined;
    for (const [type, v] of list) {
      if (!yomi.startsWith(v)) continue;
      const rest = chars.slice(1); rest.prev = k;
      const r = splitGroup(rest, yomi.slice(v.length));
      if (r === undefined) return undefined;
      if (r) return [[type, k, v]].concat(r);
    }
    return null;
  }
  // 単語の よみ の種類：'on'（音）、'kun'（訓）、'mix'（音＋訓）、'special'（とくべつ）、null（わからない）
  // くわしく：[{ k: 漢字, y: よみ, type: 'on'|'kun' }]、まとめ読み は { k: '今日', y: 'きょう', type: 'special' }
  function readParts(kj) {
    const groups = []; String(kj).replace(/\{([^|}]+)\|([^}]+)\}/g, (m, k, y) => { groups.push([k, y]); return m; });
    if (!groups.length) return null;
    const parts = [];
    for (const [k, y] of groups) {
      const chars = Array.from(k), r = splitGroup(chars, y);
      if (r === undefined) return null;                        // しらない 漢字
      if (r === null) { if (chars.length > 1) { parts.push({ k, y, type: 'special' }); continue; } return null; }
      r.forEach(p => parts.push({ k: p[1], y: p[2], type: p[0] }));
    }
    return parts;
  }
  function readType(kj) {
    const parts = readParts(kj); if (!parts) return null;
    if (parts.some(p => p.type === 'special')) return 'special';
    const on = parts.some(p => p.type === 'on'), kun = parts.some(p => p.type === 'kun');
    return on && kun ? 'mix' : on ? 'on' : 'kun';
  }

  // 📚 JLPT の レベル（v89。level-data.js の 一覧 に ない 字 は N3 あつかい）
  if (window.CJ_LV) { const L = window.CJ_LV.KANJI; KANJI.forEach(k => { k.lv = L.n5.includes(k.k) ? 'n5' : L.n4.includes(k.k) ? 'n4' : 'n3'; }); }
  window.CJ_KANJI = { KANJI, LIFE, KANJI_TIPS, rubyHtml, reading, plain, readType, readParts };
})();

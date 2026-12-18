/* 📚 コース の つづき（v128）：のこり の N5 の ことば（ユニット 21〜28）。course-data3.js の あと に よむ
   1行 =「ひらがな / ローマ字 / 漢字 の 書き方 / 英語」（ことば は course-data2.js と おなじ かたち）。ユニット・レッスン の id は かえない */
(function () {
  const C = window.CJ_COURSE; if (!C) return;
  const W = s => s.trim().split('\n').map(line => { const a = line.split(' / ').map(x => x.trim()); return [a[0], a[1], a[2] === '=' ? a[0].replace(/\s+/g, '') : a[2], a.slice(3).join(' / ')]; });
  const U = (id, icon, t, tJa, d, dJa, lessons) => ({ id, icon, t, tJa, d, dJa, lv: 'n5', lessons });
  const L = (id, ic, t, tJa, words) => ({ id, ic, t, tJa, w: W(words) });
  const MORE = [
    U('u21', '⏰', "Time words 2", 'じかん の ことば 2', "Morning, night, every week, sometimes, already…", 'あさ・よる・まいしゅう・ときどき・もう…', [
      L('l1', '🌅', "Parts of the day", 'いちにち', `
あさ / asa / {朝|あさ} / morning
ひる / hiru / {昼|ひる} / noon, daytime
よる / yoru / {夜|よる} / night
ゆうがた / yuugata / {夕方|ゆうがた} / evening
けさ / kesa / {今朝|けさ} / this morning
こんばん / konban / {今晩|こんばん} / tonight
ごぜん / gozen / {午前|ごぜん} / a.m., morning
ごご / gogo / {午後|ごご} / p.m., afternoon
いま / ima / {今|いま} / now
じかん / jikan / {時間|じかん} / time, hours`),
      L('l2', '📆', "Days & years", 'ひ と とし', `
おととい / ototoi / = / the day before yesterday
あさって / asatte / = / the day after tomorrow
まいしゅう / maishuu / {毎週|まいしゅう} / every week
まいつき / maitsuki / {毎月|まいつき} / every month
まいとし / maitoshi / {毎年|まいとし} / every year
こんげつ / kongetsu / {今月|こんげつ} / this month
らいげつ / raigetsu / {来月|らいげつ} / next month
せんげつ / sengetsu / {先月|せんげつ} / last month
ことし / kotoshi / {今年|ことし} / this year
きょねん / kyonen / {去年|きょねん} / last year`),
      L('l3', '🔁', "How often & when", 'いつ・どのくらい', `
いつも / itsumo / = / always
ときどき / tokidoki / {時々|ときどき} / sometimes
たいてい / taitei / = / usually
よく / yoku / = / often
もう / mou / = / already
まだ / mada / = / still, not yet
すぐ / sugu / = / right away
あとで / atode / {後|あと}で / later
まえ に / mae ni / {前|まえ}に / before
いつ / itsu / = / when`)
    ]),
    U('u22', '🏃', "Action words 2", 'うごき の ことば 2', "Open, close, sit, stand, forget, remember…", 'あける・しめる・すわる・たつ・わすれる…', [
      L('l1', '🚪', "Open & close", 'あける・しめる', `
あける / akeru / {開|あ}ける / to open
しめる / shimeru / {閉|し}める / to close
つける / tsukeru / = / to turn on
けす / kesu / {消|け}す / to turn off, erase
すわる / suwaru / {座|すわ}る / to sit
たつ / tatsu / {立|た}つ / to stand
でかける / dekakeru / {出|で}かける / to go out
はじまる / hajimaru / {始|はじ}まる / to begin
おわる / owaru / {終|お}わる / to end`),
      L('l2', '🧠', "Mind & study", 'あたま の うごき', `
おぼえる / oboeru / {覚|おぼ}える / to memorize, remember
わすれる / wasureru / {忘|わす}れる / to forget
こたえる / kotaeru / {答|こた}える / to answer
しつもん / shitsumon / {質問|しつもん} / question
れんしゅう / renshuu / {練習|れんしゅう} / practice
こまる / komaru / {困|こま}る / to be in trouble
つかれる / tsukareru / {疲|つか}れる / to get tired
やすむ / yasumu / {休|やす}む / to rest, take a day off`),
      L('l3', '📦', "Hands & things", 'てで する こと', `
とる / toru / {取|と}る / to take, pick up
おく / oku / {置|お}く / to put, place
もつ / motsu / {持|も}つ / to hold, have
わたす / watasu / {渡|わた}す / to hand over
おくる / okuru / {送|おく}る / to send
かける / kakeru / = / to call (phone), hang
とぶ / tobu / {飛|と}ぶ / to fly`)
    ]),
    U('u23', '✨', "Describing 2", 'ようす の ことば 2', "Warm, cold, bright, dark, wide, narrow, kind…", 'あたたかい・つめたい・あかるい・くらい・しんせつ…', [
      L('l1', '🌡️', "Feel & look", 'さわる・みる', `
あたたかい / atatakai / {暖|あたた}かい / warm
つめたい / tsumetai / {冷|つめ}たい / cold (to touch)
あかるい / akarui / {明|あか}るい / bright
くらい / kurai / {暗|くら}い / dark
ひろい / hiroi / {広|ひろ}い / wide, spacious
せまい / semai / {狭|せま}い / narrow, small (room)
つよい / tsuyoi / {強|つよ}い / strong
よわい / yowai / {弱|よわ}い / weak`),
      L('l2', '🧹', "More describing", 'もっと ようす', `
あぶない / abunai / {危|あぶ}ない / dangerous
うるさい / urusai / = / noisy, annoying
きたない / kitanai / {汚|きたな}い / dirty
わかい / wakai / {若|わか}い / young
ふとい / futoi / {太|ふと}い / thick, fat
ほそい / hosoi / {細|ほそ}い / thin, slender
まずい / mazui / = / tastes bad
ぬるい / nurui / = / lukewarm`),
      L('l3', '💗', "な-words 2", 'な の ことば 2', `
じょうず / jouzu / {上手|じょうず} / good at
へた / heta / {下手|へた} / bad at
きらい / kirai / {嫌|きら}い / to dislike
だいすき / daisuki / {大好|だいす}き / to love, like a lot
しんせつ / shinsetsu / {親切|しんせつ} / kind
たいへん / taihen / {大変|たいへん} / tough, hard
いろいろ / iroiro / {色々|いろいろ} / various
おなじ / onaji / {同|おな}じ / same
いや / iya / {嫌|いや} / unpleasant, no way`)
    ]),
    U('u24', '🏙️', "Town 2", 'まち 2', "Shops, buildings and places around town.", 'おみせ・たてもの・まち の ばしょ。', [
      L('l1', '🏪', "Shops", 'おみせ', `
デパート / depaato / = / department store
ほんや / hon'ya / {本屋|ほんや} / bookstore
パンや / pan'ya / パン{屋|や} / bakery
はなや / hanaya / {花屋|はなや} / flower shop
やおや / yaoya / {八百屋|やおや} / vegetable shop
くすりや / kusuriya / {薬屋|くすりや} / pharmacy
きっさてん / kissaten / {喫茶店|きっさてん} / café (old-style)
レストラン / resutoran / = / restaurant`),
      L('l2', '🏛️', "Places", 'ばしょ', `
みち / michi / {道|みち} / road, way
かど / kado / {角|かど} / corner
たてもの / tatemono / {建物|たてもの} / building
こうばん / kouban / {交番|こうばん} / police box
びじゅつかん / bijutsukan / {美術館|びじゅつかん} / art museum
えいがかん / eigakan / {映画館|えいがかん} / movie theater
ポスト / posuto / = / mailbox`),
      L('l3', '🚸', "Around town", 'まち の なか', `
まち / machi / {町|まち} / town
むら / mura / {村|むら} / village
いなか / inaka / {田舎|いなか} / countryside
しんごう / shingou / {信号|しんごう} / traffic light
こうさてん / kousaten / {交差点|こうさてん} / intersection
ちず / chizu / {地図|ちず} / map
さんぽ / sanpo / {散歩|さんぽ} / walk, stroll`)
    ]),
    U('u25', '🗄️', "Things around me", 'みのまわり の もの', "Desk, key, newspaper, letter, notebook…", 'つくえ・かぎ・しんぶん・てがみ・ノート…', [
      L('l1', '✏️', "Study things", 'べんきょう の もの', `
ノート / nooto / = / notebook
ペン / pen / = / pen
ボールペン / boorupen / = / ballpoint pen
じしょ / jisho / {辞書|じしょ} / dictionary
ほんだな / hondana / {本棚|ほんだな} / bookshelf
けしゴム / keshigomu / {消|け}しゴム / eraser`),
      L('l2', '📰', "Reading & sending", 'よむ・おくる', `
しんぶん / shinbun / {新聞|しんぶん} / newspaper
ざっし / zasshi / {雑誌|ざっし} / magazine
てがみ / tegami / {手紙|てがみ} / letter
はがき / hagaki / = / postcard
ふうとう / fuutou / {封筒|ふうとう} / envelope
カレンダー / karendaa / = / calendar
ラジオ / rajio / = / radio`),
      L('l3', '🔑', "Around the house", 'いえ の もの', `
かぎ / kagi / {鍵|かぎ} / key
はこ / hako / {箱|はこ} / box
つくえ / tsukue / {机|つくえ} / desk
かびん / kabin / {花瓶|かびん} / vase
せんたくき / sentakuki / {洗濯機|せんたくき} / washing machine
そうじき / soujiki / {掃除機|そうじき} / vacuum cleaner
ゴミ / gomi / = / garbage
にわ / niwa / {庭|にわ} / garden, yard`)
    ]),
    U('u26', '🔢', "Counting things", 'かぞえかた', "One, two, three things / people / sheets…", 'ひとつ・ひとり・〜まい・〜ほん…', [
      L('l1', '🍎', "Things (つ)", '〜つ', `
ひとつ / hitotsu / {一|ひと}つ / one (thing)
ふたつ / futatsu / {二|ふた}つ / two (things)
みっつ / mittsu / {三|みっ}つ / three (things)
よっつ / yottsu / {四|よっ}つ / four (things)
いつつ / itsutsu / {五|いつ}つ / five (things)
むっつ / muttsu / {六|むっ}つ / six (things)
ななつ / nanatsu / {七|なな}つ / seven (things)
やっつ / yattsu / {八|やっ}つ / eight (things)
ここのつ / kokonotsu / {九|ここの}つ / nine (things)
とお / too / {十|とお} / ten (things)`),
      L('l2', '🧑', "People", '〜にん', `
ひとり / hitori / {一人|ひとり} / one person, alone
ふたり / futari / {二人|ふたり} / two people
さんにん / sannin / {三人|さんにん} / three people
なんにん / nannin / {何人|なんにん} / how many people
みんな / minna / = / everyone
おおぜい / oozei / {大勢|おおぜい} / many people
ぜんぶ / zenbu / {全部|ぜんぶ} / all, everything
すこし / sukoshi / {少|すこ}し / a little
たくさん / takusan / = / a lot`),
      L('l3', '📄', "Counters", '〜まい・〜ほん・〜さつ', `
いちまい / ichimai / {一枚|いちまい} / one (flat thing)
いっぽん / ippon / {一本|いっぽん} / one (long thing)
いっさつ / issatsu / {一冊|いっさつ} / one (book)
いっぴき / ippiki / {一匹|いっぴき} / one (small animal)
いちだい / ichidai / {一台|いちだい} / one (machine, car)
いっかい / ikkai / {一回|いっかい} / once, one time
いっこ / ikko / {一個|いっこ} / one (small item)
なんこ / nanko / {何個|なんこ} / how many (items)`)
    ]),
    U('u27', '❓', "Question & linking words", 'しつもん と つなぐ ことば', "Who, why, which — and, but, so…", 'だれ・どうして・どれ・そして・でも・だから…', [
      L('l1', '🙋', "Questions", 'しつもん', `
なに / nani / {何|なに} / what
だれ / dare / {誰|だれ} / who
どうして / doushite / = / why
なぜ / naze / = / why (formal)
どう / dou / = / how
どれ / dore / = / which one
どの / dono / = / which (+ noun)
どんな / donna / = / what kind of
いくつ / ikutsu / = / how many, how old`),
      L('l2', '🔗', "Linking words", 'つなぐ ことば', `
そして / soshite / = / and then
それから / sorekara / = / after that
でも / demo / = / but
だから / dakara / = / so, therefore
しかし / shikashi / = / however
じゃあ / jaa / = / well then
たとえば / tatoeba / {例|たと}えば / for example`),
      L('l3', '👉', "This & that", 'こそあど', `
これ / kore / = / this (one)
それ / sore / = / that (one)
あれ / are / = / that (over there)
この / kono / = / this (+ noun)
その / sono / = / that (+ noun)
あの / ano / = / that (+ noun, over there)
こちら / kochira / = / this way, this person (polite)
どちら / dochira / = / which way (polite)`)
    ]),
    U('u28', '👪', "People 2", 'ひと 2', "My family vs. your family, and people around you.", 'じぶん の かぞく・あいて の かぞく・まわり の ひと。', [
      L('l1', '🏠', "My family", 'じぶん の かぞく', `
ちち / chichi / {父|ちち} / (my) father
はは / haha / {母|はは} / (my) mother
あに / ani / {兄|あに} / (my) older brother
あね / ane / {姉|あね} / (my) older sister
きょうだい / kyoudai / {兄弟|きょうだい} / siblings
りょうしん / ryoushin / {両親|りょうしん} / parents
おっと / otto / {夫|おっと} / (my) husband
つま / tsuma / {妻|つま} / (my) wife`),
      L('l2', '🧓', "Relatives", 'しんせき', `
おじさん / ojisan / = / uncle, middle-aged man
おばさん / obasan / = / aunt, middle-aged woman
いとこ / itoko / = / cousin
ごしゅじん / goshujin / ご{主人|しゅじん} / (someone's) husband
おくさん / okusan / {奥|おく}さん / (someone's) wife
まご / mago / {孫|まご} / grandchild`),
      L('l3', '🧑‍🤝‍🧑', "People around you", 'まわり の ひと', `
せいと / seito / {生徒|せいと} / pupil, student
りゅうがくせい / ryuugakusei / {留学生|りゅうがくせい} / international student
おまわりさん / omawarisan / = / police officer (friendly)
みなさん / minasan / {皆|みな}さん / everyone (polite)
かれ / kare / {彼|かれ} / he, boyfriend
かのじょ / kanojo / {彼女|かのじょ} / she, girlfriend
となり の ひと / tonari no hito / {隣|となり}の{人|ひと} / the person next door
がいこくじん / gaikokujin / {外国人|がいこくじん} / foreigner`)
    ])
  ];
  MORE.forEach(u => C.UNITS.push(u));
  // 🖼️ 絵（キー は 英語。すでに ある もの は そのまま）
  const P = {"morning":"🌅","noon, daytime":"🌞","night":"🌙","evening":"🌇","time, hours":"⌛","to turn on":"💡","to sit":"🪑","to stand":"🧍","question":"❓","to be in trouble":"😣","to get tired":"😩","to send":"📮","to call (phone), hang":"📞","to fly":"🕊️","warm":"🌤️","cold (to touch)":"🧊","bright":"💡","dark":"🌑","strong":"💪","dangerous":"⚠️","noisy, annoying":"🔊","tastes bad":"🤢","good at":"👍","to dislike":"🙅","to love, like a lot":"😍","kind":"🤗","department store":"🏬","bookstore":"📚","bakery":"🥐","flower shop":"💐","vegetable shop":"🥬","pharmacy":"💊","café (old-style)":"☕","restaurant":"🍽️","road, way":"🛣️","building":"🏢","police box":"👮","art museum":"🖼️","movie theater":"🎬","mailbox":"📮","town":"🏘️","village":"🛖","countryside":"🌾","traffic light":"🚦","intersection":"🚸","map":"🗺️","walk, stroll":"🚶","notebook":"📓","pen":"🖊️","ballpoint pen":"🖊️","dictionary":"📖","bookshelf":"📚","newspaper":"📰","magazine":"📖","letter":"✉️","postcard":"📮","envelope":"✉️","calendar":"📅","radio":"📻","key":"🔑","box":"📦","vase":"🏺","washing machine":"🧺","vacuum cleaner":"🧹","garbage":"🗑️","garden, yard":"🌷","one (thing)":"1️⃣","two (things)":"2️⃣","three (things)":"3️⃣","four (things)":"4️⃣","five (things)":"5️⃣","ten (things)":"🔟","one person, alone":"🧍","two people":"🧑‍🤝‍🧑","everyone":"👨‍👩‍👧‍👦","one (flat thing)":"📄","one (long thing)":"🍾","one (book)":"📕","one (small animal)":"🐈","one (machine, car)":"🚗","what":"❓","(my) father":"👨","(my) mother":"👩","parents":"👪","uncle, middle-aged man":"👨‍🦳","aunt, middle-aged woman":"👩‍🦳","pupil, student":"🧑‍🎓","international student":"🌏","police officer (friendly)":"👮","foreigner":"🌏"};
  C.PIC = C.PIC || {}; Object.keys(P).forEach(k => { if (!C.PIC[k]) C.PIC[k] = P[k]; });
})();

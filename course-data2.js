/* 📚 コース の つづき（v118）：ユニット 6〜20（ことば）。course-data.js の あと に よむ
   1行 = 「ひらがな（スペース 区切り） / ローマ字 / 漢字 の 書き方 / 英語」。漢字 の 書き方 が「=」なら ひらがな と おなじ（スペース なし）
   ・ユニット・レッスン の id は かえない（記録 が つながらなく なる）。ic = レッスン の 絵文字 */
(function () {
  const W = s => s.trim().split('\n').map(line => {
    const a = line.split(' / ').map(x => x.trim());
    return [a[0], a[1], a[2] === '=' ? a[0].replace(/\s+/g, '') : a[2], a.slice(3).join(' / ')];
  });
  const U = (id, icon, t, tJa, d, dJa, lessons) => ({ id, icon, t, tJa, d, dJa, lessons });
  const L = (id, ic, t, tJa, words) => ({ id, ic, t, tJa, w: W(words) });

  const MORE = [
    U('u6', '🎨', 'Colors & shapes', 'いろ と かたち', 'Red, blue, round, square…', 'あか・あお・まる・しかく…', [
      L('l1', '🔴', 'Colors 1', 'いろ 1', `
あか / aka / {赤|あか} / red
あお / ao / {青|あお} / blue
しろ / shiro / {白|しろ} / white
くろ / kuro / {黒|くろ} / black
きいろ / kiiro / {黄色|きいろ} / yellow
みどり / midori / {緑|みどり} / green
いろ / iro / {色|いろ} / color`),
      L('l2', '🟣', 'Colors 2', 'いろ 2', `
ピンク / pinku / = / pink
むらさき / murasaki / {紫|むらさき} / purple
ちゃいろ / chairo / {茶色|ちゃいろ} / brown
オレンジ / orenji / = / orange
はいいろ / haiiro / {灰色|はいいろ} / gray
きんいろ / kin-iro / {金色|きんいろ} / gold
ぎんいろ / gin-iro / {銀色|ぎんいろ} / silver`),
      L('l3', '🔺', 'Shapes & size', 'かたち と おおきさ', `
まる / maru / {丸|まる} / circle
しかく / shikaku / {四角|しかく} / square
さんかく / sankaku / {三角|さんかく} / triangle
ほし / hoshi / {星|ほし} / star
ハート / haato / = / heart
おおきい / ookii / {大|おお}きい / big
ちいさい / chiisai / {小|ちい}さい / small
ながい / nagai / {長|なが}い / long
みじかい / mijikai / {短|みじか}い / short`)
    ]),
    U('u7', '🐘', 'Animals', 'どうぶつ', 'Pets, zoo animals, birds and sea animals.', 'ペット・どうぶつえん・とり・うみ の いきもの。', [
      L('l1', '🐱', 'Pets & farm', 'ペット と {牧場|ぼくじょう}', `
いぬ / inu / {犬|いぬ} / dog
ねこ / neko / {猫|ねこ} / cat
うさぎ / usagi / = / rabbit
とり / tori / {鳥|とり} / bird
うま / uma / {馬|うま} / horse
うし / ushi / {牛|うし} / cow
ぶた / buta / {豚|ぶた} / pig
ひつじ / hitsuji / {羊|ひつじ} / sheep`),
      L('l2', '🦁', 'Zoo animals', 'どうぶつえん', `
ぞう / zou / {象|ぞう} / elephant
ライオン / raion / = / lion
とら / tora / {虎|とら} / tiger
くま / kuma / {熊|くま} / bear
さる / saru / {猿|さる} / monkey
パンダ / panda / = / panda
きりん / kirin / = / giraffe
きつね / kitsune / = / fox`),
      L('l3', '🐟', 'Sea & small animals', 'うみ と ちいさい いきもの', `
さかな / sakana / {魚|さかな} / fish
いるか / iruka / = / dolphin
くじら / kujira / = / whale
かめ / kame / = / turtle
たこ / tako / = / octopus
かえる / kaeru / = / frog
むし / mushi / {虫|むし} / bug / insect
ちょう / chou / = / butterfly`),
      L('l4', '🐾', 'Animal words', 'どうぶつ の ことば', `
どうぶつ / doubutsu / {動物|どうぶつ} / animal
ペット / petto / = / pet
どうぶつえん / doubutsuen / {動物園|どうぶつえん} / zoo
かわいい / kawaii / = / cute
こわい / kowai / = / scary
かう / kau / {飼|か}う / to keep (a pet)`)
    ]),
    U('u8', '🍙', 'Food', 'たべもの', 'Meals, fruit, vegetables and Japanese food.', 'ごはん・くだもの・やさい・にほん の たべもの。', [
      L('l1', '🍚', 'Meals', 'しょくじ', `
ごはん / gohan / = / rice / meal
パン / pan / = / bread
にく / niku / {肉|にく} / meat
さかな / sakana / {魚|さかな} / fish
たまご / tamago / {卵|たまご} / egg
あさごはん / asagohan / {朝|あさ}ごはん / breakfast
ひるごはん / hirugohan / {昼|ひる}ごはん / lunch
ばんごはん / bangohan / {晩|ばん}ごはん / dinner`),
      L('l2', '🍎', 'Fruit', 'くだもの', `
くだもの / kudamono / {果物|くだもの} / fruit
りんご / ringo / = / apple
みかん / mikan / = / mandarin orange
いちご / ichigo / = / strawberry
バナナ / banana / = / banana
ぶどう / budou / = / grapes
もも / momo / {桃|もも} / peach
すいか / suika / = / watermelon`),
      L('l3', '🥕', 'Vegetables', 'やさい', `
やさい / yasai / {野菜|やさい} / vegetables
にんじん / ninjin / = / carrot
たまねぎ / tamanegi / {玉|たま}ねぎ / onion
じゃがいも / jagaimo / = / potato
トマト / tomato / = / tomato
キャベツ / kyabetsu / = / cabbage
きのこ / kinoko / = / mushroom
だいこん / daikon / {大根|だいこん} / daikon radish`),
      L('l4', '🍣', 'Japanese food', 'にほん の たべもの', `
すし / sushi / = / sushi
ラーメン / raamen / = / ramen
おにぎり / onigiri / = / rice ball
てんぷら / tenpura / = / tempura
みそしる / misoshiru / みそ{汁|しる} / miso soup
やきにく / yakiniku / {焼肉|やきにく} / Japanese BBQ
とうふ / toufu / {豆腐|とうふ} / tofu
べんとう / bentou / {弁当|べんとう} / boxed lunch`),
      L('l5', '🍰', 'Sweets & taste', 'あまい もの と あじ', `
ケーキ / keeki / = / cake
チョコレート / chokoreeto / = / chocolate
アイス / aisu / = / ice cream
おかし / okashi / お{菓子|かし} / sweets / snacks
あまい / amai / {甘|あま}い / sweet
からい / karai / {辛|から}い / spicy
しょっぱい / shoppai / = / salty
おいしい / oishii / = / tasty`)
    ]),
    U('u9', '☕', 'Drinks & café', 'のみもの と カフェ', 'Order at a café and talk about drinks.', 'カフェ で ちゅうもん。 のみもの の ことば。', [
      L('l1', '🥤', 'Drinks', 'のみもの', `
のみもの / nomimono / {飲|の}み{物|もの} / drink
みず / mizu / {水|みず} / water
おちゃ / ocha / お{茶|ちゃ} / tea
コーヒー / koohii / = / coffee
こうちゃ / koucha / {紅茶|こうちゃ} / black tea
ぎゅうにゅう / gyuunyuu / {牛乳|ぎゅうにゅう} / milk
ジュース / juusu / = / juice
ビール / biiru / = / beer
おさけ / osake / お{酒|さけ} / alcohol / sake
まっちゃ / matcha / {抹茶|まっちゃ} / matcha`),
      L('l2', '🧾', 'At a café', 'カフェ で', `
メニュー / menyuu / = / menu
ください / kudasai / = / please (give me)
これ を ください / kore o kudasai / これをください / this one, please
ホット / hotto / = / hot (drink)
アイス / aisu / = / iced (drink)
いくら です か / ikura desu ka / いくらですか / how much is it?
おかいけい / okaikei / お{会計|かいけい} / the bill
テイクアウト / teikuauto / = / takeout`),
      L('l3', '🍽️', 'Table things', 'テーブル', `
おさら / osara / お{皿|さら} / plate
コップ / koppu / = / glass / cup
はし / hashi / {箸|はし} / chopsticks
スプーン / supuun / = / spoon
フォーク / fooku / = / fork
ナイフ / naifu / = / knife
のむ / nomu / {飲|の}む / to drink
たべる / taberu / {食|た}べる / to eat`)
    ]),
    U('u10', '📅', 'Days & seasons', 'ひ と きせつ', 'Days of the week, months and the four seasons.', 'ようび・{月|つき}・{四季|しき}。', [
      L('l1', '🗓️', 'Days of the week', 'ようび', `
げつようび / getsuyoubi / {月曜日|げつようび} / Monday
かようび / kayoubi / {火曜日|かようび} / Tuesday
すいようび / suiyoubi / {水曜日|すいようび} / Wednesday
もくようび / mokuyoubi / {木曜日|もくようび} / Thursday
きんようび / kin-youbi / {金曜日|きんようび} / Friday
どようび / doyoubi / {土曜日|どようび} / Saturday
にちようび / nichiyoubi / {日曜日|にちようび} / Sunday
なんようび / nan-youbi / {何曜日|なんようび} / what day?`),
      L('l2', '⏳', 'Today & tomorrow', 'きょう と あした', `
きょう / kyou / {今日|きょう} / today
あした / ashita / {明日|あした} / tomorrow
きのう / kinou / {昨日|きのう} / yesterday
こんしゅう / konshuu / {今週|こんしゅう} / this week
らいしゅう / raishuu / {来週|らいしゅう} / next week
せんしゅう / senshuu / {先週|せんしゅう} / last week
しゅうまつ / shuumatsu / {週末|しゅうまつ} / weekend
まいにち / mainichi / {毎日|まいにち} / every day`),
      L('l3', '📆', 'Months', '{月|つき}', `
いちがつ / ichigatsu / {一月|いちがつ} / January
しがつ / shigatsu / {四月|しがつ} / April
しちがつ / shichigatsu / {七月|しちがつ} / July
くがつ / kugatsu / {九月|くがつ} / September
じゅうにがつ / juunigatsu / {十二月|じゅうにがつ} / December
なんがつ / nangatsu / {何月|なんがつ} / what month?
たんじょうび / tanjoubi / {誕生日|たんじょうび} / birthday
らいねん / rainen / {来年|らいねん} / next year`),
      L('l4', '🌸', 'Seasons', 'きせつ', `
きせつ / kisetsu / {季節|きせつ} / season
はる / haru / {春|はる} / spring
なつ / natsu / {夏|なつ} / summer
あき / aki / {秋|あき} / autumn
ふゆ / fuyu / {冬|ふゆ} / winter
さくら / sakura / {桜|さくら} / cherry blossom
こうよう / kouyou / {紅葉|こうよう} / autumn leaves
おしょうがつ / oshougatsu / お{正月|しょうがつ} / New Year`)
    ]),
    U('u11', '🦶', 'Body & health', 'からだ', 'Face, body and how you feel.', 'かお・からだ・ぐあい。', [
      L('l1', '👀', 'Face', 'かお', `
かお / kao / {顔|かお} / face
あたま / atama / {頭|あたま} / head
め / me / {目|め} / eye
みみ / mimi / {耳|みみ} / ear
はな / hana / {鼻|はな} / nose
くち / kuchi / {口|くち} / mouth
は / ha / {歯|は} / tooth
かみ / kami / {髪|かみ} / hair`),
      L('l2', '✋', 'Body', 'からだ', `
からだ / karada / {体|からだ} / body
て / te / {手|て} / hand
あし / ashi / {足|あし} / foot / leg
ゆび / yubi / {指|ゆび} / finger
うで / ude / {腕|うで} / arm
おなか / onaka / = / stomach / belly
せなか / senaka / {背中|せなか} / back
くび / kubi / {首|くび} / neck`),
      L('l3', '🤒', 'Feeling sick', 'ぐあい', `
いたい / itai / {痛|いた}い / it hurts
ねつ / netsu / {熱|ねつ} / fever
かぜ / kaze / {風邪|かぜ} / a cold
びょうき / byouki / {病気|びょうき} / sick / illness
くすり / kusuri / {薬|くすり} / medicine
びょういん / byouin / {病院|びょういん} / hospital
げんき / genki / {元気|げんき} / well / healthy
つかれた / tsukareta / {疲|つか}れた / tired`)
    ]),
    U('u12', '👕', 'Clothes', 'ふく', 'What you wear, and the verbs for wearing.', 'きる もの と「きる・はく」。', [
      L('l1', '👗', 'Clothes', 'ふく', `
ふく / fuku / {服|ふく} / clothes
シャツ / shatsu / = / shirt
Tシャツ / tiishatsu / = / T-shirt
ズボン / zubon / = / trousers
スカート / sukaato / = / skirt
ワンピース / wanpiisu / = / dress
コート / kooto / = / coat
セーター / seetaa / = / sweater`),
      L('l2', '👟', 'Shoes & small things', 'くつ と こもの', `
くつ / kutsu / {靴|くつ} / shoes
くつした / kutsushita / {靴下|くつした} / socks
ぼうし / boushi / {帽子|ぼうし} / hat
めがね / megane / = / glasses
かばん / kaban / = / bag
とけい / tokei / {時計|とけい} / watch / clock
さいふ / saifu / {財布|さいふ} / wallet
かさ / kasa / {傘|かさ} / umbrella`),
      L('l3', '🧥', 'Wearing', 'きる・はく', `
きる / kiru / {着|き}る / to wear (tops)
はく / haku / = / to wear (shoes, pants)
かぶる / kaburu / = / to wear (a hat)
ぬぐ / nugu / {脱|ぬ}ぐ / to take off
にあう / niau / {似合|にあ}う / to look good on
かわいい / kawaii / = / cute
かっこいい / kakkoii / = / cool`)
    ]),
    U('u13', '🏠', 'Home', 'いえ', 'Rooms and things in the house.', 'へや と いえ の なか の もの。', [
      L('l1', '🚪', 'Rooms', 'へや', `
いえ / ie / {家|いえ} / house / home
へや / heya / {部屋|へや} / room
だいどころ / daidokoro / {台所|だいどころ} / kitchen
おふろ / ofuro / お{風呂|ふろ} / bath
トイレ / toire / = / toilet
げんかん / genkan / {玄関|げんかん} / entrance
まど / mado / {窓|まど} / window
ドア / doa / = / door`),
      L('l2', '🛋️', 'Living room & bedroom', 'リビング と しんしつ', `
テーブル / teeburu / = / table
いす / isu / = / chair
ソファ / sofa / = / sofa
テレビ / terebi / = / TV
ベッド / beddo / = / bed
まくら / makura / {枕|まくら} / pillow
でんき / denki / {電気|でんき} / light / electricity
エアコン / eakon / = / air conditioner`),
      L('l3', '🍳', 'Kitchen', 'だいどころ', `
れいぞうこ / reizouko / {冷蔵庫|れいぞうこ} / fridge
なべ / nabe / {鍋|なべ} / pot
フライパン / furaipan / = / frying pan
ほうちょう / houchou / {包丁|ほうちょう} / kitchen knife
コップ / koppu / = / glass
りょうり / ryouri / {料理|りょうり} / cooking / dish
つくる / tsukuru / {作|つく}る / to make
あらう / arau / {洗|あら}う / to wash`),
      L('l4', '🛁', 'Bathroom', 'おふろ', `
シャワー / shawaa / = / shower
タオル / taoru / = / towel
はブラシ / haburashi / {歯|は}ブラシ / toothbrush
せっけん / sekken / = / soap
かがみ / kagami / {鏡|かがみ} / mirror
シャンプー / shanpuu / = / shampoo
はいる / hairu / {入|はい}る / to enter / take (a bath)
みがく / migaku / = / to brush`)
    ]),
    U('u14', '🗺️', 'Town & directions', 'まち と みち', 'Places, transport and where things are.', 'ばしょ・のりもの・どこ に ある か。', [
      L('l1', '🏪', 'Places', 'ばしょ', `
えき / eki / {駅|えき} / station
みせ / mise / {店|みせ} / shop
コンビニ / konbini / = / convenience store
スーパー / suupaa / = / supermarket
ぎんこう / ginkou / {銀行|ぎんこう} / bank
ゆうびんきょく / yuubinkyoku / {郵便局|ゆうびんきょく} / post office
こうえん / kouen / {公園|こうえん} / park
としょかん / toshokan / {図書館|としょかん} / library`),
      L('l2', '🚃', 'Getting around', 'のりもの', `
でんしゃ / densha / {電車|でんしゃ} / train
ちかてつ / chikatetsu / {地下鉄|ちかてつ} / subway
バス / basu / = / bus
タクシー / takushii / = / taxi
くるま / kuruma / {車|くるま} / car
じてんしゃ / jitensha / {自転車|じてんしゃ} / bicycle
ひこうき / hikouki / {飛行機|ひこうき} / airplane
ふね / fune / {船|ふね} / ship`),
      L('l3', '⬆️', 'Where is it?', 'どこ？', `
うえ / ue / {上|うえ} / on / above
した / shita / {下|した} / under / below
まえ / mae / {前|まえ} / in front
うしろ / ushiro / {後|うし}ろ / behind
みぎ / migi / {右|みぎ} / right
ひだり / hidari / {左|ひだり} / left
となり / tonari / {隣|となり} / next to
ちかく / chikaku / {近|ちか}く / near`),
      L('l4', '🧭', 'Asking the way', 'みち を きく', `
どこ / doko / = / where
ここ / koko / = / here
そこ / soko / = / there (near you)
あそこ / asoko / = / over there
まっすぐ / massugu / = / straight
まがる / magaru / {曲|ま}がる / to turn
ちかい / chikai / {近|ちか}い / close
とおい / tooi / {遠|とお}い / far`)
    ]),
    U('u15', '🏃', 'Verbs 1', 'どうし 1', 'Everyday action words (dictionary form).', 'まいにち の うごき の ことば（じしょ の かたち）。', [
      L('l1', '🍜', 'Eat, drink, see', 'たべる・のむ・みる', `
たべる / taberu / {食|た}べる / to eat
のむ / nomu / {飲|の}む / to drink
みる / miru / {見|み}る / to see / watch
きく / kiku / {聞|き}く / to listen / ask
よむ / yomu / {読|よ}む / to read
かく / kaku / {書|か}く / to write
はなす / hanasu / {話|はな}す / to speak
いう / iu / {言|い}う / to say`),
      L('l2', '🚶', 'Go, come, return', 'いく・くる・{帰|かえ}る', `
いく / iku / {行|い}く / to go
くる / kuru / {来|く}る / to come
かえる / kaeru / {帰|かえ}る / to go home
あるく / aruku / {歩|ある}く / to walk
はしる / hashiru / {走|はし}る / to run
のる / noru / {乗|の}る / to ride / get on
おりる / oriru / {降|お}りる / to get off
まつ / matsu / {待|ま}つ / to wait`),
      L('l3', '🛏️', 'Daily life', 'まいにち の こと', `
おきる / okiru / {起|お}きる / to get up
ねる / neru / {寝|ね}る / to sleep
する / suru / = / to do
かう / kau / {買|か}う / to buy
つかう / tsukau / {使|つか}う / to use
あう / au / {会|あ}う / to meet
すむ / sumu / {住|す}む / to live (somewhere)
はたらく / hataraku / {働|はたら}く / to work`),
      L('l4', '🎁', 'Give & get', 'あげる・もらう', `
あげる / ageru / = / to give
もらう / morau / = / to receive
かす / kasu / {貸|か}す / to lend
かりる / kariru / {借|か}りる / to borrow
おしえる / oshieru / {教|おし}える / to teach / tell
ならう / narau / {習|なら}う / to learn (from someone)
わかる / wakaru / {分|わ}かる / to understand
しる / shiru / {知|し}る / to know`)
    ]),
    U('u16', '✨', 'Describing words', 'けいようし', 'Big, small, hot, quiet… words that describe.', 'おおきい・{暑|あつ}い・しずか… ようす の ことば。', [
      L('l1', '🔥', 'Opposites 1', 'はんたい 1', `
あつい / atsui / {暑|あつ}い / hot (weather)
さむい / samui / {寒|さむ}い / cold (weather)
あたらしい / atarashii / {新|あたら}しい / new
ふるい / furui / {古|ふる}い / old (things)
たかい / takai / {高|たか}い / expensive / tall
やすい / yasui / {安|やす}い / cheap
おもい / omoi / {重|おも}い / heavy
かるい / karui / {軽|かる}い / light (weight)`),
      L('l2', '🌗', 'Opposites 2', 'はんたい 2', `
はやい / hayai / {早|はや}い / early / fast
おそい / osoi / {遅|おそ}い / late / slow
むずかしい / muzukashii / {難|むずか}しい / difficult
やさしい / yasashii / = / easy / kind
おおい / ooi / {多|おお}い / many / a lot
すくない / sukunai / {少|すく}ない / few
いい / ii / = / good
わるい / warui / {悪|わる}い / bad`),
      L('l3', '🌿', 'な-words', 'な の ことば', `
しずか / shizuka / {静|しず}か / quiet
にぎやか / nigiyaka / = / lively
きれい / kirei / = / pretty / clean
げんき / genki / {元気|げんき} / energetic / well
ひま / hima / {暇|ひま} / free (not busy)
べんり / benri / {便利|べんり} / convenient
ゆうめい / yuumei / {有名|ゆうめい} / famous
すき / suki / {好|す}き / like`),
      L('l4', '💗', 'Feelings', 'きもち', `
うれしい / ureshii / = / happy (glad)
かなしい / kanashii / {悲|かな}しい / sad
たのしい / tanoshii / {楽|たの}しい / fun
さびしい / sabishii / {寂|さび}しい / lonely
こわい / kowai / = / scary
はずかしい / hazukashii / {恥|は}ずかしい / embarrassed
ねむい / nemui / {眠|ねむ}い / sleepy
おもしろい / omoshiroi / {面白|おもしろ}い / interesting / funny`)
    ]),
    U('u17', '💼', 'School & work', 'がっこう と しごと', 'Jobs, school and the office.', 'しょくぎょう・がっこう・かいしゃ。', [
      L('l1', '👩‍🏫', 'Jobs', 'しょくぎょう', `
しごと / shigoto / {仕事|しごと} / job / work
せんせい / sensei / {先生|せんせい} / teacher
いしゃ / isha / {医者|いしゃ} / doctor
かんごし / kangoshi / {看護師|かんごし} / nurse
けいさつかん / keisatsukan / {警察官|けいさつかん} / police officer
エンジニア / enjinia / = / engineer
コック / kokku / = / cook / chef
べんごし / bengoshi / {弁護士|べんごし} / lawyer`),
      L('l2', '🏫', 'School', 'がっこう', `
がっこう / gakkou / {学校|がっこう} / school
だいがく / daigaku / {大学|だいがく} / university
きょうしつ / kyoushitsu / {教室|きょうしつ} / classroom
しゅくだい / shukudai / {宿題|しゅくだい} / homework
しけん / shiken / {試験|しけん} / exam
べんきょう / benkyou / {勉強|べんきょう} / study
ほん / hon / {本|ほん} / book
えんぴつ / enpitsu / {鉛筆|えんぴつ} / pencil`),
      L('l3', '🏢', 'Office', 'かいしゃ', `
かいしゃ / kaisha / {会社|かいしゃ} / company
かいぎ / kaigi / {会議|かいぎ} / meeting
パソコン / pasokon / = / computer
メール / meeru / = / email
でんわ / denwa / {電話|でんわ} / phone
やすみ / yasumi / {休|やす}み / day off / break
いそがしい / isogashii / {忙|いそが}しい / busy
ざんぎょう / zangyou / {残業|ざんぎょう} / overtime`)
    ]),
    U('u18', '🎸', 'Hobbies & sports', 'しゅみ と スポーツ', 'What you like to do in your free time.', 'じかん が ある とき に する こと。', [
      L('l1', '🎮', 'Hobbies', 'しゅみ', `
しゅみ / shumi / {趣味|しゅみ} / hobby
えいが / eiga / {映画|えいが} / movie
おんがく / ongaku / {音楽|おんがく} / music
ゲーム / geemu / = / game
しゃしん / shashin / {写真|しゃしん} / photo
りょこう / ryokou / {旅行|りょこう} / travel
キャンプ / kyanpu / = / camping
どくしょ / dokusho / {読書|どくしょ} / reading`),
      L('l2', '⚽', 'Sports', 'スポーツ', `
スポーツ / supootsu / = / sports
サッカー / sakkaa / = / soccer
やきゅう / yakyuu / {野球|やきゅう} / baseball
テニス / tenisu / = / tennis
すいえい / suiei / {水泳|すいえい} / swimming
ヨガ / yoga / = / yoga
およぐ / oyogu / {泳|およ}ぐ / to swim
あそぶ / asobu / {遊|あそ}ぶ / to play / hang out`),
      L('l3', '🎵', 'Music', 'おんがく', `
うた / uta / {歌|うた} / song
うたう / utau / {歌|うた}う / to sing
ギター / gitaa / = / guitar
ピアノ / piano / = / piano
ひく / hiku / {弾|ひ}く / to play (an instrument)
コンサート / konsaato / = / concert
カラオケ / karaoke / = / karaoke
おどる / odoru / {踊|おど}る / to dance`)
    ]),
    U('u19', '⛅', 'Weather & nature', 'てんき と しぜん', 'Sunny, rainy, mountains and the sea.', 'はれ・あめ・やま・うみ。', [
      L('l1', '☔', 'Weather', 'てんき', `
てんき / tenki / {天気|てんき} / weather
はれ / hare / {晴|は}れ / sunny
あめ / ame / {雨|あめ} / rain
くもり / kumori / {曇|くも}り / cloudy
ゆき / yuki / {雪|ゆき} / snow
かぜ / kaze / {風|かぜ} / wind
たいふう / taifuu / {台風|たいふう} / typhoon
すずしい / suzushii / {涼|すず}しい / cool (weather)`),
      L('l2', '⛰️', 'Nature', 'しぜん', `
しぜん / shizen / {自然|しぜん} / nature
やま / yama / {山|やま} / mountain
かわ / kawa / {川|かわ} / river
うみ / umi / {海|うみ} / sea
もり / mori / {森|もり} / forest
き / ki / {木|き} / tree
はな / hana / {花|はな} / flower
そら / sora / {空|そら} / sky`),
      L('l3', '🌙', 'Sky & space', 'そら と うちゅう', `
たいよう / taiyou / {太陽|たいよう} / sun
つき / tsuki / {月|つき} / moon
ほし / hoshi / {星|ほし} / star
にじ / niji / {虹|にじ} / rainbow
くも / kumo / {雲|くも} / cloud
うちゅう / uchuu / {宇宙|うちゅう} / space
あさひ / asahi / {朝日|あさひ} / morning sun
ゆうひ / yuuhi / {夕日|ゆうひ} / sunset`)
    ]),
    U('u20', '🛍️', 'Shopping & travel', 'かいもの と りょこう', 'Buy things, travel and read signs.', 'かいもの・りょこう・あんない の ことば。', [
      L('l1', '💴', 'Shopping', 'かいもの', `
かいもの / kaimono / {買|か}い{物|もの} / shopping
みせ / mise / {店|みせ} / shop
ねだん / nedan / {値段|ねだん} / price
セール / seeru / = / sale
レジ / reji / = / cash register
ふくろ / fukuro / {袋|ふくろ} / bag (plastic / paper)
カード / kaado / = / card
げんきん / genkin / {現金|げんきん} / cash`),
      L('l2', '🧳', 'Travel', 'りょこう', `
りょこう / ryokou / {旅行|りょこう} / trip
ホテル / hoteru / = / hotel
よやく / yoyaku / {予約|よやく} / reservation
きっぷ / kippu / {切符|きっぷ} / ticket
くうこう / kuukou / {空港|くうこう} / airport
パスポート / pasupooto / = / passport
にもつ / nimotsu / {荷物|にもつ} / luggage
おみやげ / omiyage / お{土産|みやげ} / souvenir`),
      L('l3', '🪧', 'Signs', 'あんない', `
いりぐち / iriguchi / {入口|いりぐち} / entrance
でぐち / deguchi / {出口|でぐち} / exit
きんえん / kin-en / {禁煙|きんえん} / no smoking
おす / osu / {押|お}す / push
ひく / hiku / {引|ひ}く / pull
えいぎょうちゅう / eigyouchuu / {営業中|えいぎょうちゅう} / open (business)
じゅんびちゅう / junbichuu / {準備中|じゅんびちゅう} / closed (preparing)
おてあらい / otearai / お{手洗|てあら}い / restroom`)
    ])
  ];
  // u1〜u5 に 絵文字 を つける（記録 に 関係 ない ので あとから 足して よい）
  const IC = { 'u1.l1': 'あ', 'u1.l2': 'さ', 'u1.l3': 'な', 'u1.l4': 'ま', 'u1.l5': 'が', 'u1.l6': 'きゃ', 'u2.l1': 'ア', 'u2.l2': 'サ', 'u2.l3': 'ナ', 'u2.l4': 'マ', 'u2.l5': '☕',
    'u3.l1': '👋', 'u3.l2': '🙏', 'u3.l3': '🤝', 'u3.l4': '🏡', 'u4.l1': '🔢', 'u4.l2': '💯', 'u4.l3': '💴', 'u4.l4': '⏰', 'u5.l1': '🧑', 'u5.l2': '👨‍👩‍👧', 'u5.l3': '🏫' };
  const C = window.CJ_COURSE;
  C.UNITS.forEach(u => u.lessons.forEach(l => { if (!l.ic) l.ic = IC[u.id + '.' + l.id] || ''; }));
  MORE.forEach(u => C.UNITS.push(u));
})();

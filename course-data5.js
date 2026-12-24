/* 📚 コース N4（v134）：u29〜u36。course-data4.js の あと に よむ
   1行 =「ひらがな / ローマ字 / 漢字 の 書き方 / 英語」（course-data4.js と おなじ かたち。「=」は かな と おなじ）
   ユニット・レッスン の id は かえない（記録 が つながらなく なる）。テーマ は 生活 で よく つかう もの（病院・銀行・家事・交通・スマホ・気持ち・旅行・お祝い） */
(function () {
  const C = window.CJ_COURSE; if (!C) return;
  const W = s => s.trim().split('\n').map(line => { const a = line.split(' / ').map(x => x.trim()); return [a[0], a[1], a[2] === '=' ? a[0].replace(/\s+/g, '') : a[2], a.slice(3).join(' / ')]; });
  const U = (id, icon, t, tJa, d, dJa, lessons) => ({ id, icon, t, tJa, d, dJa, lv: 'n4', lessons });
  const L = (id, ic, t, tJa, words) => ({ id, ic, t, tJa, w: W(words) });
  const N4 = [
    U("u29", "🏥", "Hospital & health", "びょういん と たいちょう", "Symptoms, the doctor, medicine and feeling better.", "ぐあい・びょういん・くすり・げんき に なる。", [
      L("l1", "🤒", "Symptoms", "ぐあい の ことば", `
ずつう / zutsuu / {頭痛|ずつう} / headache
せき / seki / {咳|せき} / cough
はなみず / hanamizu / {鼻水|はなみず} / runny nose
のど / nodo / {喉|のど} / throat
はきけ / hakike / {吐|は}き{気|け} / nausea
げり / geri / {下痢|げり} / diarrhea
めまい / memai / = / dizziness
さむけ / samuke / {寒気|さむけ} / chills
けが / kega / {怪我|けが} / injury
やけど / yakedo / {火傷|やけど} / burn (on skin)`),
      L("l2", "🏥", "At the hospital", "びょういん で", `
うけつけ / uketsuke / {受付|うけつけ} / reception desk
ほけんしょう / hokenshou / {保険証|ほけんしょう} / health insurance card
まちあいしつ / machiaishitsu / {待合室|まちあいしつ} / waiting room
しんさつ / shinsatsu / {診察|しんさつ} / medical check by a doctor
かんじゃ / kanja / {患者|かんじゃ} / patient
ちゅうしゃ / chuusha / {注射|ちゅうしゃ} / injection, shot
にゅういん / nyuuin / {入院|にゅういん} / staying in hospital
たいいん / taiin / {退院|たいいん} / leaving hospital
しゅじゅつ / shujutsu / {手術|しゅじゅつ} / surgery
きゅうきゅうしゃ / kyuukyuusha / {救急車|きゅうきゅうしゃ} / ambulance`),
      L("l3", "💊", "Medicine", "くすり", `
やっきょく / yakkyoku / {薬局|やっきょく} / pharmacy
しょほうせん / shohousen / {処方箋|しょほうせん} / prescription
かぜぐすり / kazegusuri / {風邪薬|かぜぐすり} / cold medicine
いたみどめ / itamidome / {痛|いた}み{止|ど}め / painkiller
めぐすり / megusuri / {目薬|めぐすり} / eye drops
ばんそうこう / bansoukou / {絆創膏|ばんそうこう} / adhesive bandage, plaster
マスク / masuku / = / face mask
たいおんけい / taionkei / {体温計|たいおんけい} / thermometer
しょくご / shokugo / {食後|しょくご} / after meals
しょくぜん / shokuzen / {食前|しょくぜん} / before meals`),
      L("l4", "💪", "Feeling better", "たいちょう", `
ぐあい / guai / {具合|ぐあい} / how you feel, condition
ちょうし / choushi / {調子|ちょうし} / condition, shape
なおる / naoru / {治|なお}る / to get better (illness)
ひどい / hidoi / = / terrible, very bad
おだいじに / odaijini / お{大事|だいじ}に / Get well soon / Take care
けんこう / kenkou / {健康|けんこう} / health
うんどう / undou / {運動|うんどう} / exercise
えいよう / eiyou / {栄養|えいよう} / nutrition
すいみん / suimin / {睡眠|すいみん} / sleep
ストレス / sutoresu / = / stress`)
    ]),
    U("u30", "🏦", "Bank & post office", "ぎんこう と ゆうびんきょく", "Money, mail and paperwork in daily life.", "おかね・ゆうびん・てつづき。", [
      L("l1", "🏦", "At the bank", "ぎんこう で", `
こうざ / kouza / {口座|こうざ} / bank account
つうちょう / tsuuchou / {通帳|つうちょう} / bankbook
あずける / azukeru / {預|あず}ける / to deposit, to leave with someone
おろす / orosu / {下|お}ろす / to withdraw (money)
ふりこみ / furikomi / {振込|ふりこみ} / bank transfer
てすうりょう / tesuuryou / {手数料|てすうりょう} / fee, service charge
あんしょうばんごう / anshoubangou / {暗証番号|あんしょうばんごう} / PIN number
はんこ / hanko / = / personal name stamp
りょうがえ / ryougae / {両替|りょうがえ} / money exchange
こぜに / kozeni / {小銭|こぜに} / coins, small change`),
      L("l2", "✉️", "At the post office", "ゆうびんきょく で", `
こづつみ / kozutsumi / {小包|こづつみ} / parcel
そくたつ / sokutatsu / {速達|そくたつ} / express mail
かきとめ / kakitome / {書留|かきとめ} / registered mail
じゅうしょ / juusho / {住所|じゅうしょ} / address
あてさき / atesaki / {宛先|あてさき} / where it goes, recipient
ゆうびんばんごう / yuubinbangou / {郵便番号|ゆうびんばんごう} / postal code
とどく / todoku / {届|とど}く / to arrive, to reach
とどける / todokeru / {届|とど}ける / to deliver, to bring
たくはいびん / takuhaibin / {宅配便|たくはいびん} / home delivery service
さいはいたつ / saihaitatsu / {再配達|さいはいたつ} / redelivery`),
      L("l3", "📝", "Paperwork", "てつづき", `
てつづき / tetsuzuki / {手続|てつづ}き / procedure, paperwork
もうしこむ / moushikomu / {申|もう}し{込|こ}む / to apply, to sign up
しょるい / shorui / {書類|しょるい} / documents
きにゅう / kinyuu / {記入|きにゅう} / filling in (a form)
サイン / sain / = / signature
ていしゅつ / teishutsu / {提出|ていしゅつ} / handing in
しめきり / shimekiri / {締|し}め{切|き}り / deadline
まどぐち / madoguchi / {窓口|まどぐち} / service counter
しやくしょ / shiyakusho / {市役所|しやくしょ} / city hall
ざいりゅうカード / zairyuukaado / {在留|ざいりゅう}カード / residence card`),
      L("l4", "💰", "Money", "おかね", `
はらう / harau / {払|はら}う / to pay
ちょきん / chokin / {貯金|ちょきん} / savings
きゅうりょう / kyuuryou / {給料|きゅうりょう} / salary, pay
やちん / yachin / {家賃|やちん} / rent
せいかつひ / seikatsuhi / {生活費|せいかつひ} / living costs
ぜいきん / zeikin / {税金|ぜいきん} / tax
せつやく / setsuyaku / {節約|せつやく} / saving money, cutting costs
わりかん / warikan / {割|わ}り{勘|かん} / splitting the bill
おごる / ogoru / = / to treat (someone to food)
ポイント / pointo / = / points (shop rewards)`)
    ]),
    U("u31", "🧹", "Housework", "かじ", "Cleaning, laundry, cooking and life at home.", "そうじ・{洗濯|せんたく}・りょうり・いえ の こと。", [
      L("l1", "🧹", "Cleaning", "そうじ", `
そうじ / souji / {掃除|そうじ} / cleaning
ほうき / houki / = / broom
ぞうきん / zoukin / {雑巾|ぞうきん} / cleaning cloth
ほこり / hokori / = / dust
よごれる / yogoreru / {汚|よご}れる / to get dirty
ちらかる / chirakaru / {散|ち}らかる / to be messy
かたづける / katazukeru / {片付|かたづ}ける / to tidy up
ゴミぶくろ / gomibukuro / ゴミ{袋|ぶくろ} / garbage bag
もえるゴミ / moerugomi / {燃|も}えるゴミ / burnable garbage
ぶんべつ / bunbetsu / {分別|ぶんべつ} / sorting garbage`),
      L("l2", "👕", "Laundry", "{洗濯|せんたく}", `
せんたく / sentaku / {洗濯|せんたく} / laundry, washing clothes
せんざい / senzai / {洗剤|せんざい} / detergent
ほす / hosu / {干|ほ}す / to hang out to dry
かわく / kawaku / {乾|かわ}く / to become dry
かわかす / kawakasu / {乾|かわ}かす / to dry (something)
ぬれる / nureru / {濡|ぬ}れる / to get wet
たたむ / tatamu / {畳|たた}む / to fold
ハンガー / hangaa / = / hanger
アイロン / airon / = / iron (for clothes)
しみ / shimi / = / stain`),
      L("l3", "🍳", "Cooking", "りょうり", `
やく / yaku / {焼|や}く / to grill, to bake
にる / niru / {煮|に}る / to simmer, to boil
いためる / itameru / {炒|いた}める / to stir-fry
ゆでる / yuderu / {茹|ゆ}でる / to boil (in water)
むく / muku / = / to peel
まぜる / mazeru / {混|ま}ぜる / to mix
あじ / aji / {味|あじ} / taste, flavor
しお / shio / {塩|しお} / salt
さとう / satou / {砂糖|さとう} / sugar
しょうゆ / shouyu / {醤油|しょうゆ} / soy sauce`),
      L("l4", "🏠", "Around the house", "いえ の こと", `
かじ / kaji / {家事|かじ} / housework
てつだう / tetsudau / {手伝|てつだ}う / to help (with work)
るすばん / rusuban / {留守番|るすばん} / staying home (while others are out)
ひっこし / hikkoshi / {引|ひ}っ{越|こ}し / moving house
かいだん / kaidan / {階段|かいだん} / stairs
ベランダ / beranda / = / balcony
カーテン / kaaten / = / curtain
たたみ / tatami / {畳|たたみ} / tatami mat
おしいれ / oshiire / {押|お}し{入|い}れ / Japanese closet
すいはんき / suihanki / {炊飯器|すいはんき} / rice cooker`)
    ]),
    U("u32", "🚃", "Getting around", "のりもの と こうつう", "Trains, buses, cars and finding your way.", "でんしゃ・バス・くるま・みち。", [
      L("l1", "🚃", "Trains", "でんしゃ", `
ホーム / hoomu / = / platform
かいさつ / kaisatsu / {改札|かいさつ} / ticket gate
のりかえ / norikae / {乗|の}り{換|か}え / changing trains
しんかんせん / shinkansen / {新幹線|しんかんせん} / bullet train
とっきゅう / tokkyuu / {特急|とっきゅう} / limited express
かくえきていしゃ / kakuekiteisha / {各駅停車|かくえきていしゃ} / local train (stops at every station)
まんいん / man'in / {満員|まんいん} / full, packed
ていき / teiki / {定期|ていき} / commuter pass
しはつ / shihatsu / {始発|しはつ} / first train
しゅうでん / shuuden / {終電|しゅうでん} / last train`),
      L("l2", "🚌", "Bus & taxi", "バス と タクシー", `
バスてい / basutei / バス{停|てい} / bus stop
のりば / noriba / {乗|の}り{場|ば} / boarding place
じこくひょう / jikokuhyou / {時刻表|じこくひょう} / timetable
りょうきん / ryoukin / {料金|りょうきん} / fare, fee
うんてんしゅ / untenshu / {運転手|うんてんしゅ} / driver
つぎ / tsugi / {次|つぎ} / next
じゅうたい / juutai / {渋滞|じゅうたい} / traffic jam
おくれる / okureru / {遅|おく}れる / to be late, to be delayed
まにあう / maniau / {間|ま}に{合|あ}う / to be in time
ちこく / chikoku / {遅刻|ちこく} / being late (for school, work)`),
      L("l3", "🚗", "Car & road", "くるま と みち", `
うんてん / unten / {運転|うんてん} / driving
めんきょ / menkyo / {免許|めんきょ} / license
ちゅうしゃじょう / chuushajou / {駐車場|ちゅうしゃじょう} / parking lot
ガソリン / gasorin / = / gasoline, petrol
どうろ / douro / {道路|どうろ} / road
こうそくどうろ / kousokudouro / {高速道路|こうそくどうろ} / expressway, highway
じこ / jiko / {事故|じこ} / accident
とめる / tomeru / {止|と}める / to stop, to park
スピード / supiido / = / speed
ヘルメット / herumetto / = / helmet`),
      L("l4", "🧭", "Finding the way", "みち を さがす", `
まよう / mayou / {迷|まよ}う / to get lost
わたる / wataru / {渡|わた}る / to cross (a road)
とおる / tooru / {通|とお}る / to go through, to pass
ほどう / hodou / {歩道|ほどう} / sidewalk
おうだんほどう / oudanhodou / {横断歩道|おうだんほどう} / crosswalk
つきあたり / tsukiatari / {突|つ}き{当|あ}たり / end of the street
ひがし / higashi / {東|ひがし} / east
にし / nishi / {西|にし} / west
みなみ / minami / {南|みなみ} / south
きた / kita / {北|きた} / north`)
    ]),
    U("u33", "📱", "Phone & internet", "スマホ と ネット", "Your phone, messages, the internet and gadgets.", "スマホ・メッセージ・ネット・でんき の もの。", [
      L("l1", "📱", "Smartphone", "スマホ", `
スマホ / sumaho / = / smartphone
アプリ / apuri / = / app
がめん / gamen / {画面|がめん} / screen
でんげん / dengen / {電源|でんげん} / power (on/off)
じゅうでん / juuden / {充電|じゅうでん} / charging (a battery)
じゅうでんき / juudenki / {充電器|じゅうでんき} / charger
イヤホン / iyahon / = / earphones
せってい / settei / {設定|せってい} / settings
パスワード / pasuwaado / = / password
アップデート / appudeeto / = / update`),
      L("l2", "💬", "Messages", "メッセージ", `
メッセージ / messeeji / = / message
へんじ / henji / {返事|へんじ} / reply
きどく / kidoku / {既読|きどく} / "read" (message was seen)
スタンプ / sutanpu / = / sticker (in chat apps)
つうわ / tsuuwa / {通話|つうわ} / phone call
ビデオつうわ / bideotsuuwa / ビデオ{通話|つうわ} / video call
グループ / guruupu / = / group
とうこう / toukou / {投稿|とうこう} / post (on social media)
フォロー / foroo / = / follow
ブロック / burokku / = / block`),
      L("l3", "🌐", "The internet", "ネット", `
ネット / netto / = / the internet
サイト / saito / = / website
けんさく / kensaku / {検索|けんさく} / search
ダウンロード / daunroodo / = / download
ログイン / roguin / = / log in
アカウント / akaunto / = / account
とうろく / touroku / {登録|とうろく} / registration, signing up
ワイファイ / waifai / = / Wi-Fi
つながる / tsunagaru / = / to connect
オンライン / onrain / = / online`),
      L("l4", "🎧", "Gadgets", "でんき の もの", `
キーボード / kiiboodo / = / keyboard
マウス / mausu / = / mouse (computer)
プリンター / purintaa / = / printer
スピーカー / supiikaa / = / speaker
ヘッドホン / heddohon / = / headphones
でんち / denchi / {電池|でんち} / battery
コンセント / konsento / = / power outlet
リモコン / rimokon / = / remote control
こわれる / kowareru / {壊|こわ}れる / to break (stop working)
なおす / naosu / {直|なお}す / to fix, to repair`)
    ]),
    U("u34", "💗", "Feelings 2", "きもち 2", "Happy, worried, missing someone and how you are.", "しあわせ・しんぱい・あいたい・ようす。", [
      L("l1", "😊", "Good feelings", "いい きもち", `
しあわせ / shiawase / {幸|しあわ}せ / happy (deep happiness)
あんしん / anshin / {安心|あんしん} / relief, feeling safe
ほっと する / hotto suru / = / to feel relieved
わくわく する / wakuwaku suru / = / to be excited
どきどき する / dokidoki suru / = / heart pounding (nervous or excited)
たのしみ / tanoshimi / {楽|たの}しみ / looking forward to
かんどう / kandou / {感動|かんどう} / being moved, touched
まんぞく / manzoku / {満足|まんぞく} / satisfied
なつかしい / natsukashii / {懐|なつ}かしい / nostalgic, brings back memories
おもいで / omoide / {思|おも}い{出|で} / memory (of good times)`),
      L("l2", "😟", "Hard feelings", "つらい きもち", `
しんぱい / shinpai / {心配|しんぱい} / worry
ふあん / fuan / {不安|ふあん} / uneasy, anxious
きんちょう / kinchou / {緊張|きんちょう} / nervous, tense
ざんねん / zannen / {残念|ざんねん} / too bad, disappointing
くやしい / kuyashii / {悔|くや}しい / frustrated (after losing or failing)
がっかり する / gakkari suru / = / to be disappointed
いらいら する / iraira suru / = / to be annoyed
おこる / okoru / {怒|おこ}る / to get angry
つらい / tsurai / {辛|つら}い / hard, painful
ショック / shokku / = / shock`),
      L("l3", "🤝", "Feelings toward people", "ひと への きもち", `
あいたい / aitai / {会|あ}いたい / I want to see you, I miss you
きに なる / kini naru / {気|き}になる / to be on your mind, to be curious
かんしゃ / kansha / {感謝|かんしゃ} / thankfulness
そんけい / sonkei / {尊敬|そんけい} / respect
うらやましい / urayamashii / = / jealous (in a light way), envious
なかよし / nakayoshi / {仲良|なかよ}し / good friends
けんか / kenka / = / fight, argument
なかなおり / nakanaori / {仲直|なかなお}り / making up after a fight
あやまる / ayamaru / {謝|あやま}る / to apologize
ゆるす / yurusu / {許|ゆる}す / to forgive`),
      L("l4", "🙂", "How you are", "ようす", `
がんばる / ganbaru / {頑張|がんば}る / to do your best
なれる / nareru / {慣|な}れる / to get used to
あきる / akiru / {飽|あ}きる / to get bored of
たいくつ / taikutsu / {退屈|たいくつ} / boring, bored
がまん / gaman / {我慢|がまん} / putting up with
あきらめる / akirameru / {諦|あきら}める / to give up
なやむ / nayamu / {悩|なや}む / to worry about, to be troubled
おちつく / ochitsuku / {落|お}ち{着|つ}く / to calm down
おどろく / odoroku / {驚|おどろ}く / to be surprised
びっくり する / bikkuri suru / = / to be surprised (casual)`)
    ]),
    U("u35", "🧳", "Travel 2", "りょこう 2", "Packing, hotels, flights and sightseeing.", "じゅんび・ホテル・ひこうき・かんこう。", [
      L("l1", "🧳", "Packing", "じゅんび", `
じゅんび / junbi / {準備|じゅんび} / preparation, getting ready
つめる / tsumeru / {詰|つ}める / to pack (into a bag)
スーツケース / suutsukeesu / = / suitcase
リュック / ryukku / = / backpack
きがえ / kigae / {着替|きが}え / change of clothes
したぎ / shitagi / {下着|したぎ} / underwear
けしょうひん / keshouhin / {化粧品|けしょうひん} / cosmetics, makeup
ひやけどめ / hiyakedome / {日焼|ひや}け{止|ど}め / sunscreen
ガイドブック / gaidobukku / = / guidebook
わすれもの / wasuremono / {忘|わす}れ{物|もの} / something left behind`),
      L("l2", "🏨", "At the hotel", "ホテル で", `
とまる / tomaru / {泊|と}まる / to stay (the night)
いっぱく / ippaku / {一泊|いっぱく} / one night (stay)
チェックイン / chekkuin / = / check-in
チェックアウト / chekkuauto / = / check-out
フロント / furonto / = / front desk
へやばんごう / heyabangou / {部屋番号|へやばんごう} / room number
ちょうしょく / choushoku / {朝食|ちょうしょく} / breakfast (at a hotel)
りょかん / ryokan / {旅館|りょかん} / Japanese-style inn
おんせん / onsen / {温泉|おんせん} / hot spring
ゆかた / yukata / {浴衣|ゆかた} / light summer kimono`),
      L("l3", "✈️", "Flights & tickets", "ひこうき と きっぷ", `
びん / bin / {便|びん} / flight (number)
ゲート / geeto / = / gate
しゅっぱつ / shuppatsu / {出発|しゅっぱつ} / departure
とうちゃく / touchaku / {到着|とうちゃく} / arrival
ざせき / zaseki / {座席|ざせき} / seat
まどがわ / madogawa / {窓側|まどがわ} / window side
つうろがわ / tsuurogawa / {通路側|つうろがわ} / aisle side
かたみち / katamichi / {片道|かたみち} / one way
おうふく / oufuku / {往復|おうふく} / round trip
てにもつ / tenimotsu / {手荷物|てにもつ} / carry-on bag`),
      L("l4", "🗺️", "Sightseeing", "かんこう", `
かんこう / kankou / {観光|かんこう} / sightseeing
かんこうち / kankouchi / {観光地|かんこうち} / tourist spot
めいしょ / meisho / {名所|めいしょ} / famous place
けしき / keshiki / {景色|けしき} / view, scenery
じんじゃ / jinja / {神社|じんじゃ} / shrine
おてら / otera / お{寺|てら} / temple
おしろ / oshiro / お{城|しろ} / castle
ツアー / tsuaa / = / tour
あんない / annai / {案内|あんない} / guiding, information
にゅうじょうりょう / nyuujouryou / {入場料|にゅうじょうりょう} / entrance fee`)
    ]),
    U("u36", "🎉", "Celebrations", "おいわい と あつまり", "Parties, get-togethers, festivals and gifts.", "パーティー・のみかい・まつり・おくりもの。", [
      L("l1", "🎂", "Celebrations", "おいわい", `
おいわい / oiwai / お{祝|いわ}い / celebration
おめでとう / omedetou / = / congratulations
パーティー / paatii / = / party
かんぱい / kanpai / {乾杯|かんぱい} / cheers! (toast)
プレゼント / purezento / = / present
ろうそく / rousoku / = / candle
はなたば / hanataba / {花束|はなたば} / bouquet
きねんび / kinenbi / {記念日|きねんび} / anniversary
けっこんしき / kekkonshiki / {結婚式|けっこんしき} / wedding
そつぎょう / sotsugyou / {卒業|そつぎょう} / graduation`),
      L("l2", "🍻", "Get-togethers", "あつまり", `
あつまる / atsumaru / {集|あつ}まる / to get together
さそう / sasou / {誘|さそ}う / to invite (someone to go)
しょうたい / shoutai / {招待|しょうたい} / invitation
さんか / sanka / {参加|さんか} / taking part
ことわる / kotowaru / {断|ことわ}る / to say no, to decline
のみかい / nomikai / {飲|の}み{会|かい} / drinking party
かんげいかい / kangeikai / {歓迎会|かんげいかい} / welcome party
そうべつかい / soubetsukai / {送別会|そうべつかい} / farewell party
ぼうねんかい / bounenkai / {忘年会|ぼうねんかい} / year-end party
ひさしぶり / hisashiburi / {久|ひさ}しぶり / long time no see`),
      L("l3", "🎆", "Festivals & seasons", "まつり と きせつ", `
まつり / matsuri / {祭|まつ}り / festival
はなび / hanabi / {花火|はなび} / fireworks
やたい / yatai / {屋台|やたい} / food stall
ぼんおどり / bon'odori / {盆踊|ぼんおど}り / Bon dance (summer festival dance)
おはなみ / ohanami / お{花見|はなみ} / cherry blossom viewing
ハロウィン / harowin / = / Halloween
クリスマス / kurisumasu / = / Christmas
イルミネーション / irumineeshon / = / light-up, winter lights
おおみそか / oomisoka / {大晦日|おおみそか} / New Year's Eve
はつもうで / hatsumoude / {初詣|はつもうで} / first shrine visit of the year`),
      L("l4", "🎁", "Gifts", "おくりもの", `
おくりもの / okurimono / {贈|おく}り{物|もの} / gift
えらぶ / erabu / {選|えら}ぶ / to choose
つつむ / tsutsumu / {包|つつ}む / to wrap
よろこぶ / yorokobu / {喜|よろこ}ぶ / to be happy (about), to be glad
おれい / orei / お{礼|れい} / thanks, thank-you gift
おかえし / okaeshi / お{返|かえ}し / return gift
おとしだま / otoshidama / お{年玉|としだま} / New Year's money (for kids)
ねんがじょう / nengajou / {年賀状|ねんがじょう} / New Year's card
よぶ / yobu / {呼|よ}ぶ / to call, to invite
しょうかい / shoukai / {紹介|しょうかい} / introduction (introducing someone)`)
    ])
  ];
  N4.forEach(u => C.UNITS.push(u));
  // 🎯 できること（stats.html#can）
  if (C.CANDO) C.CANDO.push(
    ['u29', '🏥', 'Explain how you feel at a hospital', 'びょういん で ぐあい を つたえられる'],
    ['u30', '🏦', 'Use a bank and send a parcel', 'ぎんこう や ゆうびんきょく を つかえる'],
    ['u32', '🚃', 'Take trains and buses on your own', 'ひとり で でんしゃ や バス に のれる'],
    ['u34', '💗', 'Talk about your feelings', 'じぶん の きもち を いえる'],
    ['u35', '🧳', 'Check in at a hotel and go sightseeing', 'ホテル の チェックイン と かんこう が できる']);
  // 🖼️ 絵（キー は 英語。すでに ある もの は そのまま）
  const P = {"headache": "🤕", "cough": "😷", "runny nose": "🤧", "throat": "🗣️", "nausea": "🤢", "dizziness": "😵‍💫", "chills": "🥶", "injury": "🩹", "burn (on skin)": "🔥", "reception desk": "🛎️", "health insurance card": "💳", "waiting room": "🪑", "medical check by a doctor": "🩺", "patient": "🛌", "injection, shot": "💉", "staying in hospital": "🏥", "leaving hospital": "👋", "surgery": "🩻", "ambulance": "🚑", "pharmacy": "💊", "prescription": "📄", "cold medicine": "💊", "painkiller": "💊", "eye drops": "👁️", "adhesive bandage, plaster": "🩹", "face mask": "😷", "thermometer": "🌡️", "after meals": "🍽️", "before meals": "🍽️", "Get well soon / Take care": "💐", "health": "💪", "exercise": "🏃", "nutrition": "🥗", "sleep": "😴", "stress": "😫", "terrible, very bad": "😖", "bank account": "🏦", "bankbook": "📒", "to deposit, to leave with someone": "📥", "to withdraw (money)": "🏧", "bank transfer": "💸", "fee, service charge": "🧾", "PIN number": "🔢", "personal name stamp": "🔴", "money exchange": "💱", "coins, small change": "🪙", "parcel": "📦", "express mail": "⚡", "registered mail": "✉️", "address": "🏠", "where it goes, recipient": "📮", "postal code": "〒", "to arrive, to reach": "📬", "to deliver, to bring": "🚚", "home delivery service": "🚚", "redelivery": "🔁", "procedure, paperwork": "🗂️", "to apply, to sign up": "✍️", "documents": "📑", "filling in (a form)": "🖊️", "signature": "✍️", "handing in": "📤", "deadline": "⏰", "service counter": "🪟", "city hall": "🏛️", "residence card": "🪪", "to pay": "💴", "savings": "🐷", "salary, pay": "💰", "rent": "🏠", "living costs": "🛒", "tax": "🧾", "saving money, cutting costs": "🐷", "splitting the bill": "➗", "to treat (someone to food)": "🍻", "points (shop rewards)": "🎯", "cleaning": "🧹", "broom": "🧹", "cleaning cloth": "🧽", "dust": "💨", "to get dirty": "🫠", "to be messy": "🌀", "to tidy up": "📦", "garbage bag": "🗑️", "burnable garbage": "🔥", "sorting garbage": "♻️", "laundry, washing clothes": "🧺", "detergent": "🧴", "to hang out to dry": "👕", "to become dry": "☀️", "to dry (something)": "💨", "to get wet": "💧", "to fold": "👚", "hanger": "🪝", "iron (for clothes)": "🔌", "stain": "🟤", "to grill, to bake": "🍖", "to simmer, to boil": "🍲", "to stir-fry": "🥘", "to boil (in water)": "🥚", "to peel": "🍊", "to mix": "🥣", "taste, flavor": "😋", "salt": "🧂", "sugar": "🍬", "soy sauce": "🫙", "housework": "🏠", "to help (with work)": "🤝", "staying home (while others are out)": "🏡", "moving house": "📦", "stairs": "🪜", "balcony": "🌇", "curtain": "🪟", "tatami mat": "🟩", "Japanese closet": "🚪", "rice cooker": "🍚", "platform": "🚉", "ticket gate": "🎫", "changing trains": "🔀", "bullet train": "🚄", "limited express": "🚅", "local train (stops at every station)": "🚃", "full, packed": "👥", "commuter pass": "💳", "first train": "🌅", "last train": "🌙", "bus stop": "🚏", "boarding place": "🚕", "timetable": "🕒", "fare, fee": "💴", "driver": "🧑‍✈️", "next": "➡️", "traffic jam": "🚗", "to be late, to be delayed": "⏳", "to be in time": "⏱️", "being late (for school, work)": "🏃", "driving": "🚗", "license": "🪪", "parking lot": "🅿️", "gasoline, petrol": "⛽", "road": "🛣️", "expressway, highway": "🛣️", "accident": "💥", "to stop, to park": "🛑", "speed": "💨", "helmet": "⛑️", "to get lost": "🤷", "to cross (a road)": "🚶", "to go through, to pass": "🚶", "sidewalk": "🚶", "crosswalk": "🚸", "end of the street": "🧱", "east": "➡️", "west": "⬅️", "south": "⬇️", "north": "⬆️", "smartphone": "📱", "app": "📲", "screen": "📱", "power (on/off)": "🔌", "charging (a battery)": "🔋", "charger": "🔌", "earphones": "🎧", "settings": "⚙️", "password": "🔑", "update": "🔄", "message": "💬", "reply": "↩️", "\"read\" (message was seen)": "👀", "sticker (in chat apps)": "🐻", "phone call": "📞", "video call": "📹", "group": "👥", "post (on social media)": "📸", "follow": "➕", "block": "🚫", "the internet": "🌐", "website": "🌐", "search": "🔍", "download": "⬇️", "log in": "🔓", "account": "👤", "registration, signing up": "📝", "Wi-Fi": "📶", "to connect": "🔗", "online": "🟢", "keyboard": "⌨️", "mouse (computer)": "🖱️", "printer": "🖨️", "speaker": "🔊", "headphones": "🎧", "battery": "🔋", "power outlet": "🔌", "remote control": "📺", "to break (stop working)": "💔", "to fix, to repair": "🔧", "happy (deep happiness)": "🥰", "relief, feeling safe": "😌", "to feel relieved": "😮‍💨", "to be excited": "🤩", "heart pounding (nervous or excited)": "💓", "looking forward to": "🎁", "being moved, touched": "🥹", "satisfied": "😊", "nostalgic, brings back memories": "📷", "memory (of good times)": "📸", "worry": "😟", "uneasy, anxious": "😰", "nervous, tense": "😬", "too bad, disappointing": "😞", "frustrated (after losing or failing)": "😣", "to be disappointed": "😔", "to be annoyed": "😤", "to get angry": "😠", "hard, painful": "😢", "shock": "😱", "I want to see you, I miss you": "🥺", "to be on your mind, to be curious": "🤔", "thankfulness": "🙏", "respect": "👏", "jealous (in a light way), envious": "😒", "good friends": "🧑‍🤝‍🧑", "fight, argument": "💢", "making up after a fight": "🤝", "to apologize": "🙇", "to forgive": "🕊️", "to do your best": "💪", "to get used to": "👍", "to get bored of": "🥱", "boring, bored": "😑", "putting up with": "😖", "to give up": "🏳️", "to worry about, to be troubled": "😩", "to calm down": "🍵", "to be surprised": "😲", "to be surprised (casual)": "😳", "preparation, getting ready": "📋", "to pack (into a bag)": "🎒", "suitcase": "🧳", "backpack": "🎒", "change of clothes": "👕", "underwear": "🩲", "cosmetics, makeup": "💄", "sunscreen": "🧴", "guidebook": "📖", "something left behind": "❗", "to stay (the night)": "🛏️", "one night (stay)": "🌙", "check-in": "🛎️", "check-out": "🚪", "front desk": "🛎️", "room number": "🔢", "breakfast (at a hotel)": "🍳", "Japanese-style inn": "🏯", "hot spring": "♨️", "light summer kimono": "👘", "flight (number)": "✈️", "gate": "🚪", "departure": "🛫", "arrival": "🛬", "seat": "💺", "window side": "🪟", "aisle side": "🚶", "one way": "➡️", "round trip": "🔁", "carry-on bag": "👜", "sightseeing": "📸", "tourist spot": "🗺️", "famous place": "⭐", "view, scenery": "🏞️", "shrine": "⛩️", "temple": "🛕", "castle": "🏯", "tour": "🚌", "guiding, information": "ℹ️", "entrance fee": "🎟️", "celebration": "🎉", "congratulations": "🎊", "party": "🥳", "cheers! (toast)": "🥂", "present": "🎁", "candle": "🕯️", "bouquet": "💐", "anniversary": "💝", "wedding": "💒", "graduation": "🎓", "to get together": "👥", "to invite (someone to go)": "🙋", "invitation": "💌", "taking part": "✋", "to say no, to decline": "🙅", "drinking party": "🍻", "welcome party": "🎈", "farewell party": "👋", "year-end party": "🍶", "long time no see": "👋", "festival": "🏮", "fireworks": "🎆", "food stall": "🍢", "Bon dance (summer festival dance)": "💃", "cherry blossom viewing": "🌸", "Halloween": "🎃", "Christmas": "🎄", "light-up, winter lights": "✨", "New Year's Eve": "🔔", "first shrine visit of the year": "⛩️", "gift": "🎁", "to choose": "👉", "to wrap": "🎀", "to be happy (about), to be glad": "😄", "thanks, thank-you gift": "🙏", "return gift": "🎁", "New Year's money (for kids)": "🧧", "New Year's card": "🎍", "to call, to invite": "📣", "introduction (introducing someone)": "🤝"};
  C.PIC = C.PIC || {}; Object.keys(P).forEach(k => { if (!C.PIC[k]) C.PIC[k] = P[k]; });
})();

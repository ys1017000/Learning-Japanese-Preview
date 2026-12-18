/* 🗣️ スピーキング の ユニット の つづき（v128）：N4（s11〜s15）と N3（s16〜s20）。speak-data.js の あと に よむ
   1行 =「ていねい / ふつう（= は おなじ） / 英語」。ユニット・レッスン の id は かえない（記録 が つながらなく なる） */
(function () {
  const SP = window.CJ_SPEAK; if (!SP) return;
  const S = s => s.trim().split('\n').map(line => {
    const a = line.split(' / ').map(x => x.trim());
    return { p: a[0], c: a[1] === '=' ? null : a[1], en: a.slice(2).join(' / ') };
  });
  const U = (id, lv, icon, t, tJa, d, dJa, lessons) => ({ id, icon, t, tJa, d, dJa, lv, lessons });
  const L = (id, ic, t, tJa, lines) => ({ id, ic, t, tJa, s: S(lines) });

  const MORE = [
    // ---------- N4 ----------
    U('s11', 'n4', '🏢', 'At work', 'しごと・バイト', 'Ask permission, report, and talk with coworkers.', 'きょか を もらう・ほうこく・しごと の ひと と はなす。', [
      L('l1', '🙋', 'May I…?', '〜ても いい？', `
{窓|まど} を {開|あ}けて も いい です か / {窓|まど} {開|あ}けて も いい？ / May I open the window?
ここ に {座|すわ}って も いい です か / ここ {座|すわ}って も いい？ / May I sit here?
{少|すこ}し {休|やす}んで も いい です か / ちょっと {休|やす}んで も いい？ / May I take a short break?
{明日|あした} は {休|やす}ませて ください / = / Please let me take tomorrow off.
{写真|しゃしん} を {撮|と}って も いい です か / {写真|しゃしん} {撮|と}って も いい？ / May I take a photo?`),
      L('l2', '📋', 'Reporting', 'ほうこく', `
{資料|しりょう} が できました / {資料|しりょう} できた よ / The documents are ready.
{会議|かいぎ} は {三時|さんじ} から です / {会議|かいぎ} は {三時|さんじ} から だよ / The meeting is from three.
{田中|たなか}さん に {伝|つた}えて おきます / {田中|たなか}さん に {言|い}って おく ね / I'll let Mr. Tanaka know.
もう {一度|いちど} {説明|せつめい}して いただけます か / もう {一回|いっかい} {説明|せつめい}して くれる？ / Could you explain once more?
すみません、まだ {終|お}わって いません / ごめん、まだ {終|お}わって ない / Sorry, I haven't finished yet.`),
      L('l3', '🍻', 'With coworkers', 'しごと の あと', `
{今日|きょう} は {忙|いそが}しかった です ね / {今日|きょう} {忙|いそが}しかった ね / Today was busy, wasn't it.
{明日|あした} も {早|はや}い ん です / {明日|あした} も {早|はや}い ん だ / I have an early start tomorrow too.
{飲|の}みに {行|い}きません か / {飲|の}みに {行|い}かない？ / Want to go for a drink?
{今日|きょう} は {帰|かえ}らなければ なりません / {今日|きょう} は {帰|かえ}らなきゃ / I have to go home today.
また {誘|さそ}って ください / また {誘|さそ}って ね / Please invite me again.`)
    ]),
    U('s12', 'n4', '📱', 'Phone & messages', 'でんわ・メッセージ', 'Call a shop, leave a message, and reply to friends.', 'おみせ に でんわ・でんごん・ともだち への へんじ。', [
      L('l1', '☎️', 'Calling', 'でんわ を かける', `
もしもし、アンナ です / もしもし、アンナ だけど / Hello, this is Anna.
{予約|よやく} を したい ん です が / = / I'd like to make a reservation.
{七時|しちじ} に {二人|ふたり} で おねがいします / = / Two people at seven, please.
すみません、よく {聞|き}こえません / ごめん、よく {聞|き}こえない / Sorry, I can't hear you well.
また あとで かけ{直|なお}します / また あとで かけ{直|なお}す ね / I'll call back later.`),
      L('l2', '💬', 'Messages', 'メッセージ', `
{今|いま} {電話|でんわ} して も いい です か / {今|いま} {電話|でんわ} して いい？ / Can I call you now?
{返事|へんじ} が {遅|おそ}く なって すみません / {返事|へんじ} {遅|おそ}く なって ごめん / Sorry for the late reply.
{写真|しゃしん} を {送|おく}ります ね / {写真|しゃしん} {送|おく}る ね / I'll send you the photos.
{着|つ}いたら {教|おし}えて ください / {着|つ}いたら {教|おし}えて / Let me know when you arrive.
{明日|あした} の {予定|よてい}、{決|き}まりました か / {明日|あした} の {予定|よてい} {決|き}まった？ / Have you decided on tomorrow's plan?`),
      L('l3', '📝', 'Changing plans', 'よてい を かえる', `
{少|すこ}し {遅|おく}れそう です / ちょっと {遅|おく}れそう / I might be a little late.
{時間|じかん} を {変|か}えて も いい です か / {時間|じかん} {変|か}えて も いい？ / Can we change the time?
{急|きゅう}に {行|い}けなく なりました / {急|きゅう}に {行|い}けなく なった / Suddenly I can't go.
{来週|らいしゅう} に しません か / {来週|らいしゅう} に しない？ / How about next week instead?
{大丈夫|だいじょうぶ} です、{気|き}に しないで ください / {大丈夫|だいじょうぶ}、{気|き}に しないで / It's fine, don't worry about it.`)
    ]),
    U('s13', 'n4', '🏥', 'Clinic & pharmacy', 'びょういん・くすりや', 'Explain how you feel and understand the doctor.', 'ぐあい を せつめい して、おいしゃさん の はなし を わかる。', [
      L('l1', '🩺', 'At the clinic', 'びょういん', `
{初|はじ}めて {来|き}ました / = / This is my first visit.
{保険証|ほけんしょう} を {持|も}って います / = / I have my health insurance card.
{昨日|きのう} から {喉|のど} が {痛|いた}い です / {昨日|きのう} から {喉|のど} が {痛|いた}い / My throat has hurt since yesterday.
{熱|ねつ} が {三十八度|さんじゅうはちど} あります / {熱|ねつ} が {三十八度|さんじゅうはちど} ある / I have a fever of 38 degrees.
{咳|せき} が {止|と}まりません / {咳|せき} が {止|と}まらない / My cough won't stop.`),
      L('l2', '💊', 'At the pharmacy', 'くすりや', `
この {薬|くすり} は いつ {飲|の}めば いい です か / この {薬|くすり}、いつ {飲|の}めば いい？ / When should I take this medicine?
{食後|しょくご} に {飲|の}んで ください / = / Please take it after meals.
{眠|ねむ}く なります か / {眠|ねむ}く なる？ / Will it make me sleepy?
アレルギー が あります / アレルギー が ある / I have an allergy.
{一日|いちにち} {三回|さんかい} です ね / {一日|いちにち} {三回|さんかい} だね / Three times a day, right?`),
      L('l3', '🛌', 'Getting better', 'よく なる', `
だいぶ よく なりました / だいぶ よく なった / I'm much better now.
まだ ちょっと だるい です / まだ ちょっと だるい / I still feel a bit sluggish.
{病院|びょういん} に {行|い}った ほう が いい です よ / {病院|びょういん} {行|い}った ほう が いい よ / You should go to the hospital.
{早|はや}く よく なると いい です ね / {早|はや}く よく なると いい ね / I hope you get better soon.
{心配|しんぱい}して くれて ありがとう ございます / {心配|しんぱい}して くれて ありがとう / Thanks for worrying about me.`)
    ]),
    U('s14', 'n4', '🏠', 'Home & neighbors', 'いえ・きんじょ', 'Rules at home, garbage days, and talking with neighbors.', 'いえ の ルール・ゴミ の 日・きんじょ の ひと と はなす。', [
      L('l1', '🗑️', 'Rules', 'ルール', `
{燃|も}える ゴミ は {何曜日|なんようび} です か / {燃|も}える ゴミ って {何曜日|なんようび}？ / Which day is burnable garbage?
ゴミ は {朝|あさ} {出|だ}さなければ なりません / ゴミ は {朝|あさ} {出|だ}さなきゃ だめ / You have to put out the garbage in the morning.
ここ で タバコ を {吸|す}って は いけません / ここ で タバコ {吸|す}っちゃ だめ / You can't smoke here.
{夜|よる} は {静|しず}か に して ください / {夜|よる} は {静|しず}か に して ね / Please be quiet at night.
{靴|くつ} を {脱|ぬ}いで ください / {靴|くつ} {脱|ぬ}いで ね / Please take off your shoes.`),
      L('l2', '👋', 'Neighbors', 'きんじょ の ひと', `
{隣|となり} に {引|ひ}っ{越|こ}して {来|き}ました / {隣|となり} に {引|ひ}っ{越|こ}して {来|き}た よ / I just moved in next door.
これ、つまらない もの です が / = / This is just a small gift.
{何|なに}か {困|こま}ったら {言|い}って ください / {何|なに}か {困|こま}ったら {言|い}って ね / If you have any trouble, let me know.
{荷物|にもつ} を {預|あず}かって いただけます か / {荷物|にもつ} {預|あず}かって もらえる？ / Could you keep my package for me?
いつも お{世話|せわ} に なって います / = / Thank you for always helping me.`),
      L('l3', '🧹', 'Housework', 'かじ', `
{洗濯|せんたく} を しなければ なりません / {洗濯|せんたく} しなきゃ / I have to do the laundry.
{部屋|へや} を {片付|かたづ}けました / {部屋|へや} {片付|かたづ}けた / I tidied up my room.
{晩|ばん}ご{飯|はん} は {私|わたし} が {作|つく}ります / {晩|ばん}ご{飯|はん} は {私|わたし} が {作|つく}る ね / I'll make dinner.
{電気|でんき} を {消|け}して ください / {電気|でんき} {消|け}して / Please turn off the light.
{窓|まど} が {開|あ}いて います よ / {窓|まど} {開|あ}いてる よ / The window is open.`)
    ]),
    U('s15', 'n4', '🎁', 'Giving & favors', 'あげる・もらう', 'Give and receive things, ask for help, and say thanks.', 'あげる・もらう・たのむ・おれい。', [
      L('l1', '🎀', 'Gifts', 'プレゼント', `
これ、{誕生日|たんじょうび} プレゼント です / これ、{誕生日|たんじょうび} プレゼント / This is a birthday present.
{気|き}に {入|い}って もらえる と うれしい です / {気|き}に {入|い}って くれる と うれしい な / I hope you like it.
{友|とも}だち に {花|はな} を もらいました / {友|とも}だち に {花|はな} もらった / I got flowers from a friend.
{母|はは} に マフラー を あげました / お{母|かあ}さん に マフラー あげた / I gave my mom a scarf.
わあ、ありがとう ございます / わあ、ありがとう！ / Wow, thank you!`),
      L('l2', '🙏', 'Asking for help', 'たのむ', `
ちょっと {手伝|てつだ}って もらえません か / ちょっと {手伝|てつだ}って くれない？ / Could you help me a bit?
{日本語|にほんご} を {教|おし}えて くれません か / {日本語|にほんご} {教|おし}えて くれる？ / Will you teach me Japanese?
ペン を {貸|か}して いただけます か / ペン {貸|か}して くれる？ / Could you lend me a pen?
{写真|しゃしん} を {撮|と}って もらえます か / {写真|しゃしん} {撮|と}って もらえる？ / Could you take a photo for me?
{駅|えき} まで {送|おく}って くれて ありがとう ございます / {駅|えき} まで {送|おく}って くれて ありがとう / Thanks for taking me to the station.`),
      L('l3', '🤲', 'Offering', 'してあげる', `
{荷物|にもつ}、{持|も}ちましょう か / {荷物|にもつ} {持|も}とう か？ / Shall I carry your bag?
{私|わたし} が やります よ / {私|わたし} が やる よ / I'll do it.
{何|なに}か {手伝|てつだ}う こと は あります か / {何|なに}か {手伝|てつだ}う こと ある？ / Is there anything I can help with?
よかったら どうぞ / よかったら どうぞ / Please, if you'd like.
{遠慮|えんりょ}しないで ください / {遠慮|えんりょ}しないで ね / Don't hold back.`)
    ]),
    // ---------- N3 ----------
    U('s16', 'n3', '💬', 'Opinions', 'いけん', 'Say what you think, agree, and disagree softly.', 'じぶん の かんがえ を いう・さんせい・やわらかく はんたい。', [
      L('l1', '🤔', 'I think…', '〜と おもう', `
{私|わたし} は いい と {思|おも}います / {私|わたし} は いい と {思|おも}う / I think it's good.
それ は ちょっと {違|ちが}う と {思|おも}います / それ は ちょっと {違|ちが}う と {思|おも}う / I think that's a little different.
たぶん {間|ま}に {合|あ}う と {思|おも}います / たぶん {間|ま}に {合|あ}う と {思|おも}う / I think we'll probably make it in time.
{個人的|こじんてき}に は こっち の ほう が {好|す}き です / {個人的|こじんてき}に は こっち の ほう が {好|す}き / Personally, I like this one better.
どう {思|おも}います か / どう {思|おも}う？ / What do you think?`),
      L('l2', '🙆', 'Agreeing', 'さんせい', `
たしかに そう です ね / たしかに そう だね / That's true.
{私|わたし} も そう {思|おも}って いました / {私|わたし} も そう {思|おも}ってた / I was thinking the same.
なるほど、よく わかりました / なるほど、よく わかった / I see, that makes sense.
それ は いい アイデア です ね / それ いい アイデア だね / That's a good idea.
{言|い}われて みれば そう です ね / {言|い}われて みれば そう だね / Now that you mention it, that's right.`),
      L('l3', '🤏', 'Soft disagreeing', 'やわらかく はんたい', `
うーん、それ は どう でしょう / うーん、それ は どう かな / Hmm, I'm not so sure about that.
{気持|きも}ち は わかります が… / {気持|きも}ち は わかる けど… / I understand how you feel, but…
もう {少|すこ}し {考|かんが}えて も いい です か / もう ちょっと {考|かんが}えて も いい？ / Can I think about it a bit more?
{別|べつ}の {方法|ほうほう} も ある ん じゃない でしょう か / {別|べつ}の {方法|ほうほう} も ある ん じゃない？ / Isn't there another way too?
そう いう {考|かんが}え {方|かた} も あります ね / そう いう {考|かんが}え {方|かた} も ある ね / That's one way to look at it.`)
    ]),
    U('s17', 'n3', '🙇', 'Polite requests', 'ていねい な おねがい', 'Ask politely, and turn things down without hurting anyone.', 'ていねい に たのむ・うまく ことわる。', [
      L('l1', '📨', 'Asking politely', 'おねがい', `
お{忙|いそが}しい ところ すみません / = / Sorry to bother you when you're busy.
{少々|しょうしょう} お{待|ま}ち いただけます か / = / Could you wait a moment?
{確認|かくにん}して いただけない でしょう か / = / Could you possibly check it for me?
もし よろしければ {教|おし}えて いただけます か / = / If it's all right, could you tell me?
お{手数|てすう} を おかけ します / = / Sorry for the trouble.`),
      L('l2', '🙅', 'Saying no nicely', 'ことわる', `
せっかく です が、{今回|こんかい} は {遠慮|えんりょ}します / せっかく だけど、{今回|こんかい} は やめて おく ね / It's kind of you, but I'll pass this time.
その {日|ひ} は {予定|よてい} が ありまして… / その {日|ひ} は {予定|よてい} が あって… / I have plans that day…
{申|もう}し{訳|わけ}ない です が、{難|むずか}しい です / {悪|わる}い けど、ちょっと {難|むずか}しい / I'm sorry, but it'd be difficult.
また {機会|きかい} が あれば ぜひ / また {機会|きかい} が あったら ぜひ / Next time, for sure.
{誘|さそ}って くれて うれしかった です / {誘|さそ}って くれて うれしかった / I'm glad you invited me.`),
      L('l3', '🙏', 'Thanks & apologies', 'おれい・おわび', `
{本当|ほんとう}に {助|たす}かりました / ほんと {助|たす}かった / That really helped.
ご{迷惑|めいわく} を おかけ して すみません でした / {迷惑|めいわく} かけて ごめんね / I'm sorry for causing you trouble.
{今後|こんご} {気|き}を つけます / これから {気|き}を つける ね / I'll be careful from now on.
{何|なん}と お{礼|れい} を {言|い}えば いい か / {何|なん}て お{礼|れい} {言|い}えば いい か / I don't know how to thank you.
お{気遣|きづか}い ありがとう ございます / {気|き}を {遣|つか}って くれて ありがとう / Thank you for your consideration.`)
    ]),
    U('s18', 'n3', '🧳', 'Travel trouble', 'りょこう の トラブル', 'Lost things, missed trains, and changing a booking.', 'わすれもの・のりおくれ・よやく の へんこう。', [
      L('l1', '🔍', 'Lost things', 'わすれもの', `
{財布|さいふ} を なくして しまいました / {財布|さいふ} なくしちゃった / I lost my wallet.
{電車|でんしゃ} に {傘|かさ} を {忘|わす}れて しまいました / {電車|でんしゃ} に {傘|かさ} {忘|わす}れちゃった / I left my umbrella on the train.
{黒|くろ}くて {小|ちい}さい かばん です / {黒|くろ}くて {小|ちい}さい かばん だよ / It's a small black bag.
{見|み}つかったら {連絡|れんらく} して いただけます か / = / Could you contact me if you find it?
{交番|こうばん} は どこ に あります か / {交番|こうばん} どこ？ / Where is the police box?`),
      L('l2', '🚄', 'Missed connections', 'のりおくれ', `
{電車|でんしゃ} に {乗|の}り{遅|おく}れて しまいました / {電車|でんしゃ} に {乗|の}り{遅|おく}れちゃった / I missed the train.
{次|つぎ} の {電車|でんしゃ} は {何時|なんじ} です か / {次|つぎ} の {電車|でんしゃ} {何時|なんじ}？ / When is the next train?
{切符|きっぷ} を {変更|へんこう} できます か / = / Can I change my ticket?
{道|みち} に {迷|まよ}って しまいました / {道|みち} に {迷|まよ}っちゃった / I got lost.
{間|ま}に {合|あ}う か {心配|しんぱい} です / {間|ま}に {合|あ}う か {心配|しんぱい} / I'm worried I won't make it.`),
      L('l3', '🏨', 'At the hotel', 'ホテル', `
{予約|よやく} を {変更|へんこう} したい ん です が / = / I'd like to change my reservation.
チェックイン は {何時|なんじ} から です か / = / From what time is check-in?
{荷物|にもつ} を {預|あず}けて も いい です か / = / Can I leave my luggage here?
{部屋|へや} の エアコン が {動|うご}かない ん です が / = / The air conditioner in my room isn't working.
{近|ちか}く に おすすめ の {店|みせ} は あります か / {近|ちか}く に おすすめ の {店|みせ} ある？ / Are there any good restaurants nearby?`)
    ]),
    U('s19', 'n3', '💼', 'Job interview', 'めんせつ', 'Introduce yourself, your experience, and your goals.', 'じこしょうかい・けいけん・これから の もくひょう。', [
      L('l1', '🪪', 'About yourself', 'じこしょうかい', `
{本日|ほんじつ} は よろしく お{願|ねが}い いたします / = / Thank you for seeing me today.
{大学|だいがく} で {教育|きょういく} を {勉強|べんきょう}して います / = / I'm studying education at university.
{日本語|にほんご} は {三年|さんねん} ほど {勉強|べんきょう}して います / = / I've been studying Japanese for about three years.
{人|ひと} と {話|はな}す の が {得意|とくい} です / = / I'm good at talking with people.
{長所|ちょうしょ} は {最後|さいご} まで あきらめない ところ です / = / My strength is that I never give up.`),
      L('l2', '📈', 'Experience', 'けいけん', `
{子|こ}ども に {英語|えいご} を {教|おし}えた こと が あります / {子|こ}ども に {英語|えいご} {教|おし}えた こと ある よ / I have taught English to children.
カフェ で {二年間|にねんかん} アルバイト を して いました / カフェ で {二年|にねん} バイト してた / I worked part-time at a café for two years.
その {経験|けいけん} から {多|おお}く の こと を {学|まな}びました / その {経験|けいけん} で いろいろ {学|まな}んだ / I learned a lot from that experience.
{留学|りゅうがく} した こと は ありません が、{興味|きょうみ} が あります / {留学|りゅうがく} した こと は ない けど、{興味|きょうみ} ある / I haven't studied abroad, but I'm interested.
チーム で {働|はたら}く の が {好|す}き です / チーム で {働|はたら}く の が {好|す}き / I like working in a team.`),
      L('l3', '🎯', 'Goals', 'もくひょう', `
{日本|にほん} で {英語|えいご} の {先生|せんせい} に なりたい と {思|おも}って います / {日本|にほん} で {英語|えいご} の {先生|せんせい} に なりたい ん だ / I want to become an English teacher in Japan.
{将来|しょうらい} は {日本|にほん} に {住|す}む つもり です / {将来|しょうらい} は {日本|にほん} に {住|す}む つもり / I plan to live in Japan in the future.
もっと {日本語|にほんご} が {上手|じょうず} に なる よう に {頑張|がんば}ります / もっと {日本語|にほんご} が {上手|じょうず} に なる よう に {頑張|がんば}る / I'll work hard to get better at Japanese.
{何|なに}か {質問|しつもん} は あります か / = / Do you have any questions?
{本日|ほんじつ} は ありがとう ございました / = / Thank you very much for today.`)
    ]),
    U('s20', 'n3', '💞', 'Deeper talk', 'ふかい はなし', 'Talk about the past, regrets, hopes and feelings.', 'むかし の こと・こうかい・ねがい・きもち。', [
      L('l1', '📷', 'The past', 'むかし', `
{子|こ}ども の ころ、よく {森|もり} で {遊|あそ}んで いました / {子|こ}ども の ころ、よく {森|もり} で {遊|あそ}んでた / As a child, I often played in the forest.
{初|はじ}めて {日本|にほん} に {来|き}た とき、{感動|かんどう}しました / {初|はじ}めて {日本|にほん} に {来|き}た とき、{感動|かんどう}した / I was moved when I first came to Japan.
あの {日|ひ} の こと は {今|いま} でも {覚|おぼ}えて います / あの {日|ひ} の こと は {今|いま} でも {覚|おぼ}えてる / I still remember that day.
{昔|むかし} は {納豆|なっとう} が {苦手|にがて} でした / {昔|むかし} は {納豆|なっとう} が {苦手|にがて} だった / I used to dislike natto.
{時間|じかん} が たつ の は {早|はや}い です ね / {時間|じかん} が たつ の は {早|はや}い ね / Time flies, doesn't it.`),
      L('l2', '😔', 'Regrets', 'こうかい', `
もっと {早|はや}く {始|はじ}めれば よかった です / もっと {早|はや}く {始|はじ}めれば よかった / I wish I had started earlier.
あんな こと {言|い}わなければ よかった / あんな こと {言|い}わなきゃ よかった / I shouldn't have said that.
{行|い}って よかった です / {行|い}って よかった / I'm glad I went.
{会|あ}えて うれしかった です / {会|あ}えて うれしかった / I was happy to see you.
{今|いま} {思|おも}えば、いい {経験|けいけん} でした / {今|いま} {思|おも}えば、いい {経験|けいけん} だった / Looking back, it was a good experience.`),
      L('l3', '🌱', 'Hopes', 'ねがい', `
いつか {一緒|いっしょ}に {旅行|りょこう} できたら いい です ね / いつか {一緒|いっしょ}に {旅行|りょこう} できたら いい ね / It would be nice to travel together someday.
{夢|ゆめ} が かなう と いい です ね / {夢|ゆめ} が かなう と いい ね / I hope your dream comes true.
これから も よろしく お{願|ねが}い します / これから も よろしく ね / I look forward to the days ahead with you.
{困|こま}った とき は いつでも {頼|たよ}って ください / {困|こま}った とき は いつでも {頼|たよ}って ね / Rely on me anytime you're in trouble.
{話|はな}して くれて ありがとう ございます / {話|はな}して くれて ありがとう / Thank you for telling me.`)
    ])
  ];
  MORE.forEach(u => SP.UNITS.push(u));

  /* 🎬 場面（v129）：「ここ では いつも ていねい」の わけ を 英語 の ひと にも わかる ように。
     キー は 'ユニット.レッスン'（その レッスン の ていねい だけ の 文 ぜんぶ）か、ていねい の 文（その 文 だけ）。[英語, ひらがな] */
  const STAFF = ['You are a customer talking to staff. In shops and restaurants, people speak politely to staff (and staff speak very politely to you).',
    'おきゃくさん として おみせ の ひと に はなして います。 おみせ では おみせ の ひと に ていねい に はなす の が ふつう です。'];
  const STRANGER = ['You are asking someone you don\'t know (or station staff). With strangers, Japanese people use the polite form.',
    'しらない ひと（えき の ひと）に きいて います。 しらない ひと には ていねい に はなします。'];
  SP.SCENE = {
    's3.l1': STAFF, 's4.l1': STAFF, 's5.l1': STAFF, 's5.l3': STAFF, 's6.l1': STRANGER, 's6.l2': STRANGER,
    'いただきます': ['A set phrase — you say the same words to everyone, friends or your boss.', 'きまった ことば なので、ともだち にも うえ の ひと にも おなじ です。'],
    '{明日|あした} は {休|やす}ませて ください': ['You are asking your boss for a day off. With a boss, you always speak politely.', 'じょうし（しごと で うえ の ひと）に やすみ を おねがい して います。 じょうし には いつも ていねい に はなします。'],
    's12.l1': ['You are calling a restaurant to book a table — a customer talking to staff on the phone.', 'レストラン に でんわ して よやく して います。 おきゃくさん と おみせ の ひと の かいわ です。'],
    's13.l1': ['At the clinic, talking to the receptionist or the doctor — people you don\'t know well, so polite.', 'びょういん の うけつけ や おいしゃさん と はなして います。 よく しらない ひと なので ていねい に。'],
    '{食後|しょくご} に {飲|の}んで ください': ['This is what the pharmacist says to you. Staff always speak politely to customers.', 'くすりや の ひと が あなた に いう ことば です。 おみせ の ひと は おきゃくさん に いつも ていねい に はなします。'],
    's14.l2': ['Talking to neighbors you don\'t know well yet — polite. With close neighbors, people may speak more casually.', 'まだ よく しらない きんじょ の ひと と はなして います。 なかよく なったら、もっと ふつう に はなす ことも あります。'],
    's17.l1': ['Asking a favor of someone above you — a boss, a teacher or a client. This needs very polite language (keigo). With friends you would ask in a simple casual way.', 'じょうし・せんせい・おきゃくさん など、うえ の ひと に おねがい して います。 とても ていねい な ことば（けいご）を つかいます。 ともだち には ふつう に たのみます。'],
    's18.l1': STRANGER, 's18.l2': STRANGER,
    's18.l3': ['Talking to hotel staff at the front desk — polite.', 'ホテル の フロント の ひと と はなして います。 ていねい に はなします。'],
    's19.l1': ['A job interview. Here you must always speak politely — even more politely than usual. With friends you could say the same thing casually (for example ちょうしょ は あきらめない ところ だよ).', 'しごと の めんせつ です。 めんせつ では いつも ていねい に（いつも より もっと ていねい に）はなします。 ともだち には おなじ こと を ふつう に いっても だいじょうぶ です（たとえば「ちょうしょ は あきらめない ところ だよ」）。'],
    '{何|なに}か {質問|しつもん} は あります か': ['In the interview, this is what the interviewer asks you at the end. Interviewers speak politely too.', 'めんせつ の さいご に、めんせつ の ひと が あなた に きく ことば です。 めんせつ の ひと も ていねい に はなします。'],
    '{本日|ほんじつ} は ありがとう ございました': ['The end of a job interview — always polite.', 'めんせつ の おわり です。 いつも ていねい に。']
  };


  Object.assign(SP.NOTES, {
    'これ、つまらない もの です が': {
      a: [['ほんの {気持|きも}ち です が', 'It\'s just a small token.'], ['よかったら {食|た}べて ください', 'Please enjoy it if you like.']],
      tip: ['つまらないものですが ("it\'s nothing special") is a traditional humble phrase when giving a gift. Many younger people now prefer ほんの気持ちですが, which sounds warmer.',
        '「つまらない もの です が」は プレゼント を わたす とき の むかし から の へりくだった いいかた です。 いま は「ほんの {気持|きも}ち です が」の ほう が あたたかい と かんじる ひと も おおい です。'] },
    '{隣|となり} に {引|ひ}っ{越|こ}して {来|き}ました': {
      tip: ['When moving in, some people visit neighbors with a small gift like towels or sweets (引っ越しの挨拶). It is less common in big-city apartments now.',
        'ひっこし の とき、きんじょ の ひと に タオル や おかし を もって あいさつ に いく ひと も います。 さいきん は とかい の マンション では へって いる と 言われます。'] },
    'いつも お{世話|せわ} に なって います': {
      tip: ['お世話になっています is a very common greeting in business emails and calls — it is used even with people you have barely met.',
        '「お{世話|せわ} に なって います」は しごと の メール や でんわ の はじめ に とても よく つかいます。 あまり しらない ひと にも つかいます。'] },
    '{燃|も}える ゴミ は {何曜日|なんようび} です か': {
      tip: ['Garbage is sorted carefully in Japan (burnable, non-burnable, plastic, cans and bottles…), and each type has its own collection day. The rules are different in each city.',
        'にほん では ゴミ を こまかく わけます（{燃|も}える・{燃|も}えない・プラ・かん・びん など）。 しゅるい ごと に だす 日 が ちがって、まち ごと に ルール も ちがいます。'] },
    '{靴|くつ} を {脱|ぬ}いで ください': {
      tip: ['In Japanese homes — and some clinics, schools and restaurants — you take off your shoes at the entrance (玄関).',
        'にほん の いえ や、いちぶ の びょういん・がっこう・おみせ では、げんかん で くつ を ぬぎます。'] },
    'もしもし、アンナ です': {
      tip: ['もしもし is only for the phone. Some people say it is short for 申す申す ("I say, I say").',
        '「もしもし」は でんわ だけ で つかいます。「{申|もう}す {申|もう}す」から きた という せつ も あります。'] },
    '{保険証|ほけんしょう} を {持|も}って います': {
      tip: ['At Japanese clinics, you show your health insurance card (or My Number card) at reception every visit.',
        'にほん の びょういん では、うけつけ で まいかい {保険証|ほけんしょう}（または マイナンバーカード）を みせます。'] },
    '{食後|しょくご} に {飲|の}んで ください': {
      tip: ['食後 usually means within about 30 minutes after a meal. 食前 is before meals, 食間 is between meals (about 2 hours after eating).',
        '「{食後|しょくご}」は ふつう たべて から 30ぷん くらい の あいだ。「{食前|しょくぜん}」は たべる まえ、「{食間|しょっかん}」は たべて から 2じかん くらい あと です。'] },
    'お{忙|いそが}しい ところ すみません': {
      tip: ['This is a "cushion word" (クッション言葉): you put it before a request to make it softer. Others: 恐れ入りますが, 申し訳ないのですが.',
        'おねがい の まえ に いれて やわらかく する「クッション ことば」です。 ほか に「{恐|おそ}れ{入|い}ります が」「{申|もう}し{訳|わけ}ない の です が」など。'] },
    'せっかく です が、{今回|こんかい} は {遠慮|えんりょ}します': {
      tip: ['せっかく shows you value the invitation ("since you kindly asked…"), so the "no" feels softer.',
        '「せっかく」は「さそって くれた のに」という きもち を あらわす ので、ことわり が やわらかく なります。'] },
    '{交番|こうばん} は どこ に あります か': {
      tip: ['A 交番 is a small police box. Officers there help with lost items and directions, too.',
        '「{交番|こうばん}」は ちいさな けいさつ の たてもの です。 おとしもの や みち も おしえて くれます。'] },
    '{本日|ほんじつ} は よろしく お{願|ねが}い いたします': {
      tip: ['本日 is the formal word for 今日 (today). In interviews and business, 本日 sounds more professional.',
        '「{本日|ほんじつ}」は「{今日|きょう}」の かたい いいかた です。 めんせつ や しごと では「{本日|ほんじつ}」が よく つかわれます。'] },
    '{昔|むかし} は {納豆|なっとう} が {苦手|にがて} でした': {
      tip: ['Natto (fermented soybeans) is famous for its smell and sticky strings. It is said that many people in western Japan grew up not eating it much.',
        '{納豆|なっとう} は におい と ねばねば で ゆうめい です。 にし の ほう の ひと は あまり たべずに そだった ひと も おおい と 言われます。'] }
  });
})();

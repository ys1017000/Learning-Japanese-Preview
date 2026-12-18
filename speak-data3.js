/* 🗣️ スピーキング の 📖 ポイント と 🔥 スラング（v130）。speak-data2.js の あと に よむ
   POINT：レッスン ごと の 文法 の ポイント（'ユニット.レッスン' → [英語, ひらがな（{漢字|よみ} 可）]）。「まだ」の とき と 🔍くわしく に 出る
   SLANG：ともだち {同士|どうし} の もっと くだけた 言い方（キー は ていねい の 文 → [書き方, 英語 の メモ, 目じるし]）
   目じるし（v131、スペース 区切り）：m＝主に 男性／f＝女性 が おおい／y＝若者ことば／kid＝幼く 見える／rude＝強い・下品（言う あいて に 注意）。答え の カード を タップ で ふつう → スラング */
(function () {
  const SP = window.CJ_SPEAK; if (!SP) return;
  SP.POINT = {
    's1.l1': ['Polite greetings add ございます / です. Casual drops them: おはようございます → おはよう. 元気？ with rising voice is a question.', 'ていねい は「ございます・です」を つける。 ふつう は とる：おはよう ございます → おはよう。「{元気|げんき}？」は こえ を あげる と しつもん。'],
    's1.l2': ['くれて ありがとう = "thanks for doing (it) for me": te-form + くれて ありがとう. Sorry: すみません (polite) / ごめん (casual).', '「〜て くれて ありがとう」＝ して くれた こと への おれい。 あやまる：すみません（ていねい）／ごめん（ふつう）。'],
    's1.l3': ['Te-form + ください = please do. Casual: te-form + ね (気をつけて帰ってね).', '「〜て ください」＝ おねがい。 ふつう は「〜て ね」（{気|き}を つけて {帰|かえ}って ね）。'],
    's2.l1': ['[place] から 来ました = I came from [place]. Casual past: 来た. Question words: 何 (なん before て/です), どこ.', '「[ばしょ] から {来|き}ました」＝ 〜から きた。 ふつう の かこ は「{来|き}た」。'],
    's2.l2': ['〜ています = doing now / living / studying (ongoing). Casual: 〜てる. 〜になりたい = want to become.', '「〜て います」＝ いま して いる・つづいて いる こと。 ふつう は「〜てる」。「〜に なりたい」＝ 〜に なる こと を のぞむ。'],
    's2.l3': ['X が好きです = I like X (が, not を). よく + verb = often. 何をしますか = what do you do?', '「X が {好|す}き です」（を では なく が）。「よく 〜ます」＝ よく する。'],
    's3.l1': ['[thing] を ください = [thing], please. 〜で おねがいします = "with/as ~, please" (ホットで, カードで).', '「[もの] を ください」＝ ください。「〜で おねがいします」＝ ホット で・カード で など の えらびかた。'],
    's3.l2': ['〜にします = I\'ll have / I choose ~. 〜そう = looks ~ (おいしそう). 〜ませんか = won\'t you…? (invitation).', '「〜に します」＝ えらぶ。「〜そう」＝ 〜に みえる（おいしそう）。「〜ませんか」＝ さそう。'],
    's3.l3': ['い-adjective + です (polite) / alone (casual). Negative: 苦い → 苦くない. もう一杯 = one more cup.', 'い けいようし ＋ です（ていねい）／ そのまま（ふつう）。 ない かたち：{苦|にが}い → {苦|にが}くない。'],
    's4.l1': ['Counting: 二人 (two people), ふたつ (two things). これを + number + ください.', 'かず：{二人|ふたり}（ひと）・ふたつ（もの）。「これ を ふたつ ください」。'],
    's4.l2': ['〜たい = want to (食べたい). 〜は どうですか = how about ~? 苦手 = not good with / dislike (soft).', '「〜たい」＝ 〜したい。「〜は どう です か」＝ ていあん。「{苦手|にがて}」＝ やわらかい「きらい」。'],
    's4.l3': ['Past of い-adjective: おいしい → おいしかった. 〜ます → casual dictionary form (払います → 払う).', 'い けいようし の かこ：おいしい → おいしかった。「〜ます」→ ふつう は じしょ の かたち（{払|はら}います → {払|はら}う）。'],
    's5.l1': ['〜てもいいですか = may I ~? 〜はありますか = do you have ~? 〜にします = I\'ll take ~.', '「〜ても いい です か」＝ きょか を きく。「〜は あります か」＝ ある か きく。'],
    's5.l2': ['〜と思います = I think ~. 〜のほうがいい = ~ is better. 〜ましょう / casual 〜よう = let\'s.', '「〜と {思|おも}います」＝ じぶん の かんがえ。「〜の ほう が いい」＝ くらべて よい ほう。「〜ましょう／〜よう」＝ さそう。'],
    's5.l3': ['〜はいりません = I don\'t need ~. 〜でおねがいします = by/with ~, please. できますか = can you (do it)?', '「〜は いりません」＝ いらない。「できます か」＝ して もらえる か きく。'],
    's6.l1': ['[place] は どこですか = where is ~? 〜から遠いですか = is it far from ~? Te-form + 歩いて = on foot.', '「[ばしょ] は どこ です か」＝ ばしょ を きく。「{歩|ある}いて」＝ あるいて いく と。'],
    's6.l2': ['[place] に 行きます = go to ~. [station] で 降ります = get off at ~ (で = place of action). 〜ています = is (state now).', '「〜に {行|い}きます」＝ いく ばしょ。「〜で {降|お}ります」（で ＝ うごき の ばしょ）。'],
    's6.l3': ['あと + time = in (time). 〜ていて ください / casual 〜てて = please be doing (go in and wait).', '「あと 5ふん で」＝ のこり の じかん。「〜て いて ください」→ ふつう「〜てて」。'],
    's7.l1': ['Invite: 〜ませんか / casual 〜ない？ Let\'s: 〜ましょう / 〜よう. Verb stem + に行く = go to do (見に行く).', 'さそう：「〜ませんか」→ ふつう「〜ない？」。「〜ましょう」→「〜よう」。「{見|み}に {行|い}く」＝ する ため に いく。'],
    's7.l2': ['なら = "if it\'s ~" (土曜日なら大丈夫). Soft refusal: ちょっと… (stop mid-sentence).', '「〜なら」＝ その ばあい は。 やわらかい ことわり：「ちょっと…」で とめる。'],
    's7.l3': ['〜ましょうか = shall we ~? 〜たら = when/after ~ (着いたら). 楽しみにしています = I\'m looking forward to it.', '「〜ましょう か」＝ いっしょ に きめる。「〜たら」＝ 〜した あと で（{着|つ}いたら）。'],
    's8.l1': ['Time + に (七時に起きます). 何時 = what time. 半 = half past.', 'じかん ＋ に（{七時|しちじ} に {起|お}きます）。「{何時|なんじ}」＝ なんじ。「{半|はん}」＝ 30ぷん。'],
    's8.l2': ['Past: 〜ました / casual 〜た. 何をしましたか → 何した？ い-adjective + です for states (忙しいです).', 'かこ：「〜ました」→ ふつう「〜た」。'],
    's8.l3': ['〜らしい = I heard / it seems. い-adjective + くなる = become ~ (暑くなる). 〜てきた = has started to.', '「〜らしい」＝ きいた はなし。「〜く なる」＝ かわる（{暑|あつ}く なる）。'],
    's9.l1': ['Feelings with い-adjectives: うれしい, 眠い. Past: 楽しかった. 〜ています for a state now (緊張しています).', 'きもち：うれしい・{眠|ねむ}い。 かこ：{楽|たの}しかった。 いま の じょうたい は「〜て います」。'],
    's9.l2': ['[part] が 痛い = [part] hurts. 風邪をひく = catch a cold. 熱がある = have a fever.', '「〜が {痛|いた}い」＝ いたい ところ。「{風邪|かぜ} を ひく」「{熱|ねつ} が ある」。'],
    's9.l3': ['〜ないでください = please don\'t ~ (無理しないで). Te-form + ください / ね for advice.', '「〜ないで ください」＝ しないで ほしい。'],
    's10.l1': ['Verb + のが好き = I like doing ~ (料理するのが好き). 一番 = the most. 苦手 = not good with.', '「〜する の が {好|す}き」＝ する こと が すき。「{一番|いちばん}」＝ いちばん。'],
    's10.l2': ['どんな + noun = what kind of. もう + past = already. 〜ませんか / 〜ない？ = want to ~?', '「どんな 〜」＝ どういう しゅるい。「もう 〜た」＝ すでに。'],
    's10.l3': ['Te-form + みたい = want to try ~ing. できます = can do. 今度 = next time.', '「〜て みたい」＝ ためして みたい。「できます」＝ できる。'],
    's11.l1': ['Te-form + もいいですか = may I ~? Causative + ください (休ませてください) = please let me ~.', '「〜ても いい です か」＝ きょか。「{休|やす}ませて ください」＝ やすむ こと を ゆるして ください。'],
    's11.l2': ['Te-form + おきます = do in advance (伝えておきます). 〜ていただけますか = could you ~ (very polite).', '「〜て おきます」＝ まえ もって する。「〜て いただけます か」＝ とても ていねい な おねがい。'],
    's11.l3': ['〜なければなりません = must (casual: 〜なきゃ). 〜んです = explaining a reason.', '「〜なければ なりません」＝ しなくては いけない（ふつう「〜なきゃ」）。「〜ん です」＝ りゆう を せつめい。'],
    's12.l1': ['〜たいんですが = I\'d like to ~ (soft request). かけ直す = call again. 聞こえません = can\'t hear.', '「〜たい ん です が」＝ やわらかい おねがい。「かけ{直|なお}す」＝ もう いちど かける。'],
    's12.l2': ['Te-form + も いい？ = can I ~? 〜たら = when (着いたら). 遅くなる = become late.', '「〜ても いい？」＝ きょか。「〜たら」＝ 〜した とき。'],
    's12.l3': ['〜そう = looks like it will (遅れそう). Potential negative + なる: 行けなくなった = became unable to go.', '「〜そう」＝ そう なり そう。「{行|い}けなく なった」＝ いけない ように なった。'],
    's13.l1': ['から = since (昨日から). 止まりません = won\'t stop. Numbers + 度 for temperature.', '「〜から」＝ その とき から。「〜度」＝ ねつ の たかさ。'],
    's13.l2': ['〜ばいい = should (いつ飲めばいい = when should I take it). 〜くなる = become (眠くなる).', '「〜ば いい」＝ どう したら いい か。「{眠|ねむ}く なる」＝ ねむく なる。'],
    's13.l3': ['た-form + ほうがいい = you should. 〜といいですね = I hope ~.', '「〜た ほう が いい」＝ アドバイス。「〜と いい です ね」＝ ねがい。'],
    's14.l1': ['〜てはいけません / casual 〜ちゃだめ = must not. 〜なければなりません = must.', '「〜ては いけません」（ふつう「〜ちゃ だめ」）＝ しては だめ。'],
    's14.l2': ['Te-form + きました = have come (moved in). 〜たら言ってください = if ~, tell me.', '「〜て {来|き}ました」＝ 〜して ここ に きた。「〜たら {言|い}って」＝ その とき は おしえて。'],
    's14.l3': ['〜ています for a state (窓が開いています = the window is open). Intransitive 開く vs transitive 開ける.', '「{窓|まど} が {開|あ}いて います」＝ いま あいて いる じょうたい。'],
    's15.l1': ['あげる = give (to others), もらう = receive, くれる = give (to me). Use に for the other person.', '「あげる」＝ ほか の ひと に。「もらう」＝ うけとる。「くれる」＝ わたし に くれる。'],
    's15.l2': ['Te-form + もらえませんか / くれませんか / いただけますか = could you ~ for me? (いただけますか is most polite).', '「〜て もらえませんか／くれませんか／いただけます か」＝ たのむ（いただけます か が いちばん ていねい）。'],
    's15.l3': ['〜ましょうか = shall I ~? (offer). 〜ないでください = please don\'t ~.', '「〜ましょう か」＝ して あげる ていあん。'],
    's16.l1': ['〜と思います = I think ~. 個人的には = personally. 〜のほうが = rather ~.', '「〜と {思|おも}います」＝ じぶん の いけん。'],
    's16.l2': ['たしかに = certainly. Te-form + いました = had been thinking. 〜てみれば = now that you ~.', '「たしかに」＝ その とおり。「〜て みれば」＝ そう して みる と。'],
    's16.l3': ['が / けど = but (softens). 〜んじゃないでしょうか = isn\'t it ~? (soft opinion).', '「〜が／けど」＝ やわらかく つなぐ。「〜ん じゃない でしょう か」＝ やわらかい いけん。'],
    's17.l1': ['Keigo: いただけますか, いただけないでしょうか = could you possibly ~. Cushion words before requests: お忙しいところ, もしよろしければ.', 'けいご：「〜て いただけない でしょう か」＝ とても ていねい な おねがい。 まえ に クッション ことば を いれる。'],
    's17.l2': ['せっかくですが = it\'s kind of you, but. 〜まして… = trailing reason (soft). 難しいです = it\'s difficult (= no).', '「せっかく です が」＝ うれしい けど。「{難|むずか}しい」＝ やわらかい「むり」。'],
    's17.l3': ['ご迷惑をおかけして = sorry for the trouble (humble). 何とお礼を言えばいいか = I can\'t thank you enough.', '「ご{迷惑|めいわく} を おかけ して」＝ けんじょうご の おわび。'],
    's18.l1': ['〜てしまいました / casual 〜ちゃった = did ~ (by mistake / regret). 〜たら = if.', '「〜て しまいました」（ふつう「〜ちゃった」）＝ ざんねん な こと を して しまった。'],
    's18.l2': ['〜てしまいました = regret. 〜か心配です = I\'m worried whether ~.', '「〜か {心配|しんぱい} です」＝ 〜か どう か しんぱい。'],
    's18.l3': ['〜たいんですが = I\'d like to ~ (soft request). 〜んですが = explaining a problem politely.', '「〜ない ん です が」＝ こまって いる こと を ていねい に つたえる。'],
    's19.l1': ['Humble keigo: いたします (= します). 本日 = 今日 (formal). 〜ところです = the point is that ~.', 'けんじょうご：いたします（＝ します）。「{本日|ほんじつ}」＝ かたい「{今日|きょう}」。'],
    's19.l2': ['た-form + ことがあります = have done before. 〜ていました = was doing (for a while).', '「〜た こと が あります」＝ けいけん。「〜て いました」＝ まえ に つづけて して いた。'],
    's19.l3': ['〜つもりです = I plan to. 〜ように頑張ります = I\'ll work hard so that ~.', '「〜つもり です」＝ よてい。「〜よう に {頑張|がんば}ります」＝ そう なる ため に がんばる。'],
    's20.l1': ['〜ていました = used to do (habit in the past). 〜とき = when. でも = even.', '「〜て いました」＝ むかし の しゅうかん。「〜とき」＝ その じかん。'],
    's20.l2': ['〜ばよかった = I wish I had ~. 〜なければよかった = I shouldn\'t have ~. 〜てよかった = I\'m glad I ~.', '「〜ば よかった」＝ こうかい。「〜て よかった」＝ して よかった。'],
    's20.l3': ['〜たらいいですね = it would be nice if ~. 〜といいですね = I hope ~.', '「〜たら いい です ね」「〜と いい です ね」＝ ねがい。']
  };
  SP.SLANG = {
    'おはよう ございます': ['おはよー', 'Long ー makes it friendly and relaxed.', ''],
    'お{元気|げんき} です か': ['{元気|げんき} してた？', '"Have you been good?" — very common with friends.', ''],
    'はい、{元気|げんき} です': ['うん、めっちゃ {元気|げんき}！', 'めっちゃ = "super / really".', 'y'],
    '{久|ひさ}しぶり です ね': ['ひさびさ！', 'ひさびさ = short for 久しぶり.', 'y'],
    'ありがとう ございます': ['ありがと！', 'Dropping う sounds light and friendly.', ''],
    'すみません、{遅|おく}れました': ['ごめーん、{遅|おく}れた！', 'Stretching ごめーん sounds casual and cute.', 'y f'],
    '{本当|ほんとう}に すみません でした': ['まじ ごめん', 'まじ = "seriously". Very casual.', 'y'],
    'では、また {明日|あした}': ['じゃ、また {明日|あした}〜', 'じゃ = short じゃあ.', ''],
    'お{疲|つか}れさま です': ['おつかれー', 'Very common between friends and coworkers your age.', 'y'],
    'おやすみなさい': ['おやすみー', 'Stretched ー = soft and friendly.', ''],
    'よろしく おねがいします': ['よろしくー', 'Short and light.', 'y'],
    'この ケーキ、おいしそう です ね': ['この ケーキ、うまそう！', 'うまい / うまそう = casual "tasty" (more common for men, but many people use it).', 'm'],
    'おいしい です': ['うまっ！', 'うまっ = super short "so good!".', 'm y'],
    'お{腹|なか} が すきました': ['はら へった〜', 'はら へった = "I\'m starving" (rough, casual).', 'm'],
    'すごく おいしかった です': ['めっちゃ うまかった！', 'めっちゃ = really.', 'm y'],
    'この {服|ふく}、かわいい です ね': ['この {服|ふく}、かわいすぎ！', '〜すぎ = "too ~" as praise: "so cute!"', 'y f'],
    'ちょっと {高|たか}い です ね': ['ちょっと たっか！', 'たっか = stressed たかい: "so expensive!"', 'y'],
    '{待|ま}たせて すみません': ['ごめん、{待|ま}った？', '"Sorry, did you wait?" — natural with friends.', ''],
    'いい です ね': ['いいじゃん！', 'じゃん = "isn\'t it!" — very common in casual talk.', 'y'],
    '{楽|たの}しみ に して います': ['{楽|たの}しみすぎる！', '〜すぎる = "can\'t wait!"', 'y'],
    'すごく {寒|さむ}い です ね': ['さむっ！', 'Short さむっ = "so cold!"', 'y'],
    'ちょっと {疲|つか}れました': ['つかれたー', 'Stretched ー sounds tired.', ''],
    '{眠|ねむ}い です': ['ねむっ', 'Short ねむっ = "so sleepy".', 'y'],
    'うれしい です': ['うれしすぎ！', '〜すぎ = "too ~": "so happy!"', 'y f'],
    '{楽|たの}しかった です': ['めっちゃ {楽|たの}しかった！', 'めっちゃ = really.', 'y'],
    'ホラー が {一番|いちばん} {好|す}き です': ['ホラー が いちばん アガる', 'アガる = "gets me hyped" (young slang).', 'y'],
    '{一緒|いっしょ}に {見|み}ません か': ['いっしょ に {見|み}よ！', '見よ = short for 見よう.', 'y f'],
    '{本当|ほんとう}に {助|たす}かりました': ['まじ {助|たす}かった！', 'まじ = seriously.', 'y']
  };

  /* 💥 おまけ ユニット s21（v131）：しくじった とき・びっくり した とき・イラッと した とき の ことば。
     どの レベル でも いつでも ひらく（bonus）。強い ことば は SLANG に ⚠️rude を つける。死ね・性 的 な ことば・人 を 傷つける 言葉 は 入れない */
  const S2 = s => s.trim().split('\n').map(line => { const a = line.split(' / ').map(x => x.trim()); return { p: a[0], c: a[1] === '=' ? null : a[1], en: a.slice(2).join(' / ') }; });
  SP.UNITS.push({ id: 's21', icon: '💥', lv: 'n4', bonus: true, t: 'Real reactions', tJa: 'ほんね の リアクション',
    d: 'Bonus: what people really say when they mess up, get surprised or get annoyed — including strong words.', dJa: 'おまけ：しくじった とき・おどろいた とき・イラッと した とき に ほんとう に いう ことば（強い ことば も）。',
    lessons: [
      { id: 'l1', ic: '🤦', t: 'Oops!', tJa: 'しくじった', s: S2(`
{失敗|しっぱい}しました / ミスった / I messed up.
{財布|さいふ} を {忘|わす}れて しまいました / {財布|さいふ} {忘|わす}れちゃった / I forgot my wallet.
{電車|でんしゃ} に {乗|の}り{遅|おく}れました / {電車|でんしゃ} {逃|のが}した / I missed the train.
{寝坊|ねぼう}して しまいました / {寝坊|ねぼう}した / I overslept.
{間違|まちが}えて しまいました / {間違|まちが}えた / I got it wrong.`) },
      { id: 'l2', ic: '😲', t: 'Wow & what?!', tJa: 'びっくり', s: S2(`
{本当|ほんとう} です か / ほんと？ / Really?
すごい です ね / すごい！ / That's amazing!
びっくりしました / びっくりした / I was surprised.
{信|しん}じられません / {信|しん}じられない / I can't believe it.
どうも ありがとう ございます / ありがとう ね / Thanks a lot.`) },
      { id: 'l3', ic: '😤', t: 'Annoyed', tJa: 'イラッと', s: S2(`
{腹|はら} が {立|た}ちます / {腹|はら} {立|た}つ / That makes me angry.
{最悪|さいあく} です / {最悪|さいあく} / That's the worst.
{面倒|めんどう} です / めんどくさい / What a pain.
{静|しず}か に して ください / {静|しず}か に して / Please be quiet.
ふざけないで ください / ふざけないで / Stop messing around.`) }
    ] });
  SP.POINT['s21.l1'] = ['〜てしまいました / casual 〜ちゃった = did something by mistake (with regret). ミスる = to make a mistake (from English "miss").', '「〜て しまいました」（ふつう「〜ちゃった」）＝ しっぱい した きもち。「ミスる」＝ 英語 の miss から。'];
  SP.POINT['s21.l2'] = ['Reactions are short! ほんと？ / すごい！ / まじ？ Your voice (going up or down) carries the feeling.', 'リアクション は みじかく！ こえ の あげさげ で きもち が つたわります。'];
  SP.POINT['s21.l3'] = ['Strong words are casual only. With people above you, use the polite version or just stay quiet.', '強い ことば は ともだち {同士|どうし} だけ。 うえ の ひと には ていねい に いうか、いわない ほう が よい です。'];
  Object.assign(SP.SLANG, {
    '{失敗|しっぱい}しました': ['やらかした…', 'やらかす = "screw up". Very common.', 'y'],
    '{財布|さいふ} を {忘|わす}れて しまいました': ['うわ、{財布|さいふ} {忘|わす}れた、{最悪|さいあく}…', 'うわ = "ugh!" at the start.', 'y'],
    '{電車|でんしゃ} に {乗|の}り{遅|おく}れました': ['くそっ、{電車|でんしゃ} {逃|のが}した！', 'くそっ = "damn!" Said when you are frustrated. Sounds rough.', 'm rude'],
    '{寝坊|ねぼう}して しまいました': ['やっば、{寝坊|ねぼう}した！', 'やっば = "oh no!" (stressed やばい).', 'y'],
    '{間違|まちが}えて しまいました': ['あー、ミスった…', 'ミスる = make a mistake.', 'y'],
    '{本当|ほんとう} です か': ['まじ で？', 'まじ = "seriously?" Very common among young people.', 'y'],
    'すごい です ね': ['やばっ！', 'やばい can mean "amazing" too. Older people may find it rough.', 'y'],
    'びっくりしました': ['びびった〜', 'びびる = get scared / surprised.', 'y m'],
    '{信|しん}じられません': ['ありえない！', '"No way!" — often used by women and young people.', 'y f'],
    'どうも ありがとう ございます': ['あざす！', 'Short for ありがとうございます. Mostly young men (sports clubs, part-time jobs). To older people it can sound childish or rude.', 'm y kid'],
    '{腹|はら} が {立|た}ちます': ['むかつく！', 'むかつく = "pisses me off". Strong; don\'t say it about the person in front of you.', 'y rude'],
    '{最悪|さいあく} です': ['まじ ないわ…', 'ないわ = "unbelievable / no way".', 'y'],
    '{面倒|めんどう} です': ['だるっ', 'だるい = "such a drag". Can sound lazy or rude.', 'y rude'],
    '{静|しず}か に して ください': ['うっせえ！', 'うっせえ = rough "shut up!" Mostly men. Can start a fight — careful.', 'm rude'],
    'ふざけないで ください': ['ふざけんな！', 'ふざけんな = "don\'t screw with me!" Very rough, mostly men.', 'm rude']
  });
  Object.assign(SP.NOTES, {
    '{電車|でんしゃ} に {乗|の}り{遅|おく}れました': { tip: ['When people mess up they often say しまった ("oops"), やばい ("oh no"), or — rougher — くそっ / ちくしょう ("damn!"). くそ and ちくしょう are mostly used by men and sound rough, but women use them too when alone or with close friends.',
      'しっぱい した とき は「しまった」「やばい」、もっと 強く「くそっ」「ちくしょう」と いう ことも あります。「くそ」「ちくしょう」は おもに 男性 が つかい、らんぼう に きこえます が、ひとり の とき や なかよし の あいだ で 女性 が いう ことも あります。'] },
    'どうも ありがとう ございます': { tip: ['あざす / あざっす comes from ありがとうございます. It is common in school sports clubs and among young coworkers. Saying it to a boss or an older stranger can sound childish or disrespectful.',
      '「あざす／あざっす」は「ありがとう ございます」から きた ことば。 ぶかつ や わかい バイト なかま で よく つかいます。 じょうし や としうえ の しらない ひと に いう と、おさない・しつれい に きこえる ことが あります。'] }
  });
})();

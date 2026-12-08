// ════════════════════════════════════════════════════════════════
//  Yuna｜何嘉仁 Tree House 9：每個單元 10 顆心的題目（2026-12-06 開始做，先做 Unit 1）
//  題目都是依課本單元的單字、文法重點自己出的，不是課本或補習班考卷原題；短文是自己寫的。
//  subjects.html 讀 window.TH9 建單元（id：e9a-<單元>），每顆心是一個「關卡」（stage）。
//
//  words：[英文, 中文, 詞性, 動詞過去式（不是動詞留空）, 第幾堂教的（聯絡簿 Spelling Words，每 6 個一堂）]
//  gram ：跟 subj-bank.js 一樣的格式 ["m",主題,題目,[選項],答案序號,解說]／["t",…]／["f",主題,題目,[可接受答案],解說]／["o",主題,題目,[照正確順序的字],解說]
//  read ：{p: 短文, qs: [["m",題目,[選項],答案序號,解說] 或 ["t",題目,true|false,解說]]}
//  snd  ：聽音辨字 [唸的字, 另一個很像的字]
//  write：小考 Writing：{tag: "Past|Now|Future", sit: 中文情境, q: 英文問題, use: 一定要用到的字（可空）, ans: 參考答案}
// ════════════════════════════════════════════════════════════════
window.TH9 = {
  book: "何嘉仁 Tree House 9",
  kid: "yuna",
  short: "Tree House 9", idp: "e9a", bid: "th9", grade: 6, since: new Date(2026, 10, 26).getTime(),   // 2026-12-07：Howard 的 Tree House 5 也用這個檔（window.TH5）
  // 補習班每週三、五上課；每個單元 6 堂（第 6 堂考 Quiz）。日期是預估，家長可以在家長區改「上到第幾堂」
  units: [
    {
      no: 1, key: "u1", title: "Unit 1 Performances", pages: "p.4–11",
      lessons: ["2026-11-27", "2026-12-02", "2026-12-04", "2026-12-09", "2026-12-11", "2026-12-16"],
      // 2026-12-07 家長：照聯絡簿每堂課 2 顆心（單字心＝考寫＋考唸＋跟讀一小段，三樣平均；跟讀心），Lesson 5 Review 放小考 A、B
      //   跟讀課文有版權，不放這裡：整理在家長雲端硬碟「Yuna Tree House 9 › 跟讀課文」，家長貼進英文 App（bookId：th9-u1-L1-w／-r）
      plan: [
        {L: 1, w: "p.6 文法、p.8 對話", r: "故事讀本 Ch.1 pp.4–7"},
        {L: 2, w: "p.7 文法、p.11 歌曲", r: "故事讀本 pp.8–11"},
        {L: 3, w: "故事讀本 pp.12–13", r: "故事讀本 pp.14–16"},
        {L: 4, w: "p.10 短文 William Shakespeare", r: "p.10 短文 The Colosseum"}
      ],
      words: [
        ["bully", "惡霸", "n.", "", 1],
        ["introduce him to (someone)", "將他介紹給（某人）", "v.", "introduced", 1],
        ["measure the cloth", "量布料", "v.", "measured", 1],
        ["pick on", "找碴", "v.", "picked", 1],
        ["put on a play", "表演戲劇", "v.", "put", 1],
        ["video camera", "攝影機", "n.", "", 1],
        ["a fantastic concert", "一場很棒的音樂會", "n.", "", 2],
        ["camera", "照相機", "n.", "", 2],
        ["Get your picture in the newspaper.", "讓你的照片上報。", "idiom", "", 2],
        ["Give (someone) a big hand.", "給（某人）熱烈的掌聲。", "idiom", "", 2],
        ["prepare for a show", "為表演做準備", "v.", "prepared", 2],
        ["reporter", "播報員；記者", "n.", "", 2],
        ["I'll be right back.", "我會馬上回來。", "idiom", "", 3],
        ["It's none of your business.", "這不關你的事。", "idiom", "", 3],
        ["make puppets", "製作玩偶", "v.", "made", 3],
        ["pass by a theater", "經過電影院", "v.", "passed", 3],
        ["photographer", "攝影師", "n.", "", 3],
        ["right away", "馬上", "adv.", "", 3],
        ["a lousy movie", "一部很糟的電影", "n.", "", 4],
        ["best buddies", "最好的朋友", "n.", "", 4],
        ["Break a leg!", "祝演出成功！", "idiom", "", 4],
        ["design costumes", "設計戲服", "v.", "designed", 4],
        ["record the show", "錄下表演", "v.", "recorded", 4],
        ["take a group photo", "拍團體照", "v.", "took", 4]
      ],
      // 單字的同義說法（課本單字頁的小提示）
      syn: [
        ["prepare for a show", "get ready for a show"], ["put on a play", "perform a play"], ["pass by a theater", "go past a theater"],
        ["best buddies", "great friends"], ["a fantastic concert", "a wonderful concert"], ["a lousy movie", "an awful movie"],
        ["pick on", "treat someone badly"], ["right away", "very quickly"], ["Give (someone) a big hand.", "Clap for someone."]
      ],
      gram: [
        // 1. 比較級：a little／much／a lot ＋ 比較級；兩個東西裡「比較…的那一個」
        ["m", "cmp", "Becky's costume is ___ prettier than mine. (much prettier)", ["a lot", "a lot of", "very", "most"], 0, "比較級前面加 a lot／much 表示「…很多」，加 a little 表示「…一點點」。不能用 very。"],
        ["m", "cmp", "This camera is ___ cheaper than that one. (just a little)", ["a little", "a few", "very", "much more"], 0, "a little ＋ 比較級＝「稍微…一點」。"],
        ["f", "cmp", "The concert was much ______ than the movie.（loud）", ["louder"], "loud 的比較級是 louder。much louder＝大聲很多。"],
        ["f", "cmp", "That movie was a lot ______ than this one.（lousy）", ["lousier"], "lousy 字尾是 y：去 y 加 ier → lousier。"],
        ["f", "cmp", "Tim is a little ______ than Paul.（tall）", ["taller"], "tall → taller。a little taller＝高一點點。"],
        ["m", "cmp", "There are two boys on the stage. ___ boy is singing. (He is taller than the other boy.)", ["The taller", "The tallest", "Taller", "A tall"], 0, "只有兩個人時，「比較…的那一個」用 the ＋ 比較級：the taller boy。"],
        ["m", "cmp", "Two girls are embarrassed. Pam is more embarrassed. Pam is ___ girl.", ["the more embarrassed", "the most embarrassed", "more embarrassed", "embarrasseder"], 0, "embarrassed 字很長，比較級用 more embarrassed；兩個人裡比較…的那一個要加 the。"],
        ["t", "cmp", "This sentence is correct: Paul's camera is very nicer than mine.", false, "比較級前面不能用 very，要用 much／a lot／a little：much nicer。"],
        // 2. 有禮貌的請求：Would you mind Ving／if…?、Could you…?
        ["m", "pol", "Would you mind ___ the door?", ["opening", "open", "to open", "opened"], 0, "Would you mind 後面接動詞 ing：Would you mind opening the door?"],
        ["m", "pol", "Would you mind if I ___ here?", ["sit", "sitting", "to sit", "sits"], 0, "Would you mind if I ＋ 原形動詞？"],
        ["m", "pol", "Would you mind turning off your phone? — You say OK. What do you say?", ["No, not at all.", "Yes, I mind.", "Yes, please.", "No, I won't."], 0, "mind 是「介意」。回答 No＝我不介意＝好，沒問題。"],
        ["t", "pol", "Would you mind…? — If you answer \"Yes\", it means \"OK, I will do it.\"", false, "Yes 是「我介意」＝不太好。答應要說 No, not at all. 或 Of course not."],
        ["m", "pol", "Could you ___ another photo for us, please?", ["take", "taking", "to take", "took"], 0, "Could you ＋ 原形動詞？"],
        ["f", "pol", "Would you mind ______ English?（speak）", ["speaking"], "Would you mind ＋ Ving：speaking。注意 speak 加 ing 是 speaking（不是 speeking）。"],
        // 3. 建議：Why don't…? / Let's…
        ["m", "sug", "Why don't we ___ Becky out for ice cream?", ["take", "taking", "to take", "took"], 0, "Why don't we ＋ 原形動詞？＝我們何不…？"],
        ["m", "sug", "Let's ___ to the concert tonight!", ["go", "going", "to go", "goes"], 0, "Let's ＋ 原形動詞。"],
        ["m", "sug", "Which sentence is correct?", ["Why don't we make puppets together?", "Why we don't make puppets together?", "Why don't we making puppets together?", "Let's making puppets together."], 0, "Why don't we ＋ 原形動詞 ＋ …？"],
        ["o", "sug", "Put the words in order.", ["Why", "don't", "we", "go", "to", "the", "show?"], "Why don't we ＋ 原形動詞？"],
        ["o", "sug", "Put the words in order.", ["Let's", "put", "on", "a", "play", "together."], "Let's ＋ 原形動詞。"],
        ["o", "pol", "Put the words in order.", ["Would", "you", "mind", "speaking", "English?"], "Would you mind ＋ Ving？"],
        ["o", "pol", "Put the words in order.", ["Could", "you", "take", "another", "photo?"], "Could you ＋ 原形動詞？"],
        // 4. 感官形容詞：-looking／-sounding
        ["m", "sense", "The man looks lazy. → He is a ___ man.", ["lazy-looking", "lazy-sounding", "lazily-looking", "look-lazy"], 0, "看起來…的：形容詞 ＋ -looking。"],
        ["m", "sense", "Her voice sounds tired. → She has a ___ voice.", ["tired-sounding", "tired-looking", "tiring-sound", "sound-tired"], 0, "聽起來…的：形容詞 ＋ -sounding。"],
        ["f", "sense", "The bully looks mean. → He is a ______ boy.", ["mean-looking", "mean looking"], "看起來很兇的＝mean-looking。"],
        ["f", "sense", "The dog sounds angry. → It is an ______ dog.", ["angry-sounding", "angry sounding"], "聽起來很生氣的＝angry-sounding。前面是母音開頭，所以用 an。"],
        ["m", "sense", "What does \"a frustrated-looking girl\" mean?", ["一個看起來很沮喪的女孩", "一個聽起來很沮喪的女孩", "一個讓人沮喪的女孩", "一個不沮喪的女孩"], 0, "-looking＝看起來…的。"],
        // 5. 字的家族：字首、字尾、名詞與動詞
        ["m", "fam", "A person who performs on stage is a ___.", ["performer", "performance", "performing", "perform"], 0, "動詞 ＋ -er＝做這件事的人：perform → performer。"],
        ["m", "fam", "The ___ was fantastic. Everyone gave them a big hand. (noun)", ["performance", "perform", "performer", "performed"], 0, "perform（動詞）→ performance（表演，名詞）。"],
        ["m", "fam", "A person who takes photographs is a ___.", ["photographer", "photograph", "photography", "photo"], 0, "photograph ＋ -er → photographer 攝影師。"],
        ["m", "fam", "A person who reports news is a ___.", ["reporter", "report", "reporting", "reports"], 0, "report ＋ -er → reporter。"],
        ["m", "fam", "What does \"unhappy\" mean?", ["不快樂的", "很快樂的", "再快樂一次", "快樂的人"], 0, "字首 un-／dis-＝不；re-＝再一次。"],
        ["m", "fam", "In \"careless\", what does -less mean?", ["沒有…", "充滿…", "做…的人", "再一次"], 0, "-less＝沒有（careless 不小心的）；-ful＝充滿（careful 小心的）。"],
        ["m", "fam", "What does \"redo\" mean?", ["再做一次", "不做", "做…的人", "很會做"], 0, "字首 re-＝再一次。"],
        ["m", "fam", "PHO-to-graph or pho-TO-graph? Where is the stress in \"photograph\"?", ["PHO-to-graph（第 1 個音節）", "pho-TO-graph（第 2 個音節）", "pho-to-GRAPH（第 3 個音節）", "沒有重音"], 0, "PHOtograph 重音在第 1 個音節；phoTOGrapher 重音在第 2 個音節。"],
        ["m", "fam", "Where is the stress in \"photographer\"?", ["pho-TOG-ra-pher（第 2 個音節）", "PHO-tog-ra-pher（第 1 個音節）", "pho-tog-RA-pher（第 3 個音節）", "pho-tog-ra-PHER（第 4 個音節）"], 0, "photographer 重音跑到第 2 個音節。"],
        ["m", "fam", "Which word means 布料?", ["cloth", "clothes", "clothing", "clothe"], 0, "cloth 布料；clothes／clothing 衣服。measure the cloth＝量布料。"]
      ],
      gramLesson: {cmp: 1, pol: 1, sug: 2, sense: 2, fam: 2},   // 課程表：Lesson 1 上課本 p.6、Lesson 2 起上 p.7
      readLesson: 4,                                           // 短文閱讀 p.10：Lesson 4
      gramName: {cmp: "比較級：a lot／much／a little", pol: "有禮貌的請求：Would you mind…? Could you…?", sug: "建議：Why don't we…? Let's…", sense: "-looking／-sounding", fam: "字的家族：字首字尾"},
      // 閱讀短文（自己寫的，主題跟課本單元一樣：表演、劇場、海報）
      read: [
        {p: "William Shakespeare lived in England about 400 years ago. He wrote 38 plays and more than 100 poems. His group of actors put on plays at the Globe Theatre in London. Today, people all over the world still perform his plays.",
         qs: [["m", "How many plays did Shakespeare write?", ["38", "100", "400", "18"], 0, "He wrote 38 plays and more than 100 poems."],
              ["m", "Where did his actors put on plays?", ["at the Globe Theatre", "at a museum", "at a school", "at the Colosseum"], 0, "His group of actors put on plays at the Globe Theatre."],
              ["t", "Nobody performs Shakespeare's plays today.", false, "Today, people all over the world still perform his plays."]]},
        {p: "The Colosseum is in Rome, Italy. It is about 2,000 years old. About 50,000 people could sit and watch shows there. It had 80 entrances, so everyone could leave in just a few minutes. There were tunnels under the floor for animals and fighters.",
         qs: [["m", "How old is the Colosseum?", ["about 2,000 years old", "about 400 years old", "about 50,000 years old", "about 80 years old"], 0, "It is about 2,000 years old."],
              ["m", "Why could people leave the Colosseum quickly?", ["It had 80 entrances.", "It was very small.", "There were only 50 people.", "People ran through the tunnels."], 0, "It had 80 entrances, so everyone could leave in just a few minutes."],
              ["t", "The animals waited in tunnels under the floor.", true, "There were tunnels under the floor for animals and fighters."]]},
        {p: "★ Sunny Town Music Show ★  Saturday, December 20, 7:00 p.m. at City Hall.  Tickets: Kids $100, Adults $250.  The first 50 people get a free drink.  No video cameras, please!",
         qs: [["m", "What time does the show start?", ["7:00 p.m.", "7:00 a.m.", "12:20 p.m.", "2:50 p.m."], 0, "海報上寫 7:00 p.m.（晚上 7 點）。"],
              ["m", "How much do one adult and two kids pay?", ["$450", "$350", "$600", "$200"], 0, "$250 ＋ $100 × 2 ＝ $450。"],
              ["t", "You can record the show with a video camera.", false, "海報寫 No video cameras, please!（不能帶攝影機）"]]},
        {p: "Becky has a dance recital tomorrow night. She has been practicing for six weeks, but she is still nervous. Her best buddy Pam wants to keep her calm. \"Why don't we take her out for ice cream after the show?\" Pam asks.",
         qs: [["m", "When is Becky's dance recital?", ["tomorrow night", "tonight", "six weeks ago", "last night"], 0, "Becky has a dance recital tomorrow night."],
              ["m", "How does Becky feel?", ["nervous", "bored", "angry", "lazy"], 0, "She is still nervous."],
              ["m", "What does Pam want to do after the show?", ["take Becky out for ice cream", "buy Becky flowers", "record the show", "make puppets"], 0, "Why don't we take her out for ice cream after the show?"]]}
      ],
      // 聽音辨字（像補習班小考 LISTENING：圈出聽到的字）
      snd: [["measured", "measures", 1], ["prepared", "prepares", 2], ["designed", "designs", 4], ["recorded", "records", 4], ["picked", "picks", 1],
            ["costumes", "costume", 4], ["puppets", "puppet", 3], ["reporters", "reporter", 2], ["concerts", "concert", 2], ["theaters", "theater", 3],
            ["passed", "past", 3], ["cloth", "clothes", 1], ["took", "take", 4], ["made", "make", 3], ["louder", "loud", 1]],   // 第三格＝第幾堂教的
      // 小考 Writing：看情境，用完整的英文句子回答（Past／Now／Future 時態要對）
      write: [
        {tag: "Past", sit: "上週五，Yuna 的班上在學校表演了一齣戲。", q: "What did Yuna's class do last Friday?", use: "put on", L: 1, ans: "They put on a play last Friday."},
        {tag: "Now", sit: "現在，記者正在用攝影機錄表演。", q: "What is the reporter doing now?", use: "record", L: 4, ans: "The reporter is recording the show with a video camera."},
        {tag: "Future", sit: "明天 Becky 要上台跳舞，朋友們會在表演前跟她說「祝演出成功！」", q: "What will Becky's friends say to her before the show?", use: "Break a leg", L: 4, ans: "They will say, \"Break a leg!\""},
        {tag: "Past", sit: "音樂會結束後，觀眾給歌手們熱烈的掌聲。", q: "What did the audience do after the concert?", use: "big hand", L: 2, ans: "They gave the singers a big hand."},
        {tag: "Now", sit: "Pam 現在正在量布料，要做戲服。", q: "What is Pam doing now?", use: "measuring", L: 1, ans: "She is measuring the cloth for the costumes."},
        {tag: "Past", sit: "昨天下課時，一個惡霸一直找 Tim 的碴。", q: "What happened to Tim yesterday?", use: "picked on", L: 1, ans: "A bully picked on Tim yesterday."},
        {tag: "Now", sit: "你想請攝影師再幫大家拍一張團體照，要有禮貌地問。", q: "What can you say to the photographer?", use: "Could you", L: 1, ans: "Could you take another group photo, please?"},
        {tag: "Now", sit: "音樂會的票 500 元，電影票 200 元。", q: "Which ticket is more expensive?（用 a lot ＋ 比較級）", use: "a lot", L: 1, ans: "The concert ticket is a lot more expensive than the movie ticket."}
      ]
    },
    // ════════ Unit 2 Behavior（2026-12-08 家長：先做 Unit 2、3）════════
    //   跟讀用 Claude 自己寫的練習句（文法句型、對話重點、故事讀本 Ch.2 重點重述、短文重點重述），放在英文 App 的 BOOK_SEED.yuna，家長不用上傳。
    //   上課日期是預估（1/1 元旦先當放假），照聯絡簿再改。Spelling Words 照課本 p.64 拼字表每 6 個一堂（跟英文 App u2-voc 同順序）。
    {
      no: 2, key: "u2", title: "Unit 2 Behavior", pages: "p.12–19",
      lessons: ["2026-12-18", "2026-12-23", "2026-12-25", "2026-12-30", "2027-01-06", "2027-01-08"],
      plan: [
        {L: 1, w: "p.14 文法句型（stop／進行式）＋p.16 對話重點", wb: ["u2-L1-w"], r: "故事讀本 Ch.2 pp.20–25 重點重述", rb: ["u2-L1-story"]},
        {L: 2, w: "p.15 文法句型（had been／remember・forget／turn）", wb: ["u2-L2-w"], r: "故事讀本 pp.26–29 重點重述", rb: ["u2-L2-story"]},
        {L: 3, w: "故事讀本 pp.30–31 重點重述", wb: ["u2-L3-w"], r: "故事讀本 pp.31–32 重點重述", rb: ["u2-L3-story"]},
        {L: 4, w: "p.18 短文 Bullying 重點重述", wb: ["u2-L4-w"], r: "p.18 短文 The Golden Rule 重點重述", rb: ["u2-L4-r"]}
      ],
      words: [
        ["beat (someone) up", "痛打（某人）", "v.", "beat", 1],
        ["behave well", "表現良好", "v.", "behaved", 1],
        ["blame", "責備", "v.", "blamed", 1],
        ["impolite", "無禮的", "adj.", "", 1],
        ["now and then", "有時", "adv.", "", 1],
        ["warn", "警告", "v.", "warned", 1],
        ["Drive (someone) crazy.", "逼瘋（某人）。", "idiom", "", 2],
        ["get along with others", "與他人相處和睦", "v.", "got", 2],
        ["listen to both sides of the story", "聽取兩方對此事的說法", "v.", "listened", 2],
        ["on purpose", "故意", "adv.", "", 2],
        ["tell on", "告發", "v.", "told", 2],
        ["threaten to hurt", "威脅要傷害", "v.", "threatened", 2],
        ["Bite off more than you can chew.", "自不量力。", "idiom", "", 3],
        ["care about", "對…關心", "v.", "cared", 3],
        ["exhausted", "精疲力竭的", "adj.", "", 3],
        ["think twice", "三思", "v.", "thought", 3],
        ["treat others politely", "待人有禮", "v.", "treated", 3],
        ["trip", "絆倒", "v.", "tripped", 3],
        ["by accident", "偶然地；不小心", "adv.", "", 4],
        ["catch up to", "追上；趕上", "v.", "caught", 4],
        ["get in trouble", "惹上麻煩", "v.", "got", 4],
        ["get revenge (on)", "向…報復", "v.", "got", 4],
        ["Shut up!", "閉嘴！", "idiom", "", 4],
        ["successful", "成功的", "adj.", "", 4]
      ],
      syn: [
        ["treat others politely", "treat others kindly"], ["exhausted", "really tired"], ["impolite", "rude"], ["now and then", "sometimes"],
        ["beat (someone) up", "hit someone many times"], ["Drive (someone) crazy.", "Really annoy someone."], ["Bite off more than you can chew.", "Try to do something that is too hard for you."],
        ["by accident", "not on purpose"]
      ],
      gram: [
        // 1. Stop：stop (someone) from Ving／stop to V／stop Ving（p.14）
        ["m", "stop", "The lifeguard stopped Jimmy ___ into the pool.", ["from jumping", "to jump", "jump", "jumped"], 0, "stop (someone) from Ving＝阻止某人做…"],
        ["m", "stop", "Alice was walking. Then she stopped ___ her shoe. (她停下來去綁鞋帶)", ["to tie", "tying", "from tying", "tie"], 0, "stop to V＝停下來，去做另一件事。"],
        ["m", "stop", "Chuck was exhausted, so he stopped ___. (他不游了)", ["swimming", "to swim", "swim", "from swim"], 0, "stop Ving＝停止正在做的事。"],
        ["t", "stop", "\"Tim stopped to eat.\" means Tim didn't eat anymore.", false, "stop to eat＝停下來去吃東西；stop eating 才是不吃了。"],
        ["o", "stop", "Put the words in order.", ["The", "teacher", "stopped", "him", "from", "fighting."], "stop (someone) from Ving。"],
        // 2. 進行式：現在進行、現在完成進行（since／for）、過去進行（when／while）（p.14）
        ["m", "cont", "Becky ___ since 9:00. (她從九點一直在讀書)", ["has been reading", "is reading", "was reading", "reads"], 0, "現在完成進行式 have/has been ＋ Ving；since＋時間點。"],
        ["m", "cont", "Paul has been playing chess ___ two hours.", ["for", "since", "at", "in"], 0, "for＋一段時間；since＋時間點。"],
        ["m", "cont", "I was eating dinner ___ the phone rang.", ["when", "while", "since", "for"], 0, "(was/were Ving) when (過去式)：正在…的時候，…發生了。"],
        ["m", "cont", "___ Mom was cooking, Dad was washing the car.", ["While", "Since", "For", "Until"], 0, "While ＋ 過去進行式：在…的時候。"],
        ["f", "cont", "The kids were ______ when it started to rain.（swim）", ["swimming"], "過去進行式 were ＋ Ving；swim 要重複 m：swimming。"],
        // 3. 過去完成進行式 had been Ving（p.15）
        ["m", "pp", "Dad ___ for two hours when Mom woke him up.", ["had been sleeping", "has been sleeping", "is sleeping", "sleeps"], 0, "過去某個時間點之前一直在做：had been ＋ Ving。"],
        ["f", "pp", "We had been ______ for an hour when the bus finally came.（wait）", ["waiting"], "had been ＋ Ving：waiting。"],
        // 4. Remember／Forget（p.15）
        ["m", "rf", "Don't forget ___ the door when you leave.", ["to lock", "locking", "lock", "locked"], 0, "forget to V＝忘了要去做。"],
        ["m", "rf", "I remember ___ this movie last year. (我記得看過)", ["watching", "to watch", "watch", "watched"], 0, "remember Ving＝記得做過。"],
        ["m", "rf", "Remember ___ your homework tonight!", ["to do", "doing", "do", "did"], 0, "remember to V＝記得要去做。"],
        ["m", "rf", "Do you remember ___ a knot?", ["how to tie", "how tying", "tying how", "to how tie"], 0, "remember how to V＝記得怎麼做。"],
        ["t", "rf", "\"I forgot calling Grandma.\" means I didn't call Grandma.", false, "沒打電話要說 I forgot to call Grandma.；forget Ving 是忘記自己做過。"],
        ["o", "rf", "Put the words in order.", ["Remember", "to", "treat", "others", "politely."], "remember to V。"],
        // 5. turn 片語動詞（p.15）
        ["m", "turn", "It's dark. Please ___ the light.", ["turn on", "turn off", "turn over", "turn around"], 0, "turn on＝打開（燈、電器）。"],
        ["m", "turn", "The music is too loud. Can you ___?", ["turn it down", "turn it up", "turn it into", "turn it on"], 0, "turn down＝調小聲；turn up＝調大聲。"],
        ["m", "turn", "Someone called my name, so I ___.", ["turned around", "turned off", "turned down", "turned on"], 0, "turn around＝轉身。"],
        ["m", "turn", "The magician turned the rabbit ___ a bird.", ["into", "on", "up", "off"], 0, "turn A into B＝把 A 變成 B。"]
      ],
      gramLesson: {stop: 1, cont: 1, pp: 2, rf: 2, turn: 2},
      readLesson: 4,
      gramName: {stop: "Stop：from Ving／to V／Ving", cont: "進行式：has been／was Ving", pp: "過去完成進行式 had been Ving", rf: "Remember／Forget＋Ving／to V", turn: "turn 片語動詞"},
      // 閱讀短文（自己寫的，主題跟課本一樣：霸凌、黃金律、學校給家長的信）
      read: [
        {p: "Bullying means hurting or scaring another person again and again. Bullies may hit, push, or say mean things. Bullying can happen at school, at the park, or even on the Internet. If someone bullies you, tell a teacher or your parents right away.",
         qs: [["m", "Where can bullying happen?", ["at school, at the park, or on the Internet", "only at home", "only on the bus", "only at the hospital"], 0, "Bullying can happen at school, at the park, or even on the Internet."],
              ["m", "What should you do if someone bullies you?", ["tell a teacher or your parents right away", "get revenge", "keep it a secret", "beat him up"], 0, "Tell a teacher or your parents right away."],
              ["t", "Bullying only means hitting people.", false, "Bullies may hit, push, or say mean things.（說難聽的話也是霸凌）"]]},
        {p: "The Golden Rule is a very old idea: treat others the way you want to be treated. If you want people to be kind to you, be kind to them. If you don't like being laughed at, don't laugh at others. When everyone follows this rule, it is easier to get along with others.",
         qs: [["m", "What does the Golden Rule say?", ["Treat others the way you want to be treated.", "Always win the game.", "Never talk to strangers.", "Get revenge on bullies."], 0, "treat others the way you want to be treated"],
              ["m", "If you don't like being laughed at, what should you do?", ["Don't laugh at others.", "Laugh louder.", "Tell on everyone.", "Shut up."], 0, "If you don't like being laughed at, don't laugh at others."],
              ["t", "The Golden Rule is a new idea.", false, "It is a very old idea."]]},
        {p: "Dear Parents, On Sports Day, a student threatened to hurt a classmate. The classmate tripped her by accident, but she thought he did it on purpose. The teacher listened to both sides of the story. This is her first warning. Students who get three warnings will get in big trouble. — Principal Smith",
         qs: [["m", "Why was the student angry?", ["She thought the classmate tripped her on purpose.", "She lost the race.", "She forgot her shoes.", "Her teacher blamed her."], 0, "she thought he did it on purpose"],
              ["m", "How many warnings has the student got?", ["one", "two", "three", "none"], 0, "This is her first warning."],
              ["t", "The teacher only listened to the student who was angry.", false, "The teacher listened to both sides of the story."]]}
      ],
      // 故事讀本 The Bully's Revenge Ch.2 的理解題（自己出的）：[m|t, 題目, 選項|對錯, 答案, 解說, 第幾堂]
      story: [
        ["m", "Why did Wally turn around when he saw the bully?", ["He didn't want any trouble.", "He forgot his money.", "He wanted to go home.", "He saw Becky."], 0, "Wally 看到惡霸，不想惹麻煩，所以轉身走另一個方向。", 1],
        ["t", "When the bullies left, they pushed Wally by accident.", false, "他們是故意（on purpose）推 Wally 的。", 1],
        ["m", "How did the puppet show for the parents go?", ["It was very successful.", "Nobody came.", "It was a lousy show.", "It rained."], 0, "表演很成功，父母很感動，孩子們很自豪。", 1],
        ["m", "Where was Wally when the bully came on the first day of school?", ["at his locker", "in the restroom", "at the store", "at the hospital"], 0, "Wally 在置物櫃拿數學課本。", 2],
        ["t", "The bullies cared about being late for class.", false, "惡霸說他們不在乎遲到。", 2],
        ["m", "Who told the boys to go to class?", ["a teacher", "the principal", "Pam", "Wally's mom"], 0, "一位老師從教室出來，叫他們進教室上課。", 2],
        ["m", "What did the bullies do now and then?", ["tried to trip Wally", "gave Wally presents", "helped Wally with homework", "made puppets"], 0, "他們有時想絆倒 Wally、打掉他的書、推他。", 3],
        ["m", "What did Pam want Wally to do?", ["tell on the bully", "fight the bully", "change schools", "stop talking to her"], 0, "Pam 叫他去告發惡霸（tell on him）。", 3],
        ["t", "Pam warned Wally, \"Don't bite off more than you can chew.\"", true, "Pam 提醒他不要不自量力。", 3]
      ],
      snd: [["warned", "warns", 1], ["blamed", "blames", 1], ["behaved", "behaves", 1], ["beat", "bit", 1],
            ["threatened", "threatens", 2], ["told", "tell", 2], ["listened", "listens", 2], ["sides", "side", 2],
            ["tripped", "trips", 3], ["cared", "cares", 3], ["treated", "treats", 3], ["thought", "taught", 3],
            ["caught", "catch", 4], ["successful", "success", 4], ["accident", "accidents", 4], ["trouble", "troubles", 4]],
      write: [
        {tag: "Past", sit: "昨天在游泳池，Jimmy 不小心絆倒了 Tim。", q: "What happened at the pool yesterday?", use: "by accident", L: 4, ans: "Jimmy tripped Tim by accident."},
        {tag: "Now", sit: "Paul 從下午三點開始玩遊戲，現在五點了，他還在玩。", q: "How long has Paul been playing the game?", use: "has been", L: 1, ans: "He has been playing the game for two hours."},
        {tag: "Future", sit: "明天要上游泳課，Becky 會記得帶泳衣。", q: "What will Becky remember to do tomorrow?", use: "remember to", L: 2, ans: "She will remember to bring her swimsuit."},
        {tag: "Past", sit: "救生員阻止 Jimmy 跳進泳池。", q: "What did the lifeguard do?", use: "stopped", L: 1, ans: "The lifeguard stopped Jimmy from jumping into the pool."},
        {tag: "Past", sit: "Patty 威脅要傷害一個同學，結果惹上麻煩。", q: "Why did Patty get in trouble?", use: "threatened to hurt", L: 2, ans: "She got in trouble because she threatened to hurt a classmate."},
        {tag: "Now", sit: "老師現在正在聽兩邊的說法。", q: "What is the teacher doing now?", use: "listening to both sides", L: 2, ans: "The teacher is listening to both sides of the story."},
        {tag: "Future", sit: "Chuck 明天要跑很遠的比賽，跑完一定會累壞。", q: "How will Chuck feel after the race?", use: "exhausted", L: 3, ans: "He will feel exhausted after the race."},
        {tag: "Past", sit: "Tim 跑得很快，追上了 Paul。", q: "What did Tim do?", use: "caught up to", L: 4, ans: "Tim caught up to Paul."}
      ]
    },
    // ════════ Unit 3 Helping Others ════════
    {
      no: 3, key: "u3", title: "Unit 3 Helping Others", pages: "p.20–27",
      lessons: ["2027-01-13", "2027-01-15", "2027-01-20", "2027-01-22", "2027-01-27", "2027-02-03"],
      plan: [
        {L: 1, w: "p.22 文法句型（who／whom／whose／which）＋p.24 對話重點", wb: ["u3-L1-w"], r: "故事讀本 Ch.3 pp.36–39 重點重述", rb: ["u3-L1-story"]},
        {L: 2, w: "p.23 文法句型（what 子句、look／watch／find）", wb: ["u3-L2-w"], r: "故事讀本 pp.40–43 重點重述", rb: ["u3-L2-story"]},
        {L: 3, w: "故事讀本 pp.44–45 重點重述", wb: ["u3-L3-w"], r: "故事讀本 pp.46–48 重點重述", rb: ["u3-L3-story"]},
        {L: 4, w: "p.26 短文 The Red Cross 重點重述", wb: ["u3-L4-w"], r: "p.26 短文 Guide Dogs 重點重述", rb: ["u3-L4-r"]}
      ],
      words: [
        ["feel sorry for (someone)", "為（某人）感到難過", "v.", "felt", 1],
        ["lean against a tree", "倚靠著樹", "v.", "leaned", 1],
        ["punish the thief (thieves)", "懲罰小偷", "v.", "punished", 1],
        ["respect your elders", "尊重你的長輩", "v.", "respected", 1],
        ["restroom", "廁所", "n.", "", 1],
        ["stranger", "陌生人", "n.", "", 1],
        ["a blank piece of paper", "一張空白的紙", "n.", "", 2],
        ["check e-mail", "查看電子郵件", "v.", "checked", 2],
        ["get a computer virus", "電腦中毒", "v.", "got", 2],
        ["play a video", "播放一部影片", "v.", "played", 2],
        ["use the Internet", "使用網路", "v.", "used", 2],
        ["volunteer to help", "自願幫忙", "v.", "volunteered", 2],
        ["donate old clothing", "捐贈舊衣物", "v.", "donated", 3],
        ["explain the plan", "解釋計畫", "v.", "explained", 3],
        ["fold a blanket", "摺毯子", "v.", "folded", 3],
        ["in the front of the bus", "在公車車廂前端", "adv.", "", 3],
        ["pass out lunchboxes", "發放午餐盒", "v.", "passed", 3],
        ["send a message", "發送一則訊息", "v.", "sent", 3],
        ["depend on your parents", "依賴你的父母", "v.", "depended", 4],
        ["give out your e-mail address", "公佈你的電郵帳號", "v.", "gave", 4],
        ["in the back of the bus", "在公車車廂後端", "adv.", "", 4],
        ["plan a field trip", "計劃校外教學", "v.", "planned", 4],
        ["sharpen a pencil", "削鉛筆", "v.", "sharpened", 4],
        ["show up on time", "準時出席", "v.", "showed", 4]
      ],
      syn: [
        ["donate old clothing", "give away old clothing"], ["pass out lunchboxes", "hand out lunchboxes"], ["give out your e-mail address", "hand out your e-mail address"],
        ["show up on time", "arrive on time"], ["a blank piece of paper", "an empty piece of paper"], ["restroom", "bathroom"], ["stranger", "someone you don't know"],
        ["respect your elders", "respect older people"]
      ],
      gram: [
        // 1. 關係代名詞 who／whom／whose；that／which（p.22）
        ["m", "rel", "We met the astronaut ___ went to the moon.", ["who", "whose", "which", "what"], 0, "人當主詞用 who。"],
        ["m", "rel", "Susie knows the musician ___ trumpet broke.", ["whose", "who", "whom", "which"], 0, "「…的」用 whose：whose trumpet。"],
        ["m", "rel", "I like the vet ___ we visited yesterday.", ["whom", "whose", "which", "what"], 0, "人當受詞用 whom（口語也可以用 who）。"],
        ["m", "rel", "Dad drank the juice ___ was in the refrigerator.", ["which", "who", "whom", "whose"], 0, "東西用 which 或 that。"],
        ["m", "rel", "The boy picked up the bottle ___ was in the trash.", ["that", "who", "whom", "whose"], 0, "東西用 that／which。"],
        ["f", "rel", "The girl ______ is planning the field trip is smiling.（關係代名詞）", ["who", "that"], "人當主詞：who（也可以用 that）。"],
        ["o", "rel", "Put the words in order.", ["I", "helped", "the", "man", "whose", "car", "broke."], "whose＋名詞＝…的。"],
        ["t", "rel", "We use \"which\" or \"that\" for things and animals.", true, "東西、動物用 which／that；人才用 who／whom。"],
        // 2. 名詞子句 what（p.23）：問句裡用直述句順序
        ["m", "what", "I showed Mom ___ I made at school.", ["what", "which", "who", "whose"], 0, "what＝…的東西（名詞子句）。"],
        ["m", "what", "Do you know what ___?", ["he did", "did he do", "does he did", "he does did"], 0, "問句裡的名詞子句用直述句順序：what he did。"],
        ["o", "what", "Put the words in order.", ["Tell", "me", "what", "you", "lost."], "what ＋ 主詞 ＋ 動詞。"],
        ["t", "what", "\"I don't know what did happen.\" is correct.", false, "要說 I don't know what happened."],
        // 3. 看的字：notice／look at／see／watch／look around／look for／find／look up（p.23）
        ["m", "see", "I'm ___ my keys. Have you seen them?", ["looking for", "looking at", "watching", "noticing"], 0, "look for＝尋找。"],
        ["m", "see", "Let's ___ a video about guide dogs.", ["watch", "look", "notice", "look for"], 0, "看影片、電視用 watch。"],
        ["m", "see", "Did you ___ the new girl? She has red shoes.", ["notice", "look for", "look up", "look around"], 0, "notice＝注意到。"],
        ["m", "see", "I don't know this word. I'll ___ in the dictionary.", ["look it up", "look for it", "look at it", "watch it"], 0, "look up＝查（字典）。"],
        ["m", "see", "Finally, I ___ my toy car under the bed!", ["found", "looked for", "looked", "watched"], 0, "find（found）＝找到；look for 只是「在找」。"]
      ],
      gramLesson: {rel: 1, what: 2, see: 2},
      readLesson: 4,
      gramName: {rel: "關係代名詞 who／whom／whose／which／that", what: "名詞子句 what…", see: "看的字：look for／watch／notice／find"},
      read: [
        {p: "About 160 years ago, Henry Dunant saw a terrible battle. Many soldiers were hurt, and nobody helped them. He felt sorry for them, so he started the Red Cross. Today, the Red Cross helps people who are hurt in wars, looks for missing soldiers, and protects people who are not soldiers.",
         qs: [["m", "Who started the Red Cross?", ["Henry Dunant", "a soldier who was hurt", "a doctor in a hospital", "a king"], 0, "Henry Dunant started the Red Cross."],
              ["m", "Why did he start the Red Cross?", ["He felt sorry for the hurt soldiers.", "He wanted to be a soldier.", "He wanted money.", "He liked battles."], 0, "He felt sorry for them, so he started the Red Cross."],
              ["t", "The Red Cross only helps soldiers.", false, "It also protects people who are not soldiers."]]},
        {p: "Guide dogs help people who are blind. They lead their owners safely down the street. A guide dog understands only simple commands. If a command is dangerous, the dog will not obey it. Young guide dogs first learn to behave well. Then they train for two or three months.",
         qs: [["m", "Who do guide dogs help?", ["people who are blind", "people who are lost", "police officers", "farmers"], 0, "Guide dogs help people who are blind."],
              ["m", "What does a guide dog do if a command is dangerous?", ["It does not obey it.", "It runs away.", "It barks at the owner.", "It obeys it right away."], 0, "If a command is dangerous, the dog will not obey it."],
              ["t", "Guide dogs train for two or three years.", false, "They train for two or three months."]]},
        {p: "★ Donate Time! ★ Be a volunteer at Green Park Library. Read books to kids every Saturday from 10:00 to 12:00. You must be 10 years old or older. The first 100 volunteers get a free T-shirt. Sign up on our website. Please don't give out your password to anyone!",
         qs: [["m", "When do volunteers read to kids?", ["every Saturday from 10:00 to 12:00", "every Sunday at 2:00", "every day after school", "on Monday nights"], 0, "every Saturday from 10:00 to 12:00"],
              ["m", "Who can volunteer?", ["kids who are 10 or older", "only adults", "anyone who has a dog", "only teachers"], 0, "You must be 10 years old or older."],
              ["t", "Every volunteer gets a free T-shirt.", false, "只有前 100 位（The first 100 volunteers）有。"]]}
      ],
      story: [
        ["m", "What did the bully want from Wally?", ["the answers to the math test", "Wally's lunch", "Larry's video camera", "money"], 0, "惡霸要明天數學考試的答案。", 1],
        ["t", "All the answers Wally wrote down were right.", false, "Wally 寫的答案全部是錯的，想給惡霸一個教訓。", 1],
        ["m", "Why did the bully get up during the test?", ["to sharpen his pencil", "to go to the restroom", "to ask a question", "to open the window"], 0, "考試中惡霸起來削鉛筆。", 1],
        ["m", "What did the principal say the two boys planned to do?", ["cheat on the test", "fight after school", "skip class", "put on a show"], 0, "校長說他們兩個計劃作弊。", 2],
        ["m", "What did Wally's mom say after he explained everything?", ["You should have told us.", "Good job!", "Go to bed.", "That's funny."], 0, "媽媽說：你應該告訴我們的。", 2],
        ["t", "Wally's parents asked him a lot of questions.", false, "他的父母只是聽，沒有問任何問題。", 2],
        ["m", "Who sent Wally a video?", ["Larry", "Pam", "the bully", "the principal"], 0, "Larry 寄了影片給 Wally（Becky 給了他 e-mail）。", 3],
        ["m", "What did the video show?", ["what happened in the restroom", "the puppet show", "the math test", "a soccer game"], 0, "影片拍到昨天在廁所發生的事。", 3],
        ["t", "The principal punished Wally.", false, "校長決定不處罰 Wally；惡霸和同伴被停學一週。", 3]
      ],
      snd: [["leaned", "leans", 1], ["punished", "punishes", 1], ["felt", "fell", 1], ["strangers", "stranger", 1],
            ["checked", "checks", 2], ["played", "plays", 2], ["used", "uses", 2], ["volunteered", "volunteers", 2],
            ["folded", "folds", 3], ["sent", "send", 3], ["donated", "donates", 3], ["explained", "explains", 3],
            ["planned", "plans", 4], ["sharpened", "sharpens", 4], ["showed", "shows", 4], ["depended", "depends", 4]],
      write: [
        {tag: "Past", sit: "上週六，Becky 自願幫忙發午餐盒。", q: "What did Becky do last Saturday?", use: "volunteered", L: 3, ans: "She volunteered to pass out lunchboxes last Saturday."},
        {tag: "Now", sit: "那個靠著樹的男孩是 Paul 的哥哥。", q: "Who is the boy leaning against the tree?（用 who）", use: "who", L: 1, ans: "The boy who is leaning against the tree is Paul's brother."},
        {tag: "Future", sit: "明天全班要去校外教學，大家會準時到。", q: "What will the class do tomorrow?", use: "show up on time", L: 4, ans: "They will show up on time for the field trip."},
        {tag: "Past", sit: "Wally 昨天晚上傳了一則訊息給 Larry。", q: "What did Wally do last night?", use: "sent a message", L: 3, ans: "Wally sent a message to Larry last night."},
        {tag: "Past", sit: "Tim 打開一封奇怪的電子郵件，電腦就中毒了。", q: "What happened to Tim's computer?", use: "got a computer virus", L: 2, ans: "His computer got a computer virus."},
        {tag: "Now", sit: "媽媽正在摺毯子，要捐出去。", q: "What is Mom doing now?", use: "folding", L: 3, ans: "She is folding a blanket."},
        {tag: "Future", sit: "下週我們要把舊衣服捐出去。", q: "What will we do next week?", use: "donate", L: 3, ans: "We will donate our old clothing next week."},
        {tag: "Now", sit: "一個陌生人在網路上問你的電子郵件地址。", q: "Should you give out your e-mail address to a stranger?", use: "shouldn't", L: 4, ans: "No, I shouldn't give out my e-mail address to a stranger."}
      ]
    }
  ]
};

// ════════════════════════════════════════════════════════════════
//  跟英文 App 的紀錄接起來（學科測驗、地圖都會呼叫 TH9.syncApp）
//  ❤️2 單字・口說 ＝ 英文 App 單字小考「唸」的答對率（85% 以上 4 星、90% 以上黃心）
//  ❤️4 跟讀・對話（單元第 5 頁）、❤️7 跟讀・歌曲（單元第 8 頁）＝ 英文 App 跟讀的平均星數（拆成幾份就看最低的那份；4 星拿心、4.5 星以上黃心）
//  舊的 5 顆心換算（2026-12-06 家長）：舊單字心（唸、寫都 80%）→ ❤️3 拼寫也算拿到；舊閱讀心（第 7 頁跟讀 4 星）→ ❤️6；作業心不換算
//  作業小幫手：這個單元的作業訂正到全對（沒有錯、空白、看不清楚）才能考 ❤️9、❤️10 小考
// ════════════════════════════════════════════════════════════════
function TH_SETUP(T){
  if (!T) return;
  var get = function(k, d){ try{ var v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); }catch(e){ return d; } };
  var vals = function(o){ return Object.keys(o || {}).map(function(k){ return o[k]; }); };
  var SINCE = T.since || 0;   // Yuna：這天以前拍的是 Tree House 8
  T.units.forEach(function(u){ var m = String(u.pages).match(/(\d+)\D+(\d+)/); u.p0 = m ? +m[1] : 0; u.p1 = m ? +m[2] : 0; u.id = T.idp + "-" + u.no; u.T = T; u.re = new RegExp("unit\\s*(" + ["one","two","three","four","five","six","seven","eight","nine"][u.no - 1] + "|" + u.no + ")\\b", "i"); });
  function pageOf(x){ var p = +x.page; if (p > 0) return p; var m = String(x.title || "").match(/(?:^|[^a-z])p(?:age)?\.?\s*(\d{1,3})\b|第\s*(\d{1,3})\s*頁/i); return m ? +(m[1] || m[2]) : 0; }
  function inUnit(x, u){
    if (x.book && x.book !== T.short) return false;
    if (!x.book && (+x.at || 0) && +x.at < SINCE) return false;
    if (x.unit) return x.unit === u.key;
    var p = pageOf(x); if (p) return p >= u.p0 && p <= u.p1;
    return u.re.test(String(x.title || ""));
  }
  function appData(){
    var L = get("lessons", null), V = get("vocabSets", null), c = get("subEngCloud", {});
    // 這台的英文 App 紀錄＋雲端同步下來的紀錄合在一起（在 A 平板貼的課文、練的成績，B 電腦也看得到）
    var mix = function(a, b){ var out = (a || []).slice(), has = {}; out.forEach(function(x){ has[x.id] = 1; if (x.bookId) has[x.bookId + "|" + x.owner] = 1; }); (b || []).forEach(function(x){ if (x && !has[x.id] && !(x.bookId && has[x.bookId + "|" + x.owner])) out.push(x); }); return out; };
    return {L: mix(L, vals(c.lesson)), V: mix(V, vals(c.vocab))};
  }
  function hwList(){
    var out = [], seen = {};
    (get("hwHist", []) || []).concat(vals(get("subHwCloud", {}))).forEach(function(h){
      if (!h) return; var id = h.id || h.at; if (seen[id]) return; seen[id] = 1;
      var bad = h.bad; if (bad == null && Array.isArray(h.sections)){ bad = 0; h.sections.forEach(function(s){ (s.questions || []).forEach(function(q){ if (/^(wrong|blank|unclear)$/.test(q.status)) bad++; }); }); }
      out.push({id: id, at: h.at || 0, who: h.who, title: h.title || "", page: h.page, unit: h.unit, bad: bad == null ? 99 : bad});
    });
    return out;
  }
  // 跟讀一份課文的平均星數（沒唸的句子算 0）
  function lessonAvg(x, kidId){ var sc = (x.scores || {})[kidId] || {}, it = x.items || [], st = sc.stars || {}, sum = 0, done = 0; it.forEach(function(_, i){ sum += +st[i] || 0; if (st[i] != null) done++; }); return {avg: it.length ? sum / it.length : 0, done: done, n: it.length, at: sc.at || 0}; }
  // 同一頁可能拆成好幾份：每一份都要算，取最低的那份
  function pageRead(ls, page, kidId){
    var on = ls.filter(function(x){ return pageOf(x) === page; }); if (!on.length) return null;
    var grp = {}; on.forEach(function(x){ var k = x.group || ("i" + x.id); (grp[k] = grp[k] || []).push(x); });
    var best = null;
    Object.keys(grp).forEach(function(k){
      var g = grp[k].sort(function(a, b){ return (a.part || 0) - (b.part || 0); }), need = Math.max(g[0].parts || 1, g.length);
      var st = g.map(function(x){ return {x: x, s: lessonAvg(x, kidId)}; });
      var min = st.length < need ? 0 : Math.min.apply(null, st.map(function(o){ return o.s.avg; }));
      var miss = st.filter(function(o){ return o.s.avg < 4; })[0];
      var r = {min: min, first: (miss || st[0]).x, parts: need, done: st.some(function(o){ return o.s.done; }), okN: st.filter(function(o){ return o.s.avg >= 4; }).length};
      if (!best || r.min > best.min) best = r;
    });
    return best;
  }
  T.hwOk = function(u, kidId){
    var hs = hwList().filter(function(h){ return h.who === kidId && h.at >= SINCE && (String(h.unit || "") === "Unit " + u.no || (!h.unit && inUnit(h, u)) || u.re.test(String(h.unit || ""))); }).sort(function(a, b){ return b.at - a.at; });
    var ok = hs.filter(function(h){ return h.bad === 0; })[0];
    return {ok: !!ok, n: hs.length, bad: hs.length ? hs[0].bad : null};
  };
  // 回傳每一關從英文 App 來的狀態，並把星星寫進 subMap（地圖、學科測驗都讀這裡）
  // 每一顆心的名稱、內容（學科測驗單元頁、地圖都用）
  T.hearts = function(u){
    var H = [];
    (u.plan || []).forEach(function(p){
      var nW = (u.words || []).filter(function(w){ return w[4] === p.L; }).length;
      // 這堂沒有新的 Spelling Words（Howard 的 Lesson 4）：考寫＝複習前面教過的字，沒有考唸，考寫＋跟讀兩樣平均
      H.push({h: H.length + 1, kind: "w", L: p.L, bids: p.wb, noSay: !nW, name: "Lesson " + p.L + " 單字心", desc: nW ? "考寫＋考唸這堂 " + nW + " 個字，再跟讀 " + p.w + "（有考的幾樣平均 4 星，沒考的不算 0 分）" : "這堂沒有新單字：考寫複習前面教過的字，再跟讀 " + p.w + "（有考的平均 4 星，沒考的不算 0 分）"});
      H.push({h: H.length + 1, kind: "r", L: p.L, bids: p.rb, name: "Lesson " + p.L + " 跟讀心", desc: "跟讀 " + p.r + "（平均 4 星）"});
    });
    var n = (u.plan || []).length, qL = u.quizL || n + 1;   // quizL：上完第幾堂開小考（Yuna 第 5 堂 Review；Howard 第 4 堂上完，第 5 堂就考 Quiz）
    H.push({h: H.length + 1, kind: "q", quiz: 0, L: qL, name: "單元小考 A", desc: "照補習班考卷：聽力 3 題 12 分、拼寫 8 題 48 分、寫句子 4 題 40 分"});
    H.push({h: H.length + 1, kind: "q", quiz: 1, L: qL, name: "單元小考 B", desc: "換一份，小考 A 和前面錯過的優先"});
    return H;
  };
  var star = function(p){ return p >= 1 ? 5 : p >= 0.85 ? 4 : p >= 0.7 ? 3 : p >= 0.5 ? 2 : p > 0 ? 1 : 0; };
  var today = function(){ var t = new Date(); return t.getFullYear() + "-" + ("0" + (t.getMonth() + 1)).slice(-2) + "-" + ("0" + t.getDate()).slice(-2); };
  // 回傳每一顆心的狀態，並把星星寫進 subMap（地圖、學科測驗都讀這裡）
  T.syncApp = function(kidId, kidName){
    var d = appData(), out = {};
    var all = get("subMap", {}), k = String(kidName || "").toLowerCase(), m = all[k] = all[k] || {}, changed = false;
    T.units.forEach(function(u){
      var o = out[u.id] = {}, rec = m[u.id] || {best: 0, paid: 0, hist: []}, sg = rec.stages = rec.stages || {};
      if (!rec.v2){ if (Object.keys(sg).length) rec.oldStages = sg; sg = rec.stages = {}; var os = rec.oldStages || {}; if (os[9]) sg[9] = os[9]; if (os[10]) sg[10] = os[10]; rec.v2 = 1; changed = true; }   // 12/7 改成每堂 2 顆心：舊的小考星星留著
      var wr = rec.write || {};
      T.hearts(u).forEach(function(H){
        if (H.kind === "q") return;
        // 跟讀的課文：Yuna 是家長上傳的 th9-u1-L1-w；Howard 用英文 App 內建的課本課文（plan 的 wb／rb，可以好幾份，取平均）
        var keys = H.bids && H.bids.length ? H.bids : [T.bid + "-" + u.key + "-L" + H.L + "-" + H.kind];
        var found = keys.map(function(key){ return d.L.filter(function(x){ return x.bookId === key && (!x.owner || x.owner === kidId); })[0] || null; });
        var les = found.filter(function(x){ return x; }), sts = found.map(function(x){ return x ? lessonAvg(x, kidId) : {avg: 0, done: 0}; });
        var rdSt = sts.reduce(function(a, b){ return a + b.avg; }, 0) / keys.length, rdDone = sts.some(function(x){ return x.done; });
        var nextL = found.filter(function(x, i){ return x && sts[i].avg < 4; })[0] || les[0];
        var v = {link: nextL ? "#lesson=" + nextL.id : "", has: les.length === keys.length, read: rdSt, readInfo: les.length < keys.length ? (H.bids ? "英文 App 還沒有這份課文（打開英文 App 一次就會自動放進來）" : "跟讀課文還沒放（請爸媽在這頁上面按「📂 上傳課文檔」）") : rdDone ? "跟讀平均 " + rdSt.toFixed(1) + " 星" : "跟讀還沒開始"};
        var avg;
        if (H.kind === "w"){
          var vs = d.V.filter(function(x){ return x.bookId === u.key + "-L" + H.L + "-voc" && (!x.owner || x.owner === kidId); })[0], sayP = 0;
          // 2026-12-07 家長：英文 App 的「✏️ 考寫」也算考寫（跟學科測驗的考寫取比較好的）；沒考過的那樣不算 0 分，只平均有考的
          var sayT = false, spP = 0, spT = false;
          if (vs){ var sc = (vs.scores || {})[kidId] || {}, W = vs.words || [], a = 0, b = 0; W.forEach(function(_, i){ if ((sc.say || {})[i] === 1) a++; if ((sc.spell || {})[i] === 1) b++; }); sayP = W.length ? a / W.length : 0; spP = W.length ? b / W.length : 0; sayT = Object.keys(sc.say || {}).length > 0; spT = Object.keys(sc.spell || {}).length > 0; }
          var w0 = wr[H.L] || {}, sayS = star(sayP), wrT = !!(w0.n || w0.st) || spT;
          v.write = Math.max(w0.st || 0, spT ? star(spP) : 0); v.say = sayS; v.vlink = vs ? "#vocab=" + vs.id : "";
          v.sayInfo = !vs ? "英文 App 還沒有這堂的單字卡（重新整理英文 App 就會出現）" : sayT ? "考唸 " + Math.round(sayP * 100) + "%" : "考唸還沒考";
          v.tried = {write: wrT, say: !H.noSay && sayT, read: rdDone};
          var parts = []; if (wrT) parts.push(v.write); if (!H.noSay && sayT) parts.push(v.say); if (rdDone) parts.push(rdSt);
          avg = parts.length ? parts.reduce(function(x, y){ return x + y; }, 0) / parts.length : 0;
          if (H.noSay){ v.say = null; v.sayInfo = ""; }
        } else avg = rdSt;
        v.avg = avg;
        o[H.h] = v;
        var st = Math.min(5, Math.floor(avg + 1e-9)), c = avg >= 4.5 ? "y" : "r", s0 = sg[H.h] || {};
        if (st > (s0.st || 0) || (st >= 4 && c === "y" && s0.c !== "y") || avg > (s0.avg || 0) + 0.04){
          if (st >= 4 && !((s0.st || 0) >= 4)) s0.hd = today();   // 2026-12-07：第一次拿到這顆心的日子（每顆心 3 點用）
          s0.avg = Math.max(s0.avg || 0, avg); s0.st = Math.max(s0.st || 0, st); if (st >= 4 && (!s0.c || c === "y")) s0.c = c; s0.d = s0.d || today(); s0.src = "app"; sg[H.h] = s0; changed = true;
        }
      });
      o.hw = T.hwOk(u, kidId);
      var HS = T.hearts(u), Hh = [];
      HS.forEach(function(H){ if ((sg[H.h] || {}).st >= 4) Hh.push(sg[H.h].c || "r"); });
      if (JSON.stringify(Hh) !== JSON.stringify(rec.hearts || [])) changed = true;
      rec.hearts = Hh; rec.passN = Hh.length; rec.pass = Hh.length >= HS.length; rec.chest = Hh.length >= 5; rec.chest2 = rec.pass; rec.heartN = HS.length;
      rec.names = HS.map(function(H){ return H.name; });
      if (!rec.last && Hh.length){ rec.last = {d: today(), st: 0, s: 0, n: 0, comment: "英文 App 的紀錄換算"}; changed = true; }
      if (changed) m[u.id] = rec;
    });
    if (changed){ try{ localStorage.setItem("subMap", JSON.stringify(all)); }catch(e){} }
    out.changed = changed;
    return out;
  };
}
TH_SETUP(window.TH9);
// ════════════════════════════════════════════════════════════════
//  💗 每完成一顆心給 3 點（2026-12-07 家長）：補習班單元（TH9／TH5）每顆心第一次拿到時給一次
//  stages[h].hd＝第一次拿到這顆心的日子（12/7 以後才有；以前拿到的心不補發）。ref 每顆心一個，雲端不會重複給。
//  send(obj)：各頁自己的 send。回傳這次給了幾顆心。
// ════════════════════════════════════════════════════════════════
var HEART_PT = 3, HEART_PT_FROM = "2026-12-07";
function TH_PAY_HEARTS(kidName, send){
  var k = String(kidName || "").trim().toLowerCase(), n = 0;
  var all = {}, paid = {};
  try{ all = JSON.parse(localStorage.getItem("subMap") || "{}"); paid = JSON.parse(localStorage.getItem("thHeartPaid") || "{}"); }catch(_){}
  var mine = paid[k] = paid[k] || {};
  [window.TH9, window.TH5].forEach(function(T){
    if (!T || T.kid !== k) return;
    T.units.forEach(function(u){
      var rec = (all[k] || {})[u.id], sg = rec && rec.stages || {};
      T.hearts(u).forEach(function(H){
        var o = sg[H.h] || {}, key = u.id + ":" + H.h;
        if (!((o.st || 0) >= 4) || !o.hd || o.hd < HEART_PT_FROM || mine[key]) return;
        var ok = false;
        try{ ok = send({action: "earn", name: kidName, amt: HEART_PT, why: "💗 " + T.short + " " + u.title.replace(/^Unit \d+ /, "Unit " + u.no + " ") + "「" + H.name + "」拿到 1 顆心", ref: "heart:" + u.id + ":h" + H.h + ":" + k}) !== false; }catch(_){}
        if (!ok) return;   // 這台還沒設定點數雲端：先不記，等設定好再給
        mine[key] = o.hd; n++;
      });
    });
  });
  if (n) try{ localStorage.setItem("thHeartPaid", JSON.stringify(paid)); }catch(_){}
  return n;
}

// ════════════════════════════════════════════════════════════════
//  Howard｜何嘉仁 Tree House Core 5：每堂 2 顆心（2026-12-07 家長：先出 Unit 3 看看）
//  補習班每週二、五；每個單元 5 堂：Lesson 1～4 上課，Lesson 5 當天考 Quiz（所以第 4 堂上完就開小考）。
//  拼寫照補習班隨堂測驗的寫法：片語 (過去式)(詞性)，例如 hurry (hurried)(v.)。
//  跟讀用英文 App 已經內建的 Tree House 5 課文（plan 的 wb／rb 是英文 App 的 bookId），
//  加上 Claude 自己寫的兩份練習句（u3-L1-pat、u3-L2-phon，放在英文 App 的 BOOK_SEED.howard）。家長不用上傳課文檔。
//  phon：發音聽寫（課本 p.24 短 i／長 i 的發音字）[字, "s" 短母音／"l" 長母音, 第幾堂]
// ════════════════════════════════════════════════════════════════
window.TH5 = {
  book: "何嘉仁 Tree House 5",
  kid: "howard",
  short: "Tree House 5", idp: "e5a", bid: "th5", grade: 4, spellPastFirst: true,
  units: [
    {
      no: 3, key: "u3", title: "Unit 3 We Can Do It!", pages: "p.20–27",
      lessons: ["2026-12-01", "2026-12-04", "2026-12-08", "2026-12-11", "2026-12-15"],   // Class 11～15；12/15 考 Quiz 3，12/18 Test 1（Review 1）
      quizL: 4, quizDay: 5,
      // 2026-12-07 家長傳了故事讀本（雲端硬碟 Howard treehouse › Storybook，聯絡簿後面的 Reading Book 全文＋中文）
      //   → 跟讀心 L1～L3 改成故事讀本 Ch.3 那幾頁的「重點重述」（Claude 用自己的話寫的簡單句子，不是原文），L4 跟讀心是 p.27 歌曲
      plan: [
        {L: 1, w: "p.23 對話", wb: ["u3-conv"], r: "故事讀本 Ch.3 pp.34–39 重點重述", rb: ["u3-L1-story"]},
        {L: 2, w: "發音句子（短 i／長 i）＋句型練習（should／as／start・finish）", wb: ["u3-L2-phon", "u3-L1-pat"], r: "故事讀本 pp.40–43 重點重述", rb: ["u3-L2-story"]},
        {L: 3, w: "p.26 短文 A Simple Machine", wb: ["u3-read-1"], r: "故事讀本 pp.44–48 重點重述", rb: ["u3-L3-story"]},
        {L: 4, w: "p.26 短文 Big Machines", wb: ["u3-read-2"], r: "p.27 歌曲（3 段平均）", rb: ["u3-song-1", "u3-song-2", "u3-song-3"]}
      ],
      // 故事讀本 There's a Typhoon Coming! Ch.3 的理解題（自己出的）：考寫時每堂出 2 題 [m|t, 題目, 選項|對錯, 答案序號, 解說, 第幾堂]
      story: [
        ["m", "After the typhoon, what were the workers doing near Pam's house?", ["cutting up the tree house tree", "building a new house", "cleaning the club house", "fixing a car"], 0, "工人在把樹屋那棵樹鋸開，所以孩子們嚇得張大嘴巴（Their mouths fell open）。", 1],
        ["m", "Who is Uncle Buck?", ["Chuck and Susie's uncle", "Pam's dad", "Becky's teacher", "Paul's grandpa"], 0, "Buck 叔叔是 Chuck 和 Susie 的叔叔，他是工人之一。", 1],
        ["t", "Alice said sorry because everyone was angry at her.", true, "Alice 說「只是一間樹屋而已」，大家都生氣了，她覺得不好意思，就道歉了。", 1],
        ["m", "Where can the kids build a new tree house?", ["in Paul's yard", "in Pam's kitchen", "at the bus stop", "at school"], 0, "Pam 說 Paul 家的院子裡有一棵樹，Paul 要先問爸媽。", 2],
        ["m", "Why did Becky cry?", ["The club house is not in a tree.", "She fell down the stairs.", "She missed Grandma.", "Her cell phone broke."], 0, "Chuck 說可以去他們的秘密基地，但 Becky 說那不一樣，它不在樹上。", 2],
        ["t", "Uncle Buck said the old tree had lots of good wood.", false, "他一開始說那棵樹又老又爛，好木頭不多。", 2],
        ["m", "What did the kids do every afternoon?", ["looked around the neighborhood for wood", "played video games", "went to the museum", "drove a truck"], 0, "每天下午他們在社區裡找木頭，可是只找到一小堆。", 3],
        ["m", "What was in the back of Uncle Buck's truck?", ["lots of good wood", "a new tree", "Susie's drawing", "gloves and boots"], 0, "卡車後面裝滿了木頭，大家都歡呼（cheered）。", 3],
        ["t", "The club house was crowded, and the kids were happy there.", false, "秘密基地很擠，大家都不開心，他們想念樹屋。", 3]
      ],
      // 聯絡簿：Lesson 2（12/4）make a mess～crowded 6 個、Lesson 3 cut up～walk around the neighborhood 7 個（家長 12/7 拍了聯絡簿 p.23，對過）；
      //   12/4 隨堂測驗考 Lesson 1 的 hurry、meet at the bus stop、drive a truck、fall over → Lesson 1 是前 7 個
      words: [
        ["fall down", "跌倒；掉落", "v.", "fell", 1],
        ["get up", "起立；起床", "v.", "got", 1],
        ["hurry", "匆忙；趕快", "v.", "hurried", 1],
        ["meet at the bus stop", "在公車站碰面", "v.", "met", 1],
        ["mouths fall open", "吃驚地張大嘴巴", "v.", "fell", 1],
        ["drive a truck", "開卡車", "v.", "drove", 1],
        ["fall over", "朝下跌倒", "v.", "fell", 1],
        ["make a mess", "弄亂", "v.", "made", 2],
        ["pull", "拉；拖", "v.", "pulled", 2],
        ["push", "推", "v.", "pushed", 2],
        ["bring...to", "帶…給", "v.", "brought", 2],
        ["cheer", "歡呼", "v.", "cheered", 2],
        ["crowded", "擁擠的", "adj.", "", 2],
        ["cut up", "切碎；鋸開", "v.", "cut", 3],
        ["make a pile of wood", "將木材疊成一堆", "v.", "made", 3],
        ["lift", "舉起", "v.", "lifted", 3],
        ["miss Grandma", "想念奶奶", "v.", "missed", 3],
        ["put on gloves", "戴上手套", "v.", "put", 3],
        ["take off boots", "脫下靴子", "v.", "took", 3],
        ["walk around the neighborhood", "在社區間逛", "v.", "walked", 3]
      ],
      gram: [],
      gramName: {},
      // 聽音辨字：短 i [ɪ]／長 i [aɪ]（課本 p.24–25）。12/4 隨堂測驗 Howard 把 writ 聽成長 i，這裡多練
      snd: [["writ", "write", 1], ["write", "writ", 1], ["bit", "bite", 1], ["bite", "bit", 1], ["kit", "kite", 1], ["rid", "ride", 1], ["hid", "hide", 1], ["fine", "fin", 1],
            ["slid", "slide", 2], ["pine", "pin", 2], ["rip", "ripe", 2], ["dime", "dim", 2], ["quit", "quite", 2], ["twin", "twine", 2], ["sit", "site", 2], ["kite", "kit", 2]],
      // 發音聽寫（像隨堂測驗 B: Phonics）：聽字照發音規則拼出來，不給字母提示
      phon: [["whiten", "l", 1], ["writ", "s", 1], ["pinch", "s", 1], ["zipper", "s", 1], ["lime", "l", 1], ["thigh", "l", 1], ["bison", "l", 1], ["itch", "s", 1], ["spring", "s", 1], ["chimp", "s", 1],
             ["bride", "l", 2], ["sigh", "l", 2], ["slight", "l", 2], ["twist", "s", 2], ["limb", "s", 2], ["knight", "l", 2], ["quill", "s", 2], ["white", "l", 2], ["silk", "s", 2], ["wipe", "l", 2]],
      // 小考 III：看情境用完整句子回答（Past／Now／Future），用到這單元的句型 should、as、start／finish Ving
      write: [
        {tag: "Past", sit: "昨天下午，Tim 一邊戴手套一邊唱歌。", q: "What did Tim do as he put on his gloves?", use: "as", L: 3, ans: "He sang as he put on his gloves."},
        {tag: "Now", sit: "下雨了，樓梯很滑。Becky 想跑下樓。", q: "Should Becky hurry? (No)", use: "shouldn't", L: 1, ans: "No, she shouldn't hurry."},
        {tag: "Future", sit: "明天早上 8:00，Paul 和 Wally 會在公車站碰面。", q: "What will Paul and Wally do at 8:00 tomorrow?", use: "meet", L: 1, ans: "They will meet at the bus stop at 8:00 tomorrow."},
        {tag: "Past", sit: "上週六，Chuck 的爸爸開卡車去山上。", q: "What did Chuck's dad do last Saturday?", use: "drove", L: 1, ans: "He drove a truck last Saturday."},
        {tag: "Past", sit: "派對上，小朋友把客廳弄得亂七八糟。", q: "What did the children do at the party?", use: "made a mess", L: 2, ans: "They made a mess at the party."},
        {tag: "Now", sit: "外面很冷，Kate 要出門了。", q: "What should Kate do?", use: "should put on", L: 3, ans: "She should put on her gloves."},
        {tag: "Future", sit: "下午 4:00，工人們會開始把木頭堆成一堆。", q: "What will the workers start doing at 4:00?", use: "start", L: 3, ans: "They will start making a pile of wood at 4:00."},
        {tag: "Past", sit: "我們的球隊贏了，大家都在歡呼。", q: "What did everyone do after the game?", use: "cheered", L: 2, ans: "Everyone cheered after the game."}
      ]
    }
  ]
};
TH_SETUP(window.TH5);

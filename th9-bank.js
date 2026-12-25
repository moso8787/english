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
  short: "Tree House 9", idp: "e9a", bid: "th9", grade: 6, spellSay: true, v2From: "2026-12-08", since: new Date(2026, 10, 26).getTime(),   // 2026-12-07：Howard 的 Tree House 5 也用這個檔（window.TH5）
  // spellSay：拼寫片語題（Write it in English）出現時自動唸英文，並有「再聽一次／慢慢唸」（2026-12-09 家長：Yuna 要邊看邊聽發音）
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
    },
    // ════════ 2026-12-18 家長：Yuna Unit 4～6、感恩節 ════════
    //  日期照課程表每週三、五往後推（春節、清明放假會延後，看聯絡簿再改）；題目、短文、故事題都是自己出的
    {
      no: 4, key: "u4", title: "Unit 4 Adventures", pages: "p.30–37",
      lessons: ["2027-02-12", "2027-02-17", "2027-02-19", "2027-02-24", "2027-02-26", "2027-03-05"],
      plan: [
        {L: 1, w: "p.32 文法句型（被動語態）＋p.34 對話重點", wb: ["u4-L1-w"], r: "故事讀本 Treasure Island Ch.1 pp.4–7 重點重述", rb: ["u4-L1-story"]},
        {L: 2, w: "p.33 文法句型（used to、Ving／to V）", wb: ["u4-L2-w"], r: "故事讀本 pp.8–11 重點重述", rb: ["u4-L2-story"]},
        {L: 3, w: "故事讀本 pp.12–13 重點重述", wb: ["u4-L3-w"], r: "故事讀本 pp.14–16 重點重述", rb: ["u4-L3-story"]},
        {L: 4, w: "p.36 短文 Early Explorers 重點重述", wb: ["u4-L4-w"], r: "p.36 短文 Robinson Crusoe 重點重述", rb: ["u4-L4-r"]}
      ],
      words: [
        ["cheap", "便宜的", "adj.", "", 1], ["a hotel guest", "一位飯店房客", "n.", "", 1], ["a tropical island", "一座熱帶島嶼", "n.", "", 1],
        ["a wounded pirate", "一位受傷的海盜", "n.", "", 1], ["obey the rules", "遵守規則", "v.", "obeyed", 1], ["read a map", "看一張地圖", "v.", "read", 1],
        ["a missing sailor", "一位失蹤的船員", "n.", "", 2], ["an old village", "一個古老村落", "n.", "", 2], ["fight in a war", "在戰爭中打鬥", "v.", "fought", 2],
        ["my favorite trip", "我最喜愛的旅行", "n.", "", 2], ["sail around the world", "航行世界各地", "v.", "sailed", 2], ["the ship's crew", "全體船員", "n.", "", 2],
        ["a familiar face", "一張熟悉的臉", "n.", "", 3], ["a modern city", "一座現代城市", "n.", "", 3], ["expensive", "昂貴的", "adj.", "", 3],
        ["explore the jungle", "探索叢林", "v.", "explored", 3], ["pay for the ticket", "付票錢", "v.", "paid", 3], ["search for treasure", "尋找寶藏", "v.", "searched", 3],
        ["break the rules", "打破規則", "v.", "broke", 4], ["discover an ancient temple", "發現一座古廟", "v.", "discovered", 4], ["get to know (someone)", "逐漸認識（某人）", "v.", "got", 4],
        ["go on an adventure", "進行一場探險", "v.", "went", 4], ["Keep your lips sealed.", "保守秘密。", "idiom", "", 4], ["receive a letter", "收到一封信", "v.", "received", 4]
      ],
      syn: [
        ["search for treasure", "look for treasure"], ["discover an ancient temple", "find a very old temple"], ["obey the rules", "follow the rules"], ["a missing sailor", "a lost sailor"],
        ["a wounded pirate", "a hurt pirate"], ["my favorite trip", "the vacation I like best"], ["Keep your lips sealed.", "Don't tell anyone the secret."], ["receive a letter", "get a letter"]
      ],
      gram: [
        // 1. 被動語態 Be V.＋P.P.（p.32）
        ["m", "pass", "The soldier ___ by the doctor yesterday.", ["was carried", "carried", "is carrying", "will carry"], 0, "被動語態：was ＋ P.P.，士兵「被」醫生抬。"],
        ["m", "pass", "The map ___ by the hotel guest tomorrow.", ["will be read", "was read", "will read", "is reading"], 0, "未來的被動：will be ＋ P.P.。"],
        ["m", "pass", "Look! The girl's hair ___ now.", ["is being brushed", "is brushing", "was brushed", "brushes"], 0, "現在進行的被動：is being ＋ P.P.。"],
        ["m", "pass", "The jungle was explored ___ three scientists.", ["by", "with", "from", "for"], 0, "by ＋ 做這件事的人。"],
        ["f", "pass", "The rules ______ not obeyed by the pirates last night.（Be 動詞）", ["were"], "rules 是複數、過去：were not obeyed。"],
        ["o", "pass", "Put the words in order.", ["The", "temple", "was", "discovered", "by", "a", "sailor."], "東西 ＋ was ＋ P.P. ＋ by ＋ 人。"],
        ["t", "pass", "\"The letter was receive by Jim\" is correct.", false, "要用過去分詞：was received。"],
        // 2. used to（p.33）
        ["m", "used", "Jimmy ___ cry a lot when he was a baby.", ["used to", "uses to", "is used to", "use"], 0, "used to ＋ 原形動詞＝以前常常，現在不會了。"],
        ["m", "used", "The painter used to ___ a pirate.", ["be", "being", "was", "been"], 0, "used to 後面接原形動詞 be。"],
        ["t", "used", "\"Candy used to be cheap\" means candy is cheap now.", false, "used to 說的是以前，現在不便宜了。"],
        ["f", "used", "My dad used to ______ in this village.（live）", ["live"], "used to ＋ 原形動詞。"],
        // 3. Ving 或 to V 都可以（p.33）
        ["m", "ger", "Which one is NOT correct?", ["Tim likes swim.", "Tim likes swimming.", "Tim likes to swim.", "Tim started to swim."], 0, "like 後面接 Ving 或 to V，不能直接接原形動詞。"],
        ["m", "ger", "Pam hates ___ the shopping cart.", ["to push", "push", "pushed", "pushes"], 0, "hate ＋ to V 或 Ving。"],
        ["f", "ger", "I prefer ______ by boat.（travel）", ["to travel", "traveling", "travelling"], "prefer ＋ to V 或 Ving 都可以。"],
        ["t", "ger", "\"It began to rain\" and \"It began raining\" mean the same thing.", true, "begin 後面接 to V 或 Ving 意思一樣。"],
        // 4. 字的家族（p.33）
        ["m", "fam", "Mom is ___ about the trip.", ["worried", "worry", "worrier", "worries"], 0, "Be 動詞後面用形容詞 worried。"],
        ["m", "fam", "The old captain ___ ten years ago.", ["died", "dead", "death", "dying"], 0, "動詞過去式 died；dead 是形容詞、death 是名詞。"]
      ],
      gramLesson: {pass: 1, used: 2, ger: 2, fam: 2},
      readLesson: 4,
      gramName: {pass: "被動語態 Be V.＋P.P.", used: "used to（以前常…）", ger: "like／hate／start ＋ Ving 或 to V", fam: "字的家族 worry／die"},
      read: [
        {p: "Long ago, people didn't know how big the world was. Explorers sailed across the sea to find out. They didn't have phones or computers, so they looked at the stars to find their way. Columbus wanted to reach Asia, but he found land in the Americas. Trips like this often took many months.",
         qs: [["m", "How did early explorers find their way?", ["They looked at the stars.", "They used computers.", "They asked the fish.", "They followed roads."], 0, "they looked at the stars to find their way"],
              ["m", "Where did Columbus want to go?", ["Asia", "the Americas", "Africa", "the moon"], 0, "Columbus wanted to reach Asia."],
              ["t", "Trips by sea were very quick at that time.", false, "Trips like this often took many months."]]},
        {p: "Robinson Crusoe is a famous old story. In a terrible storm, Robinson's ship was broken, and he swam to an island. He lived in a cave and learned how to hunt. He stayed there for 28 years! At last, a ship came. Some bad sailors wanted to leave their captain on the island. Robinson helped the captain, and they sailed home together.",
         qs: [["m", "Why was Robinson on the island?", ["His ship was broken in a storm.", "He was on vacation.", "He was looking for treasure.", "He was a bad sailor."], 0, "In a terrible storm, Robinson's ship was broken."],
              ["m", "How long did he stay there?", ["28 years", "28 days", "8 years", "20 months"], 0, "He stayed there for 28 years!"],
              ["t", "Robinson helped the bad sailors.", false, "Robinson helped the captain."]]},
        {p: "★ BIG ADVENTURE TRIPS ★ Trip A: Ride a boat through the jungle, 5 days, $2,000. Trip B: Stay on a tropical island, 7 days, $3,000. Trip C: Fly in a hot air balloon, 2 days, $1,500. Pay for your ticket on our website and save $100! We only take credit cards.",
         qs: [["m", "Which trip is the cheapest?", ["Trip C", "Trip A", "Trip B", "They are all the same."], 0, "Trip C 是 $1,500，最便宜。"],
              ["m", "How much is Trip B if you buy it on the website?", ["$2,900", "$3,000", "$3,100", "$1,900"], 0, "$3,000 − $100 ＝ $2,900。"],
              ["t", "You can pay with cash.", false, "We only take credit cards.（只收信用卡）"]]}
      ],
      story: [
        ["m", "Who came to the hotel with an old sea chest?", ["Billy Bones", "Long John Silver", "Dr. Livesey", "Ben Gunn"], 0, "Billy Bones 帶著舊水手箱來住旅店，他以前是海盜。", 1],
        ["m", "What did Billy Bones tell Jim to watch for?", ["a sailor with one leg", "a ship with a red flag", "a man with a parrot", "a doctor"], 0, "他叫 Jim 注意一個只有一條腿的水手。", 1],
        ["m", "What did Billy give Jim before he died?", ["a map", "a sword", "a gold coin", "a gun"], 0, "他把 Flint 船長的地圖交給 Jim。", 1],
        ["m", "Why did the pirates come to the hotel?", ["They wanted the map.", "They wanted rooms.", "They wanted to see a doctor.", "They were hungry."], 0, "海盜是來搶 Flint 船長的藏寶圖。", 2],
        ["t", "Squire Trelawney told everyone in the village about the treasure map.", false, "他叫大家保守祕密（keep your lips sealed）。", 2],
        ["m", "Who was Long John Silver hired to be?", ["the ship's cook", "the captain", "the doctor", "a guard"], 0, "鄉紳信上說他找到了船上的廚師 Long John Silver。", 2],
        ["m", "Who ran out of the pub when Jim saw him?", ["Black Dog", "Billy Bones", "Captain Smollett", "Squire Trelawney"], 0, "Jim 認出那張熟悉的臉是黑狗。", 3],
        ["m", "Why was Captain Smollett worried?", ["The crew knew too much about the trip.", "The ship was too small.", "The weather was bad.", "There was no food."], 0, "船員全都知道要去尋寶，船長覺得不對勁。", 3],
        ["m", "Where was Jim when he heard Silver talking?", ["in an apple barrel", "in the kitchen", "under the bed", "up on a sail"], 0, "Jim 爬進蘋果桶拿蘋果，剛好聽到 Silver 說話。", 3]
      ],
      snd: [["obeyed", "obeys", 1], ["guest", "guess", 1], ["wounded", "wound", 1], ["cheap", "chip", 1],
            ["sailed", "sails", 2], ["fought", "fight", 2], ["crew", "crow", 2], ["village", "villages", 2],
            ["explored", "explores", 3], ["paid", "pays", 3], ["searched", "searches", 3], ["modern", "model", 3],
            ["broke", "break", 4], ["received", "receives", 4], ["discovered", "discovers", 4], ["sealed", "sealing", 4]],
      write: [
        {tag: "Past", sit: "受傷的海盜被醫生抬走了。（被動語態）", q: "What happened to the wounded pirate?", use: "was carried", L: 1, ans: "The wounded pirate was carried by the doctor."},
        {tag: "Now", sit: "爺爺以前常常航行世界各地，現在不會了。", q: "What did Grandpa use to do?", use: "used to", L: 2, ans: "He used to sail around the world."},
        {tag: "Future", sit: "明年夏天，Tim 一家人要去探險。", q: "What will Tim's family do next summer?", use: "go on an adventure", L: 4, ans: "They will go on an adventure next summer."},
        {tag: "Past", sit: "昨天 Jim 收到一封朋友的信。", q: "What did Jim receive yesterday?", use: "received a letter", L: 4, ans: "He received a letter from his friend yesterday."},
        {tag: "Now", sit: "兩位科學家現在正在探索叢林。", q: "What are the scientists doing now?", use: "exploring the jungle", L: 3, ans: "They are exploring the jungle."},
        {tag: "Past", sit: "在公園裡，Chuck 騎腳踏車，違反了規則。", q: "What did Chuck do in the park?", use: "broke the rules", L: 4, ans: "He broke the rules in the park."},
        {tag: "Future", sit: "明天媽媽會付票錢。", q: "Who will pay for the ticket tomorrow?", use: "pay for", L: 3, ans: "Mom will pay for the ticket tomorrow."},
        {tag: "Past", sit: "水手們發現了一座古廟。（被動語態）", q: "Who discovered the ancient temple?", use: "was discovered by", L: 4, ans: "The ancient temple was discovered by the sailors."}
      ]
    },
    // ════════ Unit 5 Pirates! ════════
    {
      no: 5, key: "u5", title: "Unit 5 Pirates!", pages: "p.38–45",
      lessons: ["2027-03-10", "2027-03-12", "2027-03-17", "2027-03-19", "2027-03-24", "2027-03-31"],
      plan: [
        {L: 1, w: "p.40 文法句型（現在完成式）＋p.42 對話重點", wb: ["u5-L1-w"], r: "故事讀本 Treasure Island Ch.2 pp.20–25 重點重述", rb: ["u5-L1-story"]},
        {L: 2, w: "p.41 文法句型（none of／most of、get・have＋P.P.、take）", wb: ["u5-L2-w"], r: "故事讀本 pp.26–29 重點重述", rb: ["u5-L2-story"]},
        {L: 3, w: "故事讀本 pp.30–31 重點重述", wb: ["u5-L3-w"], r: "故事讀本 p.32 重點重述", rb: ["u5-L3-story"]},
        {L: 4, w: "p.44 短文 Treasure Island 重點重述", wb: ["u5-L4-w"], r: "p.44 短文 Blackbeard 重點重述", rb: ["u5-L4-r"]}
      ],
      words: [
        ["draw a sword", "拔劍", "v.", "drew", 1], ["fire a gun", "開槍", "v.", "fired", 1], ["greedy", "貪婪的", "adj.", "", 1],
        ["impatient", "無耐心的", "adj.", "", 1], ["patient", "有耐心的", "adj.", "", 1], ["refuse to join", "拒絕參加", "v.", "refused", 1],
        ["appear in the sky", "出現在天空", "v.", "appeared", 2], ["rotten", "腐爛的；惡劣的", "adj.", "", 2], ["ruin the captain's diary", "毀壞船長的日記", "v.", "ruined", 2],
        ["sneak out", "偷溜出去", "v.", "sneaked", 2], ["spill most of the beer", "濺出大部分的啤酒", "v.", "spilled", 2], ["trade places", "交換地方", "v.", "traded", 2],
        ["bury the treasure", "埋寶藏", "v.", "buried", 3], ["eat the rest of the food", "吃剩餘的食物", "v.", "ate", 3], ["give up", "放棄", "v.", "gave", 3],
        ["put up a flag", "升旗", "v.", "put", 3], ["reach the shore", "抵達岸邊", "v.", "reached", 3], ["take down a flag", "降旗", "v.", "took", 3],
        ["share none of the money", "不分享金錢", "v.", "shared", 4], ["shoot at the enemy", "向敵人射擊", "v.", "shot", 4], ["steal all of the gold coins", "偷取所有的金幣", "v.", "stole", 4],
        ["take over the fort", "接管堡壘", "v.", "took", 4], ["throw a knife (knives)", "擲刀", "v.", "threw", 4], ["tie a knot", "打結", "v.", "tied", 4]
      ],
      syn: [
        ["refuse to join", "say you will not join"], ["give up", "quit"], ["take over the fort", "capture the fort"], ["put up a flag", "raise a flag"],
        ["trade places", "change places"], ["sneak out", "leave quietly"], ["reach the shore", "get to the shore"], ["draw a sword", "pull out a sword"]
      ],
      gram: [
        // 1. 現在完成式 have／has ＋ P.P.（p.40）
        ["m", "perf", "I ___ a dragon boat before.", ["have rowed", "am rowing", "row", "has rowed"], 0, "說經驗用現在完成式：have ＋ P.P.。"],
        ["m", "perf", "Pam has ___ eaten dinner. She isn't hungry.", ["just", "yet", "ever", "since"], 0, "just＝剛剛。"],
        ["m", "perf", "Chuck has been at school ___ 7:00.", ["since", "for", "ago", "from"], 0, "since ＋ 開始的時間點。"],
        ["m", "perf", "The man has been a fruit vendor ___ twenty-one years.", ["for", "since", "ago", "in"], 0, "for ＋ 一段時間。"],
        ["m", "perf", "Which sentence is NOT correct?", ["I have seen a pirate last year.", "I have seen a pirate before.", "I have never seen a pirate.", "I saw a pirate last year."], 0, "last year 是過去明確的時間，不能用現在完成式。"],
        ["f", "perf", "The cat has never ______ rotten fruit before.（eat）", ["eaten"], "eat – ate – eaten。"],
        ["o", "perf", "Put the words in order.", ["Have", "you", "finished", "your", "homework", "yet?"], "yet 放在問句最後。"],
        // 2. none of／most of…（p.41）
        ["m", "amt", "___ the apples are yellow. They are all red.", ["None of", "All of", "Most of", "One of"], 0, "全部都是紅的 → 沒有一顆是黃的：None of。"],
        ["m", "amt", "The photographer spilled ___ his beer. Only a little is left.", ["most of", "none of", "one of", "several of"], 0, "只剩一點點 → 大部分都灑了：most of。"],
        ["m", "amt", "We ate half of the pizza. Dad ate ___ it.", ["the rest of", "none of", "one of", "several of"], 0, "剩下的全部＝the rest of。"],
        ["t", "amt", "\"One of the pirates sneaked out\" means only one pirate left.", true, "one of＝其中一個。"],
        // 3. get／have ＋ 東西 ＋ P.P.（p.41）
        ["m", "gh", "Chuck will get his hair ___ at 3:40.", ["cut", "cutting", "to cut", "cuts"], 0, "get ＋ 東西 ＋ P.P.＝請別人做（cut 的 P.P. 還是 cut）。"],
        ["m", "gh", "Becky's dad is having his car ___.", ["repaired", "repairing", "repair", "repairs"], 0, "have ＋ 東西 ＋ P.P.＝請別人修車。"],
        ["t", "gh", "\"I had my hair cut\" means I cut my own hair.", false, "是請別人幫我剪頭髮。"],
        // 4. take 片語動詞（p.41）
        ["m", "take", "It's hot. Please ___ your coat.", ["take off", "take over", "take down", "take care of"], 0, "take off＝脫下。"],
        ["m", "take", "Who will ___ the baby tonight?", ["take care of", "take off", "take over", "take down"], 0, "take care of＝照顧。"],
        ["m", "take", "The pirates want to ___ the fort.", ["take over", "take off", "take a trip", "take care"], 0, "take over＝接管、佔領。"]
      ],
      gramLesson: {perf: 1, amt: 2, gh: 2, take: 2},
      readLesson: 4,
      gramName: {perf: "現在完成式 have／has ＋ P.P.", amt: "none of／most of／the rest of", gh: "get／have ＋ 東西 ＋ P.P.", take: "take 片語動詞"},
      read: [
        {p: "Treasure Island is a book by Robert Louis Stevenson. At first, children read it in a magazine, a little every week. Later, it was made into a book with 34 chapters. Many ideas about pirates come from this story, like treasure maps with an X and pirates with parrots. The most famous pirate in the book is Long John Silver.",
         qs: [["m", "Where did children first read Treasure Island?", ["in a magazine", "on the Internet", "in a newspaper", "at the museum"], 0, "At first, children read it in a magazine."],
              ["m", "Who is Long John Silver?", ["a pirate in the book", "the writer", "a parrot", "a real king"], 0, "The most famous pirate in the book is Long John Silver."],
              ["t", "The book has 34 chapters.", true, "It was made into a book with 34 chapters."]]},
        {p: "Blackbeard was a real pirate from England. His real name was Edward Teach. He stole a big ship and became its captain. He had a long, black beard, and he used it to scare his enemies. He took gold and food from other ships near America. In the end, sailors from England found him, and he died in the fight.",
         qs: [["m", "How did Blackbeard scare people?", ["with his long, black beard", "with a parrot", "with a loud song", "with a mask"], 0, "He had a long, black beard, and he used it to scare his enemies."],
              ["m", "What was his real name?", ["Edward Teach", "Robert Stevenson", "John Silver", "Henry Dunant"], 0, "His real name was Edward Teach."],
              ["t", "Blackbeard is only a person in a book.", false, "Blackbeard was a real pirate."]]},
        {p: "Pete's Treasure Map: Start at Parrot Forest and walk west. When you reach the beach, turn right. Most of the treasure is under the big rock. The rest of it is at the bottom of Rotten River. All of the gold coins are in the desert, behind the dead tree. Don't share the map with greedy pirates!",
         qs: [["m", "Where is most of the treasure?", ["under the big rock", "in the river", "in the forest", "in the desert"], 0, "Most of the treasure is under the big rock."],
              ["m", "What is behind the dead tree?", ["all of the gold coins", "the rest of the food", "a parrot", "none of the treasure"], 0, "All of the gold coins are in the desert, behind the dead tree."],
              ["t", "You should turn left at the beach.", false, "When you reach the beach, turn right."]]}
      ],
      story: [
        ["m", "What did Jim learn about Silver?", ["He was the one-legged pirate.", "He was a doctor.", "He was Jim's father.", "He couldn't cook."], 0, "Jim 聽到 Silver 說的話，知道他就是那個單腿海盜。", 1],
        ["m", "When did the pirates plan to take over the ship?", ["when Silver told them to", "right away", "before breakfast", "after they got home"], 0, "Silver 叫他們要有耐心，等他下令。", 1],
        ["t", "All of the sailors on the ship were pirates.", false, "有些船員是正直的水手，所以還有希望。", 1],
        ["m", "Who did Jim meet in the forest?", ["Ben Gunn", "Billy Bones", "Black Dog", "his mother"], 0, "Jim 遇到在島上待了三年的 Ben Gunn。", 2],
        ["m", "What did Ben Gunn make?", ["a canoe", "a fort", "a map", "a flag"], 0, "Ben 做了一艘獨木舟，藏在白石後面。", 2],
        ["t", "Ben Gunn was afraid of Silver.", true, "Ben 很怕 Silver，所以 Jim 覺得他是朋友。", 2],
        ["m", "Why did Jim's friends choose the old fort?", ["It had fresh water.", "It was near the hotel.", "It had gold in it.", "It was new."], 0, "堡壘裡有淡水，所以他們選那裡。", 3],
        ["m", "What did Silver and Captain Smollett both refuse to do?", ["give up", "eat lunch", "talk", "leave England"], 0, "兩邊都要對方投降，但兩邊都拒絕放棄。", 3],
        ["m", "What was Jim's second crazy decision?", ["He sneaked out of the fort.", "He joined the pirates.", "He burned the map.", "He climbed a tree."], 0, "他帶了麵包和槍，偷偷溜出堡壘。", 3]
      ],
      snd: [["drew", "draw", 1], ["fired", "fires", 1], ["patient", "patients", 1], ["refused", "refuses", 1],
            ["appeared", "appears", 2], ["ruined", "ruins", 2], ["spilled", "spills", 2], ["sneaked", "sneaks", 2],
            ["buried", "buries", 3], ["reached", "reaches", 3], ["flag", "flags", 3], ["shore", "shark", 3],
            ["stole", "steal", 4], ["threw", "throw", 4], ["tied", "ties", 4], ["shot", "shut", 4]],
      write: [
        {tag: "Now", sit: "Pam 剛剛吃完晚餐。（現在完成式）", q: "Is Pam hungry?", use: "has just eaten", L: 1, ans: "No, she has just eaten dinner."},
        {tag: "Past", sit: "昨天晚上，海盜們把寶藏埋在島上。", q: "What did the pirates do last night?", use: "buried", L: 3, ans: "They buried the treasure on the island last night."},
        {tag: "Future", sit: "明天下午三點，Chuck 會去剪頭髮。", q: "What will Chuck do at 3:00 tomorrow?", use: "get his hair cut", L: 2, ans: "He will get his hair cut at 3:00 tomorrow."},
        {tag: "Past", sit: "Jimmy 偷溜出去，沒有跟媽媽說。", q: "What did Jimmy do?", use: "sneaked out", L: 2, ans: "He sneaked out without telling his mom."},
        {tag: "Now", sit: "那位老先生從 2000 年開始住在這裡。", q: "How long has the old man lived here?", use: "since", L: 1, ans: "He has lived here since 2000."},
        {tag: "Past", sit: "貪心的海盜偷了所有的金幣。", q: "What did the greedy pirate do?", use: "all of the gold coins", L: 4, ans: "He stole all of the gold coins."},
        {tag: "Now", sit: "水手們現在正在升旗。", q: "What are the sailors doing now?", use: "putting up", L: 3, ans: "They are putting up a flag."},
        {tag: "Past", sit: "Wally 請 Paul 一起玩，可是 Paul 拒絕參加。", q: "Did Paul play with Wally?", use: "refused to join", L: 1, ans: "No, he refused to join."}
      ]
    },
    // ════════ Unit 6 The Island ════════
    {
      no: 6, key: "u6", title: "Unit 6 The Island", pages: "p.46–53",
      lessons: ["2027-04-02", "2027-04-07", "2027-04-09", "2027-04-14", "2027-04-16", "2027-04-23"],
      plan: [
        {L: 1, w: "p.48 文法句型（without Ving、keep…from、What a…!）＋p.50 對話重點", wb: ["u6-L1-w"], r: "故事讀本 Treasure Island Ch.3 pp.36–39 重點重述", rb: ["u6-L1-story"]},
        {L: 2, w: "p.49 文法句型（-ing／-ed、get）", wb: ["u6-L2-w"], r: "故事讀本 pp.40–43 重點重述", rb: ["u6-L2-story"]},
        {L: 3, w: "故事讀本 pp.44–45 重點重述", wb: ["u6-L3-w"], r: "故事讀本 pp.46–48 重點重述", rb: ["u6-L3-story"]},
        {L: 4, w: "p.52 短文 Islands 重點重述", wb: ["u6-L4-w"], r: "p.52 短文 Coral Reefs 重點重述", rb: ["u6-L4-r"]}
      ],
      words: [
        ["a low hill", "一座低丘", "n.", "", 1], ["free the prisoner", "釋放囚犯", "v.", "freed", 1], ["have a meeting", "開會", "v.", "had", 1],
        ["make a deal", "達成協議", "v.", "made", 1], ["steer a ship", "駕船", "v.", "steered", 1], ["vote for a leader", "投票選出領導者", "v.", "voted", 1],
        ["a rough sea", "波濤洶湧的海面", "n.", "", 2], ["a wild animal", "一隻野生動物", "n.", "", 2], ["enjoy hiking along the coast", "享受沿著海岸健行", "v.", "enjoyed", 2],
        ["nature", "自然", "n.", "", 2], ["sunset", "日落", "n.", "", 2], ["turn a rowboat over", "把划艇翻轉過來", "v.", "turned", 2],
        ["fresh water", "淡水", "n.", "", 3], ["keep your word", "遵守你的承諾", "v.", "kept", 3], ["out of the corner of my eye", "從我的眼角餘光", "adj.", "", 3],
        ["paddle a canoe", "划獨木舟", "v.", "paddled", 3], ["sunrise", "日出", "n.", "", 3], ["wander around", "四處漫遊", "v.", "wandered", 3],
        ["a high waterfall", "一道高的瀑布", "n.", "", 4], ["do your best", "盡你的全力", "v.", "did", 4], ["dry land", "陸地", "n.", "", 4],
        ["give (someone) your word", "給（某人）你的承諾", "v.", "gave", 4], ["make a list of names", "列一張名字清單", "v.", "made", 4], ["relax on the beach", "在沙灘上輕鬆一下", "v.", "relaxed", 4]
      ],
      syn: [
        ["do your best", "try hard"], ["give (someone) your word", "make a promise"], ["keep your word", "keep your promise"], ["relax on the beach", "rest on the beach"],
        ["a rough sea", "an ocean with big waves"], ["have a meeting", "get together to discuss things"], ["enjoy hiking along the coast", "like hiking by the sea"]
      ],
      gram: [
        // 1. without Ving／keep…from Ving（p.48）
        ["m", "wo", "The girl ate the apple without ___ it.", ["washing", "wash", "washed", "to wash"], 0, "without ＋ Ving＝沒有做…就…。"],
        ["m", "wo", "Mom kept Kate ___ video games.", ["from playing", "to play", "play", "for playing"], 0, "keep ＋ 人 ＋ from ＋ Ving＝不讓人做…。"],
        ["f", "wo", "The worker spoke to her without ______ at her.（look）", ["looking"], "without ＋ Ving。"],
        ["o", "wo", "Put the words in order.", ["Dad", "left", "without", "saying", "goodbye."], "without ＋ Ving。"],
        ["t", "wo", "\"Becky kept Jimmy from standing up\" means Jimmy didn't stand up.", true, "keep…from＝阻止，所以他沒站起來。"],
        // 2. 感嘆句（p.48）
        ["m", "wow", "___ a high waterfall!", ["What", "How", "Which", "Who"], 0, "What a ＋ 形容詞 ＋ 名詞!"],
        ["m", "wow", "___ beautiful!", ["How", "What", "What a", "So a"], 0, "How ＋ 形容詞!（後面沒有名詞）"],
        ["m", "wow", "___ interesting animal!", ["What an", "What a", "How", "How an"], 0, "interesting 是母音開頭，用 an。"],
        // 3. -ing／-ed（p.48–49）
        ["m", "ingd", "This movie is so ___. I want to sleep.", ["boring", "bored", "bore", "bores"], 0, "讓人覺得無聊的東西用 -ing：boring。"],
        ["m", "ingd", "Pam is ___ because she can't open the bag.", ["frustrated", "frustrating", "frustrate", "frustrates"], 0, "人的感覺用 -ed：frustrated。"],
        ["m", "ingd", "Paddling all day was ___.", ["exhausting", "exhausted", "exhaust", "exhausts"], 0, "讓人累壞的事用 -ing。"],
        ["f", "ingd", "Tim is ______ in wild animals.（interest）", ["interested"], "人感到有興趣：interested in。"],
        ["t", "ingd", "\"Bob is boring\" and \"Bob is bored\" mean the same thing.", false, "boring＝Bob 很無趣；bored＝Bob 覺得無聊。"],
        // 4. get 片語動詞（p.49）
        ["m", "getv", "We need to ___ the bus at the next stop.", ["get off", "get in", "get up", "get back"], 0, "下公車＝get off。"],
        ["m", "getv", "Hurry! ___ the car. We're late!", ["Get in", "Get on", "Get up", "Get to"], 0, "上汽車＝get in；上公車、船、飛機用 get on。"],
        ["m", "getv", "When will they ___ from the island?", ["get back", "get up", "get on", "get in"], 0, "get back＝回來。"]
      ],
      gramLesson: {wo: 1, wow: 1, ingd: 2, getv: 2},
      readLesson: 4,
      gramName: {wo: "without Ving／keep…from Ving", wow: "感嘆句 What a…!／How…!", ingd: "分詞 -ing／-ed", getv: "get 片語動詞"},
      read: [
        {p: "An island is land with water all around it. Some islands come from volcanoes under the sea. Hot lava comes out, gets cold, and becomes rock. The volcano gets bigger and bigger until it comes out of the water. Hawaii was made this way. Very small islands are called islets.",
         qs: [["m", "What is an island?", ["land with water all around it", "a lake with trees", "a very high mountain", "a kind of boat"], 0, "An island is land with water all around it."],
              ["m", "What happens when lava gets cold?", ["It becomes rock.", "It becomes water.", "It disappears.", "It becomes sand."], 0, "Hot lava comes out, gets cold, and becomes rock."],
              ["t", "Islets are very big islands.", false, "Very small islands are called islets."]]},
        {p: "A coral reef looks like colorful rocks, but it is made by tiny animals. These animals make hard shells, and many of them live together. Coral reefs grow in warm water that is not very deep. More than 25% of the animals in the sea live near them. If we don't take care of the sea, the reefs will die.",
         qs: [["m", "What makes coral reefs?", ["tiny animals", "big fish", "people", "plants"], 0, "it is made by tiny animals"],
              ["m", "Where do coral reefs grow?", ["in warm water that is not very deep", "in cold, deep water", "in rivers", "on dry land"], 0, "Coral reefs grow in warm water that is not very deep."],
              ["t", "Few sea animals live near coral reefs.", false, "More than 25% of the animals in the sea live near them."]]},
        {p: "Welcome to Sunny Island Hotel! Breakfast starts at 6:00 a.m. Canoe class is at 9:30. You must be 10 or older. Nature Walk is at 10:00. Wear good shoes and bring fresh water. Swimming class is at 10:00 in the hotel pool, for all ages. Please take your key card with you. If you lose it, tell the front desk.",
         qs: [["m", "Jimmy is five. Which class can he take?", ["swimming class", "canoe class", "both canoe class and swimming class", "none of them"], 0, "游泳課所有年齡都可以；獨木舟要 10 歲以上。"],
              ["m", "What should you bring on the Nature Walk?", ["fresh water", "a canoe", "a swimsuit", "breakfast"], 0, "Wear good shoes and bring fresh water."],
              ["t", "You should tell the front desk if you lose your key card.", true, "If you lose it, tell the front desk."]]}
      ],
      story: [
        ["m", "Why did Jim cut the ship free?", ["so the pirates couldn't escape", "so he could go home alone", "so Silver could use it", "because it was broken"], 0, "他割斷船錨，讓海盜沒有船可以逃走。", 1],
        ["m", "What did Jim give the pirate on the ship?", ["some bread", "a map", "a gold coin", "his gun"], 0, "受傷的海盜要食物才肯幫忙，Jim 給他麵包。", 1],
        ["m", "What did Jim see out of the corner of his eye?", ["The pirate had a knife.", "A shark was near the ship.", "Silver was on the beach.", "The flag was on fire."], 0, "他從眼角餘光看到海盜拿著刀。", 1],
        ["m", "Who was in the fort when Jim came back?", ["Silver and his men", "Dr. Livesey", "nobody", "Ben Gunn"], 0, "Jim 溜進堡壘，裡面卻是 Silver 和海盜。", 2],
        ["t", "Dr. Livesey traded the fort and the food for his friends' freedom.", true, "醫生用堡壘和食物換大家的自由。", 2],
        ["m", "What deal did Jim and Silver make?", ["They would help each other.", "They would sell the ship.", "They would share the treasure.", "They would fight the doctor."], 0, "Silver 保護 Jim，Jim 幫 Silver 不被處罰。", 2],
        ["m", "Why didn't Jim escape with Dr. Livesey?", ["He gave Silver his word.", "He was too tired.", "He wanted the treasure.", "He couldn't walk."], 0, "Jim 已經答應 Silver，要遵守承諾。", 3],
        ["m", "Why was the treasure gone?", ["Ben Gunn had already found it.", "Silver had moved it.", "It was under the sea.", "It was never there."], 0, "Ben Gunn 早就找到寶藏了。", 3],
        ["m", "What happened to Silver at the end?", ["He escaped with some gold.", "He became the captain.", "He stayed on the island.", "He went home with Jim."], 0, "快到英國的時候，他偷了一袋金幣和划艇逃走了。", 3]
      ],
      snd: [["freed", "frees", 1], ["voted", "votes", 1], ["steered", "steers", 1], ["hill", "heel", 1],
            ["enjoyed", "enjoys", 2], ["turned", "turns", 2], ["rough", "row", 2], ["wild", "while", 2],
            ["kept", "keep", 3], ["paddled", "paddles", 3], ["wandered", "wanders", 3], ["word", "world", 3],
            ["relaxed", "relaxes", 4], ["list", "lists", 4], ["land", "lend", 4], ["gave", "give", 4]],
      write: [
        {tag: "Past", sit: "Kate 沒有洗蘋果就吃掉了。", q: "What did Kate do?", use: "without washing", L: 1, ans: "She ate the apple without washing it."},
        {tag: "Past", sit: "Becky 不讓 Jimmy 在獨木舟上站起來。", q: "What did Becky do in the canoe?", use: "kept", L: 3, ans: "She kept Jimmy from standing up in the canoe."},
        {tag: "Future", sit: "明天全班要投票選領導者。", q: "What will the class do tomorrow?", use: "vote for", L: 1, ans: "They will vote for a leader tomorrow."},
        {tag: "Now", sit: "爸爸媽媽現在正在沙灘上放鬆。", q: "What are Mom and Dad doing now?", use: "relaxing", L: 4, ans: "They are relaxing on the beach."},
        {tag: "Now", sit: "這本書很有趣，Tim 對它很有興趣。", q: "Does Tim like the book?", use: "interested", L: 2, ans: "Yes, he is interested in it."},
        {tag: "Past", sit: "Jim 答應 Silver 以後，遵守了他的承諾。", q: "Did Jim keep his promise?", use: "kept his word", L: 3, ans: "Yes, he kept his word."},
        {tag: "Future", sit: "下個週末，我們會划獨木舟去看瀑布。", q: "What will you do next weekend?", use: "paddle a canoe", L: 4, ans: "We will paddle a canoe to see the waterfall next weekend."},
        {tag: "Past", sit: "比賽的時候，Susie 盡了全力。", q: "What did Susie do in the race?", use: "did her best", L: 4, ans: "She did her best in the race."}
      ]
    },
    // ════════ Holiday Unit Thanksgiving（2 堂、12 個字，補習班沒有 Quiz → 4 顆心＋單元小考 A、B） ════════
    {
      no: "H", key: "hol", title: "Holiday Thanksgiving", pages: "p.56–63",
      lessons: ["2027-05-07", "2027-05-12"], quizL: 2, quizDay: 2, noQuiz: true,
      plan: [
        {L: 1, w: "p.58 文法句型（look forward to、Have you tried…?）＋p.59 對話重點", wb: ["hol-L1-w"], r: "p.61 短文 The Pilgrims 重點重述", rb: ["hol-L1-r"]},
        {L: 2, w: "p.62 清教徒女孩的日記 重點重述", wb: ["hol-L2-w"], r: "p.63 Wampanoag 男孩的故事 重點重述", rb: ["hol-L2-r"]}
      ],
      words: [
        ["a long holiday", "長假", "n.", "", 1], ["autumn", "秋天", "n.", "", 1], ["make cranberry sauce", "做小紅莓醬", "v.", "made", 1],
        ["play a board game", "玩棋盤遊戲", "v.", "played", 1], ["play football", "打橄欖球", "v.", "played", 1], ["watch a Thanksgiving Day parade", "觀賞感恩節遊行", "v.", "watched", 1],
        ["bake a pumpkin pie", "烤南瓜派", "v.", "baked", 2], ["boil peas", "煮熟豌豆", "v.", "boiled", 2], ["corn on the cob", "玉米", "n.", "", 2],
        ["enjoy dessert", "享用甜點", "v.", "enjoyed", 2], ["mashed potatoes and gravy", "馬鈴薯泥和肉汁", "n.", "", 2], ["turkey and stuffing", "火雞和餡料", "n.", "", 2]
      ],
      syn: [["autumn", "fall"], ["a long holiday", "many days with no school"]],
      gram: [
        ["m", "lft", "I'm looking forward to ___ my grandparents.", ["seeing", "see", "saw", "seen"], 0, "look forward to ＋ Ving（或名詞）。"],
        ["m", "lft", "Becky's family looks forward ___ Thanksgiving every year.", ["to", "for", "at", "of"], 0, "look forward to＝期待。"],
        ["f", "lft", "He is looking forward to ______ football.（play）", ["playing"], "to 後面接 Ving：playing。"],
        ["o", "lft", "Put the words in order.", ["We", "are", "looking", "forward", "to", "the", "long", "holiday."], "look forward to ＋ 名詞。"],
        ["t", "lft", "\"I look forward to eat turkey\" is correct.", false, "要說 look forward to eating。"],
        ["m", "try", "Have you ___ Mom's cranberry sauce yet?", ["tried", "try", "trying", "tries"], 0, "Have you ＋ P.P.：tried。"],
        ["m", "try", "Has Grandpa tried my pie yet? — Yes, he ___.", ["has", "have", "did", "is"], 0, "Has…? → Yes, he has."],
        ["f", "try", "______ you tried the turkey yet?（現在完成式）", ["Have", "have"], "you 用 Have。"],
        ["m", "try", "Have you tried the peas yet? — ___ Could you pass them to me?", ["No, I haven't.", "Yes, I have.", "No, I don't.", "Yes, I did."], 0, "請對方傳過來，表示還沒吃過：No, I haven't."]
      ],
      gramLesson: {lft: 1, "try": 1},
      readLesson: 2,
      gramName: {lft: "look forward to ＋ Ving／名詞", "try": "Have you tried…?"},
      read: [
        {p: "In 1620, people called Pilgrims sailed from England to America on a ship called the Mayflower. The trip took two months. Winter was very hard, and there wasn't enough food. In spring, the Wampanoag people taught them how to grow corn and where to fish. In autumn, they had a big feast together to say thank you.",
         qs: [["m", "What was the Mayflower?", ["a ship", "a flower", "a village", "a holiday"], 0, "a ship called the Mayflower"],
              ["m", "Who taught the Pilgrims how to grow corn?", ["the Wampanoag people", "the sailors", "the king of England", "their children"], 0, "the Wampanoag people taught them how to grow corn"],
              ["t", "The Pilgrims had a lot of food in their first winter.", false, "There wasn't enough food."]]},
        {p: "In the USA, Thanksgiving is on the fourth Thursday in November. Many people have a four-day holiday. Families get together and eat turkey and stuffing, mashed potatoes and gravy, and pumpkin pie. Some people watch a parade on TV, and others play football outside. Before they eat, many families say what they are thankful for.",
         qs: [["m", "When is Thanksgiving in the USA?", ["on the fourth Thursday in November", "on the first Monday in October", "on December 25", "in spring"], 0, "Thanksgiving is on the fourth Thursday in November."],
              ["m", "How long is the holiday for many people?", ["four days", "one day", "two weeks", "a month"], 0, "Many people have a four-day holiday."],
              ["t", "People only stay inside on Thanksgiving.", false, "others play football outside"]]}
      ],
      story: [
        ["m", "Why did the Pilgrims leave England?", ["They were unhappy there.", "They wanted to find gold.", "They were lost.", "They were on vacation."], 0, "他們在英國過得不快樂，想去美洲開始新生活。", 1],
        ["m", "Where did the Pilgrims live in their first winter in America?", ["on the crowded ship", "in big houses", "in a hotel", "in tents in the forest"], 0, "天氣太冷來不及蓋房子，只好住在擁擠的船上。", 1],
        ["m", "How could Squanto help the Pilgrims talk to his people?", ["He could speak English.", "He had a book.", "He drew pictures.", "He used a computer."], 0, "Squanto 去過英國，會說英文。", 1],
        ["m", "Why was the Pilgrim girl worried at first?", ["There might not be enough food.", "It was raining.", "She lost her shoes.", "The turkey ran away."], 0, "來了九十多人，她擔心食物不夠。", 2],
        ["m", "What did some Wampanoag men do to help?", ["They went hunting.", "They went home.", "They built a ship.", "They bought food."], 0, "他們去打獵，帶回鹿、火雞和海鮮。", 2],
        ["t", "The Wampanoag boy thought shoes made the Pilgrim children slow.", true, "他覺得清教徒小孩的腳因為穿鞋太重，所以跑不快。", 2]
      ],
      snd: [["made", "make", 1], ["played", "plays", 1], ["watched", "watches", 1], ["autumn", "often", 1], ["holiday", "holidays", 1], ["parade", "parades", 1],
            ["baked", "bakes", 2], ["boiled", "boils", 2], ["peas", "peace", 2], ["dessert", "desert", 2], ["corn", "cone", 2], ["pie", "pies", 2]],
      write: [
        {tag: "Now", sit: "Becky 很期待見到外公外婆。", q: "What is Becky looking forward to?", use: "looking forward to", L: 1, ans: "She is looking forward to seeing her grandparents."},
        {tag: "Past", sit: "昨天奶奶烤了一個南瓜派。", q: "What did Grandma do yesterday?", use: "baked", L: 2, ans: "She baked a pumpkin pie yesterday."},
        {tag: "Future", sit: "星期五，孩子們會玩棋盤遊戲。", q: "What will the children do on Friday?", use: "play a board game", L: 1, ans: "They will play a board game on Friday."},
        {tag: "Now", sit: "爸爸現在正在煮豌豆。", q: "What is Dad doing now?", use: "boiling", L: 2, ans: "He is boiling peas."},
        {tag: "Past", sit: "感恩節那天，Jimmy 一家人看了遊行。", q: "What did Jimmy's family do on Thanksgiving?", use: "watched", L: 1, ans: "They watched a Thanksgiving Day parade."},
        {tag: "Now", sit: "Tim 還沒吃過小紅莓醬。（現在完成式）", q: "Has Tim tried the cranberry sauce yet?", use: "hasn't", L: 1, ans: "No, he hasn't tried it yet."},
        {tag: "Future", sit: "晚餐後，我們會享用甜點。", q: "What will you do after dinner?", use: "enjoy dessert", L: 2, ans: "We will enjoy dessert after dinner."},
        {tag: "Past", sit: "星期六早上，Paul 和 Wally 打橄欖球。", q: "What did Paul and Wally do on Saturday morning?", use: "played football", L: 1, ans: "They played football on Saturday morning."}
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
      H.push({h: H.length + 1, kind: "w", L: p.L, bids: p.wb, noSay: !nW || !!p.noSay, name: (u.review ? "總複習" : "Lesson " + p.L) + " 單字心", desc: p.noSay ? "考寫 " + (u.span || "Unit 1～3") + " 的字（每次抽 12 個），再跟讀 " + p.w + "（有考的平均 4 星，沒考的不算 0 分）" : nW ? "考寫＋考唸這堂 " + nW + " 個字，再跟讀 " + p.w + "（有考的幾樣平均 4 星，沒考的不算 0 分）" : "這堂沒有新單字：考寫複習前面教過的字，再跟讀 " + p.w + "（有考的平均 4 星，沒考的不算 0 分）"});
      H.push({h: H.length + 1, kind: "r", L: p.L, bids: p.rb, name: (u.review ? "總複習" : "Lesson " + p.L) + " 跟讀心", desc: "跟讀 " + p.r + "（平均 4 星）"});
    });
    var n = (u.plan || []).length, qL = u.quizL || n + 1;   // quizL：上完第幾堂開小考（Yuna 第 5 堂 Review；Howard 第 4 堂上完，第 5 堂就考 Quiz）
    H.push({h: H.length + 1, kind: "q", quiz: 0, L: qL, name: u.review ? "Test 模擬考 A" : "單元小考 A", desc: "照補習班考卷：聽力 3 題 12 分、拼寫 8 題 48 分、寫句子 4 題 40 分"});
    H.push({h: H.length + 1, kind: "q", quiz: 1, L: qL, name: u.review ? "Test 模擬考 B" : "單元小考 B", desc: "換一份，小考 A 和前面錯過的優先"});
    (u.pastSets || []).forEach(function(p, i){ H.push({h: H.length + 1, kind: "p", pset: i, L: 1, name: p.name, desc: p.desc}); });   // 動詞過去式：接在最後面，前面的心號碼不變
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
      // 2026-12-12：同步合併以前會把 stages／write 弄丟（sub-sync.js 已修）→ 從考試歷史 hist（每筆有 h＝第幾顆心）補回來
      var HB = T.hearts(u), v2From = T.v2From || "";
      (rec.hist || []).forEach(function(e){
        if (!e || !e.h || !(e.st >= 0) || String(e.d || "") < v2From) return;
        var H0 = HB[e.h - 1]; if (!H0) return;
        if (H0.kind === "w"){
          var ww = (rec.write = rec.write || {})[H0.L] = rec.write[H0.L] || {};
          if ((ww.st || 0) < e.st){ ww.st = e.st; ww.n = Math.max(ww.n || 0, 1); ww.d = ww.d && ww.d > e.d ? ww.d : e.d; changed = true; }
        } else {
          var s1 = sg[e.h] = sg[e.h] || {}, col = e.n && e.s / e.n >= 0.9 ? "y" : "r";
          if ((s1.st || 0) < e.st || (e.st >= 4 && col === "y" && s1.c !== "y")){
            if (e.st >= 4 && !((s1.st || 0) >= 4)) s1.hd = e.d;
            s1.st = Math.max(s1.st || 0, e.st); if (e.st >= 4 && (!s1.c || col === "y")) s1.c = col; s1.d = s1.d || e.d; changed = true;
          }
        }
      });
      var wr = rec.write || {};
      T.hearts(u).forEach(function(H){
        if (H.kind === "q" || H.kind === "p") return;
        // 跟讀的課文：Yuna 是家長上傳的 th9-u1-L1-w；Howard 用英文 App 內建的課本課文（plan 的 wb／rb，可以好幾份，取平均）
        var keys = H.bids && H.bids.length ? H.bids : [T.bid + "-" + u.key + "-L" + H.L + "-" + H.kind];
        // 2026-12-15：拆成「跟讀 1、2、3…」的（splitOf＝原本的 bookId）就用拆好的那幾份，每份都算
        var mine = function(x){ return !x.owner || x.owner === kidId; }, found = [];
        keys.forEach(function(key){
          var base = d.L.filter(function(x){ return x.bookId === key && mine(x); })[0] || null, seenP = {};
          var ps = d.L.filter(function(x){ if (x.splitOf !== key || !mine(x) || seenP[x.bookId]) return false; seenP[x.bookId] = 1; return true; }).sort(function(a, b){ return (a.part || 0) - (b.part || 0); });
          if (ps.length && ps.length === (ps[0].parts || ps.length)) found = found.concat(ps); else found.push(base);
        });
        var les = found.filter(function(x){ return x; }), sts = found.map(function(x){ return x ? lessonAvg(x, kidId) : {avg: 0, done: 0}; });
        var rdSt = sts.reduce(function(a, b){ return a + b.avg; }, 0) / found.length, rdDone = sts.some(function(x){ return x.done; });
        var nextL = found.filter(function(x, i){ return x && sts[i].avg < 4; })[0] || les[0];
        var v = {link: nextL ? "#lesson=" + nextL.id : "", has: les.length === found.length, read: rdSt,
          parts: found.length > 1 ? found.map(function(x, i){ return {link: x ? "#lesson=" + x.id : "", avg: sts[i].avg, done: sts[i].done}; }) : null, readInfo: les.length < found.length ? (H.bids ? "英文 App 還沒有這份課文（打開英文 App 一次就會自動放進來）" : "跟讀課文還沒放（請爸媽在這頁上面按「📂 上傳課文檔」）") : rdDone ? "跟讀平均 " + rdSt.toFixed(1) + " 星" : "跟讀還沒開始"};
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
// ════════════════════════════════════════════════════════════════
//  🎡 補習班英文單元的指定轉盤（2026-12-25 家長）：今天在指定的單元裡，考寫、小考、考唸、跟讀任何一項拿到 4 星以上就可以轉，不限第一次
//  考寫、小考看 subMap 的 hist；英文 App 的考唸、考寫、跟讀做完由 hit() 記在 thSpinHit[名字][日期]（只存這台，只留今天）
// ════════════════════════════════════════════════════════════════
window.TH_SPIN = (function(){
  var get = function(k, d){ try{ var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; }catch(_){ return d; } };
  var nk = function(n){ return String(n || "").trim().toLowerCase(); };
  var day = function(){ var t = new Date(); return t.getFullYear() + "-" + ("0" + (t.getMonth() + 1)).slice(-2) + "-" + ("0" + t.getDate()).slice(-2); };
  var books = function(name){ return [window.TH9, window.TH5].filter(function(T){ return T && T.kid === nk(name); }); };
  function isEng(uid){ return [window.TH9, window.TH5].some(function(T){ return T && T.units.some(function(u){ return u.id === uid; }); }); }
  // 單字本 u3-L1-voc 或跟讀課文的 bookId（拆成跟讀 1、2 的傳 splitOf）→ 單元 id
  function unitOf(name, bookId){
    var hit = ""; if (!bookId) return hit;
    books(name).forEach(function(T){ T.units.forEach(function(u){
      T.hearts(u).forEach(function(H){
        if (H.kind !== "w" && H.kind !== "r") return;
        var ks = H.bids && H.bids.length ? H.bids : [T.bid + "-" + u.key + "-L" + H.L + "-" + H.kind];
        if (bookId === u.key + "-L" + H.L + "-voc" || ks.indexOf(bookId) >= 0) hit = hit || u.id;
      });
    }); });
    return hit;
  }
  function spun(name){ var r = (get("subSpin", {})[nk(name)] || {})[day()]; return !!(r && !r.miss); }
  // 今天這個單元最好的一次：{st, y 黃心}；沒做過 → null
  function best(name, uid){
    var d = day(), L = [];
    (((get("subMap", {})[nk(name)] || {})[uid] || {}).hist || []).forEach(function(h){ if (h && h.d === d && h.n && h.st != null) L.push({st: +h.st, y: h.c ? h.c === "y" : h.s / h.n >= 0.9}); });
    ((get("thSpinHit", {})[nk(name)] || {})[d] || []).forEach(function(h){ if (h.u === uid) L.push({st: +h.st, y: !!h.y}); });
    // 12/25 當天補算：第 110、111 版考唸只看「第一次就唸對」的字，跟畫面的星星不一樣 → 今天整組考過、畫面 4 星以上的也算（只有這一天）
    if (d === "2026-12-25"){
      var ids = {}; (get("readers", []) || []).forEach(function(r){ if (r && nk(r.name) === nk(name)) ids[r.id] = 1; });
      var cl = get("subEngCloud", {}).vocab || {};
      (get("vocabSets", []) || []).concat(Object.keys(cl).map(function(k){ return cl[k]; })).forEach(function(v){
        if (!v || !v.bookId || unitOf(name, v.bookId) !== uid) return;
        Object.keys(ids).forEach(function(id){ ["say", "spell"].forEach(function(k){
          var s = (v.scores || {})[id] || {}, n = (v.words || []).length, run = s["runs_" + k]; if (!n || !run || run.d !== d) return;
          var p = Object.keys(s[k] || {}).filter(function(i){ return s[k][i] === 1; }).length / n;
          if (p >= 0.85) L.push({st: p >= 1 ? 5 : 4, y: p >= 0.9});
        }); });
      });
    }
    return L.sort(function(a, b){ return (b.y && b.st >= 4) - (a.y && a.st >= 4) || b.st - a.st; })[0] || null;
  }
  // 英文 App 做完一項：回傳 "go"＝可以去轉、"more"＝指定單元但還沒 4 星、""＝跟轉盤無關（沒指定、轉過了）
  function hit(name, bookId, st, y, kind){
    var uid = unitOf(name, bookId); if (!uid) return {s: ""};
    if (st >= 4){
      var all = get("thSpinHit", {}), k = nk(name), d = day(), o = {}; o[d] = ((all[k] || {})[d] || []).concat([{u: uid, st: st, y: y ? 1 : 0, k: kind, t: Date.now()}]).slice(-30);
      all[k] = o; try{ localStorage.setItem("thSpinHit", JSON.stringify(all)); }catch(_){}
    }
    var a = window.UseTime && UseTime.assign ? UseTime.assign(name) : null;
    return {u: uid, s: !a || a.unit !== uid || spun(name) ? "" : st >= 4 ? "go" : "more"};
  }
  return {isEng: isEng, unitOf: unitOf, spun: spun, best: best, hit: hit};
})();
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
  short: "Tree House 5", idp: "e5a", bid: "th5", grade: 4, spellPastFirst: true, spellSay: true,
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
// ════════════════════════════════════════════════════════════════
//  Howard Tree House 5：Unit 1、Unit 2（已經上過，補做複習用）、Review 1（Test 1 複習）、Unit 4（2026-12-09 家長）
//  做法跟 Unit 3 一樣：每堂 2 顆心＋單元小考 A、B。題目、故事題、寫句子都是自己出的，不是課本或考卷原題。
//  拼字每堂分法照 Unit 3（聯絡簿確認過的 7／6／7 個，照課本 p.82 拼字表順序），聯絡簿不一樣時再改。
//  vowel：這個單元課本 Phonics 頁教的母音（U1 a、U2 e、U3 i、U4 o），發音聽寫、聽音辨字的講解用。
//  Review 1：Unit 1～3 的單字、發音、故事、寫句子全部合起來，12/11（Unit 3 Lesson 4）上完就開，12/18 補習班考 Test 1。
// ════════════════════════════════════════════════════════════════
(function(){
  var T = window.TH5; if (!T) return;
  var U3 = T.units.filter(function(u){ return u.key === "u3"; })[0];
  if (U3) U3.vowel = "i";
  var U1 = {
    no: 1, key: "u1", title: "Unit 1 Weather", pages: "p.4–11", vowel: "a", noHw: true,
    lessons: ["2026-10-27", "2026-10-30", "2026-11-03", "2026-11-06", "2026-11-10"],   // Class 1～5（從 12/1＝Class 11 往回推，每週二、五）；11/10 Quiz 1
    quizL: 4, quizDay: 5,
    plan: [
      {L: 1, w: "p.6 句型練習（and／but、進行式）", wb: ["u1-L1-pat"], r: "故事讀本 Ch.1 pp.2–7 重點重述", rb: ["u1-L1-story"]},
      {L: 2, w: "p.7 對話", wb: ["u1-conv"], r: "故事讀本 pp.8–11 重點重述", rb: ["u1-L2-story"]},
      {L: 3, w: "p.10 短文 Rainbows", wb: ["u1-read-1"], r: "故事讀本 pp.12–16 重點重述", rb: ["u1-L3-story"]},
      {L: 4, w: "p.10 短文 The Water Cycle＋發音句子（短 a／長 a）", wb: ["u1-read-2", "u1-L4-phon"], r: "p.11 歌曲（3 段平均）", rb: ["u1-song-1", "u1-song-2", "u1-song-3"]}
    ],
    words: [
      ["easy", "簡單的", "adj.", "", 1], ["put down", "放下", "v.", "put", 1], ["stay inside", "待在室內", "v.", "stayed", 1], ["turn on the TV", "打開電視", "v.", "turned", 1],
      ["typhoon", "颱風", "n.", "", 1], ["close the door", "關門", "v.", "closed", 1], ["clouds", "雲", "n.", "", 1],
      ["cloudy", "多雲的", "adj.", "", 2], ["go outside", "到戶外", "v.", "went", 2], ["open the window", "開窗", "v.", "opened", 2], ["give...to", "拿給", "v.", "gave", 2],
      ["pick up", "撿起", "v.", "picked", 2], ["rain", "雨", "n.", "", 2],
      ["rainy", "下雨的", "adj.", "", 3], ["take...from", "從…拿走", "v.", "took", 3], ["dangerous", "危險的", "adj.", "", 3], ["storm", "暴風雨", "n.", "", 3],
      ["turn off the computer", "關掉電腦", "v.", "turned", 3], ["wind", "風", "n.", "", 3], ["windy", "風大的", "adj.", "", 3]
    ],
    gram: [
      ["m", "conj", "Pam likes rainy days, ___ Becky doesn't like them.", ["but", "and", "so", "or"], 0, "前後意思相反（＋、－）用 but。"],
      ["m", "conj", "It's windy, ___ it's rainy, too.", ["and", "but", "or", "so"], 0, "兩件事都是「有」（＋、＋）用 and。"],
      ["f", "conj", "I opened the window, ______ the wind blew in.（and／but）", ["and"], "前後兩件事都發生了，用 and。"],
      ["t", "conj", "\"It is cloudy, ___ it isn't rainy.\" We should use \"but\" here.", true, "前面肯定（＋）、後面否定（－）用 but。"],
      ["m", "prog", "Look! Chuck's dad ___ putting down the fruit.", ["is", "are", "was", "am"], 0, "現在進行式：he／she／it ＋ is ＋ Ving。"],
      ["m", "prog", "Chuck and Susie ___ standing by the sink now.", ["are", "is", "was", "am"], 0, "兩個人（they）用 are ＋ Ving。"],
      ["f", "prog", "Look! Wally ______ the door now.（close）", ["is closing"], "現在進行式：is ＋ closing（close 去 e 加 ing）。"],
      ["m", "prog", "Who ___ eating pizza now?", ["is", "are", "was", "does"], 0, "Who 當主詞用單數：Who is eating…?"],
      ["m", "pprog", "What ___ you doing at one o'clock yesterday?", ["were", "was", "are", "did"], 0, "過去進行式：you 用 were ＋ Ving。"],
      ["m", "pprog", "At eleven o'clock, Chuck ___ turning off the computer.", ["was", "were", "is", "are"], 0, "過去進行式：he 用 was ＋ Ving。"],
      ["f", "pprog", "Susie ______ the yo-yo to Chuck at 11:00.（not give）", ["wasn't giving", "was not giving"], "過去進行式否定：wasn't ＋ Ving。"],
      ["o", "pprog", "Put the words in order.", ["They", "were", "sitting", "down", "at", "one", "o'clock."], "was／were ＋ Ving ＋ 時間。"]
    ],
    gramLesson: {conj: 1, prog: 1, pprog: 1},
    gramName: {conj: "連接詞 and／but", prog: "現在進行式 is／am／are ＋ Ving", pprog: "過去進行式 was／were ＋ Ving"},
    story: [
      ["m", "What were the kids doing at the beginning of the story?", ["working on their tree house", "watching TV", "swimming in a pool", "playing video games"], 0, "孩子們在整修樹屋，外面風很大。", 1],
      ["m", "Which piece of wood did Wally want?", ["the long one", "the short one", "both pieces", "a round one"], 0, "Wally 說要長的那塊，Becky 撿起來拿給他。", 1],
      ["m", "How did Paul know a typhoon was coming?", ["He saw it on TV.", "His mom told him.", "He read it in a book.", "Pam's dad told him."], 0, "Paul 說他在電視上看到的。", 1],
      ["m", "What did Tim say a typhoon is?", ["a big rain storm with really strong wind", "a big fire", "a kind of tree", "a sunny day"], 0, "Tim 說颱風是有很強的風的大暴風雨。", 2],
      ["t", "Wally said typhoons are not dangerous.", false, "Wally 很認真地說颱風很危險，會弄壞東西、讓人受傷。", 2],
      ["m", "Where did Pam's mom take Pam and Becky?", ["to the clothes shop", "to the park", "to school", "to the hospital"], 0, "她們要去服飾店，在颱風來之前把店準備好。", 2],
      ["m", "Why did they put bags of sand in front of the doors?", ["so water can't go into the shop", "so the kids can play", "so the wind can come in", "so the door looks nice"], 0, "颱風雨很大、街上會淹水，沙包可以擋水。", 3],
      ["m", "What did the girls put on the windows?", ["big Xs with tape", "paper flowers", "bags of sand", "paint"], 0, "她們用膠帶在窗戶貼大大的 X，窗戶破了才不會碎成小片。", 3],
      ["t", "Pam went home with Becky's family.", true, "Pam 很開心地跟 Becky 一家回家，可以一起玩。", 3]
    ],
    snd: [["cap", "cape", 1], ["cape", "cap", 1], ["mad", "made", 1], ["plan", "plane", 1], ["hat", "hate", 1], ["tap", "tape", 1], ["can", "cane", 2], ["pan", "pain", 2],
          ["ran", "rain", 2], ["pal", "pail", 2], ["mat", "mate", 3], ["bat", "bait", 3], ["man", "main", 3], ["tack", "take", 3]],
    phon: [["tack", "s", 1], ["ladder", "s", 1], ["cane", "l", 1], ["pail", "l", 1], ["blast", "s", 1], ["flake", "l", 1], ["bait", "l", 1], ["clasp", "s", 1], ["sway", "l", 1], ["staff", "s", 1],
           ["act", "s", 2], ["sail", "l", 2], ["bay", "l", 2], ["knack", "s", 2], ["phase", "l", 2], ["pass", "s", 2], ["cannon", "s", 2], ["fray", "l", 2], ["bandit", "s", 2], ["sate", "l", 2]],
    write: [
      {tag: "Past", sit: "昨天晚上颱風來的時候，Becky 正在家裡看電視。", q: "What was Becky doing when the typhoon came?", use: "was watching", L: 1, ans: "She was watching TV when the typhoon came."},
      {tag: "Now", sit: "外面風好大，Tim 現在正在關門。", q: "What is Tim doing now?", use: "closing", L: 1, ans: "He is closing the door."},
      {tag: "Future", sit: "明天颱風會來，我們會待在室內。", q: "What will we do tomorrow?", use: "stay inside", L: 1, ans: "We will stay inside tomorrow."},
      {tag: "Past", sit: "昨天 Pam 把一塊木板拿給 Wally。", q: "What did Pam do yesterday?", use: "gave", L: 2, ans: "She gave a piece of wood to Wally."},
      {tag: "Now", sit: "現在外面是多雲的，可是沒有下雨。", q: "What's the weather like now?（用 but）", use: "but", L: 2, ans: "It is cloudy, but it isn't rainy."},
      {tag: "Past", sit: "下午三點的時候，Paul 正在撿樹葉。", q: "What was Paul doing at three o'clock?", use: "picking up", L: 2, ans: "He was picking up leaves at three o'clock."},
      {tag: "Future", sit: "暴風雨要來了，媽媽會把電腦關掉。", q: "What will Mom do?", use: "turn off", L: 3, ans: "She will turn off the computer."},
      {tag: "Past", sit: "昨天風很大，也一直下雨。", q: "What was the weather like yesterday?（用 and）", use: "and", L: 3, ans: "It was windy and rainy yesterday."}
    ]
  };
  var U2 = {
    no: 2, key: "u2", title: "Unit 2 Inside the House", pages: "p.12–19", vowel: "e", noHw: true,
    lessons: ["2026-11-13", "2026-11-17", "2026-11-20", "2026-11-24", "2026-11-27"],   // Class 6～10；11/27 Quiz 2
    quizL: 4, quizDay: 5,
    plan: [
      {L: 1, w: "p.14 句型練習（time to／for、before／after、when）", wb: ["u2-L1-pat"], r: "故事讀本 Ch.2 pp.18–23 重點重述", rb: ["u2-L1-story"]},
      {L: 2, w: "p.15 對話", wb: ["u2-conv"], r: "故事讀本 pp.24–27 重點重述", rb: ["u2-L2-story"]},
      {L: 3, w: "p.18 短文 Susie's E-mail", wb: ["u2-read-1"], r: "故事讀本 pp.28–32 重點重述", rb: ["u2-L3-story"]},
      {L: 4, w: "p.18 短文 Pam's Card＋發音句子（短 e／長 e）", wb: ["u2-read-2", "u2-L4-phon"], r: "p.19 歌曲（3 段平均）", rb: ["u2-song-1", "u2-song-2", "u2-song-3"]}
    ],
    words: [
      ["run upstairs", "跑上樓", "v.", "ran", 1], ["shake the gift", "搖禮物", "v.", "shook", 1], ["time to eat", "吃飯時間到了", "idiom", "", 1], ["wake up", "醒來", "v.", "woke", 1],
      ["What's the matter?", "發生什麼事？", "idiom", "", 1], ["answer the telephone", "接電話", "v.", "answered", 1], ["blow away", "吹走", "v.", "blew", 1],
      ["cell phone", "手機", "n.", "", 2], ["couch", "長沙發", "n.", "", 2], ["go downstairs", "下樓", "v.", "went", 2], ["across the street", "在對街", "prep.", "", 2],
      ["in the dining room", "在飯廳", "prep.", "", 2], ["in the kitchen", "在廚房", "prep.", "", 2],
      ["in the living room", "在客廳", "prep.", "", 3], ["on the balcony", "在陽台", "prep.", "", 3], ["during dinner", "在晚餐期間", "prep.", "", 3], ["flashlight", "手電筒", "n.", "", 3],
      ["It's raining cats and dogs.", "正下著傾盆大雨。", "idiom", "", 3], ["time for bed", "睡覺時間到了", "idiom", "", 3], ["under the stairs", "在樓梯下方", "prep.", "", 3]
    ],
    gram: [
      ["m", "tt", "It's time ___ bed.", ["for", "to", "at", "in"], 0, "time for ＋ 名詞（bed、school、a snack）。"],
      ["m", "tt", "It's time ___ eat dinner.", ["to", "for", "at", "on"], 0, "time to ＋ 原形動詞。"],
      ["f", "tt", "It's time ______ school.（to／for）", ["for"], "school 是名詞，用 time for。"],
      ["f", "tt", "Tim, it's time ______ come inside!（to／for）", ["to"], "come 是動詞，用 time to。"],
      ["m", "ba", "Alice woke up ___ breakfast. (She woke up first. Then she ate.)", ["before", "after", "when", "during"], 0, "先醒來、再吃早餐 → before breakfast。"],
      ["m", "ba", "Chuck will mop the floor ___ the party. (The party ends first.)", ["after", "before", "during", "when"], 0, "派對先結束、再拖地 → after the party。"],
      ["o", "ba", "Put the words in order.", ["Tim", "will", "put", "on", "his", "pajamas", "after", "he", "runs", "upstairs."], "after ＋ 主詞 ＋ 動詞。"],
      ["m", "ba", "Did Wally go downstairs ___ he went to school? — Yes, he did.", ["before", "during", "for", "to"], 0, "先下樓、再去上學 → before he went to school。"],
      ["m", "when", "Kate and Jimmy felt excited ___ their cards blew away.", ["when", "before", "but", "for"], 0, "when＝當…的時候。"],
      ["m", "when", "Did Alice sing when she ___ a shower?", ["took", "takes", "taking", "take"], 0, "說過去的事，when 後面也用過去式：took。"],
      ["t", "when", "\"Wally eats French fries when he watches TV.\" means he eats them while he watches TV.", true, "when＝在…的時候。"]
    ],
    gramLesson: {tt: 1, ba: 1, when: 1},
    gramName: {tt: "time to ＋ 動詞／time for ＋ 名詞", ba: "before／after", when: "連接詞 when"},
    story: [
      ["m", "What did Becky's mom mean by \"It's raining cats and dogs\"?", ["There is a lot of rain.", "Cats and dogs are falling.", "The pets are outside.", "It is sunny."], 0, "Becky 跟弟弟解釋：媽媽的意思是雨下得很大。", 1],
      ["t", "Pam was scared of the typhoon.", false, "Pam 說那只是風和雨，不會傷害你，她不怕。", 1],
      ["m", "What game did the kids play first after dinner?", ["duck, duck, goose", "hide-and-seek", "cards", "video games"], 0, "他們先玩 duck, duck, goose，Pam 每次都贏。", 1],
      ["m", "What happened after the flash of lightning?", ["The lights and the TV went out.", "The window broke.", "Jimmy cried.", "Dad went outside."], 0, "雷聲很大，燈和電視都熄了。", 2],
      ["m", "What did the girls use to look for Jimmy?", ["flashlights", "cell phones", "candles", "a ladder"], 0, "停電了，女孩們拿手電筒找 Jimmy。", 2],
      ["t", "Kate thought the typhoon blew Jimmy away.", true, "Kate 大喊：颱風把他吹走了！", 2],
      ["m", "What fell on a car?", ["a large sign", "a tree", "a window", "a ladder"], 0, "風把一塊大招牌吹掉，掉在一輛車上。", 3],
      ["m", "Where did Kate find Jimmy?", ["behind the teddy bear", "under the stairs", "on the balcony", "in the kitchen"], 0, "Jimmy 跟絨毛玩偶睡在一起，Kate 在泰迪熊後面找到他。", 3],
      ["m", "Who called Pam the next morning?", ["Wally", "Becky", "Pam's mom", "Uncle Buck"], 0, "隔天早上 Wally 打 Pam 的手機，聽起來很難過。", 3]
    ],
    snd: [["bed", "bead", 1], ["met", "meat", 1], ["set", "seat", 1], ["men", "mean", 1], ["bet", "beet", 2], ["fed", "feed", 2], ["net", "neat", 2], ["step", "steep", 2],
          ["wed", "weed", 2], ["sell", "seal", 3], ["ten", "teen", 3], ["check", "cheek", 3], ["pep", "peep", 3], ["bled", "bleed", 3]],
    phon: [["mess", "s", 1], ["pebble", "s", 1], ["gene", "l", 1], ["eel", "l", 1], ["leak", "l", 1], ["tweed", "l", 1], ["vend", "s", 1], ["blend", "s", 1], ["please", "l", 1], ["fence", "s", 1],
           ["press", "s", 2], ["jeep", "l", 2], ["hectic", "s", 2], ["dream", "l", 2], ["wreck", "s", 2], ["knee", "l", 2], ["sheet", "l", 2], ["theme", "l", 2], ["deft", "s", 2], ["these", "l", 2]],
    write: [
      {tag: "Past", sit: "今天早上，Becky 在吃早餐之前就醒了。", q: "When did Becky wake up?", use: "before", L: 1, ans: "She woke up before breakfast."},
      {tag: "Now", sit: "晚上九點了，媽媽跟 Jimmy 說該睡覺了。", q: "What does Mom say to Jimmy?", use: "time for bed", L: 3, ans: "It's time for bed, Jimmy."},
      {tag: "Future", sit: "Tim 回到家以後，會跑上樓。", q: "What will Tim do after he gets home?", use: "run upstairs", L: 1, ans: "He will run upstairs after he gets home."},
      {tag: "Past", sit: "電話響的時候，爸爸接了電話。", q: "What did Dad do when the telephone rang?", use: "answered", L: 1, ans: "He answered the telephone when it rang."},
      {tag: "Now", sit: "Susie 現在在客廳裡看電視。", q: "Where is Susie watching TV?", use: "in the living room", L: 3, ans: "She is watching TV in the living room."},
      {tag: "Past", sit: "停電的時候，Kate 拿著手電筒下樓。", q: "What did Kate do when the lights went out?", use: "went downstairs", L: 2, ans: "She went downstairs with a flashlight."},
      {tag: "Now", sit: "外面的雨下得好大好大。", q: "What's the weather like?（用慣用語）", use: "raining cats and dogs", L: 3, ans: "It's raining cats and dogs."},
      {tag: "Future", sit: "今天晚餐的時候，大家會在飯廳吃飯。", q: "Where will everyone eat during dinner?", use: "in the dining room", L: 2, ans: "They will eat in the dining room during dinner."}
    ]
  };
  var U4 = {
    no: 4, key: "u4", title: "Unit 4 Visiting Museums", pages: "p.30–37", vowel: "o",
    lessons: ["2026-12-22", "2026-12-25", "2026-12-29", "2027-01-01", "2027-01-05"],   // Class 17～21（預估；1/1 元旦可能放假，看聯絡簿再改）；1/5 Quiz 4
    quizL: 4, quizDay: 5,
    plan: [
      {L: 1, w: "p.32 句型練習（will…in、be going to、anyone／everyone）", wb: ["u4-L1-pat"], r: "故事讀本 Digging for Fossils Ch.1 pp.2–7 重點重述", rb: ["u4-L1-story"]},
      {L: 2, w: "p.33 對話", wb: ["u4-conv"], r: "故事讀本 pp.8–11 重點重述", rb: ["u4-L2-story"]},
      {L: 3, w: "p.36 短文 The Woolly Mammoth", wb: ["u4-read-1"], r: "故事讀本 pp.12–16 重點重述", rb: ["u4-L3-story"]},
      {L: 4, w: "p.36 短文 Our Solar System＋發音句子（短 o／長 o）", wb: ["u4-read-2", "u4-L4-phon"], r: "p.37 歌曲（2 段平均）", rb: ["u4-song-1", "u4-song-2"]}
    ],
    words: [
      ["earth", "地球", "n.", "", 1], ["month", "月", "n.", "", 1], ["planet", "行星", "n.", "", 1], ["science museum", "科學博物館", "n.", "", 1],
      ["year", "年", "n.", "", 1], ["dig a hole", "挖洞", "v.", "dug", 1], ["find", "發現；找到", "v.", "found", 1],
      ["pay attention", "專心", "v.", "paid", 2], ["scientist", "科學家", "n.", "", 2], ["skeleton", "骨骼", "n.", "", 2], ["have an idea", "有個想法", "v.", "had", 2],
      ["It's made of clay.", "這是泥土做的。", "idiom", "", 2], ["look around", "環顧", "v.", "looked", 2],
      ["point at", "指著", "v.", "pointed", 3], ["promise to be good", "答應要乖", "v.", "promised", 3], ["fall", "秋天", "n.", "", 3], ["jump up and down", "上下跳", "v.", "jumped", 3],
      ["spring", "春天", "n.", "", 3], ["summer", "夏天", "n.", "", 3], ["winter", "冬天", "n.", "", 3]
    ],
    gram: [
      ["m", "will", "Tim will dig a hole ___ two months.", ["in", "after", "on", "at"], 0, "will ＋ 動詞 ＋ in（多久以後）：in two months＝兩個月後。"],
      ["m", "will", "Susie ___ be angry in a week.", ["will", "is", "was", "did"], 0, "未來式：will ＋ 原形動詞。"],
      ["f", "will", "Jimmy ______ jump up and down in eight months.（未來式）", ["will"], "will ＋ 原形動詞。"],
      ["t", "will", "\"Tim won't be a scientist in two months.\" means Tim will be a scientist soon.", false, "won't＝will not＝不會。"],
      ["m", "going", "Chuck's dad is going ___ watch television.", ["to", "for", "at", "in"], 0, "be going to ＋ 原形動詞。"],
      ["m", "going", "___ Pam and her grandfather going to plant a tree?", ["Are", "Is", "Do", "Will"], 0, "兩個人用 are：Are they going to…?"],
      ["f", "going", "I'm going to ______ attention to the teacher.（pay）", ["pay"], "be going to 後面接原形動詞 pay。"],
      ["o", "going", "Put the words in order.", ["Alice", "isn't", "going", "to", "help", "Tim."], "否定：isn't going to ＋ 原形動詞。"],
      ["m", "pron", "Is anyone looking at the tiger? — No, ___ is looking at the tiger.", ["no one", "anyone", "everyone", "someone"], 0, "沒有人＝no one。"],
      ["m", "pron", "___ is in the science museum. All the students are there.", ["Everyone", "No one", "Anything", "Nothing"], 0, "每個人＝everyone。"],
      ["m", "pron", "Tim is going to find ___. (一樣東西)", ["something", "someone", "no one", "anyone"], 0, "某樣東西＝something；某個人＝someone。"],
      ["m", "pron", "Will Chuck eat anything? — Yes, Chuck will eat ___.", ["everything", "nothing", "no one", "someone"], 0, "全部的東西＝everything。"]
    ],
    gramLesson: {will: 1, going: 1, pron: 1},
    gramName: {will: "未來式 will…in（時間）", going: "未來式 be going to", pron: "anyone／everyone／someone／no one、something…"},
    story: [
      ["m", "Where did Emma's class go on a field trip?", ["the science museum", "the zoo", "a dinosaur dig", "the park"], 0, "Emma 全班去科學博物館校外教學。", 1],
      ["m", "Why didn't Emma pay attention in the planet section?", ["She couldn't wait to see the dinosaurs.", "She was tired.", "She was hungry.", "She was talking to friends."], 0, "她等不及要去看恐龍。", 1],
      ["m", "Who is Mr. Allard?", ["their school science teacher", "Emma's dad", "a museum guard", "a bus driver"], 0, "Allard 老師是學校的自然老師。", 1],
      ["m", "Which dinosaur did Emma say was the smallest?", ["Compsognathus", "T. rex", "Triceratops", "Brachiosaurus"], 0, "Emma 說美頜龍最小，跟一隻雞差不多大。", 2],
      ["t", "Emma said all the dinosaurs died.", false, "Emma 說恐龍沒有全部死掉，鳥類就是恐龍。", 2],
      ["m", "Why did the guard yell at two students?", ["They were making a mess in the flower garden.", "They were running.", "They touched the skeleton.", "They were eating."], 0, "兩個學生在花園挖來挖去想找化石，把花園弄亂了。", 2],
      ["m", "What did Emma want to do for her birthday?", ["dig for dinosaur fossils", "go to the zoo", "have a big party", "buy a dinosaur toy"], 0, "她想去挖化石，也答應不會覺得無聊。", 3],
      ["m", "What did Emma's mom think?", ["The girls will get bored.", "It's too dangerous.", "It's too expensive.", "It's the best idea ever."], 0, "媽媽覺得那很辛苦，女孩們會覺得無聊。", 3],
      ["m", "When will they go?", ["in two weeks", "tomorrow", "next year", "in a month"], 0, "兩個星期後，學期結束以後就去。", 3]
    ],
    snd: [["hop", "hope", 1], ["hope", "hop", 1], ["not", "note", 1], ["rod", "rode", 1], ["cot", "coat", 1], ["got", "goat", 2], ["rob", "robe", 2], ["cod", "code", 2],
          ["mop", "mope", 2], ["slop", "slope", 3], ["sock", "soak", 3], ["con", "cone", 3], ["glob", "globe", 3], ["tot", "tote", 3]],
    phon: [["moss", "s", 1], ["locker", "s", 1], ["bone", "l", 1], ["toast", "l", 1], ["snow", "l", 1], ["dock", "s", 1], ["moth", "s", 1], ["crone", "l", 1], ["floss", "s", 1], ["throat", "l", 1],
           ["loaf", "l", 2], ["loft", "s", 2], ["moat", "l", 2], ["stroke", "l", 2], ["phone", "l", 2], ["coax", "l", 2], ["stow", "l", 2], ["frond", "s", 2], ["flow", "l", 2], ["spotless", "s", 2]],
    write: [
      {tag: "Future", sit: "兩個月後，Tim 會去科學博物館。", q: "Where will Tim go in two months?", use: "in two months", L: 1, ans: "He will go to the science museum in two months."},
      {tag: "Future", sit: "明天 Emma 打算在院子裡挖一個洞。", q: "What is Emma going to do tomorrow?", use: "going to", L: 1, ans: "She is going to dig a hole tomorrow."},
      {tag: "Past", sit: "在博物館裡，Emma 指著恐龍骨骼。", q: "What did Emma do at the museum?", use: "pointed at", L: 3, ans: "She pointed at the dinosaur skeleton."},
      {tag: "Past", sit: "老師上課的時候，Paul 很專心。", q: "What did Paul do in class?", use: "paid attention", L: 2, ans: "He paid attention to the teacher."},
      {tag: "Now", sit: "動物園裡，沒有人在看老虎。", q: "Is anyone looking at the tiger? (No)", use: "no one", L: 1, ans: "No, no one is looking at the tiger."},
      {tag: "Past", sit: "昨天 Chuck 想到一個好主意。", q: "What happened to Chuck yesterday?", use: "had an idea", L: 2, ans: "He had a good idea yesterday."},
      {tag: "Past", sit: "去博物館之前，Jimmy 答應媽媽會乖乖的。", q: "What did Jimmy promise?", use: "promised", L: 3, ans: "He promised to be good."},
      {tag: "Now", sit: "這個恐龍模型是泥土做的。", q: "What is the dinosaur model made of?", use: "made of clay", L: 2, ans: "It's made of clay."}
    ]
  };
  // ── 2026-12-18 家長「Howard 先做完」：Unit 5～9、Review 2（Test 2）、Review 3（Test 3）──
  //  日期照課程表每週二、五往後推（1/1、春節補習班放假會往後延，看聯絡簿再改）；拼字每堂 7／6／7 個，照課本 p.82–83 拼字表順序，還沒對過聯絡簿
  //  詞性照課本單字頁的顏色；時間片語（... ago、all day long）只考片語，不考詞性
  var U5 = {
    no: 5, key: "u5", title: "Unit 5 Dinosaurs", pages: "p.38–45", vowel: "u",
    lessons: ["2027-01-08", "2027-01-12", "2027-01-15", "2027-01-19", "2027-01-22"],   // Class 22～26
    quizL: 4, quizDay: 5,
    plan: [
      {L: 1, w: "p.40 句型練習（with、ago、時間片語）", wb: ["u5-L1-pat"], r: "故事讀本 Digging for Fossils Ch.2 pp.18–23 重點重述", rb: ["u5-L1-story"]},
      {L: 2, w: "p.41 對話", wb: ["u5-conv"], r: "故事讀本 pp.24–27 重點重述", rb: ["u5-L2-story"]},
      {L: 3, w: "p.44 短文 Dinosaurs to Birds", wb: ["u5-read-1"], r: "故事讀本 pp.28–32 重點重述", rb: ["u5-L3-story"]},
      {L: 4, w: "p.44 短文 Compsognathus＋發音句子（短 u／長 u）", wb: ["u5-read-2", "u5-L4-phon"], r: "p.45 歌曲（2 段平均）", rb: ["u5-song-1", "u5-song-2"]}
    ],
    words: [
      ["Don't be a chicken!", "別當膽小鬼！", "idiom", "", 1], ["follow the trail", "沿著小路走", "v.", "followed", 1], ["forest", "森林", "n.", "", 1], ["light", "光；燈", "n.", "", 1],
      ["sharp teeth", "尖銳的牙齒", "n.", "", 1], ["climb up the hill", "爬上山坡", "v.", "climbed", 1], ["crawl into the tunnel", "爬進隧道", "v.", "crawled", 1],
      ["noise", "噪音；聲音", "n.", "", 2], ["rocks", "石頭", "n.", "", 2], ["understand", "了解", "v.", "understood", 2], ["an hour ago", "一小時前", "idiom", "", 2],
      ["move", "移動", "v.", "moved", 2], ["thirty seconds ago", "三十秒前", "idiom", "", 2],
      ["three days ago", "三天前", "idiom", "", 3], ["twenty minutes ago", "二十分鐘前", "idiom", "", 3], ["a long tail", "一條長尾巴", "n.", "", 3], ["a small mouth", "一張小嘴巴", "n.", "", 3],
      ["big eyes", "大眼睛", "n.", "", 3], ["Hold your horses.", "別急；等一下。", "idiom", "", 3], ["short legs", "短腿", "n.", "", 3]
    ],
    gram: [
      ["m", "with", "The dinosaur ___ a long tail is eating leaves.", ["with", "has", "have", "and"], 0, "名詞 ＋ with ＋（形容詞）名詞：有長尾巴的恐龍。"],
      ["m", "with", "Which sentence means「有大眼睛的女孩在笑」?", ["The girl with big eyes is laughing.", "The girl has big eyes laughing.", "The big eyes with girl is laughing.", "The girl is big eyes laughing."], 0, "with big eyes 放在 the girl 後面，說明是哪個女孩。"],
      ["f", "with", "Paul likes the dinosaur ______ sharp teeth.（有）", ["with"], "「有…的」用 with。"],
      ["o", "with", "Put the words in order.", ["The", "dog", "with", "short", "legs", "ran", "away."], "The dog ＋ with short legs ＋ 動詞。"],
      ["m", "ago", "Tim ___ a rock three days ago.", ["found", "finds", "will find", "is finding"], 0, "ago 說過去的事，動詞用過去式 found。"],
      ["m", "ago", "When did the boy crawl into the tunnel? — He crawled into it ___.", ["an hour ago", "in an hour", "tomorrow", "ago an hour"], 0, "時間 ＋ ago：an hour ago（一小時前）。"],
      ["t", "ago", "It is 3:00 now. \"Twenty minutes ago\" means 3:20.", false, "ago 是「以前」：3:00 的二十分鐘前是 2:40。"],
      ["f", "ago", "Susie drew a dinosaur two days ______.（兩天前）", ["ago"], "時間放前面，ago 放後面：two days ago。"],
      ["m", "tphr", "Who played video games ___?", ["last weekend", "next weekend", "tomorrow", "in two days"], 0, "played 是過去式，要配過去的時間 last weekend。"],
      ["m", "tphr", "What ___ the girl with long hair do this morning?", ["did", "does", "will", "is"], 0, "問過去做了什麼：What did ＋ 主詞 ＋ 原形動詞。"],
      ["f", "tphr", "The boy ______ up the hill yesterday.（climb）", ["climbed"], "yesterday 是過去，climb → climbed。"]
    ],
    gramLesson: {"with": 1, ago: 1, tphr: 1},
    gramName: {"with": "名詞 ＋ with（有…的）", ago: "過去式 ＋ ago", tphr: "過去式的時間片語"},
    story: [
      ["m", "What was the dig site like?", ["hot and rocky, with no trees", "cold and snowy", "full of tall trees", "wet and muddy"], 0, "挖掘地點很熱，沒有樹，地又硬又多石頭。", 1],
      ["m", "Who came out of the tent?", ["Mr. Allard", "a dinosaur", "Emma's dad", "a guard"], 0, "走出帳篷的是 Allard 老師，他每年暑假都在那裡工作。", 1],
      ["t", "The first thing Emma found was a real fossil.", false, "Emma 以為找到化石，結果只是一顆石頭，Jennifer 笑了。", 1],
      ["m", "What came out of the big rock when Emma hit it?", ["some light", "some water", "a small animal", "a fossil"], 0, "石頭裂開，有光從裡面透出來。", 2],
      ["m", "What did the girls find behind the rock?", ["a tunnel", "a tent", "a lake", "a skeleton"], 0, "洞越敲越大，原來是一條隧道。", 2],
      ["t", "At first, Jennifer didn't want to go into the tunnel.", true, "Jennifer 覺得看起來不安全，Emma 叫她別當膽小鬼。", 2],
      ["m", "Where were the girls after they went through the tunnel?", ["at the top of a hill", "in the museum", "under the sea", "in their classroom"], 0, "她們站在山丘頂上，看得到森林和湖。", 3],
      ["m", "What were the two hungry dinosaurs like?", ["They had sharp teeth and long tails.", "They were as big as a house.", "They had wings.", "They were very friendly."], 0, "那兩隻恐龍牙齒尖、尾巴長，跟狗差不多大。", 3],
      ["m", "Why couldn't the girls get away?", ["There was a dinosaur in front and one behind.", "They fell into the lake.", "They were too tired to walk.", "They went back into the tunnel."], 0, "一隻在前面、一隻在後面，她們被困住了。", 3]
    ],
    snd: [["cut", "cute", 1], ["cute", "cut", 1], ["tub", "tube", 1], ["cub", "cube", 1], ["us", "use", 1], ["hug", "huge", 1], ["duck", "duke", 2], ["mutt", "mute", 2],
          ["plum", "plume", 2], ["crud", "crude", 2], ["jut", "jute", 3], ["run", "rune", 3], ["luck", "Luke", 3], ["fuss", "fuse", 3]],
    phon: [["cuff", "s", 1], ["skunk", "s", 1], ["crumb", "s", 1], ["cube", "l", 1], ["tune", "l", 1], ["fruit", "l", 1], ["drummer", "s", 1], ["juice", "l", 1], ["musk", "s", 1], ["screw", "l", 1],
           ["puddle", "s", 2], ["plume", "l", 2], ["tuft", "s", 2], ["chewy", "l", 2], ["dusty", "s", 2], ["fuel", "l", 2], ["brunt", "s", 2], ["suitor", "l", 2], ["sunny", "s", 2], ["ruler", "l", 2]],
    write: [
      {tag: "Past", sit: "一小時前，Wally 爬進了隧道。", q: "What did Wally do an hour ago?", use: "crawled into", L: 1, ans: "He crawled into the tunnel an hour ago."},
      {tag: "Now", sit: "有長尾巴的恐龍現在正在吃樹葉。", q: "Which dinosaur is eating leaves?", use: "with a long tail", L: 3, ans: "The dinosaur with a long tail is eating leaves."},
      {tag: "Past", sit: "三天前，Pam 在森林裡發現一顆化石。", q: "When did Pam find a fossil?", use: "three days ago", L: 3, ans: "She found a fossil three days ago."},
      {tag: "Future", sit: "明天 Emma 和妹妹會沿著小路走。", q: "What will Emma and her sister do tomorrow?", use: "follow the trail", L: 1, ans: "They will follow the trail tomorrow."},
      {tag: "Past", sit: "昨天下午，有短腿的小狗爬上了山坡。", q: "What did the dog with short legs do yesterday afternoon?", use: "climbed up", L: 3, ans: "It climbed up the hill yesterday afternoon."},
      {tag: "Past", sit: "二十分鐘前，Tim 聽到很大的聲音。", q: "What did Tim hear twenty minutes ago?", use: "noise", L: 3, ans: "He heard a loud noise twenty minutes ago."},
      {tag: "Now", sit: "那些石頭很重，Chuck 現在正在搬動它們。", q: "What is Chuck doing now?", use: "moving", L: 2, ans: "He is moving the rocks."},
      {tag: "Now", sit: "這隻恐龍有尖銳的牙齒。", q: "What does the dinosaur have?", use: "sharp teeth", L: 1, ans: "It has sharp teeth."}
    ]
  };
  var U6 = {
    no: 6, key: "u6", title: "Unit 6 Amazing Kids", pages: "p.46–53", vowel: "oo",
    lessons: ["2027-01-26", "2027-01-29", "2027-02-02", "2027-02-05", "2027-02-09"],   // Class 27～31（2/5、2/9 快過年，多半放假）
    quizL: 4, quizDay: 5,
    plan: [
      {L: 1, w: "p.48 句型練習（as…as、get、be 動詞）", wb: ["u6-L1-pat"], r: "故事讀本 Ch.3 pp.34–39 重點重述", rb: ["u6-L1-story"]},
      {L: 2, w: "p.49 對話", wb: ["u6-conv"], r: "故事讀本 pp.40–43 重點重述", rb: ["u6-L2-story"]},
      {L: 3, w: "p.52 短文 Ten-Year-Old Boy Finds a Very Old Tooth!", wb: ["u6-read-1"], r: "故事讀本 pp.44–48 重點重述", rb: ["u6-L3-story"]},
      {L: 4, w: "p.52 短文 That's a Big Spider!＋發音句子（短 oo／長 oo）", wb: ["u6-read-2", "u6-L4-phon"], r: "p.53 歌曲（2 段平均）", rb: ["u6-song-1", "u6-song-2"]}
    ],
    words: [
      ["famous", "有名的", "adj.", "", 1], ["poor", "貧窮的", "adj.", "", 1], ["pretend", "假裝", "v.", "pretended", 1], ["rich", "有錢的", "adj.", "", 1],
      ["weak", "虛弱的", "adj.", "", 1], ["bright", "明亮的", "adj.", "", 1], ["confused", "困惑的", "adj.", "", 1],
      ["dark", "黑暗的", "adj.", "", 2], ["make fun of", "取笑", "v.", "made", 2], ["take pictures", "拍照", "v.", "took", 2], ["different", "不同的", "adj.", "", 2],
      ["light", "輕的", "adj.", "", 2], ["news", "新聞；消息", "n.", "", 2],
      ["proud of their child", "以他們的孩子為榮", "adj.", "", 3], ["thick", "厚的；茂密的", "adj.", "", 3], ["classroom", "教室", "n.", "", 3], ["daydream", "做白日夢", "v.", "daydreamed", 3],
      ["important", "重要的", "adj.", "", 3], ["ready", "準備好的", "adj.", "", 3], ["take a break", "休息片刻", "v.", "took", 3]
    ],
    gram: [
      ["m", "asas", "The boy is as tall ___ the tree.", ["as", "than", "like", "so"], 0, "as ＋ 形容詞 ＋ as＝跟…一樣。"],
      ["m", "asas", "The hamster was as ___ as a ball.", ["fat", "fatter", "fattest", "more fat"], 0, "as…as 中間放原來的形容詞，不加 -er。"],
      ["f", "asas", "Becky will be as excited ______ Wally.", ["as"], "as excited as＝跟…一樣興奮。"],
      ["t", "asas", "\"Jim is as weak as a baby\" means Jim is very strong.", false, "跟小嬰兒一樣虛弱，不是很強壯。"],
      ["m", "get", "It's late. Alice is ___ tired.", ["getting", "get", "gets", "got"], 0, "is ＋ getting ＋ 形容詞＝變得…。"],
      ["m", "get", "Pam ___ excited when she watched the news last night.", ["got", "gets", "getting", "will get"], 0, "last night 是過去，get → got。"],
      ["f", "get", "The boy will ______ confused.（變得）", ["get"], "will 後面用原形動詞 get。"],
      ["m", "bev", "Where ___ the students yesterday?", ["were", "was", "are", "is"], 0, "複數、過去：were。"],
      ["m", "bev", "Bob ___ a famous scientist in twenty years.", ["will be", "was", "is", "were"], 0, "未來：will be。"],
      ["m", "bev", "I ___ ready to take pictures now.", ["am", "is", "are", "was"], 0, "I 配 am。"],
      ["o", "bev", "Put the words in order.", ["Tim", "and", "Susie", "aren't", "ready", "now."], "兩個人用 are，否定 aren't。"]
    ],
    gramLesson: {asas: 1, get: 1, bev: 1},
    gramName: {asas: "as…as（跟…一樣）", get: "get ＋ 形容詞（變得）", bev: "be 動詞：過去、現在、未來"},
    story: [
      ["m", "Were the hungry dinosaurs real?", ["No, Emma was daydreaming.", "Yes, they lived by the lake.", "Yes, they were in the museum.", "No, they were her friends."], 0, "Emma 睜開眼睛，發現自己剛剛好像在做白日夢。", 1],
      ["m", "What did Jennifer find?", ["a trilobite fossil", "a dinosaur skeleton", "a gold ring", "a mammoth tooth"], 0, "Jennifer 找到的是三葉蟲化石。", 1],
      ["t", "Mr. Allard said only dinosaur fossils are important.", false, "Allard 老師說每一個化石都很重要。", 1],
      ["m", "Why did Emma stop before she threw out the rock?", ["It felt different and lighter.", "It was too heavy.", "It was hot.", "Jennifer wanted it."], 0, "那顆「石頭」摸起來不一樣，比較輕，原來是骨頭。", 2],
      ["m", "What did Mr. Allard tell them to do with the fossils?", ["leave them where they were", "wash them", "take them home", "put them in a bag"], 0, "他說化石要留在原來的地方，不要拿起來。", 2],
      ["t", "Emma found more than one bone.", true, "她找到第一根，又找到第二根、第三根。", 2],
      ["m", "Who did Mr. Allard send the pictures to?", ["other scientists", "the students", "a newspaper", "Emma's mom"], 0, "他把照片寄給其他科學家，請他們看是哪一種恐龍。", 3],
      ["m", "Why did the students walk and roar like dinosaurs?", ["Emma was famous.", "They were angry.", "They were in a play.", "They wanted to scare the teacher."], 0, "學生們不是取笑 Emma，是因為她出名了。", 3],
      ["m", "What was special about Emma's dinosaur?", ["It was a new kind.", "It was the biggest one.", "It could fly.", "It was made of clay."], 0, "Emma 發現的是一種新的恐龍，爸媽非常以她為榮。", 3]
    ],
    // 短 oo [ʊ]／長 oo [u]（課本 p.50–51）
    snd: [["full", "fool", 1], ["fool", "full", 1], ["pull", "pool", 1], ["pool", "pull", 1], ["foot", "food", 1], ["book", "boot", 1], ["good", "goose", 2], ["cook", "cool", 2],
          ["stood", "stool", 2], ["shook", "shoot", 2], ["rook", "root", 3], ["hook", "hoop", 3], ["took", "tooth", 3], ["hood", "hoot", 3]],
    phon: [["hood", "s", 1], ["broom", "l", 1], ["wooden", "s", 1], ["rooster", "l", 1], ["push", "s", 1], ["boost", "l", 1], ["stood", "s", 1], ["scoop", "l", 1], ["shook", "s", 1], ["tooth", "l", 1],
           ["bully", "s", 2], ["poodle", "l", 2], ["nook", "s", 2], ["droopy", "l", 2], ["bush", "s", 2], ["loosen", "l", 2], ["cookies", "s", 2], ["noodles", "l", 2], ["full", "s", 2], ["bloom", "l", 2]],
    write: [
      {tag: "Now", sit: "Howard 跟爸爸一樣高。", q: "How tall is Howard?", use: "as tall as", L: 1, ans: "He is as tall as his dad."},
      {tag: "Past", sit: "看到新聞的時候，Pam 變得很興奮。", q: "How did Pam feel when she saw the news?", use: "got", L: 2, ans: "She got excited when she saw the news."},
      {tag: "Future", sit: "Emma 找到新恐龍，她以後會很有名。", q: "Will Emma be famous?", use: "will be", L: 1, ans: "Yes, she will be famous."},
      {tag: "Past", sit: "昨天在動物園，Tim 幫熊貓拍照。", q: "What did Tim do at the zoo yesterday?", use: "took pictures", L: 2, ans: "He took pictures of the pandas yesterday."},
      {tag: "Now", sit: "Bob 累了，他現在正在休息。", q: "What is Bob doing now?", use: "taking a break", L: 3, ans: "He is taking a break."},
      {tag: "Past", sit: "上課的時候，Wally 在做白日夢。", q: "What was Wally doing in class?", use: "daydreaming", L: 3, ans: "He was daydreaming in class."},
      {tag: "Now", sit: "Susie 比賽得到第一名，爸媽很以她為榮。", q: "How do Susie's parents feel?", use: "proud of", L: 3, ans: "They are proud of her."},
      {tag: "Past", sit: "萬聖節的時候，小朋友假裝自己是恐龍。", q: "What did the children do on Halloween?", use: "pretended", L: 1, ans: "They pretended to be dinosaurs."}
    ]
  };
  var U7 = {
    no: 7, key: "u7", title: "Unit 7 In the Woods", pages: "p.56–63", vowel: "al",
    lessons: ["2027-02-16", "2027-02-19", "2027-02-23", "2027-02-26", "2027-03-02"],   // Class 33～37
    quizL: 4, quizDay: 5,
    plan: [
      {L: 1, w: "p.58 句型練習（across／along…、when、should…if）", wb: ["u7-L1-pat"], r: "故事讀本 Little Cub Ch.1 pp.2–7 重點重述", rb: ["u7-L1-story"]},
      {L: 2, w: "p.59 對話", wb: ["u7-conv"], r: "故事讀本 pp.8–11 重點重述", rb: ["u7-L2-story"]},
      {L: 3, w: "p.62 短文 Bears", wb: ["u7-read-1"], r: "故事讀本 pp.12–16 重點重述", rb: ["u7-L3-story"]},
      {L: 4, w: "p.62 短文 Crows＋發音句子（au／aw、al／all）", wb: ["u7-read-2", "u7-L4-phon"], r: "p.63 歌曲", rb: ["u7-song"]}
    ],
    words: [
      ["around the bushes", "繞過樹叢", "prep.", "", 1], ["first", "第一", "adv.", "", 1], ["last", "最後", "adv.", "", 1], ["second", "第二", "adv.", "", 1],
      ["third", "第三", "adv.", "", 1], ["across the grass", "穿過草地", "prep.", "", 1], ["along the stream", "沿著小溪", "prep.", "", 1],
      ["between the rocks", "在岩石之間", "prep.", "", 2], ["hike", "健行", "v.", "hiked", 2], ["through the woods", "穿過樹林", "prep.", "", 2], ["curious", "好奇的", "adj.", "", 2],
      ["dizzy", "頭暈的", "adj.", "", 2], ["sleepy", "想睡的", "adj.", "", 2],
      ["tell me the rules", "告訴我規則", "v.", "told", 3], ["try to cheat", "想要作弊", "v.", "tried", 3], ["camp", "露營", "v.", "camped", 3], ["fish", "釣魚", "v.", "fished", 3],
      ["live", "居住", "v.", "lived", 3], ["make friends", "交朋友", "v.", "made", 3], ["over the mountains", "翻過山頭", "prep.", "", 3]
    ],
    gram: [
      ["m", "pmove", "The snake crawled ___ the grass. (從草地這邊到那邊)", ["across", "between", "under", "during"], 0, "across＝橫越、穿過（一個平面）。"],
      ["m", "pmove", "They walked ___ the stream. (沿著小溪)", ["along", "over", "through", "between"], 0, "along＝沿著。"],
      ["m", "pmove", "Who ran ___ the woods? (從樹林裡面穿過去)", ["through", "along", "over", "around"], 0, "through＝從裡面穿過。"],
      ["f", "pmove", "The rabbit hopped ______ the two rocks.（在兩者之間）", ["between"], "between＝在兩個東西之間。"],
      ["m", "whenp", "The bear was climbing a tree when it ___.", ["fell", "falls", "was falling", "fall"], 0, "長的動作用 was ＋ Ving，突然發生的用過去式。"],
      ["m", "whenp", "What ___ you doing when you heard the wolf?", ["were", "are", "did", "was"], 0, "you 配 were ＋ Ving。"],
      ["f", "whenp", "Pam was ______ when she found some beetles.（hike）", ["hiking"], "was ＋ hiking（hike 去 e 加 ing）。"],
      ["m", "iff", "What should you do ___ you see a bear?", ["if", "but", "before", "and"], 0, "if＝如果。"],
      ["m", "iff", "Jimmy should ___ an apple if he is hungry.", ["eat", "eats", "ate", "eating"], 0, "should ＋ 原形動詞。"],
      ["m", "iff", "Tim will hide if he ___ a bear.", ["sees", "will see", "saw", "seeing"], 0, "if 後面用現在式：he sees。"],
      ["o", "iff", "Put the words in order.", ["You", "should", "make", "noise", "if", "you", "see", "a", "bear."], "should ＋ 動詞 ＋ if ＋ 主詞 ＋ 動詞。"]
    ],
    gramLesson: {pmove: 1, whenp: 1, iff: 1},
    gramName: {pmove: "移動的介系詞 across／along／through…", whenp: "過去進行式 ＋ when", iff: "should／will…if"},
    story: [
      ["m", "What special day was it for Little Cub?", ["her birthday", "New Year's Day", "her first day of school", "Halloween"], 0, "那天是小熊的生日。", 1],
      ["m", "What did Little Cub have to take to Grandma?", ["berries", "fish", "flowers", "honey"], 0, "媽媽讓她帶莓果去給外婆。", 1],
      ["m", "What is the last rule?", ["Get away quickly from danger.", "Make new friends.", "Eat all the berries.", "Climb a tree."], 0, "最後一條最重要：發現危險就趕快離開。", 1],
      ["m", "Where does Grandma live?", ["in a den by the river", "in a tall tree", "at the campground", "on top of a mountain"], 0, "外婆的窩在河邊。", 2],
      ["m", "What did Little Cub follow?", ["a butterfly", "a rabbit", "a snake", "a boy"], 0, "她跟著一隻漂亮的蝴蝶跑。", 2],
      ["t", "Little Cub stopped at the stream because she was thirsty.", true, "她口渴了，所以停下來喝水。", 2],
      ["m", "Who talked to Little Cub from the trees?", ["two black crows", "two owls", "a monkey", "her mother"], 0, "兩隻黑色大烏鴉坐在樹枝上跟她說話。", 3],
      ["m", "What did the crows say the moving stick was?", ["a magic stick", "a snake", "a toy", "a branch from their nest"], 0, "烏鴉騙她說那是會動的魔法樹枝。", 3],
      ["t", "The crows were looking at Little Cub's berries.", true, "烏鴉一直盯著她的莓果。", 3]
    ],
    // au／aw、al／all（課本 p.60–61）："s"＝al／all、"l"＝au／aw
    snd: [["hall", "hole", 1], ["ball", "bowl", 1], ["saw", "so", 1], ["lawn", "loan", 1], ["call", "coal", 1], ["bald", "bold", 1], ["stall", "stole", 2], ["walk", "woke", 2],
          ["tall", "toll", 2], ["raw", "row", 2], ["fall", "foal", 3], ["chalk", "choke", 3], ["law", "low", 3], ["jaw", "Joe", 3]],
    phon: [["stall", "s", 1], ["yawn", "l", 1], ["fault", "l", 1], ["small", "s", 1], ["awful", "l", 1], ["salty", "s", 1], ["shawl", "l", 1], ["wall", "s", 1], ["crawl", "l", 1], ["halter", "s", 1],
           ["faucet", "l", 2], ["falter", "s", 2], ["lawful", "l", 2], ["scald", "s", 2], ["straw", "l", 2], ["fallen", "s", 2], ["caution", "l", 2], ["tall", "s", 2], ["thaw", "l", 2], ["salt", "s", 2]],
    write: [
      {tag: "Past", sit: "昨天 Susie 和 Becky 沿著小溪走。", q: "Where did Susie and Becky walk yesterday?", use: "along", L: 1, ans: "They walked along the stream yesterday."},
      {tag: "Past", sit: "Pam 正在健行，這時候她看到一條蛇。", q: "What was Pam doing when she saw a snake?", use: "was hiking", L: 2, ans: "She was hiking when she saw a snake."},
      {tag: "Now", sit: "在山上看到熊，應該要發出很多聲音。", q: "What should you do if you see a bear?", use: "should", L: 1, ans: "I should make a lot of noise if I see a bear."},
      {tag: "Future", sit: "下個週末，Tim 一家人會去森林露營。", q: "What will Tim's family do next weekend?", use: "camp", L: 3, ans: "They will camp in the woods next weekend."},
      {tag: "Past", sit: "昨天，兔子從兩塊岩石中間跑過去。", q: "Where did the rabbit run?", use: "between the rocks", L: 2, ans: "It ran between the rocks."},
      {tag: "Past", sit: "開學第一天，Kate 交了新朋友。", q: "What did Kate do on the first day of school?", use: "made", L: 3, ans: "She made new friends on the first day of school."},
      {tag: "Now", sit: "晚上十點了，Jimmy 一直打呵欠。", q: "How does Jimmy feel?", use: "sleepy", L: 2, ans: "He feels sleepy."},
      {tag: "Future", sit: "如果下雨，我們會待在帳篷裡。", q: "What will you do if it rains?", use: "if", L: 1, ans: "We will stay in the tent if it rains."}
    ]
  };
  // Unit 8：故事讀本 pp.26–35 的照片（IMG_5161）沒有拍到 → 第 2 堂只做 pp.24–25，第 3 堂跟讀心改用課本 p.70 短文；補拍後再換回來
  var U8 = {
    no: 8, key: "u8", title: "Unit 8 Around the Campfire", pages: "p.64–71", vowel: "ou",
    lessons: ["2027-03-05", "2027-03-09", "2027-03-12", "2027-03-16", "2027-03-19"],   // Class 38～42
    quizL: 4, quizDay: 5,
    plan: [
      {L: 1, w: "p.66 句型練習（look／sound like、-er than、see／hear…Ving）", wb: ["u8-L1-pat"], r: "故事讀本 Little Cub Ch.2 pp.18–23 重點重述", rb: ["u8-L1-story"]},
      {L: 2, w: "p.67 對話", wb: ["u8-conv"], r: "故事讀本 pp.24–25 重點重述", rb: ["u8-L2-story"]},
      {L: 3, w: "p.70 短文 Crowded Forest", wb: ["u8-read-1"], r: "p.70 短文 The Paw Lake Monster", rb: ["u8-read-2"]},
      {L: 4, w: "發音句子（ow／ou）", wb: ["u8-L4-phon"], r: "p.71 歌曲", rb: ["u8-song"]}
    ],
    words: [
      ["again", "再一次", "adv.", "", 1], ["close to", "靠近", "adj.", "", 1], ["disappear", "消失", "v.", "disappeared", 1], ["far from", "離…很遠", "adj.", "", 1],
      ["know how to climb", "知道怎麼爬", "v.", "knew", 1], ["bad", "壞的", "adj.", "", 1], ["good", "好的", "adj.", "", 1],
      ["remember", "記得", "v.", "remembered", 2], ["round", "圓的", "adj.", "", 2], ["shiny", "閃亮的", "adj.", "", 2], ["exercise", "運動", "v.", "exercised", 2],
      ["get away from", "從…逃脫；離開", "v.", "got", 2], ["go in and out", "走進走出", "v.", "went", 2],
      ["leaves", "樹葉", "n.", "", 3], ["turn around", "轉身", "v.", "turned", 3], ["get caught by", "被…抓住", "v.", "got", 3], ["ground", "地面", "n.", "", 3],
      ["the same", "相同的", "adj.", "", 3], ["voice", "聲音", "n.", "", 3], ["be about to jump", "即將要跳", "v.", "was", 3]
    ],
    gram: [
      ["m", "sense", "The recorder ___ scary.", ["sounds", "sound", "sounds like", "is sound"], 0, "sound ＋ 形容詞；主詞是 it，要加 s。"],
      ["m", "sense", "The turtle looks ___ a dinosaur.", ["like", "as", "than", "at"], 0, "look like ＋ 名詞＝看起來像…。"],
      ["f", "sense", "The water tasted ______ chicken.（像）", ["like"], "taste like ＋ 名詞。"],
      ["t", "sense", "\"The ground smelled terrible\" is correct.", true, "smell ＋ 形容詞 terrible，不用 like。"],
      ["m", "comp", "The pink butterfly is ___ than the yellow one.", ["bigger", "big", "biggest", "more big"], 0, "比較級：big → bigger ＋ than。"],
      ["m", "comp", "Kate's hot dog was ___ than Becky's hot dog. (bad)", ["worse", "badder", "worst", "more bad"], 0, "bad 的比較級是 worse。"],
      ["m", "comp", "The small egg is ___ than the big egg. (colorful)", ["more colorful", "colorfuler", "most colorful", "colorful"], 0, "音節多的形容詞，前面加 more。"],
      ["f", "comp", "My sandwich is ______ than yours.（good 的比較級）", ["better"], "good 的比較級是 better。"],
      ["m", "seeing", "Alice sees a mouse ___ a hole.", ["digging", "digs", "dug", "to digging"], 0, "see ＋ 某人／物 ＋ Ving。"],
      ["f", "seeing", "Tim heard Alice ______ loudly.（talk）", ["talking"], "hear ＋ 某人 ＋ Ving。"],
      ["o", "seeing", "Put the words in order.", ["Mom", "saw", "Jimmy", "running", "in", "and", "out."], "saw ＋ 人 ＋ Ving。"]
    ],
    gramLesson: {sense: 1, comp: 1, seeing: 1},
    gramName: {sense: "感官動詞 look／sound／smell／taste／feel", comp: "比較級 -er than／more…than", seeing: "see／hear ＋ 人 ＋ Ving"},
    story: [
      ["m", "What sound did the \"stick\" make?", ["Sss", "Moo", "Tick-tock", "Ow-ooo"], 0, "小熊仔細聽，聽到嘶嘶聲。", 1],
      ["m", "What was the \"magic stick\"?", ["a snake", "a worm", "a tail", "a rope"], 0, "聽、看、聞之後，小熊知道那是一條蛇。", 1],
      ["t", "Little Cub used her mother's rules.", true, "她照著媽媽的規則：仔細聽、仔細看、仔細聞。", 1],
      ["m", "What did Little Cub follow through the tall grass?", ["a white rabbit", "a butterfly", "a frog", "a crow"], 0, "她跟著一隻跳得很快的小白兔。", 1],
      ["m", "Where did the rabbit go?", ["into a hole in the ground", "up a tree", "across the river", "behind a tent"], 0, "小熊靠近看，地上有一個洞。", 2],
      ["m", "Why didn't Little Cub go into the hole?", ["She was too big.", "She was scared of the dark.", "She was hungry.", "Her mother called her."], 0, "洞太小，她太大了，進不去。", 2],
      ["t", "Little Cub met two new crows she didn't know.", false, "是同樣的那兩隻黑色大烏鴉。", 2],
      // 第 3 堂：課本 p.70 兩篇營火故事
      ["m", "In \"Crowded Forest\", what woke the boys up?", ["a sound outside the tent", "the rain", "a bear", "their mothers"], 0, "帳篷外面有聲音，好像有人在小聲叫 Howard 的名字。", 3],
      ["m", "What happened when Howard turned on his flashlight?", ["The ghosts and Howard disappeared.", "The ghosts danced.", "His friends woke up.", "A monster came."], 0, "鬼不見了，Howard 也不見了！", 3],
      ["t", "People love to go fishing in Paw Lake.", false, "大家怕湖邊的怪物，沒有人去那裡釣魚。", 3]
    ],
    // ow／ou [aʊ]（課本 p.68–69）："s"＝ou、"l"＝ow
    snd: [["now", "no", 1], ["town", "tone", 1], ["loud", "load", 1], ["couch", "coach", 1], ["noun", "known", 1], ["found", "phoned", 2], ["crown", "crone", 2], ["shout", "short", 2],
          ["gown", "gone", 2], ["pound", "pond", 3], ["bound", "bond", 3], ["mouse", "moss", 3], ["down", "Don", 3], ["house", "horse", 3]],
    phon: [["south", "s", 1], ["crown", "l", 1], ["sprout", "s", 1], ["gown", "l", 1], ["cloud", "s", 1], ["towel", "l", 1], ["noun", "s", 1], ["powder", "l", 1], ["pout", "s", 1], ["clown", "l", 1],
           ["bouncing", "s", 2], ["growl", "l", 2], ["trout", "s", 2], ["scowl", "l", 2], ["proud", "s", 2], ["prowl", "l", 2], ["mouthful", "s", 2], ["drowsy", "l", 2], ["rounded", "s", 2], ["crowded", "l", 2]],
    write: [
      {tag: "Now", sit: "那朵雲看起來像一隻兔子。", q: "What does the cloud look like?", use: "looks like", L: 1, ans: "It looks like a rabbit."},
      {tag: "Now", sit: "紅色的葉子比綠色的葉子大。", q: "Which leaf is bigger?", use: "bigger than", L: 3, ans: "The red leaf is bigger than the green leaf."},
      {tag: "Past", sit: "昨天晚上，Tim 聽到有人在唱歌。", q: "What did Tim hear last night?", use: "singing", L: 1, ans: "He heard someone singing last night."},
      {tag: "Past", sit: "手電筒打開以後，鬼就消失了。", q: "What did the ghosts do?", use: "disappeared", L: 1, ans: "They disappeared."},
      {tag: "Past", sit: "聽到聲音，Kate 就轉過身。", q: "What did Kate do when she heard a voice?", use: "turned around", L: 3, ans: "She turned around when she heard a voice."},
      {tag: "Future", sit: "明天早上，爸爸會在公園運動。", q: "What will Dad do tomorrow morning?", use: "exercise", L: 2, ans: "He will exercise in the park tomorrow morning."},
      {tag: "Now", sit: "湖離我們的帳篷很遠。", q: "Is the lake close to our tent? (No)", use: "far from", L: 1, ans: "No, it is far from our tent."},
      {tag: "Past", sit: "湯嚐起來很可怕。", q: "How did the soup taste?", use: "tasted", L: 1, ans: "It tasted terrible."}
    ]
  };
  var U9 = {
    no: 9, key: "u9", title: "Unit 9 Getting There", pages: "p.72–79", vowel: "oi",
    lessons: ["2027-03-23", "2027-03-26", "2027-03-30", "2027-04-02", "2027-04-06"],   // Class 43～47（4/2～4/6 清明連假，可能放假）
    quizL: 4, quizDay: 5,
    plan: [
      {L: 1, w: "p.74 句型練習（as…as he could、最高級、副詞）", wb: ["u9-L1-pat"], r: "故事讀本 Little Cub Ch.3 pp.36–39 重點重述", rb: ["u9-L1-story"]},
      {L: 2, w: "p.75 對話", wb: ["u9-conv"], r: "故事讀本 pp.40–43 重點重述", rb: ["u9-L2-story"]},
      {L: 3, w: "p.78 短文 Paul's Postcard", wb: ["u9-read-1"], r: "故事讀本 pp.44–48 重點重述", rb: ["u9-L3-story"]},
      {L: 4, w: "p.78 短文 Alice's Postcard＋發音句子（oy／oi）", wb: ["u9-read-2", "u9-L4-phon"], r: "p.79 歌曲（3 段平均）", rb: ["u9-song-1", "u9-song-2", "u9-song-3"]}
    ],
    words: [
      ["above", "在…上面", "prep.", "", 1], ["below", "在…下面", "prep.", "", 1], ["Don't worry.", "別擔心。", "idiom", "", 1], ["drop", "掉落", "v.", "dropped", 1],
      ["show", "給…看；表現", "v.", "showed", 1], ["crazy", "瘋狂的", "adj.", "", 1], ["helpful", "有幫助的", "adj.", "", 1],
      ["polite", "有禮貌的", "adj.", "", 2], ["rude", "無禮的", "adj.", "", 2], ["strange", "奇怪的", "adj.", "", 2], ["bounce", "彈起", "v.", "bounced", 2],
      ["burn", "燃燒", "v.", "burned", 2], ["cross the river", "渡河", "v.", "crossed", 2],
      ["grow", "生長", "v.", "grew", 3], ["wave", "揮動；揮手", "v.", "waved", 3], ["all day long", "一整天", "idiom", "", 3], ["bother", "打擾", "v.", "bothered", 3],
      ["shake your head", "搖頭", "v.", "shook", 3], ["shortcut", "捷徑", "n.", "", 3], ["snow", "雪", "n.", "", 3]
    ],
    gram: [
      ["m", "asadv", "The goat jumped as high as it ___.", ["could", "can't", "is", "high"], 0, "過去式：as ＋ 副詞 ＋ as ＋ 主詞 ＋ could＝盡全力。"],
      ["m", "asadv", "They burned the leaves as ___ as they could.", ["carefully", "careful", "more careful", "most careful"], 0, "修飾動詞用副詞 carefully。"],
      ["f", "asadv", "She ran as fast ______ she could.", ["as"], "as fast as she could＝盡量跑快。"],
      ["m", "sup", "The blue turtle is ___ of the four.", ["the biggest", "bigger", "the most big", "big"], 0, "最高級：the ＋ 形容詞 est。"],
      ["m", "sup", "The man with the purple shirt is ___ vendor here. (polite)", ["the most polite", "the politer", "more polite", "polite"], 0, "音節多的：the most ＋ 形容詞。"],
      ["f", "sup", "The gray eagle was the ______ of all.（fast）", ["fastest"], "fast → fastest。"],
      ["t", "sup", "\"The pig is the most hungry\" — we usually say \"the hungriest\".", true, "hungry 去 y 加 iest：the hungriest。"],
      ["m", "advb", "The fox crossed the road ___.", ["quickly", "quick", "quicker", "the quickest"], 0, "修飾動詞 crossed 用副詞 quickly。"],
      ["m", "advb", "Kate was laughing ___. (happy)", ["happily", "happy", "happyly", "happier"], 0, "happy 去 y 加 ily：happily。"],
      ["f", "advb", "The driver isn't eating ______.（slow）", ["slowly"], "slow ＋ ly＝slowly。"],
      ["o", "advb", "Put the words in order.", ["The", "boy", "is", "reading", "carefully."], "動詞後面放副詞。"]
    ],
    gramLesson: {asadv: 1, sup: 1, advb: 1},
    gramName: {asadv: "as…as ＋ 主詞 ＋ could（盡全力）", sup: "最高級 the -est／the most", advb: "副詞 -ly"},
    story: [
      ["m", "Where did Little Cub feel like a big bear?", ["on top of a grassy hill", "in a small hole", "at the campground", "in Grandma's den"], 0, "她站在長滿草的山丘上，看得好遠。", 1],
      ["m", "What did the crows say they knew?", ["a shortcut to the river", "a new song", "Grandma's birthday", "how to swim"], 0, "烏鴉說牠們知道一條到河邊的捷徑。", 1],
      ["m", "Why did the crows take her to the campground?", ["so she would drop the berries", "so she could play", "so she could find her mother", "so she could sleep"], 0, "牠們想讓她嚇到、丟下莓果逃跑。", 1],
      ["m", "What did Little Cub smell at the campground?", ["something burning", "flowers", "fish", "her grandmother"], 0, "她聞到有東西在燃燒。", 2],
      ["m", "What bounced by Little Cub?", ["a small white ball", "a snowball", "a berry", "a rabbit"], 0, "一顆小白球彈過來，烏鴉騙她說是雪。", 2],
      ["t", "Little Cub believed it was snow.", false, "她搖搖頭說：夏天不會下雪。", 2],
      ["m", "Who was following Little Cub the whole time?", ["Mother Bear", "Grandma", "a hunter", "the snake"], 0, "熊媽媽一整天都跟在後面，小熊聞得到她的味道。", 3],
      ["m", "What is rule five?", ["Make yourself look big and growl.", "Run home.", "Climb a tree.", "Share your berries."], 0, "第五條：站高、揮手讓自己看起來很大，再大吼。", 3],
      ["t", "In the end, Little Cub went to Grandma's by herself.", true, "最後小熊自己把莓果送到外婆家。", 3]
    ],
    // oy／oi [ɔɪ]（課本 p.76–77）："s"＝oi、"l"＝oy
    snd: [["coin", "cone", 1], ["toy", "toe", 1], ["joy", "jaw", 1], ["oil", "all", 1], ["noise", "nose", 1], ["boil", "ball", 2], ["soy", "so", 2], ["point", "paint", 2],
          ["foil", "fall", 2], ["toil", "tall", 3], ["oink", "ink", 3], ["hoist", "host", 3], ["boy", "bow", 3], ["soil", "soul", 3]],
    phon: [["coin", "s", 1], ["soy", "l", 1], ["spoil", "s", 1], ["joy", "l", 1], ["point", "s", 1], ["royal", "l", 1], ["oink", "s", 1], ["toy", "l", 1], ["boil", "s", 1], ["ploy", "l", 1],
           ["poison", "s", 2], ["loyal", "l", 2], ["moist", "s", 2], ["cowboy", "l", 2], ["noisy", "s", 2], ["voyage", "l", 2], ["hoist", "s", 2], ["joyful", "l", 2], ["void", "s", 2], ["coy", "l", 2]],
    write: [
      {tag: "Past", sit: "公車要開了，Paul 盡全力快跑。", q: "How fast did Paul run?", use: "as fast as", L: 1, ans: "He ran as fast as he could."},
      {tag: "Now", sit: "玉山是台灣最高的山。", q: "Which mountain is the highest in Taiwan?", use: "the highest", L: 1, ans: "Yushan is the highest mountain in Taiwan."},
      {tag: "Past", sit: "昨天農夫們小心地渡河。", q: "How did the farmers cross the river?", use: "carefully", L: 2, ans: "They crossed the river carefully."},
      {tag: "Past", sit: "校車離開的時候，Becky 對朋友揮手。", q: "What did Becky do when the bus left?", use: "waved", L: 3, ans: "She waved to her friends."},
      {tag: "Future", sit: "明天爸爸會給我們看一條捷徑。", q: "What will Dad show us tomorrow?", use: "shortcut", L: 3, ans: "He will show us a shortcut tomorrow."},
      {tag: "Past", sit: "昨天下雨，Jimmy 一整天都在看電視。", q: "What did Jimmy do yesterday?", use: "all day long", L: 3, ans: "He watched TV all day long yesterday."},
      {tag: "Now", sit: "弟弟在睡覺，Alice 現在正在打擾他。", q: "What is Alice doing to her brother?", use: "bothering", L: 3, ans: "She is bothering him."},
      {tag: "Past", sit: "Wally 不小心讓杯子掉到地上。", q: "What did Wally drop?", use: "dropped", L: 1, ans: "He dropped a cup."}
    ]
  };
  // Review：把三個單元的題目全部合起來，全部算第 1 堂（Review 1＝Unit 1～3、Review 2＝4～6、Review 3＝7～9）
  function mkReview(o, us){
    var R = Object.assign({review: true, noHw: true, quizL: 1, quizDay: 2, words: [], gram: [], gramLesson: {}, gramName: {}, story: [], snd: [], phon: [], write: []}, o);
    us = us.filter(Boolean);
    us.forEach(function(u){
      (u.words || []).forEach(function(w){ R.words.push(w.slice(0, 4).concat([1])); });
      (u.gram || []).forEach(function(g){ R.gram.push(g); });
      Object.keys(u.gramName || {}).forEach(function(k){ R.gramName[k] = u.gramName[k]; R.gramLesson[k] = 1; });
      (u.story || []).forEach(function(s){ R.story.push(s.slice(0, -1).concat([1])); });
      (u.snd || []).forEach(function(x){ R.snd.push([x[0], x[1], 1, u.vowel]); });
      (u.phon || []).forEach(function(x){ R.phon.push([x[0], x[1], 1, u.vowel]); });
    });
    // 寫句子：三個單元輪流排（小考 A、B 各拿 4 題，才不會都是同一個單元）
    for (var i = 0; i < 8; i++) us.forEach(function(u){ var w = (u.write || [])[i]; if (w) R.write.push(Object.assign({}, w, {L: 1, sit: "（Unit " + u.no + "）" + w.sit})); });
    return R;
  }
  // 2026-12-24 家長：老師說 Howard 動詞過去式不太會 → Review 1 加 2 顆「過去式」心（課本 p.84 顏色標 Unit 1～3 的 30 個動詞，句子自己出的）
  //   [原形, 中文, 過去式, 記法, 句子, 另外兩個錯的選項]
  var PAST1 = [
    {name: "過去式心 ①不規則", desc: "Unit 1～3 不規則動詞 15 個：看原形寫過去式，再做 5 題句子（要背起來的）", verbs: [
      ["put", "放", "put", "put 的過去式跟原形一樣，不用變", "Dad ___ the box down an hour ago.", ["putted", "puts"]],
      ["go", "去", "went", "go 整個字換成 went", "We ___ outside yesterday afternoon.", ["goed", "goes"]],
      ["give", "給", "gave", "i 變 a：give → gave", "Becky ___ a gift to Wally last night.", ["gived", "gives"]],
      ["take", "拿；帶", "took", "take → took，跟 shake → shook 一樣變 -ook", "Pam ___ off her boots an hour ago.", ["taked", "takes"]],
      ["run", "跑", "ran", "u 變 a：run → ran", "Tim ___ upstairs last night.", ["runned", "runs"]],
      ["shake", "搖", "shook", "shake → shook，跟 take → took 一樣變 -ook", "Paul ___ the gift yesterday.", ["shaked", "shakes"]],
      ["wake", "醒來", "woke", "a 變 o：wake → woke，跟 drive → drove 一樣有 o_e", "I ___ up at six yesterday morning.", ["waked", "wakes"]],
      ["blow", "吹", "blew", "ow 變 ew：blow → blew", "The wind ___ my hat away yesterday.", ["blowed", "blows"]],
      ["fall", "掉落；跌倒", "fell", "a 變 e：fall → fell", "The boy ___ down in the park yesterday.", ["falled", "falls"]],
      ["get", "得到；（get up 起床）", "got", "e 變 o：get → got", "Mom ___ up early yesterday.", ["getted", "gets"]],
      ["meet", "碰面", "met", "兩個 e 變一個 e：meet → met", "They ___ at the bus stop last Friday.", ["meeted", "meets"]],
      ["drive", "開車", "drove", "i 變 o：drive → drove，不是 drived", "Grandpa ___ a truck last year.", ["drived", "drives"]],
      ["make", "做", "made", "k 變 d：make → made", "The baby ___ a mess last night.", ["maked", "makes"]],
      ["bring", "帶來", "brought", "bring → brought，後面是 -ought，gh 不發音", "Susie ___ some cookies to school yesterday.", ["bringed", "brings"]],
      ["cut", "切；剪", "cut", "cut 的過去式跟原形一樣，不用變", "Dad ___ up the wood last Sunday.", ["cutted", "cuts"]]
    ]},
    {name: "過去式心 ②規則 -ed", desc: "Unit 1～3 規則動詞 15 個：看原形寫過去式，再做 5 題句子（加 -ed、-d，或 y 變 i 加 -ed）", verbs: [
      ["stay", "停留；待在", "stayed", "y 前面是母音 a，直接加 -ed", "We ___ inside yesterday.", ["staied", "stays"]],
      ["turn", "轉；（turn on 打開）", "turned", "直接加 -ed", "Paul ___ on the TV an hour ago.", ["turnd", "turns"]],
      ["close", "關", "closed", "字尾有 e，只加 -d", "Mom ___ the door last night.", ["closeed", "closes"]],
      ["open", "打開", "opened", "直接加 -ed，n 不用重複", "Tim ___ the window this morning. It is closed now.", ["openned", "opens"]],
      ["pick", "撿；（pick up 撿起）", "picked", "直接加 -ed", "Wally ___ up the toys last night.", ["pickd", "picks"]],
      ["answer", "回答；接（電話）", "answered", "直接加 -ed，r 不用重複", "Dad ___ the telephone two minutes ago.", ["answerred", "answers"]],
      ["hurry", "趕快", "hurried", "y 前面是子音 r，把 y 變 i 再加 -ed", "The girl ___ to school yesterday.", ["hurryed", "hurries"]],
      ["pull", "拉", "pulled", "直接加 -ed", "The dog ___ the rope yesterday.", ["puled", "pulls"]],
      ["push", "推", "pushed", "直接加 -ed", "The men ___ the car last night.", ["pushd", "pushes"]],
      ["cheer", "歡呼", "cheered", "直接加 -ed，r 不用重複", "The children ___ after the game yesterday.", ["cheerred", "cheers"]],
      ["lift", "舉起", "lifted", "直接加 -ed，t 後面的 -ed 唸 [ɪd]", "Uncle Bill ___ a heavy box yesterday.", ["liftd", "lifts"]],
      ["miss", "想念；錯過", "missed", "直接加 -ed", "Pam ___ his grandma last summer.", ["missd", "misses"]],
      ["walk", "走路", "walked", "直接加 -ed", "They ___ around the neighborhood last Sunday.", ["walkd", "walks"]],
      ["start", "開始", "started", "直接加 -ed，t 後面的 -ed 唸 [ɪd]", "It ___ raining an hour ago.", ["startd", "starts"]],
      ["finish", "完成", "finished", "直接加 -ed", "Becky ___ cleaning her room last night.", ["finishd", "finishes"]]
    ]}
  ];
  var R1 = mkReview({
    pastSets: PAST1, greenN: 4,   // 綠寶箱照舊看第 1～4 顆心
    no: "R1", key: "r1", title: "Review 1（Test 1 複習）", pages: "p.28–29", span: "Unit 1～3",
    lessons: ["2026-12-11", "2026-12-18"],   // 12/11 Unit 3 Lesson 4 上完就開；12/18（五）Class 16 考 Test 1
    plan: [{L: 1, w: "Unit 1～3 單字總複習＋p.29 短文 Typhoons", wb: ["r1-a"], r: "p.29 短文 Tunnels", rb: ["r1-b"], noSay: true}]
  }, [U1, U2, U3]);
  var R2 = mkReview({
    no: "R2", key: "r2", title: "Review 2（Test 2 複習）", pages: "p.54–55", span: "Unit 4～6",
    lessons: ["2027-02-05", "2027-02-12"],   // Unit 6 Lesson 4 上完就開；Class 32 考 Test 2（春節多半往後延）
    plan: [{L: 1, w: "Unit 4～6 單字總複習＋p.55 短文 The Dinosaur's World", wb: ["r2-a"], r: "p.55 短文 Triceratops", rb: ["r2-b"], noSay: true}]
  }, [U4, U5, U6]);
  var R3 = mkReview({
    no: "R3", key: "r3", title: "Review 3（Test 3 複習）", pages: "p.80–81", span: "Unit 7～9",
    lessons: ["2027-04-02", "2027-04-09"],   // Unit 9 Lesson 4 上完就開；Class 48 考 Test 3
    plan: [{L: 1, w: "Unit 7～9 單字總複習＋p.81 短文 Animal Babies", wb: ["r3-a"], r: "p.81 短文 Susie's Postcard", rb: ["r3-b"], noSay: true}]
  }, [U7, U8, U9]);
  T.units = [U1, U2].concat(U3 ? [U3] : [], [R1, U4, U5, U6, R2, U7, U8, U9, R3]);
})();
TH_SETUP(window.TH5);

// ════════════════════════════════════════════════════════════════
//  2026-12-15 家長：補習班跟讀（單字心、跟讀心）一句最多 12 個字，一份最多 10 句；
//  超過就拆成「跟讀 1、跟讀 2、跟讀 3…」好幾份（新的課文 bookId＝原本的 + "-p1"、"-p2"…，splitOf＝原本的 bookId）。
//  原本那份留著（英文 App 列表藏起來），拆出來的每一句繼承原句的星星。心＝所有份的平均。
// ════════════════════════════════════════════════════════════════
window.TH_SPLIT = (function(){
  var MAXW = 12, PER = 10, PREP = {for: 1, on: 1, with: 1, to: 1, in: 1, at: 1, during: 1, about: 1, from: 1, into: 1};
  var CONJ = {and: 1, but: 1, because: 1, so: 1, when: 1, while: 1, who: 1, which: 1, that: 1, if: 1, or: 1, as: 1, until: 1, then: 1, after: 1, before: 1, where: 1};
  function hid(s){ var h = 5381; for (var i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0; return 7e12 + (h % 1e9); }   // 跟英文 App 的 bookId() 一樣
  function sig(items){ var s = (items || []).map(function(i){ return i.en; }).join("\n"); return "s" + hid(s) + "-" + MAXW + "-" + PER; }
  // 一句英文切成好幾段，每段最多 12 個字，盡量切在標點、連接詞前面，長度平均
  function chunkEn(en){
    var t = String(en || "").trim().split(/\s+/).filter(Boolean), n = t.length;
    if (n <= MAXW) return [t.join(" ")];
    var k = Math.ceil(n / MAXW), out = [], start = 0;
    for (var j = 1; j < k; j++){
      var left = k - j, lo = Math.max(start + 1, n - left * MAXW), hi = Math.min(start + MAXW, n - left), ideal = start + Math.round((n - start) / (left + 1)), best = -1, bs = -1e9;
      for (var e = lo; e <= hi; e++){
        var w = t[e - 1], nx = (t[e] || "").toLowerCase().replace(/[^a-z]/g, ""), s = -0.4 * Math.abs(e - ideal);
        if (/[.?!]["”’']?$/.test(w)) s += 4; else if (/[,;:]["”’']?$/.test(w)) s += 3; else if (/["”]$/.test(w)) s += 2; else if (CONJ[nx]) s += 2; else if (PREP[nx]) s += 1.5;
        if (e - start < 3 || n - e < 3) s -= 5;
        if (s > bs){ bs = s; best = e; }
      }
      out.push(t.slice(start, best).join(" ")); start = best;
    }
    out.push(t.slice(start).join(" "));
    return out;
  }
  // 中文照標點切，按照英文每段的長度比例分；切不夠就每段都放整句
  function chunkZh(zh, ens){
    zh = String(zh || ""); if (ens.length < 2) return [zh];
    var seg = zh.match(/[^，。？！；：、]+[，。？！；：、」』”]*/g) || [zh];
    if (seg.length < ens.length) return ens.map(function(){ return zh; });
    var tot = ens.reduce(function(a, e){ return a + e.split(" ").length; }, 0), zl = zh.length, out = [], cum = 0, si = 0, cz = 0;
    ens.forEach(function(e, i){
      cum += e.split(" ").length;
      var goal = i === ens.length - 1 ? zl : zl * cum / tot, s = "";
      while (si < seg.length && (s === "" || (seg.length - si > ens.length - 1 - i && Math.abs(cz + seg[si].length - goal) < Math.abs(cz - goal)))){ s += seg[si]; cz += seg[si].length; si++; if (seg.length - si <= ens.length - 1 - i) break; }
      out.push(s);
    });
    if (si < seg.length) out[out.length - 1] += seg.slice(si).join("");
    return out.map(function(s){ return s || zh; });
  }
  // 回傳拆好的幾份（每份是句子陣列，每句記 src＝原本第幾句）；不用拆就回傳 null
  function plan(items){
    var ch = [];
    (items || []).forEach(function(it, i){ var ens = chunkEn(it.en), zhs = chunkZh(it.zh, ens); ens.forEach(function(en, j){ ch.push({who: j ? "" : (it.who || ""), en: en, zh: zhs[j] || "", src: i}); }); });
    if (ch.length === (items || []).length && ch.length <= PER) return null;
    // 分份：一份最多 10 句、各份差不多長；同一句切出來的幾段放在同一份，不要拆到下一份
    var groups = [];
    for (var i = 0; i < ch.length; ){ var j = i; while (j < ch.length && ch[j].src === ch[i].src) j++; groups.push(ch.slice(i, j)); i = j; }
    // 照句子分成 np 份，每份 ≤ 10 句、長度越平均越好（動態規劃）；分不下就多一份
    var G = groups.length, pre = [0]; groups.forEach(function(g, i){ pre[i + 1] = pre[i] + g.length; });
    for (var np = Math.ceil(ch.length / PER); np <= G; np++){
      var tg = ch.length / np, INF = 1e18, dp = [], from = [];
      for (var p = 0; p <= np; p++){ dp[p] = []; from[p] = []; for (var x = 0; x <= G; x++) dp[p][x] = INF; }
      dp[0][0] = 0;
      for (p = 1; p <= np; p++) for (x = 1; x <= G; x++) for (var y = p - 1; y < x; y++){
        var len = pre[x] - pre[y]; if (len > PER || dp[p - 1][y] >= INF) continue;
        var c = dp[p - 1][y] + (len - tg) * (len - tg); if (c < dp[p][x]){ dp[p][x] = c; from[p][x] = y; }
      }
      if (dp[np][G] >= INF) continue;
      var out = [], xx = G;
      for (p = np; p > 0; p--){ var yy = from[p][xx]; out.unshift([].concat.apply([], groups.slice(yy, xx))); xx = yy; }
      return out;
    }
    return [ch];
  }
  // 補習班每顆心用到的課文 bookId
  function keys(){
    var ks = {};
    [window.TH9, window.TH5].forEach(function(T){ if (!T || !T.units || !T.hearts) return;
      T.units.forEach(function(u){ T.hearts(u).forEach(function(H){ if (H.kind === "q") return; (H.bids && H.bids.length ? H.bids : [T.bid + "-" + u.key + "-L" + H.L + "-" + H.kind]).forEach(function(b){ ks[b] = 1; }); }); }); });
    return ks;
  }
  // 確認每一份要拆的課文都拆好了（會直接改 lessons 陣列）；回傳改了幾份
  function ensure(lessons, gone){
    if (!Array.isArray(lessons)) return 0;
    var ks = keys(), n = 0; gone = gone || [];
    lessons.slice().forEach(function(l){
      if (!l || !l.bookId || l.splitOf || !ks[l.bookId] || !Array.isArray(l.items)) return;
      var own = l.owner || "", old = lessons.filter(function(x){ return x && x.splitOf === l.bookId && (x.owner || "") === own; });
      var P = plan(l.items), sg = sig(l.items);
      if (!P){ if (old.length){ old.forEach(function(x){ lessons.splice(lessons.indexOf(x), 1); }); n++; } return; }
      if (old.length === P.length && old.every(function(x){ return x.sig === sg; })) return;
      old.forEach(function(x){ lessons.splice(lessons.indexOf(x), 1); });
      var base = String(l.title || "").replace(/（\d+\/\d+）$/, "");
      P.forEach(function(items, k){
        var bid = l.bookId + "-p" + (k + 1), id = hid(own + "|" + bid);
        if (gone.indexOf(String(id)) >= 0) return;
        var scores = {};
        Object.keys(l.scores || {}).forEach(function(rid){
          var o = l.scores[rid] || {}, st = {}, sk = {};
          items.forEach(function(it, j){ if ((o.stars || {})[it.src] != null) st[j] = o.stars[it.src]; if ((o.skip || {})[it.src]) sk[j] = 1; });
          if (Object.keys(st).length || Object.keys(sk).length) scores[rid] = {stars: st, skip: sk, pos: 0, tries: 0, at: o.at || 0};
        });
        var x = {id: id, bookId: bid, splitOf: l.bookId, sig: sg, book: l.book, title: base + "｜跟讀 " + (k + 1) + (P.length > 1 ? "/" + P.length : ""), items: items.map(function(it){ return {who: it.who, en: it.en, zh: it.zh}; }), scores: scores, scale: 5, at: l.at || Date.now(), group: "sp-" + own + "-" + l.bookId, part: k + 1, parts: P.length, owner: l.owner, page: l.page, unit: l.unit};
        if (l.th9) x.th9 = l.th9; if (l.slot) x.slot = l.slot;
        lessons.push(x);
      });
      n++;
    });
    return n;
  }
  return {MAXW: MAXW, PER: PER, chunkEn: chunkEn, chunkZh: chunkZh, plan: plan, keys: keys, ensure: ensure};
})();

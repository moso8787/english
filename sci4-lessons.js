// ════════════════════════════════════════════════════════════════
//  🔬 自然 4上（南一）12 個活動，每個活動 3 顆心（2026-12-13 晚上家長：「把 Howard 的自然跟剛剛的社會用一樣的改法」）
//    跟社會 4上（soc4-lessons.js）一樣：
//    ❤️ 1 重要名詞：名詞解釋的選擇、是非、填空（20 題）
//    ❤️ 2 課文重點：這個活動其他的觀念題（20 題）
//    ❤️ 3 綜合挑戰：整個活動混在一起，錯過還沒訂正的先出（20 題）
//    4 星以上拿心、90% 黃心；3 顆心都拿到 → 地圖上開綠寶箱
//    期中複習（活動 1-1～2-3）、期末複習（活動 3-1～4-3）各 6 顆心（每個活動一顆，1～3 開綠寶箱、6 顆開藍寶箱）；學力挑戰拿掉
//  關卡 id：n4k-1～12（學校進度前綴 n4k）。題目直接用原本 n4a 單元的題庫（subjects.html＋subj-bank.js），照主題 topic 分到各活動
//  單元、活動名稱照南一 4上課程計畫（彰化南郭國小 113 學年）；原本的 n4a-1～4 單元藏起來（紀錄留著）
// ════════════════════════════════════════════════════════════════
(function(){
  // 3-2、3-3 都在 energy 主題裡：講節能、減碳、省電、汙染、再生能源和化石燃料的歸 3-3，其他（能量、能源、轉換、發電）歸 3-2
  var SAVE = /節能|減碳|碳排|二氧化碳|節約|節省|省電|關燈|冷氣|大眾運輸|上學|汙染|污染|再生|石油|煤|用不完|LED/;
  function termOf(q){   // 名詞解釋題只看名詞那一段，避免被錯誤選項的解釋影響
    var s = String((q && q.q) || ""), m = /^「([^」]+)」(叫做|是)/.exec(s);
    if (m) return m[1];
    if (q.type === "tf"){ var t = /^([^，。、「」？]{1,12})：/.exec(s); if (t) return t[1]; }
    return s;
  }
  function saving(q){ return SAVE.test(termOf(q)); }
  var L = [
    {no: 1, unit: 1, code: "1-1", topics: ["sky"], title: "太陽、月亮與星星"},
    {no: 2, unit: 1, code: "1-2", topics: ["phase"], title: "多變的月亮"},
    {no: 3, unit: 1, code: "1-3", topics: ["life"], title: "月相變化與生活"},
    {no: 4, unit: 2, code: "2-1", topics: ["env"], title: "水中生物的生長環境"},
    {no: 5, unit: 2, code: "2-2", topics: ["body"], title: "水中生物的外形與構造"},
    {no: 6, unit: 2, code: "2-3", topics: ["care"], title: "愛護水域環境"},
    {no: 7, unit: 3, code: "3-1", topics: ["src", "line", "shadow", "reflect"], title: "光的行進方向"},
    {no: 8, unit: 3, code: "3-2", topics: ["energy"], title: "能量和能源轉換", has: function(q){ return !saving(q); }},
    {no: 9, unit: 3, code: "3-3", topics: ["energy"], title: "節能減碳", has: saving},
    {no: 10, unit: 4, code: "4-1", topics: ["loop", "cond"], title: "讓燈泡亮的方式"},
    {no: 11, unit: 4, code: "4-2", topics: ["series"], title: "電路的串聯與並聯"},
    {no: 12, unit: 4, code: "4-3", topics: ["safe"], title: "生活中的電"}
  ];
  var UNIT = {1: "一、地球的夥伴—日月星辰", 2: "二、水中世界", 3: "三、光和能源", 4: "四、電路好好玩"};
  function isTerm(q){
    var s = String((q && q.q) || "");
    return /^「[^」]+」(叫做|是)：?\s*$/.test(s) || /^填填看/.test(s) || (q.type === "tf" && /^[^，。、「」？]{1,12}：/.test(s));
  }
  window.SCI4 = {
    pre: "n4k", oldPre: "n4a", grade: 4, book: "南一 4上", subject: "sci", subjName: "自然", unitName: UNIT,
    mid: 6,   // 期中考到活動 2-3（第一、二單元）
    lessons: L, isTerm: isTerm,
    word: "活動",   // 這一科叫「活動」不叫「課」
    tag: function(x){ return "活動 " + x.code; },
    lessonTitle: function(x){ return "活動 " + x.code + " " + x.title; },
    span: function(a, b){ return "活動 " + a.code + "～" + b.code; },
    revHearts: 6, noAll: true,
    hearts: [
      {h: 1, name: "重要名詞", desc: "名詞解釋的選擇、是非、填空，每次最多 20 題", n: 20, pick: 1},
      {h: 2, name: "課文重點", desc: "這個活動的重要觀念，每次最多 20 題", n: 20, pick: 2},
      {h: 3, name: "綜合挑戰", desc: "整個活動混在一起，錯過的題目先出，每次最多 20 題", n: 20, pick: 0}
    ],
    rule: "每個活動 3 顆心：❤️1 重要名詞、❤️2 課文重點、❤️3 綜合挑戰，每次最多 20 題。"
  };
})();

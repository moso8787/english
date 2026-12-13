// ════════════════════════════════════════════════════════════════
//  🌏 社會 6上（翰林）10 課，每課 3 顆心（2026-12-13 晚上家長：「Yuna 的社會也照之前一樣細分一下」＝跟 Howard 社會 4上一樣）
//    ❤️ 1 重要名詞：名詞解釋的選擇、是非、填空（20 題）
//    ❤️ 2 課文重點：這一課其他的觀念題（20 題）
//    ❤️ 3 綜合挑戰：整課混在一起，錯過還沒訂正的先出（20 題）
//    4 星以上拿心、90% 黃心；3 顆心都拿到 → 地圖上開綠寶箱
//    期中複習（第 1-1～2-3 課，5 課）、期末複習（第 3-1～4-2 課，5 課）各 6 顆心：每課一顆＋第 6 顆整個範圍綜合挑戰；1～3 開綠寶箱、6 顆開藍寶箱；學力挑戰拿掉
//  關卡 id：s6k-1～10（學校進度前綴 s6k）。題目直接用原本 s6a 單元的題庫（subjects.html＋subj-bank.js），照主題 topic 分到各課
//  課名照翰林 6上課程計畫（彰化華南國小 115 學年）；第五單元〈四角辯論會〉是探究實作，沒有出題
// ════════════════════════════════════════════════════════════════
(function(){
  var L = [
    {no: 1, unit: 1, code: "1-1", topics: ["money", "buy"], short: "聰明消費與權益", title: "消費如何聰明選擇並守護權益？"},
    {no: 2, unit: 1, code: "1-2", topics: ["plan"], short: "理財規劃與風險", title: "為什麼要理財規劃與評估風險？"},
    {no: 3, unit: 2, code: "2-1", topics: ["postwar"], short: "戰後社會發展", title: "政府如何穩定戰後的社會發展？"},
    {no: 4, unit: 2, code: "2-2", topics: ["build"], short: "公共建設與生活", title: "公共建設為何會改變生活型態？"},
    {no: 5, unit: 2, code: "2-3", topics: ["tech"], short: "科技島", title: "臺灣為什麼能成為世界的科技島？"},
    {no: 6, unit: 3, code: "3-1", topics: ["info"], short: "資訊科技", title: "資訊科技如何改變生活帶來挑戰？"},
    {no: 7, unit: 3, code: "3-2", topics: ["energy"], short: "能源科技", title: "能源科技如何兼顧用電與環保？"},
    {no: 8, unit: 3, code: "3-3", topics: ["bio"], short: "生物科技", title: "生物科技為什麼需要規範管理？"},
    {no: 9, unit: 4, code: "4-1", topics: ["rule", "right"], short: "規範與權益", title: "規範如何維持秩序並守護權益？"},
    {no: 10, unit: 4, code: "4-2", topics: ["gov"], short: "民主社會運作", title: "民主社會是如何運作與維繫？"}
  ];
  var UNIT = {1: "第一單元 消費選擇與理財規劃", 2: "第二單元 經濟轉型與生活轉變", 3: "第三單元 迎向科技發展新挑戰", 4: "第四單元 生活中的規範與運作"};
  function isTerm(q){
    var s = String((q && q.q) || "");
    return /^「[^」]+」(叫做|是)：?\s*$/.test(s) || /^填填看/.test(s) || (q.type === "tf" && /^[^，。、「」？]{1,12}：/.test(s));
  }
  window.SOC6 = {
    pre: "s6k", oldPre: "s6a", grade: 6, book: "翰林 6上", subject: "soc", subjName: "社會", unitName: UNIT,
    mid: 5,   // 期中考到第 2-3 課（第一、二單元）
    lessons: L, isTerm: isTerm,
    tag: function(x){ return "第 " + x.code + " 課"; },
    lessonTitle: function(x){ return "第 " + x.code + " 課 " + x.title; },
    span: function(a, b){ return "第 " + a.code + "～" + b.code + " 課"; },
    spanShort: function(a, b){ return a.code + "～" + b.code + " 課"; },
    revHearts: 6, noAll: true,
    hearts: [
      {h: 1, name: "重要名詞", desc: "名詞解釋的選擇、是非、填空，每次最多 20 題", n: 20, pick: 1},
      {h: 2, name: "課文重點", desc: "這一課的重要觀念，每次最多 20 題", n: 20, pick: 2},
      {h: 3, name: "綜合挑戰", desc: "整課混在一起，錯過的題目先出，每次最多 20 題", n: 20, pick: 0}
    ],
    rule: "每課 3 顆心：❤️1 重要名詞、❤️2 課文重點、❤️3 綜合挑戰，每次最多 20 題。"
  };
})();

// ════════════════════════════════════════════════════════════════
//  🔬 自然 6上（康軒）12 個活動，每個活動 3 顆心（2026-12-14 家長：「Yuna 自然幫我改一下」＝跟 Howard 自然 4上一樣）
//    ❤️ 1 重要名詞：名詞解釋的選擇、是非、填空（20 題）
//    ❤️ 2 課文重點：這個活動其他的觀念題（20 題）
//    ❤️ 3 綜合挑戰：整個活動混在一起，錯過還沒訂正的先出（20 題）
//    4 星以上拿心、90% 黃心；3 顆心都拿到 → 地圖上開綠寶箱
//    期中複習（第一、二單元 6 個活動）、期末複習（第三、四單元 6 個活動）各 6 顆心（每個活動一顆，1～3 開綠寶箱、6 顆開藍寶箱）；學力挑戰拿掉
//  關卡 id：n6k-1～12（學校進度前綴 n6k）。題目直接用原本 n6a 單元的題庫（subjects.html＋subj-bank.js），一個主題＝一個活動
//  單元、活動名稱照康軒 6上課程計畫（彰化華南國小 115 學年）。康軒課本裡的【活動 1-1】是活動一底下的小節，所以這裡叫「單元1 活動一」
// ════════════════════════════════════════════════════════════════
(function(){
  var CN = ["", "一", "二", "三"];
  var L = [
    {no: 1, unit: 1, act: 1, topics: ["water"], short: "天氣變化的主角", title: "什麼是天氣變化的主角"},
    {no: 2, unit: 1, act: 2, topics: ["map"], short: "預測天氣變化", title: "如何預測天氣變化"},
    {no: 3, unit: 1, act: 3, topics: ["climate"], short: "氣候正在改變", title: "氣候正在改變嗎"},
    {no: 4, unit: 2, act: 1, topics: ["dissolve"], short: "溶解", title: "物質溶解後消失了嗎"},
    {no: 5, unit: 2, act: 2, topics: ["conduct"], short: "水溶液導電", title: "水溶液可以導電嗎"},
    {no: 6, unit: 2, act: 3, topics: ["acid"], short: "酸鹼性", title: "水溶液的酸鹼性可以改變嗎"},
    {no: 7, unit: 3, act: 1, topics: ["move"], short: "動物如何運動", title: "動物如何運動"},
    {no: 8, unit: 3, act: 2, topics: ["breathe"], short: "動物如何呼吸", title: "動物如何呼吸"},
    {no: 9, unit: 3, act: 3, topics: ["life"], short: "動物與生活", title: "動物與我們生活有關嗎"},
    {no: 10, unit: 4, act: 1, topics: ["compass"], short: "指北針", title: "指北針為何能辨認方位"},
    {no: 11, unit: 4, act: 2, topics: ["em"], short: "電磁鐵", title: "電磁鐵是什麼"},
    {no: 12, unit: 4, act: 3, topics: ["use"], short: "電磁作用與生活", title: "電磁作用對生活有什麼影響"}
  ];
  L.forEach(function(x){ x.code = x.unit + "-" + x.act; });
  var UNIT = {1: "第一單元 探索天氣的變化", 2: "第二單元 水溶液", 3: "第三單元 動物大解密", 4: "第四單元 電磁作用"};
  function isTerm(q){
    var s = String((q && q.q) || "");
    return /^「[^」]+」(叫做|是)：?\s*$/.test(s) || /^填填看/.test(s) || (q.type === "tf" && /^[^，。、「」？]{1,12}：/.test(s));
  }
  window.SCI6 = {
    pre: "n6k", oldPre: "n6a", grade: 6, book: "康軒 6上", subject: "sci", subjName: "自然", unitName: UNIT,
    mid: 6,   // 期中考到第二單元
    lessons: L, isTerm: isTerm,
    word: "活動",
    tag: function(x){ return "單元" + x.unit + " 活動" + CN[x.act]; },
    lessonTitle: function(x){ return "單元" + x.unit + " 活動" + CN[x.act] + " " + x.title; },
    span: function(a, b){ return "單元" + a.unit + "～單元" + b.unit; },
    spanShort: function(a, b){ return "單元" + a.unit + "～" + b.unit; },
    revHearts: 6, noAll: true,
    hearts: [
      {h: 1, name: "重要名詞", desc: "名詞解釋的選擇、是非、填空，每次最多 20 題", n: 20, pick: 1},
      {h: 2, name: "課文重點", desc: "這個活動的重要觀念，每次最多 20 題", n: 20, pick: 2},
      {h: 3, name: "綜合挑戰", desc: "整個活動混在一起，錯過的題目先出，每次最多 20 題", n: 20, pick: 0}
    ],
    rule: "每個活動 3 顆心：❤️1 重要名詞、❤️2 課文重點、❤️3 綜合挑戰，每次最多 20 題。"
  };
})();

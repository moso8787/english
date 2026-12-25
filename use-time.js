// ⏰ 使用時間（2026-11-29）：英文 App、學習大冒險、學科測驗只能在家長設定的時間內用
// 設定存在 ptRules.useTime = {on: true, from: "09:00", to: "22:30"}（英文 App 家長專區改，會同步到雲端和每台 iPad）
// 時間外整個畫面蓋住；家長輸入家長密碼可以臨時解鎖 1 小時。LINE 機器人那邊另外擋小朋友互送點數。
//
// 📚 作業鎖（2026-11-30 家長）：星期一到五要寫完「學校作業」、星期一和星期四還要寫完「英文作業」，
// 家長在 LINE 打「作業 Howard」「英文作業 Howard」確認後才打得開；家長輸入密碼可以把今天整天解鎖。
// 設定 ptRules.hw = {on, kids: ["yuna","howard"], school: [1..5], eng: [1,4]}（0＝星期日）
// 確認紀錄從 LINE 機器人抓：GET ?key=..&hw=1 → {ok, hw: {名字: {"yyyy-MM-dd": {school: 時間, eng: 時間}}}}
// 存在 localStorage "hwDone"（名字小寫），英文 App 的每日任務也讀它。機器人還沒更新（回傳沒有 hw）就不鎖。
// 2026-12-03：作業鎖畫面加「📷 拍照檢查作業」（hw-check.js，拍聯絡簿＋作業，AI 檢查後送 LINE 給家長確認），
//   還有「今天先做」：家長指定的單元，沒有就是系統推薦的今日挑戰科目（學校正在上的單元）。
// 👨‍👩‍👧 我是家長（2026-12-04 家長）：每個鎖畫面都有「我是家長」，輸入家長密碼後這台 30 分鐘內所有鎖都不擋
//   （不會解除小朋友今天的作業／指定單元），右下角顯示「家長模式 剩幾分」和「結束」。存 localStorage parentUntil。
// 2026-12-05 家長：一早自己要用一直被鎖 → 輸入密碼後可以選 30 分／2 小時／到今天結束／「💻 這台是家長的（一直不鎖）」。
//   最後一個存 localStorage parentDevice = true（只有這台），要按右下角「結束」才會恢復上鎖。
(function(){
  if (window.UseTime) return;
  var DEF = {on: true, from: "09:00", to: "22:30"};
  var HW_DEF = {on: true, kids: ["yuna", "howard"], school: [1, 2, 3, 4, 5], eng: [1, 4]};
  var HW_NAME = {school: "學校作業", eng: "英文作業"};
  function get(k, d){ try{ var v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); }catch(e){ return d; } }
  function put(k, v){ try{ localStorage.setItem(k, JSON.stringify(v)); }catch(_){} }
  function rules(){
    var r = get("ptRules", null);
    if (!r){ var c = get("subAcctCache", null); r = c && c.settings && c.settings.rules; }   // 這台沒開過英文 App：用地圖存的雲端設定
    return r || {};
  }
  function cfg(){ var u = rules().useTime; return Object.assign({}, DEF, u || {}); }
  function hwCfg(){
    var h = Object.assign({}, HW_DEF, rules().hw || {});
    h.kids = (h.kids || []).map(function(x){ return String(x).toLowerCase(); });
    return h;
  }
  function mins(s){ var m = /^(\d{1,2}):(\d{2})$/.exec(String(s || "")); return m ? +m[1] * 60 + +m[2] : null; }
  function dk(d){ d = d || new Date(); return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
  // 現在可不可以用（跨午夜的設定也可以，例如 20:00～02:00）
  function allowed(d){
    var c = cfg(); if (!c.on) return true;
    var a = mins(c.from), b = mins(c.to); if (a == null || b == null || a === b) return true;
    d = d || new Date(); var n = d.getHours() * 60 + d.getMinutes();
    return a < b ? n >= a && n < b : n >= a || n < b;
  }
  function unlocked(){ return +get("useTimeUnlock", 0) > Date.now(); }
  function text(){ var c = cfg(); return c.from + "～" + c.to; }

  // ── 📚 作業鎖 ──
  function kidName(){
    var rd = get("reader", null), list = get("readers", []) || [];
    if (!list.length){ var c = get("subReadersCloud", {}) || {}; list = Object.keys(c).map(function(k){ return c[k]; }); }
    var r = list.filter(function(x){ return x && x.id === rd; })[0] || list[0];
    return r && r.name ? String(r.name) : "";
  }
  function kids(){
    var list = get("readers", []) || [];
    if (!list.length){ var c = get("subReadersCloud", {}) || {}; list = Object.keys(c).map(function(k){ return c[k]; }); }
    return list.filter(function(x){ return x && x.id && x.name; });
  }
  // 今天這個小朋友要寫哪些作業：["school","eng"]
  function hwNeed(name, d){
    var h = hwCfg(); if (!h.on) return [];
    var nm = String(name || "").toLowerCase(); if (!nm || h.kids.indexOf(nm) < 0) return [];
    var w = (d || new Date()).getDay(), out = [];
    if ((h.school || []).indexOf(w) >= 0) out.push("school");
    if ((h.eng || []).indexOf(w) >= 0) out.push("eng");
    return out;
  }
  function hwDoneMap(){ return get("hwDone", {}) || {}; }
  function hwDone(name, kind, day){
    var a = hwDoneMap(), nm = String(name || "").toLowerCase(), k = Object.keys(a).filter(function(x){ return x.toLowerCase() === nm; })[0];
    var r = k && a[k] && a[k][day || dk()]; return !!(r && r[kind]);
  }
  function hwLeft(name){ return hwNeed(name).filter(function(k){ return !hwDone(name, k); }); }
  function hwUnlocked(name){ var u = get("hwUnlock", {}) || {}; return u[String(name || "").toLowerCase()] === dk(); }
  // 雲端的作業確認紀錄（英文 App 的 cloudGet 也會順便存）
  function hwSave(hw){
    if (!hw || typeof hw !== "object") return;
    var o = {}; Object.keys(hw).forEach(function(n){ o[n.toLowerCase()] = hw[n]; });
    put("hwDone", o); put("hwAt", Date.now()); put("hwServer", true);
  }
  var fetching = false;
  function hwFetch(force){
    var url = get("ptCloudUrl", ""), key = get("ptCloudKey", "");
    if (!url || !key || fetching) return Promise.resolve(false);
    if (!force && Date.now() - (+get("hwAt", 0) || 0) < 25000) return Promise.resolve(false);
    fetching = true;
    return fetch(url + (url.indexOf("?") >= 0 ? "&" : "?") + "key=" + encodeURIComponent(key) + "&hw=1&_=" + Date.now())
      .then(function(r){ return r.json(); })
      .then(function(j){
        if (j && j.ok && j.hw) hwSave(j.hw);
        else if (j && j.ok) put("hwServer", false);   // 機器人還是舊版：不鎖
        return true;
      })
      .catch(function(){ return false; })
      .then(function(x){ fetching = false; return x; });
  }
  // 要不要擋：有開、這個小朋友今天有作業、還沒確認、家長沒解鎖、機器人已經支援
  function hwBlock(){
    var nm = kidName(); if (!nm) return null;
    if (get("hwServer", null) !== true) return null;
    if (hwUnlocked(nm)) return null;
    var left = hwLeft(nm); return left.length ? {name: nm, left: left} : null;
  }

  // ── 📌 家長指定今天先做的單元（2026-12-02）──
  // 設定存在 subRules.assign = {名字小寫: {d: "yyyy-MM-dd", unit: "c6a-3", title: "國語 參、問題解決"}}（學科測驗家長區設定，會同步）
  // 做完＝那個單元今天有完整考完一次（subMap 的 hist 有今天的紀錄，或這台 subRuns 今天 ≥ 1）。
  // 2026-12-12 起預設不鎖：只在地圖、學科測驗顯示提醒，第一次考的成績決定 🎡 轉盤。
  // 2026-12-17 起家長可以勾「🔒 強迫先做」（subRules.assign[名字].force = true）：沒做完前 pending = true，鎖英文 App、學科測驗別的單元。
  function assign(name){
    var nm = String(name || kidName() || "").toLowerCase(); if (!nm) return null;
    var a = ((get("subRules", {}) || {}).assign || {})[nm]; if (!a || a.d !== dk() || !a.unit) return null;
    var mp = get("subMap", {}) || {}, mk = Object.keys(mp).filter(function(k){ return k.toLowerCase() === nm; })[0], rec = mk ? (mp[mk] || {})[a.unit] : null;
    var done = !!(rec && (rec.hist || []).some(function(h){ return h && h.d === dk(); }));
    var runs = (get("subRuns", {}) || {})[nm + "|" + a.unit]; if (runs && runs.d === dk() && +runs.n > 0) done = true;
    // 2026-12-25：補習班英文的考唸、跟讀 4 星（thSpinHit，th9-bank.js），或今天已經用這個單元轉過轉盤，也算做完
    if (((get("thSpinHit", {}) || {})[nm] || {})[dk()] && get("thSpinHit", {})[nm][dk()].some(function(h){ return h.u === a.unit; })) done = true;
    var sp = ((get("subSpin", {}) || {})[nm] || {})[dk()]; if (sp && !sp.miss && sp.u === a.unit) done = true;
    var off = (get("assignUnlock", {}) || {})[nm] === dk();
    return {name: nm, unit: a.unit, title: a.title || a.unit, done: done, off: off, force: !!a.force, parent: parentOn(), pending: !!a.force && !done && !off && !parentOn()};   // 2026-12-17 家長：每次指定可以選「🔒 強迫先做」（a.force）；強迫的沒做完就擋英文 App 和別的單元，不強迫的照 12/12 只決定 🎡 轉盤
  }
  function assignOff(name){ var u = get("assignUnlock", {}) || {}; u[String(name).toLowerCase()] = dk(); put("assignUnlock", u); }
  var SUBPAGE = /(subjects|math-map|stats|points)\.html/i.test(location.pathname);
  function assignBlock(){ if (SUBPAGE) return null; var a = assign(); return a && a.pending && !asgBook(a) ? a : null; }
  // 強迫先做時，指定單元自己的考唸、跟讀頁（index.html?only=book&back=subjects.html?unit=…）不鎖
  function asgBook(a){ try{ var q = new URLSearchParams(location.search); return q.get("only") === "book" && new URLSearchParams(String(q.get("back") || "").split("?")[1] || "").get("unit") === a.unit; }catch(_){ return false; } }

  var box = null, mode = "";
  function base(){
    if (!box){
      box = document.createElement("div"); box.id = "useTimeLock";
      box.style.cssText = "position:fixed;inset:0;z-index:2147483000;background:rgba(14,22,44,.96);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:24px;text-align:center;font-family:system-ui,-apple-system,'PingFang TC',sans-serif;overflow:auto";
      document.body.appendChild(box);
    }
    box.style.display = "flex";
    try{ window.speechSynthesis && speechSynthesis.cancel(); }catch(_){}
    try{ Array.prototype.forEach.call(document.querySelectorAll("audio,video"), function(a){ a.pause(); }); }catch(_){}
  }
  var BTN = "margin-top:10px;font-size:16px;padding:10px 18px;border-radius:12px;border:1px solid #8aa0ff;background:transparent;color:#cfd8ff";
  var PARENT_MIN = 30;
  function parentDev(){ return get("parentDevice", false) === true; }
  function parentOn(){ return parentDev() || +get("parentUntil", 0) > Date.now(); }
  var PBTN = '<button id="useTimeParent" style="margin-top:10px;font-size:16px;padding:10px 18px;border-radius:12px;border:1px solid #ffd84d;background:rgba(255,216,77,.12);color:#ffd84d;font-weight:700">👨‍👩‍👧 我是家長</button>';
  function bindParent(){
    var b = document.getElementById("useTimeParent");
    if (b) b.onclick = function(){ parentOpen(pickTime, true); };
  }
  // 輸完密碼：選家長模式要多久
  var picking = 0;
  function pickTime(){
    picking = Date.now(); var end = new Date(); end.setHours(23, 59, 59, 0);
    var opts = [["30 分鐘", Date.now() + PARENT_MIN * 60e3], ["2 小時", Date.now() + 120 * 60e3], ["到今天結束", +end], ["💻 這台是家長的（一直不鎖）", "dev"]];
    box.innerHTML = '<div style="font-size:24px;font-weight:700">👨‍👩‍👧 家長模式要多久？</div>' +
      '<div style="display:flex;flex-direction:column;gap:10px;min-width:260px">' + opts.map(function(o, i){ return '<button data-i="' + i + '" class="ptPick" style="font-size:18px;padding:12px 18px;border-radius:12px;border:1px solid #ffd84d;background:rgba(255,216,77,' + (i === 3 ? ".3" : ".12") + ');color:#ffd84d;font-weight:700">' + o[0] + '</button>'; }).join("") + '</div>' +
      '<div style="font-size:14px;color:#cfd8ff;line-height:1.6;max-width:420px">「這台是家長的」適合爸媽自己的電腦／手機：這台以後都不上鎖，要上鎖時按右下角「結束」。<br>小朋友今天的作業、指定單元還是要做。</div>' +
      '<button id="ptPickCancel" style="' + BTN + '">取消</button>';
    Array.prototype.forEach.call(box.querySelectorAll(".ptPick"), function(bt){
      bt.onclick = function(){ var v = opts[+bt.getAttribute("data-i")][1]; picking = 0; if (v === "dev") put("parentDevice", true); else put("parentUntil", v); check(); };
    });
    document.getElementById("ptPickCancel").onclick = function(){ picking = 0; check(); };
  }
  var badge = null, badgeT = 0;
  function showBadge(){
    if (!document.body) return;
    if (!badge){
      badge = document.createElement("div"); badge.id = "parentBadge";
      badge.style.cssText = "position:fixed;right:12px;bottom:12px;z-index:2147483001;background:#ffd84d;color:#3a2a00;border-radius:14px;padding:8px 12px;font:600 14px system-ui,-apple-system,'PingFang TC',sans-serif;box-shadow:0 4px 14px rgba(0,0,0,.3);display:flex;gap:8px;align-items:center";
      document.body.appendChild(badge);
    }
    var left = Math.max(1, Math.ceil((+get("parentUntil", 0) - Date.now()) / 60e3));
    var lt = parentDev() ? "家長的裝置" : left > 90 ? "家長模式（剩 " + Math.floor(left / 60) + " 小時 " + (left % 60) + " 分）" : "家長模式（剩 " + left + " 分）";
    badge.innerHTML = '👨‍👩‍👧 ' + lt + '<button id="parentEnd" style="font:600 13px inherit;padding:4px 10px;border-radius:10px;border:0;background:#3a2a00;color:#ffd84d">結束</button>';
    badge.style.display = "flex";
    document.getElementById("parentEnd").onclick = function(){
      if (parentDev() && !confirm("這台要恢復成小朋友模式（會上鎖）嗎？")) return;
      put("parentUntil", 0); put("parentDevice", false); check();
    };
    clearTimeout(badgeT); badgeT = setTimeout(check, 30000);
  }
  function hideBadge(){ if (badge) badge.style.display = "none"; }
  function show(){
    if (!document.body) return;
    base(); mode = "time";
    var bot = window.AIBot ? '<div style="color:#fff">' + AIBot.html("sad", 110) + "</div>" : '<div style="font-size:72px">🌙</div>';
    box.innerHTML = bot + '<div style="font-size:26px;font-weight:700">現在是休息時間</div>' +
      '<div style="font-size:18px;line-height:1.7;color:#cfd8ff">每天 <b style="color:#ffd84d">' + text() + "</b> 才可以使用喔。<br>早點睡，明天再來練習、拿點數！</div>" +
      '<div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center"><button id="useTimeOpen" style="' + BTN + '">🔓 家長解鎖 1 小時</button>' + PBTN + '</div>' +
      '<div id="useTimeNote" style="font-size:14px;color:#ff9aa8;min-height:20px"></div>';
    document.getElementById("useTimeOpen").onclick = function(){ parentOpen(function(){ put("useTimeUnlock", Date.now() + 3600e3); }); };
    bindParent();
  }
  // 📋 今天先做的課程（2026-12-03 家長）：家長指定的單元優先，沒有就用系統推薦的「今日挑戰科目」（點數 ×1.5）
  //   推薦科目有學校進度（subSchool）就直接連到學校正在上的單元
  function todayFirst(name){
    var rid = get("reader", "") || "", kq = rid ? "&kid=" + encodeURIComponent(rid) : "";
    var a = assign(name);
    if (a && !a.off) return {kind: "asg", done: a.done, title: a.title, href: "subjects.html?unit=" + encodeURIComponent(a.unit) + kq, sig: "a" + a.unit + a.done};
    if (!window.SubSync || !SubSync.daily) return null;
    try{
      var g = +((get("subGrades", {yuna: 6, howard: 4}) || {})[String(name).toLowerCase()]) || 6;
      var d = SubSync.daily(name, g), pre = {chi: "c", math: "m", sci: "n", soc: "s"}[d.subj] + g + "a", cur = +(SubSync.school(name) || {})[pre] || 0;
      return {kind: "rec", title: d.zh + (cur ? " 第 " + cur + " 單元（學校正在上）" : ""), why: d.why, x: d.x,
        href: cur ? "subjects.html?unit=" + encodeURIComponent(pre + "-" + cur) + kq : "subjects.html" + (rid ? "?kid=" + encodeURIComponent(rid) : ""), sig: "r" + d.subj + cur};
    }catch(_){ return null; }
  }
  function firstHtml(name){
    var f = todayFirst(name); if (!f) return "";
    var head = f.kind === "asg" ? "📌 爸媽指定今天先做" : "🔥 今天推薦先做（點數 ×" + f.x + "）";
    return '<div style="background:rgba(255,216,77,.12);border:1px solid rgba(255,216,77,.5);border-radius:16px;padding:10px 20px;max-width:560px">' +
      '<div style="font-size:15px;color:#ffd84d">' + head + "</div>" +
      '<div style="font-size:21px;font-weight:700;margin:4px 0">' + esc(f.title) + (f.done ? ' <span style="color:#8fe3a0;font-size:16px">✅ 做完了</span>' : "") + "</div>" +
      (f.why ? '<div style="font-size:14px;color:#cfd8ff">' + esc(f.why) + "</div>" : "") +
      '<div style="font-size:14px;color:#cfd8ff">寫完作業、爸媽確認後就可以去做</div></div>';
  }
  function loadHwCheck(cb){
    if (window.HWCheck) return cb();
    var sc = document.createElement("script"); sc.src = "hw-check.js?v=2"; sc.onload = cb;
    sc.onerror = function(){ var n = document.getElementById("useTimeNote"); if (n) n.textContent = "拍照功能載入失敗，請檢查網路"; };
    document.head.appendChild(sc);
  }
  var lastHw = "";
  function showHw(b){
    if (!document.body) return;
    var tf = todayFirst(b.name), hc = window.HWCheck ? HWCheck.state(b.name) : null;
    var sig = b.name + "|" + b.left.join(",") + "|" + (tf ? tf.sig : "") + "|" + (hc && hc.sent ? 1 : 0);
    if (mode === "hw" && lastHw === sig && box && box.style.display !== "none") return;   // 一樣的畫面不要重畫（輸入框才不會被清掉）
    base(); mode = "hw"; lastHw = sig;
    var need = hwNeed(b.name), list = need.map(function(k){ var ok = b.left.indexOf(k) < 0; return '<div style="font-size:20px;margin:4px 0">' + (ok ? "✅ " : "⬜ ") + HW_NAME[k] + (ok ? '<span style="color:#8fe3a0">（爸媽確認了）</span>' : "") + "</div>"; }).join("");
    var cmd = b.left.map(function(k){ return "「" + (k === "eng" ? "英文作業 " : "作業 ") + b.name + "」"; }).join("、");
    var others = kids().filter(function(r){ return r.name.toLowerCase() !== b.name.toLowerCase(); });
    var bot = window.AIBot ? '<div style="color:#fff">' + AIBot.html("think", 100) + "</div>" : '<div style="font-size:64px">📚</div>';
    box.innerHTML = bot + '<div style="font-size:26px;font-weight:700">' + esc(b.name) + "，先把今天的作業寫完喔！</div>" +
      '<div style="background:rgba(255,255,255,.08);border-radius:16px;padding:12px 22px;text-align:left">' + list + "</div>" +
      firstHtml(b.name) +
      '<button id="hwPhoto" style="font-size:21px;padding:14px 26px;border-radius:16px;border:0;background:#2f9e44;color:#fff;font-weight:700">📷 寫完了！拍照檢查作業</button>' +
      '<div style="font-size:16px;line-height:1.7;color:#cfd8ff">' + (hc && hc.sent ? '<b style="color:#8fe3a0">✅ 已經送給爸媽了</b>，' : "先拍聯絡簿、再拍作業，AI 老師檢查完會送給爸媽。<br>") +
      '爸媽在 LINE 打 <b style="color:#ffd84d">' + esc(cmd) + "</b> 確認後，這裡會自動打開（大約 30 秒內）。</div>" +
      '<div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center">' +
      '<button id="hwRecheck" style="' + BTN + '">🔄 爸媽確認了，再檢查一次</button>' +
      '<button id="useTimeOpen" style="' + BTN + '">🔓 家長密碼：今天直接打開</button>' + PBTN + '</div>' +
      (others.length ? '<div style="font-size:14px;color:#9fb0e8;margin-top:6px">不是 ' + esc(b.name) + "？ " + others.map(function(r){ return '<button data-kid="' + esc(r.id) + '" style="font-size:14px;padding:6px 12px;border-radius:10px;border:1px solid #556;background:transparent;color:#cfd8ff;margin:2px">我是 ' + esc(r.name) + "</button>"; }).join("") + "</div>" : "") +
      '<div id="useTimeNote" style="font-size:14px;color:#ff9aa8;min-height:20px"></div>';
    document.getElementById("useTimeOpen").onclick = function(){ parentOpen(function(){ var u = get("hwUnlock", {}) || {}; u[b.name.toLowerCase()] = dk(); put("hwUnlock", u); }); };
    bindParent();
    document.getElementById("hwPhoto").onclick = function(){ loadHwCheck(function(){ HWCheck.open(b.name); }); };
    document.getElementById("hwRecheck").onclick = function(){
      var n = document.getElementById("useTimeNote"); n.style.color = "#cfd8ff"; n.textContent = "檢查中…";
      hwFetch(true).then(function(){ check(); var n2 = document.getElementById("useTimeNote"); if (n2 && box.style.display !== "none"){ n2.style.color = "#ff9aa8"; n2.textContent = "還沒收到爸媽的確認喔"; } });
    };
    Array.prototype.forEach.call(box.querySelectorAll("button[data-kid]"), function(x){
      x.onclick = function(){
        put("reader", x.getAttribute("data-kid"));
        var u = new URL(location.href); u.searchParams.delete("kid"); location.href = u.toString();   // 網址上的 kid 拿掉，重新打開才會換人
      };
    });
  }
  function showAssign(a){
    if (!document.body) return;
    if (mode === "asg" && box && box.style.display !== "none") return;
    base(); mode = "asg";
    var rid = get("reader", "") || "";
    var bot = window.AIBot ? '<div style="color:#fff">' + AIBot.html("idle", 100) + "</div>" : '<div style="font-size:64px">📌</div>';
    box.innerHTML = bot + '<div style="font-size:26px;font-weight:700">今天要先完成爸爸媽媽指定的單元喔！</div>' +
      '<div style="background:rgba(255,255,255,.1);border-radius:16px;padding:14px 24px;font-size:22px">📌 <b style="color:#ffd84d">' + esc(a.title) + "</b><div style=\"font-size:16px;color:#cfd8ff;margin-top:6px\">整個單元的測驗做完一次，就可以練其他科目了</div></div>" +
      '<div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center">' +
      '<a id="asgGo" href="subjects.html?unit=' + encodeURIComponent(a.unit) + (rid ? "&kid=" + encodeURIComponent(rid) : "") + '" style="font-size:20px;padding:12px 24px;border-radius:14px;background:#2f9e44;color:#fff;text-decoration:none;font-weight:700">🚀 現在去做</a>' +
      '<button id="useTimeOpen" style="' + BTN + '">🔓 家長密碼：今天先不用</button>' + PBTN + '</div>' +
      '<div id="useTimeNote" style="font-size:14px;color:#ff9aa8;min-height:20px"></div>';
    document.getElementById("useTimeOpen").onclick = function(){ parentOpen(function(){ assignOff(a.name); }); };
    bindParent();
  }
  function esc(s){ return String(s).replace(/[&<>"']/g, function(c){ return {"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"}[c]; }); }
  function hide(){ if (box) box.style.display = "none"; mode = ""; try{ window.HWCheck && document.getElementById("hwcBox") && document.getElementById("hwcBox").style.display !== "none" && HWCheck.close(); }catch(_){} }
  function hash(pin){
    try{ return crypto.subtle.digest("SHA-256", new TextEncoder().encode("eng-pt|" + pin)).then(function(b){ return Array.prototype.map.call(new Uint8Array(b), function(x){ return ("0" + x.toString(16)).slice(-2); }).join(""); }); }
    catch(_){ return Promise.resolve("p" + pin); }
  }
  function parentOpen(ok, keep){
    var saved = get("ptPin", "") || ((get("subAcctCache", null) || {}).settings || {}).pin || "", note = document.getElementById("useTimeNote");
    if (!saved){ note.textContent = "這台還沒有家長密碼：請先在英文 App「🎁 點數 → 家長專區」設定。"; return; }
    var p = prompt("請輸入家長密碼"); if (!p) return;
    hash(p).then(function(h){
      if (h !== saved){ note.textContent = "密碼不對"; return; }
      ok(); if (!keep) check();
    });
  }
  function check(){
    if (window.top !== window && /[?&]only=pt\b/.test(location.search)){ hide(); return; }   // 學習大冒險裡打開的點數頁：鎖畫面由地圖自己管
    if (picking && Date.now() - picking < 120e3) return;   // 正在選家長模式多久：2 分鐘內不要重畫
    picking = 0;
    if (parentOn()){ hide(); showBadge(); return; }
    hideBadge();
    if (!allowed() && !unlocked()) return show();
    var b = hwBlock();
    if (b) return showHw(b);
    var a = assignBlock();
    if (a) return showAssign(a);
    hide();
  }
  // 有作業還沒確認：每 30 秒問一次雲端；其他時候每 5 分鐘更新一次
  function tick(){
    var nm = kidName(), need = nm && hwNeed(nm).length && !hwUnlocked(nm) && hwLeft(nm).length;
    var age = Date.now() - (+get("hwAt", 0) || 0);
    if (need || age > 300e3 || get("hwServer", null) === null) hwFetch(!!need && age > 25000).then(check); else check();
  }
  window.UseTime = {allowed: allowed, cfg: cfg, text: text, check: check, DEF: DEF,
    HW_DEF: HW_DEF, parentOn: parentOn, assign: assign, assignOff: assignOff, hwCfg: hwCfg, hwNeed: hwNeed, hwDone: hwDone, hwLeft: hwLeft, hwSave: hwSave, hwFetch: hwFetch, dayKey: dk};
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", tick); else tick();
  setInterval(tick, 30000);
  var lastKid = "";
  var hadSync = !!window.SubSync;
  setInterval(function(){
    var k = kidName(); if (k !== lastKid){ lastKid = k; check(); }   // 換小朋友馬上檢查
    if (!hadSync && window.SubSync){ hadSync = true; check(); }   // 學科同步載入了：「今天推薦先做」可以算了
  }, 3000);
  document.addEventListener("visibilitychange", function(){ if (!document.hidden) tick(); });
  window.addEventListener("subsync", function(){ check(); });   // 學科紀錄同步回來（指定單元、做完了沒）
  window.addEventListener("storage", function(e){ if (/^(ptRules|useTimeUnlock|hwDone|hwUnlock|reader|subRules|subMap|subRuns|assignUnlock|parentUntil|parentDevice)$/.test(e.key || "")) check(); });
})();

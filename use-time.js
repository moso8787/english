// ⏰ 使用時間（2026-11-29）：英文 App、學習大冒險、學科測驗只能在家長設定的時間內用
// 設定存在 ptRules.useTime = {on: true, from: "09:00", to: "22:30"}（英文 App 家長專區改，會同步到雲端和每台 iPad）
// 時間外整個畫面蓋住；家長輸入家長密碼可以臨時解鎖 1 小時。LINE 機器人那邊另外擋小朋友互送點數。
(function(){
  if (window.UseTime) return;
  var DEF = {on: true, from: "09:00", to: "22:30"};
  function get(k, d){ try{ var v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); }catch(e){ return d; } }
  function cfg(){ var r = get("ptRules", null), u = r && r.useTime; return Object.assign({}, DEF, u || {}); }
  function mins(s){ var m = /^(\d{1,2}):(\d{2})$/.exec(String(s || "")); return m ? +m[1] * 60 + +m[2] : null; }
  // 現在可不可以用（跨午夜的設定也可以，例如 20:00～02:00）
  function allowed(d){
    var c = cfg(); if (!c.on) return true;
    var a = mins(c.from), b = mins(c.to); if (a == null || b == null || a === b) return true;
    d = d || new Date(); var n = d.getHours() * 60 + d.getMinutes();
    return a < b ? n >= a && n < b : n >= a || n < b;
  }
  function unlocked(){ return +get("useTimeUnlock", 0) > Date.now(); }
  function text(){ var c = cfg(); return c.from + "～" + c.to; }
  var box = null;
  function show(){
    if (!document.body) return;
    if (!box){
      box = document.createElement("div"); box.id = "useTimeLock";
      box.style.cssText = "position:fixed;inset:0;z-index:2147483000;background:rgba(14,22,44,.96);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:24px;text-align:center;font-family:system-ui,-apple-system,'PingFang TC',sans-serif";
      document.body.appendChild(box);
    }
    var bot = window.AIBot ? '<div style="color:#fff">' + AIBot.html("sad", 110) + "</div>" : '<div style="font-size:72px">🌙</div>';
    box.innerHTML = bot + '<div style="font-size:26px;font-weight:700">現在是休息時間</div>' +
      '<div style="font-size:18px;line-height:1.7;color:#cfd8ff">每天 <b style="color:#ffd84d">' + text() + "</b> 才可以使用喔。<br>早點睡，明天再來練習、拿點數！</div>" +
      '<button id="useTimeOpen" style="margin-top:10px;font-size:16px;padding:10px 18px;border-radius:12px;border:1px solid #8aa0ff;background:transparent;color:#cfd8ff">🔓 家長解鎖 1 小時</button>' +
      '<div id="useTimeNote" style="font-size:14px;color:#ff9aa8;min-height:20px"></div>';
    box.style.display = "flex";
    document.getElementById("useTimeOpen").onclick = parentOpen;
    try{ window.speechSynthesis && speechSynthesis.cancel(); }catch(_){}
    try{ Array.prototype.forEach.call(document.querySelectorAll("audio,video"), function(a){ a.pause(); }); }catch(_){}
  }
  function hide(){ if (box) box.style.display = "none"; }
  function hash(pin){
    try{ return crypto.subtle.digest("SHA-256", new TextEncoder().encode("eng-pt|" + pin)).then(function(b){ return Array.prototype.map.call(new Uint8Array(b), function(x){ return ("0" + x.toString(16)).slice(-2); }).join(""); }); }
    catch(_){ return Promise.resolve("p" + pin); }
  }
  function parentOpen(){
    var saved = get("ptPin", ""), note = document.getElementById("useTimeNote");
    if (!saved){ note.textContent = "這台還沒有家長密碼：請先在英文 App「🎁 點數 → 家長專區」設定。"; return; }
    var p = prompt("請輸入家長密碼"); if (!p) return;
    hash(p).then(function(h){
      if (h !== saved){ note.textContent = "密碼不對"; return; }
      try{ localStorage.setItem("useTimeUnlock", JSON.stringify(Date.now() + 3600e3)); }catch(_){}
      check();
    });
  }
  function check(){ if (allowed() || unlocked()) hide(); else show(); }
  window.UseTime = {allowed: allowed, cfg: cfg, text: text, check: check, DEF: DEF};
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", check); else check();
  setInterval(check, 20000);
  document.addEventListener("visibilitychange", function(){ if (!document.hidden) check(); });
  window.addEventListener("storage", function(e){ if (e.key === "ptRules" || e.key === "useTimeUnlock") check(); });
})();

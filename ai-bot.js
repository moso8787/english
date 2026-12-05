// 🤖 AI 老師表情動畫（2026-11-29）
// 用法：
//   AIBot.html("think", 80)  → 回傳 HTML 字串（可以直接放進 innerHTML）
//   AIBot.el("happy", 80)    → 回傳元素
//   AIBot.set(元素或容器, "sad")  → 換表情
// 表情：idle 平常（會眨眼）、think 思考中、happy 開心、sad 沮喪、talk 說話中
// 線條顏色跟著外層文字顏色（currentColor）。線條抖動用共用的 SVG 濾鏡 #aibotBoil。
(function(){
  if (window.AIBot) return;
  var EYE = function(x, y, h){ return '<rect x="' + x + '" y="' + y + '" width="10" height="' + h + '" rx="5" fill="currentColor" stroke-width="4"/>'; };
  var F = {
    idle: EYE(72, 88, 30) + EYE(118, 88, 30) + '<path d="M86 140 Q100 152 114 140" stroke-width="6"/>',
    think: EYE(80, 80, 24) + EYE(124, 80, 24) + '<path d="M90 145 L112 142" stroke-width="6"/>',
    happy: '<path d="M66 106 Q77 88 88 106" stroke-width="7"/><path d="M112 106 Q123 88 134 106" stroke-width="7"/><path d="M80 132 Q100 162 120 132 Z" fill="currentColor" stroke-width="6"/>',
    sad: '<path d="M66 98 L86 90" stroke-width="6"/><path d="M134 98 L114 90" stroke-width="6"/>' + EYE(72, 104, 20) + EYE(118, 104, 20) + '<path d="M86 152 Q100 140 114 152" stroke-width="6"/>',
    talk: EYE(72, 88, 30) + EYE(118, 88, 30) + '<ellipse class="ab-mo" cx="100" cy="144" rx="12" ry="8" fill="currentColor" stroke-width="4"/>'
  };
  var X = {
    think: '<circle class="ab-dot" cx="150" cy="30" r="6"/><circle class="ab-dot ab-d2" cx="168" cy="22" r="6"/><circle class="ab-dot ab-d3" cx="186" cy="14" r="6"/>',
    happy: '<path class="ab-star" style="transform-origin:22px 40px" d="M22 26 L26 36 L36 40 L26 44 L22 54 L18 44 L8 40 L18 36Z"/><path class="ab-star" style="transform-origin:178px 34px;animation-delay:.4s" d="M178 22 L181 31 L190 34 L181 37 L178 46 L175 37 L166 34 L175 31Z"/>',
    sad: '<path d="M172 60 Q180 74 172 80 Q164 74 172 60Z" opacity=".55"/>'
  };
  var CSS =
    ".aibot{display:inline-block;vertical-align:middle;flex:none;line-height:0}" +
    ".aibot svg{width:100%;height:100%;overflow:visible}" +
    ".aibot.st-idle svg{animation:abFloat 3s ease-in-out infinite}" +
    ".aibot.st-talk svg{animation:abFloat 1.2s ease-in-out infinite}" +
    ".aibot.st-think svg{animation:abTilt 2.4s ease-in-out infinite}" +
    ".aibot.st-happy svg{animation:abJump .5s ease-out 2}" +
    ".aibot.st-sad svg{animation:abShake .45s ease-in-out 2}" +
    "@keyframes abFloat{50%{transform:translateY(-6%)}}" +
    "@keyframes abTilt{50%{transform:rotate(-5deg)}}" +
    "@keyframes abJump{30%{transform:translateY(-14%) scale(1.04)}60%{transform:translateY(0) scale(.97,1.03)}}" +
    "@keyframes abShake{25%{transform:translateX(-5%) rotate(-3deg)}75%{transform:translateX(5%) rotate(3deg)}}" +
    ".aibot .ab-dot{animation:abDot 1.2s infinite}.aibot .ab-d2{animation-delay:.2s}.aibot .ab-d3{animation-delay:.4s}" +
    "@keyframes abDot{0%,100%{opacity:.2}40%{opacity:1}}" +
    ".aibot .ab-star{animation:abPop .9s ease-out infinite}" +
    "@keyframes abPop{0%{opacity:0;transform:scale(.3)}50%{opacity:1}100%{opacity:0;transform:scale(1.2)}}" +
    ".aibot.blink .ab-eyes rect{transform:scaleY(.12);transform-box:fill-box;transform-origin:center}" +
    ".abline{display:flex;align-items:center;gap:10px}" +
    "@media (prefers-reduced-motion:reduce){.aibot svg,.aibot .ab-star,.aibot .ab-dot{animation:none!important}}";

  function setup(){
    if (document.getElementById("aibotDefs")) return;
    var st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);
    var d = document.createElement("div"); d.id = "aibotDefs"; d.setAttribute("aria-hidden", "true");
    d.style.cssText = "position:absolute;width:0;height:0;overflow:hidden";
    d.innerHTML = '<svg width="0" height="0"><defs><filter id="aibotBoil"><feTurbulence id="aibotTb" type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="1"/><feDisplacementMap in="SourceGraphic" scale="3.5"/></filter></defs></svg>';
    (document.body || document.documentElement).appendChild(d);
    // 線條抖動（像手繪動畫）、眨眼、說話時嘴巴開合：畫面上有 AI 老師時才動
    var seed = 1, tick = 0;
    setInterval(function(){
      if (document.hidden || !document.querySelector(".aibot")) return;
      seed = seed % 12 + 1; var tb = document.getElementById("aibotTb"); if (tb) tb.setAttribute("seed", seed);
      tick++;
      var ms = document.querySelectorAll(".aibot.st-talk .ab-mo");
      for (var i = 0; i < ms.length; i++) ms[i].setAttribute("ry", tick % 2 ? "3" : "8");
      if (tick % 20 === 0){
        var bs = document.querySelectorAll(".aibot.st-idle");
        for (var j = 0; j < bs.length; j++){ (function(b){ b.classList.add("blink"); setTimeout(function(){ b.classList.remove("blink"); }, 150); })(bs[j]); }
      }
    }, 160);
  }
  function inner(s){
    return '<svg viewBox="0 0 200 200" aria-hidden="true"><g filter="url(#aibotBoil)" fill="none" stroke="currentColor" stroke-width="9" stroke-linecap="round" stroke-linejoin="round">' +
      '<rect x="35" y="45" width="130" height="130" rx="32"/><g class="ab-eyes">' + F[s] + "</g></g>" +
      '<g fill="currentColor">' + (X[s] || "") + "</g></svg>";
  }
  function norm(s){ return F[s] ? s : "idle"; }
  var LABEL = {idle: "AI 老師", think: "AI 老師正在想", happy: "AI 老師很開心", sad: "AI 老師有點難過", talk: "AI 老師在說話"};
  function html(s, size){
    setup(); s = norm(s); size = size || 64;
    return '<span class="aibot st-' + s + '" role="img" aria-label="' + LABEL[s] + '" style="width:' + size + "px;height:" + size + 'px">' + inner(s) + "</span>";
  }
  function el(s, size){
    var w = document.createElement("span"); w.innerHTML = html(s, size); return w.firstChild;
  }
  function set(node, s, backAfter){
    if (!node) return; var b = node.classList && node.classList.contains("aibot") ? node : node.querySelector && node.querySelector(".aibot");
    if (!b) return; s = norm(s);
    clearTimeout(b._abT);
    b.className = "aibot st-" + s; b.setAttribute("aria-label", LABEL[s]); b.innerHTML = inner(s);
    if (backAfter) b._abT = setTimeout(function(){ set(b, "idle"); }, backAfter);
  }
  // 分數 → 表情：滿分或接近滿分開心，太低沮喪，中間平常
  function mood(ratio){ return ratio >= 0.8 ? "happy" : ratio < 0.5 ? "sad" : "idle"; }
  // 🗣 念出聲音時：右下角出現 AI 老師，嘴巴一張一合；不念了就收起來
  // isSpeaking：每 0.2 秒問一次「現在有沒有在念」；連續 2 次有才出現（避開解鎖用的無聲片段），停 0.8 秒才收（句子之間的停頓不會閃）
  // pickHost（2026-12-05 家長，可省略）：回傳畫面上「正在念的那句旁邊」的 AI 老師（.aibot 元素），就讓那一個嘴巴動、右下角不出現；回傳 null 才用右下角
  function speaker(isSpeaking, bottom, pickHost){
    setup();
    var box = null, on = 0, off = 0, shown = false, host = null;
    function hostOff(){ if (host){ if (host.isConnected) set(host, "idle"); host = null; } }
    function boxOff(){ if (shown){ shown = false; box.style.opacity = "0"; box.style.transform = "translateY(20px)"; } }
    setInterval(function(){
      var sp = false; try{ sp = !!isSpeaking(); }catch(_){}
      if (sp){ on++; off = 0; } else { off++; on = 0; }
      if (sp && on >= 2){
        var h = null; try{ h = pickHost ? pickHost() : null; }catch(_){}
        if (h && h.offsetParent === null) h = null;   // 藏起來的（別的分頁）不算
        if (h){
          boxOff();
          if (h !== host){ hostOff(); host = h; }
          if (!host.classList.contains("st-talk")) set(host, "talk");
          return;
        }
        hostOff();
        if (!shown){
          if (!box){
            box = document.createElement("div"); box.id = "aibotSpeaker"; box.setAttribute("aria-hidden", "true");
            box.style.cssText = "position:fixed;right:14px;bottom:" + (bottom || 14) + "px;z-index:9000;pointer-events:none;background:#fff;color:#222;border-radius:20px;padding:6px;box-shadow:0 4px 14px rgba(0,0,0,.18);transition:opacity .25s,transform .25s;opacity:0;transform:translateY(20px)";
            box.innerHTML = html("talk", 70); document.body.appendChild(box);
          }
          shown = true; void box.offsetWidth; box.style.opacity = "1"; box.style.transform = "translateY(0)";
        }
      } else if (!sp && off >= 4){ boxOff(); hostOff(); }
    }, 200);
  }
  window.AIBot = {html: html, el: el, set: set, mood: mood, speaker: speaker};
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", setup); else setup();
})();

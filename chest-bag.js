/* ════════════════════════════════════════════════════════════════
   🎒 寶箱背包（2026-11-29 家長：小朋友想把寶箱存起來，一口氣開）
   英文口說練習（index.html）、學習大冒險地圖（math-map.html）共用。

   拿到寶箱的時候不馬上開，先放進背包：
     localStorage "chestBag"[名字小寫][ref] = {t 寶箱顏色, why 從哪裡來, ref, src, at, o: 打開後 {amt, at}}
   ref 就是打開時給點用的 ref（雲端帳本同一個 ref 只會給一次），所以不會重複給點。
   打開時才抽點數。地圖上的關卡寶箱本來就是「集滿心才可以開、不開就留著」，
   地圖頁會把它們一起列進背包（extra），打開一樣記回 subMapChest。

   雲端同步：走 LINE 點數機器人的「同步」工作表，分類 "chestBag"、id ＝ 名字小寫；
   合併時兩邊的寶箱都留，有一邊打開過就算打開過。
   ════════════════════════════════════════════════════════════════ */
(function(){
  "use strict";
  var KEY = "chestBag";
  var store = {
    get: function(k, d){ try{ var v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); }catch(e){ return d; } },
    set: function(k, v){ try{ localStorage.setItem(k, JSON.stringify(v)); }catch(e){} }
  };
  var TIER = {
    green:  {name: "綠色寶箱", a: "#51cf66", b: "#2b8a3e"},
    blue:   {name: "藍色寶箱", a: "#4dabf7", b: "#1864ab"},
    purple: {name: "紫色寶箱", a: "#b197fc", b: "#5f3dc4"},
    gold:   {name: "金色寶箱", a: "#ffe066", b: "#e67700"}
  };
  function tierOk(t){ return TIER[t] ? t : "green"; }
  function nk(n){ return String(n || "").trim().toLowerCase(); }
  function all(){ return store.get(KEY, {}) || {}; }
  function esc(s){ return String(s == null ? "" : s).replace(/[&<>"]/g, function(c){ return {"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"}[c]; }); }

  // ── 背包資料 ──
  function add(name, t, why, ref, src){
    if (!name || !ref) return false;
    var A = all(), k = nk(name); A[k] = A[k] || {};
    if (A[k][ref]) return false;
    A[k][ref] = {t: tierOk(t), why: String(why || ""), ref: ref, src: src || "", at: Date.now()};
    store.set(KEY, A); dirty(k); fire();
    return true;
  }
  function has(name, ref){ var b = all()[nk(name)] || {}; return !!b[ref]; }
  function pending(name){
    var b = all()[nk(name)] || {};
    return Object.keys(b).map(function(r){ return b[r]; }).filter(function(x){ return x && !x.o; }).sort(function(a, c){ return a.at - c.at; });
  }
  function mark(name, ref, amt){
    var A = all(), k = nk(name), x = A[k] && A[k][ref]; if (!x || x.o) return;
    x.o = {amt: amt, at: Date.now()}; store.set(KEY, A); dirty(k); fire();
  }
  function fire(){ try{ window.dispatchEvent(new CustomEvent("chestbag")); }catch(_){} }

  // ── 雲端同步 ──
  function cloud(){ return {url: store.get("ptCloudUrl", ""), key: store.get("ptCloudKey", "")}; }
  function dirty(k){ var d = store.get("chestBagDirty", {}); d[k] = 1; store.set("chestBagDirty", d); soon(); }
  var timer = null, busy = false;
  function soon(ms){ clearTimeout(timer); timer = setTimeout(sync, ms == null ? 1500 : ms); }
  function mergeBag(a, b){
    var o = {};
    [a || {}, b || {}].forEach(function(x){ Object.keys(x).forEach(function(r){ var v = x[r]; if (!v) return; var p = o[r]; o[r] = !p ? v : (p.o || !v.o ? p : v); }); });
    return o;
  }
  function sync(){
    var c = cloud(); if (!c.url || !c.key || busy) return Promise.resolve(false);
    busy = true;
    var since = store.get("chestBagSince", 0);
    return fetch(c.url + (c.url.indexOf("?") >= 0 ? "&" : "?") + "key=" + encodeURIComponent(c.key) + "&sync=1&since=" + since + "&_=" + Date.now())
      .then(function(r){ return r.json(); })
      .then(function(j){
        if (!j || !j.ok) throw new Error((j && j.error) || "同步失敗");
        var A = all(), ch = 0;
        (j.items || []).forEach(function(it){
          if (!it || it.k !== KEY || it.del || !it.d) return;
          var m = mergeBag(A[it.id], it.d);
          if (JSON.stringify(m) !== JSON.stringify(A[it.id] || {})){ A[it.id] = m; ch++; }
        });
        if (ch){ store.set(KEY, A); fire(); }
        store.set("chestBagSince", Math.max(0, (+j.now || Date.now()) - 60000));
        var d = store.get("chestBagDirty", {}), names = Object.keys(d); if (!names.length) return true;
        A = all();
        return fetch(c.url, {method: "POST", body: JSON.stringify({key: c.key, action: "sync", items: names.map(function(n){ return {k: KEY, id: n, u: Date.now(), d: A[n] || {}}; })})})
          .then(function(r){ return r.json(); })
          .then(function(j2){ if (j2 && j2.ok){ var d2 = store.get("chestBagDirty", {}); names.forEach(function(n){ delete d2[n]; }); store.set("chestBagDirty", d2); } return true; });
      })
      .catch(function(){ return false; })
      .then(function(ok){ busy = false; return ok; });
  }
  addEventListener("online", function(){ soon(500); });

  // ── 打開背包的畫面 ──
  var CSS = ".cbag{position:fixed;inset:0;z-index:9999;background:rgba(20,16,40,.88);display:flex;align-items:flex-start;justify-content:center;overflow:auto;padding:24px 12px;font-family:system-ui,-apple-system,'PingFang TC','Noto Sans TC',sans-serif}" +
    ".cbag .in{background:#fffaf0;border-radius:22px;max-width:760px;width:100%;padding:18px 18px 22px;box-shadow:0 12px 40px #0008;text-align:center;color:#3b2a14}" +
    ".cbag h3{margin:4px 0 4px;font-size:26px}.cbag .sub{color:#7a6a55;font-size:16px;margin-bottom:12px}" +
    ".cbag .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(112px,1fr));gap:12px;margin:10px 0 16px}" +
    ".cbag .ck{border-radius:16px;padding:10px 6px 8px;background:#fff;border:3px solid #eadfcd;cursor:pointer;position:relative;transition:transform .15s}" +
    ".cbag .ck .box{width:64px;height:52px;margin:0 auto 6px;border-radius:10px 10px 8px 8px;position:relative;box-shadow:inset 0 -6px 0 rgba(0,0,0,.18)}" +
    ".cbag .ck .box:before{content:'';position:absolute;left:0;right:0;top:0;height:18px;border-radius:10px 10px 4px 4px;background:rgba(255,255,255,.28);border-bottom:4px solid #f2b632}" +
    ".cbag .ck .box:after{content:'';position:absolute;left:26px;top:12px;width:12px;height:14px;border-radius:3px;background:#ffd43b;border:2px solid #8a5a00}" +
    ".cbag .ck .nm{font-size:14px;font-weight:800}.cbag .ck .why{font-size:12px;color:#8a7a66;line-height:1.3;max-height:32px;overflow:hidden}" +
    ".cbag .ck .amt{position:absolute;inset:0;display:none;align-items:center;justify-content:center;flex-direction:column;font-size:30px;font-weight:900;color:#e8590c;background:rgba(255,250,235,.96);border-radius:13px}" +
    ".cbag .ck.shake{animation:cbShake .35s linear 2}.cbag .ck.open .amt{display:flex;animation:cbPop .4s}.cbag .ck.open{border-color:#ffc078;cursor:default}.cbag .ck.big .amt{color:#ae3ec9}" +
    ".cbag .tot{font-size:30px;font-weight:900;color:#e8590c;min-height:40px}" +
    ".cbag .go{background:#ff8a3d;color:#fff;border:0;border-radius:16px;font-size:22px;font-weight:900;padding:14px 22px;cursor:pointer;width:100%}.cbag .go:disabled{opacity:.5}" +
    ".cbag .x{background:#eee3d3;color:#3b2a14;border:0;border-radius:14px;font-size:17px;font-weight:700;padding:10px 18px;margin-top:10px;cursor:pointer}" +
    ".cbag .coin{position:fixed;font-size:28px;pointer-events:none;animation:cbFly 1.4s ease-out forwards;z-index:10000}" +
    "@keyframes cbShake{0%,100%{transform:rotate(0)}25%{transform:rotate(-8deg) scale(1.05)}75%{transform:rotate(8deg) scale(1.05)}}" +
    "@keyframes cbPop{0%{transform:scale(.3)}70%{transform:scale(1.2)}100%{transform:scale(1)}}" +
    "@keyframes cbFly{0%{transform:translate(0,0) rotate(0);opacity:1}100%{transform:translate(var(--dx),var(--dy)) rotate(var(--r));opacity:0}}";
  function css(){ if (document.getElementById("cbagCss")) return; var s = document.createElement("style"); s.id = "cbagCss"; s.textContent = CSS; document.head.appendChild(s); }
  function coins(n){
    for (var i = 0; i < n; i++){
      var c = document.createElement("div"); c.className = "coin"; c.textContent = ["🪙", "✨", "💰", "⭐", "💎"][i % 5];
      var a = Math.random() * Math.PI * 2, d = 160 + Math.random() * 260;
      c.style.left = (innerWidth / 2) + "px"; c.style.top = (innerHeight / 2) + "px";
      c.style.setProperty("--dx", Math.cos(a) * d + "px"); c.style.setProperty("--dy", (Math.sin(a) * d - 60) + "px"); c.style.setProperty("--r", (Math.random() * 720 - 360) + "deg");
      document.body.appendChild(c); (function(c){ setTimeout(function(){ c.remove(); }, 1500); })(c);
    }
  }
  function wait(ms){ return new Promise(function(r){ setTimeout(r, ms); }); }
  // opt: {name, title?, extra: [{ref, t, why, open(amt)}], draw(t) → {amt, tier}, earn(amt, why, ref), onClose()}
  function show(opt){
    css();
    var name = opt.name, list = pending(name).map(function(x){ return {ref: x.ref, t: x.t, why: x.why, bag: true}; }).concat(opt.extra || []);
    var p = document.createElement("div"); p.className = "cbag";
    var cnt = {}; list.forEach(function(x){ cnt[x.t] = (cnt[x.t] || 0) + 1; });
    p.innerHTML = '<div class="in"><h3>🎒 ' + esc(name) + ' 的寶箱背包</h3><div class="sub">' +
      (list.length ? "存了 " + list.length + " 個寶箱：" + Object.keys(cnt).map(function(t){ return TIER[tierOk(t)].name + " ×" + cnt[t]; }).join("、") + "。可以點一個開，或一口氣全部打開！" : "背包是空的，去拿寶箱吧！拿到的寶箱可以先存在這裡。") +
      '</div><div class="grid"></div><div class="tot"></div>' + (list.length ? '<button class="go">🎁 一口氣全部打開（' + list.length + " 個）</button>" : "") + '<br><button class="x">關閉</button></div>';
    document.body.appendChild(p);
    var grid = p.querySelector(".grid"), tot = p.querySelector(".tot"), go = p.querySelector(".go"), total = 0, opened = 0, running = false;
    list.forEach(function(x, i){
      var t = tierOk(x.t), c = document.createElement("div"); c.className = "ck";
      c.innerHTML = '<div class="box" style="background:linear-gradient(' + TIER[t].a + "," + TIER[t].b + ')"></div><div class="nm">' + TIER[t].name + '</div><div class="why">' + esc(x.why) + '</div><div class="amt"></div>';
      c.onclick = function(){ if (!running && !x.done) openOne(i).then(after); };
      x.el = c; grid.appendChild(c);
    });
    function openOne(i){
      var x = list[i]; if (x.done) return Promise.resolve();
      x.done = true; x.el.classList.add("shake");
      return wait(650).then(function(){
        var pz = opt.draw(tierOk(x.t)) || {amt: 1, tier: 0};
        var why = "🎒 開寶箱：" + (x.why || TIER[tierOk(x.t)].name) + "，" + TIER[tierOk(x.t)].name + "抽中 " + pz.amt + " 點";
        try{ if (x.bag){ opt.earn(pz.amt, why, x.ref); mark(name, x.ref, pz.amt); } else if (x.open) x.open(pz.amt); }catch(e){ console.error(e); }
        x.el.classList.remove("shake"); x.el.classList.add("open"); if (pz.tier >= 3) x.el.classList.add("big");
        x.el.querySelector(".amt").innerHTML = "+" + pz.amt + '<div style="font-size:13px;color:#8a7a66">' + (pz.tier >= 3 ? "🌟 大獎！" : "點") + "</div>";
        total = Math.round((total + pz.amt) * 100) / 100; opened++;
        tot.textContent = "共抽到 +" + total + " 點"; coins(pz.tier >= 3 ? 14 : 5);
      });
    }
    function after(){
      if (opened >= list.length){ tot.textContent = "🎉 全部打開了！總共 +" + total + " 點"; coins(30); if (go){ go.disabled = true; go.textContent = "全部打開了 ✅"; } }
      else if (go) go.textContent = "🎁 一口氣全部打開（剩 " + (list.length - opened) + " 個）";
    }
    if (go) go.onclick = function(){
      if (running) return; running = true; go.disabled = true;
      var idx = list.map(function(_, i){ return i; }).filter(function(i){ return !list[i].done; }), k = 0;
      (function next(){
        if (k >= idx.length){ running = false; after(); return; }
        var i = idx[k++]; list[i].el.scrollIntoView({block: "nearest", behavior: "smooth"});
        openOne(i).then(function(){ return wait(150); }).then(next);
      })();
    };
    p.querySelector(".x").onclick = function(){ if (running) return; p.remove(); if (opt.onClose) opt.onClose(total); };
  }

  // 📅 簽到寶箱補發（2026-12-25）：照雲端的簽到日期重算，連續滿 chestDay 天（最近 3 天內）卻沒拿到寶箱 → 補進背包
  //   12/25 以前考唸、跟讀頁簽到只看那台自己的紀錄，連續天數會算少。ref 跟正常發的一樣，所以不會發兩個、也不會重複給點
  function streakFix(name, ckdays, rules){
    var k = Object.keys(ckdays || {}).filter(function(x){ return nk(x) === nk(name); })[0]; if (!k) return Promise.resolve([]);
    var R = rules || {}, cd = R.chestDay == null ? 10 : Math.round(+R.chestDay) || 0, days = {}, need = [];
    if (cd <= 0) return Promise.resolve([]);
    ckdays[k].forEach(function(d){ days[d] = 1; });
    var key = function(d){ return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); };
    for (var i = 0; i < 3; i++){
      var d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() - i); var end = key(d), n = 0;
      if (end < "2026-12-25") break;
      while (days[key(d)]){ n++; d.setDate(d.getDate() - 1); }
      var ref = "chest:" + nk(name) + ":" + end;
      if (n && n % cd === 0 && !has(name, ref)) need.push({ref: ref, n: n});
    }
    if (!need.length) return Promise.resolve([]);
    return Promise.resolve(sync()).then(function(ok){   // 先收別台的背包，確定真的沒有才補
      if (!ok) return [];
      return need.filter(function(x){ return add(name, R.chestTier || "green", "簽到連續 " + x.n + " 天", x.ref, "fix"); }).map(function(x){ return {n: x.n, t: TIER[tierOk(R.chestTier)].name}; });
    });
  }
  window.ChestBag = {streakFix: streakFix, add: add, has: has, pending: pending, mark: mark, show: show, sync: sync, TIER: TIER};
  setTimeout(sync, 1200);
})();

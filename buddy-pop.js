// 2026-12-16 家長：英文 App 上傳的「自訂夥伴」動圖，學科測驗、學習大冒險也要跳出來
// 讀 localStorage readers（me.buddy === "custom"、me.cbud[表情] = 圖片 id），圖在 IndexedDB engCards（英文 App 存的）
(function(){
  var CSS = '@keyframes bfx{to{transform:translate(var(--dx),var(--dy)) rotate(var(--r));opacity:0}}\n/* 📷 自訂夥伴（上傳的動圖） */\n.cbud{position:fixed;left:50%;top:auto;bottom:max(110px,12vh);width:230px;height:260px;margin-left:-115px;z-index:3000;cursor:pointer;pointer-events:auto}\n.cbud.corner{top:auto;bottom:16px;left:12px;margin-left:0;width:170px;height:200px;z-index:3001}\n.cbud img{position:absolute;z-index:2;left:15px;top:50px;width:200px;height:200px;object-fit:contain;filter:drop-shadow(0 8px 12px rgba(0,0,0,.25))}\n.cbud.corner img{left:10px;top:40px;width:150px;height:150px}\n.cbud .bsay{position:absolute;left:50%;top:0;transform:translateX(-50%);background:#fff;color:#333;border:3px solid #333;border-radius:16px;padding:4px 12px;font-weight:900;font-size:17px;white-space:nowrap;animation:bsay .35s ease-out both;z-index:3}\n.cbud.corner .bsay{font-size:14px;top:4px}\n.cbud.in img{animation:cbIn .5s cubic-bezier(.3,1.6,.5,1) both}\n@keyframes cbIn{0%{transform:scale(.2) translateY(60px);opacity:0}100%{transform:none;opacity:1}}\n.cbud.m-superhappy img{animation:cbIn .5s cubic-bezier(.3,1.6,.5,1) both,cbJump .7s .5s ease-in-out 3}\n@keyframes cbJump{0%,100%{transform:translateY(0) scale(1,1)}30%{transform:translateY(-46px) scale(.95,1.06)}60%{transform:translateY(0) scale(1.1,.9)}80%{transform:translateY(-8px)}}\n.cbud.m-happy img,.cbud.m-gift img{animation:cbIn .5s cubic-bezier(.3,1.6,.5,1) both,cbBob .8s .5s ease-in-out 3}\n@keyframes cbBob{50%{transform:translateY(-14px)}}\n.cbud.m-cheer img{animation:cbIn .5s cubic-bezier(.3,1.6,.5,1) both,cbPump .5s .5s ease-in-out 4}\n@keyframes cbPump{50%{transform:scale(1.08) rotate(-4deg)}}\n.cbud.m-sad img{animation:cbSad .9s ease-out both}\n@keyframes cbSad{0%{transform:translateY(-40px);opacity:0}60%{transform:translateY(6px) scale(1.04,.94);opacity:1}100%{transform:none}}\n.cbud.m-pout img{animation:cbIn .4s ease-out both,cbShake .12s .4s linear 6}\n@keyframes cbShake{25%{transform:translateX(-6px) rotate(-3deg)}75%{transform:translateX(6px) rotate(3deg)}}\n.cbud.m-wow img{animation:cbIn .4s cubic-bezier(.3,1.6,.5,1) both,cbBuzz .09s .4s linear 10}\n@keyframes cbBuzz{50%{transform:translate(2px,-2px) scale(1.03)}}\n.cbud.m-hi img{animation:cbHi .6s cubic-bezier(.3,1.4,.5,1) both,cbSway 1s .6s ease-in-out 2}\n@keyframes cbHi{0%{transform:translateX(-160px) rotate(-20deg);opacity:0}100%{transform:none;opacity:1}}\n@keyframes cbSway{25%{transform:rotate(-5deg)}75%{transform:rotate(5deg)}}\n.cbud.bye{animation:byebye .35s ease-in forwards}\n.cbud .bfx{position:absolute;z-index:1;left:50%;top:55%;pointer-events:none;animation:bfx 1.3s ease-out forwards}\n@keyframes bsay{from{transform:translateX(-50%) scale(.3);opacity:0}to{transform:translateX(-50%) scale(1);opacity:1}}\n@keyframes byebye{to{transform:translateY(40px) scale(.6);opacity:0}}\n';
  var FALL = {superhappy: ["happy"], cheer: ["happy"], wow: ["happy"], hi: ["happy"], gift: ["happy"], pout: ["sad"], sad: [], happy: [], normal: []};
  var SAY = {superhappy: ["太厲害了！","完美！{n} 最棒！","哇～滿分等級！"], happy: ["很棒喔！","做得好！","{n} 好厲害！"], cheer: ["加油加油！","差一點點！","再一次一定可以！"],
    sad: ["沒關係，再試一次！","慢慢來喔","我陪你再練一次"], wow: ["咦？是寶箱！","好期待～"], hi: ["Hi {n}！","{n} 來啦！","今天也一起加油！"], pout: ["不可以偷懶～"], gift: ["送你一個禮物！"], normal: ["我在這裡喔"]};
  var FX = {superhappy: ["⭐","🎉","🌟"], happy: ["💖","💛"], cheer: ["🔥"], gift: ["💝","💖"], wow: ["❗"], hi: ["💛","💖"], sad: ["💧"], pout: ["💢"]};
  function me(rid){
    var list = [];
    try{ list = JSON.parse(localStorage.getItem("readers") || "[]"); }catch(_){}
    var k = String(rid || "").toLowerCase();
    var r = list.filter(function(x){ return x && (x.id === rid || String(x.name || "").toLowerCase() === k); })[0];
    if ((!r || !r.cbud) && window.SubSync && SubSync.readers){ try{ r = SubSync.readers().filter(function(x){ return x && (x.id === rid || String(x.name || "").toLowerCase() === k); })[0] || r; }catch(_){} }
    return r || {};
  }
  var dbP = null;
  function db(){ return dbP || (dbP = new Promise(function(res, rej){ try{ var q = indexedDB.open("engCards", 1); q.onupgradeneeded = function(){ q.result.createObjectStore("img"); }; q.onsuccess = function(){ res(q.result); }; q.onerror = function(){ rej(q.error); }; }catch(e){ rej(e); } })); }
  function img(id){ return db().then(function(d){ return new Promise(function(res){ try{ var q = d.transaction("img").objectStore("img").get(id); q.onsuccess = function(){ res(q.result || ""); }; q.onerror = function(){ res(""); }; }catch(_){ res(""); } }); }).catch(function(){ return ""; }); }
  function on(rid){ var m = me(rid); return m.buddy === "custom" && m.cbud && Object.keys(m.cbud).length > 0; }
  var run = 0;
  function show(rid, mood, opt){
    opt = opt || {}; var m = me(rid);
    if (!(m.buddy === "custom" && m.cbud)) return Promise.resolve(false);
    var ids = [mood].concat(FALL[mood] || [], ["normal", "happy"]).map(function(s){ return m.cbud[s]; }).filter(Boolean);
    var my = ++run;
    var tryAt = function(i){ if (i >= ids.length) return Promise.resolve(""); return img(ids[i]).then(function(u){ return u || tryAt(i + 1); }); };
    return tryAt(0).then(function(url){
      if (!url || my !== run) return false;
      if (!document.getElementById("cbudCss")){ var st = document.createElement("style"); st.id = "cbudCss"; st.textContent = CSS; document.head.appendChild(st); }
      document.querySelectorAll(".cbud").forEach(function(x){ x.remove(); });
      var box = document.createElement("div"); box.className = "cbud in m-" + mood + (opt.corner ? " corner" : "");
      var im = document.createElement("img"); im.src = url; im.alt = "";
      var says = SAY[mood] || ["!"], line = (opt.say || says[Math.floor(Math.random() * says.length)]).replace("{n}", m.name || "");
      var sb = document.createElement("div"); sb.className = "bsay"; sb.textContent = line;
      box.appendChild(im); box.appendChild(sb); document.body.appendChild(box);
      var fx = FX[mood]; if (fx){ var k = mood === "superhappy" ? 16 : 7; for (var i = 0; i < k; i++){ var b = document.createElement("div"), a = Math.random() * Math.PI * 2, d = 60 + Math.random() * 90; b.className = "bfx"; b.textContent = fx[i % fx.length]; b.style.fontSize = (16 + Math.random() * 14) + "px"; b.style.setProperty("--dx", Math.cos(a) * d + "px"); b.style.setProperty("--dy", Math.sin(a) * d + "px"); b.style.setProperty("--r", (Math.random() * 360) + "deg"); b.style.animationDelay = (Math.random() * .5) + "s"; box.appendChild(b); (function(bb){ setTimeout(function(){ bb.remove(); }, 2000); })(b); } }
      box.onclick = function(e){ e.stopPropagation(); run++; box.remove(); };
      setTimeout(function(){ if (my !== run) return; box.classList.add("bye"); setTimeout(function(){ box.remove(); }, 400); }, opt.ms || (mood === "superhappy" ? 3200 : 2600));
      return true;
    });
  }
  // 照星星：5 超開心、4 開心、3 加油、0～2 難過
  function stars(rid, st, opt){ return show(rid, st >= 5 ? "superhappy" : st >= 4 ? "happy" : st >= 3 ? "cheer" : "sad", opt); }
  window.BuddyPop = {on: on, show: show, stars: stars};
})();

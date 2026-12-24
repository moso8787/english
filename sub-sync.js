/* ════════════════════════════════════════════════════════════════
   學科紀錄雲端同步（學習大冒險 math-map.html 和 數學測驗 subjects.html 共用）

   走 LINE 點數機器人的「同步」工作表（跟英文口說 App 同一張表、同一個網址和密碼），
   用學科自己的分類名稱，英文 App 看到不認得的分類會略過、不會刪：
     subMap   id = 名字|關卡uid   每關的星星、最高紀錄、AI 講評、考試歷史
     subChest id = 名字|關卡uid   綠色寶箱打開的日期
     subWrong id = 名字|單元id    錯題本（下次優先出的題目）
     subWLog  id = 名字|單元id    永久錯題紀錄（每題錯幾次、答過什麼；給以後複習弱點用，不會刪）
     subStats id = 名字           學習狀況統計（各主題最近分數、常犯的錯、每天題數）
     subPaidQ id = 名字           每一題拿過點的分數（做過的題目不再給點；2026-11-29）
     subSeen  id = 名字           每一題出過幾次（先出比較少看過的題目）
     subDone  id = 名字           不是地圖關卡的測驗完成紀錄 {"日期|科目|裝置": {n 次數, s 得分, q 題數}}（2026-12-01，今日挑戰用）
     subTime  id = 名字           每天做測驗花的秒數 {"日期|裝置": 秒}（2026-11-29）
     subSchool id = 名字          學校進度 {前綴: 正在上第幾單元}（地圖上標「🏫 教過」「📍 學校在上」；2026-11-29）
     subSpin  id = 名字           🎡 每日指定轉盤 {日期: {u, slot, amt, chest, at}}（2026-12-12）
     subXQ    id = 批次id            📥 家長匯入的題目 {at, unit, title, n, items, del}（2026-12-03；刪除留 del:1，別台同步後也刪）
     subSet   id = starRules / rules / grades   家長設定（星星獎勵、及格標準、年級）

   什麼時候同步：打開頁面先抓雲端的、再傳這台改過的；過關、拿到星星／點數、錯題本、
   統計、寶箱、家長設定有變動時，3 秒後自動同步；網路斷掉就先留在這台，連上再補。

   兩台都改過同一筆時：
     subMap   合併：最高星數、已給獎勵取大的；寶箱有開就算開；歷史合在一起；講評用比較新的
     subStats 合併：每個主題取練習題數多的那份；每天題數取多的；錯誤次數取大的
     其他     這台還沒傳上去的改動優先，不然用雲端的
   ════════════════════════════════════════════════════════════════ */
(function(){
  "use strict";
  var store = {
    get: function(k, d){ try{ var v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); }catch(e){ return d; } },
    set: function(k, v){ try{ localStorage.setItem(k, JSON.stringify(v)); return true; }catch(e){ return false; } }
  };
  var KINDS = ["subMap", "subChest", "subWrong", "subWLog", "subStats", "subSet", "subPaidQ", "subSeen", "subTime", "subSchool", "subDone", "subXQ", "subSpin"];
  var SET_KEYS = {starRules: "subStarRules", rules: "subRules", grades: "subGrades"};
  function hsh(s){ var h = 5381; for (var i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return String(h >>> 0) + ":" + s.length; }
  // 📱 新裝置一鍵設定：跟英文 App 同一種設定碼（網址後面帶 #setup=…），學習大冒險和學科測驗也認得
  (function(){
    var m = location.hash.match(/^#setup=(.+)$/); if (!m) return;
    try{
      var o = JSON.parse(decodeURIComponent(escape(atob(decodeURIComponent(m[1])))));
      if (o && o.app === "kousuo" && confirm("要用這組設定嗎？\n（Gemini 金鑰、機器人網址和連線密碼會存到這台）")){
        ["gkey", "gkey2", "azKey", "azRegion", "ptCloudUrl", "ptCloudKey", "groqKey", "dsKey", "gkeyPaid", "gPaidState"].forEach(function(k){ if (o[k]) store.set(k, o[k]); });
        if (o.ptPin) store.set("ptPin", o.ptPin);
      }
    }catch(e){ alert("設定碼讀不出來：" + e.message); }
    try{ history.replaceState(null, "", location.pathname + location.search); }catch(_){ location.hash = ""; }
  })();
  function cloud(){ return {url: store.get("ptCloudUrl", ""), key: store.get("ptCloudKey", "")}; }
  function on(){ var c = cloud(); return !!(c.url && c.key); }

  // ── 把這台的資料整理成一筆一筆 ──
  function collect(){
    var out = {};
    function put(k, id, d){ if (d != null) out[k + "|" + id] = {k: k, id: id, d: d}; }
    var m = store.get("subMap", {});
    Object.keys(m).forEach(function(nm){ Object.keys(m[nm] || {}).forEach(function(uid){ var r = m[nm][uid]; if (r && r.hist) put("subMap", nm + "|" + uid, r); }); });
    var c = store.get("subMapChest", {});
    Object.keys(c).forEach(function(nm){ Object.keys(c[nm] || {}).forEach(function(uid){ put("subChest", nm + "|" + uid, c[nm][uid]); }); });
    var w = store.get("subWrong", {});
    Object.keys(w).forEach(function(key){ put("subWrong", key, w[key]); });
    var wl = store.get("subWrongLog", {});
    Object.keys(wl).forEach(function(nm){ Object.keys(wl[nm] || {}).forEach(function(uid){ put("subWLog", nm + "|" + uid, wl[nm][uid]); }); });
    var s = store.get("mathStats", {});
    Object.keys(s).forEach(function(nm){ put("subStats", nm, s[nm]); });
    [["subPaidQ", "subPaidQ"], ["subSeen", "subSeen"], ["subTime", "subTime"], ["subSchool", "subSchool"], ["subDone", "subDone"], ["subXQ", "subXQ"], ["subSpin", "subSpin"]].forEach(function(x){ var o = store.get(x[1], {}); Object.keys(o).forEach(function(nm){ put(x[0], nm, o[nm]); }); });
    Object.keys(SET_KEYS).forEach(function(id){ var v = store.get(SET_KEYS[id], null); if (v != null) put("subSet", id, v); });
    return out;
  }
  // ── 把一筆寫回這台 ──
  function apply(k, id, d){
    var p = id.split("|");
    if (k === "subMap"){ var m = store.get("subMap", {}); (m[p[0]] = m[p[0]] || {})[p.slice(1).join("|")] = d; store.set("subMap", m); }
    else if (k === "subChest"){ var c = store.get("subMapChest", {}); (c[p[0]] = c[p[0]] || {})[p.slice(1).join("|")] = d; store.set("subMapChest", c); }
    else if (k === "subWrong"){ var w = store.get("subWrong", {}); w[id] = d; store.set("subWrong", w); }
    else if (k === "subWLog"){ var wl = store.get("subWrongLog", {}); (wl[p[0]] = wl[p[0]] || {})[p.slice(1).join("|")] = d; store.set("subWrongLog", wl); }
    else if (k === "subStats"){ var s = store.get("mathStats", {}); s[id] = d; store.set("mathStats", s); }
    else if (k === "subSet" && SET_KEYS[id]) store.set(SET_KEYS[id], d);
    else if (k === "subPaidQ" || k === "subSeen" || k === "subTime" || k === "subSchool" || k === "subDone" || k === "subXQ" || k === "subSpin"){ var o = store.get(k, {}); o[id] = d; store.set(k, o); }
  }
  // ── 兩邊都改過時怎麼合併 ──
  function mergeMap(a, b){
    if (!a || !a.hist) return b; if (!b || !b.hist) return a;
    var seen = {}, hist = a.hist.concat(b.hist).filter(function(x){ var s = JSON.stringify(x); if (seen[s]) return false; seen[s] = 1; return true; });
    hist.sort(function(x, y){ return (x.t || 0) - (y.t || 0) || String(x.d).localeCompare(String(y.d)); });
    var la = a.last || {}, lb = b.last || {}, last = (lb.t || 0) > (la.t || 0) || (!(la.t || lb.t) && String(lb.d) > String(la.d)) ? lb : la;
    var best = Math.max(a.best || 0, b.best || 0);
    // 集心（2026-11-28）：心比較多的那一份；一樣多就取黃心多的
    var hs = function(r){ return Array.isArray(r.hearts) ? r.hearts : (r.hist || []).filter(function(h){ return (+h.st || 0) >= 4; }).map(function(h){ return h.n && h.s / h.n >= 0.9 ? "y" : "r"; }).slice(0, 10); };
    var ha = hs(a), hb = hs(b), ny = function(x){ return x.filter(function(c){ return c === "y"; }).length; };
    var H = ha.length !== hb.length ? (ha.length > hb.length ? ha : hb) : (ny(ha) >= ny(hb) ? ha : hb);
    // 2026-12-12 修正：以前只留下面這幾個欄位，補習班單元的 stages（每顆心的星星）、write（考寫星星）、v2 都被丟掉 → 心一直消失
    //   現在其他欄位都留著（比較新的那份優先），stages／write 每一顆取比較好的
    var newer = (lb.t || 0) >= (la.t || 0) ? b : a, older = newer === b ? a : b;
    var o = Object.assign({}, older, newer);
    if (a.stages || b.stages){
      var sg = {}, sa = a.stages || {}, sb = b.stages || {};
      Object.keys(sa).concat(Object.keys(sb)).forEach(function(h){
        var x = sa[h], y = sb[h]; if (!x || !y){ sg[h] = Object.assign({}, x || y); return; }
        var z = Object.assign({}, x, y);
        z.st = Math.max(x.st || 0, y.st || 0); z.avg = Math.max(x.avg || 0, y.avg || 0); z.n = Math.max(x.n || 0, y.n || 0);
        if (x.paper || y.paper) z.paper = Math.max(x.paper || 0, y.paper || 0);
        z.c = x.c === "y" || y.c === "y" ? "y" : (x.c || y.c); if (!z.c) delete z.c;
        var hd = [x.hd, y.hd].filter(Boolean).sort()[0]; if (hd) z.hd = hd;
        sg[h] = z;
      });
      o.stages = sg;
      H = Object.keys(sg).map(Number).sort(function(p, q){ return p - q; }).filter(function(h){ return (sg[h].st || 0) >= 4; }).map(function(h){ return sg[h].c || "r"; });
    }
    if (a.write || b.write){
      var wr = {}, wa = a.write || {}, wb = b.write || {};
      Object.keys(wa).concat(Object.keys(wb)).forEach(function(L){
        var x = wa[L], y = wb[L]; if (!x || !y){ wr[L] = Object.assign({}, x || y); return; }
        wr[L] = {st: Math.max(x.st || 0, y.st || 0), n: Math.max(x.n || 0, y.n || 0), d: [x.d, y.d].filter(Boolean).sort().pop()};
      });
      o.write = wr;
    }
    if (a.paper || b.paper) o.paper = mergePaper(a.paper, b.paper);
    if (a.v2 || b.v2) o.v2 = 1;
    var HN = o.heartN || 10;
    return Object.assign(o, {best: best, paid: Math.max(a.paid || 0, b.paid || 0), hearts: H.slice(), passN: H.length, pass: H.length >= HN, chest: H.length >= 5, chest2: H.length >= HN, hist: hist.slice(-40), last: last});
  }
  // 📄 評量測驗卷（2026-12-22）：最高分取大的（爸媽往下改過的以比較晚改的那份為準），歷史合在一起，最近一次和「等爸媽確認」用比較新的
  function mergePaper(a, b){
    if (!a || !b) return a || b;
    var seen = {}, hist = (a.hist || []).concat(b.hist || []).filter(function(h){ if (seen[h.t]) return false; seen[h.t] = 1; return true; }).sort(function(x, y){ return x.t - y.t; });
    var la = a.last || {}, lb = b.last || {}, pn = (b.pendAt || 0) > (a.pendAt || 0) ? b : a, ba = a.bestAt || 0, bb = b.bestAt || 0, bn = bb > ba ? b : a;
    var best = ba === bb ? Math.max(a.best || 0, b.best || 0) : Math.max.apply(null, [bn.best || 0].concat(hist.filter(function(h){ return h.t > (bn.bestAt || 0); }).map(function(h){ return h.s; })));
    var o = {best: best, n: Math.max(a.n || 0, b.n || 0, hist.length), hist: hist.slice(-15)}, d = [a.d, b.d].filter(Boolean).sort()[0];
    if (la.t || lb.t) o.last = (lb.t || 0) > (la.t || 0) ? lb : la;
    var fx = [a.fix, b.fix].filter(Boolean).sort()[0]; if (fx) o.fix = fx;
    if (d && best >= 80) o.d = d; if (pn.pend) o.pend = pn.pend; if (pn.pendAt) o.pendAt = pn.pendAt; if (bn.bestAt) o.bestAt = bn.bestAt;
    return o;
  }
  function mergeStats(a, b){
    if (!a) return b; if (!b) return a;
    var o = {t: {}, err: {}, day: {}};
    [a, b].forEach(function(x){
      Object.keys(x.t || {}).forEach(function(k){ var v = x.t[k]; if (!o.t[k] || (v.n || 0) > (o.t[k].n || 0)) o.t[k] = v; });
      Object.keys(x.err || {}).forEach(function(k){ o.err[k] = Math.max(o.err[k] || 0, x.err[k] || 0); });
      Object.keys(x.day || {}).forEach(function(k){ var v = x.day[k]; if (!o.day[k] || (v.n || 0) > (o.day[k].n || 0)) o.day[k] = v; });
    });
    return o;
  }
  function mergeWLog(a, b){   // 每題：錯／對次數取大的，最近紀錄合在一起
    if (!a) return b; if (!b) return a;
    var o = {};
    Object.keys(a).concat(Object.keys(b)).forEach(function(id){
      var x = a[id], y = b[id]; if (!x || !y){ o[id] = x || y; return; }
      var seen = {}, h = (x.h || []).concat(y.h || []).filter(function(e){ var s = JSON.stringify(e); if (seen[s]) return false; seen[s] = 1; return true; });
      h.sort(function(p, q){ return String(p.d).localeCompare(String(q.d)); });
      o[id] = Object.assign({}, x, {w: Math.max(x.w || 0, y.w || 0), r: Math.max(x.r || 0, y.r || 0),
        d0: [x.d0, y.d0].filter(Boolean).sort()[0], dw: [x.dw, y.dw].filter(Boolean).sort().pop(), dr: [x.dr, y.dr].filter(Boolean).sort().pop(), h: h.slice(-8)});
    });
    return o;
  }
  function merge(k, local, remote, localDirty){
    if (k === "subMap") return mergeMap(local, remote);
    if (k === "subStats") return mergeStats(local, remote);
    if (k === "subChest") return local || remote;
    if (k === "subWLog") return mergeWLog(local, remote);
    if (k === "subDone"){ if (!local) return remote; if (!remote) return local; var od = Object.assign({}, remote); Object.keys(local).forEach(function(q){ if (!od[q] || (+(local[q] || {}).n || 0) > (+od[q].n || 0)) od[q] = local[q]; }); return od; }
    if (k === "subPaidQ" || k === "subSeen" || k === "subTime"){ if (!local) return remote; if (!remote) return local; var o = Object.assign({}, remote); Object.keys(local).forEach(function(q){ o[q] = Math.max(o[q] || 0, local[q] || 0); }); return o; }
    return localDirty ? local : remote;
  }

  var hash = store.get("subSyncHash", {}), since = store.get("subSyncSince", 0), busy = false, again = false, timer = null;
  var state = {last: store.get("subSyncLast", 0), err: "", busy: false};
  function note(){ try{ window.dispatchEvent(new CustomEvent("subsync-status", {detail: state})); }catch(e){} }

  function run(){
    if (!on()){ state.err = "off"; note(); return Promise.resolve(false); }
    if (busy){ again = true; return Promise.resolve(false); }
    busy = true; state.busy = true; clearTimeout(timer); note();
    var c = cloud(), changed = 0;
    return fetch(c.url + (c.url.indexOf("?") >= 0 ? "&" : "?") + "key=" + encodeURIComponent(c.key) + "&sync=1&since=" + since + "&_=" + Date.now())
      .then(function(r){ return r.json(); })
      .then(function(j){
        if (!j || !j.ok) throw new Error((j && j.error) || "同步失敗");
        // ① 收雲端的變動（只看學科的分類；順便記下雲端的小朋友名單，給沒開過英文 App 的這台用）
        var cur = collect(), readers = store.get("subReadersCloud", {}), eng = store.get("subEngCloud", {lesson: {}, vocab: {}});
        (j.items || []).forEach(function(it){
          if (it.k === "reader" && it.d && it.d.name){ if (it.del) delete readers[it.id]; else readers[it.id] = it.d; return; }
          if (it.k === "hw"){   // 作業小幫手：只留地圖要用的（誰、哪個單元、還有幾題沒訂正）
            var hw = store.get("subHwCloud", {});
            if (it.del || !it.d) delete hw[it.id];
            else { var hd = it.d, bad = 0; (hd.sections || []).forEach(function(sec){ (sec.questions || []).forEach(function(q){ if (/^(wrong|blank|unclear)$/.test(q.status)) bad++; }); });
              hw[it.id] = {id: hd.id || it.id, at: hd.at, who: hd.who, title: hd.title, page: hd.page, unit: hd.unit, bad: bad}; }
            store.set("subHwCloud", hw); return;
          }
          if (it.k === "lesson" || it.k === "vocab"){   // 英文口說練習的課文、單字卡：只留地圖要用的欄位
            var box = eng[it.k] = eng[it.k] || {};
            if (it.del || !it.d){ delete box[it.id]; return; }
            var d = it.d, txt = function(x){ return String(typeof x === "string" ? x : (x && (x.en || x.w || x.word)) || "").slice(0, 80); };
            box[it.id] = {id: d.id, title: d.title, at: d.at, owner: d.owner, page: d.page, unit: d.unit, group: d.group, part: d.part, parts: d.parts, slot: d.slot, bookId: d.bookId, scores: d.scores || {}, items: it.k === "lesson" ? (d.items || []).map(function(x){ return {en: txt(x)}; }) : undefined, words: it.k === "vocab" ? (d.words || []).map(function(x){ return {en: txt(x)}; }) : undefined};
            return;
          }
          if (KINDS.indexOf(it.k) < 0 || it.del || it.d == null) return;
          var key = it.k + "|" + it.id, loc = cur[key], rh = hsh(JSON.stringify(it.d));
          if (!loc){ apply(it.k, it.id, it.d); changed++; }
          else {
            var lh = hsh(JSON.stringify(loc.d));
            if (lh !== rh){
              var m = merge(it.k, loc.d, it.d, lh !== hash[key]);
              if (hsh(JSON.stringify(m)) !== lh){ apply(it.k, it.id, m); changed++; }
            }
          }
          hash[key] = rh;
        });
        store.set("subReadersCloud", readers); store.set("subEngCloud", eng);
        since = Math.max(0, (+j.now || Date.now()) - 60000);
        // ② 傳這台改過的
        var now = Date.now(), push = [];
        cur = collect();
        Object.keys(cur).forEach(function(key){ var it = cur[key], h = hsh(JSON.stringify(it.d)); if (h !== hash[key]) push.push({k: it.k, id: it.id, u: now, d: it.d, h: h}); });
        var p = Promise.resolve();
        for (var i = 0; i < push.length; i += 40){
          (function(batch){
            p = p.then(function(){
              return fetch(c.url, {method: "POST", body: JSON.stringify({key: c.key, action: "sync", items: batch.map(function(x){ return {k: x.k, id: x.id, u: x.u, d: x.d}; })})})
                .then(function(r){ return r.json(); })
                .then(function(j2){ if (!j2 || !j2.ok) throw new Error((j2 && j2.error) || "上傳失敗"); batch.forEach(function(x){ hash[x.k + "|" + x.id] = x.h; }); });
            });
          })(push.slice(i, i + 40));
        }
        return p.then(function(){ return push.length; });
      })
      .then(function(pushed){
        store.set("subSyncHash", hash); store.set("subSyncSince", since);
        state.last = Date.now(); state.err = ""; state.got = changed; state.sent = pushed; store.set("subSyncLast", state.last);
        if (changed) try{ window.dispatchEvent(new CustomEvent("subsync", {detail: {changed: changed}})); }catch(e){}
        return true;
      })
      .catch(function(e){ state.err = e.message || "同步失敗"; store.set("subSyncHash", hash); return false; })
      .then(function(ok){ busy = false; state.busy = false; note(); if (again){ again = false; timer = setTimeout(run, 1000); } return ok; });
  }
  function soon(ms){ if (!on()) return; clearTimeout(timer); timer = setTimeout(run, ms == null ? 3000 : ms); }
  addEventListener("online", function(){ soon(500); });
  // 沒開過英文 App 的這台：用雲端同步下來的名單
  function readers(){
    var loc = store.get("readers", []);
    if (loc && loc.length) return loc;
    var c = store.get("subReadersCloud", {});
    return Object.keys(c).map(function(id){ return c[id]; }).filter(function(r){ return r && r.id && r.name; });
  }
  // 🔥 今日挑戰科目：當天點數乘上倍數（家長區可改，預設 1.5）
  // 2026-12-01 家長改規則：①先看練習量：過去 7 天（不含今天）完成次數，有科目明顯偏少（少於 3 次，或不到最多那科的一半）就選次數最少的；
  //   ②每科練習量都夠了，選這 7 天平均答對率最低的；做得又多又好的不會被選。
  //   次數＝地圖關卡（subMap hist）＋學科測驗首頁的其他測驗（subDone，會同步）。
  // 只看到昨天為止的紀錄，所以一整天不會變（家長：維持一整天，明天再換）；兩台裝置同步後算出來一樣
  var DAILY_SUBJ = [["chi", "c", "國語"], ["math", "m", "數學"], ["sci", "n", "自然"], ["soc", "s", "社會"]];
  var DAILY_NEW = "2026-12-02";   // 12/1 晚上才改規則：12/1 當天照舊規則，不在半天中途換科
  function dk(d){ return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
  function ownRec(k, nm){ var a = store.get(k, {}) || {}, key = Object.keys(a).filter(function(x){ return x.toLowerCase() === nm; })[0]; return (key && a[key]) || {}; }
  function daily(name, grade){
    var nm = String(name || "").trim().toLowerCase(), rec = ownRec("subMap", nm), done = ownRec("subDone", nm);
    var g = grade === 4 ? "4a" : "6a", now = new Date(); now.setHours(0, 0, 0, 0);
    var today = dk(now), from = new Date(now); from.setDate(from.getDate() - 7); var f = dk(from), isNew = today >= DAILY_NEW;
    var cnt = DAILY_SUBJ.map(function(S){
      var n = 0, sc = 0, q = 0;
      Object.keys(rec).forEach(function(uid){ if (uid.indexOf(S[1] + g + "-") === 0) (rec[uid].hist || []).forEach(function(h){ if (h && h.d >= f && h.d < today){ n++; if (+h.n > 0){ sc += +h.s || 0; q += +h.n; } } }); });
      if (isNew) Object.keys(done).forEach(function(k){ var p = k.split("|"), v = done[k] || {}; if (p[1] === S[0] && p[0] >= f && p[0] < today){ n += +v.n || 0; sc += +v.s || 0; q += +v.q || 0; } });
      return {subj: S[0], zh: S[2], n: n, acc: q ? sc / q : null};
    });
    var rot = Math.floor(now.getTime() / 864e5 + (nm.length || 0)), pick, why;
    function minBy(list, f2){ var mn = Math.min.apply(null, list.map(f2)), t = list.filter(function(c){ return f2(c) === mn; }); return t[rot % t.length]; }
    if (!isNew){ pick = minBy(cnt, function(c){ return c.n; }); why = "這週做最少"; }
    else {
      var max = Math.max.apply(null, cnt.map(function(c){ return c.n; })), low = cnt.filter(function(c){ return c.n < 3 || c.n < max / 2; });
      if (low.length){ pick = minBy(low, function(c){ return c.n; }); why = "這週練習比較少"; }
      else { pick = minBy(cnt, function(c){ return Math.round((c.acc == null ? 0 : c.acc) * 1000); }); why = "這週答對率比較低"; }
    }
    var x = +((store.get("subRules", {}) || {}).dailyX); if (!(x >= 1 && x <= 5)) x = 1.5;
    return {subj: pick.subj, zh: pick.zh, x: x, counts: cnt, d: today, why: why};
  }
  // ⏱ 做測驗花的時間：今天（0 點起）、本週（星期六 0 點起）
  function quizTime(name, from, to){   // 2026-12-13：可以指定日期範圍 from～to（含），本週檢討用「今天之前的 7 天」
    var all = store.get("subTime", {}) || {}, nm = String(name || "").trim().toLowerCase(), key = Object.keys(all).filter(function(k){ return k.toLowerCase() === nm; })[0], rec = (key && all[key]) || {};
    var now = new Date(); now.setHours(0, 0, 0, 0); var today = dk(now), ws = new Date(now); ws.setDate(ws.getDate() - ((ws.getDay() + 1) % 7)); var wk = from || dk(ws), we = to || today;
    var d = 0, w = 0; Object.keys(rec).forEach(function(k){ var day = k.split("|")[0], v = +rec[k] || 0; if (day === today) d += v; if (day >= wk && day <= we) w += v; });
    return {today: d, week: w, weekStart: wk};
  }
  // 📉 熱門科目點數減半（2026-12-01 家長：練很多、平均又 4 顆星以上的科目，點數只剩一半，引導去練別科，避免偏科）
  // 看最近 7 天（含今天，所以今天一直考同一科，下一次就可能變熱門）：
  //   次數 ≥ min（預設 5）、而且 ≥ 其他科平均次數的 ratio 倍（預設 2），而且這 7 天平均星數 ≥ stars（預設 4）→ 點數 × x（預設 0.5）
  //   星數：地圖關卡用 AI 老師給的星星；首頁其他測驗用 得分 ÷ 題數 × 5
  // 設定在 subRules.hot = {on, x, stars, min, ratio}（學科測驗家長區），會同步
  function hotCfg(){
    var h = (store.get("subRules", {}) || {}).hot || {}, n = function(v, d, lo, hi){ v = +v; return h && isFinite(v) && v >= lo && v <= hi ? v : d; };
    return {on: h.on !== false, x: n(h.x, 0.5, 0, 1), stars: n(h.stars, 4, 0, 5), min: Math.round(n(h.min, 5, 1, 50)), ratio: n(h.ratio, 2, 1, 10)};
  }
  function hot(name, grade){
    var cfg = hotCfg(), nm = String(name || "").trim().toLowerCase(), rec = ownRec("subMap", nm), done = ownRec("subDone", nm);
    var g = grade === 4 ? "4a" : "6a", now = new Date(); now.setHours(0, 0, 0, 0);
    var today = dk(now), from = new Date(now); from.setDate(from.getDate() - 6); var f = dk(from);
    var cnt = DAILY_SUBJ.map(function(S){
      var n = 0, st = 0;
      Object.keys(rec).forEach(function(uid){ if (uid.indexOf(S[1] + g + "-") === 0) (rec[uid].hist || []).forEach(function(h){ if (h && h.d >= f && h.d <= today){ n++; st += +h.st || 0; } }); });
      Object.keys(done).forEach(function(k){ var p = k.split("|"), v = done[k] || {}; if (p[1] === S[0] && p[0] >= f && p[0] <= today && +v.n > 0){ n += +v.n; st += (+v.q > 0 ? (+v.s || 0) / +v.q * 5 : 0) * +v.n; } });
      return {subj: S[0], zh: S[2], n: n, stars: n ? Math.round(st / n * 10) / 10 : 0};
    });
    cnt.forEach(function(c){
      var others = cnt.filter(function(o){ return o !== c; }), avg = others.reduce(function(a, o){ return a + o.n; }, 0) / (others.length || 1);
      c.hot = cfg.on && cfg.x < 1 && c.n >= cfg.min && c.n >= avg * cfg.ratio && c.stars >= cfg.stars;
      c.avgOthers = Math.round(avg * 10) / 10;
    });
    // 建議去練哪一科：今日挑戰科目（不是熱門的話），不然選這 7 天做最少、平均星數最低的
    var d = null; try{ d = daily(name, grade); }catch(_){}
    var cool = cnt.filter(function(c){ return !c.hot; }), alt = d && cool.some(function(c){ return c.subj === d.subj; }) ? cool.filter(function(c){ return c.subj === d.subj; })[0] : cool.slice().sort(function(a, b){ return a.n - b.n || a.stars - b.stars; })[0];
    return {list: cnt.filter(function(c){ return c.hot; }), counts: cnt, x: cfg.x, cfg: cfg, alt: alt || null, altDaily: !!(alt && d && alt.subj === d.subj), dailyX: d ? d.x : 1};
  }
  // 🏫 學校進度（2026-11-29）：subSchool[名字][前綴] = 學校正在上第幾單元；沒設定的用 SCHOOL_DEF
  // 2026-11-30 家長：學校還沒上到的單元先不給玩（"lock"）
  var SCHOOL_DEF = {yuna: {m6a: 7, c6a: 3, c6k: 10}};   // 12/7～12/11 聯絡簿：數學 12/7 前測七、12/8 後測六 → 第 7 單元；國語 12/8 國十預習單、12/10 乙十生字 → 第 10 課（對）
    // 2026-12-13：Yuna 國語改成 12 課（c6k），預設學校上到第 10 課〈戲術〉（12/1 第八課教完、接著第九課，推一週一課；家長可在指定卡片改）
    // 11/19～11/26 聯絡簿：數學第五單元後測完、開始第六單元；國語：12/1 家長說第八課教完了、接著第九課〈火燒連環船〉，還在第三單元
  SCHOOL_DEF.yuna.s6k = 9;
  SCHOOL_DEF.yuna.n6k = 10;   // 2026-12-14：Yuna 自然改成 12 個活動，照康軒 6上課程計畫第 15～16 週上第四單元活動一〈指北針為何能辨認方位〉   // 2026-12-13 晚上：Yuna 社會改成 10 課，照翰林 6上課程計畫第 15～16 週上第 4-1 課〈規範如何維持秩序並守護權益？〉
  SCHOOL_DEF.howard = {c4a: 4, c4k: 11, s4a: 5, s4k: 12, n4k: 10};   // 2026-12-13 晚上：自然照南一 4上課程計畫，第 16 週上活動 4-1〈讓燈泡亮的方式〉
    // 2026-12-13：社會照翰林 4上課程計畫，第 16 週（12/14 起）上第五單元第 3 課〈家鄉的生命禮俗〉，家長可在指定卡片改
    // 2026-12-13：國語改成 12 課（c4k），這週考第 11 課〈美食島〉的生詞   // 11/23～12/4 聯絡簿：國語 11/27 考第九課圈詞、12/4 考第十課 → 第四單元「海洋世界」；數學只寫數習頁數（P80～93），單元等家長確認
  function school(name){ var a = store.get("subSchool", {}) || {}, k = String(name || "").trim().toLowerCase(); return Object.assign({}, SCHOOL_DEF[k] || {}, a[k] || {}); }   // 2026-12-13：家長沒設定的科目用預設
  // order：同一本的關卡 id 照順序（綜合複習關用來找它包含哪些單元）
  // 回傳 "done" 學校教過、"now" 學校正在上、"lock" 學校還沒教到、"" 沒設定
  function schoolState(name, uid, order){
    var m = /^([a-z]\d[a-z])-(\d+|r\d|all)$/.exec(uid || ""); if (!m) return "";
    var cur = +school(name)[m[1]]; if (!cur) return "";
    var st = function(id){ var x = /^([a-z]\d[a-z])-(\d+)$/.exec(id); return x && x[1] === m[1] ? (+x[2] < cur ? "done" : +x[2] === cur ? "now" : "lock") : null; };
    if (/^\d+$/.test(m[2])) return st(uid);
    order = order || []; var i = order.indexOf(uid), us = [];
    if (m[2] === "all") us = order.filter(function(id){ return st(id); });
    else for (var j = i - 1; j >= 0 && !/-(r\d|all)$/.test(order[j]); j--) if (st(order[j])) us.push(order[j]);
    if (!us.length) return "";
    var ss = us.map(st);
    return ss.indexOf("lock") >= 0 ? "lock" : ss.every(function(x){ return x === "done"; }) ? "done" : "";
  }
  window.SubSync = {school: school, schoolState: schoolState, quizTime: quizTime, run: run, soon: soon, on: on, state: state, readers: readers, _merge: merge, daily: daily, hot: hot};
})();

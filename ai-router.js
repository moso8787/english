/* ai-router.js — AI 老師排班（2026-12-09）
 * 每一種 AI 工作依序請不同的 AI 老師：Groq（免費、很快）、Gemini（免費、看圖最準）、DeepSeek（付費但便宜，最後的備胎）。
 * - 某一家 429（額度）、503（塞車）、逾時、金鑰錯 → 記冷卻時間，冷卻中直接跳過，不會再空等。
 * - AI 老師想太久，畫面下方會出現「🔄 換代課老師」，小朋友按了就換下一位。
 * - Groq、DeepSeek 的系統提示一律要求台灣繁體中文、台灣用語、台灣課本的算法。
 * 💎 2026-12-25 家長：付費 Gemini（gkeyPaid，每月贈送 10 美元額度）。看圖一律先請 Pro，Flash 在免費 Gemini 用完時接手看圖；
 *   每台每天估算花到 PAID_CAP 美元就停用到隔天，改回其他老師。設定頁「測試」發現它其實還是免費層時（gPaidState＝free）不排班。
 * 金鑰：localStorage groqKey、dsKey（英文 App 設定頁輸入），Gemini 照舊由各頁面自己的函式處理（gemini provider）。
 * 用法：AIRouter.run({kind, text, images:[base64 jpeg], gemini: () => Promise, onText, temp, think}) → Promise<JSON 物件>
 */
(function(){
  "use strict";
  if (window.AIRouter) return;
  function get(k, d){ try{ var v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); }catch(e){ return d; } }
  function put(k, v){ try{ localStorage.setItem(k, JSON.stringify(v)); }catch(e){} }
  function day(){ var d = new Date(); return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }

  // ── 老師名單（小朋友看到的名字）──
  var T = {
    "groq:openai/gpt-oss-120b":   {name: "⚡ 閃電老師", prov: "groq", model: "openai/gpt-oss-120b", reason: true},
    "groq:llama-3.3-70b-versatile": {name: "🦙 羊駝老師", prov: "groq", model: "llama-3.3-70b-versatile"},
    "groq:openai/gpt-oss-20b":    {name: "🐇 小兔老師", prov: "groq", model: "openai/gpt-oss-20b", reason: true},
    "groq:qwen/qwen3.8-27b":      {name: "🐼 千問老師", prov: "groq", model: "qwen/qwen3.8-27b", qwen: true, vision: true},
    "gemini":                     {name: "♊ 雙子老師", prov: "gemini", vision: true},
    "gpaid:pro":                  {name: "💎 鑽石老師", prov: "gpaid", models: ["gemini-3.1-pro-preview", "gemini-4-hydrogen"], price: function(){ return [2, 12]; }, vision: true, label: "Gemini Pro"},
    "gpaid:flash":                {name: "♊ 雙子老師二號", prov: "gpaid", models: ["gemini-3.8-flash", "gemini-3.6-flash"], price: function(){ return Date.now() < Date.UTC(2027, 0, 1) ? [0.75, 3.75] : [1.5, 7.5]; }, vision: true, label: "Gemini 付費"},
    "ds:deepseek-flash":          {name: "🐋 深海老師", prov: "ds", model: "deepseek-flash", vision: true}
  };
  // ── 排班表：左邊先上，失敗或冷卻中就換右邊 ──
  var ROUTES = {
    fast:        ["gemini", "groq:openai/gpt-oss-120b", "groq:openai/gpt-oss-20b", "groq:llama-3.3-70b-versatile", "ds:deepseek-flash", "gpaid:flash"],   // 英文對話、口說教練、英文造句（2026-12-12 家長：Gemini 優先，Groq 代課，還不行再 DeepSeek）
    teach:       ["groq:qwen/qwen3.8-27b", "gemini", "groq:openai/gpt-oss-120b", "ds:deepseek-flash", "gpaid:flash"],                                       // 數學／自然／社會講解
    think:       ["gemini", "groq:openai/gpt-oss-120b", "ds:deepseek-flash", "gpaid:flash"],                                                                  // AI 出題、要算對的
    chinese:     ["gemini", "ds:deepseek-flash", "groq:qwen/qwen3.8-27b", "gpaid:flash"],                                                                     // 國語、作文講評、本週檢討
    vision:      ["gpaid:pro", "gemini", "gpaid:flash", "ds:deepseek-flash", "groq:qwen/qwen3.8-27b"],                                                                     // 手寫辨識（2026-12-25 家長：看圖一律先請 Gemini Pro；Groq 看圖比較弱，排最後）
    visionThink: ["gpaid:pro", "gemini", "gpaid:flash", "ds:deepseek-flash", "groq:qwen/qwen3.8-27b"]                                                                      // 數學算式、申訴、拍照檢查作業
  };
  // 想多久才出現「換代課老師」（毫秒）
  var SLOW = {fast: 6000, teach: 8000, think: 15000, chinese: 12000, vision: 10000, visionThink: 15000};
  // 自動逾時（毫秒）：超過就自己換下一位
  var LIMIT = {fast: 20000, teach: 25000, think: 70000, chinese: 45000, vision: 35000, visionThink: 90000};

  var TW = "你是在台灣教台灣國小學生的老師。重要規則：\n" +
    "1. 所有中文一律用「台灣繁體中文」，絕對不要出現簡體字。\n" +
    "2. 用台灣人的說法，不要用中國大陸的用語。例如：影片（不是視頻）、品質（不是質量）、軟體（不是軟件）、資訊（不是信息）、網路（不是網絡）、計程車（不是出租車）、" +
    "馬鈴薯（不是土豆）、鳳梨（不是菠蘿）、腳踏車（不是自行車）、冰淇淋（不是冰激凌）、早餐店、便利商店、悠遊卡、新臺幣（元）、公分、公尺、公斤、公升。\n" +
    "3. 數學、自然、社會要用台灣國小課本（翰林、南一、康軒）的名稱和算法：例如直式、短除法、約分、擴分、通分、帶分數、假分數、最簡分數、公因數、公倍數、" +
    "比值、基準量、比較量、圓周率 3.14、時速、立方公分；不要用大陸課本的說法（例如「豎式」「分數線」「百分數」）。\n" +
    "4. 舉例用台灣小朋友熟悉的生活情境（台灣的地名、節日、食物、學校生活）。\n" +
    "5. 照題目要求的格式回答，只輸出 JSON，JSON 字串裡不要用英文雙引號，引用時用「」。";
  // 常見的簡體字：回覆裡出現太多就換下一位老師
  var SIMP = /[们这说个为时么学习书题对发现点还过应该会让无写语进经开关见长东车门问间钱]/g;

  // ── 冷卻紀錄（同一個網站的各頁面共用）──
  function coolGet(){ var c = get("aiCool", {}), now = Date.now(), o = {}; Object.keys(c).forEach(function(k){ if (c[k] > now) o[k] = c[k]; }); return o; }
  function cool(id, ms, why){ var c = coolGet(); c[id] = Date.now() + ms; put("aiCool", c); var w = get("aiCoolWhy", {}); w[id] = why || ""; put("aiCoolWhy", w); }
  function cooling(id){ return (coolGet()[id] || 0) > Date.now(); }
  function provId(id){ return T[id] ? T[id].prov : id; }
  function untilTomorrow(){ var d = new Date(); d.setHours(24, 5, 0, 0); return d - Date.now(); }
  function note(id, ok){ var u = get("aiUse", {}), d = day(); if (u.d !== d) u = {d: d}; var k = id + (ok ? "" : "!"); u[k] = (u[k] || 0) + 1; put("aiUse", u); }
  function keyName(prov){ return prov === "groq" ? "groqKey" : prov === "gpaid" ? "gkeyPaid" : "dsKey"; }
  function keyOf(prov){ return String(get(keyName(prov), "") || "").trim(); }
  // ── 💎 付費 Gemini：花費估算（每台裝置自己算）──
  var PAID_CAP = 1.5, BUSY_MS = 10000;   // 每天上限（美元）；Google 塞車時付費 Gemini 只等這麼久
  function paidUse(){ var p = get("aiPaid", {}), d = day(), m = d.slice(0, 7); return {d: d, usd: p.d === d ? p.usd || 0 : 0, m: m, mon: p.m === m ? p.mon || 0 : 0}; }
  function paidAdd(id, inTok, outTok){ var p = paidUse(), pr = T[id].price(), c = (inTok * pr[0] + outTok * pr[1]) / 1e6; p.usd += c; p.mon += c; put("aiPaid", p); }
  function has(id){   // 這位老師現在有沒有金鑰可以上班（付費的還要看今天的上限）
    var pv = provId(id); if (pv === "gemini") return true;
    if (pv === "gpaid") return !!keyOf(pv) && get("gPaidState", "") !== "free" && paidUse().usd < PAID_CAP;
    return !!keyOf(pv);
  }
  function callPaid(id, job, ctl, mi, plain){
    var t = T[id], key = keyOf("gpaid"), model = t.models[mi || 0], imgs = job.images || [];
    if (!key) return Promise.reject({skip: true, msg: "沒有金鑰"});
    var gen = {temperature: job.temp == null ? 0.6 : job.temp, maxOutputTokens: 16384, responseMimeType: "application/json"};
    if (!plain) gen.thinkingConfig = {thinkingLevel: /^(low|medium|high)$/.test(job.think) ? job.think : "low"};
    var parts = imgs.map(function(b){ return {inlineData: {mimeType: "image/jpeg", data: String(b).replace(/^data:[^,]*,/, "")}}; }).concat([{text: job.text}]);
    return fetch("https://generativelanguage.googleapis.com/v1beta/models/" + encodeURIComponent(model) + ":generateContent", {method: "POST", signal: ctl.signal,
      headers: {"Content-Type": "application/json", "x-goog-api-key": key}, body: JSON.stringify({systemInstruction: {parts: [{text: TW}]}, contents: [{role: "user", parts: parts}], generationConfig: gen})})
      .then(function(res){ return res.json().catch(function(){ return {}; }).then(function(d){
        if (!res.ok){
          var m = String((d && d.error && d.error.message) || ("HTTP " + res.status));
          if (res.status === 404 && t.models[(mi || 0) + 1]) return callPaid(id, job, ctl, (mi || 0) + 1, plain);
          if (res.status === 400 && /api.?key/i.test(m)) throw {status: 401, msg: m};
          if (res.status === 400 && !plain) return callPaid(id, job, ctl, mi, true);
          throw {status: res.status, msg: m, retry: 0};
        }
        var u = d.usageMetadata || {}; paidAdd(id, u.promptTokenCount || 0, (u.candidatesTokenCount || 0) + (u.thoughtsTokenCount || 0));
        return ((((d.candidates || [])[0] || {}).content || {}).parts || []).map(function(p){ return p.thought ? "" : (p.text || ""); }).join("");
      }); });
  }
  function paidLost(id, job){ if (provId(id) === "gpaid") paidAdd(id, (job.images || []).length * 1100 + String(job.text || "").length, 1500); }   // 等太久中斷的也可能被算錢，先估一筆

  // ── OpenAI 格式（Groq、DeepSeek）──
  function callOpenAI(id, job, ctl, plain){
    var t = T[id], key = keyOf(t.prov);
    if (t.prov === "gpaid") return callPaid(id, job, ctl);
    if (!key) return Promise.reject({skip: true, msg: "沒有金鑰"});
    var url = t.prov === "groq" ? "https://api.groq.com/openai/v1/chat/completions" : "https://api.deepseek.com/chat/completions";
    var content = job.text;
    if (job.images && job.images.length){
      if (!t.vision) return Promise.reject({skip: true, msg: "不能看圖"});
      var imgs = t.prov === "groq" ? job.images.slice(0, 3) : job.images;   // Groq 一次最多 3 張
      content = [{type: "text", text: job.text}].concat(imgs.map(function(b){ return {type: "image_url", image_url: {url: /^data:/.test(b) ? b : "data:image/jpeg;base64," + b}}; }));
    }
    var deep = job.think === "medium" || job.think === "high";
    var body = {model: t.model, messages: [{role: "system", content: TW}, {role: "user", content: content}], temperature: job.temp == null ? 0.6 : job.temp, max_tokens: job.maxTokens || 8192};
    if (!plain){
      body.response_format = {type: "json_object"};
      if (t.prov === "groq" && t.reason) body.reasoning_effort = deep ? job.think : "low";
      if (t.qwen){ body.reasoning_effort = deep ? job.think : "none"; if (deep) body.reasoning_format = "hidden"; }
      if (t.prov === "ds") body.thinking = {type: deep ? "enabled" : "disabled"};
    }
    return fetch(url, {method: "POST", signal: ctl.signal, headers: {"Content-Type": "application/json", "Authorization": "Bearer " + key}, body: JSON.stringify(body)})
      .then(function(res){
        return res.json().catch(function(){ return {}; }).then(function(d){
          if (!res.ok){
            var m = (d && d.error && (d.error.message || d.error)) || ("HTTP " + res.status);
            if (res.status === 400 && !plain) return callOpenAI(id, job, ctl, true);   // 參數不支援：拿掉 JSON 模式、思考參數再試一次
            throw {status: res.status, msg: String(m), retry: +(res.headers.get("retry-after") || 0)};
          }
          var msg = ((d.choices || [])[0] || {}).message || {};
          return String(msg.content || "").replace(/<think>[\s\S]*?<\/think>/g, "");
        });
      });
  }
  function parse(txt){
    var t = String(txt || "").trim().replace(/^```(?:json)?\s*|```\s*$/g, "");
    try{ return JSON.parse(t); }catch(e){}
    var a = t.indexOf("{"), b = t.lastIndexOf("}");
    if (a >= 0 && b > a){ try{ return JSON.parse(t.slice(a, b + 1)); }catch(e){} }
    return null;
  }

  // ── 換代課老師按鈕 ──
  var live = [];   // 進行中的工作
  var bar = null;
  function css(){
    if (document.getElementById("aiSubCss")) return;
    var s = document.createElement("style"); s.id = "aiSubCss";
    s.textContent = "#aiSubBar{position:fixed;left:50%;bottom:18px;transform:translateX(-50%);z-index:2147483200;display:flex;gap:10px;align-items:center;" +
      "background:#fff8e1;border:2px solid #ffb300;border-radius:999px;padding:8px 10px 8px 16px;box-shadow:0 4px 16px rgba(0,0,0,.18);font:16px/1.3 system-ui,sans-serif;color:#5d4037;max-width:94vw}" +
      "#aiSubBar button{font:bold 17px system-ui,sans-serif;border:0;border-radius:999px;padding:10px 16px;background:#ff9800;color:#fff;cursor:pointer;white-space:nowrap}" +
      "#aiSubBar button:active{transform:scale(.96)}#aiSubToast{position:fixed;left:50%;bottom:18px;transform:translateX(-50%);z-index:2147483200;background:#e8f5e9;border:2px solid #66bb6a;" +
      "border-radius:999px;padding:8px 16px;font:15px system-ui,sans-serif;color:#2e7d32;box-shadow:0 4px 16px rgba(0,0,0,.15);transition:opacity .5s}";
    document.head.appendChild(s);
  }
  function refreshBar(){
    // 2026-12-09 家長：沒有代課老師可以換時也要說清楚，不要讓小朋友空等
    var now = Date.now(), slow = live.filter(function(j){ return !j.quiet && j.cur && now - j.curAt >= j.slowMs; });
    slow.sort(function(a, b){ return (b.hasNext() ? 1 : 0) - (a.hasNext() ? 1 : 0); });
    if (!slow.length){ if (bar){ bar.remove(); bar = null; } return; }
    if (!document.body) return;
    css();
    var j = slow[0];
    if (!bar){
      bar = document.createElement("div"); bar.id = "aiSubBar";
      bar.innerHTML = '<span id="aiSubTxt"></span><button type="button" id="aiSubBtn">🔄 換代課老師</button>';
      document.body.appendChild(bar);
      bar.querySelector("#aiSubBtn").onclick = function(){
        var n = Date.now();
        live.forEach(function(x){ if (x.cur && n - x.curAt >= x.slowMs && x.hasNext()) x.skip(); });
        refreshBar();
      };
    }
    bar.querySelector("#aiSubBtn").style.display = j.hasNext() ? "" : "none";
    bar.querySelector("#aiSubTxt").textContent = "🐢 " + T[j.cur].name + "想了 " + Math.round((now - j.curAt) / 1000) + " 秒…" + (j.hasNext() ? "" : (j.noKey.length ? "（這台還沒設定其他老師的金鑰，沒有代課老師可以換）" : "（其他老師都試過了，再等一下）"));
  }
  setInterval(refreshBar, 1000);
  function toast(txt){
    if (!document.body || bar) return;
    css(); var old = document.getElementById("aiSubToast"); if (old) old.remove();
    var d = document.createElement("div"); d.id = "aiSubToast"; d.textContent = txt; document.body.appendChild(d);
    setTimeout(function(){ d.style.opacity = "0"; }, 2600); setTimeout(function(){ d.remove(); }, 3200);
  }

  // ── 主程式 ──
  function run(job){
    job = job || {};
    var kind = ROUTES[job.kind] ? job.kind : "fast";
    var order = (job.order || ROUTES[kind]).slice();
    if (job.images && job.images.length) order = order.filter(function(id){ return T[id] && T[id].vision && !(job.images.length > 3 && T[id].prov === "groq"); });   // Groq 一次最多 3 張圖
    if (!job.gemini) order = order.filter(function(id){ return id !== "gemini"; });
    // 🔍 2026-12-19 複查：不要找已經看過的老師，也不找休息中的；沒有別的老師就直接說沒有
    if (job.skip && job.skip.length){
      order = order.filter(function(id){ return job.skip.indexOf(id) < 0 && !cooling(id) && !cooling(provId(id)) && has(id); });
      if (!order.length) return Promise.reject(new Error("noother"));
    }
    // 沒有金鑰的老師（這台裝置沒設定 Groq／DeepSeek）不排班，免得「換代課老師」按了也沒人
    var noKey = [];
    order = order.filter(function(id){ if (has(id)) return true; if (T[id].prov === "gpaid") return false; if (noKey.indexOf(T[id].prov) < 0) noKey.push(T[id].prov); return false; });
    // 冷卻中的排到最後（全部都在冷卻時還是會試，不會直接放棄）
    var ready = order.filter(function(id){ return !cooling(id) && !cooling(provId(id)); }), resting = order.filter(function(id){ return ready.indexOf(id) < 0; });
    order = ready.concat(resting);
    var me = {cur: null, curAt: 0, slowMs: job.slowMs || SLOW[kind], skip: null, hasNext: null, cancel: null, noKey: noKey, quiet: !!job.quiet};
    live.push(me);
    var errs = [], first = order[0], gemErr = null, busy = cooling("gemini") && !/額度|429|上限/.test(get("aiCoolWhy", {}).gemini || "");
    function done(){ var i = live.indexOf(me); if (i >= 0) live.splice(i, 1); refreshBar(); }
    return new Promise(function(resolve, reject){
      var i = -1, finished = false;
      me.hasNext = function(){ return i + 1 < order.length; };
      me.cancel = function(){ if (finished) return; finished = true; done(); reject(new Error("cancel")); };
      function next(){
        if (finished) return;
        i++;
        if (i >= order.length){
          finished = true; done();
          var e = new Error((gemErr ? gemErr.message : "AI 老師們現在都在忙，等一下再按一次試試看。" + (errs.length ? "（" + errs.join("、") + "）" : "")) +
            (noKey.length ? "\n👉 這台還沒設定 " + noKey.map(function(p){ return p === "groq" ? "Groq" : "DeepSeek"; }).join("、") + " 金鑰，所以沒有代課老師可以換。請爸爸媽媽到英文 App 設定頁輸入金鑰，或用「新裝置一鍵設定」QR Code 把金鑰帶過來。" : ""));
          return reject(e);
        }
        var id = order[i], t = T[id], ctl = window.AbortController ? new AbortController() : {abort: function(){}, signal: undefined};
        var mine = {}, timer = null;
        me.cur = id; me.curAt = Date.now();
        me.skip = function(){ if (me.cur !== id || finished) return; mine.skipped = true; try{ ctl.abort(); }catch(_){} paidLost(id, job); if (id === "gemini") busy = true; cool(id, 180000, "太慢，小朋友換老師"); errs.push(t.name + " 太慢"); clearTimeout(timer); next(); };
        timer = setTimeout(function(){ if (me.cur !== id || finished || mine.skipped) return; mine.skipped = true; try{ ctl.abort(); }catch(_){} paidLost(id, job); if (id === "gemini") busy = true; cool(id, 120000, "逾時"); errs.push(t.name + " 逾時"); next(); },
          busy && id === "gpaid:flash" && me.hasNext() ? Math.min(BUSY_MS, job.limitMs || LIMIT[kind]) : job.limitMs || LIMIT[kind]);
        // isLive()：Gemini 被換掉以後，它晚到的串流文字不要再顯示
        var isLive = function(){ return me.cur === id && !mine.skipped && !finished; };
        var p = id === "gemini" ? Promise.resolve().then(function(){ return job.gemini(isLive); }).then(function(o){ return {obj: o}; })
                                : callOpenAI(id, job, ctl).then(function(txt){ return {txt: txt}; });
        p.then(function(r){
          clearTimeout(timer);
          if (finished || mine.skipped) return;
          var obj = r.obj;
          if (!r.obj){
            if ((String(r.txt).match(SIMP) || []).length >= 4){ errs.push(t.name + " 用了簡體字"); note(id, false); return next(); }
            obj = parse(r.txt);
            if (!obj){ errs.push(t.name + " 格式不對"); note(id, false); return next(); }
            if (job.onText) try{ job.onText(r.txt); }catch(_){}
          }
          finished = true; note(id, true); done();
          put("aiLast", {id: id, at: Date.now(), kind: kind});
          if (id !== first && !job.quiet) toast("🧑‍🏫 這題是代課老師 " + t.name + " 回答的");
          try{ Object.defineProperty(obj, "__teacher", {value: id}); }catch(_){}
          resolve(obj);
        }, function(e){
          clearTimeout(timer);
          if (finished || mine.skipped) return;
          if (e && e.message === "cancel"){ finished = true; done(); return reject(e); }
          if (e && e.skip){ return next(); }
          note(id, false);
          if (id === "gemini"){
            gemErr = e instanceof Error ? e : new Error(String(e && e.message || e));
            busy = !/額度|429|上限|nokey/.test(gemErr.message);
            if (gemErr.message === "nokey") gemErr = null;
            else cool(id, /額度|429|上限/.test(gemErr.message) ? 600000 : 120000, gemErr.message.slice(0, 40));
            errs.push(t.name + " 沒回應"); return next();
          }
          var st = e && e.status, m = (e && e.msg) || (e && e.name === "AbortError" ? "中斷" : "連不上");
          if (st === 429){
            var daily = /per day|daily|TPD|RPD|tokens per day|requests per day/i.test(m);
            cool(id, daily ? untilTomorrow() : Math.max(60000, (e.retry || 0) * 1000), daily ? "今天額度用完" : "每分鐘上限");
          } else if (st === 401 || st === 403){ cool(provId(id), 30 * 864e5, "金鑰錯誤"); }
          else if (st === 402){ if (provId(id) === "gpaid") cool("gpaid", 864e5, "付費 Gemini 餘額用完"); else cool(provId(id), 30 * 864e5, "DeepSeek 餘額不足"); }
          else if (st === 404){ cool(id, 7 * 864e5, "找不到這個模型"); }
          else cool(id, 120000, st ? "錯誤 " + st : "連不上");
          errs.push(t.name + (st ? " " + st : " 連不上"));
          next();
        });
      }
      next();
    });
  }
  // 測試金鑰（設定頁用）
  // Groq：先問這把金鑰能用哪些模型，不能用的老師停班 30 天（12/9 家長的帳號沒有 llama-3.3-70b）
  function groqModels(key){
    return fetch("https://api.groq.com/openai/v1/models", {headers: {"Authorization": "Bearer " + key}}).then(function(res){
      return res.json().catch(function(){ return {}; }).then(function(d){
        if (!res.ok) throw {status: res.status, msg: (d && d.error && d.error.message) || ("HTTP " + res.status)};
        var have = (d.data || []).map(function(m){ return m.id; }), ok = [], no = [];
        Object.keys(T).forEach(function(id){
          if (T[id].prov !== "groq") return;
          if (have.indexOf(T[id].model) >= 0){ ok.push(T[id].name); var c = coolGet(); delete c[id]; put("aiCool", c); }
          else { no.push(T[id].name); cool(id, 30 * 864e5, "這把金鑰不能用這個模型"); }
        });
        return {ok: ok, no: no};
      });
    });
  }
  function test(prov, key){
    var id = prov === "groq" ? "groq:openai/gpt-oss-20b" : "ds:deepseek-flash";
    var old = get(prov === "groq" ? "groqKey" : "dsKey", "");
    put(prov === "groq" ? "groqKey" : "dsKey", key);
    var ctl = window.AbortController ? new AbortController() : {signal: undefined};
    var c0 = coolGet(); delete c0[provId(id)]; put("aiCool", c0);
    var list = prov === "groq" ? groqModels(key) : Promise.resolve(null);
    return list.then(function(info){
      return callOpenAI(id, {text: '只輸出 JSON：{"ok":true}', temp: 0}, ctl).then(function(txt){
        var c = coolGet(); delete c[id]; put("aiCool", c);
        var r = parse(txt) || {ok: true}; r.models = info; return r;
      });
    }).then(null, function(e){ if (!key) put(prov === "groq" ? "groqKey" : "dsKey", old); throw new Error(e && e.msg ? (e.status ? e.status + " " : "") + e.msg : "連不上"); });
  }
  // 💎 測試付費 Gemini：Pro 沒有免費版，Pro 會回答才表示真的是付費層。回傳 {state: "paid"|"free"}，金鑰錯就丟錯誤
  function testPaid(key){
    put("gkeyPaid", key); put("gPaidState", "");
    var c = coolGet(); ["gpaid", "gpaid:pro", "gpaid:flash"].forEach(function(k){ delete c[k]; }); put("aiCool", c);
    var go = function(id){ var ctl = window.AbortController ? new AbortController() : {abort: function(){}}, tm = setTimeout(function(){ ctl.abort(); }, 45000);
      return callPaid(id, {text: '只輸出 JSON：{"ok":true}', temp: 0}, ctl).then(function(x){ clearTimeout(tm); return x; }, function(e){ clearTimeout(tm); throw e; }); };
    var bad = function(e){ return new Error(e && e.msg ? (e.status ? e.status + " " : "") + e.msg : e && e.name === "AbortError" ? "等太久沒有回應，再試一次" : "連不上"); };
    return go("gpaid:pro").then(function(){ put("gPaidState", "paid"); return {state: "paid"}; }, function(e){
      if (e && e.status === 429 && /free.?tier/i.test(e.msg)){ put("gPaidState", "free"); return {state: "free", msg: e.msg}; }   // Google 直接說是免費層
      if (!e || (e.status !== 429 && e.status !== 403)) throw bad(e);
      return go("gpaid:flash").then(function(){ put("gPaidState", "free"); return {state: "free", msg: e.msg}; }, function(){ throw bad(e); });
    });
  }
  function paidInfo(){ var p = paidUse(); return {on: !!keyOf("gpaid"), state: get("gPaidState", ""), today: p.usd, month: p.mon, cap: PAID_CAP}; }
  function status(){
    var c = coolGet(), w = get("aiCoolWhy", {}), u = get("aiUse", {}), out = [];
    Object.keys(T).concat(["groq", "ds", "gpaid"]).forEach(function(id){
      if (c[id]) out.push((T[id] ? T[id].name : id === "groq" ? "Groq 全部" : id === "gpaid" ? "付費 Gemini" : "DeepSeek") + " 休息到 " + new Date(c[id]).toLocaleString("zh-TW", {hour12: false, month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit"}) + (w[id] ? "（" + w[id] + "）" : ""));
    });
    var used = u.d === day() ? Object.keys(T).map(function(id){ var ok = u[id] || 0, bad = u[id + "!"] || 0; return ok || bad ? T[id].name + " " + ok + " 次" + (bad ? "（失敗 " + bad + "）" : "") : ""; }).filter(Boolean) : [];
    return {resting: out, today: used};
  }
  function resetCool(){ put("aiCool", {}); put("aiCoolWhy", {}); }
  function cancelAll(){ live.slice().forEach(function(j){ j.cancel && j.cancel(); }); }

  // ── 🏷️ 老師小標示（2026-12-12 家長）：每個 AI 老師的回答上面標是哪一家（Gemini／Groq／DeepSeek）──
  //   x：AI 回傳的物件（有 __teacher）或老師 id；沒有就不顯示。圖示在 ai-icons/（跟網頁同一層）
  var PROV_NAME = {gemini: "Gemini", gpaid: "Gemini", groq: "Groq", ds: "DeepSeek"}, PROV_ICON = {gemini: "gemini", gpaid: "gemini", groq: "groq", ds: "deepseek"};
  function teacherOf(x){ return !x ? "" : typeof x === "string" ? x : (x.__teacher || ""); }
  function badge(x, size){
    var id = teacherOf(x); if (!id) return "";
    var t = T[id] || {name: id, prov: id}, pv = t.prov || "gemini", px = size || 22;
    var tip = t.name + "（" + (PROV_NAME[pv] || pv) + (t.model ? " " + t.model.replace(/^openai\//, "") : "") + "）回答的";
    return '<span class="aiBadge" title="' + tip + '" style="display:inline-flex;align-items:center;gap:4px;vertical-align:middle;font-size:12px;font-weight:700;color:#6c757d;background:#fff;border:1px solid #e9ecef;border-radius:999px;padding:1px 8px 1px 2px;margin:0 4px 2px 0;line-height:1.2;white-space:nowrap">' +
      '<img src="ai-icons/' + (PROV_ICON[pv] || "gemini") + '.png" alt="" style="width:' + px + 'px;height:' + px + 'px;border-radius:6px;display:block">' + (t.label || PROV_NAME[pv] || pv) + "</span>";
  }
  function badgeEl(x, size){ var h = badge(x, size); if (!h) return null; var d = document.createElement("span"); d.innerHTML = h; return d.firstChild; }
  // 回傳的物件不是排班來的（直接打 Gemini）時，標成 Gemini
  function mark(obj, id){ try{ if (obj && typeof obj === "object" && !obj.__teacher) Object.defineProperty(obj, "__teacher", {value: id || "gemini"}); }catch(_){} return obj; }
  function current(){ var m = live[live.length - 1]; return m && m.cur || ""; }
  function nameOf(id){ return T[id] ? T[id].name : id; }
  // ── 🤝 兩位 AI 老師同時看（2026-12-19 家長：一次用兩個 AI 看，沒辦法決定再用第三個）──
  //   ids：ready() 給的老師順序；ask(id)：請那一位看 → Promise<{sc, tch, …}>；ask()：照一般排班
  //   兩位分數一樣→確定；不一樣→請第三位，取中間的分數；沒有第三位→採用分數高的。有人沒連上就換下一位補。
  //   回傳選中的結果，多了 note（給小朋友看的說明）和 votes
  //   💎 2026-12-25 家長：看圖時前兩位要不同家（Gemini Pro＋DeepSeek；Pro 沒空由免費 Gemini 補、DeepSeek 沒空由 Groq 補），看法不同時再請免費 Gemini
  function ready(kind, hasImg, hasGemini){
    var ids = (ROUTES[kind] || ROUTES.fast).filter(function(id){
      var t = T[id]; return t && (!hasImg || t.vision) && (t.prov === "gemini" ? hasGemini : has(id)) && !cooling(id) && !cooling(t.prov);
    });
    ids.img = !!hasImg; return ids;
  }
  var SLOTS = [["gpaid:pro", "gemini", "gpaid:flash", "ds:deepseek-flash", "groq:qwen/qwen3.8-27b"], ["ds:deepseek-flash", "groq:qwen/qwen3.8-27b", "gemini", "gpaid:flash", "gpaid:pro"],
               ["gemini", "gpaid:pro", "ds:deepseek-flash", "groq:qwen/qwen3.8-27b", "gpaid:flash"]];
  function panel(ids, ask, onStage){
    if (!ids || ids.length < 2) return ask();   // 只有一位老師可以用：照以前的方式
    var left = ids.slice(), votes = [], stage = function(n){ try{ onStage && onStage(n); }catch(_){} };
    var one = function(slot){   // 請下一位；沒連上就再換下一位，都沒有就 null
      var id = ids.img ? SLOTS[slot].filter(function(x){ return left.indexOf(x) >= 0; })[0] : left[0];
      if (id) left.splice(left.indexOf(id), 1); if (!id) return Promise.resolve(null);
      return Promise.resolve().then(function(){ return ask(id); }).then(function(r){ if (!r || !r.tch) throw new Error("none"); r.ord = ids.indexOf(id); votes.push(r); return r; }).catch(function(){ return one(slot); });
    };
    var out = function(r, note){ r.note = note; r.votes = votes.map(function(v){ return nameOf(v.tch) + " " + v.sc + " 分"; }); return r; };
    stage(2);
    return Promise.all([one(0), one(1)]).then(function(){
      votes.sort(function(x, y){ return x.ord - y.ord; });
      if (!votes.length) return ask();
      if (votes.length < 2) return votes[0];
      var a = votes[0], b = votes[1], hi = b.sc > a.sc ? b : a;
      if (a.sc === b.sc) return out(a, "🤝 " + nameOf(a.tch) + "和" + nameOf(b.tch) + "都看過了，結果一樣");
      stage(3);
      return one(2).then(function(c){
        if (!c) return out(hi, "🤝 兩位 AI 老師看法不一樣，採用分數比較高的（" + nameOf(hi.tch) + "）");
        return out(votes.slice().sort(function(x, y){ return x.sc - y.sc; })[1], "🤝 前兩位 AI 老師看法不一樣，請" + nameOf(c.tch) + "一起決定");
      });
    });
  }
  window.AIRouter = {testPaid: testPaid, paidInfo: paidInfo, has: has, panel: panel, ready: ready, nameOf: nameOf, current: current, badge: badge, badgeEl: badgeEl, mark: mark, teacherOf: teacherOf, run: run, test: test, status: status, resetCool: resetCool, cancelAll: cancelAll, ROUTES: ROUTES, TEACHERS: T, TW: TW};
})();

// 📷 拍照檢查作業（2026-12-03 家長）
// 作業鎖畫面（use-time.js）按「📷 拍照檢查作業」打開。流程：
//   ① 拍聯絡簿 → AI 讀出今天的作業清單、學校進度、帳號對不對（姓名／年級）、日期是不是今天
//   ② 一張一張拍作業 → AI 檢查：是不是這個小朋友的、有沒有寫完、每題對不對；
//      數學、自然的應用題和答錯的題目給「一步一步的解題思路」（不寫出最後答案，讓小朋友自己算；答案只給家長）
//   ③ 送給爸媽 → LINE 機器人 action "hwcheck"：照片存到家長的 Google 雲端硬碟，LINE 傳摘要
//      家長看過後在 LINE 打「作業 名字」「英文作業 名字」確認，作業鎖就打開（家長選 B：AI 先檢查、家長確認才解鎖）
//      機器人還沒更新（不認得 hwcheck）時改用 "notify" 只傳文字摘要。
// AI：用英文 App 存的 Gemini 金鑰（gkey／gkey2），免費額度裡推理最好的 gemini-4-hydrogen（思考程度 high），
//     塞車或不能用時換 3.8 Flash、3.6 Flash。家長規定不開 billing，所以不用付費的 Argon／Pro。
// 存在 localStorage "hwCheck"[名字小寫] = {d 日期, book 聯絡簿結果, pages [每張作業的結果], sent 送出時間}（照片不存，只存在記憶體）
//       "hwHash"[名字小寫] = [{h, d}]：最近 14 天照片的指紋（同一張照片重拍會標「可能重複」給家長看）
// 學校進度：聯絡簿明寫第幾單元，或 AI 很有把握對到單元時，更新 subSchool（只會往前、一次最多前進 1 個單元），
//          進度原文一起送到機器人，週五週報會列出來。
(function(){
  if (window.HWCheck) return;
  var MODELS = ["gemini-4-hydrogen", "gemini-3.8-flash", "gemini-3.6-flash"];
  var SUBJ = {chi: "國語", math: "數學", sci: "自然", soc: "社會", eng: "英文", other: "其他"};
  var PRE = {chi: "c", math: "m", sci: "n", soc: "s"};
  // 課本單元（subjects.html 的 UNITS，給 AI 對學校進度用）
  var UNITS = {
    6: {math: "翰林 6上：1 最大公因數與最小公倍數、2 分數除法、3 小數除法、4 比與比值、5 兩量關係、6 圓周長與扇形周長、7 放大縮小與比例尺、8 怎樣解題",
        chi: "南一 6上：1 美好時刻、2 工作圖像、3 問題解決（第八、九課在這個單元）、4 文學之窗",
        sci: "康軒 6上：1 探索天氣的變化、2 水溶液、3 動物大解密、4 電磁作用",
        soc: "翰林 6上：1 消費選擇與理財規劃、2 戰後經濟轉型與生活轉變、3 迎向科技發展新挑戰、4 生活中的規範與運作"},
    4: {math: "翰林 4上：1 一億以內的數、2 乘法、3 角度、4 假分數與帶分數、5 公里、6 除法、7 三角形與全等、8 兩步驟問題與併式、9 二位小數、10 統計圖表",
        chi: "翰林 4上：1 我愛家鄉、2 天空的奇想、3 品德小故事、4 海洋世界（第九、十課在這個單元）",
        sci: "南一 4上：1 地球的夥伴—日月星辰、2 水中世界、3 光和能源、4 電路好好玩",
        soc: "翰林 4上：1 家鄉的地圖與運用、2 家鄉的地形與氣候、3 家鄉的人口與生活、4 家鄉的多元文化、5 家鄉的節慶與禮俗"}
  };
  var MAXPAGES = 15;

  function get(k, d){ try{ var v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); }catch(e){ return d; } }
  function put(k, v){ try{ localStorage.setItem(k, JSON.stringify(v)); }catch(_){} }
  function dk(d){ d = d || new Date(); return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
  function esc(s){ return String(s == null ? "" : s).replace(/[&<>"']/g, function(c){ return {"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"}[c]; }); }
  function gradeOf(name){ var g = get("subGrades", {yuna: 6, howard: 4}) || {}; var v = +g[String(name).toLowerCase()]; return v || (String(name).toLowerCase() === "howard" ? 4 : 6); }
  function kidsAll(){
    var list = get("readers", []) || [];
    if (!list.length){ var c = get("subReadersCloud", {}) || {}; list = Object.keys(c).map(function(k){ return c[k]; }); }
    return list.filter(function(x){ return x && x.name; }).map(function(x){ return String(x.name); });
  }
  function state(name){
    var all = get("hwCheck", {}) || {}, k = String(name).toLowerCase(), s = all[k];
    if (!s || s.d !== dk()) s = {d: dk(), book: null, pages: [], sent: 0};
    return s;
  }
  function save(name, s){ var all = get("hwCheck", {}) || {}; all[String(name).toLowerCase()] = s; put("hwCheck", all); }

  // ── 照片：縮小成 JPEG（AI 用 1600px、送給家長用 1100px）──
  function loadImg(file){
    return new Promise(function(ok, bad){
      var url = URL.createObjectURL(file), im = new Image();
      im.onload = function(){ ok(im); setTimeout(function(){ URL.revokeObjectURL(url); }, 1000); };
      im.onerror = function(){ bad(new Error("照片讀不出來，請再拍一次")); };
      im.src = url;
    });
  }
  function shrink(im, max, q){
    var w = im.naturalWidth || im.width, h = im.naturalHeight || im.height, s = Math.min(1, max / Math.max(w, h));
    var c = document.createElement("canvas"); c.width = Math.round(w * s); c.height = Math.round(h * s);
    c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
    return c.toDataURL("image/jpeg", q);
  }
  // 照片指紋（17×16 灰階的差異雜湊），用來發現同一張照片重複交
  function fingerprint(im){
    var c = document.createElement("canvas"); c.width = 17; c.height = 16;
    var x = c.getContext("2d"); x.drawImage(im, 0, 0, 17, 16);
    var d = x.getImageData(0, 0, 17, 16).data, bits = "";
    for (var y = 0; y < 16; y++) for (var i = 0; i < 16; i++){
      var a = (y * 17 + i) * 4, b = a + 4;
      bits += (d[a] + d[a + 1] + d[a + 2]) > (d[b] + d[b + 1] + d[b + 2]) ? "1" : "0";
    }
    return bits;
  }
  function dist(a, b){ var n = 0; for (var i = 0; i < a.length; i++) if (a[i] !== b[i]) n++; return n; }
  function seenBefore(name, h){
    var all = get("hwHash", {}) || {}, k = String(name).toLowerCase(), list = all[k] || [], lim = dk(new Date(Date.now() - 14 * 864e5));
    list = list.filter(function(e){ return e.d >= lim; });
    var hit = list.filter(function(e){ return dist(e.h, h) <= 6; })[0];
    list.push({h: h, d: dk()}); all[k] = list.slice(-120); put("hwHash", all);
    return hit ? hit.d : "";
  }

  // ── Gemini ──
  // 2026-12-09：走 AI 老師排班（ai-router.js，use-time.js 會先載入）：Gemini → DeepSeek（看圖）→ Groq 千問
  // 🏷️ 2026-12-12：AI 老師小標示（model 是老師 id，或直接打 Gemini 時的模型名稱 gemini-…）
  function tBh(m){ try{ if (!m || !window.AIRouter || !AIRouter.badge) return ""; return AIRouter.badge(/^gemini/.test(m) ? "gemini" : m); }catch(_){ return ""; } }
  function ai(prompt, img){
    if (!window.AIRouter) return aiCore(prompt, img);
    var hasG = !!(String(get("gkey", "") || "").trim() || String(get("gkey2", "") || "").trim());
    return AIRouter.run({kind: "visionThink", text: prompt, images: [img.split(",")[1]], temp: 0.2, think: "high", limitMs: 130000,
      gemini: hasG ? function(){ return aiCore(prompt, img); } : null}).then(function(j){ if (j && !j._model) try{ j._model = j.__teacher || ""; }catch(_){} return j; });
  }
  function aiCore(prompt, img){
    var keys = [get("gkey", ""), get("gkey2", "")].map(function(k){ return String(k || "").trim(); }).filter(function(k, i, a){ return k && a.indexOf(k) === i; });
    if (!keys.length) return Promise.reject(new Error("這台還沒有 Gemini 金鑰，請爸媽在英文 App 設定"));
    var bad = get("hwBadModels", {}), month = dk().slice(0, 7);
    var ml = MODELS.filter(function(m){ return !(bad[m] && bad[m].slice(0, 7) === month); }); if (!ml.length) ml = MODELS;
    var tries = []; ml.forEach(function(m){ keys.forEach(function(k){ tries.push({k: k, m: m}); }); });
    var last = "";
    var parts = [{text: prompt}, {inlineData: {mimeType: "image/jpeg", data: img.split(",")[1]}}];
    function next(i){
      if (i >= tries.length) return Promise.reject(new Error(last || "AI 暫時沒有回應，等一下再試"));
      var t = tries[i], ctl = window.AbortController ? new AbortController() : null, timer = setTimeout(function(){ ctl && ctl.abort(); }, 120000);
      var gen = {responseMimeType: "application/json", temperature: 0.2, maxOutputTokens: 16384, thinkingConfig: {thinkingLevel: "high"}};
      return fetch("https://generativelanguage.googleapis.com/v1beta/models/" + encodeURIComponent(t.m) + ":generateContent", {
        method: "POST", signal: ctl ? ctl.signal : undefined,
        headers: {"Content-Type": "application/json", "x-goog-api-key": t.k},
        body: JSON.stringify({contents: [{role: "user", parts: parts}], generationConfig: gen})
      }).then(function(res){
        clearTimeout(timer);
        return res.json().catch(function(){ return {}; }).then(function(d){
          if (res.status === 404){ bad[t.m] = dk(); put("hwBadModels", bad); }
          if (!res.ok){ last = res.status === 429 ? "今天 AI 的免費額度用完了，請爸媽直接檢查" : "AI 回應失敗（" + res.status + "）"; return next(i + 1); }
          var txt = ((((d.candidates || [])[0] || {}).content || {}).parts || []).map(function(p){ return p.thought ? "" : (p.text || ""); }).join("");
          try{ var j = JSON.parse(txt.replace(/^```(json)?|```$/g, "").trim()); j._model = t.m; return j; }
          catch(e){ last = "AI 回覆格式不對"; return next(i + 1); }
        });
      }).catch(function(){ clearTimeout(timer); last = "連不到 AI，請檢查網路"; return next(i + 1); });
    }
    return next(0);
  }
  function who(name){
    var g = gradeOf(name), others = kidsAll().filter(function(n){ return n.toLowerCase() !== String(name).toLowerCase(); });
    return {g: g, txt: "這台 iPad 現在登入的帳號是「" + name + "」，國小 " + g + " 年級（上學期）。" +
      (others.length ? "家裡另外的小朋友：" + others.map(function(n){ return n + "（" + gradeOf(n) + " 年級）"; }).join("、") + "。" : "") +
      "聯絡簿和作業上的姓名可能是中文名字，不一定跟帳號的英文名字一樣，所以要同時看年級、班級和題目難度。"};
  }
  function bookPrompt(name){
    var w = who(name), u = UNITS[w.g] || {}, now = new Date();
    return "你是台灣國小老師的助手。圖片應該是小朋友今天的「聯絡簿」。\n" + w.txt + "\n" +
      "今天是 " + dk(now) + "（星期" + "日一二三四五六".charAt(now.getDay()) + "）。\n" +
      "這個年級的課本單元：\n數學 " + (u.math || "") + "\n國語 " + (u.chi || "") + "\n自然 " + (u.sci || "") + "\n社會 " + (u.soc || "") + "\n\n" +
      "請做這些事：\n" +
      "1. isContactBook：這張是不是聯絡簿（如果是作業簿、課本或其他東西就填 false）。\n" +
      "2. 帳號檢查 match：看聯絡簿上的姓名、年級班級、內容。明顯是 " + name + " 的填 \"yes\"；明顯是別人的（姓名或年級不對、內容是別的年級）填 \"no\"；看不出來填 \"unknown\"。matchWhy 用一句話說你看到什麼。\n" +
      "3. date：這一頁最新一天的日期（看得到才填，格式 M/D），isToday：是不是今天（true／false，看不到日期填 null）。\n" +
      "4. items：這一天的回家作業，每一項 {\"subj\": chi|math|sci|soc|eng|other, \"text\": 照聯絡簿原文抄, \"photo\": 這項作業能不能拍照檢查（寫在本子或習作上的填 true；背書、朗讀、簽名、帶東西填 false）}。\n" +
      "5. progress：從作業內容看出各科目前上到哪裡，每科一筆 {\"subj\", \"text\": 原文（例如「數習 P86～87」「第九課圈詞」）, \"unit\": 對應到上面課本的第幾單元（數字）, \"sure\": 聯絡簿有明寫單元，或能確定（例如課名、課次對得上）填 \"high\"，用頁數猜的填 \"low\"，對不上填 null 並把 unit 填 null}。\n" +
      "6. notes：考試、要帶的東西、老師的話（每項一句）。\n" +
      "只照圖片上看得到的寫，看不清楚的字用 ？，不要猜、不要補字。\n" +
      "只回傳 JSON：{\"isContactBook\":true,\"match\":\"yes\",\"matchWhy\":\"\",\"date\":\"12/3\",\"isToday\":true,\"items\":[],\"progress\":[],\"notes\":[]}";
  }
  function pagePrompt(name, s){
    var w = who(name), items = ((s.book && s.book.items) || []).map(function(it, i){ return (i + 1) + ". [" + (SUBJ[it.subj] || it.subj) + "] " + it.text; }).join("\n");
    return "你是台灣國小 " + w.g + " 年級的老師，正在檢查小朋友今天回家作業的照片。\n" + w.txt + "\n" +
      "今天聯絡簿上的作業：\n" + (items || "（沒有聯絡簿資料）") + "\n\n" +
      "請做這些事：\n" +
      "1. 帳號檢查 match：照片上的姓名、年級、題目難度是不是 " + name + "（" + w.g + " 年級）的作業。明顯是 → \"yes\"；明顯是別人的或別的年級 → \"no\"；看不出來 → \"unknown\"。matchWhy 一句話。\n" +
      "2. item：這張是上面第幾項作業（對不上填 0），subj：chi|math|sci|soc|eng|other，title：這張的名稱（例如「數習 P86」）。\n" +
      "3. complete：這一頁該寫的都寫了嗎（true／false）；blank：還沒寫的題號。\n" +
      "4. problems：逐題檢查，每題 {\"no\": 題號, \"ok\": \"right\"|\"wrong\"|\"unsure\", \"kid\": 小朋友寫的答案（照筆跡抄，不要幫他改正）, \"why\": 錯在哪（答對留空）, \"answer\": 正確答案, \"steps\": [解題思路]}。\n" +
      "   - 每一題都要自己重新算一次，再跟小朋友的答案比，不要只看他寫的就說對。\n" +
      "   - 國字、注音、英文字看不清楚，或你不確定標準答案，就填 \"unsure\"，不要亂判錯。\n" +
      "   - 有老師紅筆批改的記號可以參考。題目太多（超過 25 題）時，答對的題目可以合併成一筆 {\"no\":\"其他\",\"ok\":\"right\"}。\n" +
      "5. 數學、自然：每一題「應用題」，以及答錯或 unsure 的題目，都要寫 steps：一步一步的解題思路，3～6 步，每步一句話，用 " + w.g + " 年級聽得懂的話。" +
      "依序是：題目問什麼 → 已經知道什麼 → 要用什麼方法、怎麼列式 → 怎麼算 → 檢查答案和單位合不合理。" +
      "steps 裡不要寫出最後的答案數字，最後一步寫「最後自己算算看」之類的提示，讓小朋友自己完成；最後答案只放在 answer（給爸媽看）。其他科目不用寫 steps（空陣列）。\n" +
      "6. summary：給爸媽看的一兩句總評；kidMsg：給小朋友看的一句話（鼓勵＋要訂正哪幾題）。\n" +
      "只回傳 JSON：{\"match\":\"yes\",\"matchWhy\":\"\",\"item\":1,\"subj\":\"math\",\"title\":\"\",\"complete\":true,\"blank\":[],\"problems\":[],\"summary\":\"\",\"kidMsg\":\"\"}";
  }

  // ── 學校進度：只往前、一次最多 +1，而且要 AI 有把握 ──
  function applyProgress(name, prog){
    var g = gradeOf(name), out = [];
    var all = get("subSchool", {}) || {}, k = String(name).toLowerCase(), cur = {};
    try{ cur = window.SubSync && SubSync.school ? Object.assign({}, SubSync.school(name)) : Object.assign({}, all[k] || {}); }catch(_){ cur = Object.assign({}, all[k] || {}); }
    var changed = false;
    (prog || []).forEach(function(p){
      if (!p || !PRE[p.subj] || p.sure !== "high" || !(+p.unit > 0)) return;
      var pre = PRE[p.subj] + g + "a", now = +cur[pre] || 0, to = +p.unit;
      if (now && (to <= now || to > now + 1)) return;
      cur[pre] = to; changed = true; out.push(SUBJ[p.subj] + " → 第 " + to + " 單元");
    });
    if (changed){ all[k] = cur; put("subSchool", all); try{ window.SubSync && SubSync.soon && SubSync.soon(); }catch(_){} }
    return out;
  }

  // ── 畫面 ──
  var box = null, NAME = "", S = null, PHOTOS = {}, busy = false;
  var CSS = "#hwcBox{position:fixed;inset:0;z-index:2147483100;background:#0e162c;color:#fff;overflow:auto;font-family:system-ui,-apple-system,'PingFang TC',sans-serif;-webkit-overflow-scrolling:touch}" +
    "#hwcBox .in{max-width:760px;margin:0 auto;padding:18px 16px 60px}" +
    "#hwcBox .card{background:rgba(255,255,255,.08);border-radius:16px;padding:14px 16px;margin:12px 0}" +
    "#hwcBox h2{font-size:22px;margin:0 0 8px}#hwcBox h3{font-size:19px;margin:0 0 8px}" +
    "#hwcBox .big{display:inline-block;font-size:19px;padding:12px 20px;border-radius:14px;border:0;background:#2f9e44;color:#fff;font-weight:700;margin:4px 6px 4px 0}" +
    "#hwcBox .big.blue{background:#3b5bdb}#hwcBox .big[disabled]{opacity:.45}" +
    "#hwcBox .sm{font-size:15px;padding:6px 12px;border-radius:10px;border:1px solid #8aa0ff;background:transparent;color:#cfd8ff;margin:2px}" +
    "#hwcBox .ok{color:#8fe3a0}#hwcBox .bad{color:#ff9aa8}#hwcBox .warn{color:#ffd84d}#hwcBox .mut{color:#9fb0e8;font-size:14px}" +
    "#hwcBox .pg{display:flex;gap:12px;align-items:flex-start}#hwcBox .pg img{width:96px;border-radius:8px;flex:none}" +
    "#hwcBox details{margin:6px 0;background:rgba(0,0,0,.2);border-radius:10px;padding:6px 10px}#hwcBox summary{cursor:pointer;font-size:16px}" +
    "#hwcBox ol{margin:6px 0 4px 20px;padding:0}#hwcBox li{margin:3px 0;line-height:1.6}" +
    "#hwcBox .think{display:flex;align-items:center;gap:12px;font-size:17px;color:#cfd8ff}";
  function ensure(){
    if (box) return;
    var st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);
    box = document.createElement("div"); box.id = "hwcBox"; document.body.appendChild(box);
    box.addEventListener("click", onClick);
    box.addEventListener("change", onFile);
  }
  function open(name){
    NAME = String(name || ""); if (!NAME) return;
    ensure(); S = state(NAME); box.style.display = "block"; render();
  }
  function close(){ if (box) box.style.display = "none"; try{ window.UseTime && UseTime.check(); }catch(_){} }
  function thinking(msg){
    var bot = window.AIBot ? AIBot.html("think", 64) : "🤔";
    return '<div class="think">' + bot + "<span>" + esc(msg) + "</span></div>";
  }
  function fileBtn(id, label, cls){
    // capture：只能用相機當場拍（不能從相簿選舊照片）
    return '<label class="big ' + (cls || "") + '" style="cursor:pointer">' + label + '<input type="file" accept="image/*" capture="environment" data-k="' + id + '" style="display:none"></label>';
  }
  function matchTxt(m, why, what){
    if (m === "yes") return '<span class="ok">✅ 是 ' + esc(NAME) + " 的" + what + "</span>";
    if (m === "no") return '<span class="bad">❌ 這好像不是 ' + esc(NAME) + " 的" + what + "（" + esc(why || "") + "）</span>";
    return '<span class="warn">❓ 看不出是誰的' + what + "（會告訴爸媽）</span>";
  }
  function bookHtml(){
    var b = S.book;
    if (busy === "book") return '<div class="card"><h3>① 拍聯絡簿</h3>' + thinking("AI 老師正在看聯絡簿…") + "</div>";
    if (!b) return '<div class="card"><h3>① 先拍今天的聯絡簿</h3><div class="mut" style="margin-bottom:8px">整頁拍清楚，要看得到日期和作業。AI 會讀出今天的作業，也會順便記下學校上到哪裡。</div>' + fileBtn("book", "📷 拍聯絡簿") + (S.bookErr ? '<div class="bad">' + esc(S.bookErr) + "</div>" : "") + "</div>";
    var items = (b.items || []).map(function(it, i){
      var n = S.pages.filter(function(p){ return +p.item === i + 1 && p.match !== "no"; }).length;
      return "<li>[" + esc(SUBJ[it.subj] || it.subj) + "] " + esc(it.text) + " " + (n ? '<span class="ok">📷 ' + n + " 張</span>" : it.photo === false ? '<span class="mut">（不用拍）</span>' : '<span class="warn">⬜ 還沒拍</span>') + "</li>";
    }).join("");
    return '<div class="card"><h3>① 聯絡簿 ' + (b.date ? esc(b.date) : "") + "</h3>" +
      "<div>" + matchTxt(b.match, b.matchWhy, "聯絡簿") + "</div>" +
      (b.isToday === false ? '<div class="warn">⚠️ 日期好像不是今天，會告訴爸媽</div>' : "") +
      "<div style=\"margin-top:8px\"><b>今天的作業</b><ol>" + (items || "<li>沒有讀到作業</li>") + "</ol></div>" +
      ((b.progress || []).length ? '<div class="mut">🏫 學校進度：' + b.progress.map(function(p){ return esc(SUBJ[p.subj] || p.subj) + " " + esc(p.text); }).join("、") + "</div>" : "") +
      ((S.progMoved || []).length ? '<div class="ok">📍 已更新學習進度：' + esc(S.progMoved.join("、")) + "</div>" : "") +
      ((b.notes || []).length ? '<div class="mut">📝 ' + b.notes.map(esc).join("；") + "</div>" : "") +
      '<div style="margin-top:6px"><button class="sm" data-a="rebook">重拍聯絡簿</button></div></div>';
  }
  function probHtml(p){
    var wrong = (p.problems || []).filter(function(x){ return x.ok === "wrong"; }), unsure = (p.problems || []).filter(function(x){ return x.ok === "unsure"; });
    var right = (p.problems || []).filter(function(x){ return x.ok === "right"; });
    var withSteps = (p.problems || []).filter(function(x){ return (x.steps || []).length; });
    var h = "";
    wrong.concat(unsure).forEach(function(x){
      h += '<details open><summary>' + (x.ok === "wrong" ? '<span class="bad">✏️ 第 ' : '<span class="warn">🔍 第 ') + esc(x.no) + " 題" + (x.ok === "wrong" ? "可能寫錯了" : "請自己再檢查一次") + "</span></summary>" +
        (x.kid ? '<div class="mut">你寫的：' + esc(x.kid) + "</div>" : "") + (x.why ? "<div>" + esc(x.why) + "</div>" : "") +
        ((x.steps || []).length ? "<div style=\"margin-top:4px\"><b>🧠 解題思路</b><ol>" + x.steps.map(function(s){ return "<li>" + esc(s) + "</li>"; }).join("") + "</ol></div>" : "") + "</details>";
    });
    withSteps.filter(function(x){ return x.ok === "right"; }).forEach(function(x){
      h += "<details><summary>🧠 第 " + esc(x.no) + " 題解題思路（你答對了！）</summary><ol>" + x.steps.map(function(s){ return "<li>" + esc(s) + "</li>"; }).join("") + "</ol></details>";
    });
    return {html: h, w: wrong.length, u: unsure.length, r: right.length};
  }
  function pagesHtml(){
    if (!S.book) return "";
    var list = S.pages.map(function(p, i){
      var pr = probHtml(p), img = PHOTOS[p.id] ? '<img src="' + PHOTOS[p.id].small + '">' : '<div style="width:96px;height:120px;border-radius:8px;background:#223;display:flex;align-items:center;justify-content:center;font-size:30px;flex:none">📄</div>';
      return '<div class="card"><div class="pg">' + img + '<div style="flex:1;min-width:0">' +
        "<h3>" + esc(p.title || "第 " + (i + 1) + " 張") + "</h3>" +
        "<div>" + matchTxt(p.match, p.matchWhy, "作業") + "</div>" +
        (p.dup ? '<div class="warn">⚠️ 這張跟 ' + esc(p.dup) + " 拍過的照片很像，會告訴爸媽</div>" : "") +
        "<div>" + (p.complete ? '<span class="ok">✅ 都寫完了</span>' : '<span class="bad">⬜ 還沒寫完' + ((p.blank || []).length ? "：第 " + p.blank.map(esc).join("、") + " 題" : "") + "</span>") + "</div>" +
        '<div class="mut">答對 ' + pr.r + " 題" + (pr.w ? "、可能寫錯 " + pr.w + " 題" : "") + (pr.u ? "、要再檢查 " + pr.u + " 題" : "") + "</div>" +
        (p.kidMsg ? '<div style="margin-top:4px">' + tBh(p.model) + '🤖 ' + esc(p.kidMsg) + "</div>" : "") +
        "</div></div>" + pr.html +
        '<div style="margin-top:6px"><button class="sm" data-a="del" data-i="' + i + '">🗑️ 刪掉這張（訂正後重拍）</button></div></div>';
    }).join("");
    var add = busy === "page" ? '<div class="card">' + thinking("AI 老師正在一題一題檢查（可能要 30 秒到 1 分鐘）…") + "</div>"
      : S.pages.length >= MAXPAGES ? '<div class="mut">今天最多拍 ' + MAXPAGES + " 張</div>"
      : '<div class="card"><h3>② 拍作業</h3><div class="mut" style="margin-bottom:8px">一次拍一頁，要拍到姓名和題目。寫錯的訂正好，刪掉舊的再重拍一次。</div>' + fileBtn("page", "📷 拍一頁作業", "blue") + (S.pageErr ? '<div class="bad">' + esc(S.pageErr) + "</div>" : "") + "</div>";
    return list + add;
  }
  function sendHtml(){
    if (!S.book) return "";
    if (busy === "send") return '<div class="card">' + thinking("正在送給爸爸媽媽…") + "</div>";
    var need = (window.UseTime && UseTime.hwLeft) ? UseTime.hwLeft(NAME) : [];
    var cmd = need.map(function(k){ return "「" + (k === "eng" ? "英文作業 " : "作業 ") + NAME + "」"; }).join("、");
    if (S.sent) return '<div class="card"><h3>③ 已經送給爸媽了 ✅</h3><div>爸媽看過照片後，在 LINE 打 ' + esc(cmd || "「作業 " + NAME + "」") + " 確認，這裡就會自動打開。</div>" +
      '<div class="mut" style="margin-top:6px">又拍了新的照片（例如訂正好了）可以再送一次。</div>' +
      (S.dirty ? '<button class="big" data-a="send">📨 再送一次給爸媽</button>' : "") + (S.sendErr ? '<div class="bad">' + esc(S.sendErr) + "</div>" : "") + "</div>";
    var ok = S.pages.length > 0;
    return '<div class="card"><h3>③ 送給爸媽確認</h3><div class="mut">爸媽會在 LINE 看到 AI 檢查的結果和照片，確認後就解鎖。</div>' +
      '<button class="big" data-a="send"' + (ok ? "" : " disabled") + '>📨 送給爸媽</button>' + (ok ? "" : '<div class="mut">先拍至少一頁作業</div>') +
      (S.sendErr ? '<div class="bad">' + esc(S.sendErr) + "</div>" : "") + "</div>";
  }
  function render(){
    if (!box || box.style.display === "none") return;
    var y = box.scrollTop;
    box.innerHTML = '<div class="in"><div style="display:flex;justify-content:space-between;align-items:center"><h2>📷 拍照檢查作業 — ' + esc(NAME) + "</h2>" +
      '<button class="sm" data-a="close">← 回去</button></div>' + bookHtml() + pagesHtml() + sendHtml() + "</div>";
    box.scrollTop = y;
  }
  function onClick(e){
    var t = e.target.closest ? e.target.closest("[data-a]") : null; if (!t) return;
    var a = t.getAttribute("data-a");
    if (a === "close") return close();
    if (busy) return;
    if (a === "rebook"){ if (confirm("要重拍聯絡簿嗎？")){ S.book = null; save(NAME, S); render(); } return; }
    if (a === "del"){ var i = +t.getAttribute("data-i"); if (confirm("刪掉這張？")){ S.pages.splice(i, 1); S.dirty = 1; save(NAME, S); render(); } return; }
    if (a === "send") return send();
  }
  function onFile(e){
    var inp = e.target; if (!inp || inp.type !== "file" || !inp.files || !inp.files[0]) return;
    var kind = inp.getAttribute("data-k"), f = inp.files[0];
    if (kind === "book") doBook(f); else if (kind === "page") doPage(f);
  }
  function doBook(f){
    busy = "book"; S.bookErr = ""; render();
    loadImg(f).then(function(im){
      var big = shrink(im, 1600, 0.85);
      PHOTOS.book = {big: shrink(im, 1100, 0.7), small: shrink(im, 240, 0.6)};
      return ai(bookPrompt(NAME), big);
    }).then(function(j){
      if (j.isContactBook === false) throw new Error("這張好像不是聯絡簿，請拍今天的聯絡簿");
      if (j.match === "no") throw new Error("這好像不是 " + NAME + " 的聯絡簿（" + (j.matchWhy || "") + "）。如果拿錯了請換對的；如果是帳號選錯，回去選「我是…」");
      S.book = {match: j.match || "unknown", matchWhy: j.matchWhy || "", date: j.date || "", isToday: j.isToday, items: (j.items || []).slice(0, 15), progress: (j.progress || []).slice(0, 8), notes: (j.notes || []).slice(0, 6), model: j._model, t: Date.now()};
      S.progMoved = applyProgress(NAME, S.book.progress); S.dirty = 1;
      save(NAME, S);
    }).catch(function(err){ S.bookErr = err.message || String(err); })
      .then(function(){ busy = false; render(); });
  }
  function doPage(f){
    busy = "page"; S.pageErr = ""; render();
    var id = "p" + Date.now(), shot = null;
    loadImg(f).then(function(im){
      shot = {big: shrink(im, 1100, 0.7), small: shrink(im, 240, 0.6)};
      var fp = fingerprint(im), dup = seenBefore(NAME, fp);
      shot.dup = dup;
      return ai(pagePrompt(NAME, S), shrink(im, 1600, 0.85));
    }).then(function(j){
      if (j.match === "no") throw new Error("這好像不是 " + NAME + " 的作業（" + (j.matchWhy || "") + "）。請拍自己的作業。");
      PHOTOS[id] = shot;
      var probs = (j.problems || []).slice(0, 60).map(function(x){ return {no: String(x.no == null ? "" : x.no), ok: /^(right|wrong|unsure)$/.test(x.ok) ? x.ok : "unsure", kid: x.kid || "", why: x.why || "", answer: x.answer == null ? "" : String(x.answer), steps: (x.steps || []).slice(0, 8)}; });
      S.pages.push({id: id, item: +j.item || 0, subj: j.subj || "other", title: j.title || "", match: j.match || "unknown", matchWhy: j.matchWhy || "", complete: j.complete !== false, blank: (j.blank || []).slice(0, 30), problems: probs, summary: j.summary || "", kidMsg: j.kidMsg || "", dup: shot.dup || "", model: j._model, t: Date.now()});
      S.dirty = 1; save(NAME, S);
    }).catch(function(err){ S.pageErr = err.message || String(err); })
      .then(function(){ busy = false; render(); });
  }

  // ── 送給爸媽：機器人 hwcheck（有照片），舊版機器人改用 notify（只有文字）──
  function report(withAnswers){
    var b = S.book || {}, L = [], hm = new Date();
    L.push("📚 " + NAME + " 交作業了（" + (hm.getMonth() + 1) + "/" + hm.getDate() + " " + hm.getHours() + ":" + ("0" + hm.getMinutes()).slice(-2) + "）");
    L.push("聯絡簿" + (b.date ? " " + b.date : "") + "：" + (b.match === "yes" ? "✅ 是 " + NAME + " 的" : b.match === "no" ? "❌ 不像是 " + NAME + " 的" : "❓ 看不出是誰的") + (b.isToday === false ? "　⚠️ 日期不是今天" : ""));
    if ((b.items || []).length){
      L.push("今天的作業：");
      b.items.forEach(function(it, i){
        var ps = S.pages.filter(function(p){ return +p.item === i + 1; }), w = 0, u = 0, inc = 0;
        ps.forEach(function(p){ p.problems.forEach(function(x){ if (x.ok === "wrong") w++; if (x.ok === "unsure") u++; }); if (!p.complete) inc++; });
        L.push((i + 1) + ". " + it.text + "：" + (ps.length ? "📷 " + ps.length + " 張" + (inc ? "・⬜ 沒寫完" : "・寫完") + (w ? "・可能錯 " + w + " 題" : "・沒看到錯") + (u ? "・" + u + " 題 AI 看不清" : "") : it.photo === false ? "（不用拍）" : "⬜ 沒有照片"));
      });
    }
    var extra = S.pages.filter(function(p){ return !(+p.item > 0); });
    if (extra.length) L.push("其他照片：" + extra.map(function(p){ return p.title || SUBJ[p.subj] || "作業"; }).join("、"));
    var warn = [];
    S.pages.forEach(function(p){
      if (p.match === "no") warn.push("❌ " + (p.title || "一張作業") + " 不像是 " + NAME + " 的（" + p.matchWhy + "）");
      else if (p.match !== "yes") warn.push("❓ " + (p.title || "一張作業") + " 看不出是誰的");
      if (p.dup) warn.push("⚠️ " + (p.title || "一張作業") + " 跟 " + p.dup + " 的照片很像");
    });
    if (warn.length) L.push("帳號／照片檢查：\n" + warn.join("\n"));
    var errs = [];
    S.pages.forEach(function(p){ p.problems.forEach(function(x){ if (x.ok === "wrong") errs.push("・" + (p.title || SUBJ[p.subj] || "") + " 第 " + x.no + " 題：" + (x.why || "") + (withAnswers && x.answer ? "（答案 " + x.answer + "）" : "")); }); });
    if (errs.length) L.push("AI 看到可能寫錯的：\n" + errs.slice(0, 12).join("\n") + (errs.length > 12 ? "\n…還有 " + (errs.length - 12) + " 題" : ""));
    if ((b.progress || []).length) L.push("🏫 學校進度：" + b.progress.map(function(p){ return (SUBJ[p.subj] || p.subj) + " " + p.text; }).join("、") + ((S.progMoved || []).length ? "（App 已更新：" + S.progMoved.join("、") + "）" : ""));
    if ((b.notes || []).length) L.push("📝 " + b.notes.join("；"));
    return L.join("\n");
  }
  function send(){
    var url = get("ptCloudUrl", ""), key = get("ptCloudKey", "");
    if (!url || !key){ S.sendErr = "這台還沒有連到 LINE 機器人，請爸媽直接檢查"; render(); return; }
    busy = "send"; S.sendErr = ""; render();
    var need = (window.UseTime && UseTime.hwNeed) ? UseTime.hwNeed(NAME) : ["school"];
    var photos = [];
    if (PHOTOS.book) photos.push({n: "0-聯絡簿", d: PHOTOS.book.big});
    S.pages.forEach(function(p, i){ if (PHOTOS[p.id]) photos.push({n: (i + 1) + "-" + (p.title || SUBJ[p.subj] || "作業").replace(/[\\\/:*?"<>|]/g, ""), d: PHOTOS[p.id].big}); });
    var detail = S.pages.map(function(p, i){
      return (i + 1) + ". " + (p.title || SUBJ[p.subj] || "作業") + "\n" + (p.summary ? p.summary + "\n" : "") + p.problems.filter(function(x){ return x.ok !== "right" || (x.steps || []).length; }).map(function(x){
        return "  第 " + x.no + " 題 " + ({right: "✅", wrong: "❌", unsure: "❓"}[x.ok]) + (x.kid ? " 寫：" + x.kid : "") + (x.answer ? "｜答案：" + x.answer : "") + (x.why ? "｜" + x.why : "") + ((x.steps || []).length ? "\n    思路：" + x.steps.join(" → ") : "");
      }).join("\n");
    }).join("\n\n");
    var body = {key: key, action: "hwcheck", name: NAME, day: S.d, need: need, text: report(false), detail: report(true) + "\n\n── 每一題 ──\n" + detail,
      book: S.book, pages: S.pages.map(function(p){ return {subj: p.subj, title: p.title, item: p.item, match: p.match, complete: p.complete, w: p.problems.filter(function(x){ return x.ok === "wrong"; }).length, u: p.problems.filter(function(x){ return x.ok === "unsure"; }).length, r: p.problems.filter(function(x){ return x.ok === "right"; }).length, wrong: p.problems.filter(function(x){ return x.ok === "wrong"; }).map(function(x){ return x.why; }).slice(0, 10)}; }),
      photos: photos};
    function post(b){ return fetch(url, {method: "POST", body: JSON.stringify(b)}).then(function(r){ return r.json(); }); }
    post(body).then(function(j){
      if (j && j.ok) return j;
      if (j && /不認得/.test(j.error || "")){   // 機器人還沒更新：只傳文字（不含答案，群組裡小朋友也看得到）
        return post({key: key, action: "notify", name: NAME, text: report(false) + "\n👉 檢查沒問題就打「作業 " + NAME + "」" + (need.indexOf("eng") >= 0 ? "、「英文作業 " + NAME + "」" : "") + "\n（照片要更新機器人才看得到）"});
      }
      throw new Error((j && j.error) || "送不出去");
    }).then(function(j){
      if (!j || !j.ok) throw new Error((j && j.error) || "送不出去");
      S.sent = Date.now(); S.dirty = 0; save(NAME, S);
    }).catch(function(err){ S.sendErr = "送不出去：" + (err.message || err) + "（等一下再試）"; })
      .then(function(){ busy = false; render(); });
  }
  window.HWCheck = {open: open, close: close, state: state, _report: report, _prompts: {book: bookPrompt, page: pagePrompt}, _applyProgress: applyProgress};
})();

// 2026-12-16 家長：考寫、考唸要有單字的圖案。
// ① 有課本的圖（家長在英文 App 單字卡頁「📷 家長：拍課本配圖」剪的，存在這台的 IndexedDB engCards）就用課本的圖
// ② 沒有就用這裡配好的表情符號（補習班 Tree House 9／5 的單字）
// 英文 App（index.html）和學科測驗（subjects.html）都用這個檔。課本的圖不放在程式裡（有版權），只存在家裡的裝置和家長的雲端。
(function(){
  var E = {
    // ── Yuna：Tree House 9 ──
    "bully": "😠", "introduce him to (someone)": "🤝", "measure the cloth": "📏", "pick on": "😣", "put on a play": "🎭",
    "video camera": "📹", "a fantastic concert": "🎤", "camera": "📷", "Get your picture in the newspaper.": "📰", "Give (someone) a big hand.": "👏",
    "prepare for a show": "🎬", "reporter": "🎙️", "I'll be right back.": "🔙", "It's none of your business.": "🙅", "make puppets": "🧸",
    "pass by a theater": "🎦", "photographer": "📸", "right away": "⚡", "a lousy movie": "👎", "best buddies": "👬",
    "Break a leg!": "🍀", "design costumes": "👗", "record the show": "⏺️", "take a group photo": "🤳", "take a group photo (photograph)": "🤳",
    "beat (someone) up": "👊", "behave well": "😇", "blame": "👉", "impolite": "😝", "now and then": "🔁", "warn": "⚠️",
    "Drive (someone) crazy.": "🤯", "get along with others": "🤗", "listen to both sides of the story": "👂", "on purpose": "😈", "tell on": "🗣️",
    "threaten to hurt": "😡", "Bite off more than you can chew.": "😵", "care about": "💗", "exhausted": "😫", "think twice": "🤔",
    "treat others politely": "🙇", "trip": "🤕", "by accident": "😬", "catch up to": "🏃", "get in trouble": "😰",
    "get revenge (on)": "😤", "Shut up!": "🤐", "successful": "🏆",
    "feel sorry for (someone)": "🥺", "lean against a tree": "🌳", "punish the thief (thieves)": "👮", "respect your elders": "👴", "restroom": "🚻",
    "stranger": "🕵️", "a blank piece of paper": "📄", "check e-mail": "📧", "get a computer virus": "🦠", "play a video": "▶️",
    "use the Internet": "🌐", "volunteer to help": "🙋", "donate old clothing": "👕", "explain the plan": "🗺️", "fold a blanket": "🛏️",
    "in the front of the bus": "🚌", "pass out lunchboxes": "🍱", "send a message": "💬", "depend on your parents": "👨‍👩‍👧", "give out your e-mail address": "📮",
    "in the back of the bus": "🚍", "plan a field trip": "🗓️", "sharpen a pencil": "✏️", "show up on time": "⏰",
    "cheap": "🏷️", "a hotel guest": "🏨", "a tropical island": "🏝️", "a wounded pirate": "🏴‍☠️", "obey the rules": "📜",
    "read a map": "🗺️", "a missing sailor": "⚓", "an old village": "🏘️", "fight in a war": "⚔️", "my favorite trip": "🧳",
    "sail around the world": "⛵", "the ship's crew": "🚢", "a familiar face": "😊", "a modern city": "🏙️", "expensive": "💎",
    "explore the jungle": "🌴", "pay for the ticket": "🎫", "search for treasure": "🔎", "break the rules": "🚫", "discover an ancient temple": "🛕",
    "get to know (someone)": "👋", "go on an adventure": "🧭", "Keep your lips sealed.": "🤫", "receive a letter": "✉️", "draw a sword": "🗡️",
    "fire a gun": "💥", "greedy": "🤑", "impatient": "😤", "patient": "😌", "refuse to join": "🙅‍♂️",
    "appear in the sky": "🌠", "rotten": "🍂", "ruin the captain's diary": "📓", "sneak out": "🐾", "spill most of the beer": "🍺",
    "trade places": "🔄", "bury the treasure": "💰", "eat the rest of the food": "🍽️", "give up": "🏳️", "put up a flag": "🚩",
    "reach the shore": "🏖️", "take down a flag": "🏁", "share none of the money": "💵", "shoot at the enemy": "🎯", "steal all of the gold coins": "🪙",
    "take over the fort": "🏰", "throw a knife (knives)": "🔪", "tie a knot": "🪢", "a low hill": "⛰️", "free the prisoner": "🔓",
    "have a meeting": "👥", "make a deal": "🤝", "steer a ship": "☸️", "vote for a leader": "🗳️", "a rough sea": "🌊",
    "a wild animal": "🐅", "enjoy hiking along the coast": "🥾", "nature": "🌿", "sunset": "🌇", "turn a rowboat over": "🚣",
    "fresh water": "💧", "keep your word": "🤞", "out of the corner of my eye": "👀", "paddle a canoe": "🛶", "sunrise": "🌅",
    "wander around": "🚶", "a high waterfall": "🏞️", "do your best": "💪", "dry land": "🏜️", "give (someone) your word": "🤙",
    "make a list of names": "📝", "relax on the beach": "⛱️",
    "a long holiday": "🏖️", "autumn": "🍁", "make cranberry sauce": "🍒", "play a board game": "🎲", "play football": "🏈",
    "watch a Thanksgiving Day parade": "🎈", "bake a pumpkin pie": "🥧", "boil peas": "🫛", "corn on the cob": "🌽", "enjoy dessert": "🍰",
    "mashed potatoes and gravy": "🥔", "turkey and stuffing": "🦃",
    // ── Howard：Tree House 5 ──
    "easy": "👌", "put down": "⬇️", "stay inside": "🏠", "turn on the TV": "📺", "typhoon": "🌀",
    "close the door": "🚪", "clouds": "☁️", "cloudy": "🌥️", "go outside": "🌳", "open the window": "🪟",
    "give...to": "🎁", "give to": "🎁", "pick up": "🫴", "rain": "🌧️", "rainy": "☔", "take...from": "🤲", "take from": "🤲",
    "dangerous": "⚠️", "storm": "⛈️", "turn off the computer": "💻", "wind": "🌬️", "windy": "🍃",
    "run upstairs": "⬆️", "shake the gift": "🎁", "time to eat": "🍚", "wake up": "⏰", "What's the matter?": "😟",
    "answer the telephone": "☎️", "blow away": "💨", "cell phone": "📱", "couch": "🛋️", "go downstairs": "⬇️",
    "across the street": "🚸", "in the dining room": "🍽️", "in the kitchen": "🍳", "in the living room": "🛋️", "on the balcony": "🪴",
    "during dinner": "🍲", "flashlight": "🔦", "It's raining cats and dogs.": "🌧️", "time for bed": "🛌", "under the stairs": "🪜",
    "fall down": "🤸", "get up": "🧍", "hurry": "🏃", "meet at the bus stop": "🚏", "mouths fall open": "😮",
    "drive a truck": "🚚", "fall over": "🤕", "make a mess": "🧦", "pull": "🫷", "push": "🫸",
    "bring...to": "🎒", "bring to": "🎒", "cheer": "🙌", "crowded": "👨‍👩‍👧‍👦", "cut up": "🪚", "make a pile of wood": "🪵",
    "lift": "🏋️", "miss Grandma": "👵", "put on gloves": "🧤", "take off boots": "🥾", "walk around the neighborhood": "🏘️",
    "earth": "🌍", "month": "📅", "planet": "🪐", "science museum": "🏛️", "year": "🗓️",
    "dig a hole": "⛏️", "find": "🔍", "pay attention": "👀", "scientist": "🧑‍🔬", "skeleton": "🦴",
    "have an idea": "💡", "It's made of clay.": "🏺", "look around": "👀", "point at": "👉", "promise to be good": "🤞",
    "fall": "🍂", "jump up and down": "🦘", "spring": "🌸", "summer": "☀️", "winter": "⛄",
    "crawl into the tunnel": "🕳️", "follow the trail": "👣", "climb up the hill": "🧗", "understand": "💡", "move": "📦",
    "rocks": "🪨", "light": "💡", "noise": "🔊", "forest": "🌲",
    "a long tail": "🐒", "a small mouth": "👄", "sharp teeth": "🦈", "big eyes": "👀", "short legs": "🐕",
    "an hour ago": "🕐", "twenty minutes ago": "⏱️", "thirty seconds ago": "⏱️", "three days ago": "📆",
    "Hold your horses.": "🐴", "Don't be a chicken!": "🐔", "take pictures": "📷", "take a break": "☕", "make fun of": "😜",
    "daydream": "💭", "pretend": "🎭", "classroom": "🏫", "news": "📰", "proud of their child": "🥰",
    "famous": "⭐", "dark": "🌑", "bright": "🌞", "important": "❗", "different": "🔀",
    "confused": "😕", "ready": "✅", "weak": "🥴", "rich": "💰", "poor": "🪫", "thick": "📚",
    "tell me the rules": "📋", "make friends": "🧑‍🤝‍🧑", "try to cheat": "👀", "live": "🏡",
    "camp": "🏕️", "fish": "🎣", "hike": "🥾",
    "across the grass": "🌱", "along the stream": "🏞️", "around the bushes": "🌿", "between the rocks": "🪨", "over the mountains": "🏔️",
    "through the woods": "🌲", "curious": "🧐", "dizzy": "😵‍💫", "sleepy": "😪",
    "first": "🥇", "second": "🥈", "third": "🥉", "last": "🔚",
    "disappear": "🫥", "exercise": "🤸", "remember": "🧠", "go in and out": "🚪", "get away from": "🏃‍♂️",
    "get caught by": "🪤", "know how to climb": "🧗", "turn around": "🔄", "again": "🔁", "voice": "🗣️",
    "ground": "🟫", "leaves": "🍃", "be about to jump": "🐸", "close to": "🤏", "far from": "🔭",
    "the same": "🟰", "good": "👍", "bad": "👎", "round": "⚪", "shiny": "✨",
    "bother": "😒", "bounce": "🏀", "burn": "🔥", "drop": "💧", "grow": "🌱", "show": "🖼️", "wave": "👋",
    "cross the river": "🌉", "shake your head": "🙅", "shortcut": "↪️", "snow": "❄️",
    "crazy": "🤪", "strange": "👽", "helpful": "🤝", "polite": "🙇", "rude": "😛",
    "above": "⬆️", "below": "⬇️", "all day long": "🌞", "Don't worry.": "😌"
  };
  // 比對用：小寫、拿掉 (someone)、…、標點
  function key(en){ return String(en || "").toLowerCase().replace(/[’‘`]/g, "'").replace(/\((someone|something|photograph|thieves|knives|on)\)/g, " ").replace(/\.\.\.|…/g, " ").replace(/[^a-z0-9' ]/g, " ").replace(/\s+/g, " ").trim(); }
  var K = {};
  Object.keys(E).forEach(function(k){ K[key(k)] = E[k]; });
  function emoji(en){ return K[key(en)] || ""; }
  // 英文 App 的單字本（localStorage vocabSets）裡，同一個字有沒有剪好的課本圖
  function pidOf(en, rid){
    var k = key(en), best = "";
    if (!k) return "";
    try{
      var sets = JSON.parse(localStorage.getItem("vocabSets") || "[]");
      for (var i = 0; i < sets.length; i++){
        var st = sets[i]; if (!st || !st.words) continue;
        for (var j = 0; j < st.words.length; j++){
          var w = st.words[j];
          if (!w || !w.pid || w.noPic || key(w.en) !== k) continue;
          if (!rid || st.owner === rid) return w.pid;
          best = best || w.pid;
        }
      }
    }catch(_){}
    return best;
  }
  var dbP = null;
  function db(){
    return dbP || (dbP = new Promise(function(res, rej){
      try{ var r = indexedDB.open("engCards", 1); r.onupgradeneeded = function(){ r.result.createObjectStore("img"); }; r.onsuccess = function(){ res(r.result); }; r.onerror = function(){ rej(r.error); }; }catch(e){ rej(e); }
    }));
  }
  function img(pid){
    if (!pid) return Promise.resolve("");
    return db().then(function(d){ return new Promise(function(res){ try{ var q = d.transaction("img").objectStore("img").get(pid); q.onsuccess = function(){ res(q.result || ""); }; q.onerror = function(){ res(""); }; }catch(_){ res(""); } }); }).catch(function(){ return ""; });
  }
  // 放進一個框：先放表情符號，課本的圖找到了再換掉
  function fill(box, en, rid){
    if (!box) return;
    var e = emoji(en);
    box.innerHTML = "";
    if (e){ var s = document.createElement("span"); s.className = "wpEmo"; s.textContent = e; box.appendChild(s); }
    box.hidden = !e;
    var pid = pidOf(en, rid); if (!pid) return;
    var want = key(en); box.dataset.wp = want;
    img(pid).then(function(u){
      if (!u || box.dataset.wp !== want) return;
      box.innerHTML = ""; var im = document.createElement("img"); im.className = "wpImg"; im.src = u; im.alt = en; box.appendChild(im); box.hidden = false;
    });
  }
  window.WORD_EMOJI = E;
  window.WordPic = {key: key, emoji: emoji, pidOf: pidOf, img: img, fill: fill};
})();

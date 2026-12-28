/* B"H. Review of skills 1-4, 1-8 or 1-12. Questions come from review-data.js. */
(function () {
  "use strict";
  var D = REVIEW_DATA;
  var last = parseInt((/[?&]to=(\d+)/.exec(location.search) || [])[1], 10);
  if (last !== 4 && last !== 8 && last !== 12) last = 4;
  var perSkill = { 4: 5, 8: 3, 12: 2 }[last];
  var NAMES = ["", "זָכָר וּנְקֵבָה", "יָחִיד וְרַבִּים", "מִלִּים", "שָׁרָשִׁים", "פֵּרוּשׁ הַשָּׁרָשִׁים", "יוֹנָה פּוֹרֵחַ", "שָׁרָשִׁים", "תְּחִילִיּוֹת", "אוֹתִיּוֹת תַּנְיָ״א", "קָמַץ ה׳ – אֶל", "שָׁרָשִׁים", "זְמַן הֹוֶה"];
  var app = document.getElementById("app");

  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
  function one(a) { return a[Math.floor(Math.random() * a.length)]; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  var HEB = /[\u0590-\u05FF](?:[\u0590-\u05FF ,\/'\u05F3\u05F4–-]*[\u0590-\u05FF])?/g;
  function rich(s) { return esc(s).replace(HEB, function (m) { return '<bdi class="he" lang="he" dir="rtl">' + m + "</bdi>"; }); }
  function he(s) { return '<span class="he" lang="he" dir="rtl">' + esc(s) + "</span>"; }
  function clusters(w) { return w.match(/[\u05D0-\u05EA][\u0591-\u05C7]*/g) || []; }
  function plain(s) { var f = { "ך": "כ", "ם": "מ", "ן": "נ", "ץ": "צ", "ף": "פ" }; return s.replace(/[^\u05D0-\u05EA]/g, "").replace(/[ךםןץף]/g, function (c) { return f[c]; }); }
  // are the letters of the root in the word, in order?
  function fits(root, word) { var r = plain(root), w = plain(word), i = 0; for (var k = 0; k < w.length; k++) if (w.charAt(k) === r.charAt(i)) i++; return i === r.length; }
  // a question: prompt, word (html), opts [[key, html]], right key, why (text), label (for the missed list)
  function q(s, prompt, word, cls, opts, right, why, label) { return { s: s, prompt: prompt, word: word, cls: cls, opts: opts, right: right, why: why.replace(/([?!…])\./g, "$1"), label: label }; }
  function rootOpt(r, m) { return [r, he(r) + (m ? esc(m) : "")]; }

  var ZN = { z: "זָכָר", n: "נְקֵבָה" };
  var TY = { yachid: ["יָחִיד", "One זָכָר"], yechida: ["יְחִידָה", "One נְקֵבָה"], rabim: ["רַבִּים", "More than one זָכָר"], rabos: ["רַבּוֹת", "More than one נְקֵבָה"] };
  var WHO = { I: "I will", Y: "You will", H: "He will", S: "She will", W: "We will" };
  var LET = { I: "א", Y: "ת", H: "י", S: "ת", W: "נ" };

  // meaning of a root, or the root of a word (skills 5, 6, 7, 11)
  function rootQuestion(s, roots, words, key) {
    var by = {}; roots.forEach(function (r) { by[r[key]] = r; });
    function show(r) { return r.d || r.r; }
    if (Math.random() < 0.5) {
      var r = one(roots), others = shuffle(roots.filter(function (x) { return x !== r; })).slice(0, 3);
      return q(s, "What does this שֹׁרֶשׁ mean?", he(show(r)), "", shuffle(others.concat([r])).map(function (x) { return [x.m, esc(x.m)]; }), r.m, show(r) + " means “" + r.m + "”.", show(r));
    }
    var w = one(words), a = by[w.r];
    var wrong = shuffle(roots.filter(function (x) { return x !== a; })).slice(0, 3);
    var why = w.w + (w.g ? " = " + w.g + "." : " (" + w.ref + ").") + " Its שֹׁרֶשׁ is " + show(a) + ", which means “" + a.m + "”." + (w.x ? " The " + w.x + " flew away!" : "");
    return q(s, "What is the שֹׁרֶשׁ of this word?", he(w.w), "", shuffle(wrong.concat([a])).map(function (x) { return [x.r, he(show(x))]; }), a.r, why, w.w);
  }

  var MAKE = {
    1: function () {
      var x = one(D.s1);
      var why = { kh: "It ends in קָמַץ ה.", tav: "It ends in ת.", body: "It is a body part that comes in pairs.", city: "It is a city.", zbody: "It is a body part, but not one that comes in pairs.", zh: "It ends in ה, but not with a קָמַץ before it.", z: "It has no קָמַץ ה and no ת at the end." }[x.c];
      return q(1, "Is this word זָכָר or נְקֵבָה?", he(x.w), "", [["z", he(ZN.z)], ["n", he(ZN.n)]], x.g, x.w + " = " + x.en + ". " + why + " It is " + ZN[x.g] + ".", x.w);
    },
    2: function () {
      var x = one(D.s2);
      return q(2, "Which of the 4 is it?", he(x.w), "", ["yachid", "yechida", "rabim", "rabos"].map(function (k) { return [k, he(TY[k][0]) + rich(TY[k][1])]; }), x.t, x.w + " = " + x.g + ". " + TY[x.t][1] + " is " + TY[x.t][0] + ".", x.w);
    },
    3: function () {
      var T = {}; D.s3.types.forEach(function (t) { T[t.key] = t; });
      function opts(keys) { return keys.map(function (k) { return [k, he(T[k].he) + esc(T[k].en)]; }); }
      if (Math.random() < 0.6) {
        var x = one(D.s3.words);
        return q(3, "What type of word is this?", he(x.w), "", opts(["noun", "verb", "pron", "prep", "ques"]), x.type, x.w + " = " + x.g + ". The type is " + T[x.type].he + " (" + T[x.type].en + ").", x.w);
      }
      var p = one(D.s3.parts);
      var html = clusters(p.w).map(function (c, i) { return p.hl.indexOf(i) >= 0 ? "\u0001" + c + "\u0002" : c; }).join("").replace(/\u0002\u0001/g, "").replace(/\u0001/g, "<mark>").replace(/\u0002/g, "</mark>");
      return q(3, "What is the yellow part?", '<span class="he" lang="he" dir="rtl">' + html + "</span>", "", opts(["milah", "pre", "root", "suf"]), p.type, "It is a " + T[p.type].he + " (" + T[p.type].en + "). " + p.note + ".", p.w);
    },
    4: function () {
      var n = Math.random(), x;
      if (n < 0.25) {
        x = one(D.s4.rules);
        return q(4, "True or false?", rich(x.q), "text", [["t", "👍 True"], ["f", "👎 False"]], x.a ? "t" : "f", x.why, x.q);
      }
      if (n < 0.6) {
        var yes = Math.random() < 0.4; x = one(yes ? D.s4.words : D.s4.decoys);
        var right = yes ? "yes" : x.why;
        var why = yes ? x.w + " = " + x.g + ". The letters " + x.r + " are in order." : right === "order" ? "The letters are there, but the order changed." : "Another letter is mixed in between the letters of the שֹׁרֶשׁ.";
        return q(4, "Does this word have the שֹׁרֶשׁ " + x.r + "?", he(x.w), "", [["yes", "Yes, it has it"], ["order", "No, the order changed"], ["mixed", "No, a letter is mixed in"]], right, why, x.w + " (" + x.r + ")");
      }
      x = one(D.s4.words); var set = [x.r];
      shuffle(D.s4.words).forEach(function (o) { if (set.length < 4 && set.indexOf(o.r) < 0 && !fits(o.r, x.w)) set.push(o.r); });
      return q(4, "What is the שֹׁרֶשׁ of this word?", he(x.w), "", shuffle(set).map(function (r) { return rootOpt(r); }), x.r, x.w + " = " + x.g + ". Its שֹׁרֶשׁ is " + x.r + ".", x.w);
    },
    5: function () { return rootQuestion(5, D.s5.roots, D.s5.words, "r"); },
    6: function () {
      if (Math.random() < 0.4) {
        var x = one(D.s6.words.filter(function (w) { return w.f; }));
        return q(6, "Which letter of the שֹׁרֶשׁ " + x.r + " flew away?", he(x.w), "", ["י", "ו", "נ", "ה"].map(function (l) { return [l, he(l)]; }).concat([["0", "None, all 3 are here"]]), x.x || "0", x.w + " = " + x.g + ". " + (x.x ? "The " + x.x + " flew away!" : "All 3 letters are here."), x.w);
      }
      return rootQuestion(6, D.s6.roots, D.s6.words, "r");
    },
    7: function () { return rootQuestion(7, D.s7.roots, D.s7.words, "r"); },
    8: function () {
      var x = one(D.s8);
      return q(8, "What does this word mean?", he(x.w), "", shuffle(x.d.concat([x.g])).map(function (t) { return [t, esc(t)]; }), x.g, x.w + " = " + x.g + ".", x.w);
    },
    9: function () {
      var x = one(D.s9);
      return q(9, "Look at the yellow word. Who will do it?", he(x.ph).replace(esc(x.w), "<mark>" + esc(x.w) + "</mark>"), "small", ["I", "Y", "H", "S", "W"].map(function (k) { return [k, WHO[k]]; }), x.who, x.w + " = " + x.g + ". " + LET[x.who] + " in front means “" + WHO[x.who].toLowerCase().replace(/^i /, "I ") + "”. " + (x.clue || ""), x.ph);
    },
    10: function () {
      if (Math.random() < 0.35) {
        var not = Math.random() < 0.5, x = one(not ? D.s10.nots : D.s10.places);
        return q(10, "Does the ending of this word mean “to”?", he(x.w), "", [["y", "Yes, it means “to”"], ["n", "No"]], not ? "n" : "y", x.w + " = " + x.m + (not ? ", " + x.why : "") + ".", x.w);
      }
      var p = one(D.s10.places), base = p.m.slice(3);
      return q(10, "What does this word mean?", he(p.w), "", shuffle([p.m, p.bm, "from " + base, "in " + base]).map(function (t) { return [t, esc(t)]; }), p.m, p.w + " = " + p.m + ". The קָמַץ ה at the end means “to”.", p.w);
    },
    11: function () { return rootQuestion(11, D.s11.roots, D.s11.words, "id"); },
    12: function () {
      var x = one(D.s12.items), f = D.s12.para[x.root], K = { yachid: "yachid", yechida: "yechida", rabim: "rabim", rabot: "rabos" };
      return q(12, "Which form fits in the פָּסוּק?", '<span class="he" lang="he" dir="rtl">' + esc(x.pre || "") + ' <span class="blank"></span> ' + esc(x.post || "") + "</span>", "small",
        shuffle(["yachid", "yechida", "rabim", "rabot"]).map(function (k) { return [k, he(f[k]) + rich(TY[K[k]][0])]; }), x.key,
        "It is about " + x.sub + " (" + x.subg + "), so we need " + TY[K[x.key]][0] + ": " + f[x.key] + ".", (x.pre || "") + " … " + (x.post || ""));
    }
  };

  function make(s, used) { var x, n = 0; do { x = MAKE[s](); n++; } while (used[s + x.label] && n < 40); used[s + x.label] = 1; return x; }
  function mixedDeck(count) { var used = {}, out = []; for (var s = 1; s <= last; s++) for (var i = 0; i < count; i++) out.push(make(s, used)); return shuffle(out); }
  function skillDeck(s) { var used = {}, out = []; for (var i = 0; i < 10; i++) out.push(make(s, used)); return out; }

  var G = null, timer = null, wait = null;
  function stop() { clearInterval(timer); clearTimeout(wait); timer = wait = null; }
  function on(sel, fn) { Array.prototype.forEach.call(app.querySelectorAll(sel), function (b) { b.addEventListener("click", function () { fn(b); }); }); }
  function top() { try { window.scrollTo(0, 0); } catch (e) {} }

  function home() {
    stop(); G = null;
    app.innerHTML = '<h1 lang="he">חֲזָרָה</h1><h2>Review: Skills 1–' + last + '</h2><p class="sub">Everything you learned, all mixed together. New questions every time!</p>' +
      '<div class="modes"><button class="mode m1" data-m="mixed"><span class="emo">🎯</span><b>Mixed Review</b>' + perSkill * last + " questions from all " + last + ' skills</button>' +
      '<button class="mode m2" data-m="pick"><span class="emo">🔎</span><b>Pick a Skill</b>10 questions on one skill</button>' +
      '<button class="mode m3" data-m="speed"><span class="emo">⚡</span><b>Speed Round</b>60 seconds. Go!</button></div>';
    on("[data-m]", function (b) { start(b.getAttribute("data-m")); }); top();
  }
  function pickSkill() {
    stop(); var h = "<h2>Pick a skill</h2><div class='skills'>";
    for (var s = 1; s <= last; s++) h += '<button data-s="' + s + '"><b>Skill ' + s + "</b>" + he(NAMES[s]) + "</button>";
    app.innerHTML = h + '</div><button class="big light" data-home>Back</button>';
    on("[data-s]", function (b) { begin("skill", skillDeck(+b.getAttribute("data-s"))); }); on("[data-home]", home); top();
  }
  function start(m) {
    if (m === "pick") pickSkill();
    else if (m === "speed") begin("speed", mixedDeck(2));
    else begin("mixed", mixedDeck(perSkill));
  }
  function begin(mode, deck) {
    stop(); G = { mode: mode, deck: deck, i: 0, right: 0, done: 0, missed: [], by: {}, end: Date.now() + 60000 };
    if (mode === "speed") timer = setInterval(tick, 200);
    ask();
  }
  function tick() {
    var left = Math.max(0, G.end - Date.now()), bar = app.querySelector(".bar i"), t = app.querySelector("[data-time]");
    if (bar) bar.style.width = left / 600 + "%"; if (t) t.textContent = Math.ceil(left / 1000) + " seconds";
    if (left <= 0) finish();
  }
  function ask() {
    if (G.i >= G.deck.length) { if (G.mode !== "speed") { finish(); return; } G.deck = G.deck.concat(mixedDeck(2)); }
    var x = G.deck[G.i], speed = G.mode === "speed";
    app.innerHTML = '<div class="stats"><span data-time>' + (speed ? "" : G.i + 1 + " / " + G.deck.length) + "</span><span>⭐ " + G.right + '</span></div><div class="bar"><i style="width:' + (speed ? Math.max(0, G.end - Date.now()) / 600 : G.i / G.deck.length * 100) + '%"></i></div>' +
      '<div class="card"><span class="tag">Skill ' + x.s + " · " + he(NAMES[x.s]) + '</span><div class="prompt">' + rich(x.prompt) + '</div><div class="word ' + x.cls + '">' + x.word + "</div></div>" +
      '<div class="opts">' + x.opts.map(function (o, i) { return '<button data-i="' + i + '">' + o[1] + "</button>"; }).join("") + '</div><div id="fb" aria-live="polite"></div>';
    var locked = false;
    on(".opts button", function (b) {
      if (locked) return; locked = true;
      var ok = x.opts[+b.getAttribute("data-i")][0] === x.right, by = G.by[x.s] = G.by[x.s] || [0, 0];
      Array.prototype.forEach.call(app.querySelectorAll(".opts button"), function (o, i) { o.disabled = true; if (x.opts[i][0] === x.right) o.className = "right"; });
      if (!ok) { b.className = "wrong"; G.missed.push(x); } else { G.right++; by[0]++; }
      by[1]++; G.done++; G.i++;
      var fb = document.getElementById("fb"); fb.className = ok ? "fb" : "fb no";
      fb.innerHTML = "<b>" + (ok ? one(["Yes!", "Great job!", "You got it!", "Excellent!"]) : "Not quite!") + "</b><br>" + rich(x.why) + (speed ? "" : '<br><button class="big" data-next>' + (G.i >= G.deck.length ? "See my score" : "Next") + "</button>");
      if (speed) wait = setTimeout(ask, ok ? 900 : 2600);
      else { on("[data-next]", ask); var n = app.querySelector("[data-next]"); n.focus(); try { fb.scrollIntoView({ behavior: "smooth", block: "nearest" }); } catch (e) {} }
    });
    top();
  }
  function finish() {
    stop();
    var g = G, pct = g.done ? g.right / g.done : 0, stars = !g.done ? 0 : pct >= 0.9 ? 3 : pct >= 0.7 ? 2 : 1;
    var h = '<div class="stars" role="img" aria-label="' + stars + ' of 3 stars">' + "★★★".slice(0, stars) + "☆☆☆".slice(stars) + "</div><h2>" + (g.mode === "speed" ? "Time's up!" : stars === 3 ? "Amazing!" : stars === 2 ? "Nice work!" : "Good try! Keep practicing") + '</h2><div class="score">' + g.right + " / " + g.done + "</div>";
    h += (g.missed.length ? '<button class="big" data-retry>Retry the ones I missed</button>' : "") + '<button class="big' + (g.missed.length ? " light" : "") + '" data-again>New questions</button><button class="big light" data-home>Back</button>';
    h += '<ul class="rows">';
    Object.keys(g.by).forEach(function (s) { var b = g.by[s]; h += "<li><span>Skill " + s + " · " + he(NAMES[s]) + "</span><b>" + b[0] + " / " + b[1] + "</b>" + (b[0] < b[1] ? '<a href="skill' + s + '.html">Practice Skill ' + s + "</a>" : "<span>✓ All right!</span>") + "</li>"; });
    h += "</ul>";
    if (g.missed.length) h += '<h2>Look at these again</h2><ul class="rows missed">' + g.missed.map(function (x) { return "<li><b>" + rich(x.label) + "</b><br>" + rich(x.why) + "</li>"; }).join("") + "</ul>";
    app.innerHTML = h;
    on("[data-home]", home);
    on("[data-again]", function () { if (g.mode === "skill") begin("skill", skillDeck(g.deck[0].s)); else start(g.mode === "speed" ? "speed" : "mixed"); });
    on("[data-retry]", function () { begin(g.mode === "skill" ? "skill" : "mixed", shuffle(g.missed)); });
    top();
  }
  document.title = "Review: Skills 1–" + last;
  home();
  window.__review = { make: MAKE, state: function () { return G; } };
})();

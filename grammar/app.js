/* ============================================================
   Grammar Fundamentals: a single-page app with no build step.
   Works from file:// (plain scripts, hash routing, localStorage).

   Routes
     #/                     topic list + priorities
     #/topic/<id>           explanation
     #/practice/<id>        full exercise set for one topic
     #/practice/review      spaced review (due topics + open mistakes)
     #/practice/mixed       interleaved random set across topics
     #/practice/mistakes    only questions you got wrong before
     #/mistakes             mistake log
     #/progress             per-topic stats, export / import / reset
   ============================================================ */
(function () {
  "use strict";

  var M = window.GRAMMAR_MANIFEST;
  var EVIDENCE = window.GRAMMAR_EVIDENCE || {};
  var STORE_KEY = "grammar-progress-v1";
  var INTERVALS = [1, 3, 7, 14, 30, 60]; // days, by Leitner box 1..6
  var MASTERY = 0.8;
  var DAY = 86400000;

  var topics = {};      // id -> topic
  var order = [];       // ids that actually loaded, in curriculum order
  var app = document.getElementById("app");
  var homeFilter = { q: "", level: "all", status: "all" };
  var session = null;
  var keyHandler = null;

  // ---------------------------------------------------------- loading
  function loadAll(done) {
    var pending = M.topics.length;
    M.topics.forEach(function (id) {
      var s = document.createElement("script");
      s.src = "data/" + id + ".js";
      s.onload = s.onerror = function () { if (--pending === 0) done(); };
      document.body.appendChild(s);
    });
  }

  // ---------------------------------------------------------- storage
  function load() {
    try { return JSON.parse(localStorage.getItem(STORE_KEY)) || fresh(); }
    catch (e) { return fresh(); }
  }
  function fresh() { return { topics: {}, mistakes: {}, history: [] }; }
  var store = load();
  if (!store.history) store.history = [];
  function save() { localStorage.setItem(STORE_KEY, JSON.stringify(store)); updateBadges(); }

  function tp(id) { return store.topics[id] || null; }
  function statusOf(id) {
    var p = tp(id);
    if (!p || !p.attempts) return "new";
    if (p.box >= 3 && p.last >= MASTERY) return "mastered";
    return "learning";
  }
  function isDue(id) { var p = tp(id); return !!(p && p.attempts && p.due <= Date.now()); }
  function dueIds() { return order.filter(isDue); }
  function mistakeList() {
    return Object.keys(store.mistakes).map(function (k) { return store.mistakes[k]; })
      .filter(function (m) { return topics[m.id] && topics[m.id].exercises[m.idx]; })
      .sort(function (a, b) { return b.count - a.count || b.lastDate - a.lastDate; });
  }

  function recordTopicSession(id, correct, total) {
    var p = store.topics[id] || { attempts: 0, best: 0, last: 0, box: 0, due: 0 };
    var score = total ? correct / total : 0;
    p.attempts++;
    p.last = score;
    p.best = Math.max(p.best, score);
    p.box = score >= MASTERY ? Math.min(p.box + 1, INTERVALS.length) : 1;
    p.lastDate = Date.now();
    p.due = Date.now() + INTERVALS[p.box - 1] * DAY;
    store.topics[id] = p;
  }
  function recordAnswer(id, idx, ok, given) {
    var key = id + "#" + idx;
    var m = store.mistakes[key];
    if (ok) {
      if (m) { m.streak = (m.streak || 0) + 1; if (m.streak >= 2) delete store.mistakes[key]; }
    } else {
      store.mistakes[key] = { id: id, idx: idx, count: (m ? m.count : 0) + 1, streak: 0, lastDate: Date.now(), given: given };
    }
  }

  // ---------------------------------------------------------- helpers
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function norm(s) {
    return String(s || "")
      .replace(/[‘’ʼ`]/g, "'")
      .replace(/[“”]/g, '"')
      .replace(/[–—]/g, "-")
      .toLowerCase()
      .replace(/\s*,\s*/g, " ")
      .replace(/\s+/g, " ")
      .replace(/^["\s]+|["\s.!?,;:]+$/g, "")
      .trim();
  }
  function shuffle(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function pct(x) { return Math.round(x * 100) + "%"; }
  function fmtDate(ts) { return ts ? new Date(ts).toLocaleDateString("en-GB", { day: "numeric", month: "short" }) : "-"; }
  function relDue(ts) {
    var d = Math.ceil((ts - Date.now()) / DAY);
    if (d <= 0) return "due now";
    return d === 1 ? "in 1 day" : "in " + d + " days";
  }
  function catTitle(id) { var c = M.categories.filter(function (c) { return c.id === id; })[0]; return c ? c.title : id; }
  function evidence(id) { return EVIDENCE[id] || { items: [] }; }
  function corrections(id) { return evidence(id).items.filter(function (i) { return i.kind === "correction"; }); }
  function priorityScore(id) {
    var e = evidence(id);
    return corrections(id).length * 3 + (e.items.length - corrections(id).length) + (e.l1 ? 2 : 0);
  }
  function statusHtml(id) {
    var st = statusOf(id), p = tp(id);
    if (st === "new") return '<span class="status"><span class="dot"></span>new</span>';
    var due = isDue(id);
    return '<span class="status"><span class="dot ' + (due ? "due" : st) + '"></span>' +
      (due ? "review due" : st) + " · " + pct(p.best) + "</span>";
  }
  function flagPills(id) {
    var e = evidence(id), out = "";
    if (corrections(id).length) out += '<span class="pill pill-preply" title="Your Preply tutor corrected this">Preply ×' + corrections(id).length + "</span>";
    else if (e.items.length) out += '<span class="pill pill-preply" title="Practised in your Preply lessons">Preply</span>';
    if (e.l1) out += '<span class="pill pill-l1" title="Classic trap for Polish speakers">PL trap</span>';
    return out;
  }
  function setKeys(fn) {
    if (keyHandler) document.removeEventListener("keydown", keyHandler);
    keyHandler = fn;
    if (fn) document.addEventListener("keydown", fn);
  }
  function updateBadges() {
    var due = dueIds().length, mis = mistakeList().length;
    var db = document.getElementById("due-badge"), mb = document.getElementById("mistake-badge");
    db.hidden = !due; db.textContent = due;
    mb.hidden = !mis; mb.textContent = mis;
  }
  function setNav(name) {
    document.querySelectorAll("[data-nav]").forEach(function (a) {
      a.classList.toggle("active", a.getAttribute("data-nav") === name);
    });
  }

  // ---------------------------------------------------------- router
  function route() {
    setKeys(null);
    var h = location.hash.replace(/^#\/?/, "").split("/");
    window.scrollTo(0, 0);
    if (h[0] === "topic" && topics[h[1]]) { setNav("home"); return renderTopic(h[1]); }
    if (h[0] === "practice") {
      if (h[1] === "review") { setNav("review"); return startSession("review"); }
      if (h[1] === "mixed") { setNav("home"); return startSession("mixed"); }
      if (h[1] === "mistakes") { setNav("mistakes"); return startSession("mistakes"); }
      if (topics[h[1]]) { setNav("home"); return startSession("topic", h[1]); }
    }
    if (h[0] === "mistakes") { setNav("mistakes"); return renderMistakes(); }
    if (h[0] === "progress") { setNav("progress"); return renderProgress(); }
    setNav("home");
    renderHome();
  }

  // ---------------------------------------------------------- home
  function renderHome() {
    var counts = { new: 0, learning: 0, mastered: 0 };
    order.forEach(function (id) { counts[statusOf(id)]++; });
    var total = order.length, due = dueIds().length, mis = mistakeList().length;

    var priority = order.filter(function (id) { return priorityScore(id) > 0; })
      .sort(function (a, b) { return priorityScore(b) - priorityScore(a) || order.indexOf(a) - order.indexOf(b); })
      .slice(0, 9);

    var html = "";
    html += '<p class="kicker">B2 → C1 · Grammar foundations</p>';
    html += "<h1>Grammar Fundamentals</h1>";
    html += '<p class="subtitle">' + total + " core topics. The ones your Preply tutor corrected are marked, so start there.</p>";

    html += '<div class="stats">' +
      stat(counts.mastered, "mastered") + stat(counts.learning, "learning") +
      stat(due, "due for review") + stat(mis, "open mistakes") + "</div>";
    html += '<div class="progress-track" title="mastered / learning / new">' +
      '<span class="seg-mastered" style="width:' + (counts.mastered / total * 100) + '%"></span>' +
      '<span class="seg-learning" style="width:' + (counts.learning / total * 100) + '%"></span></div>';

    html += '<div class="btn-row">';
    html += due || mis
      ? '<a class="btn" href="#/practice/review">Start review (' + Math.min(15, due * 3 + mis) + " questions)</a>"
      : '<a class="btn" href="#/topic/' + (priority[0] || order[0]) + '">Start with your top priority</a>';
    html += '<a class="btn btn-ghost" href="#/practice/mixed">Mixed practice</a></div>';

    if (priority.length) {
      html += "<h2>Start here: from your Preply lessons</h2>";
      html += '<p class="muted small">Ranked by how often the tutor corrected you, plus topics that trip up most Polish speakers.</p>';
      html += '<div class="priority-grid">';
      priority.forEach(function (id) {
        var t = topics[id], e = evidence(id);
        var first = corrections(id)[0] || e.items[0];
        var note = first ? first.note : "Polish has no direct equivalent, so this is a frequent source of errors.";
        html += '<a class="pcard" href="#/topic/' + id + '"><div>' + flagPills(id) + " " + statusHtml(id) + "</div>" +
          '<div class="pcard-title">' + esc(t.title) + '</div><p class="pcard-note">' + esc(note) + "</p></a>";
      });
      html += "</div>";
    }

    html += '<div class="filters" role="search">' +
      '<input type="search" id="q" placeholder="Search topics, e.g. articles, since, would…" value="' + esc(homeFilter.q) + '">' +
      chipGroup("level", ["all", "A2", "B1", "B2"]) + chipGroup("status", ["all", "new", "learning", "mastered", "due"]) +
      "</div>";
    html += '<div id="topic-sections"></div>';
    app.innerHTML = html;
    renderTopicSections();

    var q = document.getElementById("q");
    q.addEventListener("input", function () { homeFilter.q = q.value; renderTopicSections(); });
    app.querySelectorAll(".chip").forEach(function (c) {
      c.addEventListener("click", function () {
        homeFilter[c.getAttribute("data-group")] = c.getAttribute("data-val");
        app.querySelectorAll('.chip[data-group="' + c.getAttribute("data-group") + '"]').forEach(function (o) {
          o.setAttribute("aria-pressed", o === c ? "true" : "false");
        });
        renderTopicSections();
      });
    });
  }
  function stat(n, label) { return '<div class="stat"><div class="stat-num">' + n + '</div><div class="stat-label">' + label + "</div></div>"; }
  function chipGroup(group, vals) {
    return vals.map(function (v) {
      return '<button class="chip" data-group="' + group + '" data-val="' + v + '" aria-pressed="' + (homeFilter[group] === v) + '">' +
        (v === "all" ? (group === "level" ? "All levels" : "Any status") : v) + "</button>";
    }).join("");
  }
  function matches(id) {
    var t = topics[id], f = homeFilter;
    if (f.level !== "all" && t.level !== f.level) return false;
    if (f.status === "due" && !isDue(id)) return false;
    if (f.status !== "all" && f.status !== "due" && statusOf(id) !== f.status) return false;
    if (f.q) {
      var hay = (t.title + " " + t.summary + " " + t.rules.map(function (r) { return r.heading + " " + r.body; }).join(" ")).toLowerCase();
      if (hay.indexOf(f.q.toLowerCase()) === -1) return false;
    }
    return true;
  }
  function renderTopicSections() {
    var el = document.getElementById("topic-sections"), html = "", n = 0, shown = 0;
    M.categories.forEach(function (c) {
      var ids = M.topics.filter(function (id) {
        var t = topics[id];
        return t ? t.category === c.id : false;
      });
      var visible = ids.filter(matches);
      if (!visible.length) { n += ids.length; return; }
      html += "<h2>" + esc(c.title) + '</h2><p class="cat-blurb">' + esc(c.blurb) + '</p><ul class="topic-list">';
      ids.forEach(function (id) {
        n++;
        if (!matches(id)) return;
        shown++;
        var t = topics[id];
        html += '<li><a class="topic-row" href="#/topic/' + id + '"><span class="topic-num">' + (order.indexOf(id) + 1) + "</span>" +
          '<span class="topic-main"><div class="topic-title">' + esc(t.title) + '</div><div class="topic-sum">' + esc(t.summary) + "</div></span>" +
          '<span class="topic-meta">' + flagPills(id) + '<span class="pill">' + t.level + "</span>" + statusHtml(id) + "</span></a></li>";
      });
      html += "</ul>";
    });
    var missing = M.topics.filter(function (id) { return !topics[id]; });
    if (missing.length) html += '<p class="muted small missing">Not loaded yet: ' + missing.map(esc).join(", ") + "</p>";
    el.innerHTML = shown ? html : '<p class="empty">No topics match these filters.</p>';
  }

  // ---------------------------------------------------------- topic page
  function renderTopic(id) {
    var t = topics[id], e = evidence(id), p = tp(id);
    var i = order.indexOf(id), prev = order[i - 1], next = order[i + 1];
    var html = '<div class="breadcrumb"><a href="#/">← All topics</a></div>';
    html += '<p class="kicker">' + esc(catTitle(t.category)) + " · " + t.level + " · Topic " + (i + 1) + "</p>";
    html += "<h1>" + esc(t.title) + "</h1>";
    html += '<p class="subtitle">' + esc(t.summary) + "</p>";
    html += '<div class="btn-row">' + flagPills(id) + " " + statusHtml(id) +
      (p && p.attempts ? ' <span class="muted small">· next review ' + relDue(p.due) + "</span>" : "") + "</div>";

    if (e.items.length) {
      html += '<div class="callout preply"><span class="callout-label">From your Preply lessons</span><ul>';
      e.items.forEach(function (it) {
        html += "<li><strong>" + (it.kind === "correction" ? "Corrected" : "Practised") + "</strong> · " + esc(it.note) +
          ' <span class="muted small">(' + esc(it.lesson) + ", " + fmtDate(Date.parse(it.date)) + ")</span></li>";
      });
      html += "</ul></div>";
    }
    html += '<div class="callout trap"><span class="callout-label">Why this is hard for Polish speakers</span><p>' + esc(t.polishTrap) + "</p></div>";

    t.rules.forEach(function (r, n) {
      html += "<h2>" + (n + 1) + ". " + esc(r.heading) + '</h2><div class="rule-body">' + r.body + "</div>";
      if (r.examples && r.examples.length) {
        html += '<ul class="examples">';
        r.examples.forEach(function (x) {
          html += "<li>" + esc(x.en) + (x.note ? '<span class="ex-note">' + esc(x.note) + "</span>" : "") + "</li>";
        });
        html += "</ul>";
      }
    });

    html += '<h2>Common mistakes</h2><table class="mistakes"><tbody>';
    t.mistakes.forEach(function (m) {
      html += '<tr><td class="wrong">✗ ' + esc(m.wrong) + '</td><td><span class="right">✓ ' + esc(m.right) +
        '</span><div class="why">' + esc(m.why) + "</div></td></tr>";
    });
    html += "</tbody></table>";

    html += '<div class="practice-cta"><div><strong>Practise: ' + t.exercises.length + " questions</strong><div class=\"muted small\">" +
      "Score " + pct(MASTERY) + "+ to move it up the review schedule." +
      (p && p.attempts ? " Best so far: " + pct(p.best) + "." : "") + "</div></div>" +
      '<a class="btn" href="#/practice/' + id + '">Start practice →</a></div>';

    html += '<div class="topic-pager"><span>' + (prev ? '<a href="#/topic/' + prev + '">← ' + esc(topics[prev].title) + "</a>" : "") +
      "</span><span>" + (next ? '<a href="#/topic/' + next + '">' + esc(topics[next].title) + " →</a>" : "") + "</span></div>";
    app.innerHTML = html;
  }

  // ---------------------------------------------------------- practice
  function startSession(mode, id) {
    var items = [];
    var title, back = "#/";
    if (mode === "topic") {
      items = shuffle(topics[id].exercises.map(function (_, idx) { return { id: id, idx: idx }; }));
      title = topics[id].title; back = "#/topic/" + id;
    } else if (mode === "mistakes") {
      items = shuffle(mistakeList().slice(0, 20).map(function (m) { return { id: m.id, idx: m.idx }; }));
      title = "Your mistakes"; back = "#/mistakes";
    } else if (mode === "review") {
      var seen = {};
      mistakeList().slice(0, 6).forEach(function (m) { items.push({ id: m.id, idx: m.idx }); seen[m.id + "#" + m.idx] = 1; });
      dueIds().forEach(function (tid) {
        shuffle(topics[tid].exercises.map(function (_, idx) { return idx; })).filter(function (idx) { return !seen[tid + "#" + idx]; })
          .slice(0, 3).forEach(function (idx) { items.push({ id: tid, idx: idx }); });
      });
      items = shuffle(items).slice(0, 15);
      title = "Spaced review";
    } else {
      var pool = order.filter(function (tid) { return statusOf(tid) !== "new"; });
      if (pool.length < 3) pool = order.slice();
      pool.forEach(function (tid) {
        topics[tid].exercises.forEach(function (_, idx) { items.push({ id: tid, idx: idx }); });
      });
      items = shuffle(items).slice(0, 12);
      title = "Mixed practice";
    }

    if (!items.length) {
      app.innerHTML = '<div class="breadcrumb"><a href="' + back + '">← Back</a></div><h1>' + esc(title) + "</h1>" +
        '<p class="subtitle">' + (mode === "review" ? "Nothing is due. Come back later or practise a new topic."
          : "No open mistakes. Nice work.") + '</p><div class="btn-row"><a class="btn" href="#/practice/mixed">Mixed practice</a>' +
        '<a class="btn btn-ghost" href="#/">All topics</a></div>';
      return;
    }
    session = { mode: mode, topicId: id, title: title, back: back, items: items, pos: 0, results: [], checked: false };
    renderQuestion();
  }

  function renderQuestion() {
    var s = session, it = s.items[s.pos], t = topics[it.id], ex = t.exercises[it.idx];
    s.checked = false;
    var typeLabel = { choice: "Choose the correct option", gap: "Fill the gap", fix: "Correct the sentence" }[ex.type];
    var html = '<div class="breadcrumb"><a href="' + s.back + '">← Quit session</a></div>';
    html += '<div class="session-head"><h1 style="font-size:1.5rem">' + esc(s.title) + '</h1><span class="mono muted">' +
      (s.pos + 1) + " / " + s.items.length + "</span></div>";
    html += '<div class="qbar"><span style="width:' + (s.pos / s.items.length * 100) + '%"></span></div>';
    html += '<div class="qcard">';
    if (s.mode !== "topic") html += '<div class="qtopic">' + esc(t.title) + "</div>";
    html += '<div class="qtype">' + typeLabel + "</div>";
    var qText = esc(ex.q).replace(/_{3,}/g, '<span class="gap-mark">&nbsp;</span>');
    html += '<div class="qtext">' + qText + "</div>";

    if (ex.type === "choice") {
      var opts = shuffle(ex.options.map(function (o, i) { return { text: o, i: i }; }));
      s.opts = opts;
      html += '<div class="options">' + opts.map(function (o, n) {
        return '<button class="opt" data-n="' + n + '"><span class="key">' + (n + 1) + "</span><span>" + esc(o.text) + "</span></button>";
      }).join("") + "</div>";
    } else {
      html += '<input class="answer-input" id="answer" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="' +
        (ex.type === "fix" ? "Type the whole corrected sentence" : "Type the missing word(s)") + '"' +
        (ex.type === "fix" ? ' value="' + esc(ex.q) + '"' : "") + ">";
    }
    html += '<div id="fb"></div><div class="qactions"><span class="hint">' +
      (ex.type === "choice" ? "<kbd>1</kbd>–<kbd>" + ex.options.length + "</kbd> to answer · " : "") +
      "<kbd>Enter</kbd> to check / continue</span>" +
      (ex.type !== "choice" ? '<button class="btn" id="check">Check</button>' : '<span id="next-slot"></span>') + "</div></div>";
    app.innerHTML = html;

    if (ex.type === "choice") {
      app.querySelectorAll(".opt").forEach(function (b) {
        b.addEventListener("click", function () { if (!s.checked) answerChoice(+b.getAttribute("data-n")); });
      });
    } else {
      var inp = document.getElementById("answer");
      inp.focus();
      if (ex.type === "fix") inp.setSelectionRange(inp.value.length, inp.value.length);
      document.getElementById("check").addEventListener("click", function () { s.checked ? nextQuestion() : answerText(); });
    }
    setKeys(function (e) {
      if (e.key === "Enter") { e.preventDefault(); if (s.checked) nextQuestion(); else if (ex.type !== "choice") answerText(); return; }
      if (ex.type === "choice" && !s.checked && /^[1-4]$/.test(e.key) && +e.key <= ex.options.length) answerChoice(+e.key - 1);
    });
  }

  function answerChoice(n) {
    var s = session, it = s.items[s.pos], ex = topics[it.id].exercises[it.idx];
    var picked = s.opts[n], ok = picked.i === ex.answer;
    app.querySelectorAll(".opt").forEach(function (b, k) {
      b.disabled = true;
      if (s.opts[k].i === ex.answer) b.classList.add("correct");
      else if (k === n) b.classList.add("wrong");
    });
    finishAnswer(ok, picked.text, ex.options[ex.answer], ex);
    var slot = document.getElementById("next-slot");
    slot.outerHTML = '<button class="btn" id="check">' + (s.pos + 1 < s.items.length ? "Next →" : "See results") + "</button>";
    document.getElementById("check").addEventListener("click", nextQuestion);
  }

  function answerText() {
    var s = session, it = s.items[s.pos], ex = topics[it.id].exercises[it.idx];
    var inp = document.getElementById("answer"), given = inp.value;
    if (!given.trim() && ex.answers.indexOf("") === -1) { inp.focus(); return; }
    if (ex.type === "fix" && norm(given) === norm(ex.q)) {
      document.getElementById("fb").innerHTML = '<div class="feedback bad"><span class="fb-title">That\'s the original sentence.</span>Change the part that\'s wrong, then check.</div>';
      return;
    }
    var ok = ex.answers.some(function (a) { return norm(a) === norm(given); });
    inp.classList.add(ok ? "correct" : "wrong");
    inp.readOnly = true;
    var shown = ex.answers.filter(function (a) { return a.trim() && a !== "-" && a !== "—"; })[0];
    finishAnswer(ok, given, shown || "(nothing, leave it empty)", ex);
    var btn = document.getElementById("check");
    btn.textContent = s.pos + 1 < s.items.length ? "Next →" : "See results";
  }

  function finishAnswer(ok, given, correct, ex) {
    var s = session, it = s.items[s.pos];
    s.checked = true;
    s.results.push({ id: it.id, idx: it.idx, ok: ok, given: given, correct: correct });
    recordAnswer(it.id, it.idx, ok, given);
    save();
    var others = ex.type !== "choice" && ex.answers.length > 1 && ok === false
      ? ex.answers.filter(function (a) { return a.trim() && a !== correct && a !== "-" && a !== "—"; }).slice(0, 3) : [];
    document.getElementById("fb").innerHTML = '<div class="feedback ' + (ok ? "good" : "bad") + '"><span class="fb-title">' +
      (ok ? "✓ Correct" : "✗ Not quite") + "</span>" +
      (ok ? "" : 'Answer: <span class="fb-answer">' + esc(correct) + "</span>" +
        (others.length ? '<br><span class="small muted">Also accepted: ' + others.map(esc).join(" · ") + "</span>" : "") + "<br>") +
      '<span class="small">' + esc(ex.explain) + "</span></div>";
  }

  function nextQuestion() {
    var s = session;
    s.pos++;
    if (s.pos < s.items.length) return renderQuestion();
    finishSession();
  }

  function finishSession() {
    var s = session;
    setKeys(null);
    var byTopic = {};
    s.results.forEach(function (r) {
      byTopic[r.id] = byTopic[r.id] || { c: 0, n: 0 };
      byTopic[r.id].n++; if (r.ok) byTopic[r.id].c++;
    });
    // Topic sessions always count. In mixed and review sessions, a topic only
    // moves on the schedule when you answered at least 2 of its questions.
    Object.keys(byTopic).forEach(function (tid) {
      var b = byTopic[tid];
      if (s.mode === "topic" || b.n >= 2 || (s.mode === "review" && isDue(tid))) recordTopicSession(tid, b.c, b.n);
    });
    var correct = s.results.filter(function (r) { return r.ok; }).length, total = s.results.length, score = correct / total;
    store.history.push({ date: Date.now(), mode: s.mode, topic: s.topicId || null, correct: correct, total: total });
    if (store.history.length > 500) store.history = store.history.slice(-500);
    save();

    var cls = score >= MASTERY ? "score-good" : score >= 0.5 ? "score-mid" : "score-bad";
    var html = '<p class="kicker">Session complete</p><h1>' + esc(s.title) + "</h1>";
    html += '<div class="score-big ' + cls + '">' + correct + " / " + total + "</div>";
    html += '<p class="subtitle">' + (score >= MASTERY ? "Solid. This moves up the review schedule."
      : score >= 0.5 ? "Getting there. The mistakes below go into your review queue."
      : "Re-read the rules, then try again. Mistakes are logged for review.") + "</p>";
    if (s.mode === "topic") {
      var p = tp(s.topicId);
      html += '<p class="muted small">Next review of this topic: ' + relDue(p.due) + " (box " + p.box + " of " + INTERVALS.length + ").</p>";
    }
    var wrong = s.results.filter(function (r) { return !r.ok; });
    if (wrong.length) {
      html += '<h2>Review your mistakes</h2><ul class="review-list">';
      wrong.forEach(function (r) {
        var ex = topics[r.id].exercises[r.idx];
        html += '<li><div class="q">' + esc(ex.q) + '</div><div class="small">You: <span class="yours">' + esc(r.given || "(empty)") +
          '</span> · Correct: <span class="ans">' + esc(r.correct) + '</span></div><div class="small muted">' + esc(ex.explain) +
          ' <a href="#/topic/' + r.id + '">Rules →</a></div></li>';
      });
      html += "</ul>";
    }
    html += '<div class="btn-row" style="margin-top:2rem">';
    if (s.mode === "topic") {
      html += '<a class="btn" href="#/practice/' + s.topicId + '" id="again">Try again</a>';
      var nxt = order[order.indexOf(s.topicId) + 1];
      if (nxt) html += '<a class="btn btn-ghost" href="#/topic/' + nxt + '">Next topic: ' + esc(topics[nxt].title) + " →</a>";
    } else {
      html += '<a class="btn" href="#/practice/' + s.mode + '" id="again">Another round</a>';
    }
    html += '<a class="btn btn-quiet" href="#/">All topics</a></div>';
    app.innerHTML = html;
    // The hash may not change when practising the same route again, so force a re-run.
    var again = document.getElementById("again");
    again.addEventListener("click", function (e) { if (location.hash === again.getAttribute("href")) { e.preventDefault(); route(); } });
  }

  // ---------------------------------------------------------- mistakes
  function renderMistakes() {
    var list = mistakeList();
    var html = '<p class="kicker">Mistake log</p><h1>Your mistakes</h1>';
    html += '<p class="subtitle">Every wrong answer lands here. Answer it correctly twice in a row and it leaves the list.</p>';
    if (!list.length) {
      html += '<p class="empty">No open mistakes yet. Practise a topic and come back.</p>';
      app.innerHTML = html; return;
    }
    html += '<div class="btn-row"><a class="btn" href="#/practice/mistakes">Practise these (' + Math.min(20, list.length) + ")</a></div>";
    var groups = {};
    list.forEach(function (m) { (groups[m.id] = groups[m.id] || []).push(m); });
    Object.keys(groups).sort(function (a, b) { return groups[b].length - groups[a].length; }).forEach(function (tid) {
      html += '<h2><a href="#/topic/' + tid + '">' + esc(topics[tid].title) + '</a> <span class="pill">' + groups[tid].length + "</span></h2>";
      html += '<ul class="review-list">';
      groups[tid].forEach(function (m) {
        var ex = topics[tid].exercises[m.idx];
        var correct = ex.type === "choice" ? ex.options[ex.answer] : ex.answers[0];
        html += '<li><div class="q">' + esc(ex.q) + '</div><div class="small">Last answer: <span class="yours">' + esc(m.given || "(empty)") +
          '</span> · Correct: <span class="ans">' + esc(correct) + '</span> <span class="muted">· missed ' + m.count + "×</span></div>" +
          '<div class="small muted">' + esc(ex.explain) + "</div></li>";
      });
      html += "</ul>";
    });
    app.innerHTML = html;
  }

  // ---------------------------------------------------------- progress
  function renderProgress() {
    var hist = store.history, totalQ = 0, totalC = 0;
    hist.forEach(function (h) { totalQ += h.total; totalC += h.correct; });
    var days = {}; hist.forEach(function (h) { days[new Date(h.date).toDateString()] = 1; });
    var html = '<p class="kicker">Progress</p><h1>How you\'re doing</h1>';
    html += '<div class="stats">' + stat(hist.length, "sessions") + stat(totalQ, "questions answered") +
      stat(totalQ ? pct(totalC / totalQ) : "-", "accuracy") + stat(Object.keys(days).length, "days practised") + "</div>";
    html += '<h2>All topics</h2><table class="ptable"><thead><tr><th>Topic</th><th>Status</th><th>Best</th><th>Last</th><th>Box</th><th>Next review</th></tr></thead><tbody>';
    order.forEach(function (id) {
      var p = tp(id);
      html += '<tr><td><a href="#/topic/' + id + '">' + esc(topics[id].title) + "</a></td><td>" + statusHtml(id) + "</td>" +
        '<td class="num">' + (p ? pct(p.best) : "-") + '</td><td class="num">' + (p ? pct(p.last) : "-") + "</td>" +
        '<td class="num">' + (p ? p.box : "-") + '</td><td class="small">' + (p ? relDue(p.due) : "-") + "</td></tr>";
    });
    html += "</tbody></table>";
    html += '<h2>Backup</h2><p class="muted small">Progress lives in this browser\'s localStorage. Export it to move it to another browser.</p>' +
      '<div class="btn-row"><button class="btn btn-ghost" id="export">Export progress</button>' +
      '<label class="btn btn-ghost">Import progress<input type="file" id="import" accept="application/json" hidden></label>' +
      '<button class="btn btn-quiet" id="reset">Reset all progress</button></div>';
    app.innerHTML = html;

    document.getElementById("export").addEventListener("click", function () {
      var blob = new Blob([JSON.stringify(store, null, 2)], { type: "application/json" });
      var a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "grammar-progress-" + new Date().toISOString().slice(0, 10) + ".json";
      a.click();
    });
    document.getElementById("import").addEventListener("change", function (e) {
      var f = e.target.files[0]; if (!f) return;
      f.text().then(function (txt) {
        try {
          var data = JSON.parse(txt);
          if (!data.topics || !data.mistakes) throw new Error("not a progress file");
          store = data; if (!store.history) store.history = []; save(); renderProgress();
        } catch (err) { e.target.value = ""; app.insertAdjacentHTML("beforeend", '<p class="feedback bad">Could not import: ' + esc(err.message) + "</p>"); }
      });
    });
    var reset = document.getElementById("reset");
    reset.addEventListener("click", function () {
      if (reset.dataset.armed) { store = fresh(); save(); renderProgress(); return; }
      reset.dataset.armed = "1"; reset.textContent = "Click again to erase everything";
      reset.style.color = "var(--bad)"; reset.style.borderColor = "var(--bad)";
    });
  }

  // ---------------------------------------------------------- boot
  loadAll(function () {
    GRAMMAR.topics.forEach(function (t) { topics[t.id] = t; });
    order = M.topics.filter(function (id) { return topics[id]; });
    updateBadges();
    window.addEventListener("hashchange", route);
    route();
  });
})();

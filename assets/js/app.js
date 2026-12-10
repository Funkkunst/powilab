/* =========================================================
   PoWiLab – App-Logik
   Reines Vanilla-JS, alles läuft lokal im Browser.
   ========================================================= */

(function () {
  "use strict";

  const D = window.POWI;
  const $ = function (sel, root) { return (root || document).querySelector(sel); };
  const $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  /* ---------------- Helpers ---------------- */

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function pct(c, t) { return t ? Math.round((c / t) * 100) : 0; }
  function dayKey(d) {
    d = d || new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function dayOfYear() {
    const now = new Date();
    const start = new Date(now.getFullYear(), 0, 0);
    return Math.floor((now - start) / 86400000);
  }
  function yesterdayKey() {
    const d = new Date();
    d.setDate(d.getDate() - 1);
    return dayKey(d);
  }
  function topicById(id) { return D.topics.find(function (t) { return t.id === id; }); }
  function mediaById(id) { return (D.media || []).find(function (m) { return m.id === id; }); }
  function eraOf(id) { return D.eras[id] || D.eras.demokratie; }
  function eraVars(eraId) {
    const e = eraOf(eraId);
    return "--era:" + e.color + ";--era-soft:" + e.soft + ";";
  }
  function topicQuestions(t) {
    return t.quiz.map(function (q) {
      return Object.assign({}, q, { _topic: t.id, _topicTitle: t.title, _era: t.era });
    });
  }
  function allQuestions() {
    return D.topics.reduce(function (acc, t) { return acc.concat(topicQuestions(t)); }, []);
  }
  function totalQuestions() { return D.topics.reduce(function (n, t) { return n + t.quiz.length; }, 0); }

  const ICONS = {
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 20 20"/>',
    check: '<path d="m5 12.5 4.2 4.2L19 7"/>',
    x: '<path d="m6 6 12 12M18 6 6 18"/>',
    book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5z"/><path d="M4 5.5v16M8 7h8M8 11h6"/>',
    timeline: '<path d="M4 4v16"/><circle cx="8" cy="8" r="2"/><circle cx="8" cy="16" r="2"/><path d="M10 8h10M10 16h7"/>',
    source: '<path d="M6 3h9l4 4v14H6z"/><path d="M15 3v5h5M9 12h7M9 16h5"/>',
    map: '<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3z"/><path d="M9 3v15M15 6v15"/>',
    cards: '<rect x="3" y="6" width="13" height="15" rx="2"/><path d="M7 3h11a2 2 0 0 1 2 2v12"/>',
    progress: '<path d="M4 19V5M4 19h16"/><path d="M8 16v-5M12 16V8M16 16v-9"/>',
    play: '<path d="M8 5.5v13l10-6.5z"/>',
    trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 5H4v2a4 4 0 0 0 4 4M16 5h4v2a4 4 0 0 1-4 4M12 13v5M8 21h8M9 18h6"/>',
    target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r=".8" fill="currentColor"/>',
    spark: '<path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>',
    reset: '<path d="M4 4v6h6"/><path d="M4.5 10a8 8 0 1 1 2 8.5"/>',
    chevron: '<path d="m9 6 6 6-6 6"/>',
    lock: '<rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
    flag: '<path d="M5 21V4M5 5h10l-2 3 2 3H5"/>',
    crown: '<path d="m4 8 3 3 5-6 5 6 3-3-2 10H6z"/><path d="M6 21h12"/>',
    shield: '<path d="M12 3 5 6v6c0 4 3 7 7 9 4-2 7-5 7-9V6z"/><path d="m9 12 2 2 4-4"/>',
    columns: '<path d="M4 8h16M5 8v10M9 8v10M15 8v10M19 8v10M3 21h18M6 5h12l-6-3z"/>',
    vote: '<path d="M7 10V4h10v6"/><path d="M4 10h16v10H4z"/><path d="m9 15 2 2 4-4"/>',
    megaphone: '<path d="M3 10v4l12 5V5z"/><path d="M15 7a4 4 0 0 1 0 10"/><path d="M5 14v5"/>',
    factory: '<path d="M3 21V9l6 4V9l6 4V6h6v15z"/><path d="M7 17h2M12 17h2M17 17h2"/>',
    globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c3 3 3 14 0 17M12 3.5c-3 3-3 14 0 17"/>',
    sword: '<path d="m14 4 6 6-2 2-6-6zM12 8l4 4M4 20l5-5M6 14l4 4M4 16l4 4M3 21l3-3"/>',
    building: '<path d="M4 21V8l8-4 8 4v13M8 21v-5h8v5M8 11h2M14 11h2"/>',
    warning: '<path d="M12 3 2.5 20h19z"/><path d="M12 9v5M12 17.2v.3"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    external: '<path d="M14 4h6v6M20 4l-9 9"/><path d="M19 14v6H4V5h6"/>',
    compass: '<circle cx="12" cy="12" r="8.5"/><path d="m15.5 8.5-2.1 5-4.9 2 2.1-5z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    unlock: '<rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 7.5-2"/>',
    scale: '<path d="M12 4v16M6 20h12M4 8h16"/><path d="m7 8-3 5h6zM17 8l-3 5h6z"/>',
    hands: '<path d="M6 20c-2-2-3-4.5-3-7a3.5 3.5 0 0 1 7 0M18 20c2-2 3-4.5 3-7a3.5 3.5 0 0 0-7 0"/><path d="M12 11v9"/>',
    leaf: '<path d="M5 19C5 11 10 5 20 4c0 10-6 15-13 15z"/><path d="M4 20c2-5 5-8 9-10"/>',
    heart: '<path d="M12 20s-7-4.3-7-9a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 4.7-7 9-7 9z"/>',
    cpu: '<rect x="7" y="7" width="10" height="10" rx="2"/><rect x="10" y="10" width="4" height="4"/><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"/>',
    dove: '<path d="M3 14c4 0 6-2 8-5 2 4 5 5 9 5-2 4-5 6-9 6-4 0-7-2-8-6z"/><path d="M11 9 9 5l3 1"/>',
    coins: '<circle cx="9" cy="9" r="5"/><path d="M14 18a5 5 0 1 0 0-10"/><path d="M7 9h2M9 7v4"/>',
    briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5h8v2M3 12h18M10 12v2h4v-2"/>',
    store: '<path d="M4 10v10h16V10M3 10l2-6h14l2 6"/><path d="M9 20v-5h6v5"/>',
    cart: '<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M3 4h2l2.5 12h11L21 8H6"/>'
  };
  const ICON_ALIAS = {
    "was-ist-politik": "compass", "grundrechte": "shield", "demokratie-rechtsstaat": "columns",
    "politisches-system": "building", "wahlen": "vote", "medien": "megaphone",
    "marktwirtschaft": "factory", "sozialstaat": "scale", "europa": "globe", "globalisierung": "leaf",
    "geld": "coins", "arbeitsmarkt": "briefcase", "unternehmen": "store",
    "sicherheit": "shield", "digitalisierung": "cpu", "verbraucher": "cart"
  };
  function icon(name, cls) {
    name = ICON_ALIAS[name] || name;
    const body = ICONS[name] || ICONS.spark;
    return '<svg class="ico ' + (cls || "") + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + body + "</svg>";
  }

  /* ---------------- Store ---------------- */

  const KEY = "powilab.v1";

  const BADGES = [
    { id: "first", mark: "01", name: "Erste Frage", desc: "Erste Aufgabe gelöst", test: function (s) { return s.answered >= 1; } },
    { id: "ten", mark: "10", name: "Durchstarter", desc: "10 Aufgaben geschafft", test: function (s) { return s.answered >= 10; } },
    { id: "fifty", mark: "50", name: "Fleißig", desc: "50 Aufgaben geschafft", test: function (s) { return s.answered >= 50; } },
    { id: "politik", mark: "P", name: "Politikprofi", desc: "5 richtige zu „Was ist Politik?“", test: function (s) { return stat("was-ist-politik").c >= 5; } },
    { id: "grundrecht", mark: "GG", name: "Grundrechtskenner", desc: "5 richtige zu den Grundrechten", test: function (s) { return stat("grundrechte").c >= 5; } },
    { id: "markt", mark: "€", name: "Marktversteher", desc: "5 richtige zu Markt und Preis", test: function (s) { return stat("marktwirtschaft").c >= 5; } },
    { id: "quelle", mark: "Q", name: "Quellenprofi", desc: "Eine Quelle analysiert", test: function (s) { return s.sourcesDone.length >= 1; } },
    { id: "streit", mark: "S", name: "Debattierer", desc: "Eine Streitfrage entschieden", test: function (s) { return Object.keys(s.dilemmas || {}).length >= 1; } },
    { id: "pruefung", mark: "KA", name: "Prüfling", desc: "Eine Klausur simuliert", test: function (s) { return s.exams.length >= 1; } },
    { id: "streak3", mark: "3T", name: "Dreitagebart", desc: "3 Tage in Folge gelernt", test: function (s) { return s.streak >= 3 || s.bestStreak >= 3; } },
    { id: "perfect", mark: "100", name: "Perfekt", desc: "Eine Runde mit 100 %", test: function (s) { return s.perfectRuns >= 1; } },
    { id: "level5", mark: "L5", name: "Level 5", desc: "600 XP gesammelt", test: function (s) { return s.xp >= 600; } },
    { id: "allround", mark: "A", name: "Allrounder", desc: "In allen Feldern geübt", test: function (s) {
      return ["demokratie", "mitbestimmung", "wirtschaft", "welt"].every(function (era) {
        return D.topics.some(function (t) { return t.era === era && stat(t.id).t > 0; });
      });
    } }
  ];

  const Store = {
    data: null,
    load: function () {
      const base = {
        xp: 0, answered: 0, correct: 0, streak: 0, bestStreak: 0, lastDay: "",
        combo: 0, bestCombo: 0, perfectRuns: 0, topics: {}, badges: [],
        sourcesDone: [], termsKnown: [], exams: [], days: {}, dilemmas: {},
        daily: { date: "", done: false, correct: false }
      };
      try {
        const raw = localStorage.getItem(KEY);
        if (!raw) { this.data = base; return; }
        const parsed = JSON.parse(raw);
        this.data = Object.assign(base, parsed);
        this.data.topics = Object.assign({}, parsed.topics || {});
        this.data.days = Object.assign({}, parsed.days || {});
        this.data.badges = Array.isArray(parsed.badges) ? parsed.badges : [];
        this.data.sourcesDone = Array.isArray(parsed.sourcesDone) ? parsed.sourcesDone : [];
        this.data.termsKnown = Array.isArray(parsed.termsKnown) ? parsed.termsKnown : [];
        this.data.exams = Array.isArray(parsed.exams) ? parsed.exams : [];
        this.data.dilemmas = Object.assign({}, parsed.dilemmas || {});
        this.data.daily = Object.assign(base.daily, parsed.daily || {});
      } catch (e) { this.data = base; }
    },
    save: function () {
      try { localStorage.setItem(KEY, JSON.stringify(this.data)); } catch (e) { /* Speicher voll oder gesperrt */ }
    }
  };
  const s = {};

  function stat(id) {
    if (!s.topics[id]) s.topics[id] = { t: 0, c: 0 };
    return s.topics[id];
  }
  function touchDay() {
    const today = dayKey();
    if (s.lastDay !== today) {
      s.streak = s.lastDay === yesterdayKey() ? (s.streak || 0) + 1 : 1;
      s.bestStreak = Math.max(s.bestStreak || 0, s.streak);
      s.lastDay = today;
    }
    s.days[today] = s.days[today] || 0;
  }
  function addXp(n) {
    s.xp = (s.xp || 0) + n;
    Store.save();
    updateHeader();
  }
  function level() { return Math.floor(s.xp / 150) + 1; }
  function levelPct() { return Math.round(((s.xp % 150) / 150) * 100); }

  function recordAnswer(topicId, correct) {
    s.answered = (s.answered || 0) + 1;
    if (correct) {
      s.correct = (s.correct || 0) + 1;
      s.combo = (s.combo || 0) + 1;
      s.bestCombo = Math.max(s.bestCombo || 0, s.combo);
    } else {
      s.combo = 0;
    }
    if (topicId) {
      const st = stat(topicId);
      st.t += 1;
      if (correct) st.c += 1;
    }
    touchDay();
    s.days[dayKey()] = (s.days[dayKey()] || 0) + 1;
    addXp(correct ? 10 : 3);
    Store.save();
    checkBadges();
    updateHeader();
  }

  function checkBadges() {
    BADGES.forEach(function (b) {
      if (s.badges.indexOf(b.id) === -1 && b.test(s)) {
        s.badges.push(b.id);
        Store.save();
        toast("Abzeichen freigeschaltet: " + b.name, "badge", "★");
        SFX.play("level");
      }
    });
  }

  function markSourceDone(id) {
    if (s.sourcesDone.indexOf(id) === -1) {
      s.sourcesDone.push(id);
      addXp(15);
      Store.save();
      checkBadges();
      toast("Quelle analysiert · +15 XP", "xp", "Q");
    }
  }
  function markTermKnown(term) {
    if (s.termsKnown.indexOf(term) === -1) {
      s.termsKnown.push(term);
      addXp(2);
      Store.save();
    }
  }
  function overallPct() { return Math.min(100, Math.round(((s.answered || 0) / totalQuestions()) * 100)); }

  function updateHeader() {
    const st = $("#hdrStreak"); if (st) st.textContent = s.streak || 0;
    const xp = $("#hdrXp"); if (xp) xp.textContent = s.xp || 0;
  }

  /* ---------------- UI helpers ---------------- */

  function toast(msg, type, mark) {
    const wrap = $("#toasts");
    if (!wrap) return;
    const el = document.createElement("div");
    el.className = "toast" + (type ? " " + type : "");
    el.innerHTML = '<span class="t-ico">' + esc(mark || "✓") + "</span><span>" + esc(msg) + "</span>";
    wrap.appendChild(el);
    setTimeout(function () { el.style.opacity = "0"; el.style.transform = "translateY(6px)"; }, 3400);
    setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 3900);
  }

  function confetti() {
    const canvas = $("#confetti");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const colors = ["#1d4e89", "#c9962e", "#9a5b2d", "#2f6b4f", "#6a4b8c", "#f4f7fa"];
    const parts = [];
    for (let i = 0; i < 110; i++) {
      parts.push({
        x: window.innerWidth / 2 + (Math.random() - 0.5) * 260,
        y: window.innerHeight * 0.36 + (Math.random() - 0.5) * 60,
        vx: (Math.random() - 0.5) * 9,
        vy: -Math.random() * 9 - 2,
        size: 4 + Math.random() * 6,
        color: colors[i % colors.length],
        rot: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 0.3,
        life: 1
      });
    }
    let raf = 0;
    function frame() {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      let alive = 0;
      parts.forEach(function (p) {
        p.vy += 0.22;
        p.vx *= 0.995;
        p.x += p.vx; p.y += p.vy; p.rot += p.vr;
        p.life -= 0.008;
        if (p.life <= 0 || p.y > window.innerHeight + 30) return;
        alive++;
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
        ctx.restore();
      });
      if (alive) raf = requestAnimationFrame(frame);
      else { ctx.clearRect(0, 0, window.innerWidth, window.innerHeight); cancelAnimationFrame(raf); }
    }
    cancelAnimationFrame(raf);
    frame();
  }

  /* ---------------- Shared render pieces ---------------- */

  function topicCard(t) {
    const st = stat(t.id);
    const p = pct(st.c, t.quiz.length);
    return '<a class="topic-card" href="#/thema/' + t.id + '" style="' + eraVars(t.era) + '">' +
      '<div class="topic-top"><span class="topic-icon">' + icon(t.icon) + "</span><span class=\"topic-years\">" + esc(t.years) + "</span></div>" +
      "<h3>" + esc(t.title) + "</h3>" +
      "<p>" + esc(t.short) + "</p>" +
      '<div class="topic-meta"><span>' + icon("clock") + t.minutes + " Min.</span><span>" + icon("target") + t.quiz.length + " Fragen</span></div>" +
      '<div class="topic-progress"><i style="width:' + p + '%"></i></div>' +
      '<span class="arrow">' + icon("chevron") + "</span>" +
      "</a>";
  }

  function eraCard(eraId) {
    const e = eraOf(eraId);
    return '<a class="era-card" href="#/themen/' + eraId + '" style="' + eraVars(eraId) + '">' +
      "<b>" + esc(e.name) + "</b><small>" + esc(e.desc) + "</small><span>" + esc(e.span) + " →</span>" +
      "</a>";
  }

  function sectionHead(kicker, title, text, linkHref, linkText) {
    return '<div class="section-head"><div><p class="eyebrow">' + esc(kicker) + "</p><h2>" + title + "</h2></div>" +
      (text ? "<p>" + esc(text) + "</p>" : "") +
      (linkHref ? '<a class="text-link" href="' + linkHref + '">' + esc(linkText) + " " + icon("arrow") + "</a>" : "") +
      "</div>";
  }

  function videoTeaser(v) {
    return '<a class="video-teaser" href="#/videos">' +
      '<span class="video-thumb"><img src="' + esc(v.poster) + '" alt="" decoding="async"><span class="video-play">' + icon("play") + '</span><span class="video-dur">' + esc(v.dur) + "</span></span>" +
      "<b>" + esc(v.title) + "</b><small>" + esc(v.sub) + "</small>" +
      "</a>";
  }

  function mediaTeaser(m) {
    return '<a class="media-teaser" href="#/mediathek" style="' + eraVars(m.era) + '">' +
      '<span class="media-thumb"><img src="' + esc(m.src) + '" alt="' + esc(m.alt) + '" decoding="async"></span>' +
      "<b>" + esc(m.title) + "</b><small>" + esc(m.caption) + "</small>" +
      "</a>";
  }

  function mediaCard(m) {
    return '<figure class="media-card" style="' + eraVars(m.era) + '">' +
      '<div class="media-img"><img src="' + esc(m.src) + '" alt="' + esc(m.alt) + '" decoding="async"></div>' +
      '<figcaption><b>' + esc(m.title) + "</b><span>" + esc(m.caption) + "</span>" +
      '<a class="media-credit" href="' + esc(m.page) + '" target="_blank" rel="noopener">' + esc(m.artist) + " · " + esc(m.license) + " · Wikimedia Commons ↗</a></figcaption></figure>";
  }

  function topicFigure(t) {
    const m = t.image ? mediaById(t.image) : null;
    if (!m) return "";
    return '<section class="section tight" style="padding-top:0"><div class="container">' +
      '<figure class="topic-figure"><img src="' + esc(m.src) + '" alt="' + esc(m.alt) + '" decoding="async">' +
      '<figcaption><span>' + esc(m.caption) + "</span>" +
      '<a href="' + esc(m.page) + '" target="_blank" rel="noopener">' + esc(m.artist) + " · " + esc(m.license) + " ↗</a></figcaption></figure>" +
      "</div></section>";
  }

  /* ---------------- Videos ---------------- */

  function renderVideos() {
    return '<div class="page">' +
      '<section class="page-hero"><div class="container">' +
        '<div class="crumbs"><a href="#/">Start</a><span class="sep">/</span><span>Videos</span></div>' +
        '<p class="eyebrow">Lernvideos · ' + D.videos.length + ' Folgen</p><h1>Erst sehen, dann <em>verstehen</em></h1>' +
        '<p class="lead">Sechs Filme mit deutscher Stimme: Politik, Bundestag, Markt, EU, Grundrechte und Geld. Zusammen rund siebzehn Minuten – und zu jeder Folge gibt es die passenden Übungen.</p>' +
        '<div class="video-note">' + icon("play") + " Alle Filme im 16:9-Format · mit deutscher Stimme · werbefrei</div>" +
      "</div></section>" +
      '<section class="section tight"><div class="container">' +
        '<div class="video-grid">' + D.videos.map(function (v) {
          const t = topicById(v.topic);
          return '<article class="video-card" id="video-' + v.id + '">' +
            '<div class="video-frame"><video controls preload="metadata" playsinline aria-label="Lernvideo: ' + esc(v.title) + '" poster="' + esc(v.poster) + '">' +
              '<source src="' + esc(v.src) + '" type="video/mp4">Dein Browser kann dieses Video nicht abspielen.</video></div>' +
            '<div class="video-body">' +
              '<div class="video-meta"><span>Folge ' + esc(v.no) + ' · 16:9</span><span class="video-dur-inline">' + esc(v.dur) + "</span></div>" +
              "<h2>" + esc(v.title) + "</h2>" +
              "<p>" + esc(v.sub) + "</p>" +
              '<div class="video-tags">' + v.tags.map(function (tag) { return "<span>" + esc(tag) + "</span>"; }).join("") + "</div>" +
              (t ? '<a class="text-link" href="#/thema/' + t.id + '">Passend üben: ' + esc(t.title) + " " + icon("arrow") + "</a>" : "") +
              '<a class="text-link video-download" href="' + esc(v.src) + '" download>Film herunterladen (MP4) ' + icon("arrow") + "</a>" +
            "</div></article>";
        }).join("") + "</div>" +
        '<div class="video-foot"><p class="small muted">Die Filme laufen direkt im Browser. Keine Anmeldung, kein Tracking, keine externen Player. <a class="text-link" href="#/bildnachweise">Bilder & Lizenzen ' + icon("arrow") + '</a></p><a class="btn btn-ghost small" href="#/themen">Zu den Themen ' + icon("arrow") + "</a></div>" +
      "</div></section>" +
    "</div>";
  }

  /* ---------------- Mediathek ---------------- */

  let mediaEra = "all";

  function renderMediathek() {
    const chips = [{ id: "all", name: "Alle" }].concat(Object.keys(D.eras).map(function (k) {
      return { id: k, name: D.eras[k].name };
    })).map(function (c) {
      return '<button class="filter-chip' + (mediaEra === c.id ? " active" : "") + '" type="button" data-era="' + c.id + '">' + esc(c.name) + "</button>";
    }).join("");
    return '<div class="page">' +
      '<section class="page-hero"><div class="container">' +
        '<div class="crumbs"><a href="#/">Start</a><span class="sep">/</span><span>Mediathek</span></div>' +
        '<p class="eyebrow">Bilder & Medien</p><h1>Frei nutzbare <em>Motive</em></h1>' +
        '<p class="lead">Fotos aus Wikimedia Commons und sechs eigene Lernfilme – für Unterricht, Referate und eigene Materialien. Zu jedem Bild stehen Urheber, Lizenz und Quelle; bitte beim Weiterverwenden angeben.</p>' +
        '<div class="media-note">' + icon("check") + " CC-lizenziert oder gemeinfrei · Quellenangabe auf der Bildnachweis-Seite</div>" +
        '<div class="filter-bar">' + chips + "</div>" +
      "</div></section>" +
      '<section class="section tight"><div class="container">' +
        '<div class="media-grid" id="mediaGrid">' + D.media.map(function (m) {
          return '<div class="media-wrap" data-era="' + m.era + '">' + mediaCard(m) + "</div>";
        }).join("") + "</div>" +
        '<div class="empty-note hidden" id="mediaEmpty">Kein Bild in diesem Feld.</div>' +
        '<p class="small muted mt-24">Alle Motive stammen von Wikimedia Commons. Die vollständigen Nachweise findest du unter <a class="text-link" href="#/bildnachweise">Bildnachweise ' + icon("arrow") + "</a>.</p>" +
      "</div></section>" +
      '<section class="section alt"><div class="container">' +
        sectionHead("Lernvideos", "Sechs Filme <em>zum Thema</em>", "Alle Filme sind eigene PoWiLab-Produktionen und dürfen im Unterricht gezeigt werden – mit Sprecher, Kapiteln und passenden Übungen.", "#/videos", "Alle Videos") +
        '<div class="video-strip">' + D.videos.map(videoTeaser).join("") + "</div>" +
      "</div></section>" +
    "</div>";
  }

  function mountMediathek() {
    $$(".filter-chip").forEach(function (b) {
      b.addEventListener("click", function () {
        mediaEra = b.dataset.era;
        $$(".filter-chip").forEach(function (x) { x.classList.toggle("active", x === b); });
        let n = 0;
        $$(".media-wrap").forEach(function (w) {
          const show = mediaEra === "all" || w.dataset.era === mediaEra;
          w.hidden = !show;
          if (show) n++;
        });
        $("#mediaEmpty").classList.toggle("hidden", n > 0);
      });
    });
  }

  function renderBildnachweise() {
    const rows = D.media.map(function (m) {
      return '<li><b>' + esc(m.title) + "</b> – " + esc(m.artist) + " · " + esc(m.license) +
        ' · <a href="' + esc(m.page) + '" target="_blank" rel="noopener">Quelle bei Wikimedia Commons ↗</a></li>';
    }).join("");
    const videoRows = D.videos.filter(function (v) { return v.credits && v.credits.length; }).map(function (v) {
      return '<li><b>Film „' + esc(v.title) + "“</b><ul>" + v.credits.map(function (c) {
        return "<li>" + esc(c.name) + " – " + esc(c.artist) + " · " + esc(c.license) + ' · <a href="' + esc(c.page) + '" target="_blank" rel="noopener">Quelle ↗</a></li>';
      }).join("") + "</ul></li>";
    }).join("");
    return '<div class="page">' +
      '<section class="page-hero"><div class="container">' +
        '<div class="crumbs"><a href="#/">Start</a><span class="sep">/</span><span>Bildnachweise</span></div>' +
        '<p class="eyebrow">Rechte & Quellen</p><h1>Bild- und <em>Videonachweise</em></h1>' +
        '<p class="lead">Alle externen Motive sind unter Creative-Commons-Lizenzen oder gemeinfrei verfügbar. Die Angaben gelten auch für bearbeitete Fassungen (z. B. zugeschnitten oder als WebP gespeichert).</p>' +
      "</div></section>" +
      '<section class="section tight"><div class="container">' +
        '<div class="panel"><h2 style="font-family:var(--display);font-size:24px;letter-spacing:-.03em">Bilder</h2><ul class="credit-list">' + rows + "</ul></div>" +
        (videoRows ? '<div class="panel mt-16"><h2 style="font-family:var(--display);font-size:24px;letter-spacing:-.03em">Bilder in den Lernvideos</h2><ul class="credit-list">' + videoRows + "</ul></div>" : "") +
        '<p class="small muted mt-16">Die Lernvideos selbst, ihre Grafiken und Sprechertexte sind eigene Arbeiten von PoWiLab. Die Website nutzt keine Tracker und lädt keine Inhalte von fremden Servern nach.</p>' +
      "</div></section>" +
    "</div>";
  }

  /* ---------------- Home ---------------- */

  function dailyQuestion() {
    const qs = allQuestions();
    return qs[dayOfYear() % qs.length];
  }

  function renderDaily() {
    const q = dailyQuestion();
    const done = s.daily && s.daily.date === dayKey() && s.daily.done;
    const options = q.options.map(function (o, i) {
      let cls = "daily-opt";
      if (done) {
        if (i === q.a) cls += " correct";
        if (i === s.daily.pick && i !== q.a) cls += " wrong";
      }
      return '<button class="' + cls + '" type="button" data-i="' + i + '"' + (done ? " disabled" : "") + ">" + esc(o) + "</button>";
    }).join("");
    return '<div class="daily-card" id="dailyCard">' +
      '<p class="eyebrow">Tagesfrage · ' + new Date().toLocaleDateString("de-DE", { day: "2-digit", month: "long" }) + "</p>" +
      '<p class="daily-q">' + esc(q.q) + "</p>" +
      '<div class="daily-opts">' + options + "</div>" +
      (done ? '<p class="daily-feedback">' + (s.daily.correct ? "Richtig! " : "Nicht ganz. ") + esc(q.e) + "</p>" : "") +
      "</div>";
  }

  function renderHome() {
    const p = overallPct();
    const qs = allQuestions();
    return '<div class="page">' +
      '<section class="hero"><div class="container hero-grid">' +
        '<div class="hero-copy">' +
          '<p class="eyebrow"><span class="pulse-dot"></span> Klasse 9 · Gymnasium · G9</p>' +
          "<h1>Politik ist kein <em>Zuschauersport</em>.</h1>" +
          '<p class="lead">Wer entscheidet, was in Deutschland gilt? Warum kostet ein Brot, was es kostet? Und was hat dein Handy mit Bergbau in Chile zu tun? Erklärungen, Quellen, Streitfragen und Training – klar, kontrovers und ohne Anmeldung.</p>' +
          '<div class="hero-cta"><a class="btn btn-primary" href="#/themen">' + icon("play") + " Themen starten</a>" +
          '<a class="btn btn-ghost" href="#/streit">' + icon("compass") + " Streitfrage öffnen</a></div>" +
          '<div class="hero-stats"><span><b>' + D.topics.length + "</b> Themen</span><span><b>" + qs.length + "</b> Quizfragen</span><span><b>" + D.media.length + "</b> Bilder</span><span><b>" + D.videos.length + "</b> Filme</span><span><b>" + D.dilemmas.length + "</b> Streitfälle</span></div>" +
        "</div>" +
        '<div class="hero-visual">' +
          '<span class="chip chip-1">Macht</span><span class="chip chip-2">Freiheit</span><span class="chip chip-3">Gerechtigkeit</span>' +
          '<div class="dossier"><div class="dossier-head"><span class="lab-dots"><i></i><i></i><i></i></span> PoWiLab · Themenakte 01 <span class="dossier-status">Klasse 9</span></div>' +
            '<div class="dossier-paper"><div class="dossier-meta"><span>Feld I</span><span>Demokratie</span></div>' +
              '<div class="dossier-year">§</div>' +
              '<div class="dossier-title">Wer entscheidet?</div>' +
              '<div class="dossier-lines"><div class="dossier-line"><b>Grundgesetz</b><i></i> Art. 1: Würde</div><div class="dossier-line"><b>Bundestag</b><i></i> 630 Sitze</div><div class="dossier-line"><b>Markt</b><i></i> Preis & Wettbewerb</div></div>' +
              '<span class="dossier-stamp">Politik</span>' +
            "</div>" +
            '<div class="dossier-foot"><div class="dossier-ring" style="--p:' + p + '"><span>' + p + '%</span></div><div class="dossier-foot-text"><b>Dein Fortschritt</b><span>' + (s.answered || 0) + " von " + qs.length + " Aufgaben</span></div></div>" +
          "</div>" +
          '<p class="hero-note">' + icon("check") + " Keine Anmeldung · Fortschritt bleibt in deinem Browser</p>" +
        "</div>" +
      "</div></section>" +

      '<section class="section tight"><div class="container">' +
        sectionHead("Der rote Faden", "Vier Felder, <em>ein Auftrag</em>", "Von der Demokratie über Wahlen und Märkte bis zur EU – vier Zugänge zur Frage: Wie wollen wir zusammenleben und wirtschaften?", "#/zeitstrahl", "Alle Stationen") +
        '<div class="era-strip">' + Object.keys(D.eras).map(eraCard).join("") + "</div>" +
      "</div></section>" +

      '<section class="section"><div class="container">' +
        sectionHead("Dein Lernweg", "Themen, die <em>mitentscheiden</em>", "Jedes Thema verbindet Erklärung, Quelle und Quiz. Du kannst überall einsteigen – und musst nicht mit dem ersten anfangen.", "#/themen", "Alle Themen") +
        '<div class="topic-grid">' + D.topics.map(topicCard).join("") + "</div>" +
      "</div></section>" +

      '<section class="section alt"><div class="container">' +
        sectionHead("Werkzeuge", "Mehr als <em>Meinungen</em>", "Zeitstrahl, Quellenlabor, Streitlabor und Begriffe – vier Zugänge zur Politik und zur Wirtschaft.") +
        '<div class="tool-grid">' +
          '<a class="tool-card" href="#/zeitstrahl"><span class="tool-icon">' + icon("timeline") + "</span><b>Zeitstrahl</b><p>" + D.timeline.length + " Stationen von der Magna Carta bis zur Klimapolitik, filterbar nach Feld und durchsuchbar.</p><span>Öffnen →</span></a>" +
          '<a class="tool-card" href="#/quellen"><span class="tool-icon">' + icon("source") + "</span><b>Quellenlabor</b><p>Politische Texte und Dokumente mit der Methode Klären–Prüfen–Abwägen.</p><span>Analysieren →</span></a>" +
          '<a class="tool-card" href="#/streit"><span class="tool-icon">' + icon("compass") + "</span><b>Streitlabor</b><p>" + D.dilemmas.length + " Fälle zum Entscheiden: Tempolimit, Wahlalter, Mindestlohn, EU und mehr.</p><span>Entscheiden →</span></a>" +
          '<a class="tool-card" href="#/begriffe"><span class="tool-icon">' + icon("cards") + "</span><b>Begriffe</b><p>" + D.glossary.length + " Fachbegriffe von Agenda-Setting bis Zivilgesellschaft – als Liste oder Karteikarte.</p><span>Lernen →</span></a>" +
        "</div>" +
      "</div></section>" +

      '<section class="section alt"><div class="container">' +
        sectionHead("Bilder & Medien", "Frei nutzbare <em>Motive</em>", "Fotos von Bundestag, EU, Märkten und Rechenzentren – für Unterricht, Referate und eigene Materialien, mit vollständigem Bildnachweis.", "#/mediathek", "Zur Mediathek") +
        '<div class="media-strip">' + D.media.slice(0, 4).map(mediaTeaser).join("") + "</div>" +
      "</div></section>" +

      '<section class="section"><div class="container">' +
        sectionHead("Lernvideos", "Erst sehen, dann <em>verstehen</em>", "Sechs Filme mit deutscher Stimme: Politik, Bundestag, Markt, EU, Grundrechte und Geld. Zusammen rund siebzehn Minuten.", "#/videos", "Alle Videos") +
        '<div class="video-strip">' + D.videos.map(videoTeaser).join("") + "</div>" +
      "</div></section>" +

      '<section class="section"><div class="container">' +
        '<div class="daily-grid"><div id="dailyHost">' + renderDaily() + "</div>" +
          '<div class="daily-card dark quote-card"><div><div class="quote-mark">„</div><blockquote>' + esc(D.quotes[dayOfYear() % D.quotes.length].t) + '</blockquote></div><cite>' + esc(D.quotes[dayOfYear() % D.quotes.length].s) + "</cite></div>" +
        "</div>" +
      "</div></section>" +

      '<section class="section tight"><div class="container">' +
        '<div class="cta-band"><div><p class="kicker light">Bereit für die Klausur?</p><h2>Prüfe dein Wissen in <em>20 Fragen</em>.</h2><p>Die Klausursimulation läuft 15 Minuten mit Timer, Note und Auswertung. Ohne Anmeldung, direkt im Browser.</p></div><a class="btn btn-gold" href="#/training">Klausur starten ' + icon("arrow") + "</a></div>" +
      "</div></section>" +
    "</div>";
  }

  function mountHome() {
    mountDaily();
  }

  function mountDaily() {
    const card = $("#dailyCard");
    if (!card) return;
    card.querySelectorAll(".daily-opt").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const q = dailyQuestion();
        const pick = Number(btn.dataset.i);
        const ok = pick === q.a;
        s.daily = { date: dayKey(), done: true, correct: ok, pick: pick };
        Store.save();
        recordAnswer(q._topic, ok);
        SFX.play(ok ? "correct" : "wrong");
        if (ok) confetti();
        const host = $("#dailyHost");
        if (host) { host.innerHTML = renderDaily(); mountDaily(); }
      });
    });
  }

  /* ---------------- Themen ---------------- */

  let topicFilter = "all";

  function renderThemen(initialEra) {
    topicFilter = (initialEra && (initialEra === "all" || D.eras[initialEra])) ? initialEra : "all";
    const chips = [{ id: "all", name: "Alle" }].concat(Object.keys(D.eras).map(function (k) {
      return { id: k, name: D.eras[k].name };
    })).map(function (c) {
      return '<button class="filter-chip' + (topicFilter === c.id ? " active" : "") + '" type="button" data-era="' + c.id + '">' + esc(c.name) + "</button>";
    }).join("");
    return '<div class="page">' +
      '<section class="page-hero"><div class="container">' +
        '<div class="crumbs"><a href="#/">Start</a><span class="sep">/</span><span>Themen</span></div>' +
        '<p class="eyebrow">Klasse 9 · G9</p><h1>Alle Themen im <em>Überblick</em></h1>' +
        '<p class="lead">' + D.topics.length + ' Themen, vier Felder. Wähle einen Schwerpunkt oder filtere nach Feld.</p>' +
        '<div class="filter-bar">' + chips + '<div class="search-wrap">' + icon("search") + '<input id="topicSearch" type="search" placeholder="Thema suchen …" aria-label="Themen durchsuchen"></div></div>' +
      "</div></section>" +
      '<section class="section tight"><div class="container">' +
        '<div class="row-between" style="margin-bottom:14px"><p class="small muted" id="topicCount">' + D.topics.length + " Themen</p><p class=\"small muted\">" + totalQuestions() + " Quizfragen</p></div>" +
        '<div class="topic-grid" id="topicGrid">' + D.topics.map(function (t) {
          return '<div class="topic-wrap" data-era="' + t.era + '" data-search="' + esc((t.title + " " + t.short + " " + t.years).toLowerCase()) + '">' + topicCard(t) + "</div>";
        }).join("") + "</div>" +
        '<div class="empty-note hidden" id="topicEmpty">Kein Thema gefunden. Ändere den Filter oder den Suchbegriff.</div>' +
      "</div></section>" +
    "</div>";
  }

  function mountThemen() {
    const grid = $("#topicGrid");
    const search = $("#topicSearch");
    let q = "";
    function apply() {
      let shown = 0;
      $$(".topic-wrap", grid).forEach(function (w) {
        const eraOk = topicFilter === "all" || w.dataset.era === topicFilter;
        const searchOk = !q || w.dataset.search.indexOf(q) !== -1;
        const show = eraOk && searchOk;
        w.hidden = !show;
        if (show) shown++;
      });
      $("#topicCount").textContent = shown + (shown === 1 ? " Thema" : " Themen");
      $("#topicEmpty").classList.toggle("hidden", shown > 0);
    }
    $$(".filter-chip").forEach(function (b) {
      b.addEventListener("click", function () {
        topicFilter = b.dataset.era;
        $$(".filter-chip").forEach(function (x) { x.classList.toggle("active", x === b); });
        apply();
      });
    });
    if (search) search.addEventListener("input", function () { q = search.value.trim().toLowerCase(); apply(); });
    apply();
  }

  /* ---------------- Topic page ---------------- */

  function renderTopic(t) {
    const e = eraOf(t.era);
    const st = stat(t.id);
    const p = pct(st.c, t.quiz.length);
    const idx = D.topics.indexOf(t);
    const prev = D.topics[(idx - 1 + D.topics.length) % D.topics.length];
    const next = D.topics[(idx + 1) % D.topics.length];
    const sections = t.sections.map(function (sec, i) {
      return '<article class="lesson-card" id="sec-' + i + '">' +
        "<h2>" + esc(sec.h) + "</h2>" +
        sec.p.map(function (par) { return "<p>" + esc(par) + "</p>"; }).join("") +
        (sec.list ? "<ul>" + sec.list.map(function (li) { return "<li>" + esc(li) + "</li>"; }).join("") + "</ul>" : "") +
        (sec.quote ? '<div class="quote-box"><p>„' + esc(sec.quote.t) + '“</p><cite>' + esc(sec.quote.s) + "</cite></div>" : "") +
        (sec.term ? '<div class="term-box"><b>' + esc(sec.term.t) + "</b><span>" + esc(sec.term.d) + "</span></div>" : "") +
        "</article>";
    }).join("");
    const side = t.sections.map(function (sec, i) {
      return '<a href="#sec-' + i + '" data-scroll="sec-' + i + '"><i></i>' + esc(sec.h) + "</a>";
    }).join("");
    return '<div class="page" style="' + eraVars(t.era) + '">' +
      '<section class="topic-hero"><div class="container">' +
        '<div class="crumbs"><a href="#/">Start</a><span class="sep">/</span><a href="#/themen">Themen</a><span class="sep">/</span><span>' + esc(t.title) + "</span></div>" +
        '<div class="topic-hero-grid"><div>' +
          '<p class="eyebrow" style="color:' + e.color + '">' + esc(e.name) + " · " + esc(t.years) + "</p>" +
          "<h1>" + esc(t.title) + "</h1>" +
          '<p class="lead">' + esc(t.intro) + "</p>" +
          '<div class="topic-facts"><span class="fact-pill">' + icon("clock") + t.minutes + " Minuten</span><span class=\"fact-pill\">" + icon("target") + t.quiz.length + " Quizfragen</span><span class=\"fact-pill\">" + icon("source") + "Quelle enthalten</span><span class=\"fact-pill\">" + icon("progress") + "Level " + t.level + "</span></div>" +
        "</div>" +
        '<aside class="topic-aside"><h3>Das kannst du danach</h3><ul class="goal-list">' + t.goals.map(function (g, i) {
          return "<li><i>" + (i + 1) + "</i><span>" + esc(g) + "</span></li>";
        }).join("") + '</ul><div class="progress-row"><div class="pr-top"><span>Dein Fortschritt</span><b>' + p + '%</b></div><div class="progress-bar"><i style="width:' + p + '%"></i></div></div></aside>' +
        "</div>" +
      "</div></section>" +

      topicFigure(t) +

      '<section class="section tight"><div class="container lesson-layout">' +
        '<div class="lesson-main">' + sections +
          '<div class="merksatz"><b>Merke</b><p>' + esc(t.merksatz) + "</p></div>" +
          '<article class="lesson-card" id="quellenfenster"><h2>Quellenfenster</h2><p>' + esc(t.source.text) + '</p><div class="quote-box"><p style="font-family:var(--sans);font-size:12.5px;font-style:normal">' + esc(t.source.q) + '</p><cite>' + esc(t.source.cite) + "</cite></div>" +
            '<details class="mt-16"><summary style="cursor:pointer;font-size:12.5px;font-weight:600;color:var(--oxblood)">Musterantwort anzeigen</summary><p style="font-size:13px">' + esc(t.source.a) + "</p></details>" +
            '<p class="mt-16"><a class="text-link" href="#/quellen">Zur Methode im Quellenlabor ' + icon("arrow") + "</a></p>" +
          "</article>" +
          '<article class="lesson-card" id="quiz"><div class="quiz-head"><h3>Quiz zu diesem Thema</h3><span class="quiz-count" id="lessonQuizCount">' + t.quiz.length + " Fragen</span></div><div id=\"lessonQuiz\"></div></article>" +
          '<div class="row-between" style="margin-top:6px"><a class="btn btn-quiet small" href="#/thema/' + prev.id + '">← ' + esc(prev.title) + '</a><a class="btn btn-ghost small" href="#/thema/' + next.id + '">' + esc(next.title) + " →</a></div>" +
        "</div>" +
        '<aside class="lesson-side">' +
          '<div class="side-card"><h4>Auf dieser Seite</h4><nav class="side-nav"><a href="#sec-0" data-scroll="sec-0"><i></i>Überblick</a>' + side + '<a href="#quellenfenster" data-scroll="quellenfenster"><i></i>Quellenfenster</a><a href="#quiz" data-scroll="quiz"><i></i>Quiz</a></nav></div>' +
          '<div class="side-card"><h4>Merksatz</h4><p class="side-quote">„' + esc(t.merksatz) + '“</p></div>' +
          '<div class="side-card"><h4>Feld</h4><p class="small"><b>' + esc(e.name) + "</b><br>" + esc(e.span) + '</p><p class="small muted mt-8">' + esc(e.desc) + "</p></div>" +
        "</aside>" +
      "</div></section>" +
    "</div>";
  }

  function mountTopic(t) {
    $$("[data-scroll]").forEach(function (a) {
      a.addEventListener("click", function (ev) {
        ev.preventDefault();
        const el = document.getElementById(a.dataset.scroll);
        if (el) {
          const y = el.getBoundingClientRect().top + window.pageYOffset - 92;
          window.scrollTo({ top: y, behavior: "smooth" });
        }
      });
    });
    const root = $("#lessonQuiz");
    if (!root) return;
    root.innerHTML = '<div class="quiz-result" style="padding:22px 8px"><div class="big">' + t.quiz.length + '</div><h3>Fragen warten auf dich</h3><p>Beantworte die Fragen und merke dir die Begründungen. Falsche Antworten kosten nichts – sie zeigen dir, wo du nachlesen solltest.</p><button class="btn btn-primary" id="startLessonQuiz" type="button">' + icon("play") + " Quiz starten</button></div>";
    $("#startLessonQuiz").addEventListener("click", function () {
      SFX.play("click");
      startQuiz(root, topicQuestions(t), { mode: "lesson", topicId: t.id, title: t.title, total: t.quiz.length });
    });
  }

  /* ---------------- Quiz engine ---------------- */

  let activeTimer = null;

  function clearActiveTimer() {
    if (activeTimer) { clearInterval(activeTimer); activeTimer = null; }
  }

  function gradeFor(p) {
    if (p >= 92) return 1;
    if (p >= 81) return 2;
    if (p >= 66) return 3;
    if (p >= 50) return 4;
    if (p >= 30) return 5;
    return 6;
  }
  function gradeLabel(g) {
    return { 1: "sehr gut", 2: "gut", 3: "befriedigend", 4: "ausreichend", 5: "mangelhaft", 6: "ungenügend" }[g];
  }

  function startQuiz(root, questions, opts) {
    clearActiveTimer();
    opts = opts || {};
    const total = questions.length;
    const state = { i: 0, score: 0, answers: [], done: false, remaining: opts.seconds || 0 };
    let timerEl = null;

    function drawTimer() {
      if (!timerEl) return;
      const m = Math.floor(state.remaining / 60);
      const sec = state.remaining % 60;
      timerEl.textContent = String(m).padStart(2, "0") + ":" + String(sec).padStart(2, "0");
      timerEl.classList.toggle("warn", state.remaining <= 60);
    }

    function startTimer() {
      if (!opts.seconds) return;
      activeTimer = setInterval(function () {
        state.remaining -= 1;
        drawTimer();
        if (state.remaining <= 0) { clearActiveTimer(); finish(true); }
      }, 1000);
    }

    function draw() {
      if (state.done) return;
      const q = questions[state.i];
      const letters = ["A", "B", "C", "D"];
      root.innerHTML = '<div class="quiz-card" style="' + (q._era ? eraVars(q._era) : "") + '">' +
        '<div class="quiz-head"><h3>' + esc(opts.title || "Training") + '</h3><div style="display:flex;align-items:center;gap:9px"><span class="quiz-count">Frage ' + (state.i + 1) + " / " + total + "</span>" + (opts.seconds ? '<span class="timer" id="quizTimer">--:--</span>' : "") + "</div></div>" +
        '<div class="quiz-progress"><i style="width:' + Math.round((state.i / total) * 100) + '%"></i></div>' +
        '<p class="q-text">' + esc(q.q) + "</p>" +
        '<div class="options">' + q.options.map(function (o, i) {
          return '<button class="opt" type="button" data-i="' + i + '"><span class="key">' + letters[i] + "</span><span>" + esc(o) + "</span></button>";
        }).join("") + "</div>" +
        '<div class="explain" id="quizExplain" hidden></div>' +
        '<div class="quiz-foot"><span class="hint" id="quizHint">Antippen, um zu antworten.</span><button class="btn btn-primary small" id="quizNext" type="button" hidden>Weiter ' + icon("arrow") + "</button></div>" +
        "</div>";
      timerEl = $("#quizTimer");
      drawTimer();
      let answered = false;
      $$(".opt", root).forEach(function (btn) {
        btn.addEventListener("click", function () {
          if (answered) return;
          answered = true;
          const pick = Number(btn.dataset.i);
          const ok = pick === q.a;
          $$(".opt", root).forEach(function (b, i) {
            b.disabled = true;
            if (i === q.a) b.classList.add("correct");
            if (i === pick && !ok) b.classList.add("wrong");
          });
          state.answers.push({ q: q, pick: pick, ok: ok });
          if (ok) state.score++;
          recordAnswer(q._topic || opts.topicId, ok);
          SFX.play(ok ? "correct" : "wrong");
          const ex = $("#quizExplain");
          ex.hidden = false;
          ex.textContent = (ok ? "Richtig. " : "Richtig ist: " + q.options[q.a] + ". ") + q.e;
          const next = $("#quizNext");
          next.hidden = false;
          next.innerHTML = (state.i === total - 1 ? "Ergebnis ansehen " : "Weiter ") + icon("arrow");
          next.addEventListener("click", function () {
            SFX.play("click");
            state.i++;
            if (state.i >= total) finish(false);
            else draw();
          });
          $("#quizHint").textContent = ok ? "Stark! Weiter geht's." : "Kurz nachlesen lohnt sich.";
        });
      });
    }

    function finish(timeUp) {
      if (state.done) return;
      state.done = true;
      clearActiveTimer();
      const correct = state.score;
      const p = pct(correct, total);
      const grade = gradeFor(p);
      const wrong = state.answers.filter(function (a) { return !a.ok; });
      if (p === 100) { s.perfectRuns = (s.perfectRuns || 0) + 1; }
      if (opts.mode === "exam") {
        s.exams.push({ date: new Date().toISOString(), pct: p, correct: correct, total: total, grade: grade });
        if (s.exams.length > 12) s.exams = s.exams.slice(-12);
      }
      addXp(20 + (p >= 80 ? 20 : 0));
      Store.save();
      checkBadges();
      if (p >= 80) { confetti(); SFX.play("finish"); }
      else SFX.play("click");
      const title = p >= 92 ? "Sehr stark!" : p >= 66 ? "Das sitzt schon gut." : p >= 50 ? "Bestanden – mit Lücken." : "Noch eine Runde?";
      root.innerHTML = '<div class="quiz-card" style="' + (opts.mode === "exam" ? eraVars("demokratie") : "") + '"><div class="quiz-result">' +
        '<div class="big">' + p + "%</div>" +
        "<h3>" + title + "</h3>" +
        "<p>" + (timeUp ? "Die Zeit ist abgelaufen. " : "") + "Du hast " + correct + " von " + total + " Fragen richtig beantwortet." + (opts.mode === "exam" ? " Note: <b>" + grade + " (" + gradeLabel(grade) + ")</b>." : "") + "</p>" +
        '<div class="score-line"><div><b>' + correct + "</b><span>richtig</span></div><div><b>" + (total - correct) + "</b><span>falsch</span></div><div><b>+" + (20 + (p >= 80 ? 20 : 0)) + "</b><span>XP</span></div></div>" +
        '<div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center"><button class="btn btn-primary" id="quizAgain" type="button">' + icon("reset") + ' Nochmal</button><a class="btn btn-ghost" href="#/themen">Zu den Themen</a><a class="btn btn-quiet" href="#/fortschritt">Fortschritt</a></div>' +
        (wrong.length ? '<div class="review-list"><h4 style="font-family:var(--display);font-size:13px;margin:6px 0 2px">Das solltest du nachlesen</h4>' + wrong.map(function (a) {
          return '<div class="review-item"><b>' + esc(a.q.q) + '</b><span class="no">Deine Antwort: ' + esc(a.q.options[a.pick]) + '</span><br><span class="ok">Richtig: ' + esc(a.q.options[a.q.a]) + "</span></div>";
        }).join("") + "</div>" : "") +
        "</div></div>";
      const again = $("#quizAgain");
      if (again) again.addEventListener("click", function () { startQuiz(root, questions, opts); });
    }

    draw();
    startTimer();
  }

  /* ---------------- Timeline ---------------- */

  let tlEra = "all";
  let tlQuery = "";

  function renderTimeline() {
    const chips = [{ id: "all", name: "Alle" }].concat(Object.keys(D.eras).map(function (k) { return { id: k, name: D.eras[k].name }; })).map(function (c) {
      return '<button class="filter-chip' + (tlEra === c.id ? " active" : "") + '" data-era="' + c.id + '">' + esc(c.name) + "</button>";
    }).join("");
    const band = Object.keys(D.eras).map(function (k) {
      const e = D.eras[k];
      return '<button type="button" data-jump="' + k + '" style="text-align:left;background:none;border:0"><b>' + esc(e.name) + "</b><span>" + esc(e.span) + " · " + D.timeline.filter(function (x) { return x.era === k; }).length + " Stationen</span></button>";
    }).join("");
    return '<div class="page">' +
      '<section class="page-hero"><div class="container">' +
        '<div class="crumbs"><a href="#/">Start</a><span class="sep">/</span><span>Zeitstrahl</span></div>' +
        '<p class="eyebrow">Von der Magna Carta bis zur Klimapolitik</p><h1>Die Geschichte der Demokratie <em>zum Anfassen</em></h1>' +
        '<p class="lead">Von der Magna Carta über die Weimarer Verfassung bis zur Europäischen Union und zur Klimapolitik. Klicke eine Station an, um die Kurzbeschreibung zu lesen.</p>' +
        '<div class="timeline-tools">' + chips + '<div class="search-wrap">' + icon("search") + '<input id="tlSearch" type="search" placeholder="Jahr, Person oder Idee suchen …" aria-label="Zeitstrahl durchsuchen"></div></div>' +
      "</div></section>" +
      '<section class="section tight"><div class="container">' +
        '<div class="era-band">' + band + "</div>" +
        '<div class="timeline" id="timelineList">' + D.timeline.map(function (ev, i) {
          const t = ev.topic ? topicById(ev.topic) : null;
          return '<div class="tl-item" data-era="' + ev.era + '" data-search="' + esc((ev.y + " " + ev.d + " " + ev.t + " " + ev.x).toLowerCase()) + '" style="' + eraVars(ev.era) + '">' +
            '<div class="tl-card"><button class="tl-btn" type="button" aria-expanded="false"><span class="tl-year">' + esc(ev.y) + '</span><span class="tl-main"><b>' + esc(ev.t) + "</b><small>" + esc(ev.d) + " · " + esc(ev.tag) + '</small></span><span class="tl-plus">+</span></button>' +
            '<div class="tl-detail"><p>' + esc(ev.x) + "</p>" + (t ? '<a class="tl-link" href="#/thema/' + t.id + '">Mehr im Thema „' + esc(t.title) + "“ →</a>" : "") + "</div></div></div>";
        }).join("") + "</div>" +
        '<div class="empty-note hidden" id="tlEmpty">Kein Ereignis gefunden.</div>' +
      "</div></section>" +
    "</div>";
  }

  function mountTimeline() {
    const list = $("#timelineList");
    function apply() {
      let n = 0;
      $$(".tl-item", list).forEach(function (item) {
        const eraOk = tlEra === "all" || item.dataset.era === tlEra;
        const qOk = !tlQuery || item.dataset.search.indexOf(tlQuery) !== -1;
        const show = eraOk && qOk;
        item.hidden = !show;
        if (show) n++;
      });
      $("#tlEmpty").classList.toggle("hidden", n > 0);
    }
    $$(".filter-chip").forEach(function (b) {
      b.addEventListener("click", function () {
        tlEra = b.dataset.era;
        $$(".filter-chip").forEach(function (x) { x.classList.toggle("active", x === b); });
        apply();
      });
    });
    $$("[data-jump]").forEach(function (b) {
      b.addEventListener("click", function () {
        tlEra = b.dataset.jump;
        const chip = $$(".filter-chip").find(function (x) { return x.dataset.era === tlEra; });
        if (chip) chip.click();
        const first = list.querySelector(".tl-item:not([hidden])");
        if (first) first.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    });
    const search = $("#tlSearch");
    if (search) search.addEventListener("input", function () { tlQuery = search.value.trim().toLowerCase(); apply(); });
    $$(".tl-btn", list).forEach(function (btn) {
      btn.addEventListener("click", function () {
        const item = btn.closest(".tl-item");
        const open = item.classList.toggle("open");
        btn.setAttribute("aria-expanded", String(open));
        SFX.play("tap");
      });
    });
    apply();
  }

  /* ---------------- Sources ---------------- */

  let srcEra = "all";

  function renderQuellen() {
    const chips = [{ id: "all", name: "Alle" }].concat(Object.keys(D.eras).map(function (k) { return { id: k, name: D.eras[k].name }; })).map(function (c) {
      return '<button class="filter-chip' + (srcEra === c.id ? " active" : "") + '" data-era="' + c.id + '">' + esc(c.name) + "</button>";
    }).join("");
    return '<div class="page">' +
      '<section class="page-hero"><div class="container">' +
        '<div class="crumbs"><a href="#/">Start</a><span class="sep">/</span><span>Quellen</span></div>' +
        '<p class="eyebrow">Quellenlabor</p><h1>Texte <em>befragen</em></h1>' +
        '<p class="lead">Politische Texte sind keine neutralen Fenster in die Wahrheit. Sie wurden von Menschen mit Interessen geschrieben – von Verfassungsgebern, Ökonomen und Parteien. Hier lernst du, sie Schritt für Schritt zu lesen und zu prüfen.</p>' +
        '<div class="method-grid">' +
          '<div class="method-card"><span class="num">1</span><b>Klären</b><p>Wer schreibt wann, für wen – und auf welche Frage antwortet der Text?</p></div>' +
          '<div class="method-card"><span class="num">2</span><b>Prüfen</b><p>Welche Begriffe, Prämissen und Schlussfolgerungen stehen im Text?</p></div>' +
          '<div class="method-card"><span class="num">3</span><b>Abwägen</b><p>Überzeugt das Argument – und was würde ein Einwand dagegen sagen?</p></div>' +
        "</div>" +
        '<div class="filter-bar">' + chips + "</div>" +
      "</div></section>" +
      '<section class="section tight"><div class="container">' +
        '<div class="source-grid" id="sourceGrid">' + D.sources.map(function (src) {
          return '<div class="source-wrap" data-era="' + src.era + '" style="' + eraVars(src.era) + '"><a class="source-card" href="#/quelle/' + src.id + '">' +
            '<span class="source-type">' + esc(src.type) + "</span><h3>" + esc(src.title) + "</h3><p>" + esc(src.intro) + '</p><div class="source-meta"><span>' + esc(src.year) + " · " + esc(eraOf(src.era).name) + "</span><span>" + src.tasks.length + " Aufgaben</span></div>" +
            '<span class="text-link">Text analysieren ' + icon("arrow") + "</span></a></div>";
        }).join("") + "</div>" +
        '<div class="empty-note hidden" id="srcEmpty">Kein Text in diesem Feld.</div>' +
      "</div></section>" +
    "</div>";
  }

  function mountQuellen() {
    $$(".filter-chip").forEach(function (b) {
      b.addEventListener("click", function () {
        srcEra = b.dataset.era;
        $$(".filter-chip").forEach(function (x) { x.classList.toggle("active", x === b); });
        let n = 0;
        $$(".source-wrap").forEach(function (w) {
          const show = srcEra === "all" || w.dataset.era === srcEra;
          w.hidden = !show;
          if (show) n++;
        });
        $("#srcEmpty").classList.toggle("hidden", n > 0);
      });
    });
  }

  function renderSource(src) {
    const done = s.sourcesDone.indexOf(src.id) !== -1;
    return '<div class="page" style="' + eraVars(src.era) + '">' +
      '<section class="page-hero" style="padding-bottom:18px"><div class="container source-page">' +
        '<div class="crumbs"><a href="#/">Start</a><span class="sep">/</span><a href="#/quellen">Quellen</a><span class="sep">/</span><span>' + esc(src.title) + "</span></div>" +
        '<div class="row-between"><div><span class="source-type">' + esc(src.type) + ' · ' + esc(src.year) + "</span><h1 style=\"font-family:var(--display);font-size:clamp(30px,4vw,48px);letter-spacing:-.04em;line-height:1;margin-top:10px\">" + esc(src.title) + '</h1></div><span class="pill era">' + esc(eraOf(src.era).name) + "</span></div>" +
        '<p class="lead" style="font-size:15px;margin-top:14px">' + esc(src.intro) + "</p>" +
      "</div></section>" +
      '<section class="section tight"><div class="container source-page">' +
        '<div class="source-doc"><span class="doc-label">Text · ' + esc(src.type) + '</span><h2>' + esc(src.title) + '</h2><p class="doc-meta">' + esc(src.year) + " · " + esc(eraOf(src.era).name) + '</p><div class="doc-text">' + esc(src.text) + '</div><p class="doc-cite">' + esc(src.cite) + "</p></div>" +
        '<div class="row-between mt-24"><h2 style="font-family:var(--display);font-size:24px;letter-spacing:-.03em">Aufgaben zum Text</h2>' + (done ? '<span class="pill era">✓ analysiert</span>' : "") + "</div>" +
        '<p class="small muted mt-8">Erst selbst überlegen, dann die Musterantwort öffnen. Es gibt nicht immer nur eine richtige Formulierung.</p>' +
        '<div class="task-list" id="taskList">' + src.tasks.map(function (task, i) {
          return '<div class="task" data-task="' + i + '"><div class="task-q"><i>' + (i + 1) + "</i><span>" + esc(task.q) + '</span></div><p class="task-hint">Tipp: ' + esc(task.h) + '</p><div class="task-a">' + esc(task.a) + '</div><div class="task-foot"><button class="btn btn-quiet small" type="button" data-reveal="' + i + '">Musterantwort zeigen</button></div></div>';
        }).join("") + "</div>" +
        '<div class="row-between mt-24"><a class="btn btn-ghost small" href="#/quellen">← Alle Quellen</a><a class="btn btn-primary small" href="#/training">Weiter zum Training ' + icon("arrow") + "</a></div>" +
      "</div></section>" +
    "</div>";
  }

  function mountSource(src) {
    const tasks = $$("#taskList .task");
    $$("[data-reveal]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const task = btn.closest(".task");
        task.classList.add("revealed");
        SFX.play("pop");
        if (tasks.length && tasks.every(function (t) { return t.classList.contains("revealed"); })) {
          markSourceDone(src.id);
          confetti();
        }
      });
    });
  }

  /* ---------------- Dilemma ---------------- */

  function dilemmaById(id) { return D.dilemmas.find(function (d) { return d.id === id; }); }

  function renderDilemmaList() {
    const chosen = Object.keys(s.dilemmas || {}).length;
    return '<div class="page">' +
      '<section class="page-hero"><div class="container">' +
        '<div class="crumbs"><a href="#/">Start</a><span class="sep">/</span><span>Streitfragen</span></div>' +
        '<p class="eyebrow">Streitlabor</p><h1>Entscheiden, <em>begründen, abwägen</em></h1>' +
        '<p class="lead">Eine Streitfrage ist keine Prüfungsfrage mit einer richtigen Antwort. Unterschiedliche Werte und Interessen prallen aufeinander. Probiere aus, wie sich verschiedene politische Perspektiven anfühlen.</p>' +
        '<div class="method-grid">' +
          '<div class="method-card"><span class="num">1</span><b>Position beziehen</b><p>Entscheide dich – auch wenn keine Option perfekt ist.</p></div>' +
          '<div class="method-card"><span class="num">2</span><b>Perspektiven prüfen</b><p>Vergleiche Freiheit, Gerechtigkeit, Wohlstand und Nachhaltigkeit.</p></div>' +
          '<div class="method-card"><span class="num">3</span><b>Urteil begründen</b><p>Erkläre, warum dein Grund schwerer wiegt als die anderen.</p></div>' +
        "</div>" +
        '<p class="small muted mt-16">' + chosen + " von " + D.dilemmas.length + " Streitfälle entschieden</p>" +
      "</div></section>" +
      '<section class="section tight"><div class="container">' +
        '<div class="dilemma-grid">' + D.dilemmas.map(function (d) {
          const done = !!(s.dilemmas && s.dilemmas[d.id]);
          return '<a class="dilemma-card" href="#/streit/' + d.id + '" style="' + eraVars(d.era) + '">' +
            '<div class="dilemma-top"><span class="source-type">' + esc(d.tag) + "</span>" + (done ? '<span class="pill era">✓ entschieden</span>' : "") + "</div>" +
            "<h3>" + esc(d.title) + "</h3>" +
            "<p>" + esc(d.setup.slice(0, 138)) + " …</p>" +
            '<span class="text-link">Streitfrage öffnen ' + icon("arrow") + "</span></a>";
        }).join("") + "</div>" +
      "</div></section>" +
    "</div>";
  }

  function dilemmaLenses(d, pick) {
    return '<div class="lens-grid">' + d.lenses.map(function (l) {
      return '<div class="lens-card"><b>' + esc(l.name) + "</b><p>" + esc(l.text) + "</p></div>";
    }).join("") + "</div>" +
      '<div class="lens-follow"><h3>Weiterdenken</h3><ul>' + d.follow.map(function (q) { return "<li>" + esc(q) + "</li>"; }).join("") + "</ul></div>" +
      '<p class="small muted mt-16">Deine Wahl: <b>' + esc(d.options[pick].t) + "</b>. Es gibt keine Musterlösung – nur besser und schlechter begründete Antworten.</p>";
  }

  function renderDilemmaCase(d) {
    const chosen = s.dilemmas && s.dilemmas[d.id];
    const topic = topicById(d.topic);
    return '<div class="page" style="' + eraVars(d.era) + '">' +
      '<section class="page-hero" style="padding-bottom:18px"><div class="container source-page">' +
        '<div class="crumbs"><a href="#/">Start</a><span class="sep">/</span><a href="#/streit">Streitfragen</a><span class="sep">/</span><span>' + esc(d.title) + "</span></div>" +
        '<div class="row-between"><div><span class="source-type">Streitfrage · ' + esc(d.tag) + '</span><h1 style="font-family:var(--display);font-size:clamp(30px,4vw,48px);letter-spacing:-.04em;line-height:1;margin-top:10px">' + esc(d.title) + '</h1></div><span class="pill era">' + esc(eraOf(d.era).name) + "</span></div>" +
        '<p class="lead" style="font-size:15px;margin-top:14px">' + esc(d.setup) + "</p>" +
      "</div></section>" +
      '<section class="section tight"><div class="container source-page">' +
        '<div class="dilemma-question"><span class="doc-label">Deine Entscheidung</span><h2>' + esc(d.question) + "</h2>" +
          '<div class="dilemma-options" id="dilemmaOptions">' + d.options.map(function (o, i) {
            return '<button class="dilemma-option' + (chosen && chosen.pick === i ? " chosen" : "") + '" type="button" data-pick="' + i + '"' + (chosen ? " disabled" : "") + '><b>' + esc(o.t) + "</b><span>" + esc(o.d) + "</span></button>";
          }).join("") + "</div>" +
        "</div>" +
        '<div id="dilemmaResult">' + (chosen ? dilemmaLenses(d, chosen.pick) : "") + "</div>" +
        '<div class="row-between mt-24"><a class="btn btn-ghost small" href="#/streit">← Alle Streitfälle</a>' + (topic ? '<a class="btn btn-primary small" href="#/thema/' + topic.id + '">Zum Thema „' + esc(topic.title) + "“ " + icon("arrow") + "</a>" : "") + "</div>" +
      "</div></section>" +
    "</div>";
  }

  function mountDilemmaCase(d) {
    if (s.dilemmas && s.dilemmas[d.id]) return;
    $$("#dilemmaOptions .dilemma-option").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const pick = Number(btn.dataset.pick);
        s.dilemmas = s.dilemmas || {};
        s.dilemmas[d.id] = { pick: pick, date: new Date().toISOString() };
        Store.save();
        touchDay();
        s.days[dayKey()] = (s.days[dayKey()] || 0) + 1;
        addXp(10);
        checkBadges();
        updateHeader();
        SFX.play("pop");
        $$("#dilemmaOptions .dilemma-option").forEach(function (b, i) {
          b.disabled = true;
          b.classList.toggle("chosen", i === pick);
        });
        $("#dilemmaResult").innerHTML = dilemmaLenses(d, pick);
        toast("Streitfrage entschieden · +10 XP", "xp", "S");
      });
    });
  }

  /* ---------------- Glossary / flashcards ---------------- */

  let glossEra = "all";
  let glossLetter = "all";
  let flashIndex = 0;
  let flashRevealed = false;

  function renderBegriffe() {
    const chips = [{ id: "all", name: "Alle" }].concat(Object.keys(D.eras).map(function (k) { return { id: k, name: D.eras[k].name }; })).map(function (c) {
      return '<button class="filter-chip' + (glossEra === c.id ? " active" : "") + '" data-era="' + c.id + '">' + esc(c.name) + "</button>";
    }).join("");
    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
    return '<div class="page">' +
      '<section class="page-hero"><div class="container">' +
        '<div class="crumbs"><a href="#/">Start</a><span class="sep">/</span><span>Begriffe</span></div>' +
        '<p class="eyebrow">Fachsprache</p><h1>Begriffe, die <em>tragen</em></h1>' +
        '<p class="lead">' + D.glossary.length + ' Begriffe aus vier Feldern. Lerne sie als Liste oder im Karteikartenmodus – und erkenne sie in Texten wieder.</p>' +
        '<div class="glossary-tools">' + chips + '<button class="btn btn-ghost small" id="flashToggle" type="button">' + icon("cards") + ' Karteikarten</button><div class="search-wrap">' + icon("search") + '<input id="glossSearch" type="search" placeholder="Begriff suchen …" aria-label="Begriffe durchsuchen"></div></div>' +
      "</div></section>" +
      '<section class="section tight"><div class="container">' +
        '<div id="glossList">' +
          '<div class="alpha-index" id="alphaIndex">' + letters.map(function (l) {
            const has = D.glossary.some(function (g) { return g.t.charAt(0).toUpperCase() === l; });
            return '<button type="button" data-letter="' + l + '"' + (has ? "" : " disabled") + ">" + l + "</button>";
          }).join("") + "</div>" +
          '<div class="glossary-grid" id="glossGrid">' + D.glossary.map(function (g) {
            return '<div class="term-wrap" data-era="' + g.era + '" data-letter="' + esc(g.t.charAt(0).toUpperCase()) + '" data-search="' + esc((g.t + " " + g.d).toLowerCase()) + '" style="' + eraVars(g.era) + '"><div class="term-card"><b>' + esc(g.t) + "</b><p>" + esc(g.d) + '</p><span class="term-era">' + esc(eraOf(g.era).name) + "</span></div></div>";
          }).join("") + "</div>" +
          '<div class="empty-note hidden" id="glossEmpty">Kein Begriff gefunden.</div>' +
        "</div>" +
        '<div id="flashMode" class="hidden"><div class="flash-wrap"><div class="flashcard" id="flashcard"><span class="fc-label">Karteikarte · <span id="flashCounter">1 / ' + D.glossary.length + '</span></span><div class="fc-term" id="flashTerm">–</div><div class="fc-def" id="flashDef" hidden></div><span class="fc-hint" id="flashHint">Antippen, um die Definition zu zeigen</span></div></div>' +
          '<div class="flash-controls"><button class="btn btn-quiet small" id="flashPrev" type="button">← Zurück</button><button class="btn btn-ghost small" id="flashKnow" type="button">' + icon("check") + ' Gewusst</button><button class="btn btn-primary small" id="flashNext" type="button">Weiter ' + icon("arrow") + "</button></div>" +
          '<p class="center small muted mt-16"><button class="text-link" id="flashExit" type="button" style="background:none;border:0">Zur Liste zurück</button></p>' +
        "</div>" +
      "</div></section>" +
    "</div>";
  }

  function mountGlossary() {
    let q = "";
    function apply() {
      let n = 0;
      $$(".term-wrap").forEach(function (w) {
        const eraOk = glossEra === "all" || w.dataset.era === glossEra;
        const letterOk = glossLetter === "all" || w.dataset.letter === glossLetter;
        const qOk = !q || w.dataset.search.indexOf(q) !== -1;
        const show = eraOk && letterOk && qOk;
        w.hidden = !show;
        if (show) n++;
      });
      $("#glossEmpty").classList.toggle("hidden", n > 0);
    }
    $$(".filter-chip").forEach(function (b) {
      b.addEventListener("click", function () {
        glossEra = b.dataset.era;
        $$(".filter-chip").forEach(function (x) { x.classList.toggle("active", x === b); });
        apply();
      });
    });
    $$("#alphaIndex button").forEach(function (b) {
      b.addEventListener("click", function () {
        glossLetter = glossLetter === b.dataset.letter ? "all" : b.dataset.letter;
        $$("#alphaIndex button").forEach(function (x) { x.style.background = x === b && glossLetter !== "all" ? "var(--ink)" : ""; x.style.color = x === b && glossLetter !== "all" ? "var(--gold)" : ""; });
        apply();
      });
    });
    const search = $("#glossSearch");
    if (search) search.addEventListener("input", function () { q = search.value.trim().toLowerCase(); apply(); });

    function drawFlash() {
      const g = D.glossary[flashIndex % D.glossary.length];
      $("#flashCounter").textContent = (flashIndex % D.glossary.length + 1) + " / " + D.glossary.length;
      $("#flashTerm").textContent = g.t;
      $("#flashDef").textContent = g.d;
      $("#flashDef").hidden = !flashRevealed;
      $("#flashHint").textContent = flashRevealed ? "Antippen, um die Definition zu verbergen" : "Antippen, um die Definition zu zeigen";
      $("#flashcard").style.setProperty("--era", eraOf(g.era).color);
    }
    function showFlash(on) {
      $("#glossList").classList.toggle("hidden", on);
      $("#flashMode").classList.toggle("hidden", !on);
      if (on) { flashRevealed = false; drawFlash(); }
      $("#flashToggle").innerHTML = on ? icon("book") + " Zur Liste" : icon("cards") + " Karteikarten";
    }
    $("#flashToggle").addEventListener("click", function () {
      showFlash($("#flashMode").classList.contains("hidden"));
      SFX.play("click");
    });
    $("#flashExit").addEventListener("click", function () { showFlash(false); });
    $("#flashcard").addEventListener("click", function () { flashRevealed = !flashRevealed; drawFlash(); SFX.play("tap"); });
    $("#flashPrev").addEventListener("click", function () { flashIndex = (flashIndex - 1 + D.glossary.length) % D.glossary.length; flashRevealed = false; drawFlash(); });
    $("#flashNext").addEventListener("click", function () { flashIndex = (flashIndex + 1) % D.glossary.length; flashRevealed = false; drawFlash(); });
    $("#flashKnow").addEventListener("click", function () {
      const g = D.glossary[flashIndex % D.glossary.length];
      markTermKnown(g.t);
      SFX.play("coin");
      flashIndex = (flashIndex + 1) % D.glossary.length;
      flashRevealed = false;
      drawFlash();
    });
    apply();
  }

  /* ---------------- Training ---------------- */

  function renderTraining() {
    const eraChips = Object.keys(D.eras).map(function (k) {
      return '<button class="filter-chip" type="button" data-era="' + k + '">' + esc(D.eras[k].name) + "</button>";
    }).join("");
    return '<div class="page">' +
      '<section class="page-hero"><div class="container">' +
        '<div class="crumbs"><a href="#/">Start</a><span class="sep">/</span><span>Training</span></div>' +
        '<p class="eyebrow">Üben & Prüfen</p><h1>Dein Wissen <em>auf die Probe</em></h1>' +
        '<p class="lead">Drei Modi: eine kurze Runde, ein Training pro Feld oder die große Klausur mit Timer und Note.</p>' +
      "</div></section>" +
      '<section class="section tight"><div class="container training-shell" id="trainingStage">' +
        '<div class="mode-grid">' +
          '<button class="mode-card" type="button" data-mode="quick"><span class="mode-tag">10 Fragen</span><h3>Schnellrunde</h3><p>Zehn zufällige Fragen aus allen Feldern. Ideal für zwischendurch – ohne Timer.</p><span class="mode-meta"><span>+10 XP pro Treffer</span><span>ca. 4 Min.</span></span></button>' +
          '<button class="mode-card" type="button" data-mode="era"><span class="mode-tag">12 Fragen</span><h3>Feld-Training</h3><p>Konzentriere dich auf ein Feld. Wähle unten deinen Schwerpunkt und starte.</p><span class="mode-meta"><span>+10 XP pro Treffer</span><span>ca. 5 Min.</span></span></button>' +
          '<button class="mode-card" type="button" data-mode="exam"><span class="mode-tag">Klausur</span><h3>Klausursimulation</h3><p>20 Fragen, 15 Minuten, Note und Auswertung. Wie in der Schule – nur ohne Nervosität.</p><span class="mode-meta"><span>20 Fragen</span><span>15 Min.</span></span></button>' +
        "</div>" +
        '<div class="panel mt-16" id="eraPicker"><div class="row-between"><h3 style="margin-bottom:0">Feld wählen</h3><span class="pill">Für das Feld-Training</span></div><div class="pill-row mt-8" id="eraChips">' + eraChips + '</div></div>' +
        '<div class="exam-intro mt-16"><span><b>So funktioniert\'s:</b> Antwort antippen, Begründung lesen, weiter.</span><span><b>Tipp:</b> Erst raten, dann nachlesen bringt mehr als nur lesen.</span></div>' +
        '<div class="panel mt-24"><h3>Deine letzten Ergebnisse</h3>' + (s.exams.length ? '<div class="review-list" style="margin-top:0">' + s.exams.slice(-4).reverse().map(function (e) {
          return '<div class="review-item row-between"><span>' + new Date(e.date).toLocaleDateString("de-DE") + " · " + e.correct + "/" + e.total + " richtig</span><b>Note " + e.grade + " · " + e.pct + "%</b></div>";
        }).join("") + "</div>" : '<p class="small muted">Noch keine Klausur geschrieben. Starte oben mit der Klausursimulation.</p>') + "</div>" +
      "</div></section>" +
    "</div>";
  }

  function mountTraining() {
    let era = "demokratie";
    $$(".filter-chip[data-era]").forEach(function (b) {
      b.addEventListener("click", function () {
        era = b.dataset.era;
        $$(".filter-chip[data-era]").forEach(function (x) { x.classList.toggle("active", x === b); });
      });
    });
    $$(".mode-card").forEach(function (b) {
      b.addEventListener("click", function () {
        const mode = b.dataset.mode;
        const stage = $("#trainingStage");
        SFX.play("whoosh");
        if (mode === "quick") {
          startQuiz(stage, shuffle(allQuestions()).slice(0, 10), { mode: "quick", title: "Schnellrunde", total: 10 });
        } else if (mode === "era") {
          const qs = shuffle(allQuestions().filter(function (q) { return q._era === era; })).slice(0, 12);
          startQuiz(stage, qs, { mode: "era", title: "Feld-Training · " + eraOf(era).name, total: 12 });
        } else {
          startQuiz(stage, shuffle(allQuestions()).slice(0, 20), { mode: "exam", title: "Klausur", total: 20, seconds: 15 * 60 });
        }
        window.scrollTo({ top: stage.getBoundingClientRect().top + window.pageYOffset - 90, behavior: "smooth" });
      });
    });
    const first = $$(".filter-chip[data-era]")[0];
    if (first) first.classList.add("active");
  }

  /* ---------------- Progress ---------------- */

  function renderProgress() {
    const acc = s.answered ? Math.round((s.correct / s.answered) * 100) : 0;
    const week = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date(); d.setDate(d.getDate() - i);
      week.push({ key: dayKey(d), label: d.toLocaleDateString("de-DE", { weekday: "short" }).replace(".", ""), n: s.days[dayKey(d)] || 0, today: i === 0 });
    }
    const max = Math.max.apply(null, week.map(function (w) { return w.n; }).concat([1]));
    const known = s.termsKnown.length;
    return '<div class="page">' +
      '<section class="page-hero"><div class="container">' +
        '<div class="crumbs"><a href="#/">Start</a><span class="sep">/</span><span>Fortschritt</span></div>' +
        '<p class="eyebrow">Dein Lernstand</p><h1>Was du schon <em>kannst</em></h1>' +
        '<p class="lead">Alles bleibt lokal in deinem Browser gespeichert. Kein Konto, keine Übertragung.</p>' +
      "</div></section>" +
      '<section class="section tight"><div class="container">' +
        '<div class="stat-grid">' +
          '<div class="stat-card"><span class="sc-label">Level</span><div class="sc-value">' + level() + '</div><div class="sc-sub">' + s.xp + " XP · noch " + (150 - (s.xp % 150)) + " bis Level " + (level() + 1) + '</div><div class="progress-bar mt-8"><i style="width:' + levelPct() + '%;background:var(--gold)"></i></div></div>' +
          '<div class="stat-card"><span class="sc-label">Aufgaben</span><div class="sc-value">' + (s.answered || 0) + '</div><div class="sc-sub">' + totalQuestions() + " insgesamt</div></div>" +
          '<div class="stat-card"><span class="sc-label">Trefferquote</span><div class="sc-value">' + acc + '%</div><div class="sc-sub">' + (s.correct || 0) + " richtige Antworten</div></div>" +
          '<div class="stat-card"><span class="sc-label">Serie</span><div class="sc-value">' + (s.streak || 0) + '</div><div class="sc-sub">Tage · Bestwert ' + (s.bestStreak || 0) + " Tage</div></div>" +
        "</div>" +
        '<div class="progress-cols"><div class="panel"><h3>Themen im Überblick</h3><div class="mastery-list">' + D.topics.map(function (t) {
          const p = pct(stat(t.id).c, t.quiz.length);
          return '<div class="mastery-item" style="' + eraVars(t.era) + '"><div class="mastery-top"><b>' + esc(t.title) + "</b><span>" + stat(t.id).c + "/" + t.quiz.length + '</span></div><div class="progress-bar"><i style="width:' + p + '%"></i></div></div>';
        }).join("") + "</div></div>" +
        '<div class="panel"><h3>Deine Woche</h3><div class="week-chart">' + week.map(function (w) {
          return '<div class="week-col' + (w.today ? " today" : "") + '"><b>' + (w.n || "") + '</b><i style="height:' + Math.max(4, Math.round((w.n / max) * 88)) + '%"></i><span>' + w.label + "</span></div>";
        }).join("") + '</div><p class="small muted mt-16">' + (s.streak ? "Aktuelle Serie: " + s.streak + " Tag" + (s.streak === 1 ? "" : "e") + ". Dranbleiben lohnt sich." : "Beantworte eine Frage, um deine Serie zu starten.") + "</p></div></div>" +
        '<div class="progress-cols mt-16"><div class="panel"><h3>Abzeichen</h3><div class="badge-grid">' + BADGES.map(function (b) {
          const on = s.badges.indexOf(b.id) !== -1;
          return '<div class="badge' + (on ? " on" : "") + '" title="' + esc(b.desc) + '"><span class="b-mark">' + esc(b.mark) + "</span><b>" + esc(b.name) + "</b><span>" + esc(b.desc) + "</span></div>";
        }).join("") + "</div></div>" +
        '<div class="panel"><h3>Quellen, Begriffe & Streitfälle</h3><p class="small muted">Quellen analysiert: <b>' + s.sourcesDone.length + " / " + D.sources.length + "</b></p><div class=\"progress-bar mt-8\"><i style=\"width:" + pct(s.sourcesDone.length, D.sources.length) + '%;background:var(--sage)"></i></div>' +
        '<p class="small muted mt-16">Begriffe gewusst: <b>' + known + " / " + D.glossary.length + "</b></p><div class=\"progress-bar mt-8\"><i style=\"width:" + pct(known, D.glossary.length) + '%;background:var(--gold)"></i></div>' +
        '<p class="small muted mt-16">Streitfälle entschieden: <b>' + Object.keys(s.dilemmas || {}).length + " / " + D.dilemmas.length + "</b></p><div class=\"progress-bar mt-8\"><i style=\"width:" + pct(Object.keys(s.dilemmas || {}).length, D.dilemmas.length) + '%;background:var(--teal)"></i></div>' +
        '<div class="divider"></div><h3 style="margin-bottom:8px">Klausuren</h3>' + (s.exams.length ? '<div class="review-list" style="margin-top:0">' + s.exams.slice(-3).reverse().map(function (e) {
          return '<div class="review-item row-between"><span>' + new Date(e.date).toLocaleDateString("de-DE") + "</span><b>Note " + e.grade + " · " + e.pct + "%</b></div>";
        }).join("") + "</div>" : '<p class="small muted">Noch keine Simulation.</p>') +
        '<div class="divider"></div><button class="btn btn-quiet danger small" id="resetProgress" type="button">' + icon("reset") + " Fortschritt löschen</button></div></div>" +
      "</div></section>" +
    "</div>";
  }

  function mountProgress() {
    const btn = $("#resetProgress");
    if (btn) btn.addEventListener("click", function () {
      if (window.confirm("Wirklich allen Fortschritt löschen? Das kann nicht rückgängig gemacht werden.")) {
        try { localStorage.removeItem(KEY); } catch (e) {}
        location.reload();
      }
    });
  }

  /* ---------------- Routing ---------------- */

  let currentRoute = "";

  function parseRoute() {
    const raw = (location.hash || "#/").replace(/^#\/?/, "");
    return raw.split("/").filter(Boolean);
  }

  function setNav(path) {
    $$(".nav a").forEach(function (a) {
      const nav = a.getAttribute("data-nav");
      const active = nav === path;
      a.classList.toggle("active", active);
      if (active) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
  }

  function handleRoute() {
    clearActiveTimer();
    const parts = parseRoute();
    const path = parts[0] || "";
    const app = $("#app");
    if (!app) return;
    setNav(path === "" ? "/" : "/" + path);
    const nav = $("#mainNav");
    if (nav) nav.classList.remove("open");
    const menuBtn = $("#menuBtn");
    if (menuBtn) menuBtn.setAttribute("aria-expanded", "false");

    let html = "";
    let mount = function () {};
    let title = "PoWiLab – Politik verstehen, Wirtschaft durchschauen";

    if (path === "") {
      html = renderHome();
      mount = mountHome;
    } else if (path === "themen") {
      html = renderThemen(parts[1] || "all");
      mount = mountThemen;
      if (parts[1]) topicFilter = parts[1];
      title = "Themen · PoWiLab";
    } else if (path === "thema" && parts[1]) {
      const t = topicById(parts[1]);
      if (!t) { html = renderNotFound(); title = "Nicht gefunden · PoWiLab"; }
      else {
        html = renderTopic(t);
        mount = function () { mountTopic(t); };
        title = t.title + " · PoWiLab";
      }
    } else if (path === "zeitstrahl") {
      html = renderTimeline();
      mount = mountTimeline;
      title = "Zeitstrahl · PoWiLab";
    } else if (path === "videos") {
      html = renderVideos();
      mount = function () {};
      title = "Lernvideos · PoWiLab";
    } else if (path === "mediathek") {
      html = renderMediathek();
      mount = mountMediathek;
      title = "Mediathek · PoWiLab";
    } else if (path === "bildnachweise") {
      html = renderBildnachweise();
      mount = function () {};
      title = "Bildnachweise · PoWiLab";
    } else if (path === "quellen") {
      html = renderQuellen();
      mount = mountQuellen;
      title = "Quellenlabor · PoWiLab";
    } else if (path === "quelle" && parts[1]) {
      const src = D.sources.find(function (x) { return x.id === parts[1]; });
      if (!src) { html = renderNotFound(); title = "Nicht gefunden · PoWiLab"; }
      else {
        html = renderSource(src);
        mount = function () { mountSource(src); };
        title = src.title + " · Quellenlabor";
      }
    } else if (path === "streit" && parts[1]) {
      const d = dilemmaById(parts[1]);
      if (!d) { html = renderNotFound(); title = "Nicht gefunden · PoWiLab"; }
      else {
        html = renderDilemmaCase(d);
        mount = function () { mountDilemmaCase(d); };
        title = d.title + " · Streitlabor";
      }
    } else if (path === "streit") {
      html = renderDilemmaList();
      mount = function () {};
      title = "Streitlabor · PoWiLab";
    } else if (path === "begriffe") {
      html = renderBegriffe();
      mount = mountGlossary;
      title = "Begriffe · PoWiLab";
    } else if (path === "training") {
      html = renderTraining();
      mount = mountTraining;
      title = "Training · PoWiLab";
    } else if (path === "fortschritt") {
      html = renderProgress();
      mount = mountProgress;
      title = "Fortschritt · PoWiLab";
    } else {
      html = renderNotFound();
      title = "Nicht gefunden · PoWiLab";
    }

    app.innerHTML = html;
    document.title = title;
    mount();
    updateHeader();
    if (currentRoute !== location.hash) {
      window.scrollTo(0, 0);
      currentRoute = location.hash;
    }
    app.focus({ preventScroll: true });
  }

  function renderNotFound() {
    return '<div class="page"><section class="page-hero"><div class="container center" style="padding:60px 0"><p class="eyebrow">404</p><h1>Diese Seite gibt es <em>nicht</em>.</h1><p class="lead" style="margin:14px auto 22px">Vielleicht wurde der Link falsch geschrieben. Zurück zum Anfang?</p><a class="btn btn-primary" href="#/">Zur Startseite</a></div></section></div>';
  }

  /* ---------------- Init ---------------- */

  function init() {
    Store.load();
    // Referenz nach dem Laden aktualisieren
    Object.keys(s).forEach(function (k) { delete s[k]; });
    Object.assign(s, Store.data);
    Store.data = s;

    const soundOn = localStorage.getItem("powilab.sound") !== "off";
    SFX.setMuted(!soundOn);
    const soundBtn = $("#soundToggle");
    if (soundBtn) {
      soundBtn.classList.toggle("off", !soundOn);
      soundBtn.setAttribute("aria-pressed", String(soundOn));
      soundBtn.addEventListener("click", function () {
        const muted = !SFX.isMuted();
        SFX.setMuted(muted);
        localStorage.setItem("powilab.sound", muted ? "off" : "on");
        soundBtn.classList.toggle("off", muted);
        soundBtn.setAttribute("aria-pressed", String(!muted));
        if (!muted) SFX.play("pop");
      });
    }

    const menuBtn = $("#menuBtn");
    const nav = $("#mainNav");
    if (menuBtn && nav) {
      menuBtn.addEventListener("click", function () {
        const open = nav.classList.toggle("open");
        menuBtn.setAttribute("aria-expanded", String(open));
      });
    }

    document.addEventListener("click", function (e) {
      const a = e.target.closest("a");
      if (a && a.getAttribute("href") && a.getAttribute("href").indexOf("#/") === 0) {
        SFX.play("click");
      }
    });

    window.addEventListener("hashchange", handleRoute);
    if (!location.hash) history.replaceState(null, "", "#/");
    handleRoute();
    updateHeader();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();

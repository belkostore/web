/* =====================================================================
   BELKO STORE – WEBSITE SCRIPT
   Routing (tabs), theme, stores, status, live support hours, contact.
   ===================================================================== */
(function () {
  "use strict";
  var C = window.BELKO || {};
  var $  = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (t) { return String(t).replace(/[&<>"']/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]; }); };
  var icon = function (id, cls) { return '<svg class="ic ' + (cls || "") + '"><use href="#' + id + '"/></svg>'; };

  /* ---------------- STATUS META ---------------- */
  var META = {
    operational: { label: "Operational",    cls: "ok"    },
    maintenance: { label: "Maintenance",    cls: "warn"  },
    degraded:    { label: "Degraded",       cls: "warn"  },
    outage:      { label: "Outage",         cls: "bad"   },
    offline:     { label: "Offline",        cls: "off"   },
    development: { label: "In development", cls: "dev"   },
    soon:        { label: "Coming soon",    cls: "off"   }
  };
  var meta = function (s) { return META[s] || META.offline; };

  /* ---------------- ROUTER ---------------- */
  var ROUTES = ["home", "stores", "uptown", "status", "support"];
  var TITLES = { home: "Belko Store – Everything under one roof", stores: "Our Stores – Belko Store", uptown: "Uptown Nine – Only at Belko Store", status: "Status – Belko Store", support: "Support – Belko Store" };

  function show(route, keepScroll) {
    if (ROUTES.indexOf(route) < 0) route = "home";
    $$(".view").forEach(function (v) {
      var on = v.getAttribute("data-view") === route;
      v.hidden = !on;
      if (on) { v.classList.remove("in"); void v.offsetWidth; v.classList.add("in"); }
    });
    $$("[data-route]").forEach(function (a) { a.classList.toggle("is-active", a.getAttribute("data-route") === route); });
    document.body.setAttribute("data-route", route);
    document.title = TITLES[route];
    if (!keepScroll) window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
  }
  function fromHash() {
    var h = (location.hash || "#home").slice(1);
    if (ROUTES.indexOf(h) >= 0) { show(h); return; }
    // anchor inside a view (e.g. #u9-women)
    var el = document.getElementById(h);
    if (el) {
      var v = el.closest(".view");
      if (v) { show(v.getAttribute("data-view"), true); setTimeout(function () { el.scrollIntoView({ behavior: "smooth", block: "start" }); }, 60); return; }
    }
    show("home");
  }
  window.addEventListener("hashchange", fromHash);

  /* ---------------- THEME ---------------- */
  function setTheme(t) {
    document.documentElement.setAttribute("data-theme", t);
    try { localStorage.setItem("belko-theme", t); } catch (e) {}
    var m = $('meta[name="theme-color"]'); if (m) m.setAttribute("content", t === "light" ? "#f3efe8" : "#121212");
  }
  $("#themeBtn").addEventListener("click", function () {
    setTheme(document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light");
  });

  /* header shadow on scroll */
  var top = $("#top");
  window.addEventListener("scroll", function () { top.classList.toggle("is-scrolled", window.scrollY > 8); }, { passive: true });

  /* ---------------- STORES ---------------- */
  function renderStores() {
    var g = $("#storeGrid"); if (!g || !C.stores) return;
    g.innerHTML = C.stores.map(function (s, i) {
      var m = meta(s.status);
      var href = s.link ? ' href="' + esc(s.link) + '"' : "";
      var tag = s.link ? "a" : "article";
      return '<' + tag + ' class="store card' + (s.link ? " store--link" : "") + '"' + href + ' style="--d:' + (i * 60) + 'ms">' +
        '<div class="store__img frame"><img src="' + esc(s.img) + '" alt="' + esc(s.name) + '" loading="lazy"></div>' +
        '<div class="store__body">' +
          '<div class="store__top"><span class="ic-box">' + icon(s.icon) + '</span><div><h3>' + esc(s.name) + '</h3><span class="store__tag">' + esc(s.tag) + '</span></div>' +
          '<span class="badge badge--' + m.cls + '"><span class="dot"></span>' + m.label + '</span></div>' +
          '<p>' + esc(s.text) + '</p>' +
          (s.link ? '<span class="link">Explore ' + icon("i-arrow") + '</span>' : "") +
        '</div></' + tag + '>';
    }).join("");
  }

  /* ---------------- STATUS ---------------- */
  function renderStatus() {
    var G = C.game; if (!G) return;
    var m = meta(G.status);
    var ST = { done: "Done", progress: "In progress", planned: "Planned" };
    var bars = '<ol class="miles">' + (G.milestones || []).map(function (p) {
      return '<li class="mile mile--' + esc(p.state) + '"><span class="mile__dot"></span><span class="mile__lbl">' + esc(p.label) + '</span><b>' + (ST[p.state] || "") + '</b></li>';
    }).join("") + '</ol>';
    $("#statusGame").innerHTML =
      '<div class="sg__left">' +
        '<div class="sg__icon"><img src="assets/brand/belko-mark.png" alt="" width="40" height="46"></div>' +
        '<div><div class="kicker">Main game</div><h2>' + esc(G.name) + ' <span class="muted">· ' + esc(G.place) + '</span></h2>' +
        '<p>' + esc(G.note) + '</p>' +
        '<span class="badge badge--lg badge--' + m.cls + '"><span class="dot"></span>' + m.label + '</span></div>' +
      '</div>' +
      '<div class="sg__right">' + bars + '</div>';

    var sys = C.systems || [];
    $("#sysGrid").innerHTML = sys.map(function (s, i) {
      var sm = meta(s.status);
      return '<div class="sys card sys--' + sm.cls + '" style="--d:' + (i * 40) + 'ms">' +
        '<span class="ic-box">' + icon(s.icon) + '</span>' +
        '<div class="sys__txt"><b>' + esc(s.name) + '</b><span>' + esc(s.desc) + '</span></div>' +
        '<span class="badge badge--' + sm.cls + '"><span class="dot"></span>' + sm.label + '</span></div>';
    }).join("");

    // overall line
    var down = sys.filter(function (s) { return s.status !== "operational"; }).length;
    var d = C.statusUpdated ? new Date(C.statusUpdated + "T12:00:00") : null;
    $("#statusUpdated").innerHTML = icon("i-wrench") + (down === sys.length ? "All store systems are in maintenance" : (sys.length - down) + " of " + sys.length + " operational") +
      (d ? " · Updated " + d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : "");

    $("#statusLegend").innerHTML = ["operational", "maintenance", "outage", "development"].map(function (k) {
      return '<span class="badge badge--' + META[k].cls + '"><span class="dot"></span>' + META[k].label + '</span>';
    }).join("");
  }

  /* ---------------- SUPPORT HOURS (live, Europe/Berlin) ---------------- */
  var DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  var toMin = function (t) { var p = t.split(":"); return (+p[0]) * 60 + (+p[1]); };
  function berlinNow() {
    var parts = new Intl.DateTimeFormat("en-GB", { timeZone: C.timezone || "Europe/Berlin", weekday: "short", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false }).formatToParts(new Date());
    var o = {}; parts.forEach(function (p) { o[p.type] = p.value; });
    var wd = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(o.weekday);
    var h = +o.hour % 24;
    return { day: wd, min: h * 60 + (+o.minute), sec: +o.second, hh: ("0" + h).slice(-2), mm: o.minute };
  }
  function hoursFor(day) { return (C.supportHours || []).filter(function (x) { return x.day === day; })[0]; }
  function fmtDur(m) { var h = Math.floor(m / 60), r = m % 60; return (h ? h + "h " : "") + r + "min"; }

  function renderHoursTable() {
    var order = [1, 2, 3, 4, 5, 6, 0];
    $("#hoursTable").innerHTML = "<tbody>" + order.map(function (d) {
      var h = hoursFor(d);
      return '<tr data-day="' + d + '"><th>' + DAYS[d] + '</th><td>' + (h ? h.open + " – " + h.close : "Closed") + '</td></tr>';
    }).join("") + "</tbody>";
  }

  function tickSupport() {
    var n = berlinNow(), today = hoursFor(n.day), open = false, next = "";
    if (today) {
      var o = toMin(today.open), c = toMin(today.close);
      if (n.min >= o && n.min < c) { open = true; next = "Closes in " + fmtDur(c - n.min) + " · at " + today.close; }
      else if (n.min < o) { next = "Opens today at " + today.open + " · in " + fmtDur(o - n.min); }
    }
    if (!open && !next) {
      for (var i = 1; i <= 7; i++) {
        var d = (n.day + i) % 7, h = hoursFor(d);
        if (h) { next = "Opens " + (i === 1 ? "tomorrow" : DAYS[d]) + " at " + h.open; break; }
      }
    }
    var root = document.body;
    root.classList.toggle("sup-open", open);
    root.classList.toggle("sup-closed", !open);
    $("#supState").textContent = open ? "Support is open" : "Support is closed";
    $("#supNext").textContent = next;
    $("#supClock").textContent = n.hh + ":" + n.mm;
    $(".live-txt").textContent = open ? "Support open" : "Support closed";
    $$("#hoursTable tr").forEach(function (tr) { tr.classList.toggle("is-today", +tr.getAttribute("data-day") === n.day); });
  }

  /* ---------------- CONTACT ---------------- */
  var topic = "Tip";
  function mailLinks() {
    var subj = "[Belko Store] " + topic;
    var body = topic === "Complaint"
      ? "Hello Belko team,\n\nRoblox username:\nWhat happened:\nWhen (date/time):\n\nThank you."
      : topic === "Feedback" ? "Hello Belko team,\n\nRoblox username:\nMy feedback:\n\nThank you."
      : "Hello Belko team,\n\nRoblox username:\nMy tip / idea:\n\nThank you.";
    var e = encodeURIComponent;
    $("#mailBtn").href = "mailto:" + C.email + "?subject=" + e(subj) + "&body=" + e(body);
    $("#gmailBtn").href = "https://mail.google.com/mail/?view=cm&fs=1&to=" + e(C.email) + "&su=" + e(subj) + "&body=" + e(body);
  }
  $$(".topic").forEach(function (b) {
    b.addEventListener("click", function () {
      $$(".topic").forEach(function (x) { x.classList.toggle("is-on", x === b); });
      topic = b.getAttribute("data-topic"); mailLinks();
    });
  });
  function toast(t) { var el = $("#toast"); el.textContent = t; el.classList.add("show"); clearTimeout(toast._t); toast._t = setTimeout(function () { el.classList.remove("show"); }, 1900); }
  $("#copyMail").addEventListener("click", function () {
    var done = function () { toast("E-mail address copied"); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(C.email).then(done, function () { fallbackCopy(); done(); });
    else { fallbackCopy(); done(); }
  });
  function fallbackCopy() { var t = document.createElement("textarea"); t.value = C.email; document.body.appendChild(t); t.select(); try { document.execCommand("copy"); } catch (e) {} t.remove(); }

  /* ---------------- UPTOWN TICKER ---------------- */
  function ticker() {
    var tr = $(".u9-ticker__track"); if (!tr) return;
    var unit = '<span>UPTOWN NINE<i></i></span><span class="t-dim">ONLY AT BELKO STORE</span><span>WOMEN</span><span>MEN</span><span>WINTER</span>';
    tr.innerHTML = new Array(7).join(unit) + new Array(7).join(unit);
  }

  /* ---------------- REVEAL ON SCROLL ---------------- */
  function reveal() {
    if (!("IntersectionObserver" in window)) return;
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("seen"); io.unobserve(e.target); } }); }, { threshold: 0.12 });
    $$(".frame, .card, .stat, .u9-block, .team").forEach(function (el) { el.classList.add("rv"); io.observe(el); });
  }

  /* ---------------- INIT ---------------- */
  $("#year").textContent = new Date().getFullYear();
  $("#mailAddr").textContent = C.email;
  renderStores(); renderStatus(); renderHoursTable(); tickSupport(); mailLinks(); ticker();
  setInterval(tickSupport, 15000);
  fromHash(); reveal();
})();

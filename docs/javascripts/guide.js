// Synchronized preview guide.
//
// A page writes a guide as a title, a lead sentence and a numbered list inside <div class="sg" markdown>,
// each step as "**Step name.** What to do.", followed by <script type="application/json" class="sg-data">
// that describes the App screen for each step. This script turns that into the step list, the
// navigation and a drawn App that follows the selected step. Without it the page still reads as
// a normal numbered procedure.
(function () {
  var MENU = [
    ["Devices", ["Agents", "Identities"]],
    ["Data", ["Storage Metadata", "Device Data", "File Transfer"]],
    ["Logs", ["App", "Identity", "Device"]],
    ["Settings", ["General", "Identity", "Storage", "Server", "Roles", "Users", "Organizations", "Integrations", "Over the air update", "About"]]
  ];
  var PHONE_TABS = ["Agents", "Identities", "Manage", "Settings"];
  var NARROW = "(max-width: 59.9844em)";
  // The guide's own controls follow the page language. Labels inside the drawn App stay as the page writes them.
  var TEXT = {
    en: { next: "Next step   \u2192", restart: "Start again", back: "Back", sample: "Sample data", desktop: "Desktop" },
    da: { next: "N\u00e6ste trin   \u2192", restart: "Start forfra", back: "Tilbage", sample: "Eksempeldata", desktop: "Desktop" },
    ja: { next: "\u6b21\u306e\u30b9\u30c6\u30c3\u30d7   \u2192", restart: "\u6700\u521d\u306b\u623b\u308b", back: "\u623b\u308b", sample: "\u30b5\u30f3\u30d7\u30eb\u30c7\u30fc\u30bf", desktop: "\u30c7\u30b9\u30af\u30c8\u30c3\u30d7" },
    ko: { next: "\ub2e4\uc74c \ub2e8\uacc4   \u2192", restart: "\ucc98\uc74c\ubd80\ud130 \ub2e4\uc2dc", back: "\ub4a4\ub85c", sample: "\uc0d8\ud50c \ub370\uc774\ud130", desktop: "\ub370\uc2a4\ud06c\ud1b1" }
  };
  // The App's own menu and tab names in each language (from the App's language files). Pages name
  // a menu item by its English name; the drawing shows it in the page language.
  var NAMES = {
    da: {"Devices": "Enheder", "Logs": "Logge", "Settings": "Indstillinger", "Agents": "Agenter", "Identities": "Identiteter", "Storage Metadata": "Lagermetadata", "Device Data": "Enhedsdata", "File Transfer": "Filoverf\u00f8rsel", "Identity": "Identitet", "Device": "Enhed", "General": "Generelt", "Storage": "Lager", "Roles": "Roller", "Users": "Brugere", "Organizations": "Organisationer", "Integrations": "Integrationer", "Over the air update": "OTA-opdatering", "About": "Om", "Manage": "Administrer"},
    ja: {"Devices": "\u30c7\u30d0\u30a4\u30b9", "Data": "\u30c7\u30fc\u30bf", "Logs": "\u30ed\u30b0", "Settings": "\u8a2d\u5b9a", "Agents": "\u30a8\u30fc\u30b8\u30a7\u30f3\u30c8", "Identities": "\u30a2\u30a4\u30c7\u30f3\u30c6\u30a3\u30c6\u30a3", "Storage Metadata": "\u30b9\u30c8\u30ec\u30fc\u30b8\u30e1\u30bf\u30c7\u30fc\u30bf", "Device Data": "\u30c7\u30d0\u30a4\u30b9\u30c7\u30fc\u30bf", "File Transfer": "\u30d5\u30a1\u30a4\u30eb\u8ee2\u9001", "App": "\u30a2\u30d7\u30ea", "Identity": "\u30a2\u30a4\u30c7\u30f3\u30c6\u30a3\u30c6\u30a3", "Device": "\u30c7\u30d0\u30a4\u30b9", "General": "\u4e00\u822c", "Storage": "\u30b9\u30c8\u30ec\u30fc\u30b8", "Server": "\u30b5\u30fc\u30d0\u30fc", "Roles": "\u30ed\u30fc\u30eb", "Users": "\u30e6\u30fc\u30b6\u30fc", "Organizations": "\u7d44\u7e54", "Integrations": "\u9023\u643a", "Over the air update": "OTA\u30a2\u30c3\u30d7\u30c7\u30fc\u30c8", "About": "\u30d0\u30fc\u30b8\u30e7\u30f3\u60c5\u5831", "Manage": "\u7ba1\u7406"},
    ko: {"Devices": "\ub514\ubc14\uc774\uc2a4", "Data": "\ub370\uc774\ud130", "Logs": "\ub85c\uadf8", "Settings": "\uc124\uc815", "Agents": "\uc5d0\uc774\uc804\ud2b8", "Identities": "\uc544\uc774\ub374\ud2f0\ud2f0", "Storage Metadata": "\uc2a4\ud1a0\ub9ac\uc9c0 \uba54\ud0c0\ub370\uc774\ud130", "Device Data": "\ub514\ubc14\uc774\uc2a4 \ub370\uc774\ud130", "File Transfer": "\ud30c\uc77c \uc804\uc1a1", "App": "\uc571", "Identity": "\uc544\uc774\ub374\ud2f0\ud2f0", "Device": "\ub514\ubc14\uc774\uc2a4", "General": "\uc77c\ubc18", "Storage": "\uc2a4\ud1a0\ub9ac\uc9c0", "Server": "\uc11c\ubc84", "Roles": "\uc5ed\ud560", "Users": "\uc0ac\uc6a9\uc790", "Organizations": "\uc870\uc9c1", "Integrations": "\ud1b5\ud569", "Over the air update": "OTA \uc5c5\ub370\uc774\ud2b8", "About": "\uc815\ubcf4", "Manage": "\uad00\ub9ac"}
  };
  var LANG = (document.documentElement.lang || "en").slice(0, 2);
  function name(k) { var n = NAMES[LANG]; return (n && n[k]) || k; }
  var T = TEXT[(document.documentElement.lang || "en").slice(0, 2)] || TEXT.en;

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function mark(e, on) { if (on) { e.classList.add("sg-hl"); e.setAttribute("data-next", ""); } return e; }

  // ---- screen parts -------------------------------------------------------
  var PART = {
    chips: function (w) {
      var d = el("div", "sg-filter");
      (w.items || []).forEach(function (t, i) { mark(d.appendChild(el(i === (w.on || 0) ? "b" : "span", "", t)), w.hl === i); });
      return d;
    },
    cards: function (w) {
      var d = el("div", "sg-agents");
      (w.items || []).forEach(function (c) {
        var a = mark(el("div", "sg-agent"), c.hl); a.appendChild(el("i"));
        var s = a.appendChild(el("span")); s.appendChild(el("b", "", c.name)); if (c.sub) s.appendChild(el("small", "", c.sub));
        d.appendChild(a);
      });
      return d;
    },
    rows: function (w) {
      var d = el("div", "sg-list");
      (w.items || []).forEach(function (r) {
        var row = mark(el("div", r.bold ? "is-bold" : ""), r.hl && !r.action);
        row.appendChild(el("span", "", r.label));
        if (r.value != null) row.appendChild(el("em", "", r.value));
        if (r.action) mark(row.appendChild(el("u", "", r.action)), r.hl);
        if (r.value != null || r.action || w.chevron === false) row.classList.add("no-chev");
        d.appendChild(row);
      });
      return d;
    },
    table: function (w) {
      var d = el("div", "sg-table" + (w.mono === false ? "" : " is-mono"));
      function line(cells, cls) { var r = el("div", cls || ""); cells.forEach(function (c) { r.appendChild(el("span", "", c)); }); return r; }
      if (w.head) d.appendChild(line(w.head));
      (w.rows || []).forEach(function (r, i) { d.appendChild(mark(line(r), w.hl === i)); });
      return d;
    },
    buttons: function (w) {
      var d = el("div", "sg-btns");
      (w.items || []).forEach(function (b) {
        var x = mark(el("span", "sg-btn" + (b.primary ? " is-primary" : ""), b.label), b.hl);
        if (b.icon) x.setAttribute("data-icon", b.icon);
        d.appendChild(x);
      });
      if (w.note) { d.appendChild(el("i")); d.appendChild(el("span", "", w.note)); }
      return d;
    },
    field: function (w, select) {
      var d = el("div", "sg-field" + (select ? " is-select" : ""));
      if (w.label) d.appendChild(el("label", "", w.label));
      var has = w.value != null && w.value !== "";
      mark(d.appendChild(el("div", has ? "" : "is-empty")), w.hl).appendChild(el("span", "", has ? w.value : (w.placeholder || "")));
      return d;
    },
    select: function (w) { return PART.field(w, true); },
    "switch": function (w, check) {
      var d = mark(el("div", "sg-toggle" + (w.on ? " is-on" : "") + (check ? " is-check" : "")), w.hl);
      d.appendChild(el("span", "", w.label)); d.appendChild(el("i"));
      return d;
    },
    check: function (w) { return PART["switch"](w, true); },
    tabs: function (w) {
      var d = el("div", "sg-tabs");
      (w.items || []).forEach(function (t, i) { mark(d.appendChild(el("span", i === (w.on || 0) ? "is-on" : "", t)), w.hl === i); });
      return d;
    },
    text: function (w) { return mark(el("div", "sg-text" + (w.muted ? " is-muted" : "") + (w.mono ? " is-mono" : ""), w.text), w.hl); },
    gap: function () { return el("div", "sg-gap"); }
  };
  function parts(list, into) {
    (list || []).forEach(function (w) { var f = PART[w.t]; if (f) into.appendChild(f(w)); });
  }

  function screen(spec, n) {
    var s = el("div", "sg-screen"); s.setAttribute("data-screen", n);
    if (spec.crumb) s.appendChild(el("div", "sg-loc", spec.crumb));
    if (spec.title) {
      var t = s.appendChild(el("div", "sg-title", spec.title));
      if (spec.status) t.appendChild(el("span", "sg-status", spec.status));
    }
    parts(spec.body, s);
    if (spec.stamp) s.appendChild(el("div", "sg-stamp", spec.stamp));
    if (spec.dialog) {
      var d = s.appendChild(el("div", "sg-dialog")).appendChild(el("div"));
      if (spec.dialog.title) d.appendChild(el("h6", "", spec.dialog.title));
      parts(spec.dialog.body, d);
      if (spec.dialog.actions) d.appendChild(PART.buttons({ items: spec.dialog.actions }));
    }
    return s;
  }

  function sidebar(nav) {
    var side = el("div", "sg-side"); side.appendChild(el("div", "sg-side__logo"));
    var g = 0;
    MENU.forEach(function (m, i) { if (m[1].indexOf(nav) >= 0) g = i; });
    var groups = g <= 1 ? [0, 1] : g === 2 ? [1, 2] : [3];
    groups.forEach(function (gi) {
      side.appendChild(el("em", "", name(MENU[gi][0])));
      var items = MENU[gi][1], at = items.indexOf(nav), from = 0;
      if (items.length > 7) from = Math.min(Math.max(at - 3, 0), items.length - 7);
      items.slice(from, from + 7).forEach(function (it) { side.appendChild(el("span", it === nav ? "is-on" : "", name(it))); });
    });
    return side;
  }
  function phoneTab(spec) {
    if (spec.tab) return spec.tab;
    var n = spec.nav;
    if (n === "Agents" || n === "Identities") return n;
    if (n === "Users" || n === "Roles" || n === "Organizations") return "Manage";
    return "Settings";
  }

  function merged(spec, over) {
    var out = {}; var k;
    for (k in spec) if (k !== "phone") out[k] = spec[k];
    if (over && typeof over === "object") for (k in over) out[k] = over[k];
    return out;
  }

  // ---- one guide ----------------------------------------------------------
  function build(g) {
    var dataEl = g.querySelector("script.sg-data") || (g.nextElementSibling && g.nextElementSibling.matches("script.sg-data") ? g.nextElementSibling : null);
    // a second guide further down a page is titled with an h2
    var h1 = g.querySelector("h1, h2"), list = g.querySelector("ol");
    if (!dataEl || !h1 || !list) return;
    var data;
    try { data = JSON.parse(dataEl.textContent); } catch (e) { if (window.console) console.error("guide data is not valid JSON", e); return; }
    var specs = data.screens || [];
    var src = Array.prototype.slice.call(list.children);
    if (!src.length || specs.length !== src.length) { if (window.console) console.error("guide: " + src.length + " steps but " + specs.length + " screens"); return; }
    var hasPhone = data.phone !== false && specs.every(function (s) { return s.phone !== false; });
    var L = { next: g.getAttribute("data-next-label") || T.next, restart: g.getAttribute("data-restart-label") || T.restart,
      back: g.getAttribute("data-back-label") || T.back, sample: g.getAttribute("data-sample-label") || T.sample };

    // left column
    var text = el("div", "sg__text"); text.appendChild(h1);
    var lead = g.querySelector(":scope > p"); if (lead) text.appendChild(lead);
    var steps = el("ol", "sg__steps"), hows = [];
    src.forEach(function (li, i) {
      var strong = li.querySelector("strong"), name = strong ? strong.textContent.replace(/[.:]\s*$/, "") : "Step " + (i + 1);
      var how = el("span", "sg__how");
      Array.prototype.slice.call(li.childNodes).forEach(function (n) { if (n !== strong) how.appendChild(n); });
      // a step written as paragraphs: unwrap the first one
      var p = how.querySelector("p"); if (p) { while (p.firstChild) how.insertBefore(p.firstChild, p); how.removeChild(p); }
      if (how.firstChild && how.firstChild.nodeType === 3) how.firstChild.textContent = how.firstChild.textContent.replace(/^\s+/, "");
      var item = el("li"), b = el("button", "sg__step"); b.type = "button";
      b.appendChild(el("span", "sg__num", (i < 9 ? "0" : "") + (i + 1))); b.appendChild(el("span", "sg__name", name)); b.appendChild(how);
      item.appendChild(b); steps.appendChild(item); hows.push(how);
      b.addEventListener("click", function () { show(i + 1); });
    });
    text.appendChild(steps);
    var now = el("p", "sg__now"); now.setAttribute("aria-live", "polite"); text.appendChild(now);
    var nav = el("div", "sg__nav");
    var back = el("button", "sg__back", L.back); back.type = "button";
    var next = el("button", "sg__next", L.next); next.type = "button";
    nav.appendChild(back); nav.appendChild(next); text.appendChild(nav);

    // right column
    var panel = el("div", "sg__panel"), inner = panel.appendChild(el("div", "sg__in"));
    var bar = inner.appendChild(el("div", "sg__bar")), plat = bar.appendChild(el("div", "sg__plat"));
    plat.setAttribute("role", "group");
    var plats = [];
    [["desktop", T.desktop], ["phone", "iPhone"]].forEach(function (p) {
      if (p[0] === "phone" && !hasPhone) return;
      var b = el("button", "", p[1]); b.type = "button"; b.setAttribute("data-platform", p[0]);
      b.addEventListener("click", function () { platform(p[0]); }); plat.appendChild(b); plats.push(b);
    });
    if (plats.length < 2) plat.style.visibility = "hidden";
    bar.appendChild(el("span", "sg__sample", L.sample));
    var stage = inner.appendChild(el("div", "sg__stage")); stage.setAttribute("aria-hidden", "true");

    var desk = stage.appendChild(el("div", "sg-app sg-app--desktop")); desk.setAttribute("data-app", "desktop");
    var wb = desk.appendChild(el("div", "sg-win__bar")); wb.appendChild(el("i")); wb.appendChild(el("i")); wb.appendChild(el("i")); wb.appendChild(el("span", "", "Scurid"));
    var body = desk.appendChild(el("div", "sg-win__body"));
    var sideHost = body.appendChild(el("div", "sg-side-host")); sideHost.style.display = "contents";
    var dScreens = body.appendChild(el("div", "sg-screens"));
    var phone, pScreens, pTabs;
    if (hasPhone) {
      phone = stage.appendChild(el("div", "sg-app sg-app--phone")); phone.setAttribute("data-app", "phone");
      var disp = phone.appendChild(el("div", "sg-phone__display"));
      var st = disp.appendChild(el("div", "sg-phone__status")); st.appendChild(el("span", "", "9:41")); st.appendChild(el("i")); st.appendChild(el("b"));
      pScreens = disp.appendChild(el("div", "sg-screens"));
      pTabs = disp.appendChild(el("div", "sg-phone__tabs")).appendChild(el("div"));
      PHONE_TABS.forEach(function (t) { pTabs.appendChild(el("span", "", name(t))).setAttribute("data-tab", t); });
    }
    specs.forEach(function (spec, i) {
      dScreens.appendChild(screen(merged(spec, null), i + 1));
      if (hasPhone) pScreens.appendChild(screen(merged(spec, spec.phone), i + 1));
    });

    while (g.firstChild) g.removeChild(g.firstChild);
    g.appendChild(text); g.appendChild(panel);
    g.classList.add("sg--ready");
    // with many steps the list is taller than the preview: keep the preview in view beside it
    if (src.length > 5) g.classList.add("sg--long");
    // wide (CJK) characters take about two Latin ones
    var wide = (h1.textContent.match(/[\u1100-\uffdc]/g) || []).length;
    if (h1.textContent.length + wide > 24) g.classList.add("sg--longtitle");

    var last = src.length;
    function step() { return parseInt(g.getAttribute("data-step"), 10) || 1; }
    function show(s) {
      s = Math.min(Math.max(s, 1), last);
      g.setAttribute("data-step", s);
      Array.prototype.forEach.call(steps.children, function (li, i) {
        li.classList.toggle("is-on", i + 1 === s);
        li.firstChild.setAttribute("aria-current", i + 1 === s ? "step" : "false");
      });
      g.querySelectorAll(".sg-screen").forEach(function (x) { x.classList.toggle("is-on", x.getAttribute("data-screen") === String(s)); });
      var spec = specs[s - 1];
      sideHost.textContent = ""; sideHost.appendChild(sidebar(spec.nav));
      // a step that only opens a page highlights that page's menu item
      var cur = dScreens.querySelector(".sg-screen.is-on");
      if (cur && !cur.querySelector(".sg-hl")) { var on = sideHost.querySelector("span.is-on"); if (on) mark(on, true); }
      if (hasPhone) {
        var tab = phoneTab(merged(spec, spec.phone));
        Array.prototype.forEach.call(pTabs.children, function (x) { x.classList.toggle("is-on", x.getAttribute("data-tab") === tab); });
        var pcur = pScreens.querySelector(".sg-screen.is-on");
        Array.prototype.forEach.call(pTabs.children, function (x) {
          var need = x.getAttribute("data-tab") === tab && pcur && !pcur.querySelector(".sg-hl");
          x.classList.toggle("sg-hl", !!need); if (need) x.setAttribute("data-next", ""); else x.removeAttribute("data-next");
        });
      }
      back.disabled = s === 1;
      next.textContent = s === last ? L.restart : L.next;
      now.innerHTML = hows[s - 1].innerHTML;
      fit();
    }
    // Labels are longer in some languages. A row that does not fit is drawn smaller; if it still does
    // not fit it is scrolled, as the App does, so that the control the step is about stays in view.
    function fit() {
      g.querySelectorAll(".sg-app.is-on .sg-screen.is-on .sg-tabs, .sg-app.is-on .sg-screen.is-on .sg-filter, .sg-app.is-on .sg-screen.is-on .sg-btns").forEach(function (row) {
        row.style.zoom = ""; row.style.overflow = "hidden"; row.scrollLeft = 0;
        if (!row.clientWidth || row.scrollWidth <= row.clientWidth + 1) return;
        var k = Math.max(row.clientWidth / row.scrollWidth, 0.72);
        row.style.zoom = k;
        var key = row.querySelector(".sg-hl") || row.querySelector(".is-on, b");
        if (key && row.scrollWidth > row.clientWidth + 1) {
          var over = key.getBoundingClientRect().right - row.getBoundingClientRect().right;
          if (over > 0) row.scrollLeft = over / k + 8;
        }
      });
      // a single label or value that would be cut is drawn smaller
      g.querySelectorAll(".sg-app.is-on .sg-screen.is-on .sg-list span, .sg-app.is-on .sg-screen.is-on .sg-list em, .sg-app.is-on .sg-screen.is-on .sg-table span, .sg-app.is-on .sg-screen.is-on .sg-field > div > span").forEach(function (x) {
        x.style.zoom = "";
        if (x.clientWidth && x.scrollWidth > x.clientWidth + 1) x.style.zoom = Math.max(x.clientWidth / x.scrollWidth, 0.72);
      });
    }
    function platform(p) {
      g.setAttribute("data-platform", p);
      plats.forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-platform") === p)); });
      g.querySelectorAll(".sg-app").forEach(function (x) { x.classList.toggle("is-on", x.getAttribute("data-app") === p); });      fit();
    }
    back.addEventListener("click", function () { show(step() - 1); });
    next.addEventListener("click", function () { show(step() === last ? 1 : step() + 1); });
    stage.addEventListener("click", function (e) {
      var t = e.target.closest ? e.target.closest("[data-next]") : null;
      if (t && step() < last) show(step() + 1);
    });
    platform(hasPhone && window.matchMedia(NARROW).matches ? "phone" : "desktop");
    show(1);
  }

  document.querySelectorAll(".sg").forEach(build);
})();

/* book.js, builds the shared shell on every page from window.BOOK (toc.js).
 * Designed to run from file:// with no server. Each content page only ships
 * its <main class="content"><article>…</article></main>; everything else
 * (sidebar, topbar, pager, in-page TOC, theme, search) is injected here.
 */
(function () {
  "use strict";
  var PAGE_ID = window.PAGE_ID || "index";
  var depth = PAGE_ID.indexOf("/") === -1 ? 0 : PAGE_ID.split("/").length - 1;
  var ROOT = depth === 0 ? "" : new Array(depth + 1).join("../");
  var BOOK = window.BOOK || { title: "Book", parts: [] };

  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }
  function link(href) { return ROOT + href; }

  // ---- flatten chapters (including nested children) for prev/next ----
  var flat = [];
  BOOK.parts.forEach(function (p) {
    p.chapters.forEach(function (c) {
      c._part = p.title; flat.push(c);
      if (c.children) c.children.forEach(function (ch) {
        ch._part = p.title; ch._parent = c; flat.push(ch);
      });
    });
  });
  var here = flat.filter(function (c) { return c.id === PAGE_ID; })[0] || flat[0];
  var idx = flat.indexOf(here);

  // ---- theme ----
  function applyTheme(t) {
    document.documentElement.setAttribute("data-theme", t);
    try { localStorage.setItem("lml-theme", t); } catch (e) {}
  }
  var saved = null;
  try { saved = localStorage.getItem("lml-theme"); } catch (e) {}
  if (!saved) saved = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  applyTheme(saved);

  document.addEventListener("DOMContentLoaded", build);

  function build() {
    var content = document.querySelector(".content");
    if (!content) { content = el("main", "content"); document.body.appendChild(content); }

    // ----- progress bar -----
    var prog = el("div", "progress");
    document.body.appendChild(prog);

    // ----- layout shell -----
    var layout = el("div", "layout");
    var sidebar = buildSidebar();
    var main = el("div", "main");
    var topbar = buildTopbar(sidebar);
    main.appendChild(topbar);
    main.appendChild(content);
    buildReferences(content);
    main.appendChild(buildPager());
    main.appendChild(el("footer", "book-foot",
      "Languages, Machines &amp; Learners · interactive draft · built " + new Date().getFullYear()));
    layout.appendChild(sidebar);
    layout.appendChild(main);
    document.body.insertBefore(layout, prog.nextSibling);

    buildPageToc(content);
    wireScroll(prog, content);
    wireKeys();
    injectMathJax();
    setupGlossary();
  }

  // ---- hover/focus glossary tooltips for <span class="term"> ----
  function setupGlossary() {
    if (!document.querySelector(".term")) return;
    if (window.GLOSSARY) { decorateTerms(); return; }
    var s = document.createElement("script");
    s.src = ROOT + "assets/data/glossary.js";
    s.onload = decorateTerms;
    s.onerror = decorateTerms; // inline data-tip terms still work
    document.head.appendChild(s);
  }

  function decorateTerms() {
    var G = window.GLOSSARY || {};
    var tip = el("div", "gloss-tip");
    tip.setAttribute("role", "tooltip");
    document.body.appendChild(tip);

    function position(target) {
      var r = target.getBoundingClientRect();
      tip.style.left = "0px"; tip.style.top = "0px"; // measure unconstrained
      var tw = tip.offsetWidth, th = tip.offsetHeight;
      var left = r.left + r.width / 2 - tw / 2;
      left = Math.max(8, Math.min(left, window.innerWidth - tw - 8));
      var top = r.top - th - 10, below = false;
      if (top < 8) { top = r.bottom + 10; below = true; }
      tip.style.left = left + "px";
      tip.style.top = top + "px";
      tip.setAttribute("data-pos", below ? "below" : "above");
    }

    document.querySelectorAll(".term").forEach(function (t) {
      var def = t.getAttribute("data-tip") ||
        G[t.getAttribute("data-term")] ||
        G[t.textContent.trim()];
      if (!def) return;
      t.classList.add("term-on");
      t.setAttribute("tabindex", "0");
      t.setAttribute("aria-label", t.textContent.trim() + ": " + def);
      function show() { tip.textContent = def; position(t); tip.classList.add("show"); }
      function hide() { tip.classList.remove("show"); }
      t.addEventListener("mouseenter", show);
      t.addEventListener("mouseleave", hide);
      t.addEventListener("focus", show);
      t.addEventListener("blur", hide);
    });
  }

  // ---- collapse state, persisted across pages ----
  function loadSet(key) {
    try { return JSON.parse(localStorage.getItem(key) || "{}") || {}; } catch (e) { return {}; }
  }
  function saveSet(key, obj) {
    try { localStorage.setItem(key, JSON.stringify(obj)); } catch (e) {}
  }
  var collapsedParts = loadSet("lml-nav-parts");
  var collapsedGroups = loadSet("lml-nav-groups");

  function chapterLink(c, p, isChild) {
    var feat = c.featured;
    var featClass = feat ? (" featured featured-" + (feat === true ? "repr" : feat)) : "";
    var featTip = feat === "learn" ? "Key paper: learnability result"
      : (feat ? "Key paper: representability result" : "");
    var a = el("a", "nav-link" + (isChild ? " child" : "") +
      (c.status === "stub" ? " stub" : "") + featClass +
      (c.id === PAGE_ID ? " active" : ""));
    a.href = link(c.href);
    a.innerHTML = '<span class="dot"></span><span class="t">' + c.title + "</span>" +
      (feat ? '<span class="nav-star" aria-hidden="true" title="' + featTip + '">★</span>' : "");
    a.dataset.search = (p.title + " " + c.title).toLowerCase();
    return a;
  }

  function buildSidebar() {
    var sb = el("aside", "sidebar");
    var brand = el("a", "brand");
    brand.href = link("index.html");
    brand.innerHTML = "<b>" + BOOK.title + "</b><small>" + (BOOK.subtitle || "") + "</small>";
    sb.appendChild(brand);

    var search = el("input", "nav-search");
    search.type = "text"; search.placeholder = "Filter chapters… (press /)";
    search.id = "navSearch";
    sb.appendChild(search);

    BOOK.parts.forEach(function (p) {
      function inChapter(c) {
        return c.id === PAGE_ID ||
          (c.children && c.children.some(function (ch) { return ch.id === PAGE_ID; }));
      }
      var partHasActive = p.chapters.some(inChapter);

      var wrap = el("div", "nav-part-wrap");
      var head = el("button", "nav-part");
      head.type = "button";
      head.innerHTML = '<span class="nav-caret">▾</span><span class="nav-part-t">' + p.title + "</span>";
      var body = el("div", "nav-part-body");

      p.chapters.forEach(function (c) {
        if (c.children && c.children.length) {
          var groupHasActive = inChapter(c);
          var grp = el("div", "nav-group");
          var row = el("div", "nav-row");
          var toggle = el("button", "nav-subcaret");
          toggle.type = "button";
          toggle.innerHTML = "▾";
          toggle.setAttribute("aria-label", "Toggle subsections");
          row.appendChild(toggle);
          row.appendChild(chapterLink(c, p, false));
          var kids = el("div", "nav-children");
          c.children.forEach(function (ch) { kids.appendChild(chapterLink(ch, p, true)); });
          grp.appendChild(row);
          grp.appendChild(kids);
          body.appendChild(grp);

          var gCollapsed = (c.id in collapsedGroups) ? collapsedGroups[c.id] : false;
          if (groupHasActive) gCollapsed = false;
          if (gCollapsed) grp.classList.add("collapsed");
          toggle.onclick = function (e) {
            e.preventDefault(); e.stopPropagation();
            var now = grp.classList.toggle("collapsed");
            collapsedGroups[c.id] = now; saveSet("lml-nav-groups", collapsedGroups);
          };
        } else {
          body.appendChild(chapterLink(c, p, false));
        }
      });

      var pCollapsed = (p.title in collapsedParts) ? collapsedParts[p.title] : !partHasActive;
      if (partHasActive) pCollapsed = false;
      if (pCollapsed) wrap.classList.add("collapsed");
      head.onclick = function () {
        var now = wrap.classList.toggle("collapsed");
        collapsedParts[p.title] = now; saveSet("lml-nav-parts", collapsedParts);
      };

      wrap.appendChild(head);
      wrap.appendChild(body);
      sb.appendChild(wrap);
    });

    search.addEventListener("input", function () {
      var q = search.value.toLowerCase().trim();
      sb.classList.toggle("filtering", !!q);
      sb.querySelectorAll(".nav-link").forEach(function (a) {
        var hit = !q || a.dataset.search.indexOf(q) !== -1;
        a.style.display = hit ? "" : "none";
      });
      sb.querySelectorAll(".nav-part-wrap").forEach(function (wrap) {
        var anyVisible = false;
        wrap.querySelectorAll(".nav-link").forEach(function (a) {
          if (a.style.display !== "none") anyVisible = true;
        });
        wrap.style.display = anyVisible ? "" : "none";
      });
    });
    return sb;
  }

  function buildTopbar(sidebar) {
    var tb = el("div", "topbar");
    var menu = el("button", "iconbtn menu-toggle", "☰");
    menu.setAttribute("aria-label", "Toggle navigation");
    menu.onclick = function () { sidebar.classList.toggle("open"); };
    tb.appendChild(menu);

    var crumb = el("div", "crumb",
      (here._part ? here._part + " · " : "") + "<b>" + here.title + "</b>");
    tb.appendChild(crumb);
    tb.appendChild(el("div", "spacer"));

    var lib = el("a", "iconbtn"); lib.href = link("papers.html");
    lib.title = "Paper library"; lib.innerHTML = "📚";
    tb.appendChild(lib);

    var theme = el("button", "iconbtn");
    theme.title = "Toggle light/dark";
    theme.innerHTML = document.documentElement.getAttribute("data-theme") === "dark" ? "☀" : "☾";
    theme.onclick = function () {
      var cur = document.documentElement.getAttribute("data-theme");
      var nxt = cur === "dark" ? "light" : "dark";
      applyTheme(nxt);
      theme.innerHTML = nxt === "dark" ? "☀" : "☾";
    };
    tb.appendChild(theme);
    return tb;
  }

  function buildPager() {
    var pager = el("div", "pager");
    var prev = flat[idx - 1], next = flat[idx + 1];
    if (prev) {
      var a = el("a", "prev"); a.href = link(prev.href);
      a.innerHTML = '<div class="lbl">← Previous</div><div class="ttl">' + prev.title + "</div>";
      pager.appendChild(a);
    } else { pager.appendChild(el("span")); }
    if (next) {
      var b = el("a", "next"); b.href = link(next.href);
      b.innerHTML = '<div class="lbl">Next →</div><div class="ttl">' + next.title + "</div>";
      pager.appendChild(b);
    } else { pager.appendChild(el("span")); }
    return pager;
  }

  function buildReferences(content) {
    var refs = (window.CHAPTER_REFS || {})[PAGE_ID];
    if (!refs || !refs.length) return;
    var bySlug = {};
    (window.PAPERS || []).forEach(function (p) { bySlug[p.slug] = p; });
    if (window.TEXTBOOK) bySlug[window.TEXTBOOK.slug] = window.TEXTBOOK;

    var sec = el("section", "references");
    sec.appendChild(el("h2", null, "References"));
    sec.appendChild(el("p", "ref-note", "This page draws on the following source(s). Open the local PDF or the canonical arXiv page."));
    var ol = el("ol", "ref-list");
    refs.forEach(function (key) {
      var p = key === "TEXTBOOK" ? window.TEXTBOOK : bySlug[key];
      if (!p) return;
      var li = el("li", "ref-item");
      var cite = "<span class='ref-au'>" + p.authors + "</span>. " +
        "<span class='ref-ti'>" + p.title + ".</span> " +
        "<span class='ref-vn'>" + (p.venue || "") + (p.year ? " " + p.year : "") + ".</span>";
      if (p.arxiv) cite += " <span class='ref-id'>arXiv:" + p.arxiv + "</span>";
      var links = " <a class='ref-link' href='" + link(p.file) + "'>PDF</a>";
      if (p.arxiv) links += " <a class='ref-link' href='https://arxiv.org/abs/" + p.arxiv + "' target='_blank' rel='noopener'>arXiv</a>";
      li.innerHTML = cite + links;
      ol.appendChild(li);
    });
    sec.appendChild(ol);
    content.appendChild(sec);
  }

  function buildPageToc(content) {
    var heads = content.querySelectorAll("h2, h3");
    if (heads.length < 2) return;
    var toc = el("nav", "page-toc");
    heads.forEach(function (h, i) {
      if (!h.id) h.id = "sec-" + i + "-" + h.textContent.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 30);
      var a = el("a", h.tagName === "H3" ? "lvl3" : "lvl2", h.textContent);
      a.href = "#" + h.id;
      if (h.tagName === "H3") a.style.paddingLeft = "20px";
      toc.appendChild(a);
    });
    document.body.appendChild(toc);
  }

  function wireScroll(prog, content) {
    var tocLinks = function () { return document.querySelectorAll(".page-toc a"); };
    var heads = content.querySelectorAll("h2, h3");
    function onScroll() {
      var h = document.documentElement;
      var max = h.scrollHeight - h.clientHeight;
      prog.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + "%";
      var active = null;
      heads.forEach(function (hd) { if (hd.getBoundingClientRect().top < 120) active = hd.id; });
      tocLinks().forEach(function (a) {
        a.classList.toggle("active", a.getAttribute("href") === "#" + active);
      });
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  function wireKeys() {
    document.addEventListener("keydown", function (e) {
      if (e.target.matches("input, textarea")) return;
      if (e.key === "/") { e.preventDefault(); var s = document.getElementById("navSearch"); if (s) s.focus(); }
      if (e.key === "ArrowRight" && flat[idx + 1]) location.href = link(flat[idx + 1].href);
      if (e.key === "ArrowLeft" && flat[idx - 1]) location.href = link(flat[idx - 1].href);
    });
  }

  function injectMathJax() {
    if (window.MathJax) return;
    window.MathJax = {
      tex: { inlineMath: [["\\(", "\\)"], ["$", "$"]], displayMath: [["\\[", "\\]"], ["$$", "$$"]] },
      svg: { fontCache: "global" }
    };
    var s = document.createElement("script");
    s.src = "https://cdn.jsdelivr.net/npm/mathjax@3/es5/tex-svg.js";
    s.async = true;
    document.head.appendChild(s);
  }

  // expose for widgets / pages
  window.BOOK_ROOT = ROOT;
})();

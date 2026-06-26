/* ============================================================
   CMIRU — shared scripts
   · Bilingual TH / EN with localStorage persistence
   · Injected navbar + footer (single source of truth)
   · Mobile menu · scroll states · reveal-on-scroll · counters
   · Publications filter
   ============================================================ */
(function () {
  "use strict";

  /* ---------- Brand / shared strings ---------- */
  var UNIT_EN = "Cellular &amp; Molecular Immunology Research Unit";
  var UNIT_TH = "หน่วยวิจัยด้านภูมิคุ้มกันวิทยาระดับเซลล์และโมเลกุล";

  var NAV = [
    { href: "index.html",        page: "home",         en: "Home",         th: "หน้าแรก" },
    { href: "about.html",        page: "about",        en: "About",        th: "เกี่ยวกับเรา" },
    { href: "research.html",     page: "research",     en: "Research",     th: "งานวิจัย" },
    { href: "team.html",         page: "team",         en: "Team",         th: "ทีมงาน" },
    { href: "publications.html", page: "publications", en: "Publications", th: "ผลงานตีพิมพ์" },
    { href: "news.html",         page: "news",         en: "News",         th: "ข่าวสาร" },
    { href: "contact.html",      page: "contact",      en: "Contact",      th: "ติดต่อ" }
  ];

  /* ---------- Logo mark (DNA + cell) ---------- */
  var LOGO = '' +
    '<svg class="brand__mark" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
    '<defs><linearGradient id="lg" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">' +
    '<stop stop-color="#2dd4bf"/><stop offset="1" stop-color="#06b6d4"/></linearGradient></defs>' +
    '<circle cx="24" cy="24" r="22" stroke="url(#lg)" stroke-width="2" opacity=".55"/>' +
    '<circle cx="24" cy="24" r="13.5" fill="url(#lg)" opacity=".14"/>' +
    '<circle cx="24" cy="24" r="6.4" fill="url(#lg)"/>' +
    '<circle cx="24" cy="24" r="6.4" fill="#06141f" opacity=".18"/>' +
    '<circle cx="38.5" cy="16" r="2.5" fill="#2dd4bf"/>' +
    '<circle cx="11" cy="33" r="2" fill="#22d3ee"/>' +
    '<circle cx="14" cy="13" r="1.7" fill="#5eead4"/>' +
    '<path d="M24 4.2c-6 5-6 11.6 0 16.6S30 33 24 38" stroke="url(#lg)" stroke-width="1.6" stroke-linecap="round" opacity=".5"/>' +
    '</svg>';

  function icon(name) {
    var p = {
      mail: '<path d="M3 7l9 6 9-6"/><rect x="3" y="5" width="18" height="14" rx="2"/>',
      phone: '<path d="M5 4h4l2 5-3 2a14 14 0 006 6l2-3 5 2v4a2 2 0 01-2 2A17 17 0 013 6a2 2 0 012-2"/>',
      pin: '<path d="M12 21s7-6.3 7-11a7 7 0 10-14 0c0 4.7 7 11 7 11z"/><circle cx="12" cy="10" r="2.6"/>',
      x: '<path d="M4 4l16 16M20 4L4 20"/>',
      link: '<path d="M10 13a5 5 0 007 0l3-3a5 5 0 00-7-7l-1 1"/><path d="M14 11a5 5 0 00-7 0l-3 3a5 5 0 007 7l1-1"/>',
      scholar: '<path d="M12 4L2 9l10 5 8-4v6"/><path d="M6 12v4c0 1.7 2.7 3 6 3s6-1.3 6-3v-4"/>',
      orcid: '<circle cx="12" cy="12" r="9"/><path d="M12 8v8M12 6.2v.01"/><path d="M10 8h2.5a4 4 0 010 8H10"/>',
      fb: '<path d="M15 8h2.5V5H15c-2.2 0-3.5 1.4-3.5 3.6V10H9v3h2.5v8h3v-8H17l.5-3h-3V8.8c0-.5.2-.8.9-.8z"/>'
    };
    if (name === "fb") return '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' + p.fb + '</svg>';
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (p[name] || '') + '</svg>';
  }

  /* ---------- Build navbar ---------- */
  function buildNav() {
    var current = document.body.getAttribute("data-page") || "home";
    var links = NAV.map(function (n) {
      var active = n.page === current ? " active" : "";
      var aria = n.page === current ? ' aria-current="page"' : '';
      return '<a class="nav__link' + active + '" href="' + n.href + '"' + aria +
             ' data-en="' + n.en + '" data-th="' + n.th + '">' + n.en + '</a>';
    }).join("");

    var html = '' +
      '<nav class="nav" id="nav"><div class="nav__inner">' +
        '<a class="brand" href="index.html" aria-label="CMIRU home">' + LOGO +
          '<span class="brand__text">' +
            '<span class="brand__name">CMIRU</span>' +
            '<span class="brand__sub" data-en="Immunology Research Unit" data-th="หน่วยวิจัยภูมิคุ้มกัน">Immunology Research Unit</span>' +
          '</span>' +
        '</a>' +
        '<ul class="nav__links" id="navLinks">' + links + '</ul>' +
        '<div class="nav__right">' +
          '<div class="lang" role="group" aria-label="Language">' +
            '<button class="lang__btn" data-lang="en" type="button">EN</button>' +
            '<button class="lang__btn" data-lang="th" type="button">ไทย</button>' +
          '</div>' +
          '<button class="nav__burger" id="burger" type="button" aria-label="Menu" aria-expanded="false"><span></span></button>' +
        '</div>' +
      '</div></nav>';

    var mount = document.getElementById("site-nav");
    if (mount) mount.outerHTML = html;
  }

  /* ---------- Build footer ---------- */
  function buildFooter() {
    var col = function (titleEn, titleTh, items) {
      var lis = items.map(function (i) {
        return '<a href="' + i.href + '" data-en="' + i.en + '" data-th="' + i.th + '">' + i.en + '</a>';
      }).join("");
      return '<div><h5 data-en="' + titleEn + '" data-th="' + titleTh + '">' + titleEn + '</h5><div class="footer__links">' + lis + '</div></div>';
    };

    var explore = col("Explore", "สำรวจ", NAV.slice(0, 4));
    var more = col("More", "เพิ่มเติม", NAV.slice(4));

    var html = '' +
      '<footer class="footer"><div class="container">' +
        '<div class="footer__grid">' +
          '<div>' +
            '<a class="brand" href="index.html">' + LOGO +
              '<span class="brand__text"><span class="brand__name">CMIRU</span>' +
              '<span class="brand__sub" data-en="Immunology Research Unit" data-th="หน่วยวิจัยภูมิคุ้มกัน">Immunology Research Unit</span></span></a>' +
            '<p class="footer__about" data-en="A research unit of the Faculty of Allied Health Sciences, Naresuan University, studying the cells and molecules of the immune system — and harnessing natural products to strengthen immunity and combat pathogens." ' +
            'data-th="หน่วยวิจัยภายใต้คณะสหเวชศาสตร์ มหาวิทยาลัยนเรศวร ศึกษาเซลล์และโมเลกุลในระบบภูมิคุ้มกัน และการนำผลิตภัณฑ์จากธรรมชาติมาเสริมภูมิคุ้มกันและต่อต้านเชื้อก่อโรค">…</p>' +
            '<div class="social">' +
              '<a href="https://www.facebook.com/CMIRU.AHSNU" target="_blank" rel="noopener" aria-label="CMIRU Facebook">' + icon("fb") + '</a>' +
              '<a href="http://www.ahs.nu.ac.th/web2022/cmiru/" target="_blank" rel="noopener" aria-label="Faculty website">' + icon("link") + '</a>' +
              '<a href="mailto:kanchanau@nu.ac.th" aria-label="Email">' + icon("mail") + '</a>' +
            '</div>' +
          '</div>' +
          explore + more +
          '<div>' +
            '<h5 data-en="Contact" data-th="ติดต่อ">Contact</h5>' +
            '<div class="footer__contact">' +
              '<div class="row">' + icon("pin") + '<span data-en="Faculty of Allied Health Sciences, Naresuan University, 99 Moo 9, Tha Pho, Muang, Phitsanulok 65000, Thailand" data-th="คณะสหเวชศาสตร์ มหาวิทยาลัยนเรศวร 99 หมู่ 9 ต.ท่าโพธิ์ อ.เมือง จ.พิษณุโลก 65000">…</span></div>' +
              '<div class="row">' + icon("mail") + '<a href="mailto:kanchanau@nu.ac.th">kanchanau@nu.ac.th</a></div>' +
              '<div class="row">' + icon("phone") + '<a href="tel:+6655966226">+66 5596 6226</a> · <a href="tel:+6655966234" data-en="Fax 0 5596 6234" data-th="โทรสาร 0 5596 6234">Fax 0 5596 6234</a></div>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="footer__bottom">' +
          '<span data-en="© 2026 Cellular &amp; Molecular Immunology Research Unit. All rights reserved." data-th="© 2569 หน่วยวิจัยด้านภูมิคุ้มกันวิทยาระดับเซลล์และโมเลกุล สงวนลิขสิทธิ์">…</span>' +
          '<span data-en="Designed for discovery · Built for collaboration" data-th="ออกแบบเพื่อการค้นพบ · สร้างเพื่อความร่วมมือ">…</span>' +
        '</div>' +
      '</div></footer>';

    var mount = document.getElementById("site-footer");
    if (mount) mount.outerHTML = html;
  }

  /* ---------- i18n ---------- */
  var STORAGE_KEY = "cmiru-lang";

  function getLang() {
    var saved;
    try { saved = localStorage.getItem(STORAGE_KEY); } catch (e) {}
    if (saved === "en" || saved === "th") return saved;
    return "en";
  }

  function applyLang(lang) {
    document.documentElement.setAttribute("lang", lang);
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}

    // text / html nodes
    document.querySelectorAll("[data-" + lang + "]").forEach(function (el) {
      var val = el.getAttribute("data-" + lang);
      if (val !== null) el.innerHTML = val;
    });
    // placeholders
    document.querySelectorAll("[data-" + lang + "-ph]").forEach(function (el) {
      el.setAttribute("placeholder", el.getAttribute("data-" + lang + "-ph"));
    });
    // option labels
    document.querySelectorAll("option[data-" + lang + "]").forEach(function (el) {
      el.textContent = el.getAttribute("data-" + lang);
    });
    // document title
    var t = document.body.getAttribute("data-title-" + lang);
    if (t) document.title = t;

    // toggle buttons
    document.querySelectorAll(".lang__btn").forEach(function (b) {
      b.classList.toggle("active", b.getAttribute("data-lang") === lang);
      b.setAttribute("aria-pressed", b.getAttribute("data-lang") === lang ? "true" : "false");
    });
  }

  function initLangButtons() {
    document.querySelectorAll(".lang__btn").forEach(function (b) {
      b.addEventListener("click", function () { applyLang(b.getAttribute("data-lang")); });
    });
  }

  /* ---------- Mobile menu ---------- */
  function initMenu() {
    var burger = document.getElementById("burger");
    if (!burger) return;
    burger.addEventListener("click", function () {
      var open = document.body.classList.toggle("menu-open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
    });
    document.querySelectorAll(".nav__link").forEach(function (l) {
      l.addEventListener("click", function () {
        document.body.classList.remove("menu-open");
        burger.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------- Nav scroll state ---------- */
  function initNavScroll() {
    var nav = document.getElementById("nav");
    if (!nav) return;
    var onScroll = function () { nav.classList.toggle("scrolled", window.scrollY > 24); };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- Reveal on scroll ---------- */
  function initReveal() {
    var els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window) || !els.length) {
      els.forEach(function (e) { e.classList.add("in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    els.forEach(function (e) { io.observe(e); });
  }

  /* ---------- Stat counters ---------- */
  function initCounters() {
    var nums = document.querySelectorAll("[data-count]");
    if (!nums.length) return;
    var run = function (el) {
      var target = parseFloat(el.getAttribute("data-count"));
      var dur = 1400, start = null;
      var step = function (ts) {
        if (!start) start = ts;
        var p = Math.min((ts - start) / dur, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        var val = target * eased;
        el.textContent = (target % 1 === 0) ? Math.round(val).toString() : val.toFixed(1);
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    if (!("IntersectionObserver" in window)) { nums.forEach(run); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { run(en.target); io.unobserve(en.target); } });
    }, { threshold: 0.5 });
    nums.forEach(function (n) { io.observe(n); });
  }

  /* ---------- Publications filter ---------- */
  function initFilter() {
    var bar = document.querySelector("[data-filter-bar]");
    if (!bar) return;
    var items = document.querySelectorAll("[data-cat]");
    bar.querySelectorAll("button").forEach(function (btn) {
      btn.addEventListener("click", function () {
        bar.querySelectorAll("button").forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        var f = btn.getAttribute("data-filter");
        items.forEach(function (it) {
          var show = f === "all" || it.getAttribute("data-cat") === f;
          it.hidden = !show;
        });
      });
    });
  }

  /* ---------- Cellscape generator (immunology background) ---------- */
  function buildCellscape() {
    document.querySelectorAll("[data-cellscape]").forEach(function (host) {
      var n = parseInt(host.getAttribute("data-cellscape"), 10) || 6;
      var sizes = ["cell--lg", "cell--md", "cell--md", "cell--sm", "cell--sm"];
      var frag = document.createDocumentFragment();
      for (var i = 0; i < n; i++) {
        var c = document.createElement("span");
        c.className = "cell " + sizes[i % sizes.length];
        c.style.left = Math.round(Math.random() * 92) + "%";
        c.style.top = Math.round(Math.random() * 88) + "%";
        c.style.setProperty("--dur", (16 + Math.random() * 16).toFixed(1) + "s");
        c.style.setProperty("--delay", (-Math.random() * 12).toFixed(1) + "s");
        c.style.opacity = (0.5 + Math.random() * 0.45).toFixed(2);
        frag.appendChild(c);
      }
      // a couple of antibodies
      for (var k = 0; k < Math.max(2, Math.round(n / 3)); k++) {
        var a = document.createElement("span");
        a.className = "antibody";
        var s = 30 + Math.round(Math.random() * 26);
        a.style.width = s + "px"; a.style.height = s + "px";
        a.style.left = Math.round(Math.random() * 90) + "%";
        a.style.top = Math.round(Math.random() * 82) + "%";
        a.style.setProperty("--dur", (20 + Math.random() * 14).toFixed(1) + "s");
        a.style.setProperty("--delay", (-Math.random() * 14).toFixed(1) + "s");
        a.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 22V12M12 12L6 4M12 12l6-8"/><circle cx="6" cy="3.4" r="1.7" fill="currentColor" stroke="none"/><circle cx="18" cy="3.4" r="1.7" fill="currentColor" stroke="none"/></svg>';
        frag.appendChild(a);
      }
      host.appendChild(frag);
    });
  }

  /* ---------- Year ---------- */
  function setYear() {
    document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
  }

  /* ---------- Init ---------- */
  function init() {
    buildNav();
    buildFooter();
    buildCellscape();
    applyLang(getLang());
    initLangButtons();
    initMenu();
    initNavScroll();
    initReveal();
    initCounters();
    initFilter();
    setYear();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

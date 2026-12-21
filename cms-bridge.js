/*
 * APS content bridge.
 *
 * Reads content.json, which the admin control panel writes when an editor
 * presses Publish. The page keeps working without it: if the file is missing
 * or unreadable, the site shows the content that is written into index.html.
 */
(function () {
  "use strict";

  var SOURCE = "content.json";

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function paragraphs(value) {
    return esc(value).split(/\n{2,}/).map(function (p) {
      return "<p>" + p.replace(/\n/g, "<br>") + "</p>";
    }).join("");
  }

  function host(url) {
    try {
      return new URL(url).hostname.replace(/^www\./, "");
    } catch (e) {
      return "";
    }
  }

  function handle(url) {
    var m = String(url || "").match(/instagram\.com\/([^/?#]+)/i);
    return m ? "@" + m[1] : host(url);
  }

  function youtubeId(url) {
    var m = String(url || "").match(/(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/);
    return m ? m[1] : "";
  }

  function setText(T, key, en, ar) {
    if (en) T.en[key] = en;
    if (ar) T.ar[key] = ar;
  }

  function rebuildVolunteerRoles(T, rolesEn, rolesAr) {
    var list = document.querySelector("#involved .panel.v ul");
    if (!list) return;
    var count = Math.max((rolesEn || []).length, (rolesAr || []).length);
    if (!count) return;
    var html = "";
    for (var i = 0; i < count; i++) {
      var key = "inv_l" + (i + 1);
      T.en[key] = rolesEn[i] || rolesAr[i] || "";
      T.ar[key] = rolesAr[i] || rolesEn[i] || "";
      html += '<li data-i="' + key + '"></li>';
    }
    list.innerHTML = html;
  }

  function renderFounders(c, T) {
    var wrap = document.querySelector("#team .team");
    if (!wrap || !Array.isArray(c.founders) || !c.founders.length) return;
    wrap.innerHTML = c.founders.map(function (f, i) {
      var image = String(f.image || "").replace(/^\/assets\/team\//, "team/").replace(/^\//, "");
      var nKey = "f" + i + "_n";
      var rKey = "f" + i + "_r";
      T.en[nKey] = f.name || "";
      T.ar[nKey] = f.name || "";
      T.en[rKey] = paragraphs(f.bioEn || "");
      T.ar[rKey] = paragraphs(f.bioAr || f.bioEn || "");
      var links = "";
      if (f.instagram) links += '<a href="' + esc(f.instagram) + '" target="_blank" rel="noopener">' + esc(handle(f.instagram)) + "</a>";
      if (f.website) links += (links ? " · " : "") + '<a href="' + esc(f.website) + '" target="_blank" rel="noopener">' + esc(host(f.website)) + "</a>";
      return '<div class="person"><a href="' + esc(f.instagram || f.website || "#") + '" target="_blank" rel="noopener"><img src="' + esc(image) + '" alt="' + esc(f.name) + '" class="avatar-img"></a>' +
        '<h3 data-i="' + nKey + '"></h3><p data-i-html="' + rKey + '"></p><p class="links" dir="ltr">' + links + "</p></div>";
    }).join("");
  }

  function renderResearch(c, T) {
    var wrap = document.querySelector("#research .news-grid");
    if (!wrap || !Array.isArray(c.research) || !c.research.length) return;
    var existing = Array.prototype.slice.call(wrap.querySelectorAll(".news-src")).map(function (a) { return a.textContent.trim(); });
    wrap.innerHTML = c.research.map(function (r, i) {
      var dKey = "rs" + i + "_d", tKey = "rs" + i + "_t", bKey = "rs" + i + "_b";
      T.en[dKey] = r.dateEn || "";
      T.ar[dKey] = r.dateAr || r.dateEn || "";
      T.en[tKey] = r.titleEn || "";
      T.ar[tKey] = r.titleAr || r.titleEn || "";
      T.en[bKey] = r.bodyEn || "";
      T.ar[bKey] = r.bodyAr || r.bodyEn || "";
      var label = existing[i] || host(r.source);
      return '<article class="news-card"><span class="news-date" data-i="' + dKey + '"></span><h3 data-i="' + tKey + '"></h3>' +
        '<p data-i="' + bKey + '"></p><a class="news-src" href="' + esc(r.source) + '" target="_blank" rel="noopener">' + esc(label) + "</a></article>";
    }).join("");
  }

  function card(item, T, prefix, i, ctaKey) {
    var titleEn = item.titleEn || item.title || "";
    var titleAr = item.titleAr || titleEn;
    var srcEn = item.sourceEn || item.source || "";
    var srcAr = item.sourceAr || srcEn;
    var tKey = prefix + i + "_t", sKey = prefix + i + "_s";
    T.en[tKey] = titleEn;
    T.ar[tKey] = titleAr;
    T.en[sKey] = srcEn;
    T.ar[sKey] = srcAr;
    var yt = youtubeId(item.url);
    if (yt) {
      return '<div class="press-card embed-card"><iframe src="https://www.youtube.com/embed/' + yt + '" width="100%" height="152" frameborder="0" allowfullscreen loading="lazy"></iframe>' +
        '<a class="press-title" href="' + esc(item.url) + '" target="_blank" rel="noopener" data-i="' + tKey + '"></a>' +
        '<span class="press-src" data-i="' + sKey + '"></span></div>';
    }
    var img = item.image ? '<img class="card-img" src="' + esc(item.image) + '" alt="' + esc(titleEn) + '" loading="lazy">' : "";
    return '<div class="press-card link-card' + (img ? " has-img" : "") + '"><a href="' + esc(item.url) + '" target="_blank" rel="noopener">' + img +
      '<span class="press-title" data-i="' + tKey + '"></span><span class="press-src" data-i="' + sKey + '"></span>' +
      '<span class="pill alt" style="margin-top:14px" data-i="' + ctaKey + '"></span></a></div>';
  }

  function renderGrid(selector, items, T, prefix, ctaKey) {
    var wrap = document.querySelector(selector);
    if (!wrap || !Array.isArray(items) || !items.length) return;
    T.en[ctaKey] = ctaKey === "read_cta" ? "Read →" : "Watch →";
    T.ar[ctaKey] = ctaKey === "read_cta" ? "اقرأ →" : "شاهد →";
    wrap.innerHTML = items.map(function (item, i) { return card(item, T, prefix, i, ctaKey); }).join("");
  }

  function renderCustomSections(c, T) {
    if (!Array.isArray(c.customSections) || !c.customSections.length) return;
    var host = document.querySelector("footer.ft") || document.querySelector("footer");
    if (!host || !host.parentNode) return;
    c.customSections.filter(function (s) { return s.enabled !== false; }).forEach(function (s, i) {
      var hKey = "cs" + i + "_h", bKey = "cs" + i + "_b";
      T.en[hKey] = s.titleEn || "";
      T.ar[hKey] = s.titleAr || s.titleEn || "";
      T.en[bKey] = s.bodyEn || "";
      T.ar[bKey] = s.bodyAr || s.bodyEn || "";
      var section = document.createElement("section");
      section.className = "sec";
      section.innerHTML = '<h2 data-i="' + hKey + '"></h2><p data-i="' + bKey + '"></p>' +
        (s.linkUrl ? '<p style="margin-top:1rem"><a class="pill alt" href="' + esc(s.linkUrl) + '" target="_blank" rel="noopener">' + esc(s.linkLabel || "Learn more") + "</a></p>" : "");
      host.parentNode.insertBefore(section, host);
    });
  }

  function apply(payload) {
    var c = payload && payload.content;
    var T = window.__APS_T;
    var render = window.__APS_RENDER;
    if (!c || !T || !render) return;

    var s = c.settings || {};
    setText(T, "brand", s.siteName, s.siteNameAr);
    setText(T, "kicker", s.eyebrowEn, s.eyebrowAr);
    setText(T, "hero_t", s.heroTitleEn, s.heroTitleAr);
    setText(T, "hero_s", s.heroBodyEn, s.heroBodyAr);
    setText(T, "cta_vol", s.ctaEn, s.ctaAr);

    var v = c.volunteer || {};
    setText(T, "inv_h", v.headingEn, v.headingAr);
    setText(T, "inv_p", v.bodyEn, v.bodyAr);
    rebuildVolunteerRoles(T, v.rolesEn, v.rolesAr);
    if (v.formUrl) {
      var apply = document.querySelector("#involved .panel.v a.pill");
      if (apply) apply.href = v.formUrl;
    }

    var f = c.footer || {};
    setText(T, "foot", f.lineEn, f.lineAr);

    if (typeof s.musicEnabled === "boolean" && window.__APS_SET_MUSIC) window.__APS_SET_MUSIC(s.musicEnabled);
    if (s.musicUrl && window.__APS_SET_TRACK) window.__APS_SET_TRACK(s.musicUrl);

    render();
    renderFounders(c, T);
    renderResearch(c, T);
    renderGrid("#press .press-grid", c.press, T, "pr", "read_cta");
    renderGrid("#watch .press-grid", c.watch, T, "wt", "watch_cta");
    renderCustomSections(c, T);
    render();

    document.documentElement.setAttribute("data-content", "cms");
  }

  function load() {
    fetch(SOURCE + "?v=" + Date.now(), { cache: "no-store" })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (payload) { if (payload) apply(payload); })
      .catch(function () { /* keep the built-in content */ });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", load);
  } else {
    load();
  }
})();

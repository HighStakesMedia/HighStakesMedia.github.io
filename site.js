/*
  HIGH STAKES MEDIA — SHARED SITE SCRIPT
  --------------------------------------
  Every page loads this file. It draws the top bar, masthead, menu, breaking
  bar, sidebar and footer, so you only ever edit those things HERE.
*/

/* ===== Things you might want to change ===== */
var HSM = {
  /* How readers reach you for tips and ads. Shown on the Submit a Tip and Advertise pages. */
  contact: "%Gambling_Queen on the SuperNat",

  /* The menu. "section" must match the section name you use in articles.js. */
  categories: [
    { name: "World",          file: "world.html",          blurb: "News from beyond Zenchou's borders and the powers that shape the wider world." },
    { name: "Zenchou",        file: "zenchou.html",        blurb: "The streets, wards and people of Zenchou — the stories closest to home." },
    { name: "Business",       file: "business.html",       blurb: "Trade, guilds, markets and the money moving behind the scenes." },
    { name: "Conflicts",      file: "conflicts.html",      blurb: "Duels, feuds, sect wars and the battles that change the balance of power." },
    { name: "Politics",       file: "politics.html",       blurb: "The Council, the clans and the decisions that govern the adepts." },
    { name: "Investigations", file: "investigations.html", blurb: "In-depth reporting on what the powerful would rather keep hidden." },
    { name: "Opinion",        file: "opinion.html",        blurb: "Commentary, columns and arguments from our writers and guests." },
    { name: "Life & Arts",    file: "life-arts.html",      blurb: "Culture, food, festivals, craft and the lighter side of Zenchou." }
  ],

  /* Ads shared across every page. Swap the HTML here to change an ad everywhere at once. */
  ads: {
    /* Sidebar, top: exclusive to Raiu Warp Services */
    sidebarTop:
      '<div class="ad ad-raiu">' +
        '<span class="ad-label">Advertisement</span>' +
        '<img class="raiu-logo" src="images/raiu-warp-logo.png" alt="Raiu Warp Services logo">' +
        '<h5>Raiu Warp Services</h5>' +
        '<p class="raiu-slogan">Getting you where you need to be, wherever you are.</p>' +
        '<a class="raiu-phone" href="tel:09047691573">☎ 090-47691573</a>' +
      '</div>'
  },

  /* Comments on article pages. They're saved in a free Supabase database.
     Until these two are filled in, the comment box shows but can't post. */
  comments: {
    supabaseUrl: "https://acbdvurrdxlujkhqghno.supabase.co",
    supabaseKey: "sb_publishable_msa6-JrVWjF_RvXazXQZ-w_VisRLxTc"   /* public "publishable" key. Never put a secret key here. */
  }
};

(function () {
  var page = document.body.getAttribute("data-page") || "";

  /* ---------- Helpers ---------- */
  function esc(t) { var d = document.createElement("div"); d.textContent = t == null ? "" : t; return d.innerHTML; }
  function niceDate(iso) {
    if (!iso) return "";
    var d = new Date(iso + "T12:00:00");
    return isNaN(d) ? esc(iso) : d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  }
  function $(id) { return document.getElementById(id); }
  var articles = (window.ARTICLES || []).filter(function (a) { return a && a.title && a.url; });
  articles.sort(function (a, b) { return (b.date || "").localeCompare(a.date || ""); }); /* newest first */

  function artBox(a, cls) {
    return a.image
      ? '<div class="art" data-caption="' + esc(a.caption || "") + '"><img src="' + esc(a.image) + '" alt=""></div>'
      : '<div class="art ' + cls + '"></div>';
  }
  function tagFor(a) {
    if (a.exclusive) return '<span class="tag exclusive">Exclusive</span>';
    return a.section ? '<span class="tag">' + esc(a.section) + '</span>' : '';
  }
  function byline(a) {
    return '<p class="byline">' + (a.author ? 'By <strong>' + esc(a.author) + '</strong> · ' : '') + niceDate(a.date) + '</p>';
  }
  function listStory(a, i) {
    return '<article class="list-story">' +
      '<a href="' + esc(a.url) + '">' + artBox(a, "art-" + (2 + (i % 4))) + '</a>' +
      '<a href="' + esc(a.url) + '">' + tagFor(a) + '<h4>' + esc(a.title) + '</h4>' +
      (a.summary ? '<p>' + esc(a.summary) + '</p>' : '') + byline(a) + '</a></article>';
  }
  var suits = '<span class="s">♠</span><span class="g">♥</span><span class="s">♦</span><span class="g">♣</span>';

  /* ---------- Header ---------- */
  var nav = '<li><a href="index.html"' + (page === "home" ? ' class="active"' : '') + '>Home</a></li>' +
    HSM.categories.map(function (c) {
      return '<li><a href="' + c.file + '"' + (c.file === page + ".html" ? ' class="active"' : '') + '>' + esc(c.name) + '</a></li>';
    }).join("");

  $("site-header").innerHTML =
    '<div class="topbar"><div class="wrap"><span>Zenchou Edition</span><span class="right">' +
      '<span class="weather" id="weather"></span>' +
      '<button class="theme-toggle" id="themeToggle" type="button" aria-label="Switch color theme">☀ Light</button>' +
    '</span></div></div>' +
    '<header class="masthead"><div class="wrap">' +
      '<div class="kicker">Est. 2019</div>' +
      '<a href="index.html"><div class="logo">High <span>Stakes</span> Media</div></a>' +
      '<div class="suits" aria-hidden="true">' + suits + '</div>' +
      '<div class="tagline">All in on the truth.</div>' +
    '</div></header>' +
    '<nav><ul>' + nav + '</ul></nav>' +
    '<div class="ticker" id="ticker" aria-label="Breaking news" hidden>' +
      '<div class="label">Breaking</div><div class="viewport"><div class="track" id="tickerTrack"></div></div></div>';

  /* ---------- Footer ---------- */
  var half = Math.ceil(HSM.categories.length / 2);
  function linkList(cats) { return cats.map(function (c) { return '<li><a href="' + c.file + '">' + esc(c.name) + '</a></li>'; }).join(""); }
  $("site-footer").innerHTML =
    '<footer><div class="wrap"><div class="cols">' +
      '<div><div class="logo">High <span style="color:#d4af37">Stakes</span> Media</div>' +
        '<div class="suits" aria-hidden="true" style="text-align:left;padding-left:0;font-size:15px">' + suits + '</div>' +
        '<p>Founded in 2019 by Kivriel. Independent reporting on the Spiritual Adepts of Zenchou.</p></div>' +
      '<div><h6>Sections</h6><ul>' + linkList(HSM.categories.slice(0, half)) + '</ul><ul>' + linkList(HSM.categories.slice(half)) + '</ul></div>' +
      '<div><h6>About</h6><ul>' +
        '<li><a href="staff.html">Our Staff</a></li><li><a href="tips.html">Submit a Tip</a></li>' +
        '<li><a href="advertise.html">Advertise</a></li><li><a href="corrections.html">Corrections</a></li></ul></div>' +
    '</div><div class="legal"><span>© 2019 High Stakes Media · Kivriel, Owner &amp; Publisher. All rights reserved by the Zenchou Press Guild.</span></div></div></footer>';

  /* ---------- Standard sidebar (section and About pages) ---------- */
  var side = $("site-sidebar");
  if (side) {
    side.innerHTML =
      '<div class="most-read"><div class="section-title" style="margin-top:0">Most Read</div>' +
        '<ol id="mostReadList"></ol><p class="empty" id="mostReadEmpty">Nothing here yet.</p></div>' +
      '<div id="adSidebarTop"></div>' +
      '<div class="newsletter" id="newsletter"></div>';
  }

  /* ---------- Shared ads ---------- */
  if ($("adSidebarTop")) $("adSidebarTop").innerHTML = HSM.ads.sidebarTop;

  /* ---------- Newsletter box (The Morning Dispatch) ----------
     Sign-ups are saved to the "subscribers" table in the same Supabase project as comments.
     Visitors can add a handle but can't read the list; see it in Supabase under Table Editor -> subscribers. */
  var nl = $("newsletter");
  if (nl) {
    nl.innerHTML = '<h5>The Morning Dispatch</h5><p>Zenchou\'s biggest stories, direct to you via the SuperNat.</p>' +
      '<form novalidate><div class="nl-handle"><span class="handle-prefix" aria-hidden="true">%</span>' +
      '<input type="text" maxlength="200" placeholder="Your SuperNat handle" aria-label="Your SuperNat handle, after the %" spellcheck="false" autocomplete="nickname"></div>' +
      '<button type="submit">Subscribe</button></form><p class="nl-msg" aria-live="polite"></p>';
    var nlForm = nl.querySelector("form"), nlInput = nl.querySelector("input"), nlBtn = nl.querySelector("button"), nlMsg = nl.querySelector(".nl-msg");
    try { nlInput.value = (localStorage.getItem("hsm-handle") || "").replace(/^%/, ""); } catch (e) {}
    nlInput.addEventListener("input", function () {
      if (nlInput.value.charAt(0) === "%") nlInput.value = nlInput.value.replace(/^%+/, "");   /* the % is already there */
      nlMsg.textContent = "";
    });
    nlForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = nlInput.value.trim(), n = window.Intl && Intl.Segmenter ? Array.from(new Intl.Segmenter().segment(name)).length : Array.from(name).length;
      if (n < 1 || n > 64) { nlMsg.textContent = "Enter your SuperNat handle (up to 64 characters)."; return; }
      var cfg = HSM.comments || {};
      if (!cfg.supabaseUrl || !cfg.supabaseKey) { nlMsg.textContent = "Sign-ups aren't connected yet."; return; }
      var handle = "%" + name, headers = { "apikey": cfg.supabaseKey, "Content-Type": "application/json", "Prefer": "return=minimal" };
      if (/^eyJ/.test(cfg.supabaseKey)) headers["Authorization"] = "Bearer " + cfg.supabaseKey;
      nlBtn.disabled = true; nlMsg.textContent = "Signing you up…";
      fetch(cfg.supabaseUrl.replace(/\/$/, "") + "/rest/v1/subscribers", { method: "POST", headers: headers, body: JSON.stringify({ handle: handle }) })
        .then(function (r) {
          if (!r.ok && r.status !== 409) throw r;    /* 409 = this handle is already on the list */
          try { localStorage.setItem("hsm-handle", handle); } catch (e) {}
          nlForm.outerHTML = '<p style="color:inherit;margin:0">' + (r.status === 409 ? 'You\'re already subscribed' : 'You\'re subscribed') + ', ' + esc(handle) + '. ✓</p>';
          nlMsg.textContent = "";
        })
        .catch(function () { nlBtn.disabled = false; nlMsg.textContent = "Couldn't sign you up. Try again."; });
    });
  }

  /* ---------- Contact placeholders ---------- */
  Array.prototype.forEach.call(document.querySelectorAll(".contact"), function (el) { el.textContent = HSM.contact; });

  /* ---------- Theme toggle (dark is default) ---------- */
  var root = document.documentElement, btn = $("themeToggle");
  function label() { btn.textContent = root.getAttribute("data-theme") === "light" ? "☾ Dark" : "☀ Light"; }
  btn.addEventListener("click", function () {
    if (root.getAttribute("data-theme") === "light") root.removeAttribute("data-theme");
    else root.setAttribute("data-theme", "light");
    try { localStorage.setItem("hsm-theme", root.getAttribute("data-theme") || "dark"); } catch (e) {}
    label();
  });
  label();

  /* ---------- Weather: changes every 6 hours, same for everyone ---------- */
  (function () {
    var conditions = [
      ["☀", "Clear skies"], ["🌤", "Mostly sunny"], ["⛅", "Partly cloudy"], ["☁", "Overcast"],
      ["🌦", "Passing showers"], ["🌧", "Steady rain"], ["⛈", "Thunderstorms"], ["🌫", "Morning fog"],
      ["🌬", "Strong winds"], ["❄", "Light snow"]
    ];
    var block = Math.floor(Date.now() / (6 * 60 * 60 * 1000));
    function rand(n) { var x = Math.sin(block * 9301 + n * 49297) * 233280; return x - Math.floor(x); }
    var c = conditions[Math.floor(rand(1) * conditions.length)];
    var temp = Math.round(4 + rand(2) * 24);
    if (c[1] === "Light snow") temp = Math.round(-4 + rand(3) * 5);
    $("weather").textContent = c[0] + " Zenchou City · " + c[1] + ", " + temp + "°C";
  })();

  /* ---------- Breaking bar ---------- */
  var breaking = articles.filter(function (a) { return a.breaking; });
  if (breaking.length) {
    var items = breaking.map(function (a) { return '<span><a href="' + esc(a.url) + '">' + esc(a.title) + '</a></span>'; }).join("");
    $("tickerTrack").innerHTML = items + items;
    $("tickerTrack").style.animationDuration = Math.max(20, breaking.length * 10) + "s";
    $("ticker").hidden = false;
  }

  /* ---------- Most Read ---------- */
  if ($("mostReadList")) {
    var ranked = articles.slice().sort(function (a, b) { return (a.mostRead || 999) - (b.mostRead || 999); }).slice(0, 5);
    if (ranked.length) {
      $("mostReadList").innerHTML = ranked.map(function (a) { return '<li><a href="' + esc(a.url) + '">' + esc(a.title) + '</a></li>'; }).join("");
      $("mostReadEmpty").hidden = true;
    }
  }

  /* ---------- Homepage ---------- */
  if (page === "home") {
    var lead = articles.filter(function (a) { return a.lead; })[0];
    if (lead) {
      $("leadStory").innerHTML = '<a href="' + esc(lead.url) + '">' + artBox(lead, "art-1") + tagFor(lead) +
        '<h2>' + esc(lead.title) + '</h2>' + (lead.summary ? '<p class="dek">' + esc(lead.summary) + '</p>' : '') + byline(lead) + '</a>';
      $("leadStory").hidden = false;
    }
    var tops = articles.filter(function (a) { return a.topStory && a !== lead; }).slice(0, 3);
    if (tops.length) {
      $("topCards").innerHTML = tops.map(function (a, i) {
        return '<article class="card"><a href="' + esc(a.url) + '">' + artBox(a, "art-" + (2 + i)) + tagFor(a) +
          '<h3>' + esc(a.title) + '</h3>' + (a.summary ? '<p>' + esc(a.summary) + '</p>' : '') + '</a></article>';
      }).join("");
      $("topStories").hidden = false;
    }
    if (articles.length) $("latestList").innerHTML = articles.slice(0, 6).map(listStory).join("");

    /* Opinion box: newest Opinion article. Uses its "quote" field if it has one, otherwise the headline. */
    var op = articles.filter(function (a) { return a.section === "Opinion"; })[0];
    if (op) {
      $("opinionBox").innerHTML = '<span class="tag">Opinion</span><a href="' + esc(op.url) + '"><blockquote>' +
        esc(op.quote || op.title) + '</blockquote></a>' +
        (op.author ? '<p class="byline">— <strong>' + esc(op.author) + '</strong></p>' : '');
      $("opinionBox").hidden = false;
    }
  }

  /* ---------- Section pages ---------- */
  var sectionName = document.body.getAttribute("data-section");
  if (sectionName) {
    var inSection = articles.filter(function (a) { return a.section === sectionName || (a.also || []).indexOf(sectionName) !== -1; });
    if (inSection.length) $("sectionList").innerHTML = inSection.map(listStory).join("");
  }
  /* ---------- Article pages ---------- */
  if (page === "article") {
    var here = decodeURIComponent(location.pathname.split("/").pop() || "");
    var me = articles.filter(function (a) { return a.url === here; })[0];
    if (me) {
      /* Fill in anything the page left blank from this article's entry in articles.js */
      function fill(id, html) { var el = $(id); if (el && !el.textContent.trim()) el.innerHTML = html; }
      fill("articleSection", me.exclusive ? '<span class="tag exclusive">Exclusive</span>' : esc(me.section || ""));
      fill("articleTitle", esc(me.title));
      fill("articleDek", esc(me.summary || ""));
      fill("articleByline", (me.author ? 'By <strong>' + esc(me.author) + '</strong> · ' : '') + niceDate(me.date));
      if (document.title === "Article — High Stakes Media")
        document.title = me.title + " — High Stakes Media";
      var sec = HSM.categories.filter(function (c) { return c.name === me.section; })[0];
      if (sec && $("articleSection") && !$("articleSection").querySelector("a") && !me.exclusive)
        $("articleSection").innerHTML = '<a href="' + sec.file + '">' + esc(me.section) + '</a>';
    }
    ["articleSection", "articleDek"].forEach(function (id) { var el = $(id); if (el && !el.textContent.trim()) el.hidden = true; });

    /* More from this section */
    var more = articles.filter(function (a) { return me && a.section === me.section && a.url !== here; }).slice(0, 3);
    if (more.length && $("moreList")) {
      $("moreList").innerHTML = more.map(listStory).join("");
      $("moreFrom").hidden = false;
      $("moreTitle").textContent = "More from " + me.section;
    }

    setupComments(here.replace(/\.html$/, "") || "index");
  }

  /* ---------- Comments ---------- */
  function setupComments(articleId) {
    var box = $("comments");
    if (!box) return;
    var cfg = HSM.comments || {}, live = !!(cfg.supabaseUrl && cfg.supabaseKey);
    var api = (cfg.supabaseUrl || "").replace(/\/$/, "") + "/rest/v1/comments";
    var headers = { "apikey": cfg.supabaseKey, "Content-Type": "application/json" };
    /* Older "anon" keys also go in the Authorization header; new sb_publishable keys must not. */
    if (/^eyJ/.test(cfg.supabaseKey || "")) headers["Authorization"] = "Bearer " + cfg.supabaseKey;

    box.innerHTML =
      '<div class="section-title">Comments <span id="commentCount"></span></div>' +
      '<form class="comment-form" id="commentForm" novalidate>' +
        '<label for="cHandle">SuperNat handle <span class="req">required</span></label>' +
        '<div class="handle-field"><span class="handle-prefix" aria-hidden="true">%</span>' +
        '<input id="cHandle" type="text" maxlength="200" placeholder="Username" autocomplete="nickname" spellcheck="false" aria-label="SuperNat handle, after the %"></div>' +
        '<label for="cText">Comment</label>' +
        '<textarea id="cText" rows="4" maxlength="1500" placeholder="Join the conversation…" disabled></textarea>' +
        '<div class="comment-actions"><span class="comment-msg" id="cMsg"></span>' +
        '<button type="submit" id="cPost" disabled>Post Comment</button></div>' +
      '</form>' +
      '<div id="commentList"></div>';

    var handle = $("cHandle"), text = $("cText"), post = $("cPost"), msg = $("cMsg");
    /* The % is fixed in front of the box; readers type only the username.
       Names are kept exactly as typed (emoji included), apart from trimming spaces at the ends. */
    function chars(v) {   /* counts emoji as one character each */
      if (window.Intl && Intl.Segmenter) return Array.from(new Intl.Segmenter().segment(v)).length;
      return Array.from(v).length;
    }
    function cleanHandle(v) { return "%" + (v || "").replace(/^%+/, "").trim(); }
    function validHandle(h) { var n = chars(h.slice(1)); return n >= 1 && n <= 64; }
    function update() {
      var ok = validHandle(cleanHandle(handle.value));
      text.disabled = !ok;
      post.disabled = !ok || !text.value.trim();
      text.placeholder = ok ? "Join the conversation…" : "Enter your SuperNat handle to comment";
    }
    try { handle.value = (localStorage.getItem("hsm-handle") || "").replace(/^%/, ""); } catch (e) {}
    handle.addEventListener("input", function () {
      if (handle.value.charAt(0) === "%") handle.value = handle.value.replace(/^%+/, "");  /* the % is already there */
      update();
    });
    text.addEventListener("input", update);
    update();

    function timeAgo(iso) {
      var s = (Date.now() - new Date(iso).getTime()) / 1000;
      if (s < 60) return "just now";
      if (s < 3600) return Math.floor(s / 60) + "m ago";
      if (s < 86400) return Math.floor(s / 3600) + "h ago";
      return new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
    }
    function render(rows) {
      $("commentCount").textContent = rows.length ? "(" + rows.length + ")" : "";
      $("commentList").innerHTML = rows.length ? rows.map(function (c) {
        return '<div class="comment"><div class="comment-head"><strong>' + esc(c.handle) + '</strong>' +
          '<span>' + timeAgo(c.created_at) + '</span></div><p>' + esc(c.body).replace(/\n/g, "<br>") + '</p></div>';
      }).join("") : '<p class="empty">No comments yet. Be the first.</p>';
    }

    if (!live) {
      $("commentList").innerHTML = '<p class="empty">Comments are not connected yet.</p>';
    } else {
      fetch(api + "?article=eq." + encodeURIComponent(articleId) + "&select=handle,body,created_at&order=created_at.asc", { headers: headers })
        .then(function (r) { if (!r.ok) throw r; return r.json(); })
        .then(render)
        .catch(function () { $("commentList").innerHTML = '<p class="empty">Comments couldn\'t be loaded right now.</p>'; });
    }

    $("commentForm").addEventListener("submit", function (e) {
      e.preventDefault();
      var h = cleanHandle(handle.value), b = text.value.trim();
      if (!validHandle(h)) { msg.textContent = "Enter your SuperNat handle (up to 64 characters)."; return; }
      if (!b) return;
      if (!live) { msg.textContent = "Comments aren't connected yet."; return; }
      post.disabled = true; msg.textContent = "Posting…";
      fetch(api, { method: "POST", headers: Object.assign({ "Prefer": "return=representation" }, headers),
        body: JSON.stringify({ article: articleId, handle: h, body: b }) })
        .then(function (r) { if (!r.ok) throw r; return r.json(); })
        .then(function () {
          try { localStorage.setItem("hsm-handle", h); } catch (e) {}
          text.value = ""; msg.textContent = "Posted ✓"; update();
          return fetch(api + "?article=eq." + encodeURIComponent(articleId) + "&select=handle,body,created_at&order=created_at.asc", { headers: headers });
        })
        .then(function (r) { return r.json(); })
        .then(render)
        .catch(function () { msg.textContent = "Couldn't post. Try again."; update(); });
    });
  }
})();

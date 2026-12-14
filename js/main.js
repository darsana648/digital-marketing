/* =========================================================
   SMEC Digital — interactions & motion (shared by every page)
   No dependencies. Progressive enhancement throughout.
   ========================================================= */
(() => {
  "use strict";

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const supportsScrollTimeline = CSS.supports("animation-timeline: scroll()");
  const params = new URLSearchParams(location.search);
  const esc = (t = "") => String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const yearEl = $("#year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Blog ---------- */
  const posts = window.POSTS || [];
  const fmtDate = (d) => new Date(d + "T00:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  const svgIcon = (name) => {
    const body = (window.ICONS || {})[name];
    return body ? `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>` : "";
  };
  const coverHTML = (p, cls, eager) => p.image
    ? `<div class="${cls} post-thumb post-thumb--img"><img src="${esc(p.image)}" alt="" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" /><span class="post-thumb__cat">${esc(p.category)}</span></div>`
    : `<div class="${cls} post-thumb post-thumb--${esc(p.theme || "violet")}"><span class="post-thumb__cat">${esc(p.category)}</span><b class="post-thumb__icon">${svgIcon(p.icon)}</b></div>`;

  function postCard(p, withVT) {
    const vt = withVT ? ` style="view-transition-name: post-${esc(p.slug)}"` : "";
    return `<a class="post-card tilt3d reveal" href="post.html#${encodeURIComponent(p.slug)}" data-cat="${esc(p.category)}">
      ${coverHTML(p, "post-card__thumb").replace(/^<div /, `<div${vt} `)}
      <div class="post-card__body">
        <span class="post-card__meta">${esc(p.category)} · ${fmtDate(p.date)} · ${esc(p.read)}</span>
        <h3>${esc(p.title)}</h3>
        <p>${esc(p.excerpt)}</p>
        <span class="post-card__more">Read article <span class="arrow">→</span></span>
      </div>
    </a>`;
  }

  const postGrid = $("#postGrid");
  if (postGrid) {
    const filters = $("#postFilters");
    const search = $("#blogSearch");
    const empty = $("#blogEmpty");
    const cats = ["All", ...new Set(posts.map((p) => p.category))];
    postGrid.innerHTML = posts.map((p) => postCard(p, true)).join("");
    const cards = $$(".post-card", postGrid);
    let cat = "All";
    // show a card when it is in the chosen category AND matches the search words
    const applyFilters = () => {
      const words = (search?.value || "").toLowerCase().trim().split(/\s+/).filter(Boolean);
      let shownCount = 0;
      cards.forEach((c, i) => {
        const p = posts[i];
        const text = `${p.title} ${p.excerpt} ${p.category}`.toLowerCase();
        const show = (cat === "All" || p.category === cat) && words.every((w) => text.includes(w));
        c.hidden = !show;
        if (show) shownCount++;
      });
      if (empty) empty.hidden = shownCount > 0;
    };
    const setCat = (name) => {
      cat = name;
      const swap = () => {
        $$(".filter", filters).forEach((b) => { const on = b.dataset.cat === name; b.classList.toggle("is-active", on); b.setAttribute("aria-pressed", on); });
        applyFilters();
      };
      if (document.startViewTransition && !reduceMotion) document.startViewTransition(swap); else swap();
    };
    if (filters) {
      filters.innerHTML = cats.map((c, i) => `<button type="button" class="filter${i ? "" : " is-active"}" data-cat="${esc(c)}" aria-pressed="${!i}">${esc(c)}</button>`).join("");
      filters.addEventListener("click", (e) => { const btn = e.target.closest(".filter"); if (btn) setCat(btn.dataset.cat); });
    }
    search?.addEventListener("input", applyFilters);
    $("#blogClear")?.addEventListener("click", () => { if (search) search.value = ""; setCat("All"); });

    // Hero: article count, topic chips (jump to the list, filtered) and the latest article
    const count = $("#blogCount");
    if (count) count.textContent = `${posts.length} articles`;
    const topics = $("#blogTopics");
    if (topics) {
      topics.innerHTML = cats.slice(1).map((c) => `<a href="#posts" class="blog-topic" data-cat="${esc(c)}">${esc(c)}</a>`).join("");
      topics.addEventListener("click", (e) => {
        const a = e.target.closest(".blog-topic");
        if (!a) return;
        e.preventDefault();
        setCat(a.dataset.cat);
        $("#posts").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
      });
    }
    const feature = $("#blogFeature");
    if (feature && posts[0]) {
      const p = posts[0];
      feature.href = `post.html#${encodeURIComponent(p.slug)}`;
      feature.setAttribute("aria-label", `Latest article: ${p.title}`);
      feature.innerHTML = `${coverHTML(p, "blog-feature__cover", true)}
        <span class="blog-feature__body">
          <span class="blog-feature__badge">${svgIcon("sparkles")} Latest article</span>
          <b class="blog-feature__title">${esc(p.title)}</b>
          <span class="blog-feature__excerpt">${esc(p.excerpt)}</span>
          <span class="blog-feature__meta"><span>${svgIcon("calendar-days")}${fmtDate(p.date)}</span><span>${svgIcon("clock")}${esc(p.read)}</span><span class="blog-feature__go">Read article <span class="arrow">→</span></span></span>
        </span>`;
    }
  }

  const latestPosts = $("#latestPosts");
  if (latestPosts) latestPosts.innerHTML = posts.slice(0, Number(latestPosts.dataset.limit) || 3).map((p) => postCard(p, true)).join("");

  /* ---------- Article page (post.html) ----------
     Layout follows the smectechnologies.co.in article page: cover, title, meta
     row, body, tags + share, previous/next, and a sticky sidebar with
     "On this page", recent articles and a course call-to-action. */
  const article = $("#postArticle");
  if (article) {
    const slug = params.get("p") || decodeURIComponent(location.hash.slice(1));
    const idx = posts.findIndex((p) => p.slug === slug);
    const post = idx >= 0 ? posts[idx] : null;
    window.addEventListener("hashchange", () => location.reload());
    const set = (key, html) => $$(`[data-post="${key}"]`).forEach((el) => (el.innerHTML = html));
    const postUrl = (p) => `post.html#${encodeURIComponent(p.slug)}`;

    if (post) {
      document.title = `${post.title} | SMEC Digital Academy Blog`;
      $('meta[name="description"]')?.setAttribute("content", post.excerpt);
      set("category", esc(post.category));
      set("title", esc(post.title));
      set("meta", [
        `<span>${svgIcon("calendar-days")}${fmtDate(post.date)}</span>`,
        `<span>${svgIcon("clock")}${esc(post.read)}</span>`,
        `<span>${svgIcon("tag")}<a href="blog.html">${esc(post.category)}</a></span>`,
        post.author ? `<span>${svgIcon("user")}${esc(post.author)}</span>` : "",
      ].join(""));
      set("body", post.body); // trusted: authored in js/posts.js
      set("tags", (post.tags && post.tags.length ? post.tags : [post.category]).map((t) => `<span>${esc(t)}</span>`).join(""));
      const cover = $('[data-post="cover"]', article);
      cover.outerHTML = coverHTML(post, "post-cover", true).replace(/^<div /, `<div style="view-transition-name: post-${esc(post.slug)}" `);

      // "On this page": give each h2 an id and list it in the sidebar
      const heads = $$(".post-body h2", article);
      const toc = $("#postToc");
      if (toc && heads.length > 1) {
        heads.forEach((h, i) => { h.id ||= `section-${i + 1}`; });
        $(".side-toc", toc).innerHTML = heads.map((h) => `<li><a href="#${h.id}">${esc(h.textContent)}</a></li>`).join("");
        toc.hidden = false;
        // keep #slug in the address bar: scroll to the heading without changing the hash
        toc.addEventListener("click", (e) => {
          const a = e.target.closest("a");
          if (!a) return;
          e.preventDefault();
          document.getElementById(a.getAttribute("href").slice(1))?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
        });
        const tocLinks = $$("a", toc);
        const spy = new IntersectionObserver((entries) => entries.forEach((en) => {
          if (en.isIntersecting) tocLinks.forEach((l) => l.classList.toggle("is-active", l.getAttribute("href") === `#${en.target.id}`));
        }), { rootMargin: "-90px 0px -65% 0px" });
        heads.forEach((h) => spy.observe(h));
      }

      // Previous (older) / next (newer) — the list is newest first
      const older = posts[idx + 1], newer = posts[idx - 1];
      const navCard = (p, dir) => p
        ? `<a class="post-nav__card post-nav__card--${dir}" href="${postUrl(p)}"><span class="post-nav__ic">${svgIcon(dir === "prev" ? "arrow-left" : "arrow-right")}</span><span><small>${dir === "prev" ? "Previous post" : "Next post"}</small><b>${esc(p.title)}</b></span></a>`
        : "<span></span>";
      const nav = $("#postNav");
      if (nav) nav.innerHTML = navCard(older, "prev") + navCard(newer, "next");
    } else {
      set("title", "Article not found");
      set("body", `<p>This article may have moved. <a href="blog.html">See all articles →</a></p>`);
      $$(".post-meta, .post-cover, .post-foot", article).forEach((el) => (el.hidden = true));
    }

    // Related ("You may also like"): same category first, then the newest others
    const others = posts.filter((p) => p !== post);
    const same = others.filter((p) => post && p.category === post.category);
    const picks = [...same, ...others.filter((p) => !same.includes(p))].slice(0, 3);
    const related = $("#relatedPosts");
    if (related) related.innerHTML = picks.map((p) => postCard(p, false)).join("");

    // Sidebar "Recent articles": newest posts not already shown above
    const recent = $("#recentPosts");
    if (recent) {
      recent.innerHTML = others.filter((p) => !picks.includes(p)).slice(0, 4).map((p) => `<li><a href="${postUrl(p)}">
        <span class="side-recent__thumb">${p.image ? `<img src="${esc(p.image)}" alt="" loading="lazy" decoding="async" />` : svgIcon(p.icon)}</span>
        <span class="side-recent__text"><b>${esc(p.title)}</b><small>${fmtDate(p.date)} · ${esc(p.read)}</small></span>
      </a></li>`).join("");
    }

    // Share links
    const url = location.href;
    const title = post ? post.title : document.title;
    const shareTo = {
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
      x: `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
      whatsapp: `https://wa.me/?text=${encodeURIComponent(title + " " + url)}`,
    };
    $$("[data-share]", article).forEach((el) => {
      const kind = el.dataset.share;
      if (kind !== "copy") { el.href = shareTo[kind]; el.target = "_blank"; el.rel = "noopener"; }
      else el.addEventListener("click", async () => {
        try { await navigator.clipboard.writeText(url); showToast("✓ Link copied"); } catch { showToast("Copy failed, please copy from the address bar"); }
      });
    });
  }

  /* ---------- Split headings into words for staggered reveal ---------- */
  $$(".split-words").forEach((el) => {
    let i = 0;
    const wrapWords = (text, extraClass) => {
      const frag = document.createDocumentFragment();
      text.split(/(\s+)/).forEach((part) => {
        if (!part) return;
        if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(" ")); return; }
        const w = document.createElement("span");
        w.className = "w";
        const inner = document.createElement("span");
        if (extraClass) inner.className = extraClass;
        inner.style.setProperty("--i", i++);
        inner.textContent = part;
        w.appendChild(inner);
        frag.appendChild(w);
      });
      return frag;
    };
    const nodes = [...el.childNodes];
    el.textContent = "";
    nodes.forEach((n) => {
      if (n.nodeType === Node.TEXT_NODE) el.appendChild(wrapWords(n.textContent));
      else if (n.classList?.contains("pill-img")) el.appendChild(n); // photo pills stay as they are
      else el.appendChild(wrapWords(n.textContent, n.className));
    });
    el.setAttribute("aria-label", el.textContent.replace(/\s+/g, " ").trim());
  });

  /* ---------- Intersection-based reveals (fallback + triggers) ---------- */
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("is-visible");
        io.unobserve(e.target);
      });
    },
    { threshold: 0.2, rootMargin: "0px 0px -8% 0px" }
  );
  const observeAll = () => $$(".reveal, .img-reveal, .split-words, .mini-chart, .cert-stack").forEach((el) => { if (!el.classList.contains("is-visible")) io.observe(el); });

  /* ---------- Placement posters ---------- */
  const placements = window.PLACEMENTS || [];
  const posterGrid = $("#posterGrid");
  const moreBtn = $("#loadMorePlacements");
  let shown = 0;
  function posterHTML(p) {
    const label = `${esc(p.name)}, placed as ${esc(p.role)}`;
    if (p.image) return `<div class="pcard pcard--img"><img src="${esc(p.image)}" alt="${label}" loading="lazy" /></div>`;
    // black & white card: full-bleed portrait, tag + brand on top, details at the bottom
    return `<div class="pcard" role="img" aria-label="${label}">
      ${p.photo ? `<img class="pcard__photo" src="${esc(p.photo)}" alt="" loading="lazy" decoding="async" />` : ""}
      <div class="pcard__top"><span class="pcard__tag">${esc(p.headline || "Placed")}</span><span class="pcard__brand">SMEC</span></div>
      <div class="pcard__info"><b>${esc(p.name)}</b><span>${esc(p.role)}</span>${p.salary ? `<em>₹${esc(p.salary)}</em>` : ""}</div>
    </div>`;
  }
  function renderPosters(count, animate) {
    const next = placements.slice(shown, shown + count);
    next.forEach((p, i) => {
      const wrap = document.createElement("div");
      wrap.className = "poster-wrap" + (animate ? " is-new" : "");
      wrap.style.setProperty("--i", i);
      wrap.innerHTML = posterHTML(p);
      posterGrid.appendChild(wrap);
    });
    shown += next.length;
    if (moreBtn) moreBtn.hidden = shown >= placements.length;
  }
  if (posterGrid) {
    renderPosters(Number(posterGrid.dataset.limit) || 10, false);
    if (moreBtn) moreBtn.addEventListener("click", () => renderPosters(5, true));
  }

  /* ---------- Home: poster wall ----------
     Five columns that scroll forever, alternately up and down. Each column
     holds its posters twice so the loop is seamless (the CSS animation moves
     the track by exactly half its height). Columns 4–5 are hidden on smaller
     screens by CSS. Hovering pauses it. */
  const wall = $("#placementWall");
  if (wall && placements.length) {
    const COLS = 5, PER_COL = Math.max(4, Math.ceil(placements.length / COLS));
    const n = placements.length;
    const durations = [46, 38, 52, 42, 48];
    wall.innerHTML = Array.from({ length: COLS }, (_, c) => {
      // spread the list across columns: c, c+5, c+10, … (skipping ahead on wrap so a column never repeats back to back)
      const list = Array.from({ length: PER_COL }, (_, k) => placements[(c + k * COLS + Math.floor((c + k * COLS) / n)) % n]);
      const items = list.map((p) => posterHTML(p)).join("");
      const copy = list.map((p) => posterHTML(p).replace('<div class="pcard', '<div aria-hidden="true" class="pcard')).join("");
      return `<div class="pwall__col${c % 2 ? " pwall__col--down" : ""}" style="--dur:${durations[c % durations.length]}s; --delay:-${c * 7}s"><div class="pwall__track">${items}${copy}</div></div>`;
    }).join("");
  }

  /* ---------- "Our latest placements" pop-up ----------
     Opens 2 s after a visitor arrives, once per browser session (not on the
     placements page itself). The bar is a countdown: it closes itself after
     15 s, and the countdown pauses while the pointer or focus is inside. */
  const POPUP_KEY = "smec-placements-popup-seen";
  const seenPopup = () => { try { return sessionStorage.getItem(POPUP_KEY) === "1"; } catch { return false; } };
  if (placements.length && !$("#posterGrid") && !seenPopup() && typeof HTMLDialogElement === "function") {
    const dlg = document.createElement("dialog");
    dlg.className = "pmodal";
    dlg.setAttribute("aria-labelledby", "pmodalTitle");
    dlg.innerHTML = `
      <div class="pmodal__head">
        <div>
          <p class="pmodal__eyebrow"><span class="dot-live"></span> Just placed</p>
          <h2 id="pmodalTitle">Our latest placements</h2>
          <p class="muted">Learners who joined as beginners and left with an offer letter.</p>
        </div>
        <button type="button" class="pmodal__close" aria-label="Close">${'<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>'}</button>
      </div>
      <div class="pmodal__bar" aria-hidden="true"><i></i></div>
      <div class="pmodal__body"><div class="pmodal__grid">${placements.slice(0, 10).map((p) => posterHTML(p)).join("")}</div></div>
      <div class="pmodal__foot">
        <a href="placements.html" class="btn btn--primary">See all placements <span class="arrow">→</span></a>
        <a href="course.html#enquire" class="btn btn--ghost">Start your journey</a>
      </div>`;
    document.body.appendChild(dlg);
    const close = () => { if (dlg.open) dlg.close(); };
    $(".pmodal__close", dlg).addEventListener("click", close);
    dlg.addEventListener("click", (e) => { if (e.target === dlg) close(); }); // click on the backdrop
    // reduced motion: no countdown (the bar is hidden by CSS), it stays open until closed
    if (!reduceMotion) $(".pmodal__bar i", dlg).addEventListener("animationend", close);
    const pause = (on) => dlg.classList.toggle("is-paused", on);
    dlg.addEventListener("pointerenter", () => pause(true));
    dlg.addEventListener("pointerleave", () => pause(false));
    dlg.addEventListener("focusin", (e) => { if (e.target !== $(".pmodal__close", dlg)) pause(true); });
    dlg.addEventListener("touchstart", () => pause(true), { passive: true });
    setTimeout(() => {
      if (document.querySelector("dialog[open]")) return;
      dlg.showModal();
      try { sessionStorage.setItem(POPUP_KEY, "1"); } catch { /* private mode: show again next time */ }
    }, 2000);
  }

  /* ---------- YouTube videos: play in a lightbox ----------
     The player (youtube-nocookie.com) is only loaded when a video is clicked,
     and removed again on close so playback stops. */
  const ytCards = $$("[data-yt]");
  if (ytCards.length && typeof HTMLDialogElement === "function") {
    const box = document.createElement("dialog");
    box.className = "yt-modal";
    box.setAttribute("aria-label", "Video player");
    box.innerHTML = `<button type="button" class="yt-modal__close" aria-label="Close video"><svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg></button>
      <div class="yt-modal__frame"></div>
      <a class="yt-modal__link" target="_blank" rel="noopener">Watch on YouTube <span class="arrow">↗</span></a>`;
    document.body.appendChild(box);
    const frame = $(".yt-modal__frame", box);
    ytCards.forEach((card) => card.addEventListener("click", () => {
      const id = encodeURIComponent(card.dataset.yt);
      const short = card.hasAttribute("data-yt-short");
      box.classList.toggle("is-short", short);
      frame.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1" title="${esc(card.dataset.ytTitle || "Video")}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
      $(".yt-modal__link", box).href = short ? `https://www.youtube.com/shorts/${id}` : `https://www.youtube.com/watch?v=${id}`;
      box.showModal();
    }));
    box.addEventListener("close", () => { frame.innerHTML = ""; });
    $(".yt-modal__close", box).addEventListener("click", () => box.close());
    box.addEventListener("click", (e) => { if (e.target === box) box.close(); });
  }

  const ticker = $("#alumniTicker");
  if (ticker && placements.length) {
    ticker.innerHTML = placements.map((p) =>
      `<span class="ticker__item"><i>${esc((p.name || "?").trim()[0])}</i><b>${esc(p.name)}</b><span>${esc(p.role)} · ${esc(p.company)}</span></span>`
    ).join("");
  }

  $$(".mini-chart i").forEach((bar, n) => bar.style.setProperty("--n", n));
  observeAll();
  if (!supportsScrollTimeline) {
    $$(".cards, .bento, .timeline, .accordion, .post-grid, .steps, .contact-cards, .teaser-grid").forEach((grid) =>
      [...grid.children].forEach((c, n) => (c.style.transitionDelay = `${n * 90}ms`))
    );
  }

  /* ---------- Count-up numbers ----------
     Counts from data-from (default 0) to data-count once the number is
     60% on screen, cards in a .stats row one after another. It resets when
     it leaves the screen, so it counts again every time you scroll back. */
  const fmtCount = (el, v) => {
    const decimals = parseInt(el.dataset.decimals || "0", 10);
    const num = el.dataset.plain === "1"
      ? Math.round(v).toString()
      : v.toLocaleString("en-IN", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
    return num + (el.dataset.suffix || "");
  };
  const countFrom = (el) => parseFloat(el.dataset.from || "0");
  function startCount(el) {
    if (el._counting) return;
    el._counting = true;
    const target = parseFloat(el.dataset.count);
    const from = countFrom(el);
    const card = el.closest(".stat");
    const setP = (p) => card?.style.setProperty("--p", p);
    if (reduceMotion) { el.textContent = fmtCount(el, target); setP(1); return; }
    const delay = card ? [...card.parentElement.children].indexOf(card) * 150 : 0;
    const dur = 2000;
    let start = null;
    const tick = (now) => {
      if (start === null) start = now + delay;
      const p = Math.min(Math.max((now - start) / dur, 0), 1);
      const eased = 1 - Math.pow(1 - p, 4);
      el.textContent = fmtCount(el, from + (target - from) * eased);
      setP(eased);
      if (p < 1) el._raf = requestAnimationFrame(tick);
      else el.classList.add("is-done");
    };
    el._raf = requestAnimationFrame(tick);
  }
  function resetCount(el) {
    if (reduceMotion) return;
    cancelAnimationFrame(el._raf);
    el._counting = false;
    el.classList.remove("is-done");
    el.textContent = fmtCount(el, countFrom(el));
    el.closest(".stat")?.style.setProperty("--p", 0);
  }
  const countIO = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (e.intersectionRatio >= 0.6) startCount(e.target);
      else if (!e.isIntersecting) resetCount(e.target);
    }),
    { threshold: [0, 0.6] }
  );
  $$("[data-count]").forEach((el) => { el.textContent = fmtCount(el, countFrom(el)); countIO.observe(el); });

  /* ---------- Scroll-linked work (single rAF loop) ---------- */
  const nav = $(".nav");
  const progressBar = $(".scroll-progress");
  const hscroll = $(".hscroll");
  const hTrack = $(".hscroll__track");
  const revealText = $("[data-reveal-text]");
  const timeline = $(".timeline");
  let revealWords = [];

  if (revealText) {
    const words = revealText.textContent.trim().split(/\s+/);
    revealText.innerHTML = words.map((w) => `<span class="rw">${w}</span>`).join(" ");
    revealWords = $$(".rw", revealText);
  }

  function sizeHScroll() {
    if (!hscroll || !hTrack || reduceMotion) return;
    const overflow = hTrack.scrollWidth - window.innerWidth;
    hscroll.style.setProperty("--hscroll-h", `${window.innerHeight + Math.max(overflow, 0)}px`);
  }

  let ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      const vh = window.innerHeight;
      nav?.classList.toggle("is-scrolled", y > 40);

      if (!supportsScrollTimeline && progressBar) {
        const max = document.documentElement.scrollHeight - vh;
        progressBar.style.setProperty("--progress", max > 0 ? y / max : 0);
        if (timeline) {
          const r = timeline.getBoundingClientRect();
          timeline.style.setProperty("--line", Math.min(Math.max((vh * 0.85 - r.top) / (vh * 0.5), 0), 1));
        }
      }

      if (hscroll && hTrack && !reduceMotion) {
        const r = hscroll.getBoundingClientRect();
        const total = hscroll.offsetHeight - vh;
        const p = total > 0 ? Math.min(Math.max(-r.top / total, 0), 1) : 0;
        const overflow = Math.max(hTrack.scrollWidth - window.innerWidth, 0);
        hTrack.style.setProperty("--hx", `${-overflow * p}px`);
      }

      if (revealWords.length) {
        const r = revealText.getBoundingClientRect();
        const p = Math.min(Math.max((vh * 0.85 - r.top) / (r.height + vh * 0.35), 0), 1);
        const lit = Math.round(p * revealWords.length);
        revealWords.forEach((w, i) => w.classList.toggle("on", reduceMotion || i < lit));
      }
      ticking = false;
    });
  }
  sizeHScroll();
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", () => { sizeHScroll(); onScroll(); });
  window.addEventListener("load", sizeHScroll);

  /* ---------- Marquee: duplicate content for a seamless loop ---------- */
  $$(".marquee__track, .ticker__track, .partners-strip__track").forEach((t) => {
    t.innerHTML += t.innerHTML;
    [...t.children].slice(t.children.length / 2).forEach((c) => c.setAttribute("aria-hidden", "true"));
  });

  /* ---------- Pointer effects (desktop only) ---------- */
  if (finePointer && !reduceMotion) {
    $$(".spotlight").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - r.left}px`);
        card.style.setProperty("--my", `${e.clientY - r.top}px`);
      });
    });
    $$(".tilt").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(900px) rotateX(${-y * 10}deg) rotateY(${x * 12}deg) translateZ(0)`;
      });
      card.addEventListener("pointerleave", () => (card.style.transform = ""));
    });
    $$(".magnetic").forEach((btn) => {
      btn.addEventListener("pointermove", (e) => {
        const r = btn.getBoundingClientRect();
        btn.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px, ${(e.clientY - r.top - r.height / 2) * 0.35}px)`;
      });
      btn.addEventListener("pointerleave", () => (btn.style.transform = ""));
    });
  }

  /* ---------- Mobile menu: floating panel ----------
     A <dialog> built from the header links. It keeps focus inside, and closes
     with the X, Esc, a tap outside, a link, or when the screen gets wide. */
  const toggle = $(".nav__toggle");
  if (toggle && nav && typeof HTMLDialogElement === "function") {
    const menu = document.createElement("dialog");
    menu.className = "drawer";
    menu.id = "mobileMenu";
    menu.setAttribute("aria-label", "Menu");
    const cross = '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>';
    const items = $$(".nav__links a").map((l, n) => {
      const on = l.classList.contains("is-active") ? ' class="is-active" aria-current="page"' : "";
      return `<a href="${l.getAttribute("href")}" style="--i:${n}"${on}><span>${esc(l.textContent)}</span><i aria-hidden="true">→</i></a>`;
    }).join("");
    const chat = $(".wa-float")?.href || "contact.html";
    menu.innerHTML = `<div class="drawer__head"><button type="button" class="drawer__close" aria-label="Close menu">${cross}</button></div>
      <nav class="drawer__links" aria-label="Mobile">${items}</nav>
      <div class="drawer__foot"><a href="contact.html" class="btn btn--solid btn--block">Enquire now <span class="arrow">→</span></a><a href="${chat}" class="btn btn--line btn--block" target="_blank" rel="noopener">Chat on WhatsApp</a></div>`;
    document.body.appendChild(menu);
    toggle.setAttribute("aria-controls", menu.id);
    const closeMenu = () => {
      if (!menu.open || menu.classList.contains("is-closing")) return;
      menu.classList.add("is-closing");
      setTimeout(() => menu.close(), reduceMotion ? 0 : 260);
    };
    toggle.addEventListener("click", () => { menu.showModal(); toggle.setAttribute("aria-expanded", "true"); });
    menu.addEventListener("close", () => { menu.classList.remove("is-closing"); toggle.setAttribute("aria-expanded", "false"); });
    menu.addEventListener("cancel", (e) => { e.preventDefault(); closeMenu(); });
    menu.addEventListener("click", (e) => { if (e.target === menu || e.target.closest(".drawer__close, a")) closeMenu(); });
    matchMedia("(min-width: 1025px)").addEventListener("change", (e) => { if (e.matches && menu.open) menu.close(); });
  }

  /* ---------- Agency-style motion (desktop pointer effects respect reduced motion) ---------- */
  // 1. Preloader: once per session, a short counter then the curtain lifts
  const loader = $(".loader");
  if (loader) {
    let seen = false;
    try { seen = sessionStorage.getItem("smec-intro") === "1"; sessionStorage.setItem("smec-intro", "1"); } catch { /* ignore */ }
    if (seen || reduceMotion) loader.remove();
    else {
      const num = $(".loader__num", loader);
      const t0 = performance.now(), dur = 1100;
      const step = (now) => {
        const p = Math.min((now - t0) / dur, 1);
        num.textContent = String(Math.round(100 * (1 - Math.pow(1 - p, 3)))).padStart(3, "0");
        if (p < 1) requestAnimationFrame(step);
        else { loader.classList.add("is-done"); setTimeout(() => loader.remove(), 1000); }
      };
      requestAnimationFrame(step);
    }
  }

  if (finePointer && !reduceMotion) {
    // 2. Custom cursor: a dot, plus a ring that eases after it and grows over links
    const dot = document.createElement("div"), ring = document.createElement("div");
    dot.className = "cursor-dot"; ring.className = "cursor-ring";
    ring.innerHTML = "<span></span>";
    document.body.append(dot, ring);
    document.documentElement.classList.add("has-cursor");
    let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my;
    addEventListener("pointermove", (e) => { mx = e.clientX; my = e.clientY; dot.style.translate = `${mx}px ${my}px`; }, { passive: true });
    const follow = () => { rx += (mx - rx) * 0.16; ry += (my - ry) * 0.16; ring.style.translate = `${rx}px ${ry}px`; requestAnimationFrame(follow); };
    follow();
    document.addEventListener("pointerover", (e) => {
      const t = e.target.closest("a, button, [data-cursor], summary, label");
      ring.classList.toggle("is-link", !!t);
      const lbl = e.target.closest("[data-cursor]")?.dataset.cursor || "";
      ring.classList.toggle("has-label", !!lbl);
      $("span", ring).textContent = lbl;
    });
    document.addEventListener("pointerleave", () => ring.classList.add("is-hidden"));
    document.addEventListener("pointerenter", () => ring.classList.remove("is-hidden"));

    // 3. Magnetic buttons
    $$(".btn, .magnet").forEach((b) => {
      b.addEventListener("pointermove", (e) => {
        const r = b.getBoundingClientRect();
        b.style.translate = `${(e.clientX - r.left - r.width / 2) * 0.22}px ${(e.clientY - r.top - r.height / 2) * 0.3}px`;
      });
      b.addEventListener("pointerleave", () => (b.style.translate = ""));
    });

    // 4. Rows with data-img show a floating photo that follows the pointer
    const hoverRows = $$("[data-img]");
    if (hoverRows.length) {
      const peek = document.createElement("div");
      peek.className = "peek"; peek.innerHTML = "<img alt='' />";
      document.body.appendChild(peek);
      const pimg = $("img", peek);
      let px = 0, py = 0, tx = 0, ty = 0, on = false;
      const move = () => { px += (tx - px) * 0.14; py += (ty - py) * 0.14; peek.style.translate = `${px}px ${py}px`; if (on) requestAnimationFrame(move); };
      hoverRows.forEach((row) => {
        row.addEventListener("pointerenter", (e) => { pimg.src = row.dataset.img; tx = px = e.clientX; ty = py = e.clientY; peek.classList.add("is-on"); if (!on) { on = true; move(); } });
        row.addEventListener("pointermove", (e) => { tx = e.clientX; ty = e.clientY; });
        row.addEventListener("pointerleave", () => { peek.classList.remove("is-on"); on = false; });
      });
    }
  }

  // 5. Parallax: elements with data-speed drift as they cross the screen
  const para = reduceMotion ? [] : $$("[data-speed]");
  // 6. Hero photo opens from a rounded inset to full width as it scrolls up
  const grow = reduceMotion ? null : $(".grow");
  if (para.length || grow) {
    let busy = false;
    const frame = () => {
      busy = false;
      const vh = innerHeight;
      para.forEach((el) => {
        const r = el.parentElement.getBoundingClientRect();
        const mid = r.top + r.height / 2 - vh / 2;
        el.style.translate = `0 ${(-mid * parseFloat(el.dataset.speed)).toFixed(1)}px`;
      });
      if (grow) {
        const r = grow.getBoundingClientRect();
        const p = Math.min(Math.max((vh - r.top) / (vh * 0.9), 0), 1);
        grow.style.setProperty("--grow", p.toFixed(3));
      }
    };
    const req = () => { if (!busy) { busy = true; requestAnimationFrame(frame); } };
    addEventListener("scroll", req, { passive: true });
    addEventListener("resize", req);
    frame();
  }

  /* ---------- Floating objects ----------
     Each .objs layer fades in when its section appears. Objects with
     data-depth follow the mouse (deeper = moves more); data-rot turns
     them as the page scrolls. The float/spin itself is pure CSS. */
  const objLayers = $$(".objs");
  if (objLayers.length) {
    const objIO = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); objIO.unobserve(e.target); } }), { threshold: 0.05 });
    objLayers.forEach((l) => objIO.observe(l));
    if (!reduceMotion) {
      const objs = $$(".obj[data-depth], .obj[data-rot]");
      let tx = 0, ty = 0, cx = 0, cy = 0, sy = scrollY;
      if (finePointer) addEventListener("pointermove", (e) => { tx = e.clientX / innerWidth - 0.5; ty = e.clientY / innerHeight - 0.5; }, { passive: true });
      addEventListener("scroll", () => { sy = scrollY; }, { passive: true });
      // drift is measured from each object's own section, so objects far down the page stay in place
      const layerOf = new Map(objs.map((o) => [o, o.closest(".objs")?.parentElement || document.body]));
      const tick = () => {
        cx += (tx - cx) * 0.06; cy += (ty - cy) * 0.06;
        const vh = innerHeight, tops = new Map();
        objs.forEach((o) => {
          const sec = layerOf.get(o);
          if (!tops.has(sec)) tops.set(sec, sec.getBoundingClientRect().top);
          const rel = vh * 0.5 - tops.get(sec);          // 0 when the section top is mid-screen
          const d = parseFloat(o.dataset.depth || 0), r = parseFloat(o.dataset.rot || 0);
          if (d) o.style.translate = `${(cx * d * 120).toFixed(1)}px ${(cy * d * 120 - rel * d * 0.12).toFixed(1)}px`;
          if (r) o.style.rotate = `${(rel * r).toFixed(1)}deg`;
        });
        requestAnimationFrame(tick);
      };
      tick();
    }
  }

  /* ---------- Testimonial slider ----------
     Arrows move one card; it also advances every 6 s, pausing while hovered
     or focused. Swipe works too because the track follows the arrows only. */
  const testi = $(".testi");
  if (testi) {
    const track = $(".testi__track", testi);
    const cards = $$(".tcard", track);
    let i = 0, timer = null;
    const go = (n) => {
      i = (n + cards.length) % cards.length;
      track.style.transform = `translateX(${-(cards[i].offsetLeft - cards[0].offsetLeft)}px)`;
      cards.forEach((c, k) => c.classList.toggle("is-active", k === i));
    };
    $(".testi__prev", testi)?.addEventListener("click", () => go(i - 1));
    $(".testi__next", testi)?.addEventListener("click", () => go(i + 1));
    let sx = null;
    track.addEventListener("pointerdown", (e) => { sx = e.clientX; });
    track.addEventListener("pointerup", (e) => { if (sx !== null && Math.abs(e.clientX - sx) > 40) go(i + (e.clientX < sx ? 1 : -1)); sx = null; });
    const start = () => { if (!reduceMotion) { clearInterval(timer); timer = setInterval(() => go(i + 1), 6000); } };
    const stop = () => clearInterval(timer);
    testi.addEventListener("pointerenter", stop);
    testi.addEventListener("pointerleave", start);
    testi.addEventListener("focusin", stop);
    addEventListener("resize", () => go(i));
    go(0); start();
  }

  /* ---------- 3D tilt on cards ---------- */
  if (finePointer && !reduceMotion) {
    document.addEventListener("pointermove", (e) => {
      const card = e.target.closest(".tilt3d");
      $$(".tilt3d.is-tilting").forEach((c) => { if (c !== card) { c.classList.remove("is-tilting"); c.style.setProperty("--rx", "0deg"); c.style.setProperty("--ry", "0deg"); } });
      if (!card) return;
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      card.classList.add("is-tilting");
      card.style.setProperty("--rx", `${(-y * 9).toFixed(2)}deg`);
      card.style.setProperty("--ry", `${(x * 11).toFixed(2)}deg`);
    }, { passive: true });
  }

  /* ---------- Toast ---------- */
  const toast = $(".toast");
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("is-shown");
    clearTimeout(showToast.t);
    showToast.t = setTimeout(() => toast.classList.remove("is-shown"), 4000);
  }

  /* ---------- Forms ---------- */
  const allForms = $$("form[data-form]");
  const tabsEl = $(".tabs");
  const tabs = tabsEl ? $$(".tab", tabsEl) : [];

  function showForm(name, animate = true) {
    if (!tabsEl || tabsEl.dataset.active === name) return;
    const target = allForms.find((f) => f.dataset.form === name);
    if (!target) return;
    const swap = () => {
      tabsEl.dataset.active = name;
      tabs.forEach((t) => { const on = t.dataset.tab === name; t.classList.toggle("is-active", on); t.setAttribute("aria-selected", on); });
      allForms.forEach((f) => (f.hidden = f.dataset.form !== name));
    };
    if (animate && document.startViewTransition && !reduceMotion) document.startViewTransition(swap); else swap();
  }
  if (tabsEl) {
    tabsEl.dataset.active = "course";
    tabs.forEach((t) => t.addEventListener("click", () => showForm(t.dataset.tab)));
    // contact.html?form=project (or #work) opens the work enquiry tab
    const wanted = params.get("form") || (location.hash === "#work" ? "project" : "");
    if (wanted === "project" || wanted === "work") showForm("project", false);
  }

  // "Enquire" links on service cards pre-tick the matching service
  $$("[data-service]").forEach((a) => a.addEventListener("click", () => {
    const box = $$('form[data-form="project"] input[name="services"]').find((i) => i.value === a.dataset.service);
    if (box) box.checked = true;
  }));

  // "Enquire" links on a course card pre-select that course in the form
  $$("[data-course]").forEach((a) => a.addEventListener("click", () => {
    const radio = $$('form[data-form="course"] input[name="course"]').find((i) => i.value === a.dataset.course);
    if (radio) radio.checked = true;
  }));

  function validate(form) {
    let ok = true;
    $$("input, select, textarea", form).forEach((el) => {
      const wrap = el.closest(".field, .check");
      if (!wrap) return;
      const valid = el.checkValidity();
      wrap.classList.toggle("is-invalid", !valid);
      if (!valid && ok) { el.focus({ preventScroll: false }); ok = false; }
    });
    return ok;
  }

  function collect(form) {
    const data = {};
    for (const [k, v] of new FormData(form).entries()) {
      if (k === "consent") continue;
      data[k] = data[k] ? [].concat(data[k], v) : v;
    }
    if (Array.isArray(data.services)) data.services = data.services.join(", ");
    data.form = form.dataset.form === "course" ? "Course enquiry" : "Work enquiry";
    data.page = location.href;
    data.submittedAt = new Date().toISOString();
    return data;
  }

  function toWhatsApp(data) {
    const cfg = window.SITE_CONFIG || {};
    const lines = Object.entries(data)
      .filter(([k, v]) => !["page", "submittedAt"].includes(k) && v)
      .map(([k, v]) => `${k[0].toUpperCase() + k.slice(1)}: ${v}`);
    window.open(`https://wa.me/${cfg.whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank", "noopener");
  }

  allForms.forEach((form) => {
    $$("input, select, textarea", form).forEach((el) =>
      el.addEventListener("input", () => el.closest(".field, .check")?.classList.remove("is-invalid"))
    );

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const status = $(".form__status", form);
      status.className = "form__status";
      status.textContent = "";
      if (!validate(form)) {
        status.classList.add("err");
        status.textContent = "Please fill in the highlighted fields.";
        return;
      }
      const data = collect(form);
      const cfg = (window.SITE_CONFIG?.forms || {})[form.dataset.form] || {};
      const btn = $("button[type=submit]", form);
      btn.classList.add("is-loading");
      try {
        if (cfg.endpoint) {
          const body = cfg.accessKey ? { ...data, access_key: cfg.accessKey } : data;
          const res = await fetch(cfg.endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify(body),
          });
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
        } else {
          toWhatsApp(data);
        }
        form.reset();
        status.classList.add("ok");
        status.textContent = form.dataset.form === "course"
          ? "Thanks! A counsellor will contact you shortly."
          : "Thanks! We'll send you a proposal within one working day.";
        showToast("✓ Enquiry sent");
      } catch (err) {
        console.error(err);
        status.classList.add("err");
        status.textContent = "Something went wrong. Please try again or reach us on WhatsApp.";
      } finally {
        btn.classList.remove("is-loading");
      }
    });
  });
})();

/* =====================================================================
   A LITTLE SPACE FOR YOU — APPLICATION LOGIC
   Reads everything from CONTENT (js/content.js). No dependencies.
   You should not need to edit this file to change the content.
   ===================================================================== */
(function () {
  "use strict";

  const C = window.CONTENT || CONTENT;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const el = (tag, attrs = {}, children = []) => {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v === null || v === undefined || v === false) continue;
      if (k === "class") node.className = v;
      else if (k === "text") node.textContent = v;
      else if (k === "style") node.setAttribute("style", v);
      else node.setAttribute(k, v === true ? "" : v);
    }
    (Array.isArray(children) ? children : [children]).forEach((c) => c && node.append(c));
    return node;
  };
  const add = (parent, ...kids) => { kids.forEach((k) => k && parent.append(k)); return parent; };
  const pad = (n) => String(n).padStart(2, "0");
  const get = (path) => path.split(".").reduce((o, k) => (o ? o[k] : undefined), C);

  /* ---------- Dates, age and issue number ---------- */
  const [bY, bM, bD] = C.her.birthday.split("-").map(Number);
  const issueYear = (() => {
    if (C.her.celebrationYear) return C.her.celebrationYear;
    const now = new Date();
    const thisYear = new Date(now.getFullYear(), bM - 1, bD);
    const daysSince = (now - thisYear) / 864e5;
    return daysSince > 45 ? now.getFullYear() + 1 : now.getFullYear();
  })();
  const age = issueYear - bY;
  const issueDate = `${pad(bD)} · ${pad(bM)} · ${issueYear}`;

  /* ---------- Simple text bindings ---------- */
  $$("[data-text]").forEach((node) => {
    const value = get(node.dataset.text);
    if (typeof value === "string") node.textContent = value;
  });
  $$("[data-issue]").forEach((n) => (n.textContent = `Issue No. ${age}`));
  $$("[data-issue-date]").forEach((n) => (n.textContent = issueDate));
  $("[data-made-for]").textContent = `Made for ${C.her.fullName}, by ${C.from}.`;
  $("[data-dob]").textContent = `${C.her.fullName} · ${pad(bD)}.${pad(bM)}.${bY}`;
  $("[data-words-intro]").textContent = `Những lời chúc từ những người thương ${C.her.shortName}, gửi về cùng một nơi.`;
  $("[data-letter-kicker]").textContent = `Chỉ dành cho ${C.her.shortName}`;
  $("[data-letter-date]").textContent = `${C.letter.greeting} · ${bD} tháng ${bM}, ${issueYear}`;
  $("[data-colophon]").textContent = `Biên tập, viết và thiết kế bởi ${C.from} · In đúng một bản · ${pad(bD)}.${pad(bM)}.${issueYear}`;
  document.title = `A Little Space For You · ${C.her.shortName}`;

  // Display name: one span per line
  const nameNode = $("[data-display-name]");
  C.her.displayName.forEach((part) => nameNode.append(el("span", { text: part })));
  nameNode.setAttribute("aria-label", C.her.fullName);

  /* ---------- Image loading helper ---------- */
  function img(src, alt, opts = {}) {
    const i = el("img", {
      src, alt: alt || "", loading: opts.eager ? "eager" : "lazy", decoding: "async",
      style: opts.focus ? `object-position:${opts.focus}` : null
    });
    const done = () => i.classList.add("is-loaded");
    if (i.complete && i.naturalWidth) done(); else { i.addEventListener("load", done); i.addEventListener("error", done); }
    return i;
  }
  function hydrate(imgNode, src, alt, focus) {
    imgNode.src = src; imgNode.alt = alt || "";
    if (focus) imgNode.style.objectPosition = focus;
    const done = () => imgNode.classList.add("is-loaded");
    if (imgNode.complete && imgNode.naturalWidth) done(); else imgNode.addEventListener("load", done);
  }

  /* ---------- 02 · Her Little World ---------- */
  hydrate($("[data-portrait]"), C.portrait.src, C.portrait.alt, C.portrait.focus);
  const factsList = $("[data-little-things]");
  C.littleThings.forEach((t) => factsList.append(el("li", { text: t })));

  /* ---------- 03 · Moments We Keep ---------- */
  const allPhotos = [];  // flat list for the lightbox
  const SIZES = { A: 2, B: 2, C: 1 };
  const AUTO = ["A", "D", "B", "C"];

  function takeCount(type, remaining) {
    if (type === "D") return remaining >= 4 ? (remaining === 5 ? 3 : 4) : Math.min(3, remaining);
    return SIZES[type];
  }
  function fallbackType(remaining) {
    return remaining >= 3 ? "D" : remaining === 2 ? "B" : "C";
  }
  function figure(photo, ratioClass) {
    const index = allPhotos.length;
    allPhotos.push(photo);
    const label = `fig. ${pad(index + 1)}`;
    const btn = el("button", { class: "ph__btn", type: "button", "aria-label": `Xem ảnh ${label}: ${photo.caption || ""}`, "data-index": index }, [
      el("span", { class: "frame", "data-reveal": "image" }, img(photo.thumb || photo.src, photo.alt || photo.caption, { focus: photo.focus }))
    ]);
    const cap = photo.caption
      ? el("figcaption", { class: "caption" }, [el("span", { class: "caption__fig", text: label }), document.createTextNode(photo.caption)])
      : null;
    return el("figure", { class: `ph ${ratioClass}` }, [btn, cap]);
  }
  function story(text) {
    return text ? el("p", { class: "blk__story", "data-reveal": true, text }) : null;
  }

  const momentsRoot = $("[data-moments]");
  let blockCounter = 0;
  C.moments.forEach((chapter, ci) => {
    const chap = el("article", { class: "chapter wrap", "aria-label": chapter.chapter });
    add(chap, el("header", { class: "chapter__head", "data-reveal": true }, [
      el("p", { class: "label chapter__label", text: chapter.chapter }),
      chapter.line ? el("p", { class: "chapter__line", text: chapter.line }) : null
    ]));
    const photos = chapter.photos.slice();
    let step = 0;
    while (photos.length) {
      const token = String((chapter.layout && chapter.layout[step]) || AUTO[(step + ci) % AUTO.length]).toUpperCase();
      let type = token.charAt(0);
      const fixedCount = type === "D" && /^D[34]$/.test(token) ? Number(token.charAt(1)) : 0;
      const need = type === "D" ? (fixedCount || 3) : SIZES[type];
      if (photos.length < need || (type !== "D" && photos.length - need === 1 && photos.length > 2 && step > 0 && !chapter.layout)) {
        type = photos.length < need ? fallbackType(photos.length) : type;
      }
      const group = photos.splice(0, fixedCount && photos.length >= fixedCount ? fixedCount : takeCount(type, photos.length));
      const blk = el("div", { class: `blk blk--${type}${type === "A" && blockCounter % 2 ? " is-flip" : ""}` });
      if (type === "A") {
        add(blk, figure(group[0], "ph--r32"), group[1] && figure(group[1], "ph--r34"));
        add(blk, story(group[0].story));
      } else if (type === "B") {
        add(blk, figure(group[0], "ph--r45"), group[1] && figure(group[1], "ph--r45"));
        const s = group.find((p) => p.story);
        if (s) add(blk, story(s.story));
      } else if (type === "C") {
        add(blk, figure(group[0], "ph--r169"), story(group[0].story));
      } else {
        const strip = el("div", { class: "strip" });
        group.forEach((p) => strip.append(figure(p, "ph--r45")));
        blk.append(strip);
      }
      chap.append(blk);
      blockCounter++; step++;
    }
    momentsRoot.append(chap);
  });
  $("[data-photo-total]").textContent = `${allPhotos.length} photographs`;

  /* ---------- 04 · Words From Your People ---------- */
  const wishesRoot = $("[data-wishes]");
  C.wishes.forEach((w, i) => {
    const id = `wish-${i}`;
    const hasFull = w.full && w.full.trim();
    const item = el("li", { class: "wish", "data-reveal": true }, [
      el("blockquote", { class: "wish__excerpt", text: w.excerpt }),
      hasFull ? el("div", { class: "wish__full", id, "aria-hidden": "true" }, el("div", {}, w.full.split(/\n\s*\n/).map((p) => el("p", { text: p })))) : null,
      el("div", { class: "wish__foot" }, [
        el("span", { class: "wish__who", text: `${w.name} — ${w.relation}` }),
        hasFull ? el("button", { class: "tlink", type: "button", "aria-expanded": "false", "aria-controls": id, text: "Đọc tiếp →" }) : null
      ])
    ]);
    wishesRoot.append(item);
  });
  wishesRoot.addEventListener("click", (e) => {
    const btn = e.target.closest("button[aria-controls]");
    if (!btn) return;
    const item = btn.closest(".wish");
    const open = !item.classList.contains("is-open");
    $$(".wish.is-open", wishesRoot).forEach((w) => w !== item && toggleWish(w, false));
    toggleWish(item, open);
  });
  function toggleWish(item, open) {
    const btn = $("button[aria-controls]", item);
    item.classList.toggle("is-open", open);
    btn.setAttribute("aria-expanded", String(open));
    btn.textContent = open ? "Thu gọn ↑" : "Đọc tiếp →";
    $(".wish__full", item).setAttribute("aria-hidden", String(!open));
  }
  const moreBtn = $("[data-wishes-more]");
  if (C.wishes.length > 4) {
    wishesRoot.classList.add("is-collapsed");
    moreBtn.hidden = false;
    moreBtn.textContent = `Xem thêm ${C.wishes.length - 4} lời chúc ↓`;
    moreBtn.addEventListener("click", () => { wishesRoot.classList.remove("is-collapsed"); moreBtn.hidden = true; });
  }

  const videosRoot = $("[data-videos]");
  if (!C.videos || !C.videos.length) $("[data-videos-wrap]").remove();
  (C.videos || []).forEach((v, i) => {
    const btn = el("button", { class: "video-card__btn", type: "button", "data-video": i, "aria-label": `Xem video của ${v.name}` }, [
      el("span", { class: "frame" }, [img(v.poster, ""), el("span", { class: "video-card__play", "aria-hidden": "true" })]),
      el("span", { class: "caption" }, [el("span", { class: "caption__fig", text: "Video" }), document.createTextNode(`${v.name}${v.duration ? " · " + v.duration : ""}`)])
    ]);
    videosRoot.append(el("li", { class: "video-card", "data-reveal": true }, btn));
  });

  /* ---------- 05 · A Letter ---------- */
  const letterBody = $("[data-letter-body]");
  C.letter.paragraphs.forEach((p) => {
    letterBody.append(p.trim() === "✳"
      ? el("p", { class: "paper__sep", "aria-hidden": "true", text: "✳" })
      : el("p", { text: p }));
  });

  /* ---------- 06 · Ending ---------- */
  hydrate($("[data-ending-photo]"), C.ending.photo, C.ending.alt, C.ending.focus);
  const endTitle = $("[data-ending-title]");
  C.ending.headline.forEach((line) => endTitle.append(el("span", { class: "line" }, el("span", { text: line }))));

  /* =====================================================================
     INTERACTIONS
     ===================================================================== */
  const cover = $("#cover");
  const main = $("#main");
  const topbar = $("#topbar");

  /* ---------- Cover entrance + open ---------- */
  const inItems = [
    [$(".cover__folio"), 0], ...$$(".cover__title .line > span").map((s, i) => [s, 0.25 + i * 0.15]),
    [$(".cover__greeting"), 0.9], [$(".cover__by"), 1.0], [$(".cover__btn"), 1.15], [$(".cover__foot"), 1.2]
  ];
  inItems.forEach(([n, d]) => { n.setAttribute("data-in", ""); n.style.setProperty("--d", d + "s"); });
  requestAnimationFrame(() => requestAnimationFrame(() => cover.classList.add("is-in")));

  main.inert = true;
  function openIssue() {
    document.body.classList.remove("is-locked");
    main.inert = false;
    window.scrollTo(0, 0);
    cover.classList.add("is-leaving");
    const done = () => { cover.classList.add("is-gone"); cover.setAttribute("aria-hidden", "true"); };
    reduceMotion.matches ? done() : setTimeout(done, 950);
    topbar.removeAttribute("aria-hidden");
    $("#world-title").setAttribute("tabindex", "-1");
    $("#world-title").focus({ preventScroll: true });
  }
  function closeIssue() {
    cover.classList.remove("is-gone", "is-in");
    cover.removeAttribute("aria-hidden");
    void cover.offsetWidth;
    cover.classList.remove("is-leaving");
    document.body.classList.add("is-locked");
    main.inert = true;
    topbar.classList.remove("is-shown");
    topbar.setAttribute("aria-hidden", "true");
    requestAnimationFrame(() => requestAnimationFrame(() => cover.classList.add("is-in")));
    $("#open-issue").focus({ preventScroll: true });
  }
  $("#open-issue").addEventListener("click", openIssue);
  $(".skip-link").addEventListener("click", (e) => { e.preventDefault(); openIssue(); });

  /* ---------- Scroll reveal ---------- */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
  $$("[data-reveal]").forEach((n) => revealObserver.observe(n));

  /* ---------- Top bar: chapter counter, progress, hide on scroll down ---------- */
  const countNode = $("[data-chapter-count]");
  const progress = $("#progress");
  const sections = $$("[data-chapter]");
  let lastY = 0, ticking = false;
  function onScroll() {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
    if (!cover.classList.contains("is-gone") && !cover.classList.contains("is-leaving")) { ticking = false; return; }
    const goingDown = y > lastY + 4, goingUp = y < lastY - 4;
    if (goingDown && y > 200) topbar.classList.remove("is-shown");
    else if (goingUp || y < 200) topbar.classList.add("is-shown");
    let current = sections[0];
    const probe = window.innerHeight * 0.35;
    sections.forEach((s) => { if (s.getBoundingClientRect().top <= probe) current = s; });
    countNode.textContent = `No. ${current.dataset.chapter} / 06`;
    topbar.classList.toggle("is-dark", current.id === "letter" && current.getBoundingClientRect().top <= 0 && current.getBoundingClientRect().bottom > 64);
    lastY = y; ticking = false;
  }
  window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });

  /* ---------- Modal helpers (focus returns to the opener) ---------- */
  let lastOpener = null;
  function openModal(dialog, opener) {
    lastOpener = opener || document.activeElement;
    dialog.showModal();
    document.body.style.overflow = "hidden";
  }
  function bindClose(dialog, onClose) {
    $$("[data-close]", dialog).forEach((b) => b.addEventListener("click", () => dialog.close()));
    dialog.addEventListener("close", () => {
      document.body.style.overflow = "";
      onClose && onClose();
      if (lastOpener) lastOpener.focus({ preventScroll: true });
    });
  }

  /* ---------- Lightbox ---------- */
  const lb = $("#lightbox");
  const lbImg = $("[data-lb-img]", lb);
  let lbIndex = 0;
  function showPhoto(i, animate = true) {
    lbIndex = (i + allPhotos.length) % allPhotos.length;
    const p = allPhotos[lbIndex];
    const apply = () => {
      lbImg.src = p.src;
      lbImg.alt = p.alt || p.caption || "";
      $("[data-lb-count]", lb).textContent = `${pad(lbIndex + 1)} / ${pad(allPhotos.length)}`;
      $("[data-lb-fig]", lb).textContent = `fig. ${pad(lbIndex + 1)}`;
      $("[data-lb-caption]", lb).textContent = p.caption || "";
      $("[data-lb-story]", lb).textContent = p.story || "";
      lbImg.classList.remove("is-switching");
      [1, -1].forEach((d) => { const n = allPhotos[(lbIndex + d + allPhotos.length) % allPhotos.length]; new Image().src = n.src; });
    };
    if (animate && !reduceMotion.matches && lb.open) { lbImg.classList.add("is-switching"); setTimeout(apply, 180); } else apply();
  }
  momentsRoot.addEventListener("click", (e) => {
    const btn = e.target.closest(".ph__btn");
    if (!btn) return;
    showPhoto(Number(btn.dataset.index), false);
    openModal(lb, btn);
  });
  $("[data-prev]", lb).addEventListener("click", () => showPhoto(lbIndex - 1));
  $("[data-next]", lb).addEventListener("click", () => showPhoto(lbIndex + 1));
  lb.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") showPhoto(lbIndex - 1);
    if (e.key === "ArrowRight") showPhoto(lbIndex + 1);
  });
  // Swipe: left/right to navigate, down to close
  let sx = 0, sy = 0, tracking = false;
  const stage = $("[data-lb-stage]", lb);
  stage.addEventListener("pointerdown", (e) => { tracking = true; sx = e.clientX; sy = e.clientY; });
  stage.addEventListener("pointerup", (e) => {
    if (!tracking) return; tracking = false;
    const dx = e.clientX - sx, dy = e.clientY - sy;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) showPhoto(lbIndex + (dx < 0 ? 1 : -1));
    else if (dy > 90 && Math.abs(dy) > Math.abs(dx)) lb.close();
  });
  stage.addEventListener("pointercancel", () => (tracking = false));
  bindClose(lb, () => { lbImg.removeAttribute("src"); });

  /* ---------- Video modal ---------- */
  const vm = $("#video-modal");
  const player = $("[data-vm-player]", vm);
  videosRoot.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-video]");
    if (!btn) return;
    const i = Number(btn.dataset.video);
    const v = C.videos[i];
    player.innerHTML = "";
    if (v.youtube) {
      player.append(el("iframe", {
        src: `https://www.youtube-nocookie.com/embed/${encodeURIComponent(v.youtube)}?autoplay=1&rel=0&playsinline=1`,
        title: `Video của ${v.name}`, allow: "autoplay; encrypted-media; picture-in-picture; fullscreen", allowfullscreen: true
      }));
    } else if (v.src) {
      player.append(el("video", { src: v.src, poster: v.poster || null, controls: true, autoplay: true, playsinline: true, preload: "metadata" }));
    } else {
      player.append(el("p", { class: "video-modal__empty", text: "Video này chưa được thêm. Hãy điền src hoặc youtube trong js/content.js." }));
    }
    $("[data-vm-name]", vm).textContent = v.name;
    $("[data-vm-count]", vm).textContent = `Video ${i + 1} / ${C.videos.length}`;
    openModal(vm, btn);
  });
  bindClose(vm, () => { player.innerHTML = ""; });

  /* ---------- Envelope ---------- */
  const letter = $("#letter");
  const paper = $("#letter-paper");
  const envelope = $("#envelope");
  $$(".paper__body p, .paper__signoff, .paper__signature", paper).forEach((p) => p.setAttribute("data-reveal", ""));
  function openLetter() {
    if (letter.classList.contains("is-opening")) return;
    envelope.setAttribute("aria-expanded", "true");
    letter.classList.add("is-opening");
    const reveal = () => {
      letter.classList.add("is-open");
      paper.hidden = false;
      requestAnimationFrame(() => {
        paper.focus({ preventScroll: true });
        paper.scrollIntoView({ behavior: reduceMotion.matches ? "auto" : "smooth", block: "start" });
        $$("[data-reveal]", paper).forEach((n) => revealObserver.observe(n));
      });
    };
    reduceMotion.matches ? reveal() : setTimeout(reveal, 1300);
  }
  function resetLetter() {
    letter.classList.remove("is-opening", "is-open");
    envelope.setAttribute("aria-expanded", "false");
    paper.hidden = true;
  }
  envelope.addEventListener("click", openLetter);
  $("[data-open-letter]").addEventListener("click", openLetter);
  // Paper paragraphs must not reveal before the letter is opened
  $$("[data-reveal]", paper).forEach((n) => revealObserver.unobserve(n));

  /* ---------- Ending: headline + flakes ---------- */
  let celebrated = false;
  const flakesRoot = $("[data-flakes]");
  new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      endTitle.classList.add("is-visible");
      if (!celebrated && !reduceMotion.matches) { celebrated = true; setTimeout(celebrate, 700); }
      obs.disconnect();
    });
  }, { threshold: 0.4 }).observe(endTitle);

  function celebrate() {
    const colours = ["#D9D0C3", "#B7B9A8", "#B77C72", "#E5DDD0"];
    const count = window.innerWidth < 640 ? 26 : 42;
    for (let i = 0; i < count; i++) {
      const f = el("i", { class: "flake" });
      f.style.left = `${8 + Math.random() * 84}%`;
      f.style.background = colours[i % colours.length];
      f.style.setProperty("--dur", `${3.4 + Math.random() * 2.2}s`);
      f.style.setProperty("--delay", `${Math.random() * 1.6}s`);
      f.style.setProperty("--drift", `${(Math.random() - 0.5) * 160}px`);
      f.style.setProperty("--rot", `${(Math.random() - 0.5) * 720}deg`);
      f.style.setProperty("--fall", `${flakesRoot.offsetHeight * (0.7 + Math.random() * 0.3)}px`);
      const s = 0.7 + Math.random() * 0.7;
      f.style.width = `${6 * s}px`; f.style.height = `${9 * s}px`;
      flakesRoot.append(f);
    }
    setTimeout(() => (flakesRoot.innerHTML = ""), 8000);
  }

  /* ---------- Replay ---------- */
  $("#replay").addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "auto" });
    resetLetter();
    closeIssue();
  });

  // Deep link straight past the cover (e.g. #moments) for testing / sharing
  if (location.hash && location.hash !== "#cover" && $(location.hash)) {
    openIssue();
    requestAnimationFrame(() => $(location.hash).scrollIntoView());
  }
})();

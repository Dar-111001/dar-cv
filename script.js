(() => {
  const cv = window.CV;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------------- Render content ---------------- */
  document.title = `${cv.name} — CV`;
  $("#logo").innerHTML = `${esc(cv.initials)}<b>.</b>`;
  $("#heroName").textContent = cv.name;
  $("#summary").textContent = cv.summary;
  $("#footName").textContent = cv.name;
  $("#year").textContent = new Date().getFullYear();
  if (!cv.openToWork) $("#otw").remove();
  $("#photo").innerHTML = cv.photo ? `<img src="${esc(cv.photo)}" alt="${esc(cv.name)}" />` : esc(cv.initials);
  const cvBtn = $("#cvBtn");
  if (cv.cvFile) cvBtn.href = cv.cvFile; else cvBtn.remove();

  $("#aboutText").innerHTML = cv.about.map((p) => `<p>${esc(p)}</p>`).join("");
  $("#focus").innerHTML = cv.focus.map((f, i) => `<li class="reveal" style="--d:${i * 90}ms">${esc(f)}</li>`).join("");
  $("#stats").innerHTML = cv.stats
    .map((s, i) => `<div class="stat reveal" style="--d:${i * 120}ms"><b data-count="${s.value}" data-suffix="${esc(s.suffix)}">0</b><span>${esc(s.label)}</span></div>`)
    .join("");

  const allSkills = cv.skills.flatMap((g) => g.items);
  const marqueeItems = [...allSkills, ...allSkills].map((s) => `<span>${esc(s)}</span><span>✦</span>`).join("");
  $("#marquee").innerHTML = marqueeItems;
  $("#skillGroups").innerHTML = cv.skills
    .map((g, gi) => `<div class="skill-group reveal" style="--d:${gi * 100}ms"><h3>${esc(g.group)}</h3><div class="chips">${g.items.map((it, i) => `<span class="chip" style="--i:${i}">${esc(it)}</span>`).join("")}</div></div>`)
    .join("");

  if (!cv.projects.length) {
    $("#projects").remove();
    $('.links a[href="#projects"]').remove();
  }
  if ($("#cards")) $("#cards").innerHTML = cv.projects
    .map((p, i) => {
      const tag = p.link ? "a" : "div";
      const attrs = p.link ? ` href="${esc(p.link)}" target="_blank" rel="noopener"` : "";
      return `<${tag} class="card reveal" style="--d:${i * 100}ms"${attrs}>
        <span class="num">${String(i + 1).padStart(2, "0")}</span>
        ${p.link ? '<span class="arrow">→</span>' : ""}
        <h3>${esc(p.title)}</h3><p>${esc(p.description)}</p>
        <div class="chips">${p.tags.map((t) => `<span class="chip">${esc(t)}</span>`).join("")}</div>
      </${tag}>`;
    })
    .join("");

  const links = [
    cv.contact.email && { label: "Email", href: `mailto:${cv.contact.email}` },
    cv.contact.linkedin && { label: "LinkedIn", href: cv.contact.linkedin },
    cv.contact.github && { label: "GitHub", href: cv.contact.github },
  ].filter(Boolean);
  $("#contactLinks").innerHTML = links
    .map((l) => `<a class="btn btn-ghost magnetic" href="${esc(l.href)}" target="_blank" rel="noopener">${l.label} ↗</a>`)
    .join("");

  /* ---------------- Timeline + tabs ---------------- */
  $$(".tab").forEach((t) => { if (!(cv[t.dataset.tab] || []).length) t.remove(); });
  const timeline = $("#timeline");
  const renderTimeline = (key, animate) => {
    timeline.innerHTML = cv[key]
      .map((e, i) => `<li class="tl-item" style="--i:${i}"><span class="tl-period">${esc(e.period)}</span><h3>${esc(e.title)}</h3><div class="tl-org">${esc(e.org)}</div>${e.text ? `<p>${esc(e.text)}</p>` : ""}</li>`)
      .join("");
    timeline.classList.toggle("swap", animate);
    $$(".tl-item", timeline).forEach((el) => (animate ? el.classList.add("in") : io.observe(el)));
    updateTimelineFill();
  };
  const ink = $(".tab-ink");
  const moveInk = (tab) => {
    ink.style.width = tab.offsetWidth + "px";
    ink.style.transform = `translateX(${tab.offsetLeft - 5}px)`;
  };
  $$(".tab").forEach((tab) =>
    tab.addEventListener("click", () => {
      $$(".tab").forEach((t) => { t.classList.toggle("active", t === tab); t.setAttribute("aria-selected", t === tab); });
      moveInk(tab);
      renderTimeline(tab.dataset.tab, true);
    })
  );

  /* ---------------- Split headings into words ---------------- */
  $$(".split").forEach((el) => {
    const words = el.textContent.trim().split(/\s+/);
    el.innerHTML = words.map((w, i) => `<span class="word"><span style="--i:${i}">${esc(w)}</span></span>`).join(" ");
  });

  /* ---------------- Scroll reveal ---------------- */
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("in");
      if (e.target.matches(".stat")) countUp($("b", e.target));
      io.unobserve(e.target);
    }),
    { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
  );
  const observeAll = () => $$(".reveal, .section .split, .tl-item, .skill-group").forEach((el) => io.observe(el));

  const countUp = (el) => {
    const target = +el.dataset.count, suffix = el.dataset.suffix || "";
    if (reduce) return (el.textContent = target + suffix);
    const start = performance.now(), dur = 1600;
    const tick = (t) => {
      const p = Math.min(1, (t - start) / dur), eased = 1 - Math.pow(1 - p, 4);
      el.textContent = Math.round(target * eased) + suffix;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  /* ---------------- Typewriter ---------------- */
  const typed = $("#typed");
  const typeLoop = async () => {
    const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
    if (reduce) return (typed.textContent = cv.roles.join(" · "));
    for (let i = 0; ; i = (i + 1) % cv.roles.length) {
      const word = cv.roles[i];
      for (let c = 1; c <= word.length; c++) { typed.textContent = word.slice(0, c); await sleep(70); }
      await sleep(1800);
      for (let c = word.length; c >= 0; c--) { typed.textContent = word.slice(0, c); await sleep(35); }
      await sleep(300);
    }
  };

  /* ---------------- Scroll: progress, nav, timeline fill, active link ---------------- */
  const progress = $(".progress"), nav = $(".nav");
  let lastY = 0;
  const updateTimelineFill = () => {
    const r = timeline.getBoundingClientRect();
    const p = Math.max(0, Math.min(1, (innerHeight * 0.7 - r.top) / r.height));
    timeline.style.setProperty("--fill", p * 100 + "%");
  };
  const sections = $$("main section[id]");
  const navLinks = $$(".links a");
  const onScroll = () => {
    const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
    progress.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    nav.classList.toggle("hide", y > lastY && y > 400);
    lastY = y;
    updateTimelineFill();
    let current = "";
    sections.forEach((s) => { if (s.getBoundingClientRect().top < innerHeight * 0.4) current = s.id; });
    navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + current));
  };
  addEventListener("scroll", onScroll, { passive: true });

  /* ---------------- Custom cursor + magnetic + tilt ---------------- */
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (fine && !reduce) {
    document.body.classList.add("has-cursor");
    const ring = $(".cursor"), dot = $(".cursor-dot");
    let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my;
    addEventListener("mousemove", (e) => { mx = e.clientX; my = e.clientY; dot.style.transform = `translate(${mx}px, ${my}px)`; });
    const follow = () => { rx += (mx - rx) * 0.16; ry += (my - ry) * 0.16; ring.style.transform = `translate(${rx}px, ${ry}px)`; requestAnimationFrame(follow); };
    follow();
    document.addEventListener("mouseover", (e) => ring.classList.toggle("hover", !!e.target.closest("a, button, .card, .chip, input, textarea")));

    document.addEventListener("mousemove", (e) => {
      $$(".magnetic").forEach((el) => {
        const r = el.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
        const dx = e.clientX - cx, dy = e.clientY - cy, dist = Math.hypot(dx, dy);
        el.style.transform = dist < 90 ? `translate(${dx * 0.3}px, ${dy * 0.3}px)` : "";
      });
    });

    document.addEventListener("mousemove", (e) => {
      const card = e.target.closest(".card");
      $$(".card").forEach((c) => { if (c !== card) c.style.transform = ""; });
      if (!card) return;
      const r = card.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      card.style.setProperty("--mx", px * 100 + "%");
      card.style.setProperty("--my", py * 100 + "%");
      card.style.transform = `rotateY(${(px - 0.5) * 10}deg) rotateX(${(0.5 - py) * 10}deg) translateY(-4px)`;
    });

    // Hero parallax on the name
    const heroName = $("#heroName");
    addEventListener("mousemove", (e) => {
      const x = (e.clientX / innerWidth - 0.5) * 16, y = (e.clientY / innerHeight - 0.5) * 10;
      heroName.style.transform = `translate(${x}px, ${y}px)`;
    });
  }

  /* ---------------- Background particle network ---------------- */
  const canvas = $("#bg"), ctx = canvas.getContext("2d");
  let pts = [], W, H, mouse = { x: -1e4, y: -1e4 };
  const resize = () => {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    W = canvas.width = innerWidth * dpr; H = canvas.height = innerHeight * dpr;
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.scale(dpr, dpr);
    const n = Math.min(90, Math.floor((innerWidth * innerHeight) / 16000));
    pts = Array.from({ length: n }, () => ({ x: Math.random() * innerWidth, y: Math.random() * innerHeight, vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35 }));
  };
  addEventListener("resize", () => { resize(); moveInk($(".tab.active")); });
  addEventListener("mousemove", (e) => { mouse.x = e.clientX; mouse.y = e.clientY; });
  const draw = () => {
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    for (const p of pts) {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > innerWidth) p.vx *= -1;
      if (p.y < 0 || p.y > innerHeight) p.vy *= -1;
      const dm = Math.hypot(p.x - mouse.x, p.y - mouse.y);
      if (dm < 140) { p.x += (p.x - mouse.x) / dm; p.y += (p.y - mouse.y) / dm; }
      ctx.fillStyle = "rgba(200,200,255,0.5)";
      ctx.fillRect(p.x, p.y, 1.6, 1.6);
    }
    for (let i = 0; i < pts.length; i++)
      for (let j = i + 1; j < pts.length; j++) {
        const a = pts[i], b = pts[j], d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < 130) { ctx.strokeStyle = `rgba(124,92,255,${0.18 * (1 - d / 130)})`; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
      }
    if (!reduce) requestAnimationFrame(draw);
  };
  resize(); draw();

  /* ---------------- Contact form (opens email client) ---------------- */
  $("#form").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const to = cv.contact.email || "";
    const subject = encodeURIComponent(`Hello from ${f.get("name")}`);
    const body = encodeURIComponent(`${f.get("message")}\n\n— ${f.get("name")} (${f.get("email")})`);
    location.href = `mailto:${to}?subject=${subject}&body=${body}`;
  });

  /* ---------------- Intro sequence ---------------- */
  const loader = $(".loader"), loaderText = $("#loaderText");
  loaderText.innerHTML = [...cv.initials].map((ch, i) => `<span style="animation-delay:${i * 120}ms">${esc(ch)}</span>`).join("");
  document.body.classList.add("loading");
  const start = () => {
    loader.classList.add("done");
    document.body.classList.remove("loading");
    document.body.classList.add("ready");
    $("#heroName").classList.add("in");
    $$(".hero .reveal").forEach((el, i) => setTimeout(() => el.classList.add("in"), 300 + i * 150));
    observeAll();
    renderTimeline("experience", false);
    moveInk($(".tab.active"));
    typeLoop();
    onScroll();
  };
  if (reduce) start(); else setTimeout(start, 1300);
})();

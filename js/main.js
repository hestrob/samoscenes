/* SAMOSCENES — film behaviors */
(() => {
  "use strict";

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Film leader countdown (3..2..1 then open) ---------- */
  const leader = document.getElementById("leader");
  const leaderNum = document.getElementById("leaderNum");
  const leaderSweep = document.getElementById("leaderSweep");

  if (prefersReduced || sessionStorage.getItem("samoscenes-seen")) {
    leader.classList.add("is-done");
  } else {
    document.body.style.overflow = "hidden";
    const PER = 600; // ms per number
    let n = 3;
    const start = performance.now();
    const tick = (now) => {
      const elapsed = now - start;
      const idx = Math.min(2, Math.floor(elapsed / PER));
      const current = 3 - idx;
      if (current !== n) { n = current; leaderNum.textContent = n; }
      const frac = (elapsed % PER) / PER;
      leaderSweep.style.setProperty("--sweep", `${frac * 360}deg`);
      if (elapsed < PER * 3) {
        requestAnimationFrame(tick);
      } else {
        leader.classList.add("is-done");
        document.body.style.overflow = "";
        sessionStorage.setItem("samoscenes-seen", "1");
      }
    };
    requestAnimationFrame(tick);
  }

  /* ---------- Timecode tied to scroll (24fps film) ---------- */
  const timecode = document.getElementById("timecode");
  const reelProgress = document.getElementById("reelProgress");
  const pad = (v) => String(v).padStart(2, "0");

  const renderScroll = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const p = max > 0 ? Math.min(1, window.scrollY / max) : 0;

    // pretend the page is a 4½-minute short film
    const totalFrames = Math.round(p * 4.5 * 60 * 24);
    const f = totalFrames % 24;
    const totalSec = Math.floor(totalFrames / 24);
    const s = totalSec % 60;
    const m = Math.floor(totalSec / 60) % 60;
    timecode.textContent = `00:${pad(m)}:${pad(s)}:${pad(f)}`;

    reelProgress.style.width = `${p * 100}%`;
  };
  window.addEventListener("scroll", renderScroll, { passive: true });
  renderScroll();

  /* ---------- Active scene marker in reel nav ---------- */
  const markers = [...document.querySelectorAll(".marker")];
  const scenes = [...document.querySelectorAll("[data-scene]")].filter((el) => el.tagName === "SECTION");
  const sceneObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const name = entry.target.dataset.scene;
        markers.forEach((mk) => mk.classList.toggle("is-active", mk.dataset.scene === name));
      });
    },
    { rootMargin: "-40% 0px -55% 0px" }
  );
  scenes.forEach((s) => sceneObserver.observe(s));

  /* ---------- Reveal on scroll ---------- */
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal").forEach((el, i) => {
    el.style.transitionDelay = `${(i % 4) * 70}ms`;
    revealObserver.observe(el);
  });

  /* ---------- Marquee: duplicate content for seamless loop ---------- */
  const marquee = document.getElementById("marqueeInner");
  if (marquee) marquee.innerHTML += marquee.innerHTML;

  /* ---------- Call sheet number = today's date ---------- */
  const sheetNo = document.getElementById("sheetNo");
  if (sheetNo) {
    const d = new Date();
    sheetNo.textContent = `${pad(d.getMonth() + 1)}${pad(d.getDate())}`;
  }

  /* ---------- Call sheet submit -> mailto ---------- */
  const form = document.getElementById("callsheet");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const subject = `Production inquiry — ${data.get("type") || "New project"}`;
    const body = [
      `Name: ${data.get("name")}`,
      `Email: ${data.get("email")}`,
      `Production type: ${data.get("type")}`,
      "",
      "The story:",
      data.get("story") || "(to be discussed)",
    ].join("\n");
    form.classList.add("is-sent");
    setTimeout(() => form.classList.remove("is-sent"), 600);
    window.location.href = `mailto:samoscenes@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
})();

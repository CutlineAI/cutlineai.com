const WAVE=[0.01, 0.01, 0.01, 0.0, 0.01, 0.01, 0.01, 0.01, 0.03, 0.03, 0.02, 0.02, 0.02, 0.11, 0.9, 0.66, 0.53, 0.88, 0.03, 0.01, 0.1, 0.63, 0.72, 0.58, 0.57, 0.52, 0.9, 0.65, 0.82, 0.25, 0.46, 0.22, 0.23, 0.06, 0.01, 0.01, 0.72, 0.57, 0.18, 0.11, 0.13, 0.05, 0.0, 0.0, 0.01, 0.01, 0.01, 0.01, 0.01, 0.02, 0.02, 0.76, 0.52, 0.52, 0.61, 0.22, 0.19, 0.12, 0.26, 0.18, 0.15, 0.21, 0.24, 0.08, 0.22, 0.18, 0.14, 0.27, 0.16, 0.16, 0.05, 0.03, 0.19, 0.19, 0.13, 0.29, 0.19, 0.26, 0.23, 0.14, 0.16, 0.42, 1.0, 0.33, 0.44, 0.05, 0.04, 0.09, 0.07, 0.03, 0.03, 0.01, 0.01, 0.03, 0.51, 0.13, 0.01, 0.02, 0.0, 0.01, 0.0, 0.01, 0.0, 0.11, 0.25, 0.47, 0.46, 0.34, 0.29, 0.27, 0.3, 0.07, 0.04, 0.5, 0.33, 0.45, 0.3, 0.25, 0.22, 0.17, 0.14, 0.06, 0.14, 0.25, 0.18, 0.28, 0.22, 0.12, 0.54, 0.35, 0.15, 0.17, 0.25, 0.25, 0.44, 0.23, 0.24, 0.33, 0.17, 0.17, 0.32, 0.25, 0.16, 0.18, 0.37, 0.2, 0.6, 0.56, 0.23, 0.37, 0.52, 0.22, 0.38, 0.24, 0.37, 0.23, 0.08, 0.01, 0.17, 0.2, 0.22, 0.16, 0.12, 0.03, 0.0, 0.0, 0.0, 0.01, 0.47, 0.31, 0.4, 0.4, 0.25, 0.2, 0.36, 0.13, 0.27, 0.17, 0.19, 0.22, 0.27, 0.18, 0.28, 0.16, 0.24, 0.13, 0.29, 0.35, 0.25, 0.37, 0.12, 0.09, 0.17, 0.23, 0.21, 0.19, 0.17, 0.21, 0.22, 0.11];

/* Cutline home v5. No libraries.
   1. The editing window plays four example edits on one timeline (click a request, or Undo).
   2. The big filmstrip closes its gap as you scroll.
   3. Films that only play on screen, and reveals.
   Add ?still to the address for a calm page with no motion (used for pictures). */
(() => {
  const root = document.documentElement;
  const still = /[?&]still\b/.test(location.search) || matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!still) root.classList.add("anim");
  const $ = (id) => document.getElementById(id);
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const NS = "http://www.w3.org/2000/svg";

  /* ---------- waveforms (decorative) ---------- */
  const bars = (vals, h = 100) => vals.map((v, i) => { const a = Math.max(3, v * h * .86); return `M${i} ${(h - a) / 2}h.62v${a}h-.62z`; }).join("");
  function wave(vals) { const s = document.createElementNS(NS, "svg"); s.setAttribute("viewBox", `0 0 ${vals.length} 100`); s.setAttribute("preserveAspectRatio", "none"); s.innerHTML = `<path class="pk" d="${bars(vals)}"/>`; return s; }
  // n bars cut from the real recording, smoothed between samples so it reads as a waveform, not dashes
  const slice = (from, n) => Array.from({ length: n }, (_, i) => { const p = from + i * .5, a = WAVE[Math.floor(p) % WAVE.length], b = WAVE[(Math.floor(p) + 1) % WAVE.length], v = a + (b - a) * (p % 1); return Math.max(.05, v * (.78 + .22 * Math.abs(Math.sin(i * 2.3)))); });

  /* ---------- 1. the editing window ---------- */
  const DUR = 40, FPS = 25, pct = (s) => s / DUR * 100 + "%";
  const wait = (ms) => new Promise((r) => setTimeout(r, still ? 0 : ms));
  const tc = (s) => { const f = Math.round(s * FPS); return "00:00:" + String(Math.floor(f / FPS)).padStart(2, "0") + ":" + String(f % FPS).padStart(2, "0"); };
  // each shot: file name in the project, how many seconds of it the sprite covers
  const SHOTS = { red: { name: "A001_C002.mov", len: 9 }, dune: { name: "A001_C004.mov", len: 13 }, pink: { name: "A001_C007.mov", len: 6.8 }, blue: { name: "A002_C001.mov", len: 11.2 } };
  const lanes = { V1: $("V1"), A1: $("A1"), A2: $("A2") };
  let clips = [], t = 0, playing = !still, running = 0, seed = 0, pps = 20, tileW = 80;

  for (let s = 0; s < DUR; s += 2) { const b = document.createElement("b"); b.style.left = pct(s); if (s % 10 === 0) { b.className = "t"; b.innerHTML = `<i>${tc(s).slice(3, 8)}</i>`; } $("ruler").append(b); }
  const music = document.createElement("div"); music.className = "clip"; music.style.cssText = "left:0;width:100%";
  // a track rather than a pattern: phrases at different levels, hits that die away, and no two bars alike (same every visit)
  const TUNE = [.5, .62, .74, .66, .98, 1, .9, 1, .52, .4, .84, .96, 1, .88, 1, .68];
  let rs = 20; const rnd = () => (rs = rs * 16807 % 2147483647) / 2147483647;
  music.append(wave(Array.from({ length: 300 }, (_, i) => { const p = i / 300 * TUNE.length, k = Math.floor(p), lvl = TUNE[k] + ((TUNE[k + 1] ?? .2) - TUNE[k]) * Math.max(0, p % 1 - .75) * 4, beat = i % 6.5; return Math.max(.06, lvl * ((beat < 1 ? 1.1 : .92 - beat * .07) * (.5 + .5 * rnd()))); }))); lanes.A2.prepend(music);

  function measure() { pps = lanes.V1.clientWidth / DUR || 20; tileW = (lanes.V1.clientHeight - 2) * 16 / 9; }
  // a picture clip is a row of whole frames, each one a different moment of its source
  function tiles(c) {
    const w = (c.e - c.s) * pps, n = Math.max(1, Math.ceil(w / tileW)), box = c.el.querySelector(".tiles"), len = SHOTS[c.shot].len;
    box.textContent = "";
    for (let k = 0; k < n; k++) {
      const i = document.createElement("i"), at = clamp((c.si + k * tileW / pps) / len), f = Math.min(9, Math.floor(at * 10));
      i.style.cssText = `width:${tileW}px;background-image:url(/home5/media/${c.shot}-strip.jpg);background-position:${f / 9 * 100}% 0`; box.append(i);
    }
  }
  const put = (c) => { c.el.style.left = pct(c.s); c.el.style.width = pct(c.e - c.s); };
  function make(track, shot, s, e, si = 0) {
    const el = document.createElement("div"); el.className = "clip";
    if (track === "V1") { el.innerHTML = `<span class="nm">${SHOTS[shot].name}</span><div class="tiles"></div>`; }
    else el.append(wave(slice((seed += 37) % 120, Math.max(10, Math.round((e - s) * pps / 3)))));
    const c = { el, track, shot, s, e, si }; lanes[track].append(el); clips.push(c); put(c); if (track === "V1") tiles(c); return c;
  }
  const both = (shot, s, e, si = 0) => [make("V1", shot, s, e, si), make("A1", shot, s, e, si)];
  // the volume line is as long as the music clip; only the flat line is ever shortened (the ducked one is drawn at full length)
  const fit = () => { music.style.width = $("rubber").style.width = pct(Math.max(...clips.filter((c) => c.track === "V1").map((c) => c.e))); };
  const line = (d, hot) => { $("rubber").firstElementChild.setAttribute("d", d); $("rubber").classList.toggle("hot", !!hot); };
  const clear = () => { clips.forEach((c) => c.el.remove()); clips = []; seed = 0; line("M0 30H400"); $("over").querySelectorAll(".mark,.flag").forEach((m) => m.remove()); };
  const add = (cls, s) => { const i = document.createElement("i"); i.className = cls; i.style.left = pct(s); $("over").append(i); };
  const shift = (after, by) => { clips.forEach((c) => { if (c.s >= after) { c.s += by; c.e += by; put(c); } }); fit(); };
  const base = () => { both("red", 0, 9); both("dune", 9, 22); both("pink", 22, 28.8); both("blue", 28.8, 40); };

  const EDITS = {
    cut: { ask: "Cut 0:12 to 0:18 and close the gap", done: "Done. 6 seconds gone, and the audio is still in sync.", at: 8, before: base,
      async run(ok) {
        clips.filter((c) => c.shot === "dune").forEach((c) => c.el.remove()); clips = clips.filter((c) => c.shot !== "dune");
        both("dune", 9, 12, 0); const mid = both("dune", 12, 18, 3); both("dune", 18, 22, 9);
        await wait(250); if (!ok()) return; mid.forEach((c) => c.el.classList.add("out")); await wait(900); if (!ok()) return;
        mid.forEach((c) => c.el.classList.add("gone")); await wait(320); if (!ok()) return;
        mid.forEach((c) => c.el.remove()); clips = clips.filter((c) => !mid.includes(c)); shift(18, -6); await wait(480); if (ok()) add("mark", 12);
      } },
    gaps: { ask: "Remove every gap in this sequence", done: "Done. 3 gaps closed, 5 seconds shorter.", at: 5,
      before() { both("red", 0, 8); both("dune", 10, 19); both("pink", 20.5, 27.3); both("blue", 28.8, 40); },
      async run(ok) { for (const [g, by, m] of [[10, -2, 8], [18.5, -1.5, 17], [25, -1.5, 23.8]]) { shift(g, by); await wait(480); if (!ok()) return; add("mark", m); await wait(160); if (!ok()) return; } } },
    duck: { ask: "Duck the music under the speech", done: "Done. Music is 12 dB lower under both speakers, with short ramps.", at: 2, before: base,
      async run(ok) { await wait(300); if (ok()) line("M0 72H136L144 30H216L224 72H346L354 30H400", true); await wait(300); } },
    markers: { ask: "Add a marker at every cut", done: "Done. 3 markers added.", at: 0, before: base,
      async run(ok) { for (const s of [9, 22, 28.8]) { add("flag", s); await wait(260); if (!ok()) return; } } },
  };

  const log = $("log"), say = (cls, text) => { const p = document.createElement("p"); p.className = cls; p.textContent = text; log.append(p); return p; };
  async function go(id) {
    const me = ++running, ok = () => me === running, E = EDITS[id];
    document.querySelectorAll("[data-ask]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.ask === id));
    clear(); E.before(); fit(); t = E.at; draw(); log.textContent = "";
    await wait(500); if (!ok()) return; say("you", E.ask);
    await wait(650); if (!ok()) return; const w = say("work", "Editing the timeline…");
    await wait(350); if (!ok()) return; await E.run(ok); if (!ok()) return; w.remove(); say("it", E.done);
    const u = document.createElement("button"); u.type = "button"; u.textContent = "Undo last change"; log.append(u);
    u.onclick = () => { running++; clear(); E.before(); fit(); u.remove(); say("it", "Undone. Everything is back where it was."); };
  }
  document.querySelectorAll("[data-ask]").forEach((b) => b.addEventListener("click", () => go(b.dataset.ask)));

  // playback: the picture follows the playhead
  const vids = [...document.querySelectorAll("#monitor video")];
  let shown = "", last = 0, inView = true;
  function draw() {
    const end = Math.max(1, ...clips.filter((c) => c.track === "V1").map((c) => c.e)); if (t >= end) t = 0;
    $("head").style.left = pct(t); $("tc").textContent = tc(t);
    const c = clips.find((c) => c.track === "V1" && t >= c.s && t < c.e), shot = c ? c.shot : "none";
    if (shot !== shown) { shown = shot; vids.forEach((v) => { const on = v.dataset.shot === shot; v.classList.toggle("on", on); if (on && playing && inView) v.play().catch(() => {}); else v.pause(); }); }
  }
  function tick(now) { const d = Math.min(.1, (now - last) / 1000); last = now; if (playing && inView && !document.hidden) { t += d * 1.6; draw(); } requestAnimationFrame(tick); }
  const play = $("play");
  function setPlay(on) { playing = on; play.setAttribute("aria-pressed", on); play.setAttribute("aria-label", on ? "Pause the demonstration" : "Play the demonstration"); shown = ""; draw(); }
  play.addEventListener("click", () => setPlay(!playing));
  new IntersectionObserver(([e]) => { inView = e.isIntersecting; shown = ""; draw(); }).observe($("suite"));
  addEventListener("resize", () => { measure(); clips.forEach((c) => c.track === "V1" && tiles(c)); });

  measure(); play.setAttribute("aria-pressed", playing);
  go("cut").then(() => { if (still) { t = 11.2; setPlay(false); } });
  if (!still) requestAnimationFrame((n) => { last = n; tick(n); });

  /* ---------- 2. the big filmstrip ---------- */
  const sig = $("sig"), film = $("film");
  document.querySelectorAll(".fc").forEach((fc) => fc.querySelector(".au").append(wave(slice(+fc.dataset.w, 150))));
  if (!still && sig && film) {
    sig.classList.add("live");
    const ease = (x) => x * x * (3 - 2 * x);
    let queued = false;
    const update = () => {
      queued = false;
      const span = sig.offsetHeight - document.documentElement.clientHeight, p = clamp(-sig.getBoundingClientRect().top / span);
      film.style.setProperty("--m", ease(clamp((p - .08) / .14)).toFixed(3));  // marked red
      film.style.setProperty("--l", ease(clamp((p - .3) / .22)).toFixed(3));   // lifts out
      film.style.setProperty("--c", ease(clamp((p - .55) / .3)).toFixed(3));   // the clips slide together
      sig.classList.toggle("done", p > .9);
    };
    const queue = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
    addEventListener("scroll", queue, { passive: true }); addEventListener("resize", queue); update();
  }

  /* ---------- the update notice: counts down to the release. Says it is out only once golive.py adds data-out="1" ---------- */
  const soon = $("soon"), soonT = $("soon-t");
  if (soon && soonT) {
    const at = Date.parse(soon.dataset.at), two = (n) => String(n).padStart(2, "0");
    let timer = 0;
    const tick = () => {
      const left = Math.floor((at - Date.now()) / 1000);
      if (!(left > 0)) { soonT.textContent = soon.dataset.out === "1" ? "is out now" : "arrives very soon"; clearInterval(timer); return; }
      const d = Math.floor(left / 86400), h = Math.floor(left % 86400 / 3600), m = Math.floor(left % 3600 / 60), sec = left % 60;
      soonT.textContent = "arrives in " + (d ? d + (d === 1 ? " day " : " days ") : "") + two(h) + "h " + two(m) + "m " + two(sec) + "s";
    };
    if (!isNaN(at)) { tick(); timer = setInterval(tick, 1000); }
  }

  /* ---------- 3. loops and reveals ---------- */
  if (!still) {
    const io = new IntersectionObserver((es) => es.forEach((e) => { const v = e.target; if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }), { rootMargin: "120px" });
    document.querySelectorAll("video[data-lazy]").forEach((v) => io.observe(v));
    const rv = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); rv.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll(".rv").forEach((el) => rv.observe(el));
  }
})();

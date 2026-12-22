/* The Windows waiting list box. Only in the build when the switch is on. The store's address and the bot check's
   public site key come from this script tag (data-store, data-key).
   Boxes are <div class="cw-box">; without JavaScript nothing shows, so nothing typed can be lost. */
(() => {
  const STORE = document.currentScript.dataset.store, KEY = document.currentScript.dataset.key;
  const el = (html) => { const t = document.createElement("template"); t.innerHTML = html.trim(); return t.content.firstChild; };

  /* Cloudflare Turnstile, the bot check, as in signup.js. Loaded only when someone uses the box. */
  let api = null;
  function turnstileApi() {
    if (!api) api = new Promise((yes, no) => {
      if (window.turnstile) return yes(window.turnstile);
      const src = "https://challenges.cloudflare.com/turnstile/v0/api.js";
      let s = document.querySelector(`script[src^="${src}"]`);
      if (!s) { s = document.createElement("script"); s.src = src + "?render=explicit"; document.head.appendChild(s); }
      s.addEventListener("load", () => yes(window.turnstile));
      s.addEventListener("error", () => { api = null; s.remove(); no(new Error("blocked")); });
    });
    return api;
  }

  /* One check per box. A pass works once and lasts 5 minutes, so reset() after any send that failed. */
  function checker(form) {
    let token = "", id = null, started = null;
    const waiting = [];
    const give = t => { token = t; waiting.splice(0).forEach(f => f(t)); };
    const start = () => started || (started = turnstileApi().then(ts => {
      const slot = form.querySelector(".cw-check");
      if (!slot.isConnected) return;
      id = ts.render(slot, {
        sitekey: KEY, theme: "dark", appearance: "interaction-only", size: slot.clientWidth >= 300 ? "flexible" : "compact",
        callback: give, "expired-callback": () => { token = ""; }, "error-callback": () => { give(""); return true; }
      });
    }).catch(() => { started = null; give(""); }));
    return {
      start,
      pass() { start(); return token ? Promise.resolve(token) : new Promise(res => { waiting.push(res); setTimeout(() => res(token), 15000); }); },
      reset() { token = ""; if (id !== null) window.turnstile.reset(id); },
      remove() { if (id !== null) window.turnstile.remove(id); id = null; }
    };
  }

  const DONE = "Done. We’ll write when it’s out.";
  const FAILED = "That didn’t go through. Your email is still here. Try again in a few minutes.";

  async function send(form, words, token) {
    const data = {
      email: form.elements.email.value.trim(), form: "windows", words,
      page: location.pathname, hp: form.elements.hp.value, check: token
    };
    const stop = new AbortController(), timer = setTimeout(() => stop.abort(), 12000);
    try {
      const r = await fetch(STORE, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data), credentials: "omit", signal: stop.signal });
      const j = await r.json().catch(() => ({}));
      if (r.ok && j.ok === true) return "";
      if (j.error === "email") return "Check the email address and try again.";
      if (j.error === "check") return "The bot check didn’t pass. Press the button again.";
      if (r.status === 429) return "Too many tries. Wait a minute, then try again.";
      return FAILED;
    } catch (e) { return FAILED; }
    finally { clearTimeout(timer); }
  }

  document.querySelectorAll(".cw-box").forEach((box, i) => {
    const form = el(`<form class="cw-card" aria-labelledby="cw-title-${i}">
      <p class="cw-title" id="cw-title-${i}" data-word>Cutline for Windows</p>
      <p data-word>It isn’t out yet. Leave your email and we’ll write when it is.</p>
      <div class="cw-row">
        <input name="email" type="email" autocomplete="email" maxlength="254" required placeholder="your email" aria-label="your email">
        <button type="submit" data-word>Tell me</button>
      </div>
      <div class="cw-check"></div>
      <div class="cw-hp" aria-hidden="true"><label>Leave this empty<input name="hp" type="text" tabindex="-1" autocomplete="off"></label></div>
      <p class="cw-err" role="alert" hidden></p>
      <p class="cw-small" data-word>We use your email only for this. Reply stop any time.</p>
    </form>`);
    box.appendChild(form);
    const btn = form.querySelector("button"), err = form.querySelector(".cw-err"), check = checker(form);
    const words = [...form.querySelectorAll("[data-word]")].map(x => x.textContent.trim()).join(" | ");  // read before the button says Sending
    const fail = said => { btn.disabled = false; btn.textContent = "Tell me"; err.textContent = said; err.hidden = false; };
    form.addEventListener("focusin", () => check.start());
    form.addEventListener("submit", async e => {
      e.preventDefault();
      if (btn.disabled) return;
      err.hidden = true; btn.disabled = true; btn.textContent = "Sending…";
      const token = await check.pass();
      if (!token) {
        check.reset();
        return fail(window.turnstile ? "The bot check didn’t pass. Press the button again, and tick the check if one shows." : "The bot check didn’t load. Check your connection or ad blocker, then press again.");
      }
      const said = await send(form, words, token).catch(() => FAILED);
      if (said) { check.reset(); return fail(said); }
      check.remove();
      form.replaceWith(el(`<p class="cw-card cw-done" role="status" tabindex="-1">${DONE}</p>`));
      box.querySelector(".cw-done").focus({ preventScroll: true });
    });
  });
})();

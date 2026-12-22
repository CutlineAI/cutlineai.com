/* Email sign-up: a gate in front of each free download, and a sign-up box beside tools and on the home page.
   Plain JS. The store's address comes from this script tag (data-store). Boxes are <div class="cl-forms">. */
(() => {
  const STORE = document.currentScript.dataset.store, KEY = document.currentScript.dataset.key;
  const PRIVACY = new URL("../legal/privacy.html", document.currentScript.src).href;
  const has = k => { try { return localStorage.getItem("cutline-" + k) === "1"; } catch (e) { return false; } };
  const keep = k => { try { localStorage.setItem("cutline-" + k, "1"); } catch (e) {} };
  const el = (html) => { const t = document.createElement("template"); t.innerHTML = html.trim(); return t.content.firstChild; };
  let n = 0, api = null;

  /* Cloudflare Turnstile, the bot check. Loaded only when someone uses a form. */
  function turnstileApi() {
    if (!api) api = new Promise((yes, no) => {
      if (window.turnstile) return yes(window.turnstile);
      const s = document.createElement("script");
      s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      s.onload = () => yes(window.turnstile);
      s.onerror = () => { api = null; s.remove(); no(new Error("blocked")); };
      document.head.appendChild(s);
    });
    return api;
  }

  /* One check per form. A pass works once, so reset() after any send that failed. */
  function checker(form) {
    let token = "", id = null, started = null;
    const waiting = [];
    const give = t => { token = t; waiting.splice(0).forEach(f => f(t)); };
    const start = () => started || (started = turnstileApi().then(ts => {
      const slot = form.querySelector(".cl-check");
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

  function fields(boxWords) {
    n += 1;
    return `<div class="cl-row">
      <label class="cl-field"><span>Name</span><input name="name" type="text" autocomplete="name" maxlength="80" required></label>
      <label class="cl-field"><span>Email</span><input name="email" type="email" autocomplete="email" maxlength="254" required></label>
    </div>
    ${boxWords ? `<label class="cl-tick"><input name="marketing" type="checkbox"><span data-word>${boxWords}</span></label>` : ""}
    <div class="cl-hp" aria-hidden="true"><label>Leave this empty<input name="hp" type="text" tabindex="-1" autocomplete="off"></label></div>
    <div class="cl-check"></div>
    <p class="cl-err" role="alert" hidden></p>`;
  }

  const BUSY = "Our list isn’t saving right now, so nothing was sent. What you typed is still here. Try again in a few minutes.";

  async function send(form, id, check) {
    const data = {
      check,
      name: form.elements.name.value.trim(), email: form.elements.email.value.trim(), form: id,
      marketing: form.elements.marketing ? form.elements.marketing.checked : true, hp: form.elements.hp.value, page: location.pathname,
      words: [...form.querySelectorAll("[data-word]")].map(x => x.textContent.trim()).join(" | ")
    };
    const stop = new AbortController(), timer = setTimeout(() => stop.abort(), 12000);
    try {
      const r = await fetch(STORE, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data), credentials: "omit", signal: stop.signal });
      const j = await r.json().catch(() => ({}));
      if (r.ok && j.ok === true) return "";
      if (j.error === "email") return "Check the email address and try again.";
      if (j.error === "name") return "Add your name and try again.";
      if (j.error === "check") return "The bot check didn’t pass. Press the button again.";
      if (r.status === 429) return "Too many tries. Wait a minute, then try again.";
      return BUSY;
    } catch (e) { return BUSY; }
    finally { clearTimeout(timer); }
  }

  function wire(form, id, done) {
    const err = form.querySelector(".cl-err"), btn = form.querySelector("button[type=submit]");
    const check = checker(form);
    const fail = said => { err.textContent = said; err.hidden = false; };
    form.addEventListener("focusin", () => check.start());
    form.addEventListener("submit", async e => {
      e.preventDefault();
      if (btn.disabled) return;
      if (!form.elements.name.value.trim()) { form.elements.name.value = ""; form.reportValidity(); return; }
      err.hidden = true; btn.disabled = true;
      const token = await check.pass();
      if (!token) {
        btn.disabled = false; check.reset();
        return fail(window.turnstile ? "The bot check didn’t pass. Press the button again, and tick the check if one shows." : "The bot check didn’t load. Check your connection or ad blocker, then press again.");
      }
      const said = await send(form, id, token);
      btn.disabled = false;
      if (said) { check.reset(); return fail(said); }
      check.remove();
      if (!form.elements.marketing || form.elements.marketing.checked) keep("joined");
      done();
    });
    return check;
  }

  /* A sign-up box on the page. It is only for email, so pressing its button is the yes (no tick box). */
  function join(box) {
    const home = box.dataset.form === "home" || box.dataset.form.indexOf("guide-") === 0;
    if (has("joined")) { if (home) box.closest("section").hidden = true; return; }
    const form = el(`<form class="cl-card cl-join">
      <h2 data-word>${home ? "Get the next free tool by email" : "New free tools, by email"}</h2>
      <p data-word>We’ll email you when a new free tool comes out, and now and then Cutline news and offers. ${home ? "You can stop any time." : "You can stop any time, and carry on using this one either way."}</p>
      ${fields("")}
      <button type="submit" class="cl-btn" data-word>Send me Cutline news and offers</button>
      <p class="cl-small"><a href="${PRIVACY}">Privacy policy</a></p>
    </form>`);
    box.appendChild(form);
    wire(form, box.dataset.form, () => {
      form.replaceWith(el('<p class="cl-card cl-done" role="status">You’re signed up.</p>'));
    });
  }

  /* A download: the first press of any matching button asks for name and email, then hands over the same button. */
  function gate(box) {
    const wanted = box.dataset.gate, thing = box.dataset.thing, id = box.dataset.form;
    if (box.dataset.all) allExpressions();
    document.addEventListener("click", e => {
      const b = e.target.closest && e.target.closest(wanted);
      if (!b || has("signed")) return;
      e.preventDefault(); e.stopImmediatePropagation();
      ask(b, thing, id);
    }, true);
  }

  function ask(b, thing, id) {
    const label = b.textContent.trim();
    const d = el(`<dialog class="cl-dialog" aria-labelledby="cl-title-${n}">
      <form class="cl-card">
        <button type="button" class="cl-x" aria-label="Close">×</button>
        <h2 id="cl-title-${n}">Get ${thing}</h2>
        <p data-word>Your name and email, and it’s yours, here on this page. It’s free.</p>
        ${fields("Email me Cutline news and offers. You can stop any time.")}
        <button type="submit" class="cl-btn">Continue</button>
        <p class="cl-small" data-word>We keep your name and email so we know who has our free things.</p>
        <p class="cl-small"><a href="${PRIVACY}" target="_blank">Privacy policy</a></p>
      </form></dialog>`);
    document.body.appendChild(d);
    d.querySelector(".cl-x").addEventListener("click", () => d.close());
    const form = d.querySelector("form");
    const check = wire(form, id, () => {
      keep("signed");
      const go = el('<div class="cl-card"><h2>Thanks. Here it is.</h2><button type="button" class="cl-btn"></button></div>');
      const g = go.querySelector("button");
      g.textContent = label;
      g.addEventListener("click", () => { d.close(); b.click(); });
      form.replaceWith(go);
      g.focus();
    });
    d.addEventListener("close", () => { check.remove(); d.remove(); });
    d.showModal();
    form.elements.name.focus();
  }

  /* The expressions page has no file of its own, so make one from what is on the page. */
  function allExpressions() {
    const tool = document.getElementById("ex-tool");
    if (!tool || !window.CutlineTools) return;
    const btn = el('<p><button type="button" class="tool-btn main" id="cl-ex-all">Download all of them</button></p>');
    const after = tool.querySelector(".tool-help");
    tool.insertBefore(btn, after ? after.nextSibling : tool.firstChild);
    btn.firstChild.addEventListener("click", () => {
      const text = [...tool.querySelectorAll(".ex")].map(x => [
        x.querySelector("h3").textContent.trim(),
        ...[...x.querySelectorAll("p:not([class])")].map(p => p.textContent.trim()),
        (x.querySelector(".ex-on") || { textContent: "" }).textContent.trim(),
        "", x.querySelector(".ex-code").textContent.replace(/\s+$/, "")
      ].join("\n")).join("\n\n----\n\n");
      window.CutlineTools.download("after-effects-expressions.txt", "After Effects expressions, from cutlineai.com\n\n" + text + "\n", "text/plain");
    });
  }

  document.querySelectorAll(".cl-forms").forEach(box => (box.dataset.kind === "gate" ? gate : join)(box));
})();

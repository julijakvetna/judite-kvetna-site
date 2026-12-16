(() => {
  const FORM = "/#request";
  const TYPEFORM = "https://form.typeform.com/to/gxqm5raH";
  const fallback = {
    en: `I don't have that in the information on this site. You can ask through the request form: ${FORM} and ${TYPEFORM}.`,
    ru: `Этого нет в информации на сайте. Можно отправить запрос через форму: ${FORM} и ${TYPEFORM}.`,
    lv: `Šīs informācijas vietnē nav. Varat nosūtīt pieprasījumu formā: ${FORM} vai ${TYPEFORM}.`
  };

  const style = document.createElement("style");
  style.textContent = `
.faq-chat{position:fixed;z-index:15;right:20px;bottom:calc(20px + env(safe-area-inset-bottom));font-family:Arial,Helvetica,sans-serif;color:var(--ink)}
.faq-chat.is-away{display:none}
.faq-launch{width:56px;height:56px;display:grid;place-items:center;border:0;border-radius:50%;background:var(--accent);color:#fff;cursor:pointer;box-shadow:0 8px 22px rgb(22 60 255 / 28%)}
.faq-launch:hover,.faq-send:hover{background:#0927c5}
.faq-chat button:focus-visible,.faq-chat textarea:focus-visible{outline:2px solid var(--ink);outline-offset:3px}
.faq-panel{position:absolute;right:0;bottom:68px;display:flex;flex-direction:column;width:min(360px,calc(100vw - 40px));height:min(480px,calc(100dvh - 180px));background:var(--paper);border:1px solid var(--line);border-radius:18px;box-shadow:0 16px 40px rgb(21 21 21 / 14%);overflow:hidden}
.faq-head{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 14px 12px;background:#fff;border-bottom:1px solid var(--line)}
.faq-kicker{display:block;font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--accent)}
.faq-head strong{font-family:var(--serif);font-size:22px;font-weight:400;letter-spacing:-.4px}
.faq-close{width:40px;height:40px;border:0;background:transparent;color:var(--accent);font-size:28px;line-height:1;cursor:pointer}
.faq-log{flex:1;overflow:auto;display:flex;flex-direction:column;gap:10px;padding:14px;overscroll-behavior:contain}
.faq-msg{max-width:88%;margin:0;padding:10px 12px;font-size:15px;line-height:1.5;white-space:pre-wrap;overflow-wrap:anywhere}
.faq-msg.is-user{align-self:flex-end;background:var(--accent);color:#fff;border-radius:14px 14px 4px 14px}
.faq-msg.is-bot{align-self:flex-start;background:#fff;border:1px solid var(--line);border-radius:14px 14px 14px 4px}
.faq-msg.is-pending{color:var(--muted)}
.faq-msg.is-error{color:#9a2929}
.faq-msg a{color:var(--accent);text-decoration:underline;text-underline-offset:2px}
.faq-msg.is-user a,.faq-msg.is-user a:hover{color:#fff}
.faq-form{display:flex;gap:8px;align-items:flex-end;padding:12px;background:#fff;border-top:1px solid var(--line)}
.faq-chat textarea{flex:1;width:auto;min-width:0;min-height:46px;max-height:120px;resize:none;border:1px solid var(--line);border-radius:10px;background:var(--paper);padding:10px 12px;font-size:16px;line-height:1.4}
.faq-send{min-height:46px;padding:0 14px;border:0;border-radius:10px;background:var(--accent);color:#fff;font-size:13px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;cursor:pointer}
.faq-send:disabled{opacity:.65;cursor:wait}
@media(max-width:900px){
 .faq-chat.is-open .faq-launch{display:none}
 .faq-panel{position:fixed;left:0;right:0;bottom:0;width:100%;height:min(78dvh,calc(100dvh - 88px));border-radius:18px 18px 0 0;border-left:0;border-right:0;border-bottom:0}
 .faq-form{padding-bottom:calc(12px + env(safe-area-inset-bottom))}
}
@media(prefers-reduced-motion:reduce){.faq-chat,.faq-chat *{transition:none!important}}
`;
  document.head.append(style);

  const root = document.createElement("div");
  root.className = "faq-chat";
  root.innerHTML = `
<button class="faq-launch" type="button" aria-expanded="false" aria-controls="faq-panel" aria-label="Open FAQ chat">
  <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path fill="currentColor" d="M5 4.5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H9.2L5 20.2V6.5a2 2 0 0 1 2-2z"/></svg>
</button>
<section id="faq-panel" class="faq-panel" role="dialog" aria-labelledby="faq-title" hidden>
  <div class="faq-head">
    <div><span class="faq-kicker">From this site</span><strong id="faq-title">FAQ</strong></div>
    <button class="faq-close" type="button" aria-label="Close chat">×</button>
  </div>
  <div class="faq-log" role="log" aria-live="polite" aria-relevant="additions"></div>
  <form class="faq-form">
    <label class="sr-only" for="faq-input">Your question</label>
    <textarea id="faq-input" rows="2" maxlength="500" required placeholder="Ask about lectures, workshops, consulting…" aria-label="Your question" enterkeyhint="send"></textarea>
    <button class="faq-send" type="submit">Send</button>
  </form>
</section>`;
  document.body.append(root);

  const launch = root.querySelector(".faq-launch");
  const panel = root.querySelector(".faq-panel");
  const closeButton = root.querySelector(".faq-close");
  const log = root.querySelector(".faq-log");
  const form = root.querySelector(".faq-form");
  const input = root.querySelector("#faq-input");
  const send = root.querySelector(".faq-send");
  const navigation = document.getElementById("navigation");
  const requestSection = document.getElementById("request");
  let open = false;
  let busy = false;

  function language(question) {
    if (/[а-яё]/i.test(question)) return "ru";
    if (/[āčēģīķļņšūž]/i.test(question)) return "lv";
    return "en";
  }

  function fill(node, text) {
    const re = /https?:\/\/[^\s<>"]+|\/#request\b/g;
    let last = 0;
    for (const match of String(text).matchAll(re)) {
      node.append(document.createTextNode(text.slice(last, match.index)));
      let raw = match[0];
      const href = raw.replace(/[.,);]+$/, "");
      const link = document.createElement("a");
      link.href = href;
      link.textContent = href;
      if (/^https?:/i.test(href)) {
        link.target = "_blank";
        link.rel = "noopener noreferrer";
      }
      node.append(link);
      if (href.length < raw.length) node.append(document.createTextNode(raw.slice(href.length)));
      last = match.index + raw.length;
    }
    node.append(document.createTextNode(text.slice(last)));
    log.scrollTop = log.scrollHeight;
  }

  function add(role, text) {
    const item = document.createElement("p");
    item.className = `faq-msg is-${role === "user" ? "user" : "bot"}`;
    fill(item, text);
    log.append(item);
    return item;
  }

  add("bot", "Ask about lectures, workshops, consulting, or how to get in touch. Answers use the text on this site.");

  function show() {
    if (root.classList.contains("is-away")) return;
    open = true;
    panel.hidden = false;
    root.classList.add("is-open");
    launch.setAttribute("aria-expanded", "true");
    launch.setAttribute("aria-label", "Close FAQ chat");
    input.focus();
  }

  function close(focus = true) {
    open = false;
    panel.hidden = true;
    root.classList.remove("is-open");
    launch.setAttribute("aria-expanded", "false");
    launch.setAttribute("aria-label", "Open FAQ chat");
    if (focus && !root.classList.contains("is-away")) launch.focus();
  }

  function place() {
    const wasAway = root.classList.contains("is-away");
    const menuOpen = navigation?.classList.contains("is-open");
    let formVisible = false;
    if (requestSection) {
      const rect = requestSection.getBoundingClientRect();
      formVisible = rect.bottom > 72 && rect.top < window.innerHeight - 4;
    }
    const away = Boolean(menuOpen || formVisible);
    const focusedInside = root.contains(document.activeElement);
    if (away && open) close(false);
    root.classList.toggle("is-away", away);
    if (away && !wasAway && focusedInside && requestSection) {
      requestSection.setAttribute("tabindex", "-1");
      requestSection.focus({ preventScroll: true });
    }
  }

  let frame = 0;
  function schedule() {
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      place();
    });
  }

  launch.addEventListener("click", () => (open ? close() : show()));
  closeButton.addEventListener("click", () => close());
  document.addEventListener("keydown", event => {
    if (!open || event.key !== "Escape") return;
    event.preventDefault();
    close();
  });
  panel.addEventListener("keydown", event => {
    if (!open || event.key !== "Tab") return;
    const items = [...panel.querySelectorAll("button, textarea")].filter(item => !item.disabled);
    const first = items[0];
    const last = items[items.length - 1];
    if (!first) return;
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });
  input.addEventListener("keydown", event => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      form.requestSubmit();
    }
  });

  form.addEventListener("submit", async event => {
    event.preventDefault();
    const question = input.value.trim();
    if (!question || busy) return;
    busy = true;
    send.disabled = true;
    add("user", question);
    input.value = "";
    const pending = add("bot", "…");
    pending.classList.add("is-pending");
    try {
      const response = await fetch("/api/faq", {
        method: "POST",
        headers: { "content-type": "application/json", accept: "application/json" },
        body: JSON.stringify({ question })
      });
      let payload = null;
      try { payload = await response.json(); } catch { payload = null; }
      pending.classList.remove("is-pending");
      pending.replaceChildren();
      if (response.ok && typeof payload?.answer === "string") fill(pending, payload.answer);
      else {
        pending.classList.add("is-error");
        const message = typeof payload?.error === "string" ? payload.error : fallback[language(question)];
        fill(pending, message);
      }
    } catch {
      pending.classList.remove("is-pending");
      pending.classList.add("is-error");
      pending.replaceChildren();
      fill(pending, fallback[language(question)]);
    } finally {
      busy = false;
      send.disabled = false;
      input.focus();
    }
  });

  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  window.addEventListener("hashchange", schedule);
  window.addEventListener("load", schedule);
  if (navigation) new MutationObserver(schedule).observe(navigation, { attributes: true, attributeFilter: ["class"] });
  if (requestSection && "ResizeObserver" in window) new ResizeObserver(schedule).observe(requestSection);
  place();
})();

(() => {
  "use strict";
  const script = document.currentScript;
  const id = script && script.dataset.measurementId;
  if (!id || !/^G-[A-Z0-9]+$/.test(id)) return;
  const key = "nc_analytics_consent_v1";
  const duration = 180 * 24 * 60 * 60;
  const disable = "ga-disable-" + id;
  let started = false;
  function read() {
    try {
      const item = JSON.parse(localStorage.getItem(key) || "null");
      if (item && item.expires > Date.now() && ["accept", "reject"].includes(item.choice)) return item.choice;
    } catch (_) {}
    return null;
  }
  function save(choice) {
    try {
      localStorage.setItem(key, JSON.stringify({ choice, expires: Date.now() + duration * 1000 }));
    } catch (_) {}
  }
  function clearAnalyticsCookies() {
    const names = document.cookie.split(";").map(c => c.trim().split("=")[0])
      .filter(n => n === "_ga" || n.startsWith("_ga_"));
    names.forEach(name => {
      const expiry = name + "=; Max-Age=0; Path=/";
      document.cookie = expiry;
      document.cookie = expiry + "; Domain=" + location.hostname;
    });
  }
  function start() {
    if (started) return;
    started = true;
    window[disable] = false;
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
    window.gtag("consent", "default", {
      analytics_storage: "granted",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied"
    });
    window.gtag("js", new Date());
    window.gtag("config", id, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      cookie_expires: duration,
      cookie_update: false
    });
    const tag = document.createElement("script");
    tag.async = true;
    tag.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(id);
    document.head.appendChild(tag);
  }
  function stop() {
    window[disable] = true;
    clearAnalyticsCookies();
    if (started) location.reload();
  }
  const style = document.createElement("style");
  style.textContent = [
    "#nc-consent[hidden]{display:none!important}",
    "#nc-consent{position:fixed;z-index:10000;bottom:20px;left:20px;width:min(380px,calc(100vw - 40px));box-sizing:border-box;padding:19px;border:1px solid var(--global-divider-color,#d7dce1);border-radius:8px;background:var(--global-bg-color,#fff);color:var(--global-text-color,#20252a);box-shadow:0 6px 26px #0003;font:inherit;font-size:14px;line-height:1.55}",
    "#nc-consent h2{font-size:17px;font-weight:600;line-height:1.3;margin:0 0 8px;color:inherit}",
    "#nc-consent p{margin:0 0 14px}",
    "#nc-consent a{color:inherit;text-decoration:underline}",
    "#nc-consent .nc-consent-actions{display:flex;gap:8px;align-items:stretch}",
    "#nc-consent button{flex:1;background:transparent;color:inherit;border:1px solid var(--global-divider-color,#b6bec7);border-radius:5px;padding:9px 5px;font:inherit;font-weight:500;cursor:pointer}",
    "#nc-consent button:hover,#nc-consent button:focus-visible{border-color:var(--global-theme-color,#385e78);outline:1px solid var(--global-theme-color,#385e78)}",
    "@media(max-width:480px){#nc-consent{bottom:12px;left:12px;width:calc(100vw - 24px)}}"
  ].join("\n");
  document.head.appendChild(style);
  const panel = document.createElement("section");
  panel.id = "nc-consent";
  panel.setAttribute("aria-label", "Analytics cookie preferences");
  panel.hidden = true;
  panel.innerHTML = '<h2 tabindex="-1">Analytics cookies</h2><p>I use Google Analytics to understand how visitors use this site. Optional analytics cookies are only used if you accept. <a href="/privacy/">Privacy details</a>.</p><div class="nc-consent-actions"><button type="button" data-choice="reject">Reject</button><button type="button" data-choice="accept">Accept</button></div>';
  document.body.appendChild(panel);
  const settings = document.getElementById("nc-cookie-settings");
  if (settings) settings.addEventListener("click", event => {
    event.preventDefault();
    panel.hidden = false;
    panel.querySelector("h2").focus();
  });
  panel.querySelectorAll("button[data-choice]").forEach(button => button.addEventListener("click", () => {
    const choice = button.dataset.choice;
    save(choice);
    panel.hidden = true;
    if (choice === "accept") start();
    else stop();
    if (settings) settings.focus({ preventScroll: true });
  }));
  const previous = read();
  if (previous === "accept") start();
  else {
    stop();
    if (!previous) panel.hidden = false;
  }
  window.addEventListener("storage", event => {
    if (event.key !== key) return;
    if (read() === "accept") { panel.hidden = true; start(); }
    else { stop(); panel.hidden = !!read(); }
  });
})();
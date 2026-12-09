(() => {
  const measurementId = "G-LZC8EV532F";
  const enabled = window.location.protocol === "https:"
    && window.location.hostname === "7-dores-silenciosas.vercel.app";
  const sent = new Set();
  const events = new Set([
    "funnel_step_view", "funnel_step_complete", "funnel_back",
    "quiz_start", "quiz_question_complete", "quiz_complete", "result_view",
    "audio_step_view", "audio_start", "audio_progress", "audio_complete",
    "audio_continue_available", "audio_error", "offer_view", "cta_view", "checkout_click"
  ]);
  // Somente metadados da navegação: nunca respostas, diagnósticos ou contatos.
  const parameters = new Set([
    "step_id", "step_index", "step_type", "question_number", "elapsed_seconds",
    "target_step_index", "cta_position", "audio_percent", "audio_seconds", "error_code"
  ]);

  function track(name, values = {}) {
    if (!enabled || !events.has(name) || typeof window.gtag !== "function") return;
    const safeValues = Object.fromEntries(Object.entries(values).filter(([key, value]) =>
      parameters.has(key) && (typeof value === "string" || (typeof value === "number" && Number.isFinite(value)))
    ));
    try {
      window.gtag("event", name, { send_to: measurementId, funnel_name: "7_dores_silenciosas", ...safeValues });
    } catch {
      // Bloqueadores de analytics não devem interromper o quiz.
    }
  }

  function trackOnce(name, key, values = {}) {
    const id = `${name}:${key}`;
    if (sent.has(id)) return;
    sent.add(id);
    track(name, values);
  }

  window.funnelAnalytics = { track, trackOnce };
  if (!enabled) return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  window.gtag("set", "linker", { domains: ["7-dores-silenciosas.vercel.app", "pay.hotmart.com"] });
  window.gtag("js", new Date());
  const page = new URL(window.location.href);
  const cleanPage = new URL(page.pathname, page.origin);
  for (const key of ["utm_source", "utm_medium", "utm_campaign", "utm_id", "utm_term", "utm_content", "gclid", "gbraid", "wbraid"]) {
    if (page.searchParams.has(key)) cleanPage.searchParams.set(key, page.searchParams.get(key));
  }
  window.gtag("config", measurementId, {
    page_location: cleanPage.href,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    ...(page.searchParams.get("ga_debug") === "1" ? { debug_mode: true } : {})
  });
  const tag = document.createElement("script");
  tag.async = true;
  tag.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  document.head.appendChild(tag);
})();

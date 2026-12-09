const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const assert = require("node:assert/strict");
const root = path.resolve(__dirname, "..");
const source = file => fs.readFileSync(path.join(root, "dist", file), "utf8");

function createEnvironment(host = "7-dores-silenciosas.vercel.app", installAnalytics = true) {
  let now = 0, timerId = 0;
  const timers = new Map(), observers = [], scripts = [];
  function target(extra = {}) {
    const listeners = new Map();
    return Object.defineProperties({
      addEventListener(name, fn) {
        if (!listeners.has(name)) listeners.set(name, []);
        listeners.get(name).push(fn);
      },
      removeEventListener(name, fn) { listeners.set(name, (listeners.get(name) || []).filter(item => item !== fn)); },
      emit(name, event = {}) { for (const fn of listeners.get(name) || []) fn(event); },
      setAttribute() {}, focus() {}, classList: { add() {}, remove() {} }
    }, Object.getOwnPropertyDescriptors(extra));
  }
  const bodyClasses = new Set();
  let html = "", nodes = {}, buttons = [];
  const stage = target({
    querySelector: selector => nodes[selector] || null,
    querySelectorAll: selector => selector === "[data-checkout-position]" ? buttons : []
  });
  Object.defineProperty(stage, "innerHTML", { get: () => html, set(value) {
    if (nodes[".sticky-offer"]) nodes[".sticky-offer"].isConnected = false;
    html = value;
    nodes = { "#stage-title": target(), "#analysis-bar": {}, ".primary": target({ disabled: false }) };
    if (html.includes('id="voice-audio"')) {
      const audio = target({
        duration: 39.44, currentTime: 0, paused: true, ended: false, ranges: [],
        get played() { const ranges = this.ranges; return { length: ranges.length, start: i => ranges[i][0], end: i => ranges[i][1] }; },
        pause() { this.paused = true; this.emit("pause"); }
      });
      Object.assign(nodes, {
        "#voice-audio": audio, ".voice-play": target(), ".voice-play-icon": {},
        ".voice-progress": target(), ".voice-current": {}, ".voice-duration": {},
        ".voice-message .primary": target({ hidden: true, disabled: true })
      });
    }
    if (html.includes('class="sticky-offer"')) nodes[".sticky-offer"] = { hidden: true, isConnected: true };
    buttons = [...html.matchAll(/data-checkout-position="([^"]+)"/g)].map(match => target({ dataset: { checkoutPosition: match[1] } }));
  } });
  const doc = target({
    visibilityState: "visible",
    body: { dataset: {}, classList: { add: key => bodyClasses.add(key), remove: key => bodyClasses.delete(key) } },
    head: { appendChild: script => scripts.push(script) }, createElement: () => ({}),
    querySelector: selector => selector === "#stage" ? stage : target()
  });
  const location = new URL((host === "localhost" ? "http://" : "https://") + host + "/?utm_source=teste&email=nao_enviar&ga_debug=1");
  const win = {
    location,
    setTimeout: (fn, ms) => { const id = ++timerId; timers.set(id, { fn, due: now + ms, repeat: 0 }); return id; },
    setInterval: (fn, ms) => { const id = ++timerId; timers.set(id, { fn, due: now + ms, repeat: ms }); return id; },
    clearTimeout: id => timers.delete(id), clearInterval: id => timers.delete(id), scrollTo() {},
    IntersectionObserver: class {
      constructor(fn) { this.fn = fn; observers.push(this); }
      observe() {} unobserve() {} disconnect() { this.disconnected = true; }
    }
  };
  class ClockDate extends Date { static now() { return now; } }
  const context = vm.createContext({ window: win, document: doc, Date: ClockDate, performance: { now: () => now }, URL, URLSearchParams, console });
  if (installAnalytics) vm.runInContext(source("analytics.js"), context);
  vm.runInContext(source("oferta.js") + "\n" + source("funnel.js"), context);
  function advance(ms) {
    const until = now + ms;
    while (true) {
      const next = [...timers.entries()].filter(([, timer]) => timer.due <= until).sort((a, b) => a[1].due - b[1].due)[0];
      if (!next) break;
      const [id, timer] = next;
      now = timer.due;
      if (timer.repeat) timer.due += timer.repeat; else timers.delete(id);
      timer.fn();
    }
    now = until;
  }
  return {
    win, doc, stage, scripts, observers, bodyClasses, advance,
    node: selector => nodes[selector], buttons: () => buttons,
    run: code => vm.runInContext(code, context),
    events: () => Array.from(win.dataLayer || [], args => Array.from(args)).filter(args => args[0] === "event")
  };
}

const env = createEnvironment();
const count = name => env.events().filter(event => event[1] === name).length;
assert.equal(env.scripts.length, 1);
assert.equal(env.scripts[0].src, "https://www.googletagmanager.com/gtag/js?id=G-LZC8EV532F");
const config = Array.from(env.win.dataLayer, args => Array.from(args)).find(args => args[0] === "config");
assert.equal(config[1], "G-LZC8EV532F");
assert.ok(config[2].page_location.includes("utm_source=teste"));
assert.ok(!config[2].page_location.includes("email"));
assert.equal(config[2].debug_mode, true);
assert.equal(env.events().at(-1)[2].step_id, "inicio");
const analysis = env.run("analysisIndex");
for (let index = 1; index <= analysis; index++) {
  env.run(`if (etapas[current].opcoes) answers.set(etapas[current].id, [0]); go(${index});`);
}
assert.equal(count("quiz_start"), 1);
assert.equal(count("quiz_question_complete"), 10);
assert.equal(count("quiz_complete"), 1);
assert.deepEqual(env.events().filter(e => e[1] === "quiz_question_complete").map(e => e[2].step_id), Array.from({ length: 10 }, (_, i) => `question_${String(i + 1).padStart(2, "0")}`));
env.advance(5000);
assert.equal(env.events().at(-1)[1], "result_view");
env.run("go(current + 1)");
const audio = env.node("#voice-audio"), continueButton = env.node(".voice-message .primary");
env.advance(9999); assert.equal(continueButton.hidden, true);
env.advance(1); assert.equal(continueButton.hidden, false); assert.equal(continueButton.disabled, false);
assert.equal(count("audio_start"), 0);
audio.emit("play"); audio.emit("play"); assert.equal(count("audio_start"), 1);
audio.emit("ended"); assert.equal(count("audio_complete"), 0);
audio.ranges = [[0, audio.duration * 0.8]]; audio.emit("timeupdate"); audio.emit("timeupdate");
assert.equal(count("audio_progress"), 3);
audio.ranges = [[0, audio.duration]]; audio.emit("ended"); audio.emit("ended");
assert.equal(count("audio_complete"), 1);
env.run("go(current + 1)");
assert.equal(env.events().at(-1)[1], "offer_view");
const sticky = env.node(".sticky-offer");
env.advance(49999); assert.equal(sticky.hidden, true);
env.advance(1); assert.equal(sticky.hidden, false); assert.ok(env.bodyClasses.has("sticky-offer-visible"));
const observer = env.observers.at(-1);
for (const button of env.buttons()) {
  observer.fn([{ isIntersecting: true, intersectionRatio: 1, target: button }]);
  env.stage.emit("click", { target: { closest: () => button } });
}
assert.deepEqual(env.events().filter(event => event[1] === "checkout_click").map(event => event[2].cta_position), ["audience", "final", "sticky_mobile"]);
assert.equal(count("cta_view"), 3);
env.run("go(current - 1)"); assert.equal(observer.disconnected, true); assert.ok(!env.bodyClasses.has("sticky-offer-visible"));
env.win.funnelAnalytics.track("checkout_click", { step_id: "oferta", answers: "segredo", email: "nao_enviar", resultado: "segredo" });
const data = env.events().at(-1)[2];
assert.ok(!("answers" in data)); assert.ok(!("email" in data)); assert.ok(!("resultado" in data));
const local = createEnvironment("localhost"); assert.equal(local.scripts.length, 0); assert.equal(local.events().length, 0);
const blocked = createEnvironment("7-dores-silenciosas.vercel.app", false); blocked.run("go(1)");
console.log("OK: 10 perguntas, etapas, checkout e tres posicoes dos CTAs.");
console.log("OK: audio sem duplicacao e progresso baseado nos trechos ouvidos.");
console.log("OK: esperas de 10s e 50s preservadas e limpeza ao voltar.");
console.log("OK: respostas filtradas, localhost sem coleta e quiz funciona sem analytics.");

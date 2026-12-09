const temas = {
  rejeicao: {
    nome: "Rejeição",
    sinais: "Você pode guardar opiniões ou vontades por receio de que mostrar quem é coloque um vínculo em risco.",
    exemplo: "Você pensa em sugerir algo numa conversa, mas acaba concordando com todo mundo para evitar atrito.",
    pergunta: "O que eu deixei de dizer naquela situação? Qual seria uma maneira respeitosa de expressar isso hoje?",
    pratica: "Escolha uma conversa de baixo risco e diga uma preferência simples, como o que gostaria de fazer no fim de semana.",
    oracao: "Deus, dá-me coragem para dizer o que sinto com respeito e para lembrar que minha dignidade permanece quando alguém discorda de mim."
  },
  solidao: {
    nome: "Solidão",
    sinais: "Mesmo na companhia de outras pessoas, pode faltar espaço para dividir o que está pesando e se sentir ouvido.",
    exemplo: "Quando alguém pergunta como você está, você responde que está tudo bem, embora esteja precisando de companhia.",
    pergunta: "Em que momento eu senti falta de companhia? Eu precisava de conselho, de presença ou só de alguém que me ouvisse?",
    pratica: "Pense numa pessoa de confiança e faça um pedido específico, como conversar por dez minutos esta semana.",
    oracao: "Deus, acolhe o silêncio que me pesa e ajuda-me a reconhecer as pessoas com quem posso dividir o que sinto."
  },
  vergonha: {
    nome: "Vergonha",
    sinais: "Uma lembrança de exposição ou julgamento pode fazer você se esconder ou tratar um erro como se ele definisse seu valor.",
    exemplo: "Depois de errar numa conversa, você revê cada frase e prefere evitar o próximo encontro.",
    pergunta: "O que de fato aconteceu? O que eu diria a uma pessoa querida que tivesse passado pela mesma situação?",
    pratica: "Escreva uma frase sobre o que aconteceu e outra sobre como gostaria de se tratar ao lembrar disso.",
    oracao: "Deus, ensina-me a lembrar dos meus erros com verdade e misericórdia, sem esquecer o bem que ainda posso fazer."
  },
  confianca: {
    nome: "Quebra de confiança",
    sinais: "Depois de uma decepção, você pode tentar prever tudo ou evitar depender de alguém para se proteger.",
    exemplo: "Mesmo com um combinado feito, você volta a checar cada detalhe porque tem medo de uma nova decepção.",
    pergunta: "O que estava sob meu controle naquela situação? Que acordo ou limite teria me dado mais clareza?",
    pratica: "Escolha um combinado simples e deixe explícitos o prazo, a responsabilidade de cada pessoa e quando vocês vão conversar de novo.",
    oracao: "Deus, dá-me discernimento para reconhecer em quem posso confiar e firmeza para cuidar dos meus limites."
  },
  autocobranca: {
    nome: "Autocobrança",
    sinais: "Você pode sentir que precisa fazer tudo certo antes de descansar, pedir ajuda ou reconhecer o que já fez.",
    exemplo: "Mesmo depois de terminar uma tarefa importante, você só consegue pensar no que ainda poderia ter feito melhor.",
    pergunta: "O que teria sido suficiente nessa situação? Que parte da exigência vinha de mim?",
    pratica: "Antes de começar uma tarefa pequena, escreva o que já seria suficiente e experimente encerrar quando chegar lá.",
    oracao: "Deus, ajuda-me a reconhecer o valor do que faço e a aceitar o descanso de que preciso."
  },
  culpa: {
    nome: "Culpa",
    sinais: "Você pode repassar decisões antigas e carregar uma responsabilidade que hoje precisa ser olhada com mais clareza.",
    exemplo: "Você volta mentalmente a uma escolha antiga e julga aquela decisão com informações que só tem agora.",
    pergunta: "Qual parte era realmente minha? Existe algo que eu ainda possa reparar, pedir ou esclarecer?",
    pratica: "Divida uma página em duas partes. De um lado, escreva uma reparação possível. Do outro, escreva o que já não está ao seu alcance.",
    oracao: "Deus, dá-me coragem para reparar o que posso e misericórdia para acolher o que já não posso mudar."
  },
  perda: {
    nome: "Perdas e despedidas",
    sinais: "O fim de uma fase, vínculo ou projeto pode deixar saudade e mudar o que você esperava do futuro.",
    exemplo: "Algo simples no dia a dia faz você lembrar de uma fase que acabou, e você segue o dia sem dar espaço ao que sentiu.",
    pergunta: "Do que sinto falta nessa despedida? Há uma lembrança ou valor que eu gostaria de levar comigo?",
    pratica: "Escolha uma lembrança que possa guardar com carinho e pense em uma forma de honrá-la no seu ritmo.",
    oracao: "Deus, acolhe minha saudade e ajuda-me a encontrar um lugar para o que foi importante na minha história."
  }
};

const alternativa = (texto, tema = null, resumo = texto) => ({ texto, tema, resumo });
const etapas = [
  { id: "inicio", tipo: "inicio" },
  {
    id: "reacao", tipo: "unica", grupo: "O que você sente",
    titulo: "Quando alguma coisa machuca você por dentro, o que costuma acontecer?",
    instrucao: "Escolha a resposta que mais se aproxima de você.",
    opcoes: [
      alternativa("Digo que está tudo bem e guardo o que senti. 🤐", ["rejeicao", "vergonha"]),
      alternativa("Fico pensando no que aconteceu, mesmo tentando seguir o dia. 💭", ["culpa", "perda", "vergonha"]),
      alternativa("Me afasto e prefiro ficar na minha. 🚪", ["solidao", "rejeicao"]),
      alternativa("Reajo na hora e depois fico pensando na minha reação. ⚡", ["confianca", "autocobranca"]),
      alternativa("Procuro alguém com quem possa conversar. 💬", ["solidao", "confianca"])
    ]
  },
  {
    id: "areas", tipo: "multipla", grupo: "O que você sente",
    titulo: "Em quais momentos você mais percebe isso acontecendo?",
    instrucao: "Marque uma ou mais respostas.",
    opcoes: [
      alternativa("Nas relações amorosas.", null, "nas suas relações amorosas"),
      alternativa("Na convivência com a família.", null, "na convivência com a família"),
      alternativa("Nas amizades.", null, "nas suas amizades"),
      alternativa("No trabalho ou nas responsabilidades do dia a dia.", null, "no trabalho e nas responsabilidades do dia a dia"),
      alternativa("Quando estou só, pensando na minha vida.", null, "nos momentos em que fica só, pensando na sua vida")
    ]
  },
  {
    id: "pensamento", tipo: "unica", grupo: "O que você sente",
    titulo: "Nesses momentos, qual pensamento mais se aproxima do que passa pela sua cabeça?",
    instrucao: "Escolha a frase que mais combina com você.",
    opcoes: [
      alternativa("“Será que gostam de mim do jeito que eu sou?” 🤍", ["rejeicao", "solidao"]),
      alternativa("“Queria ter alguém com quem dividir o que estou vivendo.” 🤝", "solidao"),
      alternativa("“Se soubessem certas coisas sobre mim, talvez me olhassem diferente.” 🙈", "vergonha"),
      alternativa("“É difícil confiar depois do que aconteceu.” 🧱", "confianca"),
      alternativa("“Eu deveria ter feito mais ou feito melhor.” 🎯", "autocobranca"),
      alternativa("“Queria poder voltar atrás e mudar o que fiz.” ↩️", "culpa"),
      alternativa("“Sinto falta de alguém ou de uma fase da vida que não volta.” 🌙", "perda")
    ]
  },
  {
    id: "impacto", tipo: "unica", grupo: "O que você sente",
    titulo: "Quando esse pensamento aparece, o que fica mais difícil para você?",
    instrucao: "Escolha o que mais acontece com você.",
    opcoes: [
      alternativa("Falar com clareza sobre o que sinto ou preciso.", ["rejeicao", "confianca"]),
      alternativa("Relaxar sem ficar revivendo o que aconteceu.", ["culpa", "vergonha"]),
      alternativa("Me aproximar das pessoas e confiar.", ["solidao", "confianca"]),
      alternativa("Me tratar com mais compreensão.", ["autocobranca", "vergonha"]),
      alternativa("Aproveitar o presente e fazer novos planos.", "perda"),
      alternativa("Ainda não sei perceber como isso me afeta.")
    ]
  },
  {
    id: "acolhimento", tipo: "pausa", grupo: "O que se repete",
    titulo: "Você não precisa carregar tudo em silêncio.",
    texto: "Há dores que ficam guardadas por anos e podem reaparecer na maneira como você decide, se relaciona ou reage a uma situação.",
    destaque: "Sentir essa dor não diminui sua fé nem sua força.",
    complemento: "Às vezes, falta espaço para reconhecer o que aconteceu e olhar com cuidado para o que ainda pesa.",
    convite: "Continue para descobrir qual das <strong>7 dores silenciosas</strong> mais aparece nas suas respostas e encontrar um <strong>primeiro passo de cura para hoje.</strong>"
  },
  {
    id: "tentativas", tipo: "unica", grupo: "O que se repete",
    titulo: "Quando você percebe esse peso, o que costuma fazer para se sentir melhor?",
    instrucao: "Escolha o que mais se aproxima do que você faz.",
    opcoes: [
      alternativa("Me ocupo com outras coisas para distrair a cabeça. 🧩", ["autocobranca", "perda"]),
      alternativa("Converso com alguém em quem confio. 💬", ["solidao", "confianca"]),
      alternativa("Tento organizar o que sinto pensando ou escrevendo. ✍️", ["culpa", "vergonha"]),
      alternativa("Busco conforto na oração e na minha fé. 🙏", "solidao"),
      alternativa("Ainda não encontrei uma forma que me ajude muito. 🌫️")
    ]
  },
  {
    id: "efeito", tipo: "unica", grupo: "O que se repete",
    titulo: "Depois disso, como você costuma ficar?",
    instrucao: "Escolha a resposta mais próxima do que acontece depois.",
    opcoes: [
      alternativa("Consigo me sentir melhor e entender o que preciso."),
      alternativa("Sinto alívio, mas o incômodo volta em situações parecidas.", ["confianca", "perda"]),
      alternativa("Fico melhor naquele momento, mas ainda tenho dificuldade de falar sobre o assunto.", ["rejeicao", "solidao"]),
      alternativa("Nem sempre consigo perceber o que mudou.")
    ]
  },
  {
    id: "dificuldade", tipo: "unica", grupo: "O que se repete",
    titulo: "Quando você tenta cuidar melhor do que sente, qual dificuldade mais aparece?",
    instrucao: "Escolha a dificuldade que mais reconhece em você.",
    opcoes: [
      alternativa("Entender exatamente o que está me incomodando. 🔎", ["vergonha", "culpa"]),
      alternativa("Encontrar palavras para falar sobre isso. 🗣️", ["rejeicao", "solidao"]),
      alternativa("Olhar para o que aconteceu sem me julgar tanto. ⚖️", ["culpa", "autocobranca"]),
      alternativa("Saber o que posso fazer na prática. 🧭", "confianca"),
      alternativa("Conseguir reservar um momento para mim. ⏳", "autocobranca"),
      alternativa("Já encontrei um caminho e quero continuar avançando. 🌱")
    ]
  },
  { id: "caminho", tipo: "caminho", grupo: "Seu primeiro passo" },
  {
    id: "mudanca", tipo: "unica", grupo: "Seu primeiro passo",
    titulo: "Qual pequena mudança faria mais diferença na sua vida hoje?",
    instrucao: "Escolha a mudança que mais deseja viver.",
    opcoes: [
      alternativa("Conseguir dizer o que sinto sem tanto receio.", ["rejeicao", "confianca"]),
      alternativa("Me sentir mais à vontade para pedir e receber apoio.", ["solidao", "rejeicao"]),
      alternativa("Lembrar do que aconteceu sem passar tanto tempo remoendo.", ["culpa", "perda"]),
      alternativa("Me cobrar menos e reconhecer meus próprios limites.", "autocobranca"),
      alternativa("Voltar a aproveitar momentos e fazer planos.", "perda")
    ]
  },
  {
    id: "preferencia", tipo: "unica", grupo: "Seu primeiro passo",
    titulo: "Quando você leva o que sente para a oração, como costuma ser?",
    instrucao: "Escolha a resposta que mais se aproxima da sua experiência.",
    opcoes: [
      alternativa("Consigo falar com sinceridade e encontro acolhimento. 🙏", null, "falar com Deus com sinceridade"),
      alternativa("Quero falar, mas às vezes me faltam palavras. 🕯️", null, "encontrar palavras para a oração"),
      alternativa("Acabo rezando sem entrar no que está me machucando. 🤲", null, "aprofundar sua oração"),
      alternativa("Tenho me afastado da oração e gostaria de retomar. 🌿", null, "retomar sua oração"),
      alternativa("A oração ainda não faz parte da minha rotina. 🕊️", null, "conhecer uma prática de oração")
    ]
  },
  {
    id: "objetivo", tipo: "unica", grupo: "Seu primeiro passo",
    titulo: "Pensando no que você respondeu até aqui, o que mais ajudaria você a começar?",
    instrucao: "Escolha o primeiro passo que faria mais sentido para você.",
    opcoes: [
      alternativa("Uma reflexão que me ajude a compreender melhor o que sinto.", null, "compreender melhor o que sente"),
      alternativa("Perguntas para colocar no papel o que ainda está confuso.", null, "colocar no papel o que ainda está confuso"),
      alternativa("Uma prática simples para experimentar no dia a dia.", null, "experimentar uma prática simples no dia a dia"),
      alternativa("Uma oração que me ajude a falar com Deus sobre isso.", null, "falar com Deus sobre isso")
    ]
  },
  { id: "analise", tipo: "analise" },
  { id: "resultado", tipo: "resultado" },
  { id: "mensagem", tipo: "mensagem" },
  { id: "oferta", tipo: "oferta" }
];

const stage = document.querySelector("#stage");
const back = document.querySelector("#back");
const progress = document.querySelector(".progress");
const progressBar = document.querySelector("#progress-bar");
const progressStep = document.querySelector("#progress-step");
const progressPercent = document.querySelector("#progress-percent");
const answers = new Map();
const analysisIndex = etapas.findIndex(({ tipo }) => tipo === "analise");
const symbol = '<span class="sunburst" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span>';
let current = 0;
let analysisTimer;
let voiceUnlockTimer;
let stickyOfferTimer;
let offerTrackingCleanup;
let stepEnteredAt = performance.now();

function stepAnalyticsData(index = current) {
  const etapa = etapas[index];
  const questionNumber = etapas.slice(0, index + 1).filter(item => item.opcoes).length;
  return {
    step_id: etapa.opcoes ? `question_${String(questionNumber).padStart(2, "0")}` : etapa.id,
    step_index: index + 1,
    step_type: etapa.opcoes ? "question" : etapa.tipo,
    ...(etapa.opcoes ? { question_number: questionNumber } : {})
  };
}

function trackFunnelEvent(name, values = {}, onceKey) {
  const analytics = window.funnelAnalytics;
  if (!analytics) return;
  const details = { ...stepAnalyticsData(), ...values };
  if (onceKey === undefined) analytics.track(name, details);
  else analytics.trackOnce(name, onceKey, details);
}

function stepElapsedSeconds() {
  return Math.max(0, Math.round((performance.now() - stepEnteredAt) / 1000));
}

function setupOfferTracking() {
  if (typeof window.IntersectionObserver !== "function") return;
  const observer = new window.IntersectionObserver(entries => {
    if (document.visibilityState !== "visible") return;
    for (const entry of entries) {
      if (!entry.isIntersecting || entry.intersectionRatio < 0.5) continue;
      const position = entry.target.dataset.checkoutPosition;
      trackFunnelEvent("cta_view", { cta_position: position, elapsed_seconds: stepElapsedSeconds() }, position);
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.5 });
  const observeButtons = () => {
    for (const button of stage.querySelectorAll("[data-checkout-position]")) {
      observer.unobserve(button);
      observer.observe(button);
    }
  };
  const onVisibilityChange = () => {
    if (document.visibilityState === "visible") observeButtons();
  };
  observeButtons();
  document.addEventListener("visibilitychange", onVisibilityChange);
  offerTrackingCleanup = () => {
    observer.disconnect();
    document.removeEventListener("visibilitychange", onVisibilityChange);
  };
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, character => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]);
}

function heading(title, subtitle = "", kicker = "") {
  return `<header class="screen-header">
    ${kicker ? `<p class="kicker">${kicker}</p>` : ""}
    <h1 id="stage-title" tabindex="-1">${title}</h1>
    ${subtitle ? `<p class="muted lead">${subtitle}</p>` : ""}
  </header>`;
}

function primary(label, action = "next", disabled = false) {
  return `<button type="button" class="primary" data-action="${action}" ${disabled ? "disabled" : ""}>${label} <span aria-hidden="true">→</span></button>`;
}

function selecionadas(id) {
  const etapa = etapas.find(item => item.id === id);
  return (answers.get(id) ?? []).map(index => etapa.opcoes[index]);
}

function resultado() {
  const notas = Object.fromEntries(Object.keys(temas).map(tema => [tema, 0]));
  for (const etapa of etapas) {
    for (const opcao of selecionadas(etapa.id)) {
      // Cada resposta distribui um ponto entre os temas que representa.
      const temasDaResposta = [opcao.tema].flat().filter(Boolean);
      for (const tema of temasDaResposta) {
        notas[tema] += 1 / temasDaResposta.length;
      }
    }
  }
  const prioridades = [selecionadas("pensamento")[0]?.tema].flat();
  const ordem = Object.keys(temas).sort((a, b) => notas[b] - notas[a] || Number(prioridades.includes(b)) - Number(prioridades.includes(a)));
  const principal = ordem[0];
  const temasSelecionados = etapas
    .flatMap(etapa => selecionadas(etapa.id))
    .flatMap(opcao => [opcao.tema].flat().filter(Boolean));
  const feridas = ordem.filter(id => temasSelecionados.includes(id)).slice(0, 2).map(id => temas[id]);
  if (!feridas.length) feridas.push(temas[principal]);
  return {
    tema: feridas[0],
    feridas,
    areas: selecionadas("areas").map(({ resumo }) => resumo),
    objetivo: selecionadas("objetivo")[0]?.resumo,
    preferencia: selecionadas("preferencia")[0]?.resumo
  };
}

function inicio() {
  return `<div class="screen intro">
    <div class="intro-ornament">${symbol}</div>
    <div class="intro-copy">
      ${heading("Que dor você tem carregado <em>em silêncio?</em>", "Responda a algumas perguntas para reconhecer o que tem pesado na sua vida e encontrar um primeiro passo de cura.", "Quiz de reflexão")}
      ${primary("Começar")}
      <p class="micro">Leva apenas <strong>1 minuto</strong></p>
    </div>
  </div>`;
}

function pergunta(etapa) {
  const selected = answers.get(etapa.id) ?? [];
  const multiple = etapa.tipo === "multipla";
  const confirm = etapa.tipo !== "auto";
  return `<div class="screen question">
    ${heading(etapa.titulo, etapa.instrucao)}
    <div class="choices" role="group" aria-labelledby="stage-title">
      ${etapa.opcoes.map(({ texto }, index) => `<button class="choice" type="button" data-choice="${index}" ${confirm ? `aria-pressed="${selected.includes(index)}"` : ""}>
        <span class="indicator ${multiple ? "indicator-square" : ""}" aria-hidden="true"></span>
        <span>${texto}</span>
        <span class="choice-arrow" aria-hidden="true">›</span>
      </button>`).join("")}
    </div>
    ${confirm ? primary("Continuar", "next", !selected.length) : ""}
  </div>`;
}

function pausa(etapa) {
  return `<div class="screen acolhimento">
    <div class="acolhimento-header">
      ${symbol}
      ${heading(etapa.titulo)}
    </div>
    <div class="acolhimento-copy">
      <p class="muted">${etapa.texto}</p>
      <div class="acolhimento-destaque">
        <p><strong>${etapa.destaque}</strong></p>
        <p>${etapa.complemento}</p>
      </div>
      <p class="acolhimento-convite">${etapa.convite}</p>
      ${primary("Continuar")}
    </div>
  </div>`;
}

function telaResultado() {
  const { feridas, areas, objetivo } = resultado();
  return `<div class="screen centered">
    <div class="symbol-tile">${symbol}</div>
    ${heading(`Suas principais feridas vêm da:<br><em>${joinList(feridas.map(tema => tema.nome.toLowerCase()))}</em>`, "", "Seu resultado")}
    ${feridas.map(tema => `<p class="muted">${tema.sinais}</p>`).join("")}
    <div class="insight">
      <p><strong>Onde você sente isso</strong><br>Esse desconforto aparece ${joinList(areas)}.</p>
      <p><strong>O que você quer mudar</strong><br>Seu desejo é ${objetivo}.</p>
    </div>
    <p class="result-social-proof">Mais de 11 mil pessoas deram respostas parecidas com as suas e já conseguiram ajuda pra se libertarem da dor que as atormentavam 🙏</p>
    ${primary("Ver por onde começar")}
  </div>`;
}

function telaMensagem() {
  return `<div class="screen voice-message">
    <h1 id="stage-title" class="sr-only" tabindex="-1">Mensagem de voz</h1>
    <div class="voice-photo">
      <img src="padre-mensagem.png" width="1536" height="1536" alt="Padre com Bíblia diante de uma igreja">
    </div>
    <p class="voice-message-text">Você está muito perto de descobrir como curar essas dores silenciosas que estão guardadas no seu peito, pra isso te deixei uma mensagem de voz abaixo, é muito importante ouvir 🙏</p>
    <p class="voice-play-hint" id="voice-play-hint"><span aria-hidden="true">↓</span> Toque no play para ouvir a mensagem</p>
    <div class="voice-player" aria-label="Mensagem de voz">
      <audio id="voice-audio" preload="metadata" src="mensagem-padre.mp3?v=20261207-musica-4"></audio>
      <button class="voice-play" type="button" aria-label="Reproduzir mensagem de voz" aria-describedby="voice-play-hint">
        <span class="voice-play-icon" aria-hidden="true">▶</span>
      </button>
      <div class="voice-player-main">
        <input class="voice-progress" type="range" min="0" max="100" value="0" step="0.1" aria-label="Posição da mensagem de voz">
        <div class="voice-player-meta">
          <span>Mensagem de voz</span>
          <span><span class="voice-current">0:00</span> <span aria-hidden="true">·</span> <span class="voice-duration">0:00</span></span>
        </div>
      </div>
    </div>
    <button type="button" class="primary" data-action="next" hidden disabled>Continuar! <span aria-hidden="true">→</span></button>
  </div>`;
}

function formatAudioTime(seconds) {
  if (!Number.isFinite(seconds)) return "0:00";
  const total = Math.max(0, Math.floor(seconds));
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
}

function setupVoicePlayer() {
  const audio = stage.querySelector("#voice-audio");
  const play = stage.querySelector(".voice-play");
  const icon = stage.querySelector(".voice-play-icon");
  const progress = stage.querySelector(".voice-progress");
  const currentTime = stage.querySelector(".voice-current");
  const duration = stage.querySelector(".voice-duration");
  const cta = stage.querySelector(".voice-message .primary");
  const unlockAt = Date.now() + 10000;
  const updateContinue = () => {
    const waiting = Date.now() < unlockAt;
    cta.hidden = waiting;
    cta.disabled = waiting;
    if (!waiting) {
      window.clearInterval(voiceUnlockTimer);
      trackFunnelEvent("audio_continue_available", { elapsed_seconds: stepElapsedSeconds() }, "message");
      if (audio.ended) cta.classList.add("voice-cta-ready");
    }
  };
  voiceUnlockTimer = window.setInterval(updateContinue, 200);
  updateContinue();

  const updatePlayer = () => {
    const hasDuration = Number.isFinite(audio.duration) && audio.duration > 0;
    currentTime.textContent = formatAudioTime(audio.currentTime);
    duration.textContent = formatAudioTime(audio.duration);
    progress.value = hasDuration ? (audio.currentTime / audio.duration) * 100 : 0;
    icon.textContent = audio.paused ? "▶" : "❚❚";
    play.setAttribute("aria-label", audio.paused ? "Reproduzir mensagem de voz" : "Pausar mensagem de voz");
  };

  play.addEventListener("click", () => {
    if (audio.paused) audio.play().catch(() => updatePlayer());
    else audio.pause();
  });
  progress.addEventListener("input", () => {
    if (Number.isFinite(audio.duration)) audio.currentTime = audio.duration * (Number(progress.value) / 100);
  });
  const listenedSeconds = () => {
    let seconds = 0;
    for (let index = 0; index < audio.played.length; index++) seconds += audio.played.end(index) - audio.played.start(index);
    return seconds;
  };
  audio.addEventListener("play", () => {
    cta.classList.remove("voice-cta-ready");
    trackFunnelEvent("audio_start", {}, "message");
  });
  audio.addEventListener("timeupdate", () => {
    if (!Number.isFinite(audio.duration) || audio.duration <= 0) return;
    const seconds = listenedSeconds();
    for (const percent of [25, 50, 75]) {
      if (seconds / audio.duration * 100 >= percent) {
        trackFunnelEvent("audio_progress", { audio_percent: percent, audio_seconds: Math.floor(seconds) }, String(percent));
      }
    }
  });
  audio.addEventListener("ended", () => {
    if (!cta.disabled) cta.classList.add("voice-cta-ready");
    if (Number.isFinite(audio.duration) && audio.duration > 0 && listenedSeconds() >= audio.duration * 0.95) {
      trackFunnelEvent("audio_complete", { audio_seconds: Math.floor(listenedSeconds()) }, "message");
    }
  });
  audio.addEventListener("error", () => {
    trackFunnelEvent("audio_error", { error_code: audio.error?.code ?? 0 }, "message");
  });
  ["loadedmetadata", "timeupdate", "play", "pause", "ended"].forEach(event => audio.addEventListener(event, updatePlayer));
  updatePlayer();
}

function joinList(values) {
  return new Intl.ListFormat("pt-BR").format(values);
}

function telaCaminho() {
  return `<div class="screen author-screen">
    ${heading("Você está a um passo de se livrar <em>dessa dor</em>")}
    <figure class="author-portrait">
      <img src="padre-autor.png" width="1537" height="1023" alt="Padre autor do ebook, segurando um livro dentro de uma igreja">
      <figcaption>Padre Felipe Pinheiros (Paróquia São Benedito - RJ)</figcaption>
    </figure>
    <div class="author-copy">
      <p>Parabéns se você chegou até aqui! De verdade, nunca é fácil encarar nossos medos e traumas, e o mais importante é que você quer uma mudança na sua vida!</p>
      <p>Me chamo Felipe Pinheiros, sou Bacharel em Teologia e Ciências da Religião. Hoje sou encarregado de um projeto que já auxiliou mais de 2 mil famílias a entenderem e curarem suas dores mais profundas.</p>
      <p class="author-invitation">Hoje eu convido você também a ser mais uma dessas pessoas abençoadas com a paz interior e um espírito forte e livre. Falta só algumas perguntas pra eu te indicar o melhor caminho 🙏</p>
    </div>
    ${primary("Continuar Perguntas")}
  </div>`;
}

function checkoutUrl() {
  if (!oferta.demonstracao && oferta.checkoutUrl) {
    try {
      const url = new URL(oferta.checkoutUrl);
      if (url.protocol === "https:") return url.href;
    } catch {
      return "";
    }
  }
  return "";
}

function purchaseButton(position) {
  const url = checkoutUrl();
  if (url) return `<a class="primary" data-checkout-position="${escapeHtml(position)}" href="${escapeHtml(url)}">QUERO O GUIA <span aria-hidden="true">→</span></a>`;
  if (oferta.demonstracao) return primary("QUERO O GUIA", "purchase");
  return '<a class="primary" href="#faq-title">Ver perguntas frequentes <span aria-hidden="true">→</span></a>';
}

function testimonials() {
  const depoimentos = oferta.depoimentos.filter(item => !item.ilustrativo);
  if (!depoimentos.length) return "";
  return `<section class="offer-section testimonials-section" aria-labelledby="proof-title">
    <div class="section-head">
      <p class="kicker">Experiências com As 7 Dores Silenciosas</p>
      <h2 id="proof-title">Palavras de quem já começou</h2>
    </div>
    <div class="three-column">
      ${depoimentos.map(item => `<figure class="proof-card">
        <span class="proof-stars" role="img" aria-label="5 estrelas">★★★★★</span>
        <blockquote>“${escapeHtml(item.texto)}”</blockquote>
        <figcaption>
          <div class="proof-identity">
            <img src="${escapeHtml(item.foto)}" width="56" height="56" loading="lazy" decoding="async" alt="Foto de ${escapeHtml(item.nome)}">
            <div class="proof-person"><strong>${escapeHtml(item.nome)}</strong><span>${escapeHtml(item.local)}</span></div>
          </div>
          <span class="proof-badge"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="m12 2 3 2 3.5.5.5 3.5 2 4-2 3-.5 3.5-3.5.5-3 2-3-2-3.5-.5-.5-3.5-2-3 2-4 .5-3.5L9 4Z"/><path d="M8 10h2a2 2 0 0 1 2 1 2 2 0 0 1 2-1h2v6h-2a2 2 0 0 0-2 1 2 2 0 0 0-2-1H8Z"/><path d="M12 11v6"/></svg>Relato de leitora</span>
        </figcaption>
      </figure>`).join("")}
    </div>
  </section>`;
}

function telaOferta() {
  const { tema, objetivo } = resultado();
  return `<div class="sales">
    <section class="conversion-welcome" aria-labelledby="stage-title">
      <div class="welcome-copy">
        ${heading("Você tomou a decisão certa!", `Pelas suas respostas, <strong>${tema.nome.toLowerCase()}</strong> parece ser um tema que merece atenção na sua história. Isso não define quem você é; pode ser um começo para se compreender melhor com o guia <strong>As 7 Dores Silenciosas</strong>.`)}
        <p class="welcome-voice">“Preparei este guia para caminhar com você nesse processo, com reflexões, exercícios simples e orações que ajudam a levar para o papel e para Deus aquilo que às vezes fica guardado.”</p>
        <p class="welcome-signature">Com carinho,<br><strong>Padre Felipe Pinheiros</strong></p>
      </div>
    </section>

    <section class="offer-section mission-section" aria-labelledby="mission-title">
      <figure class="mission-portrait">
        <img src="padre-campo.png" width="1536" height="1024" alt="Padre Felipe com uma Bíblia em um campo verde">
      </figure>
      <div class="mission-copy">
        <p class="kicker">Fé que se transforma em cuidado</p>
        <h2 id="mission-title">Sua mudança pode mudar muitas vidas</h2>
        <p>Como já te falei, hoje além de ser doutor em Teologia, também sou responsável pela Paróquia de São Benedito, localizada no Rio de Janeiro, onde temos grupos de apoio e projetos voluntários que já ajudou mais de 3 mil famílias. Apenas para manter a igreja de pé e conseguir continuar ajudando outras pessoas, existe uma pequena taxa simbólica de liberação do material, o preço de um lanche, que vai nos ajudar demais a continuar ajudando novas pessoas como você 🙏</p>
      </div>
    </section>

    <section class="offer-section audience-section" aria-labelledby="audience-title">
      <div class="book-art"><img src="capa-guia.png" width="600" height="600" alt="Capa do guia As 7 Dores Silenciosas: Curando a Alma na Prática"></div>
      <div class="audience-copy">
        <p class="kicker">Para quem é As 7 Dores Silenciosas</p>
        <h2 id="audience-title">Um guia para quem sente que ainda há feridas pedindo cuidado</h2>
        <p>As 7 Dores Silenciosas é um guia de reflexão espiritual, focado na cura real da alma e no livramento das feridas que um dia foram abertas e ainda não se fecharam completamente. Se você sente isso em sua vida, então esse material é pra você.</p>
        <p>Com reflexões, perguntas para escrever, práticas simples e orações, você pode olhar para a própria história com fé e começar no seu ritmo.</p>
        ${purchaseButton("audience")}
        <p class="fee-note">A taxa simbólica é 100% usada para retribuir e ajudar pessoas que também buscam mudança.</p>
      </div>
    </section>

    ${testimonials()}

    <section class="offer-section changes-section" aria-labelledby="fit-title">
      <div class="section-head">
        <p class="kicker">Um começo possível, no seu ritmo</p>
        <h2 id="fit-title">O que você poderá praticar com o guia</h2>
        <p class="muted">Você disse que gostaria de ${objetivo}. O material foi pensado para transformar essa vontade em pequenos momentos de reflexão e prática.</p>
      </div>
      <div class="change-grid">
        <article><span aria-hidden="true">01</span><h3>Reconhecer o que está pesando</h3><p>Perceba situações e sentimentos que podem passar despercebidos na correria.</p></article>
        <article><span aria-hidden="true">02</span><h3>Encontrar palavras para a sua história</h3><p>Use perguntas de escrita para organizar pensamentos sem precisar ter tudo resolvido.</p></article>
        <article><span aria-hidden="true">03</span><h3>Experimentar um passo concreto</h3><p>Leve uma reflexão para uma atitude pequena e possível no seu cotidiano.</p></article>
        <article><span aria-hidden="true">04</span><h3>Rezar com mais sinceridade</h3><p>Encontre orações curtas para apresentar a Deus aquilo que você está vivendo.</p></article>
      </div>
    </section>

    <section class="offer-section chapter-section" aria-labelledby="chapters-title">
      <div class="section-head">
        <p class="kicker">O que você vai encontrar</p>
        <h2 id="chapters-title">Por onde começar dentro do Guia:</h2>
        <p class="muted">Cada capítulo combina leitura, reflexões, perguntas, atividades práticas e orações profundas pra cada uma das dores silenciosas.</p>
      </div>
      <ul class="chapter-list">
        ${Object.values(temas).map(({ nome }) => `<li class="${nome === tema.nome ? "chapter-selected" : ""}"><span>${nome}</span>${nome === tema.nome ? '<small>Seu ponto de partida</small>' : ""}</li>`).join("")}
      </ul>
      <p class="chapter-guidance">Lembre que a dor destacada nas suas respostas é um ponto de partida pra começar a usar o guia, mas os outros capítulos também são muito importantes pro seu crescimento espiritual e pra se livrar completamente dessas feridas escondidas.</p>
    </section>

    <section class="delivery-band" aria-labelledby="delivery-title">
      <p class="kicker">Simples de receber e de começar</p>
      <h2 id="delivery-title">Seu guia chega no WhatsApp e no e-mail</h2>
      <div class="delivery-steps">
        <div><span>1</span><p>Finalize o pedido com seus dados de contato.</p></div>
        <div><span>2</span><p>Receba o acesso ao material no WhatsApp e no e-mail, assim que o pagamento for confirmado.</p></div>
        <div><span>3</span><p>Abra o guia no celular ou computador e comece pelo tema que faz sentido para você.</p></div>
      </div>
    </section>

    <section class="close-offer conversion-close" aria-labelledby="close-title">
      <p class="kicker">Seu primeiro passo pode começar hoje</p>
      ${symbol}
      <h2 id="close-title">As 7 Dores Silenciosas: comece a cuidar do que ainda dói</h2>
      <figure class="close-book-mockup"><img src="capa-guia.png" width="600" height="600" alt="Mockup do guia As 7 Dores Silenciosas"></figure>
      <p>Se chegou até aqui, talvez já exista em você o desejo de compreender o que sente e cuidar disso com mais carinho. Comece pelo tema que apareceu nas suas respostas, uma página de cada vez.</p>
      ${purchaseButton("final")}
      <p class="checkout-note">100% do valor arrecadado é usado pra retribuir e ajudar a população.</p>
    </section>

    <section class="offer-section faq" aria-labelledby="faq-title">
      <div class="section-head"><p class="kicker">Para decidir com tranquilidade</p><h2 id="faq-title">Perguntas frequentes</h2></div>
      <details><summary>Como recebo o guia?</summary><p>O acesso é enviado pelo WhatsApp e pelo e-mail informados no pedido, assim que o pagamento for confirmado. Confira também sua caixa de spam ou promoções.</p></details>
      <details><summary>É um livro físico?</summary><p>Não. É um guia digital, para acessar no celular ou computador.</p></details>
      <details><summary>Preciso ler os capítulos em ordem?</summary><p>Não. Você pode começar pelo tema indicado no quiz e seguir no seu ritmo.</p></details>
      <details><summary>Preciso ter facilidade para escrever ou rezar?</summary><p>Não. As perguntas e orações são um ponto de partida. Você pode adaptar as práticas à sua realidade e fazer tudo no seu tempo.</p></details>
      <details><summary>O guia é gratuito?</summary><p>Para você receber, existe uma pequena taxa simbólica que usamos como doação para os projetos sociais da Paróquia.</p></details>
    </section>

    <div class="sticky-offer" hidden>${purchaseButton("sticky_mobile")}</div>
    ${oferta.demonstracao ? `<dialog id="checkout-demo" aria-labelledby="checkout-title">
      <form method="dialog"><button class="dialog-close" aria-label="Fechar">×</button></form>
      <p class="kicker">Simulação de compra</p>
      <h2 id="checkout-title">${escapeHtml(oferta.titulo)}</h2>
      <p class="muted">Nesta prévia, o botão demonstra o ponto de entrada para a compra. Nenhum pagamento é processado.</p>
      ${primary("Fechar prévia", "sample")}
    </dialog>` : ""}
  </div>`;
}

function showAnalysis() {
  const meter = stage.querySelector("#analysis-bar");
  const started = performance.now();
  analysisTimer = window.setInterval(() => {
    const percent = Math.min(100, Math.round(((performance.now() - started) / 5000) * 100));
    meter.value = percent;
    if (percent === 100) go(current + 1);
  }, 40);
}

function render() {
  window.clearTimeout(stickyOfferTimer);
  offerTrackingCleanup?.();
  offerTrackingCleanup = undefined;
  stepEnteredAt = performance.now();
  document.body.classList.remove("sticky-offer-visible");
  const etapa = etapas[current];
  document.body.dataset.view = etapa.tipo;
  back.hidden = current === 0 || etapa.tipo === "analise";
  progress.hidden = current === 0 || current >= analysisIndex;
  const percent = Math.round(100 * current / (analysisIndex - 1));
  progressStep.textContent = etapa.grupo ?? "";
  progressPercent.textContent = `${Math.min(percent, 100)}%`;
  progressBar.value = Math.min(percent, 100);

  switch (etapa.tipo) {
    case "inicio": stage.innerHTML = inicio(); break;
    case "pausa": stage.innerHTML = pausa(etapa); break;
    case "analise":
      stage.innerHTML = `<div class="screen centered"><div class="symbol-tile">${symbol}</div>
        ${heading("Preparando seu resultado…")}
        <progress id="analysis-bar" value="0" max="100" aria-label="Preparando resultado"></progress>
      </div>`;
      showAnalysis();
      break;
    case "resultado": stage.innerHTML = telaResultado(); break;
    case "mensagem":
      stage.innerHTML = telaMensagem();
      setupVoicePlayer();
      break;
    case "caminho": stage.innerHTML = telaCaminho(); break;
    case "oferta": {
      stage.innerHTML = telaOferta();
      setupOfferTracking();
      const stickyOffer = stage.querySelector(".sticky-offer");
      stickyOfferTimer = window.setTimeout(() => {
        if (!stickyOffer.isConnected) return;
        stickyOffer.hidden = false;
        document.body.classList.add("sticky-offer-visible");
      }, 50000);
      break;
    }
    default: stage.innerHTML = pergunta(etapa);
  }
  trackFunnelEvent("funnel_step_view");
  const milestone = { resultado: "result_view", mensagem: "audio_step_view", oferta: "offer_view" }[etapa.tipo];
  if (milestone) trackFunnelEvent(milestone, {}, etapa.id);
}

function go(index) {
  if (index > current) {
    trackFunnelEvent("funnel_step_complete", { elapsed_seconds: stepElapsedSeconds() });
    if (etapas[current].tipo === "inicio") trackFunnelEvent("quiz_start", {}, "quiz");
    if (etapas[current].opcoes) trackFunnelEvent("quiz_question_complete", { elapsed_seconds: stepElapsedSeconds() });
    if (etapas[index].tipo === "analise") trackFunnelEvent("quiz_complete", {}, "quiz");
  } else if (index < current) {
    trackFunnelEvent("funnel_back", { target_step_index: index + 1, elapsed_seconds: stepElapsedSeconds() });
  }
  window.clearInterval(analysisTimer);
  window.clearInterval(voiceUnlockTimer);
  stage.querySelector("#voice-audio")?.pause();
  current = index;
  render();
  window.scrollTo(0, 0);
  stage.querySelector("#stage-title").focus({ preventScroll: true });
}

back.addEventListener("click", () => go(current - 1 === analysisIndex ? current - 2 : current - 1));

stage.addEventListener("click", event => {
  const control = event.target.closest("[data-choice], [data-action], [data-checkout-position]");
  if (!control || control.disabled) return;
  if (control.dataset.checkoutPosition) {
    trackFunnelEvent("checkout_click", { cta_position: control.dataset.checkoutPosition, elapsed_seconds: stepElapsedSeconds() });
    return;
  }
  const etapa = etapas[current];

  if (control.dataset.choice !== undefined) {
    const index = Number(control.dataset.choice);
    const selected = answers.get(etapa.id) ?? [];
    if (etapa.tipo === "multipla") {
      answers.set(etapa.id, selected.includes(index) ? selected.filter(item => item !== index) : [...selected, index]);
    } else {
      answers.set(etapa.id, [index]);
    }
    if (etapa.tipo === "auto") {
      go(current + 1);
      return;
    }
    const updated = answers.get(etapa.id);
    for (const choice of stage.querySelectorAll("[data-choice]")) {
      choice.setAttribute("aria-pressed", updated.includes(Number(choice.dataset.choice)));
    }
    stage.querySelector(".primary").disabled = !updated.length;
    return;
  }

  switch (control.dataset.action) {
    case "next": go(current + 1); break;
    case "purchase": stage.querySelector("#checkout-demo").showModal(); break;
    case "sample": stage.querySelector("#checkout-demo").close(); break;
  }
});

stage.addEventListener("auxclick", event => {
  if (event.button !== 1) return;
  const control = event.target.closest("[data-checkout-position]");
  if (control) trackFunnelEvent("checkout_click", { cta_position: control.dataset.checkoutPosition, elapsed_seconds: stepElapsedSeconds() });
});

render();

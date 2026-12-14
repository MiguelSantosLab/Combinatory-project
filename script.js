/**
 * Definição das 6 dimensões do espaço vetorial latente.
 */
const DIMENSIONS = [
  { index: 0, code: "Dim 0", label: "Human ↔ Machine" },
  { index: 1, code: "Dim 1", label: "Represent ↔ Trigger" },
  { index: 2, code: "Dim 2", label: "Stable ↔ Circulation" },
  { index: 3, code: "Dim 3", label: "Integrity ↔ Degradation" },
  { index: 4, code: "Dim 4", label: "Material ↔ Synthetic" },
  { index: 5, code: "Dim 5", label: "Permanent ↔ Temporal" }
];

/**
 * Vetores numéricos de 6 dimensões atribuídos a cada keyword (token).
 * Ordem das dimensões:
 * [0] human-sight (-1) <-> machine-agency (+1)
 * [1] representation (-1) <-> operational-trigger (+1)
 * [2] stability (-1) <-> circulation-flow (+1)
 * [3] integrity (-1) <-> degradation-mutation (+1)
 * [4] material-reality (-1) <-> immaterial-synthetic (+1)
 * [5] permanence (-1) <-> temporal-shift (+1)
 */
const KEYWORD_VECTORS = {
  "human-sight":      [-0.9, -0.6, -0.5, -0.4, -0.2, -0.3],
  "representation":   [-0.3, -0.9, -0.4, -0.3, -0.2, -0.2],
  "degradation-loss": [ 0.2,  0.2,  0.4,  1.0,  0.3,  0.5],
  "gain-efficacy":    [ 0.4,  0.7,  0.5, -0.3,  0.2,  0.3],
  "temporal-shift":   [ 0.1,  0.1,  0.3,  0.4,  0.1,  1.0],
  "material-reality": [-0.3, -0.2, -0.3,  0.1, -0.9, -0.2],
  "circulation-flow": [ 0.2,  0.3,  1.0,  0.4,  0.4,  0.6],
  "remix-mutation":   [ 0.3,  0.4,  0.6,  0.9,  0.7,  0.6],
  "machine-agency":   [ 1.0,  0.8,  0.4,  0.2,  0.5,  0.4]
};

/**
 * Conjunto completo das 25 citações (E01 a E25) e respetivas keywords.
 */
const CITACOES = [
  {
    id: "E01",
    autor: "John Berger",
    obra: "Ways of Seeing, capítulo 1.",
    texto: "The relation between what we see and what we know is never settled. Each evening we see the sun set. We know that the earth is turning away from it. Yet the knowledge, the explanation, never quite fits the sight.",
    keywords: ["human-sight", "representation", "temporal-shift"]
  },
  {
    id: "E02",
    autor: "John Berger",
    obra: "Ways of Seeing, capítulo 1.",
    texto: "We only see what we look at. To look is an act of choice. As a result of this act, what we see is brought within our reach - though not necessarily within arm's reach. To touch something is to situate oneself in relation to it. We never look at just one thing.",
    keywords: ["human-sight", "material-reality"]
  },
  {
    id: "E03",
    autor: "John Berger",
    obra: "Ways of Seeing, capítulo 1.",
    texto: "An image is a sight which has been recreated or reproduced. It is an appearance, or a set of appearances, which has been detached from the place and time in which it first made its appearance and preserved - for a few moments or a few centuries. Every image embodies a way of seeing.",
    keywords: ["human-sight", "representation", "temporal-shift"]
  },
  {
    id: "E04",
    autor: "Hito Steyerl",
    obra: "Too Much World: Is the Internet Dead?",
    texto: "But by becoming real, most images are substantially altered. They get translated, twisted, bruised, and reconfigured. They change their outlook, entourage, and spin. A nail paint clip turns into an Instagram riot. An upload comes down as shitstorm. An animated GIF materializes as a pop-up airport transit gate.",
    keywords: ["degradation-loss", "remix-mutation", "material-reality"]
  },
  {
    id: "E05",
    autor: "Hito Steyerl",
    obra: "Too Much World: Is the Internet Dead?",
    texto: "By walking off-screen, images are twisted, dilapidated, incorporated, and reshuffled. They miss their targets, misunderstand their purpose, get shapes and colors wrong. They walk through, fall off, and fade back into screens.",
    keywords: ["degradation-loss", "remix-mutation", "circulation-flow"]
  },
  {
    id: "E06",
    autor: "Hito Steyerl",
    obra: "Too Much World: Is the Internet Dead?",
    texto: "While Borges wagered that the map might wither away, Baudrillard speculated that on the contrary, reality was disintegrating. In fact, both proliferate and confuse one another: on handheld devices, at checkpoints, and in between edits. Map and territory reach into one another to realize strokes on trackpads as theme parks or apartheid architecture.",
    keywords: ["representation", "material-reality", "remix-mutation"]
  },
  {
    id: "E07",
    autor: "Hito Steyerl",
    obra: "Too Much World: Is the Internet Dead?",
    texto: "Data, sounds, and images are now routinely transitioning beyond screens into a different state of matter. They surpass the boundaries of data channels and manifest materially. They incarnate as riots or products, as lens flares, high-rises, or pixelated tanks.",
    keywords: ["gain-efficacy", "material-reality", "circulation-flow"]
  },
  {
    id: "E08",
    autor: "Hito Steyerl",
    obra: "Too Much World: Is the Internet Dead?",
    texto: "The all-out internet condition is not an interface but an environment. Older media as well as imaged people, imaged structures, and image objects are embedded into networked matter. Networked space is itself a medium, or whatever one might call a medium’s promiscuous, posthumous state today. It is a form of life (and death) that contains, sublates, and archives all previous forms of media.",
    keywords: ["circulation-flow", "material-reality", "gain-efficacy"]
  },
  {
    id: "E09",
    autor: "Hito Steyerl",
    obra: "Too Much World: Is the Internet Dead?",
    texto: "So what does it mean if the internet has moved offline? It crossed the screen, multiplied displays, transcended networks and cables to be at once inert and inevitable. One could imagine shutting down all online access or user activity. We might be unplugged, but this doesn’t mean we’re off the hook.",
    keywords: ["machine-agency", "temporal-shift"]
  },
  {
    id: "E10",
    autor: "Paul Soulellis",
    obra: "Feed Time (2019).",
    texto: "As the world wide web expanded, the individual post continued to transition from physical space into a robust online medium, becoming the universal unit of early 2000s blogging and news. And the delivery of posted information in an organized, chronological form—the timeline—went on to become the basis of the feed.",
    keywords: ["temporal-shift", "circulation-flow", "gain-efficacy"]
  },
  {
    id: "E11",
    autor: "Paul Soulellis",
    obra: "Feed Time (2019).",
    texto: "Since the introduction of Facebook’s wall in 2006, the iPhone in 2007, and Tumblr in 2008, endless feeds of conversations, updates, pictures, videos, music, and recommendations have become the primary way to engage with network culture. Feeds are faster now, controlled algorithmically, so the new publishing paradigm is a condition of constant changeability and performance.",
    keywords: ["temporal-shift", "circulation-flow", "machine-agency"]
  },
  {
    id: "E12",
    autor: "Paul Soulellis",
    obra: "Feed Time (2019).",
    texto: "Rather, we swim through endless feeds and streams that serve up enormous accumulations of information in real time. We tend to these feeds, constantly adjusting and caring for them as though we own and control the data. The old publishing paradigm of the individually-authored post (the blog post, the daily post, “keep me posted”) is over.",
    keywords: ["circulation-flow", "human-sight", "degradation-loss"]
  },
  {
    id: "E13",
    autor: "Hito Steyerl",
    obra: "Too Much World: Is the Internet Dead?",
    texto: "Circulationism is not about the art of making an image, but of postproducing, launching, and accelerating it. It is about the public relations of images across social networks, about advertisement and alienation, and about being as suavely vacuous as possible.",
    keywords: ["degradation-loss", "circulation-flow", "remix-mutation"]
  },
  {
    id: "E14",
    autor: "Hito Steyerl",
    obra: "In Defense of the Poor Image",
    texto: "The poor image is a copy in motion. Its quality is bad, its resolution substandard. As it accelerates, it deteriorates. It is a ghost of an image, a preview, a thumbnail, an errant idea, an itinerant image distributed for free, squeezed through slow digital connections, compressed, reproduced, ripped, remixed, as well as copied and pasted into other channels of distribution.",
    keywords: ["degradation-loss", "circulation-flow", "remix-mutation"]
  },
  {
    id: "E15",
    autor: "Hito Steyerl",
    obra: "In Defense of the Poor Image",
    texto: "The poor image is a rag or a rip; an AVI or a JPEG, a lumpen proletarian in the class society of appearances, ranked and valued according to its resolution. The poor image has been uploaded, downloaded, shared, reformatted, and reedited. It transforms quality into accessibility, exhibition value into cult value, films into clips, contemplation into distraction.",
    keywords: ["degradation-loss", "gain-efficacy", "remix-mutation"]
  },
  {
    id: "E16",
    autor: "Hito Steyerl",
    obra: "In Defense of the Poor Image",
    texto: "Poor images are the contemporary Wretched of the Screen, the debris of audiovisual production, the trash that washes up on the digital economies’ shores. They testify to the violent dislocation, transferrals, and displacement of images—their acceleration and circulation within the vicious cycles of audiovisual capitalism.",
    keywords: ["degradation-loss", "circulation-flow", "material-reality"]
  },
  {
    id: "E17",
    autor: "Kate Crawford",
    obra: "Eating the Future: The Metabolic Logic of AI Slop",
    texto: "Jean Baudrillard once said the simulation comes first and ultimately replaces the real. This barely seems controversial. AI slop is full of revisionist realities, drawing mass attention before the real bombs drop. But in another sense, AI slop isn’t invested in the order of events or even looking like reality. The slop is not the territory: it just smothers it in synthetic goop.",
    keywords: ["representation", "remix-mutation", "degradation-loss"]
  },
  {
    id: "E18",
    autor: "Kate Crawford",
    obra: "Eating the Future: The Metabolic Logic of AI Slop",
    texto: "The AI slop aesthetic is more than a technical artifact or cultural curiosity. It’s the consumer-facing product of computational capitalism—created by transforming human culture into a standing reserve of data. Each uncanny image, synthetic influencer, and AI-generated article is part of a much wider transformation.",
    keywords: ["remix-mutation", "degradation-loss", "machine-agency"]
  },
  {
    id: "E19",
    autor: "Kate Crawford",
    obra: "Eating the Future: The Metabolic Logic of AI Slop",
    texto: "Slop is the product of a different kind of Krebs cycle. It begins when AI models are trained by devouring billions of images, videos, and texts from the internet, using neural networks with trillions of parameters that learn to identify patterns, relationships, and structures in the data. To digest all this requires staggering amounts of energy.",
    keywords: ["degradation-loss", "material-reality", "machine-agency"]
  },
  {
    id: "E20",
    autor: "Trevor Paglen",
    obra: "How to See Like a Machine: Images After AI, capítulo 1, «Invisible Images», p. 232.",
    texto: "The overwhelming majority of images are now made by machines for other machines, with humans rarely in the loop. The advent of machine-to-machine seeing, though happening right before our eyes, has by and large gone unnoticed—and where this tectonic shift has been identified, it has been poorly understood.",
    keywords: ["machine-agency", "human-sight", "temporal-shift"]
  },
  {
    id: "E21",
    autor: "Trevor Paglen",
    obra: "How to See Like a Machine: Images After AI, capítulo 1, «Invisible Images», p. 232.",
    texto: "What’s truly revolutionary about the advent of digital images is the fact that they are fundamentally machine-readable: They can only be seen by humans in special circumstances and for short periods of time. A photograph shot with a phone creates a machine-readable file that does not reflect light in such a way as to be perceptible to a human eye.",
    keywords: ["machine-agency", "human-sight", "material-reality"]
  },
  {
    id: "E22",
    autor: "Trevor Paglen",
    obra: "How to See Like a Machine: Images After AI, capítulo 1, «Invisible Images», p. 233.",
    texto: "In aggregate, AI systems have appropriated human visual culture and transformed it into a massive, flexible training set. The more images Facebook’s and Google’s AI systems ingest, the more accurate they become, and the more influence they have on everyday life. The trillions of images we’ve been trained to treat as human-to-human culture are the foundation for increasingly autonomous ways of seeing.",
    keywords: ["machine-agency", "gain-efficacy", "temporal-shift"]
  },
  {
    id: "E23",
    autor: "Trevor Paglen",
    obra: "How to See Like a Machine: Images After AI, capítulo 1, «Invisible Images», p. 234.",
    texto: "If we take a peek into the internal workings of machine vision systems, we find a menagerie of abstractions that seem completely alien to human perception. The machine-machine landscape is not one of representations so much as activations and operations. It’s constituted by active, performative relations much more than classically representational ones.",
    keywords: ["machine-agency", "gain-efficacy", "representation"]
  },
  {
    id: "E24",
    autor: "Trevor Paglen",
    obra: "How to See Like a Machine: Images After AI, capítulo 4, «Neural Activations», p. 257.",
    texto: "So let’s take a step back and return to one of our original questions: How can AI systems create images? The answer is that generative AI isn’t producing images per se. Instead, it’s producing visual triggers. Those triggers are designed to activate specific neural patterns in our brains. Our brains then quasi-hallucinate the visual perception of an image.",
    keywords: ["machine-agency", "gain-efficacy", "human-sight"]
  },
  {
    id: "E25",
    autor: "Trevor Paglen",
    obra: "How to See Like a Machine: Images After AI, conclusão, p. 296.",
    texto: "The image’s meaning is an aesthetic wrapper for its activation function. An AI-generated “photograph” of a hurricane victim does not primarily mean “suffering” or “government failure”; rather, it activates outrage, donations, political mobilization, or tribal confirmation. Understanding visual culture in the age of AI requires moving beyond human-centric semiotic frameworks.",
    keywords: ["machine-agency", "gain-efficacy", "representation"]
  }
];

/**
 * Calcula o vetor médio (centroid embedding) de uma citação
 * a partir dos vetores numéricos das suas keywords.
 */
function computeCitationEmbedding(keywords) {
  const numDims = DIMENSIONS.length;
  const sum = new Array(numDims).fill(0);
  let count = 0;

  keywords.forEach((kw) => {
    const vec = KEYWORD_VECTORS[kw];
    if (Array.isArray(vec) && vec.length === numDims) {
      for (let i = 0; i < numDims; i++) {
        sum[i] += vec[i];
      }
      count += 1;
    }
  });

  if (count === 0) return sum;
  return sum.map((val) => val / count);
}

/**
 * Calcula a proximidade percentual [0..100] entre dois vetores
 * usando similaridade do cosseno mascarada apenas pelas dimensões ativas.
 */
function computeProximityPercentage(vecA, vecB, activeMask) {
  let dot = 0;
  let normA = 0;
  let normB = 0;

  for (let i = 0; i < vecA.length; i++) {
    if (!activeMask[i]) continue;
    dot += vecA[i] * vecB[i];
    normA += vecA[i] * vecA[i];
    normB += vecB[i] * vecB[i];
  }

  if (normA === 0 || normB === 0) return 50;
  const cosine = dot / (Math.sqrt(normA) * Math.sqrt(normB));
  const clampedCosine = Math.max(-1, Math.min(1, cosine));
  return ((clampedCosine + 1) / 2) * 100;
}

// Pré-calcula o embedding 6D de cada citação no arranque
CITACOES.forEach((citation) => {
  citation.embedding = computeCitationEmbedding(citation.keywords);
});

// Estado da aplicação
let currentCitation = null;
let visitedIds = new Set();
let activeDimensions = [true, true, true, true, true, true];

// Estado de streaming e Auto-Feed (com token de geração para evitar timers órfãos)
let isStreaming = false;
let streamTimerId = null;
let streamGeneration = 0;
let finishCurrentStream = null;
let isAutoFeed = false;
let allowRepeats = false; // permite repetir citações já vistas quando não restam inéditas no intervalo
let autoFeedTimerId = null;

// Cursor visual durante o streaming
const cursorEl = document.createElement("span");
cursorEl.className = "llm-cursor";
cursorEl.setAttribute("aria-hidden", "true");

// Referências DOM
const runningTextEl = document.getElementById("running-text");
const minSliderEl = document.getElementById("proximity-min");
const maxSliderEl = document.getElementById("proximity-max");
const rangeEl = document.getElementById("proximity-range");
const rangeFillEl = document.getElementById("proximity-fill");
const rangeDragEl = document.getElementById("proximity-drag");
const readoutEl = document.getElementById("proximity-readout");
const dimensionTogglesEl = document.getElementById("dimension-toggles");
const dimHintEl = document.getElementById("dim-hint");
const autoFeedBtn = document.getElementById("btn-autofeed");
const nextBtn = document.getElementById("btn-next");
const repeatsBtn = document.getElementById("btn-repeats");
const proximityDotsEl = document.getElementById("proximity-dots");

function pickRandom(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function tokenizeText(text) {
  return text.match(/\S+\s*/g) || [text];
}

function clearAutoFeedTimer() {
  if (autoFeedTimerId !== null) {
    clearTimeout(autoFeedTimerId);
    autoFeedTimerId = null;
  }
}

function clearStreamTimer() {
  if (streamTimerId !== null) {
    clearTimeout(streamTimerId);
    streamTimerId = null;
  }
}

/**
 * Agenda a inserção automática da próxima citação quando o Auto-Feed está ativo
 * e nenhuma citação está atualmente a ser escrita.
 */
function scheduleAutoFeedStep() {
  clearAutoFeedTimer();
  if (!isAutoFeed || isStreaming) return;
  const scheduledGen = streamGeneration;
  autoFeedTimerId = setTimeout(() => {
    autoFeedTimerId = null;
    if (isAutoFeed && !isStreaming && scheduledGen === streamGeneration) {
      runAutoFeedStep();
    }
  }, 1100);
}

/**
 * Passo do Auto-Feed: escolhe um intervalo de proximidade aleatório, desliza as duas
 * alças até lá (os pontos sob as alças vão reagindo pelo caminho) e só depois insere a citação.
 */
let sliderAnimationId = null;

function cancelSliderAnimation() {
  if (sliderAnimationId !== null) {
    cancelAnimationFrame(sliderAnimationId);
    sliderAnimationId = null;
  }
}

function animateRangeTo(targetLow, targetHigh, duration, onDone) {
  cancelSliderAnimation();
  const startLow = Number(minSliderEl.value);
  const startHigh = Number(maxSliderEl.value);
  const startTime = performance.now();
  const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  const frame = (now) => {
    const t = Math.min(1, (now - startTime) / duration);
    const k = easeInOut(t);
    minSliderEl.value = (startLow + (targetLow - startLow) * k).toFixed(1);
    maxSliderEl.value = (startHigh + (targetHigh - startHigh) * k).toFixed(1);
    updateSliderReadout();
    if (t < 1) {
      sliderAnimationId = requestAnimationFrame(frame);
    } else {
      sliderAnimationId = null;
      onDone();
    }
  };
  sliderAnimationId = requestAnimationFrame(frame);
}

function pickRandomRange() {
  // Largura aleatória entre 10% e 35%, posicionada aleatoriamente na régua
  const width = 10 + Math.random() * 25;
  const low = Math.round(Math.random() * (100 - width) * 10) / 10;
  const high = Math.round((low + width) * 10) / 10;
  return { low, high };
}

function runAutoFeedStep() {
  // Procura um intervalo aleatório que contenha pelo menos uma citação elegível
  let range = null;
  for (let attempt = 0; attempt < 200 && !range; attempt++) {
    const candidate = pickRandomRange();
    if (getEligibleCitations(candidate.low, candidate.high).length > 0) range = candidate;
  }
  if (!range && getEligibleCitations(0, 100).length > 0) range = { low: 0, high: 100 };
  if (!range) {
    // Não resta nenhuma citação possível (todas vistas e repetições desligadas): pára o Auto-Feed
    if (isAutoFeed) toggleAutoFeed();
    return;
  }
  const { low, high } = range;
  const distance = Math.max(
    Math.abs(low - Number(minSliderEl.value)),
    Math.abs(high - Number(maxSliderEl.value))
  );
  const duration = 350 + distance * 8; // mais longe -> deslize mais longo
  const scheduledGen = streamGeneration;

  animateRangeTo(low, high, duration, () => {
    if (isAutoFeed && !isStreaming && scheduledGen === streamGeneration) {
      // Se entretanto o intervalo deixou de ter candidatas (ex.: dimensão alterada), tenta outro
      if (!handleNextStep()) scheduleAutoFeedStep();
    }
  });
}

/**
 * Título da obra para a legenda: remove capítulo, secção, páginas e ano,
 * mantendo apenas o nome do livro/ensaio (os dados originais ficam intactos).
 * Ex.: "How to See Like a Machine: Images After AI, capítulo 1, «Invisible Images», p. 232."
 *   -> "How to See Like a Machine: Images After AI"
 */
function cleanWorkTitle(obra) {
  return obra
    .replace(/,\s*(capítulo|cap\.|conclusão|introdução|p\.|pp\.).*$/i, "")
    .replace(/\s*\(\d{4}\)/g, "")
    .replace(/[\s.,;]+$/, "")
    .trim();
}

/**
 * Insere e anima uma citação no texto corrido, garantindo sempre a conclusão
 * do texto e o avanço subsequente mesmo em modo Auto-Feed ou clique rápido.
 */
function appendCitationToRunningText(citation, onComplete = null) {
  // Se já houver um stream ativo ao iniciar um novo passo, conclui-o imediatamente
  if (isStreaming && typeof finishCurrentStream === "function") {
    finishCurrentStream();
  }

  clearStreamTimer();
  clearAutoFeedTimer();

  streamGeneration += 1;
  const myGeneration = streamGeneration;

  // Cada citação ocupa o seu próprio bloco: o texto e, por baixo, a referência
  // (autor e obra), que só se revela ao passar o rato sobre o parágrafo
  const block = document.createElement("div");
  block.className = "group";

  const paragraph = document.createElement("p");
  const span = document.createElement("span");
  paragraph.appendChild(span);
  paragraph.appendChild(cursorEl);

  const captionWrap = document.createElement("div");
  captionWrap.className =
    "grid grid-rows-[0fr] opacity-0 group-hover:grid-rows-[1fr] group-hover:opacity-100 transition-all duration-300 ease-out";
  const caption = document.createElement("p");
  caption.className = "overflow-hidden text-sm sm:text-base font-normal tracking-normal leading-snug";
  const captionInner = document.createElement("span");
  captionInner.className = "block pt-2";
  const authorEl = document.createElement("span");
  authorEl.textContent = `${citation.autor} — `;
  const workEl = document.createElement("em");
  workEl.textContent = cleanWorkTitle(citation.obra);
  captionInner.append(authorEl, workEl);
  caption.appendChild(captionInner);
  captionWrap.appendChild(caption);

  block.append(paragraph, captionWrap);
  runningTextEl.appendChild(block);

  followText = true;
  scrollTextToEnd(true);

  const tokens = tokenizeText(citation.texto);
  let tokenIndex = 0;
  let completed = false;
  isStreaming = true;
  runningTextEl.classList.add("cursor-pointer");
  updateUIState();

  const completeNow = () => {
    if (completed || myGeneration !== streamGeneration) return;
    completed = true;
    clearStreamTimer();

    span.textContent = citation.texto;
    keepTextInView();
    isStreaming = false;
    finishCurrentStream = null;
    runningTextEl.classList.remove("cursor-pointer");

    if (cursorEl.parentNode) {
      cursorEl.parentNode.removeChild(cursorEl);
    }

    if (typeof onComplete === "function") {
      onComplete();
    }
    updateUIState();
    scheduleAutoFeedStep();
  };

  finishCurrentStream = completeNow;

  const streamNextToken = () => {
    if (completed || myGeneration !== streamGeneration) return;

    if (tokenIndex >= tokens.length) {
      completeNow();
      return;
    }

    const token = tokens[tokenIndex];
    span.textContent += token;
    tokenIndex += 1;
    keepTextInView();

    const endsWithPause = /[.,;:!?—-]\s*$/.test(token);
    const delay = endsWithPause
      ? 190 + Math.random() * 120
      : 50 + Math.random() * 55;

    streamTimerId = setTimeout(streamNextToken, delay);
  };

  streamNextToken();
}

/**
 * Rolagem automática do texto: cada nova citação (Continue ou Auto-Feed) leva a vista
 * até ao fim e segue a escrita token a token. Se o leitor rolar para cima durante
 * a escrita, deixa de seguir até à próxima citação.
 */
let followText = true;

function getScrollContainer() {
  const panel = document.getElementById("text-panel");
  // Em ecrãs largos o painel direito tem rolagem própria; em ecrãs estreitos rola a página
  if (panel && getComputedStyle(panel).overflowY !== "visible" && panel.scrollHeight > panel.clientHeight) {
    return panel;
  }
  return null;
}

function scrollTextToEnd(smooth = true) {
  const behavior = smooth ? "smooth" : "auto";
  const panel = getScrollContainer();
  if (panel) {
    panel.scrollTo({ top: panel.scrollHeight, behavior });
  } else {
    window.scrollTo({ top: document.documentElement.scrollHeight, behavior });
  }
}

function keepTextInView() {
  if (followText) scrollTextToEnd(true);
}

function stopFollowingText() {
  if (isStreaming) followText = false;
}

window.addEventListener("wheel", (e) => { if (e.deltaY < 0) stopFollowingText(); }, { passive: true });
window.addEventListener("touchmove", stopFollowingText, { passive: true });

/**
 * Desenha um ponto por citação na régua do slider, na posição de proximidade
 * (0%..100%) que essa citação tem em relação à última citação mostrada,
 * considerando apenas as dimensões ativas. Pontos sobrepostos empilham-se em linhas.
 * Os pontos são reutilizados entre renderizações, para que deslizem (animação CSS)
 * até à nova posição quando surge uma citação ou se altera uma dimensão.
 */
const DOT_ROW_HEIGHT_MAX = 13; // px entre linhas de pontos (máximo)
const DOT_ROW_HEIGHT_MIN = 5; // px (mínimo, em ecrãs muito baixos os pontos sobrepõem-se um pouco)
const DOT_SIZE_PX = 10;
const DOT_MIN_GAP = 2.5; // % mínima entre pontos na mesma linha (modo "stacked")
// Disposição dos pontos:
//   "own-row" — cada citação tem a sua linha fixa (ordem E01..E25); os pontos só deslizam na horizontal
//   "stacked" — linhas partilhadas; só se empilham quando se sobrepõem
const DOT_LAYOUT = "own-row";
const DOT_TRANSITION =
  "left 700ms cubic-bezier(0.22, 1, 0.36, 1), top 700ms cubic-bezier(0.22, 1, 0.36, 1), opacity 400ms ease, transform 150ms ease, background-color 300ms ease";
const dotElements = new Map(); // id da citação -> elemento do ponto

function getDotElement(citation) {
  let dot = dotElements.get(citation.id);
  if (dot) return dot;

  dot = document.createElement("button");
  dot.type = "button";
  dot.style.transition = DOT_TRANSITION;
  dot.style.opacity = "0";
  // Clicar num ponto dentro do intervalo mostra essa citação no texto;
  // pontos fora do intervalo não reagem ao clique
  dot.addEventListener("click", () => {
    if (dot.disabled || dot.classList.contains("dot-out-of-range") || dot.classList.contains("dot-locked")) return;
    cancelSliderAnimation();
    showCitation(citation);
  });
  proximityDotsEl.appendChild(dot);
  dotElements.set(citation.id, dot);
  return dot;
}

/**
 * Intervalo de proximidade atual [low, high] escolhido nas duas alças.
 */
function getProximityRange() {
  const a = Number(minSliderEl.value);
  const b = Number(maxSliderEl.value);
  return { low: Math.min(a, b), high: Math.max(a, b) };
}

/**
 * Atualiza o texto do intervalo, a barra preenchida entre as alças e os pontos.
 */
function updateSliderReadout() {
  const { low, high } = getProximityRange();
  const lowR = Math.round(low);
  const highR = Math.round(high);
  readoutEl.textContent = lowR === highR ? `${lowR}%` : `${lowR}–${highR}%`;
  rangeFillEl.style.left = `${low}%`;
  rangeFillEl.style.width = `${high - low}%`;
  rangeDragEl.style.left = `${low}%`;
  rangeDragEl.style.width = `${high - low}%`;
  updateDotRangeState();
  updateUIState();
}

/**
 * Esbate os pontos cujas citações ficam fora do intervalo escolhido.
 */
const THUMB_HALF_PX = 3; // meia largura da alça (6px)

function updateDotRangeState() {
  if (!proximityDotsEl) return;
  const { low, high } = getProximityRange();

  dotElements.forEach((dot) => {
    const value = Number(dot.dataset.proximity);
    const usable = !dot.disabled && !Number.isNaN(value);
    const outOfRange = usable && (value < low || value > high);
    // Dentro do intervalo, uma citação já vista só é clicável com "Allow repeats" ativo
    const locked = usable && !outOfRange && dot.dataset.visited === "true" && !allowRepeats;
    dot.classList.toggle("dot-out-of-range", outOfRange);
    dot.classList.toggle("dot-locked", locked);
  });
}


/**
 * Altura de cada linha de pontos: o máximo que cabe na área livre do painel esquerdo,
 * entre DOT_ROW_HEIGHT_MIN e DOT_ROW_HEIGHT_MAX.
 */
const proximityDotsAreaEl = document.getElementById("proximity-dots-area");

function getDotRowHeight(rowCount) {
  const available = proximityDotsAreaEl ? proximityDotsAreaEl.clientHeight : 0;
  if (!available || rowCount <= 1) return DOT_ROW_HEIGHT_MAX;
  const fit = (available - DOT_SIZE_PX) / (rowCount - 1);
  return Math.max(DOT_ROW_HEIGHT_MIN, Math.min(DOT_ROW_HEIGHT_MAX, fit));
}

// Recalcula as linhas quando a janela (e portanto a área livre) muda de tamanho
if (proximityDotsAreaEl && "ResizeObserver" in window) {
  new ResizeObserver(() => renderProximityDots()).observe(proximityDotsAreaEl);
}

function renderProximityDots() {
  if (!proximityDotsEl || !currentCitation) return;

  const entries = CITACOES
    .filter((c) => c.id !== currentCitation.id)
    .map((c) => ({
      citation: c,
      proximity: computeProximityPercentage(currentCitation.embedding, c.embedding, activeDimensions)
    }))
    .sort((a, b) => a.proximity - b.proximity);

  // 1.º passo: atribui uma linha a cada ponto
  const rowEnds = [];
  const rowOf = new Map();
  entries.forEach(({ citation, proximity }) => {
    let row;
    if (DOT_LAYOUT === "own-row") {
      row = CITACOES.indexOf(citation);
    } else {
      row = rowEnds.findIndex((end) => proximity - end >= DOT_MIN_GAP);
      if (row === -1) {
        row = rowEnds.length;
        rowEnds.push(proximity);
      } else {
        rowEnds[row] = proximity;
      }
    }
    rowOf.set(citation.id, row);
  });

  // 2.º passo: altura de linha ajustada ao espaço disponível (sem barra de rolagem no painel)
  const rowCount = DOT_LAYOUT === "own-row" ? CITACOES.length : Math.max(1, rowEnds.length);
  const rowHeight = getDotRowHeight(rowCount);

  // 3.º passo: posiciona e estiliza cada ponto
  entries.forEach(({ citation, proximity }) => {
    const row = rowOf.get(citation.id);
    const visited = visitedIds.has(citation.id);
    const isNew = !dotElements.has(citation.id);
    const dot = getDotElement(citation);

    dot.className = visited
      ? "absolute w-2.5 h-2.5 -translate-x-1/2 rounded-full border border-[#FF001C] bg-transparent hover:scale-150 cursor-pointer"
      : "absolute w-2.5 h-2.5 -translate-x-1/2 rounded-full border border-[#FF001C] bg-[#FF001C] hover:scale-150 cursor-pointer";
    dot.dataset.proximity = String(proximity);
    dot.dataset.visited = String(visited);
    dot.style.pointerEvents = "";
    dot.disabled = false;

    const label = `${citation.id} · ${citation.autor} — ${Math.round(proximity)}%${visited ? " (visited)" : ""}`;
    dot.title = label;
    dot.setAttribute("aria-label", label);

    const applyPosition = () => {
      dot.style.left = `${proximity}%`;
      dot.style.top = `${row * rowHeight}px`;
      dot.style.opacity = visited ? "0.6" : "1";
    };

    if (isNew) {
      // Primeiro aparecimento: coloca no sítio sem deslizar e faz apenas fade-in
      dot.style.left = `${proximity}%`;
      dot.style.top = `${row * rowHeight}px`;
      requestAnimationFrame(() => requestAnimationFrame(applyPosition));
    } else {
      applyPosition();
    }
  });

  // A citação atual não tem ponto: o seu ponto desvanece no lugar onde estava
  const currentDot = dotElements.get(currentCitation.id);
  if (currentDot) {
    currentDot.style.opacity = "0";
    currentDot.style.pointerEvents = "none";
    currentDot.disabled = true;
    currentDot.removeAttribute("title");
  }

  updateDotRangeState();
  updateUIState(); // a lista de candidatas no intervalo pode ter mudado

  proximityDotsEl.style.transition = "height 700ms cubic-bezier(0.22, 1, 0.36, 1)";
  proximityDotsEl.style.height = `${(rowCount - 1) * rowHeight + DOT_SIZE_PX}px`;
}

/**
 * Renderiza os botões de toggle para as 6 dimensões.
 */
function renderDimensionToggles() {
  const enabledCount = activeDimensions.filter(Boolean).length;
  dimHintEl.textContent = `${enabledCount} / ${DIMENSIONS.length} enabled`;

  dimensionTogglesEl.innerHTML = "";
  DIMENSIONS.forEach((dim) => {
    const isActive = activeDimensions[dim.index];
    const btn = document.createElement("button");
    btn.type = "button";
    btn.setAttribute("aria-pressed", String(isActive));
    btn.className = isActive
      ? "flex items-center justify-between px-3 py-2 text-xs font-mono rounded border border-stone-800 bg-stone-900 text-stone-50 transition-colors cursor-pointer text-left"
      : "flex items-center justify-between px-3 py-2 text-xs font-mono rounded border border-stone-200 bg-stone-100/70 text-stone-400 hover:border-stone-300 hover:text-stone-600 transition-colors cursor-pointer text-left";

    btn.innerHTML = `
      <span>${dim.label}</span>
      <span class="text-[10px] uppercase tracking-wider ml-2">${isActive ? "On" : "Off"}</span>
    `;

    btn.addEventListener("click", () => {
      const currentlyActive = activeDimensions.filter(Boolean).length;
      if (isActive && currentlyActive <= 1) {
        dimHintEl.textContent = "At least 1 dimension required";
        dimHintEl.classList.add("text-stone-800");
        setTimeout(() => {
          dimHintEl.classList.remove("text-stone-800");
          renderDimensionToggles();
        }, 1200);
        return;
      }
      activeDimensions[dim.index] = !isActive;
      renderDimensionToggles();
    });

    dimensionTogglesEl.appendChild(btn);
  });

  renderProximityDots();
}

/**
 * Atualiza o estado do botão Continue: só fica ativo se houver citações elegíveis no intervalo.
 */
function updateUIState() {
  const { low, high } = getProximityRange();
  const hasCandidates = getEligibleCitations(low, high).length > 0;
  nextBtn.disabled = isStreaming || !hasCandidates;
  nextBtn.title = hasCandidates ? "" : "No citations in the selected range";
  nextBtn.textContent = "Continue";
}

/**
 * Citações que podem surgir a seguir para um intervalo [low, high]:
 *  - as ainda não vistas cuja proximidade à última citação está dentro do intervalo;
 *  - se não houver nenhuma e "Allow repeats" estiver ativo, as já vistas dentro do intervalo.
 * A última citação mostrada nunca é candidata.
 */
function getEligibleCitations(low, high) {
  if (!currentCitation) return [];
  const inRange = CITACOES.filter((c) => {
    if (c.id === currentCitation.id) return false;
    const p = computeProximityPercentage(currentCitation.embedding, c.embedding, activeDimensions);
    return p >= low - 1e-6 && p <= high + 1e-6;
  });
  const unvisited = inRange.filter((c) => !visitedIds.has(c.id));
  if (unvisited.length > 0) return unvisited;
  return allowRepeats ? inRange : [];
}

/**
 * Seleciona ao acaso uma citação elegível no intervalo escolhido e mostra-a.
 * Se não houver nenhuma, não faz nada (o botão Continue fica desativado nesse caso).
 */
function handleNextStep() {
  if (!currentCitation) return;

  if (isStreaming && typeof finishCurrentStream === "function") {
    finishCurrentStream();
  }

  const { low, high } = getProximityRange();
  const pool = getEligibleCitations(low, high);
  if (pool.length === 0) {
    updateUIState();
    return false;
  }

  showCitation(pickRandom(pool));
  return true;
}

/**
 * Torna uma citação a atual: marca-a como vista, reposiciona os pontos e escreve-a no texto.
 * Usado tanto pelo Continue/Auto-Feed como pelo clique direto num ponto.
 */
function showCitation(citation) {
  if (isStreaming && typeof finishCurrentStream === "function") {
    finishCurrentStream();
  }
  currentCitation = citation;
  visitedIds.add(citation.id);
  renderProximityDots();

  appendCitationToRunningText(citation, updateUIState);
}

/**
 * Alterna o modo Auto-Feed para inserção contínua de citações.
 */
function toggleAutoFeed() {
  isAutoFeed = !isAutoFeed;
  autoFeedBtn.setAttribute("aria-pressed", String(isAutoFeed));
  autoFeedBtn.textContent = isAutoFeed ? "Auto-Feed: On" : "Auto-Feed: Off";
  autoFeedBtn.className = isAutoFeed
    ? "px-4 py-2.5 text-sm font-mono rounded border border-stone-800 bg-stone-200 text-stone-900 font-semibold transition-colors cursor-pointer"
    : "px-4 py-2.5 text-sm font-mono rounded border border-stone-300 bg-stone-100 text-stone-700 hover:bg-stone-200 transition-colors cursor-pointer";

  if (isAutoFeed) {
    if (!isStreaming) {
      runAutoFeedStep();
    }
  } else {
    clearAutoFeedTimer();
    cancelSliderAnimation();
  }
}

/**
 * Reinicia a montagem do texto corrido com uma nova citação inicial aleatória.
 */
function initExperience() {
  streamGeneration += 1;
  clearStreamTimer();
  clearAutoFeedTimer();
  isStreaming = false;
  finishCurrentStream = null;
  runningTextEl.classList.remove("cursor-pointer");
  if (cursorEl.parentNode) {
    cursorEl.parentNode.removeChild(cursorEl);
  }

  runningTextEl.innerHTML = "";
  visitedIds.clear();

  renderDimensionToggles();

  const initialCitation = pickRandom(CITACOES);
  currentCitation = initialCitation;
  visitedIds.add(initialCitation.id);
  renderProximityDots();

  appendCitationToRunningText(initialCitation, updateUIState);
}

// Se o utilizador agarrar o slider a meio de um deslize automático, o deslize para
// e o Auto-Feed retoma com um novo passo aleatório (não fica bloqueado)
rangeEl.addEventListener("pointerdown", () => {
  if (sliderAnimationId === null) return;
  cancelSliderAnimation();
  scheduleAutoFeedStep();
});

// As alças não se podem cruzar: o mínimo fica sempre ≤ máximo
minSliderEl.addEventListener("input", () => {
  if (Number(minSliderEl.value) > Number(maxSliderEl.value)) minSliderEl.value = maxSliderEl.value;
  updateSliderReadout();
});
maxSliderEl.addEventListener("input", () => {
  if (Number(maxSliderEl.value) < Number(minSliderEl.value)) maxSliderEl.value = minSliderEl.value;
  updateSliderReadout();
});

// Põe por cima a alça mais próxima do rato, para que ambas continuem agarráveis
// mesmo quando estão encostadas uma à outra
rangeEl.addEventListener("pointermove", (e) => {
  const rect = rangeEl.getBoundingClientRect();
  const usable = rect.width - THUMB_HALF_PX * 2;
  const value = ((e.clientX - rect.left - THUMB_HALF_PX) / usable) * 100;
  const { low, high } = getProximityRange();
  const preferMax = low === high ? value > low : Math.abs(value - high) < Math.abs(value - low);
  maxSliderEl.style.zIndex = preferMax ? "2" : "1";
  minSliderEl.style.zIndex = preferMax ? "1" : "2";
});

// Arrastar a zona entre as alças move o intervalo inteiro, mantendo a largura
let rangeDrag = null;

rangeDragEl.addEventListener("pointerdown", (e) => {
  e.preventDefault();
  const { low, high } = getProximityRange();
  rangeDrag = { pointerId: e.pointerId, startX: e.clientX, low, high };
  rangeDragEl.setPointerCapture(e.pointerId);
});

rangeDragEl.addEventListener("pointermove", (e) => {
  if (!rangeDrag || e.pointerId !== rangeDrag.pointerId) return;
  const usable = rangeEl.getBoundingClientRect().width - THUMB_HALF_PX * 2;
  const width = rangeDrag.high - rangeDrag.low;
  let delta = ((e.clientX - rangeDrag.startX) / usable) * 100;
  delta = Math.max(-rangeDrag.low, Math.min(100 - rangeDrag.high, delta));
  const newLow = rangeDrag.low + delta;
  minSliderEl.value = newLow.toFixed(1);
  maxSliderEl.value = (newLow + width).toFixed(1);
  updateSliderReadout();
});

const endRangeDrag = (e) => {
  if (!rangeDrag || e.pointerId !== rangeDrag.pointerId) return;
  rangeDrag = null;
};
rangeDragEl.addEventListener("pointerup", endRangeDrag);
rangeDragEl.addEventListener("pointercancel", endRangeDrag);

updateSliderReadout();

autoFeedBtn.addEventListener("click", toggleAutoFeed);

/**
 * Alterna "Allow repeats": quando ativo, citações já vistas podem voltar a surgir
 * se não restarem citações inéditas no intervalo escolhido.
 */
function toggleAllowRepeats() {
  allowRepeats = !allowRepeats;
  repeatsBtn.setAttribute("aria-pressed", String(allowRepeats));
  repeatsBtn.textContent = allowRepeats ? "Allow repeats: On" : "Allow repeats: Off";
  repeatsBtn.className = allowRepeats
    ? "px-4 py-2.5 text-sm font-mono rounded border border-stone-800 bg-stone-200 text-stone-900 font-semibold transition-colors cursor-pointer"
    : "px-4 py-2.5 text-sm font-mono rounded border border-stone-300 bg-stone-100 text-stone-700 hover:bg-stone-200 transition-colors cursor-pointer";
  updateDotRangeState();
  updateUIState();
}

repeatsBtn.addEventListener("click", toggleAllowRepeats);

// Botão (i): abre o ecrã de informação (ecrã inteiro, dividido em duas metades);
// fecha com o botão ×, com Escape
const infoBtn = document.getElementById("btn-info");
const infoOverlay = document.getElementById("info-overlay");
const infoCloseBtn = document.getElementById("btn-info-close");
const infoSourcesEl = document.getElementById("info-sources");

// Lista de fontes (autor + obra, sem repetições), gerada a partir das citações
function renderInfoSources() {
  const seen = new Set();
  infoSourcesEl.innerHTML = "";
  CITACOES.forEach((c) => {
    const work = cleanWorkTitle(c.obra);
    const key = `${c.autor}|${work}`;
    if (seen.has(key)) return;
    seen.add(key);
    const count = CITACOES.filter((o) => o.autor === c.autor && cleanWorkTitle(o.obra) === work).length;
    const li = document.createElement("li");
    const author = document.createElement("span");
    author.textContent = `${c.autor} — `;
    const title = document.createElement("em");
    title.textContent = work;
    const n = document.createElement("span");
    n.className = "block text-sm font-normal tracking-normal opacity-70";
    n.textContent = `${count} citation${count === 1 ? "" : "s"}`;
    li.append(author, title, n);
    infoSourcesEl.appendChild(li);
  });
}

// Coloca o botão fechar exatamente por cima do botão (i)
function placeInfoCloseButton() {
  const r = infoBtn.getBoundingClientRect();
  infoCloseBtn.style.left = `${r.left}px`;
  // Em ecrãs estreitos o (i) pode estar fora de vista: mantém o × sempre visível
  const top = Math.min(Math.max(r.top, 8), window.innerHeight - r.height - 8);
  infoCloseBtn.style.top = `${top}px`;
}

window.addEventListener("resize", () => {
  if (!infoOverlay.classList.contains("hidden")) placeInfoCloseButton();
});

function setInfoOpen(open) {
  if (open) placeInfoCloseButton();
  infoOverlay.classList.toggle("hidden", !open);
  infoBtn.setAttribute("aria-expanded", String(open));
  document.body.style.overflow = open ? "hidden" : "";
  if (open) infoCloseBtn.focus();
  else infoBtn.focus();
}

renderInfoSources();
infoBtn.addEventListener("click", () => setInfoOpen(true));
infoCloseBtn.addEventListener("click", () => setInfoOpen(false));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !infoOverlay.classList.contains("hidden")) setInfoOpen(false);
});
nextBtn.addEventListener("click", handleNextStep);

runningTextEl.addEventListener("click", () => {
  if (isStreaming && typeof finishCurrentStream === "function") {
    finishCurrentStream();
  }
});

window.addEventListener("DOMContentLoaded", initExperience);

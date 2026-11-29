const decks = {
  check: [
    {
      prompt: "मातृ + ऐश्वर्यम् = मातरैश्वर्यम्",
      status: "incorrect",
      result: "अशुद्धम्",
      answer: "मात्रैश्वर्यम्",
      rule: "Yan Sandhi: ऋ changes to र् before a different vowel, so ऋ + ऐ becomes र् + ऐ."
    },
    {
      prompt: "तव + औदार्यम् = तवौदार्यम्",
      status: "correct",
      result: "शुद्धम्",
      answer: "तवौदार्यम्",
      rule: "Vriddhi Sandhi: अ + औ combines as औ."
    },
    {
      prompt: "जिह्वौष्ठम् = जिहु + ओष्ठम्",
      status: "incorrect",
      result: "अशुद्धम्",
      answer: "जिह्वा + ओष्ठम् → जिह्वौष्ठम्",
      rule: "Vriddhi Sandhi: आ + ओ combines as औ. The first word is जिह्वा, not जिहु."
    },
    {
      prompt: "दधि + ओदनम् = दध्योदनम्",
      status: "correct",
      result: "शुद्धम्",
      answer: "दध्योदनम्",
      rule: "Yan Sandhi: इ changes to य् before ओ, giving य् + ओ."
    },
    {
      prompt: "वध्वैश्वर्यम् = वधू + ऐश्वर्यम्",
      status: "correct",
      result: "शुद्धम्",
      answer: "वध्वैश्वर्यम्",
      rule: "Yan Sandhi: ऊ changes to व् before ऐ."
    },
    {
      prompt: "सरयू + ओघः = सरय्विघः",
      status: "incorrect",
      result: "अशुद्धम्",
      answer: "सरयू + ओघः → सरय्वोघः",
      rule: "Yan Sandhi: ऊ changes to व् before ओ, giving व् + ओ."
    },
    {
      prompt: "व्यूढा = वि + ऊढा",
      status: "correct",
      result: "शुद्धम्",
      answer: "वि + ऊढा → व्यूढा",
      rule: "Yan Sandhi: इ changes to य् before ऊ."
    }
  ],
  compose: [
    {
      prompt: "तु + आत्मरतिः",
      answer: "त्वात्मरतिः",
      rule: "Yan Sandhi: उ changes to व् before आ."
    },
    {
      prompt: "पितृ + ओजः",
      answer: "पित्रोजः",
      rule: "Yan Sandhi: ऋ changes to र् before ओ."
    },
    {
      prompt: "कृष्ण + एकत्वम्",
      answer: "कृष्णैकत्वम्",
      rule: "Vriddhi Sandhi: अ + ए combines as ऐ."
    },
    {
      prompt: "लता + औषधम्",
      answer: "लतौषधम्",
      rule: "Vriddhi Sandhi: आ + औ combines as औ."
    },
    {
      prompt: "नरकाय + एव",
      answer: "नरकायैव",
      rule: "Vriddhi Sandhi: अ + ए combines as ऐ."
    },
    {
      prompt: "परम + औदार्यम्",
      answer: "परमौदार्यम्",
      rule: "Vriddhi Sandhi: अ + औ combines as औ."
    },
    {
      prompt: "कर्मणि + एव",
      answer: "कर्मण्येव",
      rule: "Yan Sandhi: इ changes to य् before ए."
    },
    {
      prompt: "अस्तु + अकर्मणि",
      answer: "अस्त्वकर्मणि",
      rule: "Yan Sandhi: उ changes to व् before अ."
    },
    {
      prompt: "सरयू + ओघः",
      answer: "सरय्वोघः",
      rule: "Yan Sandhi: ऊ changes to व् before ओ."
    },
    {
      prompt: "नदी + ओघः",
      answer: "नद्योघः",
      rule: "Yan Sandhi: ई changes to य् before ओ."
    },
    {
      prompt: "भवानी + औज्ज्वल्यम्",
      answer: "भवान्यौज्ज्वल्यम्",
      rule: "Yan Sandhi: ई changes to य् before औ."
    },
    {
      prompt: "इन्द्र + ऐरावतौ",
      answer: "इन्द्रैरावतौ",
      rule: "Vriddhi Sandhi: अ + ऐ combines as ऐ."
    }
  ]
};

const tabs = Array.from(document.querySelectorAll(".deck-tab"));
const panel = document.getElementById("practice-panel");
const count = document.getElementById("card-count");
const instruction = document.getElementById("card-instruction");
const prompt = document.getElementById("card-prompt");
const answer = document.getElementById("card-answer");
const previous = document.getElementById("previous-card");
const show = document.getElementById("show-answer");
const next = document.getElementById("next-card");
const restart = document.getElementById("restart-deck");

let activeDeck = "check";
let activeIndex = 0;

function renderCard() {
  const cards = decks[activeDeck];
  const card = cards[activeIndex];
  count.textContent = `Card ${activeIndex + 1} of ${cards.length}`;
  instruction.textContent = activeDeck === "check"
    ? "Is this pair correct? Decide before revealing the correction."
    : "Join the two word parts using the appropriate Sandhi rule.";
  prompt.textContent = card.prompt;
  answer.replaceChildren();

  if (activeDeck === "check") {
    const status = document.createElement("span");
    status.className = `answer-status ${card.status === "incorrect" ? "incorrect" : ""}`;
    status.textContent = card.result;
    answer.append(status);
  }

  const result = document.createElement("strong");
  result.className = "sanskrit";
  result.lang = "sa";
  result.textContent = card.answer;

  const explanation = document.createElement("span");
  explanation.textContent = card.rule;
  answer.append(result, explanation);
  answer.hidden = true;
  show.disabled = false;
  previous.disabled = activeIndex === 0;
  next.disabled = activeIndex === cards.length - 1;
}

function setDeck(deckName) {
  activeDeck = deckName;
  activeIndex = 0;
  tabs.forEach((tab) => {
    const selected = tab.dataset.deck === deckName;
    tab.classList.toggle("active", selected);
    tab.setAttribute("aria-selected", String(selected));
    tab.tabIndex = selected ? 0 : -1;
  });
  panel.setAttribute("aria-labelledby", `tab-${deckName}`);
  renderCard();
}

function moveCard(direction) {
  const targetIndex = activeIndex + direction;
  if (targetIndex < 0 || targetIndex >= decks[activeDeck].length) return;
  activeIndex = targetIndex;
  renderCard();
}

tabs.forEach((tab) => {
  tab.addEventListener("click", () => setDeck(tab.dataset.deck));
  tab.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    event.stopPropagation();
    const target = tabs.find((candidate) => candidate !== tab);
    target.focus();
    setDeck(target.dataset.deck);
  });
});

show.addEventListener("click", () => {
  answer.hidden = false;
  show.disabled = true;
});
previous.addEventListener("click", () => moveCard(-1));
next.addEventListener("click", () => moveCard(1));
restart.addEventListener("click", () => {
  activeIndex = 0;
  renderCard();
});

document.addEventListener("keydown", (event) => {
  if (event.altKey || event.ctrlKey || event.metaKey) return;
  const target = event.target;
  if (target instanceof HTMLElement && (
    target.isContentEditable ||
    target.tagName === "BUTTON" ||
    target.tagName === "INPUT" ||
    target.tagName === "TEXTAREA" ||
    target.tagName === "SELECT"
  )) return;

  if (event.code === "Space") {
    event.preventDefault();
    if (!answer.hidden) return;
    answer.hidden = false;
    show.disabled = true;
  } else if (event.key === "ArrowLeft") {
    moveCard(-1);
  } else if (event.key === "ArrowRight") {
    moveCard(1);
  }
});

renderCard();

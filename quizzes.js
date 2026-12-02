const questionSets = {
  sandhi: [
    {
      topic: "Ayādi Sandhi",
      prompt: "तस्मै + एव → तस्मायेव — which Sandhi?",
      options: ["यण्", "अयादि", "पूर्वरूप", "वृद्धि"],
      correct: 1,
      explanation: "ऐ becomes आय् before the following vowel: तस्मै → तस्माय्, then एव gives तस्मायेव."
    },
    {
      topic: "Pūrvarūpa Sandhi",
      prompt: "वन्दे + अहम् → वन्देऽहम् — which Sandhi?",
      options: ["अयादि", "गुण", "पूर्वरूप", "दीर्घ"],
      correct: 2,
      explanation: "Word-final ए remains before short अ; the अ is represented by avagraha (ऽ)."
    },
    {
      topic: "Ayādi Sandhi",
      prompt: "सूर्यचन्द्रौ + इव becomes…",
      options: ["सूर्यचन्द्रैव", "सूर्यचन्द्राविव", "सूर्यचन्द्रौव", "सूर्यचन्द्रेव"],
      correct: 1,
      explanation: "औ changes to आव् before इ: सूर्यचन्द्रौ + इव → सूर्यचन्द्राविव."
    },
    {
      topic: "Pūrvarūpa Sandhi",
      prompt: "मृगो + अस्ति becomes…",
      options: ["मृगवस्ति", "मृगौस्ति", "मृगोऽस्ति", "मृगास्ति"],
      correct: 2,
      explanation: "Final ओ stays before short अ; the अ becomes avagraha: मृगोऽस्ति."
    },
    {
      topic: "Ayādi Sandhi",
      prompt: "बालौ + ओजस्विनौ becomes…",
      options: ["बालावोजस्विनौ", "बालोजस्विनौ", "बालौजस्विनौ", "बालायोजस्विनौ"],
      correct: 0,
      explanation: "औ changes to आव् before ओ: बालौ + ओजस्विनौ → बालावोजस्विनौ."
    },
    {
      topic: "Ayādi Sandhi",
      prompt: "गुरो + आगच्छ becomes…",
      options: ["गुरोऽगच्छ", "गुरावागच्छ", "गुरवागच्छ", "गुरागच्छ"],
      correct: 2,
      explanation: "ओ changes to अव् before आ: गुरो + आगच्छ → गुरवागच्छ."
    },
    {
      topic: "Ayādi Sandhi",
      prompt: "द्वौ + इमौ becomes…",
      options: ["द्वैइमौ", "द्वाविमौ", "द्वोमौ", "द्वेमौ"],
      correct: 1,
      explanation: "औ changes to आव् before इ: द्वौ + इमौ → द्वाविमौ."
    },
    {
      topic: "Ayādi Sandhi",
      prompt: "फले + इच्छा becomes…",
      options: ["फलैच्छा", "फलिच्छा", "फलयिच्छा", "फलेच्छा"],
      correct: 2,
      explanation: "ए changes to अय् before इ: फले + इच्छा → फलयिच्छा."
    },
    {
      topic: "Sandhi in sequence",
      prompt: "कूटस्थः + अक्षरः becomes…",
      options: ["कूटस्थाक्षरः", "कूटस्थोऽक्षरः", "कूटस्थायक्षरः", "कूटस्थश्चक्षरः"],
      correct: 1,
      explanation: "Visarga first changes to ओ before अ; then Pūrvarūpa marks the following short अ with avagraha."
    },
    {
      topic: "Sandhi in sequence",
      prompt: "क्षरः + च + अक्षरः becomes…",
      options: ["क्षरश्चाक्षरः", "क्षरोऽक्षरः", "क्षरचाक्षरः", "क्षरश्चेक्षरः"],
      correct: 0,
      explanation: "Visarga becomes स् and then श् before च (Ścutva); next अ + अ combines to आ (Dīrgha)."
    },
    {
      topic: "Visarga and Pūrvarūpa",
      prompt: "कः + अपि becomes…",
      options: ["काऽपि", "कायपि", "कोऽपि", "केऽपि"],
      correct: 2,
      explanation: "The visarga form first becomes को + अपि; word-final ओ before short अ then takes avagraha: कोऽपि."
    },
    {
      topic: "Ayādi Sandhi",
      prompt: "देवौ + इति becomes…",
      options: ["देवीति", "देवोति", "देवाविति", "देवयिति"],
      correct: 2,
      explanation: "औ becomes आव् before इ: देवौ + इति → देवाविति. देवी + इति would instead be देवीति."
    },
    {
      topic: "Yan Sandhi",
      prompt: "मातृ + ऐश्वर्यम् becomes…",
      options: ["मात्रैश्वर्यम्", "मातैश्वर्यम्", "मातुरैश्वर्यम्", "मात्रेश्वर्यम्"],
      correct: 0,
      explanation: "ऋ changes to र् before a different vowel: मातृ + ऐश्वर्यम् → मात्रैश्वर्यम्."
    },
    {
      topic: "Yan Sandhi",
      prompt: "नदी + ओघः becomes…",
      options: ["नदीघः", "नद्योघः", "नदावोघः", "नदिओघः"],
      correct: 1,
      explanation: "ई changes to य् before ओ: नदी + ओघः → नद्योघः."
    },
    {
      topic: "Vriddhi Sandhi",
      prompt: "जिह्वा + ओष्ठम् becomes…",
      options: ["जिह्वोदनम्", "जिह्वोष्ठम्", "जिह्वौष्ठम्", "जिह्वयोष्ठम्"],
      correct: 2,
      explanation: "आ + ओ combines as औ: जिह्वा + ओष्ठम् → जिह्वौष्ठम्."
    },
    {
      topic: "Guna Sandhi",
      prompt: "एक + ऊनविंशतिः becomes…",
      options: ["एकूनविंशतिः", "एकोनविंशतिः", "एकाविंशतिः", "एकोनविंशत"],
      correct: 1,
      explanation: "अ + ऊ combines as ओ under Guna Sandhi: एक + ऊनविंशतिः → एकोनविंशतिः."
    },
    {
      topic: "Dīrgha Sandhi",
      prompt: "यदि + इच्छति becomes…",
      options: ["यदिच्छति", "यदीच्छति", "यद्यिच्छति", "यदेष्छति"],
      correct: 1,
      explanation: "इ + इ combines as ई: यदि + इच्छति → यदीच्छति."
    },
    {
      topic: "Pūrvarūpa or Ayādi?",
      prompt: "दीर्घे + अहनि → दीर्घेऽहनि. Why not Ayādi?",
      options: [
        "Final ए is followed by short अ, so Pūrvarūpa applies.",
        "ए always becomes अय् before a vowel.",
        "The two vowels combine as ए.",
        "This is Visarga Sandhi."
      ],
      correct: 0,
      explanation: "Pūrvarūpa applies specifically when final ए or ओ is followed by short अ. Other following vowels trigger Ayādi."
    }
  ],
  vibhakti: [
    {
      topic: "द्वितीया · object",
      prompt: "अहं ___ सूचयामि। (I inform the two teachers.)",
      options: ["गुरू", "गुरुभ्याम्", "गुर्वोः", "गुरुणा"],
      correct: 0,
      explanation: "सूचयामि takes the object in द्वितीया. For गुरु, the accusative dual is गुरू."
    },
    {
      topic: "चतुर्थी · recipient",
      prompt: "आवां ___ धनं दद्वः। (We two give money to the two teachers.)",
      options: ["गुर्वोः", "गुरुभ्याम्", "गुरू", "गुरुभिः"],
      correct: 1,
      explanation: "The recipient of दा is in चतुर्थी. गुरुभ्याम् is the dative dual form."
    },
    {
      topic: "षष्ठी · relationship",
      prompt: "___ आज्ञां श्रुत्वा छात्राः पठन्ति। (Having heard the two teachers' command…)",
      options: ["गुरू", "गुरुभ्याम्", "गुर्वोः", "गुरुषु"],
      correct: 2,
      explanation: "The command belongs to the two teachers, so the genitive dual षष्ठी is गुर्वोः."
    },
    {
      topic: "सप्तमी · verb use",
      prompt: "युवां ___ स्निह्यथः। (You two care for the two teachers.)",
      options: ["गुरू", "गुरुभ्याम्", "गुर्वोः", "गुरवः"],
      correct: 2,
      explanation: "स्निह् takes सप्तमी for the person loved. गुर्वोः is the locative dual; its form is identical to genitive dual."
    },
    {
      topic: "पञ्चमी · source",
      prompt: "यूयं ___ आशीर्वादं स्वीकुरुथ। (You all receive blessings from the two teachers.)",
      options: ["गुर्वोः", "गुरुभ्याम्", "गुरू", "गुरुषु"],
      correct: 1,
      explanation: "The source is पञ्चमी. गुरुभ्याम् is the ablative dual form (also used for instrumental and dative dual)."
    },
    {
      topic: "विना · accepted cases",
      prompt: "According to the homework, which case set can be used with विना?",
      options: ["Only प्रथमा", "द्वितीया, तृतीया, and पञ्चमी", "Only सप्तमी", "चतुर्थी and षष्ठी"],
      correct: 1,
      explanation: "The exercise accepts द्वितीया, तृतीया, or पञ्चमी with विना; गुरू and गुरुभ्याम् are listed examples."
    },
    {
      topic: "षष्ठी · possession",
      prompt: "वस्तूनाम् is which case and number?",
      options: ["द्वितीया बहुवचन", "षष्ठी बहुवचन", "सप्तमी द्विवचन", "तृतीया बहुवचन"],
      correct: 1,
      explanation: "वस्तूनाम् is the genitive plural: “of the objects.”"
    },
    {
      topic: "तृतीया · instrument",
      prompt: "शिशवः वस्तुभिः क्रीडन्ति। What is the case of वस्तुभिः?",
      options: ["तृतीया बहुवचन", "चतुर्थी बहुवचन", "पञ्चमी एकवचन", "सप्तमी बहुवचन"],
      correct: 0,
      explanation: "वस्तुभिः is instrumental plural, used here for the things the children play with."
    },
    {
      topic: "सप्तमी · location",
      prompt: "वस्तुषु सुगन्धः अस्ति। What is the case of वस्तुषु?",
      options: ["षष्ठी बहुवचन", "सप्तमी बहुवचन", "तृतीया बहुवचन", "प्रथमा बहुवचन"],
      correct: 1,
      explanation: "वस्तुषु is locative plural: सुगन्धः exists “in the objects.”"
    },
    {
      topic: "अस्थि · instrumental",
      prompt: "Choose an instrumental singular form of अस्थि for “with a bone.”",
      options: ["अस्थीनि", "अस्थ्ना", "अस्थिभ्यः", "अस्थ्नः"],
      correct: 1,
      explanation: "The homework lists अस्थ्ना and अस्थिना as instrumental singular forms."
    },
    {
      topic: "नपुंसकलिङ्ग · agreement",
      prompt: "वस्तु is neuter. Which forms are used for both nominative and accusative plural?",
      options: ["वस्तवः", "वस्तूनि", "वस्तुभिः", "वस्तूनाम्"],
      correct: 1,
      explanation: "Neuter nominative and accusative forms are identical; the plural is वस्तूनि."
    },
    {
      topic: "विशेषण agreement",
      prompt: "सा ___ शाटिकां धरति। Choose the adjective form that agrees with शाटिकाम्.",
      options: ["सुन्दरः", "सुन्दरम्", "सुन्दरीं", "सुन्दरे"],
      correct: 2,
      explanation: "शाटिकाम् is feminine accusative singular, so its adjective agrees in gender, case, and number: सुन्दरीं."
    },
    {
      topic: "कर्ता · subject",
      prompt: "In गुरुकुले गुरू स्तः, what case is गुरू?",
      options: ["द्वितीया द्विवचन", "प्रथमा द्विवचन", "षष्ठी द्विवचन", "सप्तमी बहुवचन"],
      correct: 1,
      explanation: "गुरू is the dual subject of स्तः, so it is प्रथमा द्विवचन."
    },
    {
      topic: "वचन agreement",
      prompt: "सुरभीणि कुतः आगच्छन्ति? Why is आगच्छन्ति used?",
      options: [
        "The subject is द्विवचन.",
        "The subject is प्रथमा बहुवचन and the verb agrees with it.",
        "The subject is सप्तमी बहुवचन.",
        "The verb is an imperative."
      ],
      correct: 1,
      explanation: "सुरभीणि is neuter nominative plural, so the verb must be plural: आगच्छन्ति, not the dual आगच्छतः."
    },
    {
      topic: "चतुर्थी · recipient",
      prompt: "In शिक्षकः छात्राय ज्ञानं ददाति, which role does छात्राय express?",
      options: ["The giver (प्रथमा)", "The recipient (चतुर्थी)", "The object (द्वितीया)", "The source (पञ्चमी)"],
      correct: 1,
      explanation: "छात्राय is dative singular and identifies the recipient of the knowledge."
    }
  ]
};

const tabs = Array.from(document.querySelectorAll(".quiz-tab"));
const panel = document.getElementById("quiz-panel");
const questionCount = document.getElementById("question-count");
const scoreCount = document.getElementById("score-count");
const progressTrack = document.querySelector(".quiz-progress-track");
const progressValue = document.getElementById("progress-value");
const questionArea = document.getElementById("question-area");
const topic = document.getElementById("question-topic");
const prompt = document.getElementById("question-prompt");
const instruction = document.getElementById("question-instruction");
const optionsContainer = document.getElementById("answer-options");
const feedback = document.getElementById("answer-feedback");
const results = document.getElementById("quiz-results");
const nextButton = document.getElementById("next-question");
const restartButton = document.getElementById("restart-quiz");

let activeQuiz = "sandhi";
let questionIndex = 0;
let score = 0;
let answered = false;
let missedQuestions = [];

function renderQuestion() {
  const questions = questionSets[activeQuiz];
  questionIndex = Math.min(questionIndex, questions.length - 1);
  const question = questions[questionIndex];
  questionCount.textContent = `Question ${questionIndex + 1} of ${questions.length}`;
  scoreCount.textContent = `Score ${score}`;
  const percent = Math.round((questionIndex / questions.length) * 100);
  progressTrack.setAttribute("aria-valuenow", String(percent));
  progressValue.style.width = `${percent}%`;
  topic.textContent = question.topic;
  prompt.textContent = question.prompt;
  instruction.textContent = "Choose one answer:";
  feedback.replaceChildren();
  feedback.hidden = true;
  optionsContainer.replaceChildren();
  answered = false;
  nextButton.disabled = true;
  nextButton.textContent = "Choose an answer";

  question.options.forEach((option, optionIndex) => {
    const button = document.createElement("button");
    button.className = "answer-option";
    button.type = "button";
    button.textContent = option;
    button.addEventListener("click", () => selectAnswer(optionIndex));
    optionsContainer.append(button);
  });
}

function selectAnswer(selectedIndex) {
  if (answered) return;
  answered = true;
  const question = questionSets[activeQuiz][questionIndex];
  const correct = selectedIndex === question.correct;
  if (correct) {
    score += 1;
  } else {
    missedQuestions.push(question);
  }

  Array.from(optionsContainer.children).forEach((button, index) => {
    button.disabled = true;
    if (index === question.correct) button.classList.add("is-correct");
    if (index === selectedIndex && !correct) button.classList.add("is-incorrect");
  });

  const title = document.createElement("strong");
  title.textContent = correct ? "Correct!" : "Not quite";
  const detail = document.createElement("span");
  detail.textContent = correct
    ? question.explanation
    : `Correct answer: ${question.options[question.correct]}. ${question.explanation}`;
  feedback.className = `answer-feedback ${correct ? "feedback-correct" : "feedback-incorrect"}`;
  feedback.append(title, detail);
  feedback.hidden = false;
  scoreCount.textContent = `Score ${score}`;
  nextButton.disabled = false;
  nextButton.textContent = questionIndex === questionSetLength() - 1 ? "See results" : "Next question";
  nextButton.focus();
}

function questionSetLength() {
  return questionSets[activeQuiz].length;
}

function showResults() {
  const total = questionSetLength();
  const percent = Math.round((score / total) * 100);
  questionArea.hidden = true;
  results.replaceChildren();
  const mark = document.createElement("span");
  mark.className = "result-mark";
  mark.textContent = percent >= 80 ? "✓" : "↻";
  const heading = document.createElement("h2");
  heading.textContent = percent >= 80 ? "Excellent work!" : "Keep practising";
  const summary = document.createElement("p");
  summary.className = "result-score";
  summary.textContent = `You scored ${score} out of ${total} (${percent}%).`;
  const encouragement = document.createElement("p");
  encouragement.textContent = missedQuestions.length
    ? "Review the questions below, then restart the quiz to try again."
    : "Perfect score. You can restart for another round or switch quiz topics.";
  results.append(mark, heading, summary, encouragement);

  if (missedQuestions.length) {
    const review = document.createElement("div");
    review.className = "missed-review";
    const reviewTitle = document.createElement("h3");
    reviewTitle.textContent = "Review these topics";
    review.append(reviewTitle);
    missedQuestions.forEach((question) => {
      const item = document.createElement("p");
      item.textContent = `${question.topic}: ${question.options[question.correct]} — ${question.explanation}`;
      review.append(item);
    });
    results.append(review);
  }

  progressTrack.setAttribute("aria-valuenow", "100");
  progressValue.style.width = "100%";
  questionCount.textContent = "Quiz complete";
  scoreCount.textContent = `Score ${score} / ${total}`;
  nextButton.disabled = true;
  nextButton.textContent = "Quiz complete";
  results.hidden = false;
}

function advanceQuestion() {
  if (!answered) return;
  if (questionIndex === questionSetLength() - 1) {
    showResults();
    return;
  }
  questionIndex += 1;
  renderQuestion();
}

function setQuiz(quizName) {
  activeQuiz = quizName;
  questionIndex = 0;
  score = 0;
  answered = false;
  missedQuestions = [];
  tabs.forEach((tab) => {
    const selected = tab.dataset.quiz === quizName;
    tab.classList.toggle("active", selected);
    tab.setAttribute("aria-selected", String(selected));
    tab.tabIndex = selected ? 0 : -1;
  });
  panel.setAttribute("aria-labelledby", `tab-${quizName}`);
  results.hidden = true;
  questionArea.hidden = false;
  renderQuestion();
}

tabs.forEach((tab) => {
  tab.addEventListener("click", () => setQuiz(tab.dataset.quiz));
  tab.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    event.stopPropagation();
    const target = tabs.find((candidate) => candidate !== tab);
    target.focus();
    setQuiz(target.dataset.quiz);
  });
});

nextButton.addEventListener("click", advanceQuestion);
restartButton.addEventListener("click", () => setQuiz(activeQuiz));

renderQuestion();

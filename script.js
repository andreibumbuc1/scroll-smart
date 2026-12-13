const questions = [
  {
    difficulty: "UȘOR", seconds: 30,
    question: "Ce înseamnă să folosești conținutul short-form în mod echilibrat?",
    context: "Gândește-te la diferența dintre a alege conștient să urmărești câteva clipuri și a derula fără să observi cât timp trece.",
    answers: ["Să urmărești clipuri fără nicio limită.", "Să alegi cât timp urmărești și să păstrezi timp pentru alte activități.", "Să nu mai folosești niciodată internetul.", "Să verifici telefonul de fiecare dată când apare o notificare."],
    correct: 1, explanation: "Corect! Echilibrul înseamnă să folosești tehnologia cu un scop și să lași loc pentru școală, odihnă, mișcare și prieteni."
  },
  {
    difficulty: "UȘOR", seconds: 30,
    question: "De ce este util să stabilești o limită de timp înainte să deschizi o aplicație cu videoclipuri scurte?",
    context: "Clipurile se succed rapid, iar uneori poți continua să urmărești fără să observi cât timp a trecut.",
    answers: ["Pentru că aplicația nu va mai funcționa.", "Pentru că toate clipurile devin educative.", "Pentru a avea un reper și a evita să petreci mai mult timp decât ți-ai propus.", "Pentru a primi mai multe notificări."],
    correct: 2, explanation: "Exact! O limită stabilită dinainte te ajută să-ți amintești ce ai planificat și să te oprești la momentul ales."
  },
  {
    difficulty: "MEDIU", seconds: 40,
    question: "Ai de citit un capitol pentru școală, dar telefonul se aprinde des cu notificări. Ce alegere te poate ajuta să te concentrezi?",
    context: "Întreruperile dese te pot face să pierzi firul ideilor și să ai nevoie de timp ca să revii la ce citeai.",
    answers: ["Să activezi modul Nu deranja și să lași telefonul deoparte până termini o parte din lectură.", "Să deschizi fiecare notificare imediat.", "Să citești și să urmărești clipuri în același timp.", "Să lași toate aplicațiile deschise."],
    correct: 0, explanation: "Bine! Reducerea întreruperilor te poate ajuta să rămâi la aceeași activitate și să înțelegi mai bine ce citești."
  },
  {
    difficulty: "MEDIU", seconds: 40,
    question: "Cum poate derularea continuă să îți afecteze organizarea timpului?",
    context: "Un singur clip este scurt, însă următorul pornește imediat și este ușor să uiți de planul inițial.",
    answers: ["Face ca toate activitățile să dureze mai puțin.", "Poate consuma timpul rezervat temelor, somnului sau altor activități.", "Îți organizează automat programul.", "Nu poate influența niciodată programul zilnic."],
    correct: 1, explanation: "Corect! De aceea este util să verifici timpul petrecut online și să alegi o oră la care te oprești."
  },
  {
    difficulty: "MEDIU", seconds: 40,
    question: "Care este o alegere potrivită înainte de culcare?",
    context: "Seara, notificările și conținutul captivant te pot face să amâni ora la care mergi la somn.",
    answers: ["Să urmărești clipuri până adormi cu telefonul în mână.", "Să verifici fiecare notificare imediat.", "Să lași telefonul deoparte cu puțin timp înainte de somn și să alegi o activitate liniștită.", "Să începi un maraton de videoclipuri."],
    correct: 2, explanation: "Așa este! O rutină mai liniștită și o pauză de la ecran înainte de culcare pot susține un program de somn mai regulat."
  },
  {
    difficulty: "MEDIU", seconds: 45,
    question: "De ce poate fi dificil să revii la o temă după multe întreruperi?",
    context: "Când îți muți atenția de la o activitate la alta, trebuie să-ți amintești din nou unde ai rămas și ce aveai de făcut.",
    answers: ["Pentru că tema se schimbă singură.", "Pentru că fiecare întrerupere poate rupe firul activității și îți poate cere timp ca să te reconcentrezi.", "Pentru că telefonul șterge tema.", "Pentru că pauzele sunt întotdeauna dăunătoare."],
    correct: 1, explanation: "Exact. Pauzele planificate sunt utile, dar întreruperile dese și neintenționate pot face mai grea reluarea unei sarcini."
  },
  {
    difficulty: "DIFICIL", seconds: 60,
    question: "Un prieten spune: «Toate videoclipurile scurte sunt rele și trebuie interzise». Care răspuns este cel mai echilibrat?",
    context: "Unele clipuri pot fi amuzante sau educative. Efectul depinde de conținut, de timpul petrecut și de felul în care este folosită aplicația.",
    answers: ["Are dreptate: orice clip scurt este dăunător.", "Nu contează deloc cât timp petreci online.", "Videoclipurile scurte pot fi utile sau distractive, dar este important să existe limite și echilibru.", "Singura soluție este să renunțăm la toate dispozitivele."],
    correct: 2, explanation: "Foarte bine! O abordare echilibrată nu demonizează tehnologia, ci încurajează alegeri conștiente și limite sănătoase."
  },
  {
    difficulty: "DIFICIL", seconds: 60,
    question: "Observi că ai petrecut mai mult timp decât ai vrut pe o platformă. Ce pas practic poți face?",
    context: "Scopul nu este să te învinovățești, ci să înțelegi ce s-a întâmplat și să alegi o schimbare realistă.",
    answers: ["Să ignori situația și să continui la fel.", "Să verifici raportul de utilizare, să alegi o limită realistă și să încerci din nou.", "Să renunți la toate activitățile care îți plac.", "Să ascunzi timpul petrecut online."],
    correct: 1, explanation: "Corect! Observarea obiceiurilor este primul pas. Apoi poți stabili o limită potrivită și poți urmări dacă te ajută."
  },
  {
    difficulty: "DIFICIL", seconds: 60,
    question: "Care variantă arată cel mai bine o pauză digitală care chiar te ajută să te deconectezi?",
    context: "O pauză de la un ecran este mai eficientă dacă alegi o activitate diferită, nu doar treci de la o aplicație la alta.",
    answers: ["Închizi o aplicație și deschizi imediat alta.", "Continui să citești comentarii la alte clipuri.", "Te ridici, bei apă, te miști puțin sau vorbești cu cineva față în față.", "Verifici telefonul la fiecare minut."],
    correct: 2, explanation: "Da! Mișcarea, hidratarea, aerul liber și conversațiile față în față sunt exemple de pauze reale de la ecran."
  },
  {
    difficulty: "DIFICIL", seconds: 60,
    question: "Dacă îți este greu să respecți limitele de timp pe care ți le-ai propus, ce ar fi bine să faci?",
    context: "Obiceiurile se schimbă treptat. Uneori este mai ușor să găsești o soluție împreună cu un adult de încredere.",
    answers: ["Să te cerți și să renunți la orice încercare.", "Să ceri sprijinul unui părinte, profesor sau adult de încredere și să faceți un plan realist.", "Să nu mai vorbești cu nimeni despre asta.", "Să mărești timpul petrecut pe aplicație."],
    correct: 1, explanation: "Foarte bine! Sprijinul unei persoane de încredere te poate ajuta să găsești limite potrivite și ușor de respectat."
  }
  ,{
    difficulty: "UȘOR", seconds: 40,
    question: "Ce descrie cel mai bine conținutul long-form?",
    context: "Gândește-te la diferența dintre un clip foarte scurt și un material care dezvoltă un subiect cu explicații și exemple.",
    answers: ["Un material mai lung, care aprofundează o temă", "Orice videoclip care are multe vizualizări", "O succesiune de clipuri fără legătură", "Un videoclip care nu oferă nicio explicație"],
    correct: 0, explanation: "Corect! Long-form înseamnă conținut mai amplu, precum documentare, lecții, interviuri sau tutoriale. Lungimea nu garantează calitatea: contează și sursa și informațiile."
  },
  {
    difficulty: "MEDIU", seconds: 45,
    question: "De ce te poate ajuta un tutorial video complet atunci când înveți o abilitate nouă?",
    context: "Imaginează-ți că înveți să programezi, să desenezi sau să realizezi un experiment.",
    answers: ["Pentru că nu trebuie să fii atent la pași", "Pentru că poate arăta etapele în ordine și poate explica de ce se face fiecare", "Pentru că orice tutorial este automat corect", "Pentru că înlocuiește complet exercițiul practic"],
    correct: 1, explanation: "Exact! Un tutorial bine realizat poate prezenta pașii, explicațiile și exemplele. Verifică totuși cine l-a creat și exersează ceea ce ai învățat."
  },
  {
    difficulty: "MEDIU", seconds: 50,
    question: "Care este o metodă bună de a urmări un documentar sau o lecție mai lungă?",
    context: "Scopul nu este să lași videoclipul să ruleze în fundal, ci să înțelegi ideile importante.",
    answers: ["Să derulezi mereu până la final", "Să faci și alte activități care îți distrag atenția", "Să urmărești cu un scop, să iei notițe și să verifici ce ai înțeles", "Să crezi orice afirmație fără să o verifici"],
    correct: 2, explanation: "Foarte bine! Un scop clar, notițele și verificarea informațiilor transformă vizionarea într-o activitate activă."
  },
  {
    difficulty: "DIFICIL", seconds: 60,
    question: "Un videoclip durează 40 de minute. Înseamnă automat că este mai bun decât unul de 30 de secunde?",
    context: "Un material lung poate fi superficial, iar un clip scurt poate explica foarte bine o singură idee.",
    answers: ["Da, cu cât este mai lung, cu atât este mai corect", "Nu. Contează calitatea, exactitatea, sursa și dacă materialul îți oferă informații utile", "Da, pentru că materialele scurte nu pot educa", "Nu contează deloc cine a publicat materialul"],
    correct: 1, explanation: "Corect! Nu durata decide singură valoarea. Caută explicații clare, surse credibile și informații care pot fi verificate."
  },
  {
    difficulty: "DIFICIL", seconds: 60,
    question: "Care plan arată cel mai bine un echilibru între short-form, long-form și viața de zi cu zi?",
    context: "Tehnologia poate fi utilă, dar trebuie să rămână loc pentru somn, școală, mișcare, hobby-uri și prieteni.",
    answers: ["Să urmărești clipuri scurte ori de câte ori apare o notificare", "Să înlocuiești toate activitățile cu documentare", "Să alegi conținut cu un scop, să alternezi cu pauze și activități offline și să respecți un plan stabilit cu familia", "Să urmărești doar videoclipuri lungi, indiferent de calitate"],
    correct: 2, explanation: "Excelent! Long-form poate aduce explicații mai ample, dar echilibrul este esențial. Alege conștient, verifică sursele și păstrează timp pentru viața din afara ecranului."
  }

];

const startButton = document.getElementById("startButton");
const nextButton = document.getElementById("nextButton");
const restartButton = document.getElementById("restartButton");
const quizStart = document.getElementById("quizStart");
const quizArea = document.getElementById("quizArea");
const quizResult = document.getElementById("quizResult");
const questionCounter = document.getElementById("questionCounter");
const progressBar = document.getElementById("progressBar");
const difficultyLabel = document.getElementById("difficultyLabel");
const timerValue = document.getElementById("timerValue");
const timerMessage = document.getElementById("timerMessage");
const timerRow = document.querySelector(".timer-row");
const questionText = document.getElementById("questionText");
const questionContext = document.getElementById("questionContext");
const answersContainer = document.getElementById("answers");
const feedback = document.getElementById("feedback");
const finalScore = document.getElementById("finalScore");
const resultTitle = document.getElementById("resultTitle");
const resultMessage = document.getElementById("resultMessage");

let currentQuestion = 0;
let score = 0;
let secondsLeft = 0;
let timerId = null;
let answered = false;

function startQuiz() {
  currentQuestion = 0;
  score = 0;
  quizStart.hidden = true;
  quizResult.hidden = true;
  quizArea.hidden = false;
  showQuestion();
}

function showQuestion() {
  stopTimer();
  answered = false;
  const item = questions[currentQuestion];
  questionCounter.textContent = `ÎNTREBAREA ${currentQuestion + 1} / ${questions.length}`;
  progressBar.style.width = `${(currentQuestion / questions.length) * 100}%`;
  difficultyLabel.textContent = item.difficulty;
  difficultyLabel.className = "difficulty-pill" + (item.difficulty === "MEDIU" ? " medium" : item.difficulty === "DIFICIL" ? " hard" : "");
  questionText.textContent = item.question;
  questionContext.textContent = item.context;
  feedback.textContent = "";
  feedback.className = "feedback";
  nextButton.disabled = true;
  nextButton.innerHTML = currentQuestion === questions.length - 1 ? 'Vezi rezultatul <span>→</span>' : 'Următoarea întrebare <span>→</span>';
  answersContainer.innerHTML = "";

  item.answers.forEach((answer, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "answer-option";
    button.innerHTML = `<span class="answer-letter">${String.fromCharCode(65 + index)}</span><span></span>`;
    button.querySelector("span:last-child").textContent = answer;
    button.addEventListener("click", () => chooseAnswer(index));
    answersContainer.appendChild(button);
  });

  secondsLeft = item.seconds;
  updateTimer();
  timerMessage.textContent = "Ai timp să citești și să te gândești.";
  timerRow.classList.remove("urgent");
  startTimer();
}

function startTimer() {
  stopTimer();
  timerId = window.setInterval(() => {
    secondsLeft -= 1;
    updateTimer();
    if (secondsLeft <= 0) {
      stopTimer();
      if (!answered) handleTimeout();
    }
  }, 1000);
}

function stopTimer() {
  if (timerId !== null) {
    window.clearInterval(timerId);
    timerId = null;
  }
}

function updateTimer() {
  timerValue.textContent = secondsLeft;
  if (secondsLeft <= 10) {
    timerRow.classList.add("urgent");
    timerMessage.textContent = "Mai ai puțin timp. Alege cu atenție!";
  } else {
    timerRow.classList.remove("urgent");
  }
}

function chooseAnswer(selectedIndex) {
  if (answered) return;
  answered = true;
  stopTimer();
  const item = questions[currentQuestion];
  const buttons = [...answersContainer.querySelectorAll(".answer-option")];
  buttons.forEach((button, index) => {
    button.disabled = true;
    if (index === item.correct) button.classList.add("correct");
    if (index === selectedIndex && selectedIndex !== item.correct) button.classList.add("wrong");
  });

  if (selectedIndex === item.correct) {
    score += 10;
    feedback.textContent = "Corect! " + item.explanation;
    feedback.className = "feedback";
  } else {
    feedback.textContent = "Nu chiar. " + item.explanation;
    feedback.className = "feedback error";
  }
  finishQuestion();
}

function handleTimeout() {
  answered = true;
  const item = questions[currentQuestion];
  const buttons = [...answersContainer.querySelectorAll(".answer-option")];
  buttons.forEach((button, index) => {
    button.disabled = true;
    if (index === item.correct) button.classList.add("correct");
  });
  feedback.textContent = `Timpul a expirat. Răspunsul corect era: ${item.answers[item.correct]}. ${item.explanation}`;
  feedback.className = "feedback error";
  timerMessage.textContent = "Timpul s-a încheiat.";
  finishQuestion();
}

function finishQuestion() {
  progressBar.style.width = `${((currentQuestion + 1) / questions.length) * 100}%`;
  nextButton.disabled = false;
}

function goNext() {
  if (!answered) return;
  if (currentQuestion < questions.length - 1) {
    currentQuestion += 1;
    showQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  stopTimer();
  quizArea.hidden = true;
  quizResult.hidden = false;
  progressBar.style.width = "100%";
  finalScore.textContent = score;
  if (score >= 135) {
    resultTitle.textContent = "Excelent! Ești Scroll Smart!";
    resultMessage.textContent = "Ai înțeles foarte bine cum să păstrezi echilibrul digital și să alegi conținut valoros. Continuă să faci alegeri conștiente!";
  } else if (score >= 90) {
    resultTitle.textContent = "Foarte bine! Ești pe drumul cel bun.";
    resultMessage.textContent = "Ai prins ideile importante. Recitește cele 10 recomandări și vezi ce obicei poți încerca de azi.";
  } else {
    resultTitle.textContent = "Un început bun!";
    resultMessage.textContent = "Acum ai câteva idei noi despre atenție și echilibrul digital. Recitește ghidul și încearcă din nou!";
  }
}

startButton.addEventListener("click", startQuiz);
nextButton.addEventListener("click", goNext);
restartButton.addEventListener("click", startQuiz);

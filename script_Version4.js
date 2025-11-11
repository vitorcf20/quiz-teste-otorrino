const altLabels = ["A", "B", "C", "D"];

const quizData = [
  {
    question: "Qual é a principal função do sistema vestibular?",
    options: [
      "Detectar sons e transmiti-los ao cérebro.",
      "Informar ao sistema nervoso central sobre a posição e os movimentos da cabeça.",
      "Controlar os movimentos voluntários dos olhos.",
      "Regular a pressão dos fluidos dentro da orelha interna."
    ],
    correct: 1,
    rationale: "O sistema vestibular atua como um sensor de movimento, detectando acelerações lineares e angulares da cabeça para informar o SNC."
  },
  {
    question: "O labirinto ósseo é preenchido por qual fluido e qual a sua composição iónica principal?",
    options: [
      "Endolinfa, rica em potássio e pobre em sódio.",
      "Perilinfa, rica em potássio e pobre em sódio.",
      "Endolinfa, rica em sódio e pobre em potássio.",
      "Perilinfa, rica em sódio e pobre em potássio."
    ],
    correct: 3,
    rationale: "A perilinfa preenche o labirinto ósseo, circunda o labirinto membranoso e a sua composição é semelhante à do líquor, com alta concentração de sódio e baixa de potássio."
  },
  {
    question: "Qual estrutura do labirinto membranoso é responsável pela reabsorção da endolinfa?",
    options: [
      "Utrículo.",
      "Células escuras vestibulares (dark cells).",
      "Saco endolinfático.",
      "Estria vascular da cóclea."
    ],
    correct: 2,
    rationale: "A endolinfa é reabsorvida por células epiteliais especializadas no saco endolinfático e direcionada ao plexo vascular adjacente."
  },
  {
    question: "Qual canal forma par sinérgico com o canal semicircular anterior direito?",
    options: [
      "Canal semicircular anterior esquerdo.",
      "Canal semicircular posterior direito.",
      "Canal semicircular lateral direito.",
      "Canal semicircular posterior esquerdo."
    ],
    correct: 3,
    rationale: "Devido à sua orientação espacial, o canal semicircular anterior de um lado é paralelo (coplanar) ao canal posterior do outro lado."
  },
  {
    question: "Nas cristas ampulares dos canais semicirculares laterais, a corrente endolinfática ampulípeta causa qual efeito na célula ciliada?",
    options: [
      "Hiperpolarização (inibição).",
      "Despolarização (excitação).",
      "Nenhum efeito.",
      "Repolarização."
    ],
    correct: 1,
    rationale: "Como o cinocílio tem localização proximal ao utrículo nos canais laterais, a corrente ampulípeta (do canal para a ampola) deflete os estereocílios em direção ao cinocílio, despolarizando a célula."
  },
  {
    question: "Qual estrutura é responsável pela perceção da aceleração linear no plano horizontal?",
    options: [
      "Mácula do sáculo.",
      "Cristas ampulares dos canais semicirculares.",
      "Mácula do utrículo.",
      "Cúpula."
    ],
    correct: 2,
    rationale: "A mácula do utrículo está localizada no plano horizontal e é sensível à gravidade, força centrífuga e aceleração linear nesse plano."
  },
  {
    question: "O Reflexo Vestíbulo-Ocular (RVO) tem como principal objetivo:",
    options: [
      "Estabilizar a cabeça durante movimentos do corpo.",
      "Manter o equilíbrio corporal em resposta a estímulos visuais.",
      "Gerar movimentos oculares na mesma direção da rotação da cabeça.",
      "Manter o campo visual estável durante os movimentos da cabeça."
    ],
    correct: 3,
    rationale: "O RVO permite a estabilização da imagem na fóvea, movendo os olhos de forma síncrona e oposta ao movimento cefálico para manter a visão estável."
  },
  {
    question: "Qual núcleo vestibular é o principal responsável pelo Reflexo Vestibuloespinal (RVE), coordenando o tónus muscular para manter a postura?",
    options: [
      "Núcleo vestibular superior (de Bechterew).",
      "Núcleo vestibular medial (de Schwalbe).",
      "Núcleo vestibular lateral (de Deiters).",
      "Núcleo vestibular inferior (de Roller)."
    ],
    correct: 2,
    rationale: "Recebendo aferências dos otólitos e canais, o núcleo lateral é o principal responsável pelo RVE, projetando-se via trato vestibuloespinal lateral para controlar o tónus extensor e manter a postura."
  },
  {
    question: "Qual tipo de movimento ocular é caracterizado por movimentos rápidos e simultâneos de ambos os olhos para posicionar uma imagem sobre a fóvea?",
    options: [
      "Seguimento lento ou perseguição.",
      "Movimentos sacádicos.",
      "Nistagmo optocinético.",
      "Vergência."
    ],
    correct: 1,
    rationale: "As sacadas são movimentos oculares rápidos que redirecionam o olhar entre diferentes pontos de fixação, trazendo a imagem para a fóvea."
  },
  {
    question: "Qual estrutura do sistema nervoso central atua como um 'processador adaptativo', monitorizando a função vestibular e reajustando o processamento central?",
    options: [
      "Tálamo.",
      "Formação reticular.",
      "Núcleos vestibulares.",
      "Cerebelo."
    ],
    correct: 3,
    rationale: "O cerebelo, especialmente o vestibulocerebelo, recebe informações vestibulares e atua monitorizando a função, reajustando o processamento central e garantindo a acurácia dos movimentos."
  }
];

const questionTitleEl = document.getElementById('question-title');
const questionTextEl = document.getElementById('question-text');
const optionsContainerEl = document.getElementById('options-container');
const nextBtnEl = document.getElementById('next-btn');
const rationaleContainerEl = document.getElementById('rationale-container');
const rationaleTitleEl = document.getElementById('rationale-title');
const rationaleTextEl = document.getElementById('rationale-text');
const resultsContainerEl = document.getElementById('results-container');
const scoreTextEl = document.getElementById('score-text');
const restartBtnEl = document.getElementById('restart-btn');

let currentQuestionIndex = 0;
let score = 0;
let answerSelected = false;

function loadQuestion() {
    answerSelected = false;
    rationaleContainerEl.classList.add('hidden');
    rationaleContainerEl.classList.remove('incorrect');
    nextBtnEl.textContent = 'Próxima Pergunta';
    nextBtnEl.classList.add('hidden');

    const currentQuestion = quizData[currentQuestionIndex];
    questionTitleEl.textContent = `Pergunta ${currentQuestionIndex + 1} de ${quizData.length}`;
    questionTextEl.textContent = currentQuestion.question;

    optionsContainerEl.innerHTML = '';

    currentQuestion.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.classList.add('option-btn');
        const alt = document.createElement('span');
        alt.classList.add('alt-label');
        alt.textContent = altLabels[index];
        button.appendChild(alt);

        const text = document.createElement('span');
        text.textContent = option;
        button.appendChild(text);

        button.onclick = () => selectAnswer(index, currentQuestion.correct);
        optionsContainerEl.appendChild(button);
    });
}

function selectAnswer(selectedIndex, correctIndex) {
    if (answerSelected) return;
    answerSelected = true;

    const optionsButtons = optionsContainerEl.getElementsByClassName('option-btn');
    const currentQuestion = quizData[currentQuestionIndex];
    const isCorrect = selectedIndex === correctIndex;

    rationaleTitleEl.textContent = isCorrect ? 'Correto!' : 'Incorreto.';
    rationaleTextEl.textContent = currentQuestion.rationale;
    rationaleContainerEl.classList.remove('hidden');
    if (!isCorrect) rationaleContainerEl.classList.add('incorrect');

    if (isCorrect) score++;

    for (let i = 0; i < optionsButtons.length; i++) {
        if (i === correctIndex) {
            optionsButtons[i].classList.add('correct');
        } else if (i === selectedIndex) {
            optionsButtons[i].classList.add('incorrect');
        }
        optionsButtons[i].disabled = true;
    }
    nextBtnEl.classList.remove('hidden');
    if (currentQuestionIndex === quizData.length - 1) nextBtnEl.textContent = 'Ver Resultados';
}

function nextQuestion() {
    currentQuestionIndex++;
    if (currentQuestionIndex < quizData.length) {
        loadQuestion();
    } else {
        showResults();
    }
}

function showResults() {
    questionTitleEl.classList.add('hidden');
    questionTextEl.classList.add('hidden');
    optionsContainerEl.classList.add('hidden');
    nextBtnEl.classList.add('hidden');
    rationaleContainerEl.classList.add('hidden');

    resultsContainerEl.classList.remove('hidden');
    scoreTextEl.textContent = `Você acertou ${score} de ${quizData.length} perguntas!`;
}

function restartQuiz() {
    currentQuestionIndex = 0;
    score = 0;

    questionTitleEl.classList.remove('hidden');
    questionTextEl.classList.remove('hidden');
    optionsContainerEl.classList.remove('hidden');
    resultsContainerEl.classList.add('hidden');

    loadQuestion();
}

nextBtnEl.addEventListener('click', nextQuestion);
restartBtnEl.addEventListener('click', restartQuiz);

window.onload = loadQuestion;
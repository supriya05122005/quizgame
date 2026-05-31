let timerLeft=30;
let timer;
let timeLeft = 30;

function startTimer() {

    let timer = setInterval(function() {

        document.getElementById("timer").innerText = timeLeft;

        timeLeft--;

        if (timeLeft < 0) {
            clearInterval(timer);
            alert("Time's Up!");
        }

    }, 1000);

}
clearInterval(timer);
startTimer();
const quiz = [
  {
    question: "What does BOM stand for?",
    options: [
      "Browser Object Model",
      "Body Object Model",
      "Background Object Model",
      "Base Object Model"
    ],
    answer: 0
  },
  {
    question: "Which language is used for styling web pages?",
    options: [
      "HTML",
      "CSS",
      "Java",
      "Python"
    ],
    answer: 1
  },
  {
    question: "What is AI?",
    options: [
      "Artificial Intelligence",
      "Automatic Internet",
      "Advanced Intelligence",
      "Artificial Internet"
    ],
    answer: 0
  },
  {
    question: "Which company developed JavaScript programming language?",
    options: [
      "Microsoft",
      "Google",
      "Netscape",
      "Oracle"
    ],
    answer: 2
  },
  {
    question: "Which HTML tag is used to create a list of items with bullets?",
    options: [
      "ul",
      "ol",
      "li",
      "dl"
    ],
    answer: 0
  },
  {
    question: "Which of these is a programming language?",
    options: [
      "HTML",
      "CSS",
      "Java",
      "HTTP"
    ],
    answer: 2
  }
];

let currentQuestion = 0;
let score = 0;

function loadQuestion() {
  document.getElementById("question").innerText =
    quiz[currentQuestion].question;

  const buttons = document.getElementsByClassName("option");

  for (let i = 0; i < buttons.length; i++) {
    buttons[i].innerText = quiz[currentQuestion].options[i];
  }
}

function checkAnswer(selected) {
  if (selected === quiz[currentQuestion].answer) {
    score++;
  }

  currentQuestion++;

  if (currentQuestion < quiz.length) {
    loadQuestion();
  } else {
    document.querySelector(".quiz-container").innerHTML =
      `<h1>Quiz Finished!</h1>
       <h2>Your Score: ${score}/${quiz.length}</h2>`;
  }
}

loadQuestion();
const quizData = {

  gk: [
    { q: "Capital of Germany?", options: ["Berlin","Paris","Rome","Madrid"], answer: 0 },
    { q: "Largest continent?", options: ["Africa","Asia","Europe","America"], answer: 1 },
    { q: "Which country has the most population?", options: ["USA","India","China","Russia"], answer: 1 },
    { q: "Who discovered gravity?", options: ["Newton","Einstein","Tesla","Galileo"], answer: 0 },
    { q: "Smallest planet in solar system?", options: ["Mars","Mercury","Venus","Neptune"], answer: 1 },
    { q: "UN headquarters is in?", options: ["London","New York","Paris","Geneva"], answer: 1 },
    { q: "Which is longest river?", options: ["Amazon","Nile","Yangtze","Ganga"], answer: 1 },
    { q: "Who invented telephone?", options: ["Edison","Bell","Tesla","Marconi"], answer: 1 },
    { q: "Which is largest ocean?", options: ["Indian","Atlantic","Pacific","Arctic"], answer: 2 },
    { q: "Currency of Japan?", options: ["Won","Dollar","Yen","Peso"], answer: 2 }
  ],

  math: [
    { q: "18 × 5 = ?", options: ["90","80","85","100"], answer: 0 },
    { q: "30% of 200?", options: ["60","50","40","70"], answer: 0 },
    { q: "144 ÷ 12 = ?", options: ["10","11","12","14"], answer: 2 },
    { q: "25² = ?", options: ["525","625","575","650"], answer: 1 },
    { q: "15 × 12 = ?", options: ["160","170","180","190"], answer: 2 },
    { q: "50% of 360?", options: ["160","180","200","220"], answer: 1 },
    { q: "13 × 7 = ?", options: ["81","91","101","87"], answer: 1 },
    { q: "√169 = ?", options: ["11","12","13","14"], answer: 2 },
    { q: "120 ÷ 5 = ?", options: ["20","24","25","30"], answer: 1 },
    { q: "19 × 6 = ?", options: ["114","104","124","134"], answer: 0 }
  ],

  iq: [
    { q: "Next: 2, 6, 12, 20, ?", options: ["30","28","32","26"], answer: 1 },
    { q: "Odd one out?", options: ["Circle","Square","Triangle","Red"], answer: 3 },
    { q: "If ALL roses are flowers and SOME flowers fade, what is true?", options: ["All fade","Some roses fade","None fade","Cannot say"], answer: 3 },
    { q: "Find next: 3, 9, 27, ?", options: ["54","81","72","90"], answer: 1 },
    { q: "Which number doesn't belong? 2,4,6,9,10", options: ["2","6","9","10"], answer: 2 },
    { q: "Sequence: 1,4,9,16,?", options: ["20","24","25","36"], answer: 2 },
    { q: "What comes next? A, C, F, J, ?", options: ["M","N","O","P"], answer: 1 },
    { q: "If 5 machines make 5 items in 5 mins, how many for 100 items?", options: ["100","5","20","50"], answer: 0 },
    { q: "Mirror of 3:15?", options: ["8:45","9:45","9:15","8:15"], answer: 0 },
    { q: "Next: 5,10,20,40,?", options: ["60","70","80","90"], answer: 2 }
  ]

};

let selected = [];
let current = 0;
let score = 0;
let correctAnswers = 0;
let timeLeft = 15;
let timer;
let streak = 0;
let xp = 0;

const topicScreen = document.getElementById("topic-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const bg = document.querySelector(".animated-bg");

// UI Elements
const categoryPills = document.getElementById("category-pills");
const leftSidebar = document.getElementById("left-sidebar");
const rightSidebar = document.getElementById("right-sidebar");
const statCardsContainer = document.getElementById("stat-cards-container");

function startQuiz(topic) {

  if(topic==="math"){
    bg.innerHTML = `
      <img src="images/calculator.jpeg" class="float" style="left:10%; animation-delay:0s;">
      <img src="images/plus.jpeg" class="float" style="left:40%; animation-delay:5s;">
    `;
  }

  if(topic==="iq"){
    bg.innerHTML = `
      <img src="images/brain.jpeg" class="float" style="left:20%; animation-delay:0s;">
      <img src="images/puzzle.jpeg" class="float" style="left:60%; animation-delay:5s;">
    `;
  }

  if(topic==="gk"){
    bg.innerHTML = `
      <img src="images/globe.jpeg" class="float" style="left:15%; animation-delay:0s;">
      <img src="images/book.jpeg" class="float" style="left:70%; animation-delay:5s;">
    `;
  }

  selected = quizData[topic];
  current = 0;
  score = 0;
  correctAnswers = 0;
  streak = 0;
  xp = 0;

  topicScreen.classList.remove("active");
  quizScreen.classList.add("active");

  // Show sidebars and UI elements during quiz
  categoryPills.classList.add("active");
  leftSidebar.classList.add("active");
  rightSidebar.classList.add("active");
  statCardsContainer.classList.add("active");

  loadQuestion();
}

function updateStatCards() {
  document.getElementById("streak-display").innerText = streak;
  
  const accuracy = current > 0 ? Math.round((correctAnswers / current) * 100) : 0;
  document.getElementById("accuracy-display").innerText = accuracy + "%";
  
  document.getElementById("xp-display").innerText = xp;
  
  const rank = Math.max(1, 42 - Math.floor(xp / 100));
  document.getElementById("rank-display").innerText = "#" + rank;
}

function loadQuestion(){
  document.getElementById("score").innerText = score;
  const q = selected[current];
  document.getElementById("question").innerText = q.q;

  const answers = document.querySelectorAll(".answer");
  answers.forEach((btn,i)=>{
    btn.innerText = q.options[i];
    btn.classList.remove("correct","wrong");
    btn.disabled = false;
  });

  document.getElementById("progress-bar").style.width =
    ((current / selected.length) * 100) + "%";

  updateStatCards();
  startTimer();
}

function startTimer(){
  timeLeft = 15;
  document.getElementById("timer").innerText = timeLeft;
  clearInterval(timer);
  timer = setInterval(()=>{
    timeLeft--;
    document.getElementById("timer").innerText = timeLeft;
    if(timeLeft<=0){
      clearInterval(timer);
      revealAnswer();
    }
  },1000);
}

function chooseAnswer(index){
  clearInterval(timer);
  const correct = selected[current].answer;
  const answers = document.querySelectorAll(".answer");

  answers.forEach((btn,i)=>{
    btn.disabled = true;
    if(i===correct) btn.classList.add("correct");
    if(i===index && index!==correct) btn.classList.add("wrong");
  });

  if(index===correct) {
    score+=10;
    correctAnswers++;
    xp+=15;
    streak++;
  } else {
    streak = 0;
  }

  document.getElementById("score").innerText = score;
  updateStatCards();
  document.getElementById("nextBtn").disabled=false;
}

function revealAnswer(){
  const correct = selected[current].answer;
  document.querySelectorAll(".answer")[correct].classList.add("correct");
  document.getElementById("nextBtn").disabled=false;
}

function nextQuestion(){
  current++;
  document.getElementById("nextBtn").disabled=true;
  if(current<selected.length) loadQuestion();
  else showResult();
}

function showResult(){
  quizScreen.classList.remove("active");
  resultScreen.classList.add("active");
  
  const percentage = Math.round((score / (selected.length * 10)) * 100);
  document.getElementById("final-score").innerText = score;
  
  let message = "";
  if (percentage === 100) {
    message = "🎉 Perfect Score! You're a genius!";
  } else if (percentage >= 80) {
    message = "🌟 Outstanding! You crushed it!";
  } else if (percentage >= 60) {
    message = "👏 Great job! Keep it up!";
  } else if (percentage >= 40) {
    message = "💪 Good effort! Practice makes perfect!";
  } else {
    message = "📚 Keep learning! You'll improve next time!";
  }
  
  document.getElementById("result-message").innerText = message;
}

function restartQuiz(){
  resultScreen.classList.remove("active");
  topicScreen.classList.add("active");
  
  // Hide sidebars and UI elements when returning to topic screen
  categoryPills.classList.remove("active");
  leftSidebar.classList.remove("active");
  rightSidebar.classList.remove("active");
  statCardsContainer.classList.remove("active");
  
  bg.innerHTML = "";
}
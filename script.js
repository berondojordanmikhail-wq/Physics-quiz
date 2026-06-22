// ==============================================
// 100 QUESTIONS: 20 THEORY + 80 CONVERSIONS
// ==============================================
const quizData = [
  { question: "1. What is Physics?", options: ["Study of living things only", "Study of matter, energy, and their interactions", "Study of rocks and minerals", "Study of chemicals only"], correct: 1 },
  { question: "2. Which is a Classical Physics branch?", options: ["Quantum Physics", "Mechanics", "Relativity", "Astrophysics"], correct: 1 },
  { question: "3. Which is a Modern Physics branch?", options: ["Thermodynamics", "Optics", "Quantum Physics", "Acoustics"], correct: 2 },
  { question: "4. Which belongs to Classical Physics?", options: ["Electromagnetism", "Quantum Mechanics", "Particle Physics", "Cosmology"], correct: 0 },
  { question: "5. Which is NOT Classical Physics?", options: ["Thermodynamics", "Optics", "Relativity", "Mechanics"], correct: 2 },
  { question: "6. Astrophysics is under:", options: ["Classical Physics", "Modern Physics", "Both", "None"], correct: 1 },
  { question: "7. Prefix 'tera' (T) means:", options: ["10⁹", "10¹²", "10¹⁵", "10⁶"], correct: 1 },
  { question: "8. Prefix 'giga' (G) means:", options: ["10⁶", "10⁹", "10¹²", "10³"], correct: 1 },
  { question: "9. Prefix 'mega' (M) means:", options: ["10³", "10⁶", "10⁹", "10¹²"], correct: 1 },
  { question: "10. Prefix 'kilo' (k) means:", options: ["10¹", "10²", "10³", "10⁶"], correct: 2 },
  { question: "11. Prefix 'hecto' (h) means:", options: ["10¹", "10²", "10⁻¹", "10⁻²"], correct: 1 },
  { question: "12. SI unit of Electric Current:", options: ["Volt (V)", "Ampere (A)", "Ohm (Ω)", "Coulomb (C)"], correct: 1 },
  { question: "13. SI unit of Temperature:", options: ["Degree Celsius (°C)", "Degree Fahrenheit (°F)", "Kelvin (K)", "Calorie (cal)"], correct: 2 },
  { question: "14. Prefix 'deci' (d) means:", options: ["10⁻¹", "10⁻²", "10⁻³", "10⁻⁶"], correct: 0 },
  { question: "15. Prefix 'centi' (c) means:", options: ["10⁻¹", "10⁻²", "10⁻³", "10⁻⁶"], correct: 1 },
  { question: "16. Prefix 'milli' (m) means:", options: ["10⁻³", "10⁻⁶", "10⁻⁹", "10⁻¹²"], correct: 0 },
  { question: "17. Prefix 'micro' (µ) means:", options: ["10⁻³", "10⁻⁶", "10⁻⁹", "10⁻¹²"], correct: 1 },
  { question: "18. Prefix 'nano' (n) means:", options: ["10⁻⁶", "10⁻⁹", "10⁻¹²", "10⁻¹⁵"], correct: 1 },
  { question: "19. Scientific notation format:", options: ["C×10ⁿ (1≤C<10)", "C×10ⁿ (C<1)", "C×10ⁿ (C≥10)", "Any format"], correct: 0 },
  { question: "20. Why use SI units worldwide?", options: ["Easy trade", "Universal understanding", "Less error", "All above"], correct: 3 },

  { question: "21. 1 km = ____ m", options: ["100", "1000", "10000", "0.001"], correct: 1 },
  { question: "22. 1 m = ____ cm", options: ["10", "100", "1000", "0.01"], correct: 1 },
  { question: "23. 1 m = ____ mm", options: ["10", "100", "1000", "0.001"], correct: 2 },
  { question: "24. 1 cm = ____ mm", options: ["10", "100", "1000", "0.1"], correct: 0 },
  { question: "25. 2.5 km = ____ m", options: ["250", "2500", "25000", "0.0025"], correct: 1 },
  { question: "26. 500 cm = ____ m", options: ["0.5", "5", "50", "5000"], correct: 1 },
  { question: "27. 1000 mm = ____ m", options: ["0.1", "1", "10", "100"], correct: 1 },
  { question: "28. 3.2 km = ____ cm", options: ["32000", "320000", "3200", "0.00032"], correct: 1 },
  { question: "29. 0.45 m = ____ mm", options: ["45", "450", "4500", "0.00045"], correct: 1 },
  { question: "30. 7500 cm = ____ km", options: ["0.075", "0.75", "7.5", "75"], correct: 0 },

  { question: "31. 1 in = ____ cm", options: ["2.54", "3.28", "1.609", "0.3048"], correct: 0 },
  { question: "32. 1 ft = ____ m", options: ["0.3048", "0.9144", "1.609", "2.54"], correct: 0 },
  { question: "33. 1 mi = ____ km", options: ["1.0", "1.609", "2.54", "3.28"], correct: 1 },
  { question: "34. 1 yd = ____ ft", options: ["2", "3", "4", "5"], correct: 1 },
  { question: "35. 370 ft = approx ____ m", options: ["112.8", "200", "300", "50"], correct: 0 },
  { question: "36. 5.2 mi = ____ km", options: ["8.3668", "3.23", "10", "2.5"], correct: 0 },
  { question: "37. 120 in = ____ ft", options: ["10", "12", "15", "20"], correct: 0 },
  { question: "38. 250 cm = ____ in", options: ["98.43", "100", "25", "2.5"], correct: 0 },
  { question: "39. 1000 yd = ____ m", options: ["914.4", "1000", "1609", "0.914"], correct: 0 },
  { question: "40. 0.8 km = ____ mi", options: ["0.497", "1.6", "8", "0.0008"], correct: 0 },

  { question: "41. 1 kg = ____ g", options: ["10", "100", "1000", "0.001"], correct: 2 },
  { question: "42. 1 g = ____ mg", options: ["10", "100", "1000", "0.001"], correct: 2 },
  { question: "43. 1 kg = ____ lb", options: ["1.205", "2.205", "3.205", "0.5"], correct: 1 },
  { question: "44. 1 ton (metric) = ____ kg", options: ["100", "1000", "10000", "10"], correct: 1 },
  { question: "45. 2.5 kg = ____ g", options: ["250", "2500", "25000", "0.0025"], correct: 1 },
  { question: "46. 4500 mg = ____ g", options: ["0.45", "4.5", "45", "450"], correct: 1 },
  { question: "47. 3000 g = ____ kg", options: ["0.3", "3", "30", "300"], correct: 1 },
  { question: "48. 1.8 lb = ____ kg", options: ["0.816", "1.8", "4", "0.45"], correct: 0 },
  { question: "49. 500 kg = ____ ton", options: ["0.5", "5", "50", "5000"], correct: 0 },
  { question: "50. 750 mg = ____ kg", options: ["0.00075", "0.075", "0.75", "75"], correct: 0 },

  { question: "51. 1 m³ = ____ L", options: ["100", "1000", "10000", "1"], correct: 1 },
  { question: "52. 1 mL = ____ cm³", options: ["1", "10", "100", "1000"], correct: 0 },
  { question: "53. 1 L = ____ mL", options: ["10", "100", "1000", "0.001"], correct: 2 },
  { question: "54. 1 gal = ____ L", options: ["3.785", "1", "4.5", "2.5"], correct: 0 },
  { question: "55. 2.5 L = ____ mL", options: ["250", "2500", "25000", "0.0025"], correct: 1 },
  { question: "56. 500 mL = ____ L", options: ["0.5", "5", "50", "5000"], correct: 0 },
  { question: "57. 3 m³ = ____ L", options: ["300", "3000", "30000", "0.003"], correct: 1 },
  { question: "58. 1200 cm³ = ____ L", options: ["1.2", "12", "120", "0.0012"], correct: 0 },
  { question: "59. 5 gal = ____ L", options: ["18.925", "5", "20", "1.2"], correct: 0 },
  { question: "60. 0.75 L = ____ cm³", options: ["75", "750", "7500", "0.00075"], correct: 1 },

  { question: "61. 1 min = ____ s", options: ["30", "60", "100", "3600"], correct: 1 },
  { question: "62. 1 hr = ____ min", options: ["60", "360", "3600", "86400"], correct: 0 },
  { question: "63. 1 hr = ____ s", options: ["60", "360", "3600", "86400"], correct: 2 },
  { question: "64. 1 day = ____ hr", options: ["12", "24", "36", "48"], correct: 1 },
  { question: "65. 2.5 hr = ____ min", options: ["120", "150", "180", "200"], correct: 1 },
  { question: "66. 180 s = ____ min", options: ["2", "3", "4", "5"], correct: 1 },
  { question: "67. 7200 s = ____ hr", options: ["1", "2", "3", "4"], correct: 1 },
  { question: "68. 90 min = ____ hr", options: ["1.5", "2", "2.5", "3"], correct: 0 },
  { question: "69. 3 days = ____ hr", options: ["24", "48", "72", "96"], correct: 2 },
  { question: "70. 36000 s = ____ hr", options: ["5", "10", "15", "20"], correct: 1 },

  { question: "71. 1 atm = ____ Pa", options: ["100000", "101325", "760", "14.7"], correct: 1 },
  { question: "72. 1 bar = ____ Pa", options: ["100000", "101325", "760", "14.7"], correct: 0 },
  { question: "73. 1 kPa = ____ Pa", options: ["10", "100", "1000", "0.001"], correct: 2 },
  { question: "74. 2.5 atm = ____ kPa", options: ["253.3", "100", "2500", "0.0025"], correct: 0 },
  { question: "75. 5000 Pa = ____ kPa", options: ["0.5", "5", "50", "500"], correct: 1 },
  { question: "76. 760 torr = ____ atm", options: ["0.5", "1", "2", "10"], correct: 1 },
  { question: "77. 150 kPa = ____ Pa", options: ["1500", "15000", "150000", "0.00015"], correct: 2 },
  { question: "78. 0.8 bar = ____ Pa", options: ["80000", "8000", "800", "0.0008"], correct: 0 },
  { question: "79. 3 atm = ____ torr", options: ["760", "1520", "2280", "3000"], correct: 2 },
  { question: "80. 200000 Pa = ____ bar", options: ["0.2", "2", "20", "200"], correct: 1 },

  { question: "81. 25678000 in scientific notation", options: ["2.5678×10⁷", "25.678×10⁶", "2.5678×10⁻⁷", "0.25678×10⁸"], correct: 0 },
  { question: "82. 0.000000426 in scientific notation", options: ["4.26×10⁷", "4.26×10⁻⁷", "42.6×10⁻⁸", "0.426×10⁻⁶"], correct: 1 },
  { question: "83. 3.79×10⁵ to standard", options: ["37900", "379000", "0.0000379", "3790"], correct: 1 },
  { question: "84. 1.56×10⁻³ to standard", options: ["1560", "0.00156", "156", "0.000156"], correct: 1 },
  { question: "85. 7117000000 in scientific notation", options: ["7.117×10⁹", "71.17×10⁸", "7.117×10⁻⁹", "0.7117×10¹⁰"], correct: 0 },
  { question: "86. 0.000000000753 in scientific notation", options: ["7.53×10⁻¹⁰", "7.53×10¹⁰", "75.3×10⁻¹¹", "0.753×10⁻⁹"], correct: 0 },
  { question: "87. 6.18×10¹³ to standard", options: ["61800000000000", "0.000000000000618", "618000000", "6180"], correct: 0 },
  { question: "88. 92960000 in scientific notation", options: ["9.296×10⁷", "92.96×10⁶", "9.296×10⁻⁷", "0.9296×10⁸"], correct: 0 },
  { question: "89. 4.2×10⁻⁷ to standard", options: ["0.00000042", "42000000", "0.0000042", "4200000"], correct: 0 },
  { question: "90. 0.0000123 in scientific notation", options: ["1.23×10⁻⁵", "12.3×10⁻⁶", "1.23×10⁵", "0.123×10⁻⁴"], correct: 0 },

  { question: "91. 567 km = ____ cm", options: ["56700", "56700000", "5.67", "0.00567"], correct: 1 },
  { question: "92. 2403 ng = ____ µg", options: ["2.403", "2403000", "0.002403", "24.03"], correct: 0 },
  { question: "93. 35500 MPa = ____ Pa", options: ["35500000", "35500000000", "0.0355", "35.5"], correct: 1 },
  { question: "94. 256 GB = ____ TB", options: ["0.256", "256000", "2.56", "2560"], correct: 0 },
  { question: "95. 0.00078 kN = ____ pN", options: ["7.8×10¹¹", "780", "0.00000078", "7.8×10⁻⁷"], correct: 0 },
  { question: "96. 22 mph = approx ____ m/s", options: ["5", "9.8", "35", "0.45"], correct: 1 },
  { question: "97. 1.3 metric ton = ____ kg", options: ["130", "1300", "13000", "13"], correct: 1 },
  { question: "98. 2880 L = ____ gal", options: ["761", "1000", "288", "6000"], correct: 0 },
  { question: "99. 77.9 gal = ____ L", options: ["295", "100", "50", "1000"], correct: 0 },
  { question: "100. 10⁻¹² prefix is:", options: ["nano", "pico", "micro", "milli"], correct: 1 }
];

const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');

const startBtn = document.getElementById('start-btn');
const restartBtn = document.getElementById('restart-btn');
const questionNumberEl = document.getElementById('question-number');
const scoreDisplayEl = document.getElementById('score-display');
const questionBoxEl = document.getElementById('question-box');
const optionsBoxEl = document.getElementById('options-box');
const feedbackEl = document.getElementById('feedback');
const nextBtn = document.getElementById('next-btn');
const timerEl = document.getElementById('timer');
const streakDisplayEl = document.getElementById('streak-display');
const finalScoreEl = document.getElementById('final-score');
const finalStreakEl = document.getElementById('final-streak');

let currentQuestionIndex = 0;
let score = 0;
let answered = false;
let timeLeft = 60 * 60;
let timerInterval;
let currentStreak = 0;
let bestStreak = 0;

function showScreen(screenId) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(screenId).classList.add('active');
}

function updateTimer() {
  const min = Math.floor(timeLeft / 60);
  const sec = timeLeft % 60;
  timerEl.textContent = `⏱️ ${min.toString().padStart(2,'0')}:${sec.toString().padStart(2,'0')}`;
  
  if (timeLeft <= 300) timerEl.classList.add('warning');
  if (timeLeft <= 0) { clearInterval(timerInterval); showResult(); }
  timeLeft--;
}

function updateStreak() {
  streakDisplayEl.textContent = `🔥 Streak: ${currentStreak} | Best: ${bestStreak}`;
}

function loadQuestion() {
  answered = false;
  nextBtn.disabled = true;
  feedbackEl.textContent = "";
  feedbackEl.className = "feedback";
  optionsBoxEl.innerHTML = "";

  const q = quizData[currentQuestionIndex];
  questionNumberEl.textContent = `Question ${currentQuestionIndex + 1}/${quizData.length}`;
  questionBoxEl.textContent = q.question;

  q.options.forEach((opt, idx) => {
    const btn = document.createElement('button');
    btn.className = "option-btn";
    btn.textContent = opt;
    btn.dataset.index = idx;
    btn.addEventListener('click', selectOption);
    optionsBoxEl.appendChild(btn);
  });
}

function selectOption(e) {
  if (answered) return;
  answered = true;

  const selectedBtn = e.target;
  const selectedIdx = parseInt(selectedBtn.dataset.index);
  const correctIdx = quizData[currentQuestionIndex].correct;

  document.querySelectorAll('.option-btn').forEach(b => b.disabled = true);

  if (selectedIdx === correctIdx) {
    score++;
    currentStreak++;
    if (currentStreak > bestStreak) bestStreak = currentStreak;
    scoreDisplayEl.textContent = `Score: ${score}`;
    selectedBtn.classList.add('correct');
    feedbackEl.textContent = "✅ Correct!";
    feedbackEl.style.color = "#86efac";
    updateStreak();
    setTimeout(() => {
      currentQuestionIndex++;
      if (currentQuestionIndex < quizData.length) loadQuestion();
      else showResult();
    }, 800);
  } else {
    currentStreak = 0;
    updateStreak();
    selectedBtn.classList.add('wrong');
    feedbackEl.textContent = "❌ Wrong! Correct answer shown.";
    feedbackEl.style.color = "#fca5a5";
    document.querySelector(`[data-index="${correctIdx}"]`).classList.add('correct');
    nextBtn.disabled = false;
  }
}

function showResult() {
  clearInterval(timerInterval);
  const percent = Math.round(score / quizData.length * 100);
  finalScoreEl.textContent = `You got ${score} out of ${quizData.length} correct! (${percent}%)`;
  finalStreakEl.textContent = `Best Streak: ${bestStreak} | Final Streak: ${currentStreak}`;
  showScreen('result-screen');
}

function restartQuiz() {
  clearInterval(timerInterval);
  currentQuestionIndex = 0;
  score = 0;
  timeLeft = 60 * 60;
  currentStreak = 0;
  bestStreak = 0;
  scoreDisplayEl.textContent = `Score: ${score}`;
  timerEl.classList.remove('warning');
  updateStreak();
  showScreen('quiz-screen');
  loadQuestion();
  timerInterval = setInterval(updateTimer, 1000);
}

startBtn.addEventListener('click', () => {
  showScreen('quiz-screen');
  loadQuestion();
  timerInterval = setInterval(updateTimer, 1000);
  updateStreak();
});
nextBtn.addEventListener('click', () => {
  currentQuestionIndex++;
  loadQuestion();
});
restartBtn.addEventListener('click', restartQuiz);
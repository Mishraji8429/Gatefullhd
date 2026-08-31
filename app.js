/**
 * GATE EE 2027 Test Platform - Core Application Controller
 */

// Application State
let activeTest = null;
let currentQuestionIndex = 0;
let userResponses = {}; // { qIndex: selectedOption | number | array }
let questionStates = {}; // { qIndex: 'not-visited' | 'not-answered' | 'answered' | 'marked' | 'answered-marked' }
let timerInterval = null;
let timeRemainingSeconds = 0;
let currentSubjectFilter = "Engineering Mathematics";

// Initialize application
document.addEventListener("DOMContentLoaded", () => {
  renderMockCards();
  renderSubjectTabs();
  renderSubjectTests(currentSubjectFilter);
  renderDashboard();
  checkForUnfinishedExam();
});

// View Navigation Router
function navigateTo(viewId) {
  if (activeTest && viewId !== 'exam') {
    if (!confirm("You have a test in progress. Navigating away will keep your timer running. Proceed?")) {
      return;
    }
  }

  document.querySelectorAll(".page-view").forEach(el => el.classList.remove("active"));
  document.querySelectorAll(".nav-btn").forEach(el => el.classList.remove("active"));

  const targetView = document.getElementById(`view-${viewId}`);
  if (targetView) targetView.classList.add("active");

  const activeNav = Array.from(document.querySelectorAll(".nav-btn")).find(b => 
    b.getAttribute("onclick") && b.getAttribute("onclick").includes(viewId)
  );
  if (activeNav) activeNav.classList.add("active");

  // Close mobile dropdown if open
  document.getElementById("mobileDropdown").classList.remove("show");

  if (viewId === 'dashboard') {
    renderDashboard();
  }
}

function toggleMobileNav() {
  document.getElementById("mobileDropdown").classList.toggle("show");
}

function showToast(msg) {
  const toast = document.getElementById("appToast");
  toast.innerText = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3500);
}

// 1. Render 50 Full Length Test Cards
function renderMockCards() {
  const container = document.getElementById("fltGridContainer");
  container.innerHTML = "";

  for (let i = 1; i <= 50; i++) {
    const card = document.createElement("div");
    card.className = "test-card";
    card.innerHTML = `
      <div class="test-card-header">
        <div class="test-title">GATE EE Mock Test ${String(i).padStart(2, "0")}</div>
        <span class="badge">Full Mock</span>
      </div>
      <div class="test-meta">
        <span>📝 65 Questions</span>
        <span>🎯 100 Marks</span>
        <span>⏱️ 180 Mins</span>
      </div>
      <button class="btn btn-primary" onclick="launchTest('FLT', ${i})">Start Test</button>
    `;
    container.appendChild(card);
  }
}

// 2. Render Subject Tabs & Subject Practice Tests
function renderSubjectTabs() {
  const tabContainer = document.getElementById("subjectTabContainer");
  tabContainer.innerHTML = "";

  SUBJECT_LIST.forEach((subj, idx) => {
    const tab = document.createElement("button");
    tab.className = `subj-tab ${idx === 0 ? "active" : ""}`;
    tab.innerText = subj;
    tab.onclick = () => {
      document.querySelectorAll(".subj-tab").forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      currentSubjectFilter = subj;
      renderSubjectTests(subj);
    };
    tabContainer.appendChild(tab);
  });
}

function renderSubjectTests(subject) {
  const container = document.getElementById("subjectTestsContainer");
  container.innerHTML = "";

  for (let i = 1; i <= 6; i++) {
    const card = document.createElement("div");
    card.className = "test-card";
    card.innerHTML = `
      <div class="test-card-header">
        <div class="test-title">${subject} - Test 0${i}</div>
        <span class="badge">Subject Test</span>
      </div>
      <div class="test-meta">
        <span>📝 25 Questions</span>
        <span>🎯 40 Marks</span>
        <span>⏱️ 45 Mins</span>
      </div>
      <button class="btn btn-primary" onclick="launchTest('SUB', '${subject}', ${i})">Start Test</button>
    `;
    container.appendChild(card);
  }
}

// 3. Test Engine Initialization
function launchTest(type, param1, param2) {
  if (type === "FLT") {
    activeTest = generateFullMock(param1);
  } else {
    activeTest = generateSubjectTest(param1, param2);
  }

  currentQuestionIndex = 0;
  userResponses = {};
  questionStates = {};
  timeRemainingSeconds = activeTest.durationMinutes * 60;

  for (let i = 0; i < activeTest.questions.length; i++) {
    questionStates[i] = "not-visited";
  }
  questionStates[0] = "not-answered";

  saveExamProgressToStorage();
  startTimer();
  renderQuestion(currentQuestionIndex);
  renderPalette();
  navigateTo("exam");
  showToast(`Loaded ${activeTest.title}`);
}

// Timer Controller
function startTimer() {
  clearInterval(timerInterval);
  timerInterval = setInterval(() => {
    if (timeRemainingSeconds <= 0) {
      clearInterval(timerInterval);
      alert("Time is up! Your test will be submitted automatically.");
      finalizeTestSubmission();
      return;
    }

    timeRemainingSeconds--;
    updateTimerDisplay();

    // Persist active progress every 5 seconds
    if (timeRemainingSeconds % 5 === 0) {
      saveExamProgressToStorage();
    }
  }, 1000);
}

function updateTimerDisplay() {
  const h = String(Math.floor(timeRemainingSeconds / 3600)).padStart(2, "0");
  const m = String(Math.floor((timeRemainingSeconds % 3600) / 60)).padStart(2, "0");
  const s = String(timeRemainingSeconds % 60).padStart(2, "0");
  document.getElementById("examTimerDisplay").innerText = `${h}:${m}:${s}`;
}

// Question Renderer
function renderQuestion(index) {
  currentQuestionIndex = index;
  const q = activeTest.questions[index];

  document.getElementById("examTestTitle").innerText = activeTest.title;
  document.getElementById("examSubjectBadge").innerText = q.subject;
  document.getElementById("currentQNumberDisplay").innerText = `Question ${index + 1} of ${activeTest.questions.length}`;
  document.getElementById("qTypeBadge").innerText = q.type;

  const neg = q.type === "MCQ" ? (q.marks === 1 ? "-0.33" : "-0.66") : "0.00";
  document.getElementById("qMarksBadge").innerText = `Marks: +${q.marks} | Neg: ${neg}`;

  // Circuit Diagram rendering
  const diagContainer = document.getElementById("qDiagramContainer");
  if (q.diagram && SVG_DIAGRAMS[q.diagram]) {
    diagContainer.innerHTML = SVG_DIAGRAMS[q.diagram];
    diagContainer.style.display = "block";
  } else {
    diagContainer.innerHTML = "";
    diagContainer.style.display = "none";
  }

  document.getElementById("qTextDisplay").innerHTML = q.question;

  // Options rendering
  const inputsContainer = document.getElementById("qInputsContainer");
  inputsContainer.innerHTML = "";

  const savedAns = userResponses[index];

  if (q.type === "MCQ") {
    q.options.forEach((opt, idx) => {
      const isChecked = savedAns === idx;
      const optDiv = document.createElement("label");
      optDiv.className = `option-item ${isChecked ? "selected" : ""}`;
      optDiv.innerHTML = `
        <input type="radio" name="mcq_option" value="${idx}" ${isChecked ? "checked" : ""}>
        <span>(${String.fromCharCode(65 + idx)}) ${opt}</span>
      `;
      optDiv.onclick = () => {
        userResponses[index] = idx;
        renderQuestion(index);
      };
      inputsContainer.appendChild(optDiv);
    });
  } else if (q.type === "MSQ") {
    const selectedList = Array.isArray(savedAns) ? savedAns : [];
    q.options.forEach((opt, idx) => {
      const isChecked = selectedList.includes(idx);
      const optDiv = document.createElement("label");
      optDiv.className = `option-item ${isChecked ? "selected" : ""}`;
      optDiv.innerHTML = `
        <input type="checkbox" name="msq_option" value="${idx}" ${isChecked ? "checked" : ""}>
        <span>(${String.fromCharCode(65 + idx)}) ${opt}</span>
      `;
      optDiv.onclick = (e) => {
        e.preventDefault();
        let cur = Array.isArray(userResponses[index]) ? [...userResponses[index]] : [];
        if (cur.includes(idx)) {
          cur = cur.filter(x => x !== idx);
        } else {
          cur.push(idx);
        }
        userResponses[index] = cur;
        renderQuestion(index);
      };
      inputsContainer.appendChild(optDiv);
    });
  } else if (q.type === "NAT") {
    inputsContainer.innerHTML = `
      <div class="nat-container">
        <label style="display:block; margin-bottom:0.4rem; font-weight:600; font-size:0.9rem;">Enter Numerical Answer:</label>
        <input type="number" step="any" class="nat-input" id="natInputBox" value="${savedAns !== undefined ? savedAns : ""}" placeholder="e.g. 12.45">
      </div>
    `;
    const inp = document.getElementById("natInputBox");
    inp.oninput = (e) => {
      if (e.target.value.trim() !== "") {
        userResponses[index] = parseFloat(e.target.value);
      } else {
        delete userResponses[index];
      }
    };
  }

  // Request MathJax typeset for LaTeX rendering
  if (window.MathJax && window.MathJax.typesetPromise) {
    window.MathJax.typesetPromise();
  }

  renderPalette();
}

// Exam Navigation and Response Handlers
function saveAndNextQuestion() {
  const hasAns = userResponses[currentQuestionIndex] !== undefined && 
                 (!Array.isArray(userResponses[currentQuestionIndex]) || userResponses[currentQuestionIndex].length > 0);
  
  questionStates[currentQuestionIndex] = hasAns ? "answered" : "not-answered";

  if (currentQuestionIndex < activeTest.questions.length - 1) {
    if (questionStates[currentQuestionIndex + 1] === "not-visited") {
      questionStates[currentQuestionIndex + 1] = "not-answered";
    }
    renderQuestion(currentQuestionIndex + 1);
  } else {
    renderPalette();
    showToast("You are on the last question.");
  }
  saveExamProgressToStorage();
}

function markForReviewAndNext() {
  const hasAns = userResponses[currentQuestionIndex] !== undefined &&
                 (!Array.isArray(userResponses[currentQuestionIndex]) || userResponses[currentQuestionIndex].length > 0);

  questionStates[currentQuestionIndex] = hasAns ? "answered-marked" : "marked";

  if (currentQuestionIndex < activeTest.questions.length - 1) {
    if (questionStates[currentQuestionIndex + 1] === "not-visited") {
      questionStates[currentQuestionIndex + 1] = "not-answered";
    }
    renderQuestion(currentQuestionIndex + 1);
  } else {
    renderPalette();
  }
  saveExamProgressToStorage();
}

function clearCurrentResponse() {
  delete userResponses[currentQuestionIndex];
  questionStates[currentQuestionIndex] = "not-answered";
  renderQuestion(currentQuestionIndex);
  saveExamProgressToStorage();
}

function goToPrevQuestion() {
  if (currentQuestionIndex > 0) {
    renderQuestion(currentQuestionIndex - 1);
  }
}

function jumpToQuestion(idx) {
  if (questionStates[idx] === "not-visited") {
    questionStates[idx] = "not-answered";
  }
  renderQuestion(idx);
}

// Question Palette Generator
function renderPalette() {
  const grid = document.getElementById("questionPaletteGrid");
  grid.innerHTML = "";

  activeTest.questions.forEach((_, idx) => {
    const btn = document.createElement("button");
    const st = questionStates[idx] || "not-visited";
    btn.className = `pal-btn btn-${st} ${idx === currentQuestionIndex ? "current-q" : ""}`;
    btn.innerText = idx + 1;
    btn.onclick = () => jumpToQuestion(idx);
    grid.appendChild(btn);
  });
}

// Test Submission and Scoring Algorithm
function confirmSubmitTest() {
  const total = activeTest.questions.length;
  const answered = Object.values(questionStates).filter(s => s === "answered" || s === "answered-marked").length;
  if (confirm(`Are you sure you want to submit?\n\nAnswered: ${answered} / ${total}\nTime Left: ${document.getElementById("examTimerDisplay").innerText}`)) {
    finalizeTestSubmission();
  }
}

function finalizeTestSubmission() {
  clearInterval(timerInterval);

  let totalScore = 0;
  let correctCount = 0;
  let wrongCount = 0;
  let unattemptedCount = 0;

  const subjectStats = {};

  activeTest.questions.forEach((q, idx) => {
    if (!subjectStats[q.subject]) {
      subjectStats[q.subject] = { total: 0, correct: 0, marksObtained: 0 };
    }
    subjectStats[q.subject].total++;

    const response = userResponses[idx];
    let isCorrect = false;
    let isAttempted = response !== undefined;

    if (q.type === "MSQ" && Array.isArray(response) && response.length === 0) {
      isAttempted = false;
    }

    if (!isAttempted) {
      unattemptedCount++;
    } else {
      if (q.type === "MCQ") {
        isCorrect = response === q.correctAnswer;
      } else if (q.type === "NAT") {
        const tol = q.numericalTolerance || 0.01;
        isCorrect = Math.abs(response - q.correctAnswer) <= tol;
      } else if (q.type === "MSQ") {
        const target = Array.isArray(q.correctAnswer) ? q.correctAnswer.sort() : [q.correctAnswer];
        const user = Array.isArray(response) ? response.sort() : [];
        isCorrect = JSON.stringify(target) === JSON.stringify(user);
      }

      if (isCorrect) {
        correctCount++;
        totalScore += q.marks;
        subjectStats[q.subject].correct++;
        subjectStats[q.subject].marksObtained += q.marks;
      } else {
        wrongCount++;
        if (q.type === "MCQ") {
          totalScore -= (q.marks === 1 ? (1/3) : (2/3));
        }
      }
    }
  });

  totalScore = Math.max(0, Number(totalScore.toFixed(2)));
  const totalAttempted = correctCount + wrongCount;
  const accuracy = totalAttempted > 0 ? Math.round((correctCount / totalAttempted) * 100) : 0;

  // Persist attempt to LocalStorage
  const attemptRecord = {
    testId: activeTest.id,
    title: activeTest.title,
    date: new Date().toLocaleDateString("en-IN", { month: "short", day: "numeric", year: "numeric" }),
    score: totalScore,
    maxMarks: activeTest.totalMarks,
    correct: correctCount,
    wrong: wrongCount,
    unattempted: unattemptedCount,
    accuracy: accuracy,
    subjectStats: subjectStats
  };

  saveAttemptToHistory(attemptRecord);
  localStorage.removeItem("gate_ee_active_exam");

  // Display results view
  displayResultView(attemptRecord);
}

// Result & Solutions Presentation
function displayResultView(record) {
  document.getElementById("resultTotalScore").innerText = record.score;
  document.getElementById("resultMaxMarks").innerText = `/ ${record.maxMarks}`;
  document.getElementById("resCorrectCount").innerText = record.correct;
  document.getElementById("resWrongCount").innerText = record.wrong;
  document.getElementById("resUnattemptedCount").innerText = record.unattempted;
  document.getElementById("resAccuracy").innerText = `${record.accuracy}%`;

  let feedback = "Good effort! Revise high-weightage topics like Machines and Power Systems.";
  if (record.score >= 70) feedback = "Outstanding! You are on track for a Top 100 AIR in GATE EE.";
  else if (record.score >= 50) feedback = "Strong foundation! Focus on minimizing negative marks in MCQs.";
  document.getElementById("resultFeedback").innerText = feedback;

  // Build step-by-step solutions
  const listContainer = document.getElementById("solutionsList");
  listContainer.innerHTML = "";

  activeTest.questions.forEach((q, idx) => {
    const userAns = userResponses[idx];
    const item = document.createElement("div");
    item.className = "solution-card";

    let diagHtml = "";
    if (q.diagram && SVG_DIAGRAMS[q.diagram]) {
      diagHtml = `<div style="max-width:320px; margin: 0.5rem 0;">${SVG_DIAGRAMS[q.diagram]}</div>`;
    }

    let formattedCorrect = q.correctAnswer;
    if (q.type === "MCQ") formattedCorrect = `(${String.fromCharCode(65 + q.correctAnswer)}) ${q.options[q.correctAnswer]}`;
    if (q.type === "MSQ") formattedCorrect = q.correctAnswer.map(c => `(${String.fromCharCode(65 + c)})`).join(", ");

    let formattedUser = userAns !== undefined ? userAns : "Not Attempted";
    if (q.type === "MCQ" && userAns !== undefined) formattedUser = `(${String.fromCharCode(65 + userAns)}) ${q.options[userAns]}`;
    if (q.type === "MSQ" && Array.isArray(userAns)) formattedUser = userAns.map(c => `(${String.fromCharCode(65 + c)})`).join(", ");

    item.innerHTML = `
      <div class="sol-header">
        <strong>Q${idx + 1}. [${q.subject}]</strong>
        <span class="badge">${q.type} | Marks: +${q.marks}</span>
      </div>
      <div>${q.question}</div>
      ${diagHtml}
      <div class="sol-ans-row">
        <span>Your Answer: <strong style="color:${formattedUser === "Not Attempted" ? '#64748b' : '#2563eb'}">${formattedUser}</strong></span>
        <span>Correct Answer: <strong style="color:#16a34a">${formattedCorrect}</strong></span>
      </div>
      <div class="sol-calc-box">
        <strong>Explanation & Steps:</strong><br>
        ${q.explanation}
        <div style="margin-top: 0.4rem;">${q.solution || ""}</div>
      </div>
    `;
    listContainer.appendChild(item);
  });

  navigateTo("result");
  document.getElementById("solutionsReviewContainer").style.display = "none";
  activeTest = null;

  if (window.MathJax && window.MathJax.typesetPromise) {
    window.MathJax.typesetPromise();
  }
}

function toggleReviewSection() {
  const el = document.getElementById("solutionsReviewContainer");
  el.style.display = el.style.display === "none" || el.style.display === "" ? "block" : "none";
  if (el.style.display === "block") {
    el.scrollIntoView({ behavior: "smooth" });
  }
}

// Local Storage & Dashboard Controllers
function saveAttemptToHistory(record) {
  let history = JSON.parse(localStorage.getItem("gate_ee_history") || "[]");
  history.unshift(record);
  localStorage.setItem("gate_ee_history", JSON.stringify(history));
}

function saveExamProgressToStorage() {
  if (!activeTest) return;
  const session = {
    test: activeTest,
    responses: userResponses,
    states: questionStates,
    timeRemaining: timeRemainingSeconds,
    currentIndex: currentQuestionIndex
  };
  localStorage.setItem("gate_ee_active_exam", JSON.stringify(session));
}

function checkForUnfinishedExam() {
  const saved = localStorage.getItem("gate_ee_active_exam");
  if (saved) {
    try {
      const data = JSON.parse(saved);
      if (confirm(`Resume unfinished test "${data.test.title}"?`)) {
        activeTest = data.test;
        userResponses = data.responses || {};
        questionStates = data.states || {};
        timeRemainingSeconds = data.timeRemaining;
        currentQuestionIndex = data.currentIndex || 0;
        startTimer();
        renderQuestion(currentQuestionIndex);
        renderPalette();
        navigateTo("exam");
      } else {
        localStorage.removeItem("gate_ee_active_exam");
      }
    } catch(e) {
      localStorage.removeItem("gate_ee_active_exam");
    }
  }
}

function renderDashboard() {
  const history = JSON.parse(localStorage.getItem("gate_ee_history") || "[]");

  document.getElementById("dashTotalAttempts").innerText = history.length;
  if (history.length === 0) {
    document.getElementById("dashAvgScore").innerText = "0.0";
    document.getElementById("dashBestScore").innerText = "0.0";
    document.getElementById("dashAvgAccuracy").innerText = "0%";
    document.getElementById("historyTableBody").innerHTML = `<tr><td colspan="5" style="text-align:center; color:#64748b;">No test attempts found. Take a mock test to view analytics!</td></tr>`;
    renderSubjectAccuracyBars({});
    return;
  }

  const scores = history.map(h => h.score);
  const avgScore = (scores.reduce((a, b) => a + b, 0) / scores.length).toFixed(1);
  const bestScore = Math.max(...scores).toFixed(1);
  const avgAcc = Math.round(history.map(h => h.accuracy).reduce((a, b) => a + b, 0) / history.length);

  document.getElementById("dashAvgScore").innerText = avgScore;
  document.getElementById("dashBestScore").innerText = bestScore;
  document.getElementById("dashAvgAccuracy").innerText = `${avgAcc}%`;

  // History Table
  const tbody = document.getElementById("historyTableBody");
  tbody.innerHTML = "";
  history.slice(0, 8).forEach(item => {
    const tr = document

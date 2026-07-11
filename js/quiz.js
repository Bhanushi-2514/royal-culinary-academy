/* ============================================================
   ROYAL CULINARY ACADEMY — QUIZ JS
   js/quiz.js
============================================================ */

/* ── State ── */
let QUIZ_NUM = 1; // 1, 2, or 3
let QUIZ_KEY = "quiz1";
let CUISINE = "";
var QUESTIONS = [];
var CURRENT_Q = 0;
let ANSWERS = []; // array of selected option index or null
var TIMER_SECONDS = 11 * 60; // 11 minutes
let TIMER_INTERVAL = null;
let ATTEMPT_NUMBER = 1;
let STUDENT = {};

/* ============================================================
   INIT
============================================================ */
document.addEventListener("DOMContentLoaded", function () {
  const params = new URLSearchParams(window.location.search);
  QUIZ_NUM = parseInt(params.get("quiz")) || 1;
  QUIZ_KEY = "quiz" + QUIZ_NUM;

  if (!checkAccess()) return;

  loadQuizDetails();
  showScreen("screenDetails");

  document
    .getElementById("startQuizBtn")
    .addEventListener("click", handleStartClick);
  document
    .getElementById("instructionsConfirmCheckbox")
    .addEventListener("change", updateStartButtonLock);
  document
    .getElementById("cameraAllowBtn")
    .addEventListener("click", confirmCameraAndStart);
  document
    .getElementById("cameraDenyBtn")
    .addEventListener("click", denyCameraAccess);
  document.getElementById("prevBtn").addEventListener("click", goPrev);
  document.getElementById("nextBtn").addEventListener("click", goNext);
  document.getElementById("reviewBtn").addEventListener("click", goToReview);
  document
    .getElementById("backToQuizBtn")
    .addEventListener("click", backToQuizFromReview);
  document
    .getElementById("submitQuizBtn")
    .addEventListener("click", submitQuiz);
});

/* ============================================================
   ACCESS CHECK
============================================================ */
function checkAccess() {
  const cu = JSON.parse(localStorage.getItem("currentUser") || "{}");

  /* 1. Logged in? */
  if (!cu || !cu.name) {
    return denyAccess(
      "Please Log In",
      "You need to be logged in to access this assessment.",
    );
  }

  /* 2. Enrolled? */
  const enrollment = cu.enrollment || {};
  if (!enrollment.cuisine) {
    return denyAccess(
      "Not Enrolled",
      "You need to enroll in a course before taking assessments.",
    );
  }

  CUISINE = enrollment.cuisine;
  STUDENT = {
    name: cu.name,
    studentId: cu.studentId || "—",
    email: cu.email || "—",
    cuisine: CUISINE,
  };

  /* Make sure quiz data is scoped to THIS student only */
  migrateLegacyQuizData();

  /* 3. Quiz unlock status check */
  const quizStatus = getQuizStatus();
  const status =
    quizStatus[QUIZ_KEY] || (QUIZ_NUM === 1 ? "available" : "locked");

  if (status === "locked") {
    return denyAccess(
      "Quiz Locked",
      `Complete Quiz ${QUIZ_NUM - 1} first to unlock this assessment.`,
    );
  }

  /* 4. Attempts remaining check */
  const attempts = getQuizAttempts();
  const used = attempts[QUIZ_KEY] || 0;
  if (used >= 2 && status !== "done") {
    return denyAccess(
      "No Attempts Remaining",
      "You have used both attempts for this assessment.",
    );
  }

  ATTEMPT_NUMBER = used + 1;
  return true;
}

function denyAccess(title, reason) {
  document.getElementById("deniedTitle").textContent = title;
  document.getElementById("deniedReason").textContent = reason;
  showScreen("screenDenied");
  return false;
}

/* ============================================================
   localStorage HELPERS
============================================================ */

/* Every quiz-related record must belong to ONE student — never a
   shared/global key — otherwise a new student who logs in on the
   same browser inherits the previous student's progress. */
function getUserScopeKey() {
  const cu = JSON.parse(localStorage.getItem("currentUser") || "{}");
  return cu.email || cu.studentId || "guest";
}

/* Older versions of this app stored quiz data under plain shared keys
   (no per-student scope). There's no safe way to know who that old
   data actually belonged to — handing it to "whoever loads the page
   first" was itself the bug (a different student could inherit it).
   So instead we just clear the shared keys once. Every student's own
   progress from that point on is saved under their own scoped key
   and never mixes with anyone else's. */
function migrateLegacyQuizData() {
  ["quizStatus", "quizAttempts", "quizScores", "quizBadges"].forEach((base) =>
    localStorage.removeItem(base),
  );
}

function getQuizStatus() {
  return JSON.parse(
    localStorage.getItem("quizStatus_" + getUserScopeKey()) || "{}",
  );
}
function setQuizStatus(obj) {
  localStorage.setItem("quizStatus_" + getUserScopeKey(), JSON.stringify(obj));
}
function getQuizAttempts() {
  return JSON.parse(
    localStorage.getItem("quizAttempts_" + getUserScopeKey()) || "{}",
  );
}
function setQuizAttempts(obj) {
  localStorage.setItem(
    "quizAttempts_" + getUserScopeKey(),
    JSON.stringify(obj),
  );
}
function getQuizScores() {
  return JSON.parse(
    localStorage.getItem("quizScores_" + getUserScopeKey()) || "{}",
  );
}
function setQuizScores(obj) {
  localStorage.setItem("quizScores_" + getUserScopeKey(), JSON.stringify(obj));
}
function getQuizBadges() {
  return JSON.parse(
    localStorage.getItem("quizBadges_" + getUserScopeKey()) || "{}",
  );
}
function setQuizBadges(obj) {
  localStorage.setItem("quizBadges_" + getUserScopeKey(), JSON.stringify(obj));
}

/* ============================================================
   SCREEN 1: LOAD DETAILS
============================================================ */
function loadQuizDetails() {
  const bank = getQuizBank(CUISINE);
  const quizData = bank[QUIZ_KEY];
  QUESTIONS = quizData.questions;

  const initials = STUDENT.name
    .trim()
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  document.getElementById("detailsQuizTitle").textContent =
    `Quiz ${QUIZ_NUM} — ${quizData.title}`;
  document.getElementById("candidateAvatar").textContent = initials;
  document.getElementById("candidateName").textContent = STUDENT.name;
  document.getElementById("candidateId").textContent = STUDENT.studentId;
  document.getElementById("candidateCourse").textContent = STUDENT.cuisine;
  document.getElementById("candidateQuizName").textContent =
    `Quiz ${QUIZ_NUM} — ${quizData.title}`;

  const attempts = getQuizAttempts();
  const used = attempts[QUIZ_KEY] || 0;
  const remaining = Math.max(0, 2 - used);
  document.getElementById("attemptsRemaining").textContent = remaining;

  const startBtn = document.getElementById("startQuizBtn");
  const checkboxRow = document.querySelector(".confirm-checkbox-row");

  if (remaining === 0) {
    startBtn.disabled = true;
    startBtn.classList.add("locked");
    startBtn.innerHTML = '<i class="fa-solid fa-ban"></i> No Attempts Left';
    if (checkboxRow) checkboxRow.style.display = "none";
  } else {
    /* Locked until the student ticks the confirmation checkbox */
    startBtn.disabled = true;
    startBtn.classList.add("locked");
  }
}

/* ============================================================
   START-QUIZ CONFIRMATION FLOW
   checkbox → unlock button → loading transition → camera
   permission popup → quiz actually starts
============================================================ */
function updateStartButtonLock() {
  const checkbox = document.getElementById("instructionsConfirmCheckbox");
  const startBtn = document.getElementById("startQuizBtn");

  const attempts = getQuizAttempts();
  const used = attempts[QUIZ_KEY] || 0;
  const remaining = Math.max(0, 2 - used);
  if (remaining === 0) return; // stays locked regardless of checkbox

  if (checkbox.checked) {
    startBtn.disabled = false;
    startBtn.classList.remove("locked");
  } else {
    startBtn.disabled = true;
    startBtn.classList.add("locked");
  }
}

function handleStartClick() {
  const checkbox = document.getElementById("instructionsConfirmCheckbox");
  if (!checkbox.checked) return;

  const loadingOverlay = document.getElementById("quizLoadingOverlay");
  loadingOverlay.classList.add("active");

  setTimeout(() => {
    loadingOverlay.classList.remove("active");
    document.getElementById("cameraModalOverlay").classList.add("active");
  }, 1400);
}

function confirmCameraAndStart() {
  document.getElementById("cameraModalOverlay").classList.remove("active");
  startQuiz();
}

function denyCameraAccess() {
  alert(
    "Camera access is required for assessment verification. Please click Allow to begin your quiz.",
  );
}

/* ============================================================
   START QUIZ
============================================================ */
function startQuiz() {
  CURRENT_Q = 0;
  ANSWERS = new Array(QUESTIONS.length).fill(null);
  TIMER_SECONDS = 11 * 60;

  const bank = getQuizBank(CUISINE);
  const quizData = bank[QUIZ_KEY];

  document.getElementById("quizInterfaceName").textContent =
    `Quiz ${QUIZ_NUM} — ${quizData.title}`;
  document.getElementById("quizStudentName").textContent = STUDENT.name;
  document.getElementById("quizAttemptPill").textContent =
    `Attempt ${ATTEMPT_NUMBER} of 2`;

  buildNavigator();
  renderQuestion();
  startTimer();

  showScreen("screenQuiz");
}

/* ============================================================
   TIMER
============================================================ */
function startTimer() {
  clearInterval(TIMER_INTERVAL);
  updateTimerDisplay();

  TIMER_INTERVAL = setInterval(() => {
    TIMER_SECONDS--;
    updateTimerDisplay();

    if (TIMER_SECONDS <= 0) {
      clearInterval(TIMER_INTERVAL);
      autoSubmit();
    }
  }, 1000);
}

function updateTimerDisplay() {
  const m = Math.floor(TIMER_SECONDS / 60);
  const s = TIMER_SECONDS % 60;
  document.getElementById("quizTimerText").textContent =
    String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");

  const pill = document.getElementById("quizTimerPill");
  if (TIMER_SECONDS <= 60) {
    pill.classList.add("warning");
  }
}

function autoSubmit() {
  alert("Time's up! Your assessment is being auto-submitted.");
  finalizeSubmit();
}

/* ============================================================
   QUESTION NAVIGATOR
============================================================ */
function buildNavigator() {
  const grid = document.getElementById("navGrid");
  grid.innerHTML = "";
  QUESTIONS.forEach((_, i) => {
    const tile = document.createElement("div");
    tile.className = "nav-tile";
    tile.textContent = i + 1;
    tile.id = "navTile" + i;
    tile.addEventListener("click", () => {
      CURRENT_Q = i;
      renderQuestion();
    });
    grid.appendChild(tile);
  });
  updateNavigatorState();
}

function updateNavigatorState() {
  QUESTIONS.forEach((_, i) => {
    const tile = document.getElementById("navTile" + i);
    if (!tile) return;
    tile.classList.remove("visited", "current", "answered");

    if (i === CURRENT_Q) {
      tile.classList.add("current");
    } else if (ANSWERS[i] !== null && ANSWERS[i] !== undefined) {
      tile.classList.add("answered");
    } else if (tile.dataset.visited === "true") {
      tile.classList.add("visited");
    }
  });
}

/* ============================================================
   RENDER QUESTION
============================================================ */
function renderQuestion() {
  const q = QUESTIONS[CURRENT_Q];
  document.getElementById("questionProgress").textContent =
    `Question ${CURRENT_Q + 1} of ${QUESTIONS.length}`;
  document.getElementById("questionText").textContent = q.q;

  const list = document.getElementById("optionList");
  list.innerHTML = "";

  const letters = ["A", "B", "C", "D"];
  q.options.forEach((opt, idx) => {
    const item = document.createElement("div");
    item.className =
      "option-item" + (ANSWERS[CURRENT_Q] === idx ? " selected" : "");
    item.innerHTML = `
      <div class="option-radio"></div>
      <div class="option-label-text"><span class="option-letter">${letters[idx]}.</span> ${opt}</div>
    `;
    item.addEventListener("click", () => selectAnswer(idx));
    list.appendChild(item);
  });

  /* Mark visited */
  const tile = document.getElementById("navTile" + CURRENT_Q);
  if (tile) tile.dataset.visited = "true";

  /* Button states */
  document.getElementById("prevBtn").disabled = CURRENT_Q === 0;
  const isLast = CURRENT_Q === QUESTIONS.length - 1;
  document.getElementById("nextBtn").style.display = isLast
    ? "none"
    : "inline-flex";
  document.getElementById("reviewBtn").style.display = isLast
    ? "inline-flex"
    : "none";

  updateNavigatorState();
}

function selectAnswer(idx) {
  ANSWERS[CURRENT_Q] = idx;
  renderQuestion();
}

function goPrev() {
  if (CURRENT_Q > 0) {
    CURRENT_Q--;
    renderQuestion();
  }
}
function goNext() {
  if (CURRENT_Q < QUESTIONS.length - 1) {
    CURRENT_Q++;
    renderQuestion();
  }
}

/* ============================================================
   REVIEW PAGE
============================================================ */
function goToReview() {
  const grid = document.getElementById("reviewGrid");
  grid.innerHTML = "";

  let unanswered = 0;

  QUESTIONS.forEach((_, i) => {
    const answered = ANSWERS[i] !== null && ANSWERS[i] !== undefined;
    if (!answered) unanswered++;

    const tile = document.createElement("div");
    tile.className = "review-tile " + (answered ? "answered" : "unanswered");
    tile.innerHTML = `
      <div class="review-tile-num">Q${i + 1}</div>
      <div class="review-tile-icon">${answered ? "✓" : "✗"}</div>
    `;
    tile.addEventListener("click", () => {
      CURRENT_Q = i;
      renderQuestion();
      showScreen("screenQuiz");
    });
    grid.appendChild(tile);
  });

  const warningBox = document.getElementById("reviewWarning");
  const warningText = document.getElementById("reviewWarningText");
  if (unanswered > 0) {
    warningBox.classList.remove("all-done");
    warningText.textContent = `${unanswered} Question${unanswered > 1 ? "s" : ""} Unanswered`;
  } else {
    warningBox.classList.add("all-done");
    warningText.textContent = "All questions answered. Ready to submit!";
  }

  showScreen("screenReview");
}

function backToQuizFromReview() {
  showScreen("screenQuiz");
}

/* ============================================================
   SUBMIT
============================================================ */
function submitQuiz() {
  if (
    confirm(
      "Are you sure you want to submit this assessment? This cannot be undone.",
    )
  ) {
    finalizeSubmit();
  }
}

function finalizeSubmit() {
  clearInterval(TIMER_INTERVAL);

  const bank = getQuizBank(CUISINE);
  const quizData = bank[QUIZ_KEY];

  /* Calculate score */
  let correct = 0;
  QUESTIONS.forEach((q, i) => {
    if (ANSWERS[i] === q.answer) correct++;
  });
  const total = QUESTIONS.length;
  const pct = Math.round((correct / total) * 100);
  const passed = pct >= 60;
  const grade = getGrade(pct);

  /* Save attempt count */
  const attempts = getQuizAttempts();
  attempts[QUIZ_KEY] = (attempts[QUIZ_KEY] || 0) + 1;
  setQuizAttempts(attempts);

  /* Save score (keep best score) */
  const scores = getQuizScores();
  if (!scores[QUIZ_KEY] || pct > scores[QUIZ_KEY]) {
    scores[QUIZ_KEY] = pct;
  }
  setQuizScores(scores);

  /* Update quiz status */
  const status = getQuizStatus();
  let nextMessage = "";

  if (passed) {
    status[QUIZ_KEY] = "done";

    /* Save badge */
    const badges = getQuizBadges();
    badges[QUIZ_KEY] = quizData.badge;
    setQuizBadges(badges);
  } else {
    status[QUIZ_KEY] = "available"; // stays available to retry
  }

  /* Unlock the next quiz as soon as this one has been ATTEMPTED —
     pass or fail doesn't matter for unlocking, only the attempt counts. */
  if (QUIZ_NUM < 3) {
    const nextKey = "quiz" + (QUIZ_NUM + 1);
    if (!status[nextKey] || status[nextKey] === "locked") {
      status[nextKey] = "available";
    }
    nextMessage = passed
      ? `Quiz ${QUIZ_NUM + 1} Unlocked — Keep Going!`
      : `Quiz ${QUIZ_NUM + 1} is now unlocked. Score 60%+ here anytime to earn this badge.`;
  } else {
    if (passed) {
      nextMessage = "Course Complete! Certificate Eligible 🎉";
      /* Award master badge */
      const badges2 = getQuizBadges();
      badges2.master = bank.masterBadge;
      setQuizBadges(badges2);
    } else {
      nextMessage = "Score 60% or higher to complete the course.";
    }
  }
  setQuizStatus(status);

  /* Update progress % on currentUser.enrollment */
  updateEnrollmentProgress();

  /* Render result screen */
  renderResult(correct, total, pct, passed, grade, quizData, nextMessage);
}

function getGrade(pct) {
  if (pct >= 90) return "A+";
  if (pct >= 80) return "A";
  if (pct >= 70) return "B";
  if (pct >= 60) return "C";
  return "F";
}

function updateEnrollmentProgress() {
  const cu = JSON.parse(localStorage.getItem("currentUser") || "{}");
  if (!cu.enrollment) return;

  const scores = getQuizScores();
  const passedCount = Object.entries(scores).filter(([k, v]) => v >= 60).length;

  /* Simple progress model: each passed quiz = ~33% of course */
  const quizProgress = Math.round((passedCount / 3) * 100);
  cu.enrollment.progress = quizProgress;

  localStorage.setItem("currentUser", JSON.stringify(cu));
}

/* ============================================================
   RENDER RESULT
============================================================ */
function renderResult(
  correct,
  total,
  pct,
  passed,
  grade,
  quizData,
  nextMessage,
) {
  document.getElementById("resultQuizName").textContent =
    `Quiz ${QUIZ_NUM} — ${quizData.title}`;
  document.getElementById("resultTitle").textContent = passed
    ? "Great Work!"
    : "Keep Practicing!";

  document.getElementById("resultScoreFrac").textContent =
    `${correct}/${total}`;
  document.getElementById("resultScorePct").textContent = `${pct}%`;
  document.getElementById("resultGrade").textContent = grade;
  document.getElementById("resultCorrectCount").textContent = correct;
  document.getElementById("resultWrongCount").textContent = total - correct;

  const card = document.getElementById("resultCard");
  card.className = "result-card " + (passed ? "passed" : "failed");

  const statusPill = document.getElementById("resultStatusPill");
  const statusText = document.getElementById("resultStatusText");
  if (passed) {
    statusPill.className = "result-pill status-pass";
    statusPill.querySelector("i").className = "fa-solid fa-circle-check";
    statusText.textContent = "Passed";
  } else {
    statusPill.className = "result-pill status-fail";
    statusPill.querySelector("i").className = "fa-solid fa-circle-xmark";
    statusText.textContent = "Not Passed";
  }

  /* Ring animation */
  const r = 68,
    circ = +(2 * Math.PI * r).toFixed(2);
  const offset = +(circ * (1 - pct / 100)).toFixed(2);
  const ring = document.getElementById("resultRingFill");
  ring.className = "result-ring-fill " + (passed ? "pass" : "fail");
  ring.style.strokeDasharray = circ;
  ring.style.strokeDashoffset = circ;
  setTimeout(() => {
    ring.style.strokeDashoffset = offset;
  }, 400);

  /* Badge box */
  const badgeBox = document.getElementById("resultBadgeBox");
  if (passed) {
    badgeBox.style.display = "flex";
    document.getElementById("resultBadgeName").textContent = quizData.badge;
  } else {
    badgeBox.style.display = "none";
  }

  /* Attempts left */
  const attempts = getQuizAttempts();
  const used = attempts[QUIZ_KEY] || 0;
  const remaining = Math.max(0, 2 - used);
  document.getElementById("resultAttemptsLeft").textContent = remaining;

  /* Next status message */
  const nextBox = document.getElementById("resultNextStatus");
  nextBox.innerHTML = `<i class="fa-solid ${passed ? "fa-unlock" : "fa-rotate-right"}"></i> ${nextMessage}`;

  /* Retry button */
  const retryBtn = document.getElementById("retryBtn");
  if (!passed && remaining > 0) {
    retryBtn.style.display = "inline-flex";
    retryBtn.onclick = () => window.location.reload();
  } else {
    retryBtn.style.display = "none";
  }

  /* Confetti if passed */
  if (passed) fireConfetti();

  /* ── Wrong-answer review section ── */
  renderWrongAnswerReview();

  showScreen("screenResult");
}

/* Escape a few HTML-sensitive characters before inserting text into innerHTML */
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

/* ============================================================
   WRONG-ANSWER REVIEW (results screen)
============================================================ */
function renderWrongAnswerReview() {
  const wrap = document.getElementById("resultReviewToggleWrap");
  const list = document.getElementById("resultReviewList");
  const btn = document.getElementById("resultReviewToggleBtn");
  const panel = document.getElementById("resultReviewPanel");

  const wrongOnes = QUESTIONS.map((q, i) => ({ q, i })).filter(
    ({ q, i }) => ANSWERS[i] !== q.answer,
  );

  if (wrongOnes.length === 0) {
    wrap.style.display = "none";
    return;
  }

  wrap.style.display = "block";

  list.innerHTML = wrongOnes
    .map(({ q, i }) => {
      const yourAnsText =
        ANSWERS[i] === null || ANSWERS[i] === undefined
          ? "Not answered"
          : escapeHtml(q.options[ANSWERS[i]]);
      const correctAnsText = escapeHtml(q.options[q.answer]);
      const explainBlock = q.explain
        ? `<div class="result-review-explain">${escapeHtml(q.explain)}</div>`
        : "";

      return `
        <div class="result-review-item">
          <div class="result-review-qnum">Question ${i + 1}</div>
          <div class="result-review-qtext">${escapeHtml(q.q)}</div>
          <div class="result-review-answer-row">
            <strong>Your answer:</strong>
            <span class="result-review-your-ans">${yourAnsText}</span>
          </div>
          <div class="result-review-answer-row">
            <strong>Correct answer:</strong>
            <span class="result-review-correct-ans">${correctAnsText}</span>
          </div>
          ${explainBlock}
        </div>`;
    })
    .join("");

  /* Reset to collapsed each time results render, and (re)bind the toggle */
  panel.classList.remove("open");
  btn.classList.remove("open");
  btn.onclick = () => {
    panel.classList.toggle("open");
    btn.classList.toggle("open");
  };
}

/* ============================================================
   CONFETTI EFFECT
============================================================ */
function fireConfetti() {
  const colors = [
    "#00614c",
    "#db3332",
    "#f4b394",
    "#97526a",
    "#efb48c",
    "#1e2e54",
  ];
  for (let i = 0; i < 40; i++) {
    const piece = document.createElement("div");
    piece.className = "confetti-piece";
    piece.style.left = Math.random() * 100 + "vw";
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.animationDuration = 2 + Math.random() * 2 + "s";
    piece.style.animationDelay = Math.random() * 0.5 + "s";
    document.body.appendChild(piece);
    setTimeout(() => piece.remove(), 4500);
  }
}

/* ============================================================
   SCREEN SWITCHER
============================================================ */
function showScreen(id) {
  document
    .querySelectorAll(".screen")
    .forEach((s) => s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* Warn before refresh/close during active quiz */
window.addEventListener("beforeunload", function (e) {
  const quizScreen = document.getElementById("screenQuiz");
  if (quizScreen && quizScreen.classList.contains("active")) {
    e.preventDefault();
    e.returnValue = "";
  }
});

/* ============================================================
   ROYAL CULINARY ACADEMY — DASHBOARD JS
   js/dashboard.js
============================================================ */

/* ── Culinary quotes by time of day ── */
const QUOTES = {
  morning: [
    "A great chef is first a great person. Rise and create something extraordinary today.",
    "Every morning is a fresh ingredient — use it well in the kitchen of life.",
    "The secret ingredient is always passion. Good morning, Chef.",
    "Cooking begins at dawn for those who truly love the craft.",
    "Start your day like a perfect mise en place — everything in its place.",
  ],
  afternoon: [
    "Great cooking is about ingredients and technique, passion and love.",
    "In the kitchen, every mistake is a lesson in disguise.",
    "The best recipes are written by those who dare to improvise.",
    "Flavor is your language — speak it fluently today.",
    "A chef who stops learning has stopped cooking.",
  ],
  evening: [
    "The kitchen never sleeps, and neither does a true culinary artist.",
    "Every dish you create is a memory someone will carry forever.",
    "End your day with gratitude — and perhaps a perfectly plated dessert.",
    "The aroma of evening cooking is the most comforting scent in the world.",
    "A meal shared in the evening brings hearts closer together.",
  ],
  night: [
    "Even the quietest kitchen holds the echoes of a thousand great meals.",
    "Dream of flavors yet undiscovered — tomorrow you shall create them.",
    "The greatest chefs plan tomorrow's menu in tonight's silence.",
    "Rest well, for the kitchen awaits your brilliance at dawn.",
    "Stars above, spices within — a chef's night is never truly quiet.",
  ],
};

const TIME_ICONS = {
  morning: "🌅",
  afternoon: "☀️",
  evening: "🌆",
  night: "🌙",
};

/* ── Get time period ── */
function getTimePeriod() {
  const h = new Date().getHours();
  if (h >= 5 && h < 12) return "morning";
  if (h >= 12 && h < 17) return "afternoon";
  if (h >= 17 && h < 21) return "evening";
  return "night";
}

/* ── Get initials from name ── */
function getInitials(name) {
  if (!name) return "S";
  return name
    .trim()
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

/* ── Format today's date ── */
function formatDate() {
  return new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

/* ── Set greeting, icon and quote ── */
function setGreeting(name) {
  const period = getTimePeriod();
  const label = period.charAt(0).toUpperCase() + period.slice(1);
  const quotes = QUOTES[period];
  const quote = quotes[Math.floor(Math.random() * quotes.length)];

  const greetingEl = document.getElementById("timeGreeting");
  const iconEl = document.getElementById("greetingIcon");
  const nameEl = document.getElementById("greetingName");
  const dateEl = document.getElementById("greetingDate");
  const quoteEl = document.getElementById("quoteText");

  if (greetingEl) greetingEl.textContent = label;
  if (iconEl) iconEl.textContent = TIME_ICONS[period];
  if (nameEl) nameEl.textContent = name.split(" ")[0];
  if (dateEl) dateEl.textContent = formatDate();
  if (quoteEl) quoteEl.textContent = quote;
}

/* ── Load all student data from localStorage ── */
function loadDashboard() {
  const cu = JSON.parse(localStorage.getItem("currentUser") || "{}");

  /* Not logged in → redirect */
  if (!cu || !cu.name) {
    window.location.href = "index.html";
    return;
  }

  /* Make sure quiz data (assessments/marks) is scoped to THIS student only */
  migrateLegacyQuizData();

  const name = cu.name || "Student";
  const email = cu.email || "—";
  const studentId = cu.studentId || "—";
  const enrollment = cu.enrollment || {};

  const cuisine = enrollment.cuisine || "—";
  const trainer = enrollment.trainer || "—";
  const enrollDate = enrollment.enrollDate || "—";
  const duration = enrollment.duration || "—";
  const progress = enrollment.progress || 0;

  const initials = getInitials(name);
  const firstName = name.split(" ")[0];

  /* Greeting */
  setGreeting(name);

  /* Sidebar */
  setText("sidebarAvatar", initials);
  setText("sidebarStudentName", name);
  setText(
    "sidebarStudentId",
    studentId !== "—" ? "ID: " + studentId : "Not enrolled yet",
  );

  /* Topbar */
  setText("topbarAvatar", initials);
  setText("topbarNameFull", name);
  setText("dropdownAvatar", initials);
  setText("dropdownName", name);
  setText("dropdownEmail", email);

  /* Hero */
  setText("heroName", name);
  setText("heroStudentId", studentId);
  setText("heroCuisine", cuisine);
  setText("heroTrainer", trainer);
  setText("heroEnrollDate", enrollDate);
  setText("heroDuration", duration);

  /* Progress ring */
  animateProgressRing(progress);

  /* Mini stats */
  setText("miniModules", "0/12");
  setText("miniAssessments", "0/3");
  const certEl = document.getElementById("miniCertStatus");
  if (certEl) {
    certEl.textContent = progress >= 100 ? "Ready" : "In Progress";
    certEl.style.color = progress >= 100 ? "var(--soft-green)" : "var(--peach)";
    certEl.style.fontSize = "11px";
  }
}

/* ── Helper: set text safely ── */
function setText(id, value) {
  const el = document.getElementById(id);
  if (el) el.textContent = value;
}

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

/* ── Animate progress ring ── */
function animateProgressRing(pct) {
  setText("progressPct", pct + "%");
  const r = 68;
  const circ = +(2 * Math.PI * r).toFixed(2);
  const offset = +(circ * (1 - pct / 100)).toFixed(2);
  const ring = document.getElementById("progressRingFill");
  if (!ring) return;
  ring.style.strokeDasharray = circ;
  ring.style.strokeDashoffset = circ;
  setTimeout(() => {
    ring.style.strokeDashoffset = offset;
  }, 500);
}

/* ── Sidebar active link ── */
function setActive(el) {
  document
    .querySelectorAll(".sidebar-link")
    .forEach((l) => l.classList.remove("active"));
  el.classList.add("active");
}

/* ── Smooth scroll ── */
function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

/* ── Mobile sidebar ── */
function toggleSidebar() {
  const sidebar = document.getElementById("sidebar");
  const overlay = document.getElementById("sidebarOverlay");
  const isOpen = sidebar.classList.contains("open");
  if (isOpen) {
    closeSidebar();
  } else {
    sidebar.classList.add("open");
    overlay.classList.add("open");
  }
}
function closeSidebar() {
  document.getElementById("sidebar").classList.remove("open");
  document.getElementById("sidebarOverlay").classList.remove("open");
}

/* ── Profile dropdown toggle ── */
function toggleProfileMenu() {
  const dd = document.getElementById("profileDropdown");
  const profile = document.querySelector(".topbar-profile");
  const isOpen = dd.classList.contains("open");
  dd.classList.toggle("open", !isOpen);
  profile.classList.toggle("open", !isOpen);
}

/* Close dropdown on outside click */
document.addEventListener("click", function (e) {
  const dd = document.getElementById("profileDropdown");
  const profile = document.querySelector(".topbar-profile");
  if (dd && !profile.contains(e.target) && !dd.contains(e.target)) {
    dd.classList.remove("open");
    profile && profile.classList.remove("open");
  }
});

/* ── Showcase video modal ── */
function playShowcase() {
  const overlay = document.getElementById("showcaseModalOverlay");
  const video = document.getElementById("showcaseVideo");
  if (!overlay || !video) return;

  overlay.classList.add("active");
  document.body.style.overflow = "hidden";

  video.currentTime = 0;
  video.play().catch(() => {
    /* Autoplay may be blocked — the poster + controls let the
       student press play manually, so this is safe to ignore. */
  });
}

function closeShowcase() {
  const overlay = document.getElementById("showcaseModalOverlay");
  const video = document.getElementById("showcaseVideo");
  if (!overlay || !video) return;

  video.pause();
  overlay.classList.remove("active");
  document.body.style.overflow = "";
}

document.addEventListener("DOMContentLoaded", function () {
  const overlay = document.getElementById("showcaseModalOverlay");
  const closeBtn = document.getElementById("showcaseModalClose");

  if (closeBtn) closeBtn.addEventListener("click", closeShowcase);

  /* Click on the dark backdrop (not the video itself) also closes it */
  if (overlay) {
    overlay.addEventListener("click", function (e) {
      if (e.target === overlay) closeShowcase();
    });
  }

  /* Esc key closes the modal */
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeShowcase();
  });
});

/* ── Logout ── */
function logoutStudent() {
  if (confirm("Are you sure you want to logout?")) {
    localStorage.removeItem("currentUser");
    window.location.href = "index.html";
  }
}

/* ── Scroll spy ── */
function initScrollSpy() {
  const sections = document.querySelectorAll("section[id]");
  const links = document.querySelectorAll(".sidebar-link[href^='#']");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          links.forEach((l) => l.classList.remove("active"));
          const match = document.querySelector(
            `.sidebar-link[href="#${entry.target.id}"]`,
          );
          if (match) match.classList.add("active");
        }
      });
    },
    { threshold: 0.25 },
  );
  sections.forEach((s) => observer.observe(s));
}

/* ── Section 4: My Courses ── */
const CUISINE_META = {
  "Indian Cuisine": {
    icon: "🍛",
    color: "linear-gradient(135deg,rgba(255,140,0,0.25),rgba(60,32,85,0.25))",
    accent: "linear-gradient(90deg,#f97316,#fbbf24,#ffe4ab)",
    badge: "Indian",
    about:
      "Master the rich tapestry of Indian cooking — from aromatic spice blending and slow-cooked curries to traditional breads and street food classics. You'll develop a deep understanding of regional techniques and authentic flavours.",
  },
  "Chinese Cuisine": {
    icon: "🥢",
    color: "linear-gradient(135deg,rgba(220,38,38,0.2),rgba(14,16,61,0.3))",
    accent: "linear-gradient(90deg,#ef4444,#f97316,#fbbf24)",
    badge: "Chinese",
    about:
      "Explore the art of wok cooking, sauce balancing, and the philosophy of harmony in Chinese culinary tradition. Learn authentic stir-fries, dim sum, noodle craftsmanship, and the precision behind every perfectly timed dish.",
  },
  "Italian Cuisine": {
    icon: "🍝",
    color: "linear-gradient(135deg,rgba(34,197,94,0.18),rgba(14,16,61,0.3))",
    accent: "linear-gradient(90deg,#16a34a,#86efac,#ffe4ab)",
    badge: "Italian",
    about:
      "Dive into the soul of Italian cooking — from hand-rolled pasta and wood-fired pizza to delicate risottos and rich sauces. You'll learn the Italian philosophy that great food begins with great, simple ingredients.",
  },
  "Continental Cuisine": {
    icon: "🍽️",
    color: "linear-gradient(135deg,rgba(99,102,241,0.2),rgba(14,16,61,0.3))",
    accent: "linear-gradient(90deg,#6366f1,#a5b4fc,#ffe4ab)",
    badge: "Continental",
    about:
      "Develop the refined skills of modern European cooking — elegant plating, classic French sauces, fine dining standards, and international techniques that set you apart in any professional kitchen.",
  },
};

function loadCourseSection() {
  const cu = JSON.parse(localStorage.getItem("currentUser") || "{}");
  const enrollment = cu.enrollment || {};
  const cuisine = enrollment.cuisine || "";

  const card = document.getElementById("courseMainCard");
  const notEnrolled = document.getElementById("courseNotEnrolled");

  if (!cuisine) {
    if (card) card.style.display = "none";
    if (notEnrolled) notEnrolled.style.display = "flex";
    return;
  }

  const meta = CUISINE_META[cuisine] || CUISINE_META["Continental Cuisine"];

  /* accent bar */
  const accent = document.getElementById("courseAccentBar");
  if (accent) accent.style.background = meta.accent;

  /* icon */
  const iconEl = document.getElementById("courseCuisineIcon");
  if (iconEl) {
    iconEl.textContent = meta.icon;
    iconEl.style.background = meta.color;
  }

  /* badge */
  setText("courseCuisineBadge", meta.badge);

  /* name, about */
  setText("courseName", cuisine);
  setText("courseAbout", meta.about);

  /* details strip */
  setText("courseEnrollDate", enrollment.enrollDate || "—");
  setText("courseDuration", enrollment.duration || "—");
  setText("courseStudentId", cu.studentId || "—");

  /* trainer */
  setText("courseTrainerName", enrollment.trainer || "—");
}

/* ── Init ── */
document.addEventListener("DOMContentLoaded", function () {
  loadDashboard();
  loadCourseSection();
  loadAssessmentSection();
  loadInternalMarksSection();
  loadJourneySection();
  loadCertificateSection();
  loadClassesSection();
  loadTrainersSection();
  loadBadgesSection();
  loadStreakSection();
  loadNotificationsSection();
  loadResourcesSection();
  loadActivitySection();
  startSessionTracking();
  initScrollSpy();
});

/* ============================================================
   SECTION 5: ASSESSMENT CENTER
============================================================ */
function loadAssessmentSection() {
  const cu = JSON.parse(localStorage.getItem("currentUser") || "{}");
  const enrollment = cu.enrollment || {};
  const cuisine = enrollment.cuisine || "";

  const wrap = document.getElementById("assessmentCardsWrap");
  if (!wrap) return;

  if (!cuisine) {
    wrap.innerHTML = `
      <div class="no-course" style="grid-column:1/-1;">
        <i class="fa-solid fa-pen-to-square"></i>
        <h3>No Active Course</h3>
        <p>Enroll in a course to unlock assessments.</p>
        <a href="index.html"><i class="fa-solid fa-arrow-right"></i> Browse Courses</a>
      </div>`;
    return;
  }

  const bank = typeof getQuizBank === "function" ? getQuizBank(cuisine) : null;
  if (!bank) return;

  const scopeKey = getUserScopeKey();
  const status = JSON.parse(
    localStorage.getItem("quizStatus_" + scopeKey) || "{}",
  );
  const attempts = JSON.parse(
    localStorage.getItem("quizAttempts_" + scopeKey) || "{}",
  );
  const scores = JSON.parse(
    localStorage.getItem("quizScores_" + scopeKey) || "{}",
  );

  const quizList = [
    { key: "quiz1", num: 1, data: bank.quiz1, badgeIcon: "\ud83c\udfc5" },
    { key: "quiz2", num: 2, data: bank.quiz2, badgeIcon: "\ud83c\udf36\ufe0f" },
    { key: "quiz3", num: 3, data: bank.quiz3, badgeIcon: "\ud83c\udf5b" },
  ];

  wrap.innerHTML = "";

  quizList.forEach((quiz, idx) => {
    const quizStatus = status[quiz.key] || (idx === 0 ? "available" : "locked");
    const used = attempts[quiz.key] || 0;
    const remaining = Math.max(0, 2 - used);
    const score = scores[quiz.key];

    const card = document.createElement("div");
    card.className = "assess-card " + quizStatus;

    if (quizStatus === "done") {
      card.innerHTML = `
        <div class="assess-status-badge done"><i class="fa-solid fa-circle-check"></i> Completed</div>
        <div class="assess-num">Quiz ${quiz.num}</div>
        <div class="assess-title">${quiz.data.title}</div>
        <div class="assess-meta">
          <span><i class="fa-solid fa-list-ol"></i> 10 Questions</span>
          <span><i class="fa-solid fa-clock"></i> 20 Min</span>
        </div>
        <div class="assess-score-row">
          <div class="assess-score-value">${score}%</div>
          <div class="assess-score-label">Your Score</div>
        </div>
        <div class="assess-badge-row">
          <span class="assess-badge-icon">${quiz.badgeIcon}</span>
          <span class="assess-badge-name">${quiz.data.badge}</span>
        </div>
        <button class="assess-btn assess-btn-done" onclick="window.location.href='quiz.html?quiz=${quiz.num}'">
          <i class="fa-solid fa-arrow-rotate-right"></i> Review / Retake
        </button>
      `;
    } else if (quizStatus === "available") {
      card.innerHTML = `
        <div class="assess-status-badge available"><i class="fa-solid fa-lock-open"></i> Available</div>
        <div class="assess-num">Quiz ${quiz.num}</div>
        <div class="assess-title">${quiz.data.title}</div>
        <div class="assess-meta">
          <span><i class="fa-solid fa-list-ol"></i> 10 Questions</span>
          <span><i class="fa-solid fa-clock"></i> 20 Min</span>
          <span><i class="fa-solid fa-rotate-right"></i> ${remaining} Attempts Left</span>
        </div>
        <button class="assess-btn assess-btn-start" onclick="window.location.href='quiz.html?quiz=${quiz.num}'" ${remaining === 0 ? "disabled" : ""}>
          <i class="fa-solid fa-rocket"></i> ${remaining === 0 ? "No Attempts Left" : "Start Assessment"}
        </button>
      `;
    } else {
      card.innerHTML = `
        <div class="assess-status-badge locked"><i class="fa-solid fa-lock"></i> Locked</div>
        <div class="assess-num">Quiz ${quiz.num}</div>
        <div class="assess-title">${quiz.data.title}</div>
        <div class="assess-meta">
          <span><i class="fa-solid fa-list-ol"></i> 10 Questions</span>
          <span><i class="fa-solid fa-clock"></i> 20 Min</span>
        </div>
        <div class="assess-locked-msg">
          <i class="fa-solid fa-circle-info"></i> Complete Quiz ${quiz.num - 1} to unlock
        </div>
        <button class="assess-btn assess-btn-locked" disabled>
          <i class="fa-solid fa-lock"></i> Locked
        </button>
      `;
    }

    wrap.appendChild(card);
  });
}

/* ============================================================
   SECTION 6: INTERNAL MARKS CENTER
============================================================ */
function loadInternalMarksSection() {
  const cu = JSON.parse(localStorage.getItem("currentUser") || "{}");
  const enrollment = cu.enrollment || {};
  const cuisine = enrollment.cuisine || "";

  const wrap = document.getElementById("internalMarksWrap");
  if (!wrap) return;

  if (!cuisine) {
    wrap.innerHTML = `
      <div class="no-course">
        <i class="fa-solid fa-star-half-stroke"></i>
        <h3>No Marks Yet</h3>
        <p>Enroll in a course and complete assessments to see your internal marks.</p>
      </div>`;
    return;
  }

  const bank = typeof getQuizBank === "function" ? getQuizBank(cuisine) : null;
  if (!bank) return;

  const scores = JSON.parse(
    localStorage.getItem("quizScores_" + getUserScopeKey()) || "{}",
  );

  const quizKeys = ["quiz1", "quiz2", "quiz3"];
  const quizTitles = quizKeys.map((k) => (bank[k] ? bank[k].title : k));
  const quizScoresArr = quizKeys.map((k) =>
    scores[k] !== undefined ? scores[k] : null,
  );

  const attempted = quizScoresArr.filter((s) => s !== null);
  const finalScore =
    attempted.length > 0
      ? Math.round(attempted.reduce((a, b) => a + b, 0) / 3)
      : 0;
  const grade = getMarksGrade(finalScore, attempted.length);

  const r = 60,
    circ = +(2 * Math.PI * r).toFixed(2);
  const offset = +(circ * (1 - finalScore / 100)).toFixed(2);

  let rowsHtml = "";
  quizKeys.forEach((k, i) => {
    const score = quizScoresArr[i];
    const pct = score !== null ? score : 0;
    const statusLabel =
      score === null ? "Not Attempted" : score >= 60 ? "Passed" : "Failed";
    const statusClass =
      score === null ? "pending" : score >= 60 ? "pass" : "fail";

    rowsHtml += `
      <div class="marks-row">
        <div class="marks-row-label">
          <span class="marks-row-name">Quiz ${i + 1}: ${quizTitles[i]}</span>
          <span class="marks-row-status ${statusClass}">${statusLabel}</span>
        </div>
        <div class="marks-row-bar-wrap">
          <div class="marks-row-bar"><div class="marks-row-fill" style="width:${pct}%;"></div></div>
          <span class="marks-row-pct">${score !== null ? pct + "%" : "—"}</span>
        </div>
      </div>`;
  });

  wrap.innerHTML = `
    <div class="marks-card">
      <div class="marks-card-orb"></div>
      <div class="marks-top">
        <div class="marks-ring-wrap">
          <svg width="140" height="140" viewBox="0 0 140 140">
            <circle class="marks-ring-track" cx="70" cy="70" r="${r}"/>
            <circle class="marks-ring-fill" id="marksRingFill" cx="70" cy="70" r="${r}"
              style="stroke-dasharray:${circ};stroke-dashoffset:${circ};"/>
          </svg>
          <div class="marks-ring-center">
            <div class="marks-ring-score">${finalScore}</div>
            <div class="marks-ring-sub">/ 100</div>
          </div>
        </div>
        <div class="marks-summary">
          <div class="marks-summary-label">Internal Marks</div>
          <div class="marks-summary-value">${finalScore} / 100</div>
          <div class="marks-grade-badge grade-${grade.toLowerCase().replace("+", "plus")}">Grade: ${grade}</div>
          <div class="marks-summary-sub">${attempted.length}/3 Assessments Attempted</div>
        </div>
      </div>
      <div class="marks-breakdown">
        <div class="marks-breakdown-title">Score Breakdown</div>
        ${rowsHtml}
      </div>
    </div>`;

  setTimeout(() => {
    const fill = document.getElementById("marksRingFill");
    if (fill) fill.style.strokeDashoffset = offset;
  }, 300);
}

function getMarksGrade(score, attemptedCount) {
  if (attemptedCount === 0) return "—";
  if (score >= 90) return "A+";
  if (score >= 80) return "A";
  if (score >= 70) return "B";
  if (score >= 60) return "C";
  return "F";
}

/* ============================================================
   SECTION 3: LEARNING JOURNEY TIMELINE (DYNAMIC)
   Quiz unlock rule: Quiz 1 always available. Quiz N+1 unlocks as
   soon as Quiz N has been ATTEMPTED (pass or fail doesn't matter).
   Only the highest score per quiz counts.
============================================================ */
function loadJourneySection() {
  const cu = JSON.parse(localStorage.getItem("currentUser") || "{}");
  const enrollment = cu.enrollment || {};
  const cuisine = enrollment.cuisine || "";

  const bank = typeof getQuizBank === "function" ? getQuizBank(cuisine) : null;
  if (!bank) return;

  const journeyScopeKey = getUserScopeKey();
  const status = JSON.parse(
    localStorage.getItem("quizStatus_" + journeyScopeKey) || "{}",
  );
  const attempts = JSON.parse(
    localStorage.getItem("quizAttempts_" + journeyScopeKey) || "{}",
  );
  const scores = JSON.parse(
    localStorage.getItem("quizScores_" + journeyScopeKey) || "{}",
  );

  const quizKeys = ["quiz1", "quiz2", "quiz3"];
  const quizIcons = ["fa-pen-to-square", "fa-seedling", "fa-mortar-pestle"];

  /* Work out each quiz's state: done | active | locked */
  const steps = quizKeys.map((key, idx) => {
    const st = status[key] || (idx === 0 ? "available" : "locked");
    const used = attempts[key] || 0;
    const remaining = Math.max(0, 2 - used);
    const score = scores[key];
    let state = "locked";
    if (st === "done") state = "done";
    else if (st !== "locked") state = "available";
    return {
      key,
      num: idx + 1,
      icon: quizIcons[idx] || "fa-pen-to-square",
      title: bank[key] ? bank[key].title : "",
      badgeName: bank[key] ? bank[key].badge : "",
      state,
      used,
      remaining,
      score,
    };
  });

  /* Only the first not-yet-done step gets the "YOU ARE HERE" tag */
  const currentIndex = steps.findIndex((s) => s.state !== "done");

  const passedCount = steps.filter((s) => s.state === "done").length;
  const certDone = passedCount === quizKeys.length;

  /* ── Render each quiz step ── */
  steps.forEach((s, idx) => {
    const el = document.getElementById("jstepQuiz" + s.num);
    if (!el) return;

    if (s.state === "done") {
      const grade = getMarksGrade(s.score || 0, 1);
      el.className = "jstep jstep-done";
      el.innerHTML = `
        <div class="jnode jnode-done">
          <span class="jscore-pill jscore-gold">${s.score}%</span>
          <i class="fa-solid ${s.icon}"></i>
        </div>
        <div class="jstep-body">
          <div class="jstep-title">Quiz ${s.num}</div>
          <div class="jstep-sub">${s.badgeName}</div>
          <div class="jstep-badge jbadge-done">${grade} Grade</div>
        </div>`;
    } else if (s.state === "available") {
      const isCurrent = idx === currentIndex;
      el.className = "jstep jstep-active";
      el.innerHTML = `
        <div class="jnode jnode-active">
          ${isCurrent ? '<span class="jactive-tag">&#9654; YOU ARE HERE</span>' : ""}
          <div class="jactive-dot"></div>
          <i class="fa-solid fa-clock"></i>
        </div>
        <div class="jstep-body">
          <div class="jstep-title jstep-title-active">Quiz ${s.num}</div>
          <div class="jstep-sub jstep-sub-active">${s.remaining} Attempt${s.remaining === 1 ? "" : "s"} Left</div>
          <div class="jstep-badge jbadge-active">In Progress</div>
        </div>`;
    } else {
      el.className = "jstep jstep-locked";
      el.innerHTML = `
        <div class="jnode jnode-locked">
          <i class="fa-solid fa-lock"></i>
        </div>
        <div class="jstep-body">
          <div class="jstep-title">Quiz ${s.num}</div>
          <div class="jstep-sub">${s.title}</div>
          <div class="jstep-badge jbadge-locked">Locked</div>
        </div>`;
    }
  });

  /* ── Render certificate step ── */
  const certEl = document.getElementById("jstepCertificate");
  if (certEl) {
    if (certDone) {
      certEl.className = "jstep jstep-done";
      certEl.innerHTML = `
        <div class="jnode jnode-done">
          <i class="fa-solid fa-award"></i>
        </div>
        <div class="jstep-body">
          <div class="jstep-title">Certificate</div>
          <div class="jstep-sub">${cuisine || "—"}</div>
          <div class="jstep-badge jbadge-done">Earned</div>
        </div>`;
    } else {
      certEl.className = "jstep jstep-locked";
      certEl.innerHTML = `
        <div class="jnode jnode-locked">
          <i class="fa-solid fa-award"></i>
        </div>
        <div class="jstep-body">
          <div class="jstep-title">Certificate</div>
          <div class="jstep-sub">${cuisine || "—"}</div>
          <div class="jstep-badge jbadge-locked">Pending</div>
        </div>`;
    }
  }

  /* ── Overall completion: Enrolment + Module 1 + Module 2 are
     always-done static steps, plus the 3 quizzes + certificate ── */
  const totalSteps = 7;
  const staticDoneSteps = 3; // Enrolment, Module 1, Module 2
  const doneSteps = staticDoneSteps + passedCount + (certDone ? 1 : 0);
  const overallPct = Math.round((doneSteps / totalSteps) * 100);

  setText("journeyOverallPctTop", overallPct + "% Complete");
  setText("journeyProgRight", overallPct + "%");
  setText("jsummStepsDone", doneSteps + "/" + totalSteps);

  const scoreVals = quizKeys
    .map((k) => scores[k])
    .filter((v) => v !== undefined && v !== null);
  const bestScore = scoreVals.length ? Math.max(...scoreVals) : 0;
  setText("jsummBestScore", scoreVals.length ? bestScore + "%" : "—");

  const quizzesLeft = quizKeys.length - passedCount;
  setText("jsummQuizzesLeft", quizzesLeft);
  setText(
    "jsummEstCert",
    quizzesLeft === 0
      ? "Ready!"
      : `~${quizzesLeft} Wk${quizzesLeft === 1 ? "" : "s"}`,
  );

  /* Rail + progress bar fills (override the fixed CSS keyframe values) */
  const railFill = document.getElementById("journeyRailFill");
  if (railFill) {
    railFill.style.animation = "none";
    railFill.style.width = overallPct + "%";
  }
  const progFill = document.getElementById("journeyProgFill");
  if (progFill) {
    progFill.style.animation = "none";
    progFill.style.width = overallPct + "%";
  }
}

/* ============================================================
   SECTION 7: CERTIFICATE PROGRESS
============================================================ */
function loadCertificateSection() {
  const cu = JSON.parse(localStorage.getItem("currentUser") || "{}");
  const enrollment = cu.enrollment || {};
  const cuisine = enrollment.cuisine || "";
  const scopeKey = getUserScopeKey();
  const wrap = document.getElementById("certificateWrap");
  if (!wrap) return;

  if (!cuisine) {
    wrap.innerHTML = `
      <div class="no-course">
        <i class="fa-solid fa-certificate"></i>
        <h3>No Active Course</h3>
        <p>Enroll in a course to earn your certificate.</p>
        <a href="index.html"><i class="fa-solid fa-arrow-right"></i> Browse Courses</a>
      </div>`;
    return;
  }

  const scores = JSON.parse(
    localStorage.getItem("quizScores_" + scopeKey) || "{}",
  );
  const status = JSON.parse(
    localStorage.getItem("quizStatus_" + scopeKey) || "{}",
  );

  const q1Pass = (scores["quiz1"] || 0) >= 60;
  const q2Pass = (scores["quiz2"] || 0) >= 60;
  const q3Pass = (scores["quiz3"] || 0) >= 60;
  const avgScore =
    scores["quiz1"] || scores["quiz2"] || scores["quiz3"]
      ? Math.round(
          [
            scores["quiz1"] || 0,
            scores["quiz2"] || 0,
            scores["quiz3"] || 0,
          ].reduce((a, b) => a + b, 0) / 3,
        )
      : 0;
  const marksPass = avgScore >= 60;
  const allPassed = q1Pass && q2Pass && q3Pass && marksPass;

  const reqs = [
    {
      label: "Quiz 1 — History & Origins",
      done: q1Pass,
      score: scores["quiz1"],
    },
    {
      label: "Quiz 2 — Ingredients & Techniques",
      done: q2Pass,
      score: scores["quiz2"],
    },
    {
      label: "Quiz 3 — Dishes, Culture & Etiquette",
      done: q3Pass,
      score: scores["quiz3"],
    },
    {
      label: "Internal Marks Above 60%",
      done: marksPass,
      score: avgScore || null,
    },
  ];

  const reqsHtml = reqs
    .map(
      (r) => `
    <div class="cert-req-row ${r.done ? "done" : "pending"}">
      <div class="cert-req-icon">
        <i class="fa-solid ${r.done ? "fa-circle-check" : "fa-circle-half-stroke"}"></i>
      </div>
      <div class="cert-req-text">
        <div class="cert-req-label">${r.label}</div>
        ${
          r.score !== undefined && r.score !== null
            ? `<div class="cert-req-score">${r.score}%</div>`
            : `<div class="cert-req-score pending-text">Not attempted</div>`
        }
      </div>
      <div class="cert-req-status">${r.done ? "Complete" : "Pending"}</div>
    </div>`,
    )
    .join("");

  const statusHtml = allPassed
    ? `<div class="cert-status-badge ready">
         <i class="fa-solid fa-trophy"></i>
         Certificate Ready to Download!
       </div>`
    : `<div class="cert-status-badge locked">
         <i class="fa-solid fa-lock"></i>
         Complete all requirements to unlock
       </div>`;

  wrap.innerHTML = `
    <div class="cert-card">
      <div class="cert-card-orb"></div>
      <div class="cert-left">

        <!-- Certificate preview -->
        <div class="cert-preview ${allPassed ? "unlocked" : "blurred"}">
          <div class="cert-preview-inner" id="certPreviewInner">

            <!-- Navy border frame -->
            <div class="cp-frame">

              <!-- Corner ornaments -->
              <div class="cp-corner cp-corner-tl">❧</div>
              <div class="cp-corner cp-corner-tr">❧</div>
              <div class="cp-corner cp-corner-bl">❧</div>
              <div class="cp-corner cp-corner-br">❧</div>

              <!-- TOP ROW: cert id | logo badge | date -->
              <div class="cp-top-row">
                <div class="cp-laurel-box">
                  <div class="cp-laurel">🏅</div>
                  <div class="cp-laurel-text">
                    <div class="cp-laurel-label">CERTIFICATE ID</div>
                    <div class="cp-laurel-value">${"RCA/" + new Date().getFullYear() + "/" + (cu.studentId || "00000").replace("RCA","")}</div>
                    <div class="cp-laurel-star">★</div>
                  </div>
                </div>

                <!-- Top center logo badge -->
                <div class="cp-logo-badge">
                  <div class="cp-logo-icon">👨‍🍳</div>
                  <div class="cp-logo-name">ROYAL CULINARY<br>ACADEMY</div>
                  <div class="cp-logo-stars">★ ★ ★</div>
                </div>

                <div class="cp-laurel-box cp-laurel-right">
                  <div class="cp-laurel">🏅</div>
                  <div class="cp-laurel-text">
                    <div class="cp-laurel-label">DATE OF ISSUE</div>
                    <div class="cp-laurel-value">${new Date().toLocaleDateString("en-IN", {day:"2-digit", month:"long", year:"numeric"})}</div>
                    <div class="cp-laurel-star">★</div>
                  </div>
                </div>
              </div>

              <!-- Watermark chef -->
              <div class="cp-watermark">👨‍🍳</div>

              <!-- MAIN TITLE -->
              <div class="cp-main-title">CERTIFICATE</div>
              <div class="cp-subtitle-row">
                <span class="cp-deco">⸻</span>
                <span class="cp-subtitle">OF COMPLETION</span>
                <span class="cp-deco">⸻</span>
              </div>

              <!-- Body -->
              <div class="cp-body">
                <div class="cp-certify-text">THIS IS TO CERTIFY THAT</div>
                <div class="cp-student-name">${cu.name || "Student Name"}</div>
                <div class="cp-name-deco">~ ∿ ~</div>
                <div class="cp-completed-text">has successfully completed the professional training program in</div>
                <div class="cp-course-name">${cuisine}</div>
                <div class="cp-tagline">with dedication, practical excellence and a passion for culinary arts.<br>We wish you a successful and rewarding career ahead.</div>
              </div>

              <!-- Left seal + Right motto -->
              <div class="cp-medal-seal">
                <div class="cp-seal-left">
                  <div class="cp-seal-circle">
                    <div class="cp-seal-inner">
                      <div class="cp-seal-top">PROFESSIONAL</div>
                      <div class="cp-seal-mid">CULINARY<br>EXCELLENCE</div>
                      <div class="cp-seal-stars">★ ★ ★</div>
                    </div>
                  </div>
                  <div class="cp-ribbon">🎀</div>
                </div>
                <div class="cp-motto">
                  <div class="cp-motto-line">Cook</div>
                  <div class="cp-motto-line">Learn</div>
                  <div class="cp-motto-line">Inspire</div>
                  <div class="cp-motto-line">Succeed</div>
                </div>
              </div>

              <!-- SIGNATURES -->
              <div class="cp-sigs-row">
                <div class="cp-sig-block">
                  <div class="cp-sig-script">${enrollment.trainer ? enrollment.trainer.replace("Chef ","") : "Rahul Mehta"}</div>
                  <div class="cp-sig-line-gold"></div>
                  <div class="cp-sig-name">${enrollment.trainer || "Chef Rahul Mehta"}</div>
                  <div class="cp-sig-role">Head Chef Trainer</div>
                </div>
                <div class="cp-center-seal">
                  <div class="cp-center-seal-circle">
                    <div class="cp-cs-top">EXCELLENCE IN</div>
                    <div class="cp-cs-star">⭐</div>
                    <div class="cp-cs-bottom">CULINARY EDUCATION</div>
                  </div>
                </div>
                <div class="cp-sig-block">
                  <div class="cp-sig-script">Anjali</div>
                  <div class="cp-sig-line-gold"></div>
                  <div class="cp-sig-name">Chef Anjali Sharma</div>
                  <div class="cp-sig-role">Director</div>
                </div>
              </div>

              <!-- BOTTOM FOOTER STRIP -->
              <div class="cp-footer-strip">
                <div class="cp-footer-item"><span>👨‍🍳</span> EXPERT FACULTY</div>
                <div class="cp-footer-divider">|</div>
                <div class="cp-footer-item"><span>🍽️</span> PRACTICAL TRAINING</div>
                <div class="cp-footer-divider">|</div>
                <div class="cp-footer-item"><span>📜</span> CERTIFICATION</div>
                <div class="cp-footer-divider">|</div>
                <div class="cp-footer-item"><span>👥</span> PLACEMENT SUPPORT</div>
                <div class="cp-footer-divider">|</div>
                <div class="cp-footer-item"><span>⭐</span> INDUSTRY RECOGNIZED</div>
              </div>

            </div>
          </div>
          ${!allPassed ? '<div class="cert-lock-overlay"><i class="fa-solid fa-lock"></i><span>Complete all quizzes to unlock</span></div>' : ""}
        </div>

      </div>
      <div class="cert-right">
        <div class="cert-right-title">Requirements Checklist</div>
        <div class="cert-reqs">${reqsHtml}</div>
        ${statusHtml}
        ${
          allPassed
            ? `<button class="cert-download-btn" onclick="downloadCertificate()">
               <i class="fa-solid fa-download"></i> Download Certificate (PDF)
             </button>`
            : `<button class="cert-download-btn disabled" disabled>
               <i class="fa-solid fa-lock"></i> Locked — Complete Requirements
             </button>`
        }
      </div>
    </div>`;
}

/* ── Generate & download certificate PDF ── */
function downloadCertificate() {
  const el = document.getElementById("certPreviewInner");
  if (!el) return;

  const btn = document.querySelector(".cert-download-btn");
  if (btn) {
    btn.textContent = "Generating PDF...";
    btn.disabled = true;
  }

  html2canvas(el, { scale: 2, useCORS: true, backgroundColor: "#fff" })
    .then((canvas) => {
      const { jsPDF } = window.jspdf;
      const pdf = new jsPDF({
        orientation: "landscape",
        unit: "px",
        format: [canvas.width / 2, canvas.height / 2],
      });
      pdf.addImage(
        canvas.toDataURL("image/jpeg", 1.0),
        "JPEG",
        0,
        0,
        canvas.width / 2,
        canvas.height / 2,
      );
      const cu = JSON.parse(localStorage.getItem("currentUser") || "{}");
      pdf.save("RCA_Certificate_" + (cu.studentId || "Student") + ".pdf");
      if (btn) {
        btn.innerHTML =
          '<i class="fa-solid fa-download"></i> Download Certificate (PDF)';
        btn.disabled = false;
      }
    })
    .catch(() => {
      if (btn) {
        btn.innerHTML =
          '<i class="fa-solid fa-download"></i> Download Certificate (PDF)';
        btn.disabled = false;
      }
    });
}

/* ============================================================
   SECTION 8: UPCOMING CLASSES
============================================================ */
const CLASS_SCHEDULE = {
  "Indian Cuisine": [
    {
      day: "Today",
      time: "2:00 PM",
      title: "Knife Skills & Prep Techniques",
      trainer: "Chef Rajesh Sharma",
      icon: "🔪",
      tag: "Practical",
    },
    {
      day: "Today",
      time: "5:00 PM",
      title: "Spice Blending Masterclass",
      trainer: "Chef Rajesh Sharma",
      icon: "🌶️",
      tag: "Live",
    },
    {
      day: "Tomorrow",
      time: "11:00 AM",
      title: "Dal & Curry Foundations",
      trainer: "Chef Rajesh Sharma",
      icon: "🍛",
      tag: "Practical",
    },
    {
      day: "Tomorrow",
      time: "3:00 PM",
      title: "Indian Bread Workshop — Naan & Roti",
      trainer: "Chef Priya Nair",
      icon: "🫓",
      tag: "Workshop",
    },
    {
      day: "Saturday",
      time: "10:00 AM",
      title: "Regional Cuisine Lab — South India",
      trainer: "Chef Priya Nair",
      icon: "🥘",
      tag: "Lab",
    },
    {
      day: "Saturday",
      time: "2:00 PM",
      title: "Street Food & Chaat Session",
      trainer: "Chef Rajesh Sharma",
      icon: "🍢",
      tag: "Live",
    },
    {
      day: "Sunday",
      time: "11:00 AM",
      title: "Desserts & Mithai Masterclass",
      trainer: "Chef Priya Nair",
      icon: "🍮",
      tag: "Workshop",
    },
  ],
  "Italian Cuisine": [
    {
      day: "Today",
      time: "2:00 PM",
      title: "Fresh Pasta Making — From Scratch",
      trainer: "Chef Marco Rossi",
      icon: "🍝",
      tag: "Practical",
    },
    {
      day: "Today",
      time: "5:00 PM",
      title: "Italian Sauces Masterclass",
      trainer: "Chef Marco Rossi",
      icon: "🍅",
      tag: "Live",
    },
    {
      day: "Tomorrow",
      time: "11:00 AM",
      title: "Neapolitan Pizza Workshop",
      trainer: "Chef Marco Rossi",
      icon: "🍕",
      tag: "Workshop",
    },
    {
      day: "Tomorrow",
      time: "3:00 PM",
      title: "Risotto & Gnocchi Lab",
      trainer: "Chef Sofia Bianchi",
      icon: "🍚",
      tag: "Lab",
    },
    {
      day: "Saturday",
      time: "10:00 AM",
      title: "Italian Desserts — Tiramisu & Cannoli",
      trainer: "Chef Sofia Bianchi",
      icon: "🍮",
      tag: "Practical",
    },
    {
      day: "Saturday",
      time: "2:00 PM",
      title: "Wine & Food Pairing Session",
      trainer: "Chef Marco Rossi",
      icon: "🍷",
      tag: "Live",
    },
    {
      day: "Sunday",
      time: "11:00 AM",
      title: "Antipasto & Bruschetta Workshop",
      trainer: "Chef Sofia Bianchi",
      icon: "🥗",
      tag: "Workshop",
    },
  ],
  "Chinese Cuisine": [
    {
      day: "Today",
      time: "2:00 PM",
      title: "Wok Techniques & Stir-Fry Basics",
      trainer: "Chef Li Wei",
      icon: "🥢",
      tag: "Practical",
    },
    {
      day: "Today",
      time: "5:00 PM",
      title: "Dim Sum & Dumpling Masterclass",
      trainer: "Chef Li Wei",
      icon: "🥟",
      tag: "Live",
    },
    {
      day: "Tomorrow",
      time: "11:00 AM",
      title: "Chinese Noodle Craftsmanship",
      trainer: "Chef Li Wei",
      icon: "🍜",
      tag: "Workshop",
    },
    {
      day: "Tomorrow",
      time: "3:00 PM",
      title: "Sichuan Spice & Flavor Balancing",
      trainer: "Chef Mei Chen",
      icon: "🌶️",
      tag: "Lab",
    },
    {
      day: "Saturday",
      time: "10:00 AM",
      title: "Cantonese Cooking Lab",
      trainer: "Chef Mei Chen",
      icon: "🍱",
      tag: "Practical",
    },
    {
      day: "Saturday",
      time: "2:00 PM",
      title: "Hot Pot Culture & Preparation",
      trainer: "Chef Li Wei",
      icon: "🫕",
      tag: "Live",
    },
    {
      day: "Sunday",
      time: "11:00 AM",
      title: "Chinese Desserts & Tea Ceremony",
      trainer: "Chef Mei Chen",
      icon: "🍵",
      tag: "Workshop",
    },
  ],
  "Continental Cuisine": [
    {
      day: "Today",
      time: "2:00 PM",
      title: "French Mother Sauces Masterclass",
      trainer: "Chef Pierre Dubois",
      icon: "🥣",
      tag: "Practical",
    },
    {
      day: "Today",
      time: "5:00 PM",
      title: "Fine Dining Plating Techniques",
      trainer: "Chef Pierre Dubois",
      icon: "🍽️",
      tag: "Live",
    },
    {
      day: "Tomorrow",
      time: "11:00 AM",
      title: "Braising & Slow Cooking Lab",
      trainer: "Chef Pierre Dubois",
      icon: "🥩",
      tag: "Lab",
    },
    {
      day: "Tomorrow",
      time: "3:00 PM",
      title: "Classical European Desserts",
      trainer: "Chef Elena Müller",
      icon: "🍮",
      tag: "Workshop",
    },
    {
      day: "Saturday",
      time: "10:00 AM",
      title: "Mise en Place & Kitchen Organization",
      trainer: "Chef Elena Müller",
      icon: "👩‍🍳",
      tag: "Practical",
    },
    {
      day: "Saturday",
      time: "2:00 PM",
      title: "Continental Soup & Stocks",
      trainer: "Chef Pierre Dubois",
      icon: "🍲",
      tag: "Live",
    },
    {
      day: "Sunday",
      time: "11:00 AM",
      title: "Wine & Cheese Pairing Masterclass",
      trainer: "Chef Elena Müller",
      icon: "🍷",
      tag: "Workshop",
    },
  ],
};

const TAG_COLORS = {
  Live: {
    bg: "rgba(214,104,83,0.14)",
    color: "#ff9b81",
    border: "rgba(214,104,83,0.4)",
    accent: "#d66853",
    live: true,
  },
  Practical: {
    bg: "rgba(125,78,87,0.20)",
    color: "#e3aeb4",
    border: "rgba(125,78,87,0.45)",
    accent: "#7d4e57",
  },
  Workshop: {
    bg: "rgba(54,65,86,0.35)",
    color: "#a9bbd1",
    border: "rgba(54,65,86,0.6)",
    accent: "#364156",
  },
  Lab: {
    bg: "rgba(90,72,87,0.30)",
    color: "#cf9fac",
    border: "rgba(90,72,87,0.55)",
    accent: "#5a4857",
  },
};

const DAY_COLORS = {
  Today: { accent: "#d66853", label: "TODAY" },
  Tomorrow: { accent: "#7d4e57", label: "TOMORROW" },
  Saturday: { accent: "#364156", label: "SATURDAY" },
  Sunday: { accent: "#5a4857", label: "SUNDAY" },
};

function loadClassesSection() {
  const cu = JSON.parse(localStorage.getItem("currentUser") || "{}");
  const enrollment = cu.enrollment || {};
  const cuisine = enrollment.cuisine || "";
  const wrap = document.getElementById("classesWrap");
  if (!wrap) return;

  if (!cuisine) {
    wrap.innerHTML = `
      <div class="no-course">
        <i class="fa-solid fa-calendar-days"></i>
        <h3>No Schedule Yet</h3>
        <p>Enroll in a course to see your class schedule.</p>
      </div>`;
    return;
  }

  const classes =
    CLASS_SCHEDULE[cuisine] || CLASS_SCHEDULE["Continental Cuisine"];

  /* Group by day */
  const grouped = {};
  classes.forEach((c) => {
    if (!grouped[c.day]) grouped[c.day] = [];
    grouped[c.day].push(c);
  });

  const daysOrder = ["Today", "Tomorrow", "Saturday", "Sunday"];

  let html = '<div class="classes-timeline">';

  daysOrder.forEach((day) => {
    if (!grouped[day]) return;
    const dc = DAY_COLORS[day] || {
      accent: "#d66853",
      label: day.toUpperCase(),
    };
    const count = grouped[day].length;

    html += `
      <div class="classes-day-group">
        <div class="classes-day-head" style="--dot:${dc.accent};">
          <div class="classes-day-marker" style="--dot:${dc.accent};">
            <div class="classes-day-dot"></div>
          </div>
          <div class="classes-day-label" style="--dot:${dc.accent};">${dc.label}</div>
          <div class="classes-day-count">${count} ${count === 1 ? "class" : "classes"}</div>
        </div>
        <div class="classes-day-cards">`;

    grouped[day].forEach((cls) => {
      const tc = TAG_COLORS[cls.tag] || TAG_COLORS["Workshop"];
      const tagClass = tc.live ? "class-card-tag tag-live" : "class-card-tag";
      html += `
        <div class="class-card" style="--tag-accent:${tc.accent};">
          <div class="class-card-icon">${cls.icon}</div>
          <div class="class-card-body">
            <div class="class-card-top">
              <div class="class-card-title" title="${cls.title}">${cls.title}</div>
              <div class="${tagClass}" style="background:${tc.bg};color:${tc.color};border:1px solid ${tc.border};">${cls.tag}</div>
            </div>
            <div class="class-card-meta">
              <span><i class="fa-solid fa-clock"></i> ${cls.time}</span>
              <span><i class="fa-solid fa-user-tie"></i> ${cls.trainer}</span>
            </div>
          </div>
          <button class="class-remind-btn" onclick="this.innerHTML='<i class=\\'fa-solid fa-check\\'></i> Set'; this.style.background='${tc.accent}'; this.style.borderColor='${tc.accent}'; this.style.color='#17130f';">
            <i class="fa-solid fa-bell"></i> Remind
          </button>
        </div>`;
    });

    html += `</div></div>`;
  });

  html += "</div>";
  wrap.innerHTML = html;
}

/* ============================================================
   SECTION 9: TRAINERS & MENTORS
   Team is derived from the same trainer pool already used in
   CLASS_SCHEDULE, so names stay consistent across the dashboard.
   The student's `enrollment.trainer` is highlighted as their
   personally assigned mentor; the rest of that cuisine's team
   is shown below.
============================================================ */
const TRAINERS_META = {
  "Indian Cuisine": {
    trainers: [
      {
        name: "Chef Rajesh Sharma",
        title: "Senior Culinary Trainer",
        specialty: "Spice Blending & Curry Craft",
        experience: "14 yrs",
        rating: 4.9,
        gender: "male",
        avatar: "https://randomuser.me/api/portraits/men/32.jpg",
        bio: "A veteran of North Indian kitchens, Chef Rajesh has spent over a decade perfecting the balance of spice, heat and aroma that defines authentic Indian cooking.",
      },
      {
        name: "Chef Priya Nair",
        title: "Regional Cuisine Specialist",
        specialty: "Regional Cuisine & Baking",
        experience: "10 yrs",
        rating: 4.8,
        gender: "female",
        avatar: "https://randomuser.me/api/portraits/women/44.jpg",
        bio: "Chef Priya brings the flavours of South India to the classroom, specialising in traditional breads, regional lab work and festive Indian desserts.",
      },
    ],
  },
  "Italian Cuisine": {
    trainers: [
      {
        name: "Chef Marco Rossi",
        title: "Head Pasta Chef",
        specialty: "Pasta & Sauce Mastery",
        experience: "16 yrs",
        rating: 5.0,
        gender: "male",
        avatar: "https://randomuser.me/api/portraits/men/45.jpg",
        bio: "Trained in Bologna, Chef Marco has dedicated his career to hand-rolled pasta, classic Italian sauces and the art of Neapolitan pizza.",
      },
      {
        name: "Chef Sofia Bianchi",
        title: "Pastry & Risotto Specialist",
        specialty: "Risotto & Italian Desserts",
        experience: "11 yrs",
        rating: 4.9,
        gender: "female",
        avatar: "https://randomuser.me/api/portraits/women/65.jpg",
        bio: "Chef Sofia's risottos and tiramisu are the stuff of legend at RCA \u2014 she teaches precision, patience and the soul of Italian comfort food.",
      },
    ],
  },
  "Chinese Cuisine": {
    trainers: [
      {
        name: "Chef Li Wei",
        title: "Wok Master",
        specialty: "Wok Craft & Dim Sum",
        experience: "15 yrs",
        rating: 4.9,
        gender: "male",
        avatar: "https://randomuser.me/api/portraits/men/68.jpg",
        bio: "Chef Li Wei's rapid-fire wok techniques and delicate dim sum folding have made him one of the Academy's most sought-after instructors.",
      },
      {
        name: "Chef Mei Chen",
        title: "Regional Flavour Specialist",
        specialty: "Sichuan Flavours & Cantonese Cuisine",
        experience: "9 yrs",
        rating: 4.7,
        gender: "female",
        avatar: "https://randomuser.me/api/portraits/women/68.jpg",
        bio: "From fiery Sichuan spice to delicate Cantonese lab work, Chef Mei brings regional authenticity and flavour-balancing expertise to every class.",
      },
    ],
  },
  "Continental Cuisine": {
    trainers: [
      {
        name: "Chef Pierre Dubois",
        title: "Head Chef Trainer",
        specialty: "French Sauces & Fine Dining",
        experience: "18 yrs",
        rating: 5.0,
        gender: "male",
        avatar: "https://randomuser.me/api/portraits/men/76.jpg",
        bio: "A classically trained French chef, Pierre teaches the five mother sauces, braising technique and the plating standards of fine dining.",
      },
      {
        name: "Chef Elena M\u00fcller",
        title: "European Pastry & Craft Specialist",
        specialty: "European Desserts & Kitchen Craft",
        experience: "12 yrs",
        rating: 4.8,
        gender: "female",
        avatar: "https://randomuser.me/api/portraits/women/90.jpg",
        bio: "Chef Elena's classical European desserts and disciplined mise en place training instill the organisational backbone every professional kitchen needs.",
      },
    ],
  },
};

function starRow(rating) {
  const full = Math.floor(rating);
  const half = rating - full >= 0.5;
  let s = "";
  for (let i = 0; i < full; i++) s += '<i class="fa-solid fa-star"></i>';
  if (half) s += '<i class="fa-solid fa-star-half-stroke"></i>';
  for (let i = full + (half ? 1 : 0); i < 5; i++)
    s += '<i class="fa-regular fa-star"></i>';
  return s;
}

function loadTrainersSection() {
  const cu = JSON.parse(localStorage.getItem("currentUser") || "{}");
  const enrollment = cu.enrollment || {};
  const cuisine = enrollment.cuisine || "";
  const wrap = document.getElementById("trainersWrap");
  if (!wrap) return;

  if (!cuisine) {
    wrap.innerHTML = `
      <div class="no-course">
        <i class="fa-solid fa-chalkboard-user"></i>
        <h3>No Trainers Yet</h3>
        <p>Enroll in a course to meet your culinary mentors.</p>
        <a href="index.html"><i class="fa-solid fa-arrow-right"></i> Browse Courses</a>
      </div>`;
    return;
  }

  const meta = TRAINERS_META[cuisine] || TRAINERS_META["Continental Cuisine"];
  const assignedName = enrollment.trainer || "";
  const assigned =
    meta.trainers.find((t) => t.name === assignedName) || meta.trainers[0];
  const rest = meta.trainers.filter((t) => t.name !== assigned.name);

  let html = `
    <div class="trainer-spotlight">
      <div class="trainer-spotlight-glow"></div>
      <div class="trainer-spotlight-tag"><i class="fa-solid fa-star"></i> Your Assigned Trainer</div>
      <div class="trainer-spotlight-inner">
        <div class="trainer-spotlight-avatar"><img src="${assigned.avatar}" alt="${assigned.name}" /></div>
        <div class="trainer-spotlight-body">
          <div class="trainer-spotlight-name">${assigned.name}</div>
          <div class="trainer-spotlight-title">${assigned.title}</div>
          <div class="trainer-spotlight-rating">${starRow(assigned.rating)} <span>${assigned.rating.toFixed(1)}</span></div>
          <p class="trainer-spotlight-bio">${assigned.bio}</p>
          <div class="trainer-spotlight-meta">
            <span><i class="fa-solid fa-briefcase"></i> ${assigned.experience} Experience</span>
            <span><i class="fa-solid fa-utensils"></i> ${assigned.specialty}</span>
            <span><i class="fa-solid fa-book-open"></i> ${cuisine}</span>
          </div>
        </div>
      </div>
    </div>`;

  if (rest.length) {
    html += `
      <div class="trainer-team-title">Meet the Rest of the ${cuisine.replace(" Cuisine", "")} Team</div>
      <div class="trainer-grid">`;

    rest.forEach((t) => {
      html += `
        <div class="trainer-card">
          <div class="trainer-card-avatar"><img src="${t.avatar}" alt="${t.name}" /></div>
          <div class="trainer-card-name">${t.name}</div>
          <div class="trainer-card-title">${t.title}</div>
          <div class="trainer-card-rating">${starRow(t.rating)} <span>${t.rating.toFixed(1)}</span></div>
          <p class="trainer-card-bio">${t.bio}</p>
          <div class="trainer-card-specialty"><i class="fa-solid fa-utensils"></i> ${t.specialty}</div>
          <div class="trainer-card-exp"><i class="fa-solid fa-briefcase"></i> ${t.experience}</div>
        </div>`;
    });

    html += `</div>`;
  }

  wrap.innerHTML = html;
}

/* ============================================================
   SECTION 10: BADGES & ACHIEVEMENTS
   The 3 quiz badges + cuisine master badge are pulled live from
   quiz-data.js (getQuizBank) so names/icons change per cuisine.
   Two bonus achievement badges are computed from the student's
   own attempt/score history — nothing here is hardcoded per
   student, it's all derived from their live progress data.
============================================================ */
function loadBadgesSection() {
  const cu = JSON.parse(localStorage.getItem("currentUser") || "{}");
  const enrollment = cu.enrollment || {};
  const cuisine = enrollment.cuisine || "";
  const wrap = document.getElementById("badgesWrap");
  if (!wrap) return;

  if (!cuisine) {
    wrap.innerHTML = `
      <div class="no-course">
        <i class="fa-solid fa-medal"></i>
        <h3>No Badges Yet</h3>
        <p>Enroll in a course and complete assessments to start earning badges.</p>
        <a href="index.html"><i class="fa-solid fa-arrow-right"></i> Browse Courses</a>
      </div>`;
    return;
  }

  const bank = typeof getQuizBank === "function" ? getQuizBank(cuisine) : null;
  if (!bank) return;

  const scopeKey = getUserScopeKey();
  const scores = JSON.parse(
    localStorage.getItem("quizScores_" + scopeKey) || "{}",
  );
  const attempts = JSON.parse(
    localStorage.getItem("quizAttempts_" + scopeKey) || "{}",
  );
  const earnedBadges = JSON.parse(
    localStorage.getItem("quizBadges_" + scopeKey) || "{}",
  );

  const quizKeys = ["quiz1", "quiz2", "quiz3"];
  const quizIcons = ["fa-medal", "fa-pepper-hot", "fa-bowl-rice"];

  const badgeDefs = quizKeys.map((key, idx) => ({
    key,
    icon: quizIcons[idx],
    name: bank[key] ? bank[key].badge : `Quiz ${idx + 1} Badge`,
    earned: !!earnedBadges[key],
    hint: `Score 60%+ on Quiz ${idx + 1} \u2014 ${bank[key] ? bank[key].title : ""} to unlock`,
    dateInfo:
      scores[key] !== undefined ? `Best Score: ${scores[key]}%` : "Earned",
  }));

  badgeDefs.push({
    key: "master",
    icon: "fa-crown",
    name: bank.masterBadge || cuisine + " Master",
    earned: !!earnedBadges.master,
    hint: `Pass all 3 quizzes to become a ${cuisine.replace(" Cuisine", "")} Master`,
    dateInfo: "Course Completed",
    special: true,
  });

  const anyPerfect = quizKeys.some((k) => scores[k] === 100);
  badgeDefs.push({
    key: "perfect",
    icon: "fa-bullseye",
    name: "Perfect Scorer",
    earned: anyPerfect,
    hint: "Score a perfect 100% on any quiz",
    dateInfo: "Flawless Round",
  });

  const firstTryAce = quizKeys.some(
    (k) => (scores[k] || 0) >= 60 && attempts[k] === 1,
  );
  badgeDefs.push({
    key: "firstTry",
    icon: "fa-bolt",
    name: "First-Try Ace",
    earned: firstTryAce,
    hint: "Pass any quiz on your very first attempt",
    dateInfo: "One & Done",
  });

  const earnedCount = badgeDefs.filter((b) => b.earned).length;
  const totalCount = badgeDefs.length;
  const pct = Math.round((earnedCount / totalCount) * 100);

  let html = `
    <div class="badges-summary-bar">
      <div class="badges-summary-left">
        <div class="badges-summary-icon"><i class="fa-solid fa-medal"></i></div>
        <div>
          <div class="badges-summary-title">Your Achievements</div>
          <div class="badges-summary-sub">${earnedCount} of ${totalCount} badges earned</div>
        </div>
      </div>
      <div class="badges-summary-bar-track">
        <div class="badges-summary-bar-fill" id="badgesSummaryFill" style="width:0%;"></div>
      </div>
      <div class="badges-summary-pct">${pct}%</div>
    </div>
    <div class="badges-grid">`;

  badgeDefs.forEach((b) => {
    html += `
      <div class="badge-card ${b.earned ? "earned" : "locked"} ${b.special ? "badge-master" : ""}">
        <div class="badge-card-icon"><i class="fa-solid ${b.earned ? b.icon : "fa-lock"}"></i></div>
        <div class="badge-card-name">${b.name}</div>
        ${
          b.earned
            ? `<div class="badge-card-status earned-status"><i class="fa-solid fa-circle-check"></i> ${b.dateInfo}</div>`
            : `<div class="badge-card-status locked-status">${b.hint}</div>`
        }
      </div>`;
  });

  html += `</div>`;
  wrap.innerHTML = html;

  setTimeout(() => {
    const fill = document.getElementById("badgesSummaryFill");
    if (fill) fill.style.width = pct + "%";
  }, 200);
}


/* ============================================================
   SECTION 11: LEARNING STREAK
   Streak is derived from real visits: each time a student opens
   the dashboard, today's local date is logged (deduped) into
   activityLog_<scope>. Current streak, longest streak, and the
   month calendar are all computed live from that log — nothing
   here is pre-seeded or fake.
============================================================ */
function formatDateKey(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function getActivityLog(scopeKey) {
  return JSON.parse(localStorage.getItem("activityLog_" + scopeKey) || "[]");
}

function recordTodayActivity(scopeKey) {
  const key = formatDateKey(new Date());
  const dates = getActivityLog(scopeKey);
  if (!dates.includes(key)) {
    dates.push(key);
    localStorage.setItem("activityLog_" + scopeKey, JSON.stringify(dates));
  }
  return dates;
}

function computeStreakStats(dateStrings) {
  const datesSet = new Set(dateStrings);

  let current = 0;
  const cursor = new Date();
  while (datesSet.has(formatDateKey(cursor))) {
    current++;
    cursor.setDate(cursor.getDate() - 1);
  }

  const sorted = [...datesSet].sort();
  let longest = 0,
    run = 0,
    prev = null;
  sorted.forEach((d) => {
    if (prev) {
      const diffDays = Math.round(
        (new Date(d) - new Date(prev)) / 86400000,
      );
      run = diffDays === 1 ? run + 1 : 1;
    } else {
      run = 1;
    }
    longest = Math.max(longest, run);
    prev = d;
  });
  longest = Math.max(longest, current);

  const now = new Date();
  const ymPrefix = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
  const activeThisMonth = sorted.filter((d) => d.startsWith(ymPrefix)).length;

  return { current, longest, activeThisMonth, datesSet };
}

function buildWeekStrip(datesSet) {
  const now = new Date();
  const dayOfWeek = (now.getDay() + 6) % 7; // 0 = Monday
  const monday = new Date(now);
  monday.setDate(now.getDate() - dayOfWeek);
  const labels = ["M", "T", "W", "T", "F", "S", "S"];
  const todayKey = formatDateKey(now);

  let html = "";
  for (let i = 0; i < 7; i++) {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    const key = formatDateKey(d);
    const active = datesSet.has(key);
    const isToday = key === todayKey;
    html += `
      <div class="streak-day" style="animation-delay:${i * 60}ms">
        <span class="streak-day-label">${labels[i]}</span>
        <span class="streak-day-circle ${active ? "active" : ""} ${isToday ? "today" : ""}">
          <i class="fa-solid ${active ? "fa-fire" : "fa-circle"}"></i>
        </span>
      </div>`;
  }
  return html;
}

function buildMonthCalendar(datesSet) {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  const firstOfMonth = new Date(year, month, 1);
  const startOffset = (firstOfMonth.getDay() + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const monthLabel = now.toLocaleString("default", {
    month: "long",
    year: "numeric",
  });

  const dow = ["M", "T", "W", "T", "F", "S", "S"]
    .map((d) => `<div class="cal-dow">${d}</div>`)
    .join("");

  let cells = "";
  let idx = 0;
  for (let i = 0; i < startOffset; i++) {
    cells += `<div class="cal-cell empty"></div>`;
    idx++;
  }
  for (let day = 1; day <= daysInMonth; day++) {
    const d = new Date(year, month, day);
    const active = datesSet.has(formatDateKey(d));
    const isToday = day === now.getDate();
    const delay = idx * 10;
    cells += `
      <div class="cal-cell ${active ? "active" : ""} ${isToday ? "today" : ""}" style="animation-delay:${delay}ms">
        <span class="cal-cell-num">${day}</span>
        ${active ? '<span class="cal-cell-dot"></span>' : ""}
      </div>`;
    idx++;
  }

  return {
    monthLabel,
    html: `<div class="cal-collapse" id="calCollapse"><div class="cal-widget">${buildRainOverlay()}<div class="cal-grid">${dow}${cells}</div></div></div>`,
  };
}

function buildRainOverlay() {
  let drops = "";
  for (let i = 0; i < 7; i++) {
    const left = (Math.random() * 92 + 2).toFixed(1);
    const delay = (Math.random() * 3).toFixed(2);
    const duration = (1.5 + Math.random() * 1.3).toFixed(2);
    drops += `<span class="cal-raindrop" style="left:${left}%; animation-delay:${delay}s; animation-duration:${duration}s;"></span>`;
  }
  let clouds = "";
  for (let i = 0; i < 4; i++) {
    const top = (Math.random() * 16).toFixed(1);
    const left = (Math.random() * 70).toFixed(1);
    const scale = (0.8 + Math.random() * 0.7).toFixed(2);
    const delay = (Math.random() * 8).toFixed(2);
    const duration = (12 + Math.random() * 9).toFixed(2);
    clouds += `<span class="cal-storm-cloud" style="top:${top}%; left:${left}%; transform:scale(${scale}); animation-delay:${delay}s; animation-duration:${duration}s;"></span>`;
  }
  return `<div class="cal-rain-bg"><div class="cal-storm-clouds">${clouds}</div>${drops}</div>`;
}

function buildSandOverlay() {
  let sand = "";
  for (let i = 0; i < 16; i++) {
    const left = (Math.random() * 96 + 1).toFixed(1);
    const delay = (Math.random() * 5).toFixed(2);
    const duration = (3.5 + Math.random() * 3).toFixed(2);
    const size = (1 + Math.random() * 2.2).toFixed(1);
    const drift = (Math.random() * 24 - 12).toFixed(0);
    const fade = (0.35 + Math.random() * 0.45).toFixed(2);
    sand += `<span class="cal-sand" style="left:${left}%; width:${size}px; height:${size}px; animation-delay:${delay}s; animation-duration:${duration}s; --dx:${drift}px; --peak-op:${fade};"></span>`;
  }
  return `<div class="cal-sand-bg">${sand}</div>`;
}

/* ── Destiny panels: decorative aurora/night-sky quote cards that fill
   the empty space beside the streak calendar ── */
const DESTINY_QUOTES = [
  "Somewhere between the stars and the sea, a path was written just for you.",
  "Destiny does not knock \u2014 it waits quietly for those who keep walking.",
  "Every ember remembers the flame it once was meant to become.",
  "The night keeps no ledger, yet it never forgets who returned.",
  "A thousand quiet nights shape the one morning legends are born from.",
  "Some paths are paved by chance. Yours was paved by choice, again and again.",
  "The stars do not count days \u2014 they simply wait for you to arrive.",
  "What is written in silence is often the loudest kind of destiny.",
];

function buildDestinyPanel(side) {
  const dayIndex = Math.floor(Date.now() / 86400000);
  const closedOffset = side === "left" ? 0 : 1;
  const openOffset = side === "left" ? 2 : 3;
  const closedQuote =
    DESTINY_QUOTES[(dayIndex + closedOffset) % DESTINY_QUOTES.length];
  const openQuote =
    DESTINY_QUOTES[(dayIndex + openOffset) % DESTINY_QUOTES.length];

  let stars = "";
  for (let i = 0; i < 14; i++) {
    const left = (Math.random() * 96 + 1).toFixed(1);
    const top = (Math.random() * 90 + 3).toFixed(1);
    const delay = (Math.random() * 4).toFixed(2);
    const duration = (2 + Math.random() * 2.5).toFixed(2);
    const size = (1 + Math.random() * 1.6).toFixed(1);
    stars += `<span class="destiny-star" style="left:${left}%; top:${top}%; width:${size}px; height:${size}px; animation-delay:${delay}s; animation-duration:${duration}s;"></span>`;
  }

  return `
    <div class="streak-destiny-panel streak-destiny-${side}">
      <div class="destiny-aurora"></div>
      <div class="destiny-lightning"></div>
      <div class="destiny-stars">${stars}</div>
      <div class="destiny-quote destiny-quote-closed"><i class="fa-solid fa-moon destiny-quote-mark"></i>${closedQuote}</div>
      <div class="destiny-quote destiny-quote-open"><i class="fa-solid fa-bolt destiny-quote-mark"></i>${openQuote}</div>
    </div>
  `;
}

function loadStreakSection() {
  const cu = JSON.parse(localStorage.getItem("currentUser") || "{}");
  const enrollment = cu.enrollment || {};
  const cuisine = enrollment.cuisine || "";
  const wrap = document.getElementById("streakWrap");
  if (!wrap) return;

  if (!cuisine) {
    wrap.innerHTML = `
      <div class="no-course">
        <i class="fa-solid fa-fire"></i>
        <h3>No Streak Yet</h3>
        <p>Enroll in a course and visit daily to start building your learning streak.</p>
        <a href="index.html"><i class="fa-solid fa-arrow-right"></i> Browse Courses</a>
      </div>`;
    return;
  }

  const scopeKey = getUserScopeKey();
  const dates = recordTodayActivity(scopeKey);
  const stats = computeStreakStats(dates);
  const weekStrip = buildWeekStrip(stats.datesSet);
  const cal = buildMonthCalendar(stats.datesSet);

  let message;
  if (stats.current >= 30)
    message = "Incredible dedication \u2014 you're a true culinary scholar.";
  else if (stats.current >= 14)
    message = "Two weeks strong \u2014 your consistency is paying off.";
  else if (stats.current >= 7)
    message = "A full week streak! Keep the momentum going.";
  else if (stats.current >= 3)
    message = "You're building a great habit \u2014 keep it up!";
  else message = "Come back tomorrow to keep your streak alive!";

  wrap.innerHTML = `
    <div class="streak-stats-row">
      <div class="streak-stat-card highlight">
        <div class="streak-stat-icon"><i class="fa-solid fa-fire"></i></div>
        <div class="streak-stat-value" data-target="${stats.current}">0</div>
        <div class="streak-stat-label">Day${stats.current === 1 ? "" : "s"} Current Streak</div>
      </div>
      <div class="streak-stat-card">
        <div class="streak-stat-icon"><i class="fa-solid fa-trophy"></i></div>
        <div class="streak-stat-value" data-target="${stats.longest}">0</div>
        <div class="streak-stat-label">Longest Streak</div>
      </div>
      <div class="streak-stat-card">
        <div class="streak-stat-icon"><i class="fa-solid fa-calendar-check"></i></div>
        <div class="streak-stat-value" data-target="${stats.activeThisMonth}">0</div>
        <div class="streak-stat-label">Active Days This Month</div>
      </div>
    </div>

    <div class="streak-message"><i class="fa-solid fa-quote-left"></i> ${message}</div>

    <div class="streak-week-title"><i class="fa-solid fa-star"></i> This Week</div>
    <div class="streak-week-strip">${weekStrip}</div>

    <div class="streak-cal-layout">
      ${buildDestinyPanel("left")}
      <div class="streak-cal-wrap">
        <div class="streak-cal-header" onclick="toggleCalendar()">
          <div class="streak-cal-title"><i class="fa-solid fa-calendar-days"></i> ${cal.monthLabel}</div>
          <div class="streak-cal-toggle-btn"><i class="fa-solid fa-chevron-down"></i></div>
        </div>
        ${buildSandOverlay()}
        ${cal.html}
      </div>
      ${buildDestinyPanel("right")}
    </div>
  `;

  wrap.querySelectorAll(".streak-stat-value").forEach((el) => {
    const target = parseInt(el.getAttribute("data-target"), 10) || 0;
    animateCountUp(el, target);
  });
}

function toggleCalendar() {
  const header = document.querySelector(".streak-cal-header");
  const collapse = document.getElementById("calCollapse");
  const layout = document.querySelector(".streak-cal-layout");
  if (!header || !collapse) return;
  const isOpen = collapse.classList.toggle("open");
  if (layout) layout.classList.toggle("raining", isOpen);
  header.classList.toggle("open", isOpen);
  if (isOpen) {
    playRcaSound("windWoosh");
    setTimeout(() => playRcaSound("rainOpen"), 400);
  } else {
    playRcaSound("sandClose");
  }
}

function playRcaSound(key) {
  if (typeof RCA_SOUND !== "undefined" && RCA_SOUND && RCA_SOUND.play) {
    RCA_SOUND.play(key);
  }
}

function animateCountUp(el, target, duration = 900) {
  if (!target) {
    el.textContent = "0";
    return;
  }
  const startTime = performance.now();
  function tick(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(target * eased);
    if (progress < 1) requestAnimationFrame(tick);
    else el.textContent = target;
  }
  requestAnimationFrame(tick);
}

/* ============================================================
   SECTION 12: NOTIFICATIONS
   Live-computed each load from real dashboard state (quiz
   status/scores/attempts, badges, certificate eligibility,
   today's classes, streak). Nothing is timestamped since none
   of that is persisted with real event times, so items are
   labelled honestly ("New", not a fake "2 hours ago"). Dismissal
   is the one piece of real persisted state — it's what makes
   the unread badge counts genuine.
============================================================ */
const MAX_QUIZ_ATTEMPTS = 2;

function computeNotifications(cu, scopeKey) {
  const enrollment = cu.enrollment || {};
  const cuisine = enrollment.cuisine || "";
  const notifs = [];

  if (!cuisine) {
    notifs.push({
      id: "welcome-enroll",
      type: "info",
      icon: "fa-graduation-cap",
      title: "Welcome to Royal Culinary Academy",
      text: "Enroll in a cuisine course to unlock classes, assessments, trainers and more.",
      priority: 2,
    });
    return notifs;
  }

  const scores = JSON.parse(
    localStorage.getItem("quizScores_" + scopeKey) || "{}",
  );
  const attempts = JSON.parse(
    localStorage.getItem("quizAttempts_" + scopeKey) || "{}",
  );
  const earnedBadges = JSON.parse(
    localStorage.getItem("quizBadges_" + scopeKey) || "{}",
  );
  const bank = typeof getQuizBank === "function" ? getQuizBank(cuisine) : null;

  const quizKeys = ["quiz1", "quiz2", "quiz3"];
  const passed = {};
  quizKeys.forEach((k) => {
    passed[k] = (scores[k] || 0) >= 60;
  });

  quizKeys.forEach((k, idx) => {
    const used = attempts[k] || 0;
    const label =
      bank && bank[k] ? bank[k].title : `Assessment ${idx + 1}`;
    if (!passed[k] && used >= MAX_QUIZ_ATTEMPTS) {
      notifs.push({
        id: `no-attempts-${k}`,
        type: "warning",
        icon: "fa-lock",
        title: `No Attempts Remaining \u2014 Quiz ${idx + 1}`,
        text: `You've used both attempts on ${label}.`,
        priority: 1,
      });
    } else if (!passed[k] && used === MAX_QUIZ_ATTEMPTS - 1) {
      notifs.push({
        id: `low-attempts-${k}`,
        type: "warning",
        icon: "fa-triangle-exclamation",
        title: `1 Attempt Left \u2014 Quiz ${idx + 1}`,
        text: `You have 1 attempt remaining on ${label}. Make it count.`,
        priority: 1,
      });
    }
  });

  quizKeys.forEach((k, idx) => {
    const prevKey = quizKeys[idx - 1];
    const unlocked = idx === 0 || passed[prevKey];
    const attempted = (attempts[k] || 0) > 0;
    const label =
      bank && bank[k] ? bank[k].title : `Assessment ${idx + 1}`;
    if (unlocked && !attempted) {
      notifs.push({
        id: `unlocked-${k}`,
        type: "info",
        icon: "fa-lock-open",
        title: `Quiz ${idx + 1} Unlocked`,
        text: `${label} is ready for you to attempt.`,
        priority: 2,
      });
    }
  });

  const badgeOrder = ["quiz1", "quiz2", "quiz3", "master"];
  let mostRecentBadgeKey = null;
  badgeOrder.forEach((k) => {
    if (earnedBadges[k]) mostRecentBadgeKey = k;
  });
  if (mostRecentBadgeKey) {
    notifs.push({
      id: `badge-${mostRecentBadgeKey}`,
      type: "success",
      icon: mostRecentBadgeKey === "master" ? "fa-crown" : "fa-medal",
      title:
        mostRecentBadgeKey === "master"
          ? "Cuisine Master Achieved!"
          : "New Badge Earned",
      text: `You unlocked the "${earnedBadges[mostRecentBadgeKey]}" badge.`,
      priority: 3,
    });
  }

  const avgScore = Math.round(
    ((scores.quiz1 || 0) + (scores.quiz2 || 0) + (scores.quiz3 || 0)) / 3,
  );
  if (passed.quiz1 && passed.quiz2 && passed.quiz3 && avgScore >= 60) {
    notifs.push({
      id: "cert-ready",
      type: "success",
      icon: "fa-certificate",
      title: "Certificate Ready!",
      text: "You've met all requirements \u2014 your certificate is ready to download.",
      priority: 3,
    });
  }

  const todaysClasses = (CLASS_SCHEDULE[cuisine] || []).filter(
    (c) => c.day === "Today",
  );
  todaysClasses.forEach((c, i) => {
    notifs.push({
      id: `class-today-${i}`,
      type: "info",
      icon: "fa-chalkboard-user",
      title: "Class Today",
      text: `${c.title} at ${c.time} with ${c.trainer}.`,
      priority: 2,
    });
  });

  const dates = getActivityLog(scopeKey);
  const stats = computeStreakStats(dates);
  const milestones = [30, 14, 7, 3];
  for (const m of milestones) {
    if (stats.current >= m) {
      notifs.push({
        id: `streak-${m}`,
        type: "success",
        icon: "fa-fire",
        title: `${m}-Day Streak!`,
        text: `You've visited ${m} days in a row. Keep the fire burning.`,
        priority: 3,
      });
      break;
    }
  }

  return notifs;
}

const NOTIF_TIPS = [
  {
    icon: "fa-lightbulb",
    tag: "Tip",
    title: "Sharpen Your Knives",
    text: "Precision starts with the blade \u2014 give them a few minutes before your next session.",
    type: "info",
  },
  {
    icon: "fa-book-open",
    tag: "Reminder",
    title: "Revisit Old Notes",
    text: "A quick review of past lessons can double what you retain before an exam.",
    type: "info",
  },
  {
    icon: "fa-utensils",
    tag: "Chef's Note",
    title: "Taste As You Cook",
    text: "Trust your palate, not just the timer \u2014 great chefs adjust as they go.",
    type: "success",
  },
  {
    icon: "fa-seedling",
    tag: "Did You Know",
    title: "Mise en Place Matters",
    text: "Prepping ingredients first is your best defense against kitchen chaos.",
    type: "info",
  },
  {
    icon: "fa-fire",
    tag: "Keep Going",
    title: "Momentum Adds Up",
    text: "Even 10 quiet minutes of practice today keeps your streak alive.",
    type: "success",
  },
  {
    icon: "fa-star",
    tag: "Worth A Look",
    title: "Check Your Trainers",
    text: "Feedback on your last submitted dish may already be waiting for you.",
    type: "info",
  },
  {
    icon: "fa-award",
    tag: "Small Reminder",
    title: "New Milestone?",
    text: "Your badges page might have something new waiting to be noticed.",
    type: "success",
  },
  {
    icon: "fa-leaf",
    tag: "Inspiration",
    title: "Every Dish Starts Somewhere",
    text: "Every great dish began as someone's first, imperfect attempt.",
    type: "info",
  },
];

function loadNotificationsSection() {
  const cu = JSON.parse(localStorage.getItem("currentUser") || "{}");
  const scopeKey = getUserScopeKey();
  const wrap = document.getElementById("notificationsWrap");
  if (!wrap) return;

  const dismissed = JSON.parse(
    localStorage.getItem("notifDismissed_" + scopeKey) || "[]",
  );
  const notifs = computeNotifications(cu, scopeKey)
    .filter((n) => !dismissed.includes(n.id))
    .sort((a, b) => a.priority - b.priority);

  updateNotifBadgeCount(notifs.length);
  updateAssessmentBadgeCount(cu, scopeKey);

  const sky = buildSunsetSky();

  // when caught up, keep the ticker alive with a rotating set of tips
  // instead of a dead empty state \u2014 a fresh pick shows up on every visit
  let list = notifs;
  if (!notifs.length) {
    const viewKey = "notifViewCount_" + scopeKey;
    const viewCount =
      (parseInt(localStorage.getItem(viewKey) || "0", 10) || 0) + 1;
    localStorage.setItem(viewKey, String(viewCount));

    const pickCount = 3;
    list = [];
    for (let i = 0; i < pickCount; i++) {
      const t = NOTIF_TIPS[(viewCount + i) % NOTIF_TIPS.length];
      list.push({ ...t, id: `tip-${viewCount}-${i}`, priority: 9 });
    }
  }

  const typeLabel = {
    warning: "Action Needed",
    info: "Update",
    success: "Achievement",
  };

  const buildItem = (n) => `
    <div class="notif-ticker-item notif-${n.type}">
      <span class="notif-ticker-icon"><i class="fa-solid ${n.icon}"></i></span>
      <span class="notif-ticker-tag">${n.tag || typeLabel[n.type]}</span>
      <span class="notif-ticker-title">${n.title}</span>
      <button class="notif-ticker-dismiss" onclick="event.stopPropagation(); dismissNotification('${n.id}')" title="Dismiss">
        <i class="fa-solid fa-xmark"></i>
      </button>
      <span class="notif-ticker-sep">\u2726</span>
    </div>`;

  // duplicate the set so the marquee can loop seamlessly (translateX -50%)
  const itemsHtml = list.map(buildItem).join("") + list.map(buildItem).join("");

  wrap.innerHTML = `
    <div class="notif-ticker-wrap" id="notifTickerWrap">
      ${sky}
      <button class="notif-ticker-toggle" id="notifTickerToggle" onclick="toggleNotifTicker()" title="Pause/Play">
        <i class="fa-solid fa-pause"></i>
      </button>
      <div class="notif-ticker-track" id="notifTickerTrack">${itemsHtml}</div>
    </div>`;

  const track = document.getElementById("notifTickerTrack");
  if (track) {
    // measure once rendered so scroll speed stays visually consistent
    // regardless of how many notifications are in the loop
    requestAnimationFrame(() => {
      const singleSetWidth = track.scrollWidth / 2;
      const pxPerSecond = 55;
      const duration = Math.max(10, singleSetWidth / pxPerSecond);
      track.style.animationDuration = duration.toFixed(1) + "s";
    });
  }
}

function buildSunsetSky() {
  let stars = "";
  for (let i = 0; i < 10; i++) {
    const left = (Math.random() * 42).toFixed(1);
    const top = (Math.random() * 55 + 4).toFixed(1);
    const delay = (Math.random() * 4).toFixed(2);
    const duration = (2 + Math.random() * 2.5).toFixed(2);
    const size = (1 + Math.random() * 1.4).toFixed(1);
    stars += `<span class="notif-star" style="left:${left}%; top:${top}%; width:${size}px; height:${size}px; animation-delay:${delay}s; animation-duration:${duration}s;"></span>`;
  }
  let embers = "";
  for (let i = 0; i < 9; i++) {
    const left = (Math.random() * 96 + 1).toFixed(1);
    const delay = (Math.random() * 6).toFixed(2);
    const duration = (4.5 + Math.random() * 3.5).toFixed(2);
    const size = (1.5 + Math.random() * 2).toFixed(1);
    embers += `<span class="notif-ember" style="left:${left}%; width:${size}px; height:${size}px; animation-delay:${delay}s; animation-duration:${duration}s;"></span>`;
  }
  return `
    <div class="notif-ticker-sky">
      <div class="notif-sun"></div>
      <div class="notif-ticker-stars">${stars}</div>
      <div class="notif-ticker-embers">${embers}</div>
    </div>`;
}

function toggleNotifTicker() {
  const wrap = document.getElementById("notifTickerWrap");
  const btn = document.getElementById("notifTickerToggle");
  if (!wrap || !btn) return;
  const paused = wrap.classList.toggle("paused");
  btn.innerHTML = paused
    ? '<i class="fa-solid fa-play"></i>'
    : '<i class="fa-solid fa-pause"></i>';
}

function dismissNotification(id) {
  const scopeKey = getUserScopeKey();
  const dismissed = JSON.parse(
    localStorage.getItem("notifDismissed_" + scopeKey) || "[]",
  );
  if (!dismissed.includes(id)) dismissed.push(id);
  localStorage.setItem("notifDismissed_" + scopeKey, JSON.stringify(dismissed));
  loadNotificationsSection();
}

/* ============================================================
   SECTION 13: RESOURCE LIBRARY
   Veg-only guides, charts, and personalized notes, scoped per
   enrolled cuisine \u2014 same pattern as QUIZ_BANK in quiz-data.js
============================================================ */

const RESOURCE_LIBRARY = {
  sharedGuides: [
    {
      id: "kitchen-basics",
      title: "Kitchen Basics",
      tagline: "The three habits every good cook builds first.",
      pages: [
        {
          heading: "Knife Skills",
          icon: "fa-knife",
          lines: [
            "Hold the knife with a pinch grip, not a fist.",
            'Curl your guiding hand into "the claw."',
            "Start with basic cuts: dice, julienne, chiffonade.",
            "Keep the blade sharp \u2014 dull knives slip and cause accidents.",
          ],
        },
        {
          heading: "Kitchen Safety",
          icon: "fa-hand-sparkles",
          lines: [
            "Wash hands before and after handling raw ingredients.",
            "Keep raw and ready-to-eat produce on separate boards.",
            "Store cut vegetables chilled if not using immediately.",
            "Turn pot handles inward so they can't be knocked over.",
          ],
        },
        {
          heading: "Mise en Place",
          icon: "fa-list-check",
          lines: [
            "Read the whole recipe before you start.",
            "Measure and prep everything first.",
            "This turns mid-cook chaos into calm execution.",
            "Clean as you go \u2014 a tidy station keeps you fast and focused.",
          ],
        },
        {
          heading: "A Closing Thought",
          icon: "fa-seedling",
          lines: [
            "These three habits aren't glamorous, but they separate",
            "confident cooks from stressed ones.",
            "Practice them until they're automatic.",
            "Every expert chef still returns to these basics daily.",
          ],
        },
      ],
    },
    {
      id: "plating-presentation",
      title: "Plating & Presentation",
      tagline: "Eat with the eyes first.",
      pages: [
        {
          heading: "The Rule of Odd Numbers",
          icon: "fa-shapes",
          lines: [
            "Group elements in odds \u2014 3 or 5, not 2 or 4.",
            "Odd groupings feel more natural to the eye.",
            "Keep the main protein or item as the focal point.",
            "Use a large, mostly-empty plate \u2014 don't overcrowd it.",
          ],
        },
        {
          heading: "Sauce Placement",
          icon: "fa-droplet",
          lines: [
            "A swipe or pool anchors the plate visually.",
            "Dot sauces for texture, don't drown the ingredients.",
            "Warm sauces on warm plates, cold on cold.",
            "A squeeze bottle gives you far more control than a spoon.",
          ],
        },
        {
          heading: "Color & Contrast",
          icon: "fa-palette",
          lines: [
            "Aim for at least two contrasting colors on the plate.",
            "A pop of green or red instantly lifts a neutral dish.",
            "Avoid monochrome plates \u2014 the eye reads them as unfinished.",
            "Let the natural color of ingredients do the work, not dye.",
          ],
        },
        {
          heading: "Height & Texture",
          icon: "fa-layer-group",
          lines: [
            "Build upward for visual interest, not just outward.",
            "Mix crunchy, smooth, and soft in the same dish.",
            "Garnish should be edible and relevant \u2014 never decorative filler.",
            "Lean tall elements against each other so they hold their shape.",
          ],
        },
        {
          heading: "Final Touches",
          icon: "fa-wand-magic-sparkles",
          lines: [
            "Wipe the rim of the plate before serving.",
            "Add fresh herbs and acidity right before it leaves the pass.",
            "Serve immediately \u2014 plating fades fast.",
            "Step back and look at the whole plate before it goes out.",
          ],
        },
      ],
    },
    {
      id: "food-safety-storage",
      title: "Food Safety & Storage",
      tagline: "Keep it fresh, keep it safe.",
      pages: [
        {
          heading: "The Danger Zone",
          icon: "fa-temperature-half",
          lines: [
            "Bacteria multiply fastest between 5\u00b0C and 60\u00b0C.",
            "Never leave cooked food out for more than 2 hours.",
            "Cool leftovers quickly before refrigerating.",
            "In hot weather, cut that window down to just 1 hour.",
          ],
        },
        {
          heading: "Storage Order in the Fridge",
          icon: "fa-box-archive",
          lines: [
            "Raw meat on the bottom shelf, ready-to-eat on top.",
            "Store in sealed containers, never open cans.",
            "Label and date anything you plan to keep more than a day.",
            "Keep the fridge at or below 4\u00b0C to slow bacterial growth.",
          ],
        },
        {
          heading: "Avoiding Cross-Contamination",
          icon: "fa-shield-halved",
          lines: [
            "Use separate cutting boards for raw meat and produce.",
            "Never place cooked food back on a plate that held it raw.",
            "Wash utensils between tasks, not just at the end.",
            "Sanitize surfaces after handling raw poultry or seafood.",
          ],
        },
        {
          heading: "Reheating Safely",
          icon: "fa-fire-flame-simple",
          lines: [
            "Reheat until piping hot all the way through.",
            "Only reheat leftovers once \u2014 discard after that.",
            "Stir midway through microwave reheating for even heat.",
            "Check the center of dense dishes, not just the edges.",
          ],
        },
        {
          heading: "Trust Your Senses, But Verify",
          icon: "fa-magnifying-glass",
          lines: [
            "Smell and appearance catch obvious spoilage.",
            "When in doubt, throw it out \u2014 it's not worth the risk.",
            "A thermometer is more reliable than guessing.",
            "Good habits here matter more than any single rule.",
          ],
        },
      ],
    },
  ],

  sharedCharts: {
    conversions: {
      title: "Measurement Conversions",
      icon: "fa-ruler",
      items: [
        { label: "1 cup", value: "240 ml" },
        { label: "1 tbsp", value: "15 ml" },
        { label: "1 tsp", value: "5 ml" },
        { label: "1 kg", value: "2.2 lb" },
        { label: "1 inch", value: "2.5 cm" },
        { label: "180\u00b0C oven", value: "350\u00b0F / Gas Mark 4" },
      ],
    },
  },

  cuisines: {
    "Indian Cuisine": {
      charts: {
        spices: {
          title: "Spices & Aromatics",
          icon: "fa-pepper-hot",
          items: [
            {
              name: "Turmeric",
              color: "#e0a83e",
              tip: "Earthy, colors dishes gold \u2014 add early in cooking.",
            },
            {
              name: "Cumin",
              color: "#8a6240",
              tip: "Nutty \u2014 best bloomed in hot oil before other spices.",
            },
            {
              name: "Garam Masala",
              color: "#b5651d",
              tip: "Warming blend \u2014 add near the end to preserve aroma.",
            },
            {
              name: "Asafoetida",
              color: "#d9c98a",
              tip: "Pungent \u2014 use tiny pinches for depth in dals.",
            },
          ],
        },
        substitutions: {
          title: "Substitutions",
          icon: "fa-arrow-right-arrow-left",
          items: [
            { from: "Ghee", to: "Clarified butter or coconut oil" },
            { from: "Paneer", to: "Firm tofu, pressed and cubed" },
            { from: "Cream", to: "Cashew paste blended with water" },
          ],
        },
      },
      guides: [
        {
          id: "dal-fundamentals",
          title: "Dal Fundamentals",
          tagline: "The everyday staple, done right.",
          pages: [
            {
              heading: "Types of Lentils",
              icon: "fa-seedling",
              lines: [
                "Toor dal \u2014 mild, the everyday base.",
                "Moong dal \u2014 light, cooks fastest.",
                "Masoor dal \u2014 earthy, no soaking needed.",
                "Chana dal \u2014 nutty, holds its shape well.",
              ],
            },
            {
              heading: "Soaking & Cooking Times",
              icon: "fa-clock",
              lines: [
                "Split lentils: little to no soaking needed.",
                "Whole lentils: soak 4\u20138 hours for even cooking.",
                "Rinse until water runs clear before cooking.",
                "A pressure cooker cuts cooking time dramatically.",
              ],
            },
            {
              heading: "Getting the Consistency Right",
              icon: "fa-water",
              lines: [
                "Thicker dals suit rice, thinner ones suit rotis.",
                "Mash a portion of the lentils to naturally thicken.",
                "Add hot water to loosen, never cold \u2014 it dulls flavor.",
                "Dal thickens further as it cools, so stop slightly early.",
              ],
            },
            {
              heading: "Tempering (Tadka) Basics",
              icon: "fa-fire",
              lines: [
                "Heat oil or ghee until shimmering.",
                "Add whole spices first, then aromatics.",
                "Pour over finished dal just before serving.",
                "The sizzle should be loud \u2014 that's the aroma releasing.",
              ],
            },
            {
              heading: "Flavor Variations",
              icon: "fa-mortar-pestle",
              lines: [
                "Add tomatoes for tang, spinach for iron and color.",
                "A pinch of hing (asafoetida) deepens the base flavor.",
                "Coconut milk turns any dal richer and milder.",
                "Regional dals vary widely \u2014 experiment with your own tadka.",
              ],
            },
            {
              heading: "Common Mistakes",
              icon: "fa-triangle-exclamation",
              lines: [
                "Adding salt too early \u2014 wait until lentils soften.",
                "Skipping the tadka \u2014 it's where the flavor lives.",
                "Boiling too hard \u2014 keep it at a gentle simmer.",
                "Under-seasoning \u2014 dal needs more salt than you'd expect.",
              ],
            },
          ],
        },
      ],
      notes: {
        staticNotes: [
          "Toast whole spices before grinding.",
          "Rest dough for parathas 15\u201320 minutes.",
          "Rinse rice until water runs clear.",
          "Add salt to dal after it's soft, not before.",
          "Layer biryani \u2014 don't stir, fold.",
        ],
      },
    },

    "Italian Cuisine": {
      charts: {
        spices: {
          title: "Herbs & Aromatics",
          icon: "fa-leaf",
          items: [
            {
              name: "Basil",
              color: "#4f7942",
              tip: "Add at the very end \u2014 high heat kills the flavor fast.",
            },
            {
              name: "Oregano",
              color: "#6b8e23",
              tip: "Dried is stronger than fresh \u2014 use less.",
            },
            {
              name: "Garlic",
              color: "#f0e6d2",
              tip: "Saut\u00e9 gently \u2014 burnt garlic turns bitter instantly.",
            },
          ],
        },
        substitutions: {
          title: "Substitutions",
          icon: "fa-arrow-right-arrow-left",
          items: [
            { from: "Parmesan", to: "Nutritional yeast or veg hard cheese" },
            { from: "Pancetta", to: "Smoked mushrooms for umami depth" },
            { from: "Heavy cream", to: "Cashew cream or a b\u00e9chamel base" },
          ],
        },
      },
      guides: [
        {
          id: "pasta-from-scratch",
          title: "Pasta from Scratch",
          tagline: "Flour, eggs, and a little patience.",
          pages: [
            {
              heading: "Choosing Your Flour",
              icon: "fa-wheat-awn",
              lines: [
                "00 flour gives the softest, silkiest dough.",
                "Semolina adds a firmer bite \u2014 good for shapes.",
                "A blend of both is a common middle ground.",
                "Whole wheat works too, but needs more resting time.",
              ],
            },
            {
              heading: "The Well Method",
              icon: "fa-circle-dot",
              lines: [
                "Mound flour on a clean surface.",
                "Make a well in the center for your eggs.",
                "Gradually pull flour in from the edges as you mix.",
                "Keep the outer wall tall so egg doesn't escape early.",
              ],
            },
            {
              heading: "Kneading & Resting",
              icon: "fa-clock",
              lines: [
                "Knead 8\u201310 minutes until smooth and elastic.",
                "Rest the dough, covered, for at least 30 minutes.",
                "This relaxes the gluten and eases rolling.",
                "The dough should spring back slowly when poked.",
              ],
            },
            {
              heading: "Rolling It Out",
              icon: "fa-ruler-horizontal",
              lines: [
                "Work in small batches so dough doesn't dry out.",
                "Start on the widest roller setting, then narrow gradually.",
                "Fold and re-roll a few times early on for smoothness.",
                "Lightly flour between passes to stop it sticking.",
              ],
            },
            {
              heading: "Shaping Basics",
              icon: "fa-scissors",
              lines: [
                "Roll thin enough to see your hand's shadow through it.",
                "Dust generously with flour to prevent sticking.",
                "Cut shapes only once the sheet feels dry to the touch.",
                "Toss cut pasta in semolina so strands don't clump.",
              ],
            },
            {
              heading: "Cooking Fresh Pasta",
              icon: "fa-bowl-food",
              lines: [
                "Fresh pasta cooks in 1\u20133 minutes \u2014 watch it closely.",
                "It's done when it floats and feels tender, not mushy.",
                "Toss straight into sauce rather than draining and waiting.",
                "Fresh pasta pairs best with lighter, simpler sauces.",
              ],
            },
          ],
        },
      ],
      notes: {
        staticNotes: [
          'Salt pasta water generously, "like the sea."',
          "Reserve pasta water before draining \u2014 use it to loosen sauce.",
          "Don't rinse cooked pasta.",
          "Fresh dough rests minimum 30 minutes.",
          "Risotto needs constant stirring \u2014 don't walk away.",
        ],
      },
    },

    "Chinese Cuisine": {
      charts: {
        spices: {
          title: "Aromatics & Sauces",
          icon: "fa-mortar-pestle",
          items: [
            {
              name: "Ginger + Garlic",
              color: "#d2a679",
              tip: "The base of most stir-fries \u2014 added first.",
            },
            {
              name: "Soy Sauce",
              color: "#3b2415",
              tip: "Light for seasoning, dark for color and depth.",
            },
            {
              name: "Sesame Oil",
              color: "#c68a3f",
              tip: "Finishing oil only \u2014 loses aroma if heated too long.",
            },
          ],
        },
        substitutions: {
          title: "Substitutions",
          icon: "fa-arrow-right-arrow-left",
          items: [
            { from: "Oyster sauce", to: "Vegetarian mushroom sauce" },
            { from: "Fish sauce", to: "Soy sauce + a little rice vinegar" },
            { from: "Chicken stock", to: "Vegetable or mushroom stock" },
          ],
        },
      },
      guides: [
        {
          id: "wok-fundamentals",
          title: "Wok Fundamentals",
          tagline: "Heat, speed, and a well-seasoned wok.",
          pages: [
            {
              heading: "Why Heat Matters Most",
              icon: "fa-fire-flame-curved",
              lines: [
                "A wok wants high, consistent heat.",
                "Low heat steams food instead of searing it.",
                "Let the wok fully preheat before adding oil.",
                "You'll see a faint shimmer rise off the surface when it's ready.",
              ],
            },
            {
              heading: "Prep Before You Start",
              icon: "fa-list-check",
              lines: [
                "Cooking moves fast \u2014 nothing gets prepped mid-stir-fry.",
                "Have every ingredient cut and within reach.",
                "Sauces pre-mixed in a small bowl, ready to pour.",
                "Line everything up in the order it goes into the wok.",
              ],
            },
            {
              heading: "Stir-Fry Order",
              icon: "fa-arrow-down-1-9",
              lines: [
                "Aromatics first (ginger, garlic).",
                "Vegetables next, hardest ones first.",
                "Protein once vegetables have a little color.",
                "Sauce goes in last, off direct flame.",
              ],
            },
            {
              heading: "Achieving \u201cWok Hei\u201d at Home",
              icon: "fa-fire",
              lines: [
                "Don't overcrowd the wok \u2014 cook in batches if needed.",
                "Keep ingredients moving constantly.",
                "A slight char on the edges is the goal, not a mistake.",
                "Tilt the pan to let a flame briefly touch the food for extra smokiness.",
              ],
            },
            {
              heading: "Sauce & Thickening",
              icon: "fa-droplet",
              lines: [
                "Mix cornstarch with cold water before adding \u2014 never dry.",
                "Add the slurry gradually while the pan is still moving.",
                "It thickens within seconds, so stop as soon as it coats the back of a spoon.",
                "Too much slurry turns a sauce gluey instead of glossy.",
              ],
            },
            {
              heading: "Common Mistakes",
              icon: "fa-triangle-exclamation",
              lines: [
                "Overcrowding the wok, which steams instead of sears.",
                "Adding sauce too early and losing the char.",
                "Not preheating long enough before the oil goes in.",
                "Chopping unevenly, so some pieces overcook before others are done.",
              ],
            },
          ],
        },
      ],
      notes: {
        staticNotes: [
          "Cut everything uniformly \u2014 even sizes cook evenly.",
          "Wok should smoke slightly before oil goes in.",
          "Sauce goes in last, off direct flame.",
          "Cornstarch slurry thickens fast \u2014 add gradually.",
        ],
      },
    },

    "Continental Cuisine": {
      charts: {
        spices: {
          title: "Herbs & Aromatics",
          icon: "fa-leaf",
          items: [
            {
              name: "Thyme",
              color: "#5a7247",
              tip: "Pairs with almost everything \u2014 add early for slow dishes.",
            },
            {
              name: "Rosemary",
              color: "#3f5732",
              tip: "Strong \u2014 use sparingly, great with roasted veg.",
            },
            {
              name: "Bay Leaf",
              color: "#6b7a3f",
              tip: "Remove before serving \u2014 infuses but isn't eaten.",
            },
          ],
        },
        substitutions: {
          title: "Substitutions",
          icon: "fa-arrow-right-arrow-left",
          items: [
            { from: "Butter (in sauces)", to: "Plant-based butter or olive oil" },
            { from: "Meat stock", to: "Vegetable or mushroom stock" },
            { from: "Cream sauces", to: "Cashew or oat-based cream" },
          ],
        },
      },
      guides: [
        {
          id: "sauce-foundations",
          title: "Sauce Foundations",
          tagline: "The building blocks behind every great plate.",
          pages: [
            {
              heading: "The Mother Sauces (Veg-Adapted)",
              icon: "fa-flask",
              lines: [
                "B\u00e9chamel \u2014 milk-based, the creamy base.",
                "Veloute \u2014 built on vegetable stock, not meat.",
                "Tomato \u2014 simple, versatile, always useful.",
                "Hollandaise \u2014 butter and egg yolk, whisked over gentle heat.",
              ],
            },
            {
              heading: "Roux Basics",
              icon: "fa-bowl-food",
              lines: [
                "Equal parts butter and flour, cooked gently.",
                "Cook out the raw flour taste before adding liquid.",
                "Whisk constantly to avoid lumps.",
                "A darker roux thickens less but adds more flavor.",
              ],
            },
            {
              heading: "Emulsions",
              icon: "fa-droplet",
              lines: [
                "Add fat slowly to bind it smoothly.",
                "Room-temperature ingredients emulsify more easily.",
                "A splash of liquid can rescue a splitting sauce.",
                "Whisk in one steady direction for the most stable result.",
              ],
            },
            {
              heading: "Reductions",
              icon: "fa-fire-flame-simple",
              lines: [
                "Simmer gently \u2014 boiling too hard cooks off flavor unevenly.",
                "A reduction is ready when it coats the back of a spoon.",
                "Season at the end, once the liquid has concentrated.",
                "Stock reduces faster than cream, so watch it closely.",
              ],
            },
            {
              heading: "Balancing Flavor",
              icon: "fa-scale-balanced",
              lines: [
                "A sauce needs acid, fat, and salt to feel finished.",
                "Taste before serving \u2014 seasoning shifts as sauce reduces.",
                "A knob of cold butter at the end adds gloss and body.",
                "Fresh herbs go in last, off the heat.",
              ],
            },
            {
              heading: "Fixing a Broken Sauce",
              icon: "fa-wrench",
              lines: [
                "Remove from heat immediately.",
                "Whisk in a spoonful of cold liquid.",
                "Add back gradually, off heat, until smooth again.",
                "A fresh egg yolk can also help re-bind an emulsion.",
              ],
            },
          ],
        },
      ],
      notes: {
        staticNotes: [
          "Deglaze the pan \u2014 don't waste the fond.",
          "Taste and season at every stage, not just the end.",
          "Rest roasted vegetables before serving.",
          "Room-temp ingredients emulsify better.",
        ],
      },
    },
  },
};

function getResourceData(cuisine) {
  const cuisineData = RESOURCE_LIBRARY.cuisines[cuisine] || null;
  return {
    guides: [
      ...RESOURCE_LIBRARY.sharedGuides,
      ...(cuisineData ? cuisineData.guides : []),
    ],
    charts: {
      ...(cuisineData ? cuisineData.charts : {}),
      conversions: RESOURCE_LIBRARY.sharedCharts.conversions,
    },
    notes: cuisineData ? cuisineData.notes : null,
  };
}

function buildWaterScene() {
  let bubbles = "";
  for (let i = 0; i < 26; i++) {
    const left = (Math.random() * 96 + 1).toFixed(1);
    const top = (Math.random() * 94 + 1).toFixed(1);
    const delay = (Math.random() * 8).toFixed(2);
    const duration = (7 + Math.random() * 6).toFixed(2);
    const size = (4 + Math.random() * 8).toFixed(1);
    const drift = (Math.random() * 24 - 12).toFixed(0);
    bubbles += `<span class="rl-bubble" style="left:${left}%; top:${top}%; width:${size}px; height:${size}px; animation-delay:${delay}s; animation-duration:${duration}s; --dx:${drift}px;"></span>`;
  }
  let sparkles = "";
  for (let i = 0; i < 18; i++) {
    const left = (Math.random() * 96 + 1).toFixed(1);
    const top = (Math.random() * 96 + 1).toFixed(1);
    const delay = (Math.random() * 3).toFixed(2);
    const duration = (1.6 + Math.random() * 1.8).toFixed(2);
    sparkles += `<span class="rl-sparkle" style="left:${left}%; top:${top}%; animation-delay:${delay}s; animation-duration:${duration}s;"></span>`;
  }
  return `
    <div class="rl-water">
      <div class="rl-caustic"></div>
      <div class="rl-sparkle-field">${sparkles}</div>
      <div class="rl-bubble-field">${bubbles}</div>
      <div class="rl-wave-wrap">
        <span class="rl-wave rl-wave-1"></span>
        <span class="rl-wave rl-wave-2"></span>
        <span class="rl-wave rl-wave-3"></span>
      </div>
    </div>`;
}

function buildSpiceChart(chart) {
  const cards = chart.items
    .map(
      (it) => `
      <div class="rl-spice-card" style="color:${it.color};">
        <span class="rl-spice-drop" style="background:${it.color};"></span>
        <div class="rl-spice-name">${it.name}</div>
        <div class="rl-spice-bar"><span style="background-color:${it.color};"></span></div>
        <div class="rl-spice-tip">${it.tip}</div>
      </div>`,
    )
    .join("");
  return `
    <div class="rl-chart-card rl-chart-spice">
      <div class="rl-chart-head"><i class="fa-solid ${chart.icon}"></i> ${chart.title}</div>
      <div class="rl-spice-grid">${cards}</div>
    </div>`;
}

function buildSubChart(chart) {
  const rows = chart.items
    .map(
      (it) => `
      <div class="rl-sub-row">
        <span class="rl-sub-chip rl-sub-chip-from">${it.from}</span>
        <span class="rl-sub-swap"><i class="fa-solid fa-arrow-right-arrow-left"></i></span>
        <span class="rl-sub-chip rl-sub-chip-to">${it.to}</span>
      </div>`,
    )
    .join("");
  return `
    <div class="rl-chart-card rl-chart-sub">
      <div class="rl-chart-head"><i class="fa-solid ${chart.icon}"></i> ${chart.title}</div>
      <div class="rl-sub-list">${rows}</div>
    </div>`;
}

function pickConversionIcon(label) {
  const l = label.toLowerCase();
  if (l.includes("cup") || l.includes("tbsp") || l.includes("tsp") || l.includes("ml") || l === "1 l")
    return "fa-mug-saucer";
  if (l.includes("kg") || l.includes("lb") || l.includes("oz") || l.includes("g"))
    return "fa-weight-scale";
  if (l.includes("inch") || l.includes("cm")) return "fa-ruler";
  if (l.includes("\u00b0") || l.includes("oven") || l.includes("gas"))
    return "fa-temperature-half";
  return "fa-circle-dot";
}

function buildConversionChart(chart) {
  const cells = chart.items
    .map(
      (it) => `
      <div class="rl-conv-cell">
        <span class="rl-conv-icon"><i class="fa-solid ${pickConversionIcon(it.label)}"></i></span>
        <span>
          <span class="rl-conv-label">${it.label}</span>
          <span class="rl-conv-value">${it.value}</span>
        </span>
      </div>`,
    )
    .join("");
  return `
    <div class="rl-chart-card rl-chart-conv">
      <div class="rl-chart-head"><i class="fa-solid ${chart.icon}"></i> ${chart.title}</div>
      <div class="rl-conv-ruler"></div>
      <div class="rl-conv-grid">${cells}</div>
    </div>`;
}

function buildReaderScene() {
  let bubbles = "";
  for (let i = 0; i < 10; i++) {
    const left = (Math.random() * 96 + 1).toFixed(1);
    const top = (Math.random() * 94 + 1).toFixed(1);
    const delay = (Math.random() * 8).toFixed(2);
    const duration = (7 + Math.random() * 6).toFixed(2);
    const size = (3 + Math.random() * 6).toFixed(1);
    const drift = (Math.random() * 18 - 9).toFixed(0);
    bubbles += `<span class="rl-bubble" style="left:${left}%; top:${top}%; width:${size}px; height:${size}px; animation-delay:${delay}s; animation-duration:${duration}s; --dx:${drift}px;"></span>`;
  }
  let sparkles = "";
  for (let i = 0; i < 6; i++) {
    const left = (Math.random() * 96 + 1).toFixed(1);
    const top = (Math.random() * 96 + 1).toFixed(1);
    const delay = (Math.random() * 3).toFixed(2);
    const duration = (1.6 + Math.random() * 1.8).toFixed(2);
    sparkles += `<span class="rl-sparkle" style="left:${left}%; top:${top}%; animation-delay:${delay}s; animation-duration:${duration}s;"></span>`;
  }
  let shells = "";
  for (let i = 0; i < 4; i++) {
    const left = (Math.random() * 88 + 4).toFixed(1);
    const top = (Math.random() * 88 + 4).toFixed(1);
    const delay = (Math.random() * 6).toFixed(2);
    const duration = (9 + Math.random() * 5).toFixed(2);
    const size = (12 + Math.random() * 8).toFixed(0);
    const sx = (Math.random() * 16 - 8).toFixed(0);
    const srot = (Math.random() * 16 - 8).toFixed(0);
    shells += `<span class="rl-shell" style="left:${left}%; top:${top}%; font-size:${size}px; animation-delay:${delay}s; animation-duration:${duration}s; --sx:${sx}px; --srot:${srot}deg;">\ud83d\udc1a</span>`;
  }
  return `
    <div class="rl-bubble-field">${bubbles}</div>
    <div class="rl-sparkle-field">${sparkles}</div>
    <div class="rl-shell-field">${shells}</div>`;
}

let RL_GUIDES_CACHE = [];
let RL_READER_STATE = { guideIdx: 0, pageIdx: 0 };

function buildGuidesRow(guides) {
  RL_GUIDES_CACHE = guides;
  const covers = [
    "rl-cover-teal",
    "rl-cover-coral",
    "rl-cover-mint",
    "rl-cover-gold",
    "rl-cover-royal",
  ];
  const items = guides
    .map((g, idx) => {
      const gid = `rlGuide${idx}`;
      const coverClass = covers[idx % covers.length];
      return `
        <div class="rl-book" id="${gid}">
          <button class="rl-book-cover ${coverClass}" onclick="openGuideReader(${idx})">
            <span class="rl-book-spine"></span>
            <span class="rl-book-ribbon"><i class="fa-solid fa-bookmark"></i></span>
            <i class="fa-solid fa-book-open rl-book-icon"></i>
            <span class="rl-book-title">${g.title}</span>
            <span class="rl-book-tagline">${g.tagline}</span>
            <span class="rl-book-meta"><i class="fa-solid fa-layer-group"></i> ${g.pages.length} pages</span>
            <span class="rl-book-hint"><i class="fa-solid fa-hand-pointer"></i> Tap to open</span>
          </button>
        </div>`;
    })
    .join("");

  return `
    <div class="rl-row-label">
      <span class="rl-eyebrow">Guides</span>
      <span class="rl-sub-label">Short reads to sharpen your basics \u2014 tap a cover to open it</span>
    </div>
    <div class="rl-shelf">${items}</div>
    <div class="rl-reader-overlay" id="rlReaderOverlay" onclick="if(event.target===this) closeGuideReader()">
      <div class="rl-reader-book" id="rlReaderBook">
        <div class="rl-reader-scene">${buildReaderScene()}</div>
        <button class="rl-reader-close" onclick="closeGuideReader()"><i class="fa-solid fa-xmark"></i></button>
        <div class="rl-reader-ribbon"></div>
        <div class="rl-reader-page" id="rlReaderPage"></div>
        <div class="rl-reader-nav">
          <button id="rlPrevBtn" data-skip-click-sound onclick="turnGuidePage(-1)"><i class="fa-solid fa-caret-left"></i> Prev</button>
          <span class="rl-reader-footer" id="rlReaderFooter"></span>
          <button id="rlNextBtn" data-skip-click-sound onclick="turnGuidePage(1)">Next <i class="fa-solid fa-caret-right"></i></button>
        </div>
      </div>
    </div>`;
}

function openGuideReader(idx) {
  const guide = RL_GUIDES_CACHE[idx];
  if (!guide) return;
  RL_READER_STATE = { guideIdx: idx, pageIdx: 0 };
  renderGuidePage();
  if (typeof pushActivity === "function") {
    pushActivity("guide", `Opened "${guide.title}"`);
  }
  const cover = document.getElementById(`rlGuide${idx}`);
  if (cover) cover.classList.add("open");
  const overlay = document.getElementById("rlReaderOverlay");
  const book = document.getElementById("rlReaderBook");
  if (!overlay || !book) return;
  overlay.classList.add("show");
  requestAnimationFrame(() => {
    setTimeout(() => book.classList.add("open"), 30);
  });
}

function closeGuideReader() {
  const overlay = document.getElementById("rlReaderOverlay");
  const book = document.getElementById("rlReaderBook");
  const cover = document.getElementById(`rlGuide${RL_READER_STATE.guideIdx}`);
  if (cover) cover.classList.remove("open");
  if (!overlay || !book) return;
  book.classList.remove("open");
  setTimeout(() => overlay.classList.remove("show"), 350);
}

function renderGuidePage() {
  const guide = RL_GUIDES_CACHE[RL_READER_STATE.guideIdx];
  if (!guide) return;
  const totalPages = guide.pages.length + 1; // title page + one chapter per page
  const idx = RL_READER_STATE.pageIdx;
  const pageEl = document.getElementById("rlReaderPage");
  const footer = document.getElementById("rlReaderFooter");
  const prevBtn = document.getElementById("rlPrevBtn");
  const nextBtn = document.getElementById("rlNextBtn");
  if (!pageEl) return;

  const wrapWords = (text) =>
    text
      .split(" ")
      .map((w) => `<span class="rl-word">${w}</span>`)
      .join(" ");

  let html;
  if (idx === 0) {
    html = `
      <div class="rl-reader-title">${wrapWords(guide.title)}</div>
      <div class="rl-reader-tagline">${wrapWords(guide.tagline)}</div>
      <div class="rl-reader-open-hint"><i class="fa-solid fa-book-open"></i> ${guide.pages.length} chapters</div>`;
  } else {
    const p = guide.pages[idx - 1];
    html = `
      <div class="rl-reader-chapter-num">Chapter ${idx}</div>
      <div class="rl-reader-heading"><i class="fa-solid ${p.icon || "fa-book"}"></i> ${wrapWords(p.heading)}</div>
      <ul class="rl-reader-lines">${p.lines.map((l) => `<li>${wrapWords(l)}</li>`).join("")}</ul>`;
  }
  pageEl.innerHTML = html;
  if (footer) footer.textContent = `Page ${idx + 1} of ${totalPages}`;
  if (prevBtn) prevBtn.disabled = idx === 0;
  if (nextBtn) nextBtn.disabled = idx === totalPages - 1;
}

function turnGuidePage(delta) {
  const guide = RL_GUIDES_CACHE[RL_READER_STATE.guideIdx];
  if (!guide) return;
  const totalPages = guide.pages.length + 1;
  const newIdx = RL_READER_STATE.pageIdx + delta;
  if (newIdx < 0 || newIdx >= totalPages) return;
  const pageEl = document.getElementById("rlReaderPage");
  if (!pageEl) return;
  playRcaSound("transition");
  /* Give the flip sound a brief head start so it's actually audible
     before the page visibly turns — audio.play() has real startup
     lag, while the DOM change is instant, so without this gap the
     visual flip lands before the sound does. */
  setTimeout(() => {
    pageEl.classList.add(delta > 0 ? "turning-next" : "turning-prev");
    setTimeout(() => {
      RL_READER_STATE.pageIdx = newIdx;
      renderGuidePage();
      pageEl.classList.remove("turning-next", "turning-prev");
    }, 220);
  }, 90);
}

function buildNotesCard(notes, cuisine) {
  if (!notes) return "";
  return `
    <div class="rl-row-label">
      <span class="rl-eyebrow">My Notes</span>
      <span class="rl-sub-label">Your personal cheat sheet \u2014 updated with your progress</span>
    </div>
    <div class="rl-notes-card">
      <div class="rl-notes-glow"></div>
      <div class="rl-notes-top">
        <div class="rl-notes-icon"><i class="fa-solid fa-scroll"></i></div>
        <div>
          <div class="rl-notes-head">Your Notes \u2014 ${cuisine}</div>
          <div class="rl-notes-preview">A personal cheat sheet, generated just for you.</div>
        </div>
      </div>
      <div class="rl-notes-chips">
        <span class="rl-notes-chip"><i class="fa-solid fa-pen-to-square"></i> Quiz Scores</span>
        <span class="rl-notes-chip"><i class="fa-solid fa-medal"></i> Badges</span>
        <span class="rl-notes-chip"><i class="fa-solid fa-fire"></i> Streak</span>
      </div>
      <button class="rl-notes-btn" id="rlNotesBtn" onclick="generateMyNotes()">
        <i class="fa-solid fa-droplet rl-notes-sprout"></i>
        <span class="rl-notes-btn-label">Generate My Notes</span>
      </button>
    </div>`;
}

function generateMyNotes() {
  const btn = document.getElementById("rlNotesBtn");
  const label = btn ? btn.querySelector(".rl-notes-btn-label") : null;
  if (btn) {
    btn.classList.add("growing");
    btn.disabled = true;
    if (label) label.textContent = "Growing your notes\u2026";
  }

  setTimeout(() => {
    try {
      const cu = JSON.parse(localStorage.getItem("currentUser") || "{}");
      const scopeKey = getUserScopeKey();
      const enrollment = cu.enrollment || {};
      const cuisine = enrollment.cuisine || "";
      const data = getResourceData(cuisine);

      const scores = JSON.parse(
        localStorage.getItem("quizScores_" + scopeKey) || "{}",
      );
      const badges = JSON.parse(
        localStorage.getItem("quizBadges_" + scopeKey) || "{}",
      );
      const dates = recordTodayActivity(scopeKey);
      const stats = computeStreakStats(dates);

      const { jsPDF } = window.jspdf;
      const pdf = new jsPDF({ unit: "pt", format: "a5" });

      let y = 46;
      pdf.setFont("times", "bold");
      pdf.setFontSize(18);
      pdf.text("My Notes \u2014 " + cuisine, 40, y);
      y += 22;
      pdf.setFont("times", "normal");
      pdf.setFontSize(10);
      pdf.setTextColor(120);
      pdf.text(
        "Royal Culinary Academy \u00b7 " + new Date().toLocaleDateString(),
        40,
        y,
      );
      y += 28;

      pdf.setTextColor(20);
      pdf.setFont("times", "bold");
      pdf.setFontSize(13);
      pdf.text("Essentials", 40, y);
      y += 18;
      pdf.setFont("times", "normal");
      pdf.setFontSize(10.5);
      (data.notes ? data.notes.staticNotes : []).forEach((line) => {
        const wrapped = pdf.splitTextToSize("\u2022 " + line, 370);
        pdf.text(wrapped, 44, y);
        y += wrapped.length * 14;
      });

      y += 12;
      pdf.setFont("times", "bold");
      pdf.setFontSize(13);
      pdf.text("Your Progress", 40, y);
      y += 18;
      pdf.setFont("times", "normal");
      pdf.setFontSize(10.5);

      ["quiz1", "quiz2", "quiz3"].forEach((k, idx) => {
        const score = scores[k];
        const line =
          score !== undefined
            ? `Quiz ${idx + 1}: ${score}% ${score >= 60 ? "(Passed)" : "(Needs review)"}`
            : `Quiz ${idx + 1}: Not attempted yet`;
        pdf.text("\u2022 " + line, 44, y);
        y += 16;
      });

      const badgeCount = Object.keys(badges).filter((k) => badges[k]).length;
      pdf.text("\u2022 Badges earned: " + badgeCount, 44, y);
      y += 16;
      pdf.text(
        `\u2022 Current streak: ${stats.current} day${stats.current === 1 ? "" : "s"}`,
        44,
        y,
      );
      y += 16;
      pdf.text(
        `\u2022 Longest streak: ${stats.longest} day${stats.longest === 1 ? "" : "s"}`,
        44,
        y,
      );

      pdf.save("RCA_MyNotes_" + cuisine.replace(" Cuisine", "") + ".pdf");
      if (typeof pushActivity === "function") {
        pushActivity("notes", "Generated your personal notes");
      }
    } catch (e) {
      console.error("My Notes generation failed", e);
    }
    if (btn) {
      btn.classList.remove("growing");
      btn.disabled = false;
      if (label) label.textContent = "Generate My Notes";
    }
  }, 550);
}

function loadResourcesSection() {
  const cu = JSON.parse(localStorage.getItem("currentUser") || "{}");
  const wrap = document.getElementById("resourcesWrap");
  if (!wrap) return;

  const enrollment = cu.enrollment || {};
  const cuisine = enrollment.cuisine || "";

  if (!cuisine) {
    wrap.innerHTML = `
      <div class="no-course">
        <i class="fa-solid fa-book-open"></i>
        <h3>No Resources Yet</h3>
        <p>Enroll in a course to unlock guides, charts, and personalized notes.</p>
      </div>`;
    return;
  }

  const data = getResourceData(cuisine);
  const water = buildWaterScene();

  const chartCards = [
    data.charts.spices ? buildSpiceChart(data.charts.spices) : "",
    data.charts.substitutions ? buildSubChart(data.charts.substitutions) : "",
    buildConversionChart(data.charts.conversions),
  ].join("");

  wrap.innerHTML = `
    <div class="rl-scene">
      ${water}
      <div class="rl-content">
        ${buildGuidesRow(data.guides)}

        <div class="rl-row-label rl-row-label-spaced">
          <span class="rl-eyebrow">Charts</span>
          <span class="rl-sub-label">Quick reference while you cook</span>
        </div>
        <div class="rl-chart-row">${chartCards}</div>

        <div class="rl-notes-section">
          ${buildNotesCard(data.notes, cuisine)}
        </div>
      </div>
    </div>`;
}

function updateNotifBadgeCount(count) {
  const navBadge = document.getElementById("notifNavBadge");
  if (navBadge) {
    navBadge.textContent = count > 9 ? "9+" : String(count);
    navBadge.style.display = count > 0 ? "" : "none";
  }
  const dot = document.getElementById("topbarNotifDot");
  if (dot) dot.style.display = count > 0 ? "" : "none";
}

function updateAssessmentBadgeCount(cu, scopeKey) {
  const navBadge = document.getElementById("assessmentNavBadge");
  if (!navBadge) return;
  const enrollment = cu.enrollment || {};
  const cuisine = enrollment.cuisine || "";
  if (!cuisine) {
    navBadge.style.display = "none";
    return;
  }
  const scores = JSON.parse(
    localStorage.getItem("quizScores_" + scopeKey) || "{}",
  );
  const quizKeys = ["quiz1", "quiz2", "quiz3"];
  const passed = {};
  quizKeys.forEach((k) => {
    passed[k] = (scores[k] || 0) >= 60;
  });
  let pendingCount = 0;
  quizKeys.forEach((k, idx) => {
    const unlocked = idx === 0 || passed[quizKeys[idx - 1]];
    if (unlocked && !passed[k]) pendingCount++;
  });
  navBadge.textContent = String(pendingCount);
  navBadge.style.display = pendingCount > 0 ? "" : "none";
}
/* ============================================================
   SECTION 14: RECENT ACTIVITY — "The Logbook"
   Tracks three things nowhere else on the dashboard shows:
   time-on-page (session length), guides opened, and notes
   generated. Real entries only, starting from today forward —
   nothing is backfilled or fake.
============================================================ */

function getActivityFeed(scopeKey) {
  return JSON.parse(localStorage.getItem("activityFeed_" + scopeKey) || "[]");
}

function saveActivityFeed(scopeKey, feed) {
  const trimmed = feed.slice(-200); // keep the log from growing forever
  localStorage.setItem("activityFeed_" + scopeKey, JSON.stringify(trimmed));
}

function pushActivity(type, text) {
  const scopeKey = getUserScopeKey();
  const feed = getActivityFeed(scopeKey);
  feed.push({
    id: type + "-" + Date.now(),
    type,
    text,
    timestamp: Date.now(),
  });
  saveActivityFeed(scopeKey, feed);
  if (document.getElementById("activityWrap")) loadActivitySection();
}

let RL_SESSION_START = Date.now();
let RL_SESSION_SECONDS = 0;
let RL_SESSION_ENTRY_ID = null;

function startSessionTracking() {
  RL_SESSION_START = Date.now();
  RL_SESSION_SECONDS = 0;
  RL_SESSION_ENTRY_ID = null;

  setInterval(() => {
    if (document.visibilityState === "visible") {
      RL_SESSION_SECONDS += 5;
    }
  }, 5000);

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") saveSessionActivity();
  });
  window.addEventListener("beforeunload", saveSessionActivity);

  // periodic checkpoint so a long session isn't lost if the tab
  // is closed without a clean visibilitychange/beforeunload firing
  setInterval(saveSessionActivity, 5 * 60 * 1000);
}

function saveSessionActivity() {
  const minutes = Math.round(RL_SESSION_SECONDS / 60);
  if (minutes < 1) return;

  const scopeKey = getUserScopeKey();
  const feed = getActivityFeed(scopeKey);
  const text = `Studied for ${minutes} minute${minutes === 1 ? "" : "s"}`;

  if (RL_SESSION_ENTRY_ID) {
    const entry = feed.find((e) => e.id === RL_SESSION_ENTRY_ID);
    if (entry) {
      entry.text = text;
      entry.minutes = minutes;
    } else {
      feed.push({
        id: RL_SESSION_ENTRY_ID,
        type: "session",
        text,
        minutes,
        timestamp: RL_SESSION_START,
      });
    }
  } else {
    RL_SESSION_ENTRY_ID = "session-" + RL_SESSION_START;
    feed.push({
      id: RL_SESSION_ENTRY_ID,
      type: "session",
      text,
      minutes,
      timestamp: RL_SESSION_START,
    });
  }
  saveActivityFeed(scopeKey, feed);
  if (document.getElementById("activityWrap")) loadActivitySection();
}

function relativeTime(ts) {
  const diffMs = Date.now() - ts;
  const min = Math.floor(diffMs / 60000);
  if (min < 1) return "Just now";
  if (min < 60) return `${min} min ago`;
  const hrs = Math.floor(min / 60);
  if (hrs < 24) return `${hrs} hr${hrs === 1 ? "" : "s"} ago`;
  const days = Math.floor(hrs / 24);
  return `${days} day${days === 1 ? "" : "s"} ago`;
}

function buildLogbookScene() {
  let smoke = "";
  for (let i = 0; i < 3; i++) {
    const left = (20 + Math.random() * 60).toFixed(1);
    const delay = (Math.random() * 8).toFixed(2);
    const duration = (10 + Math.random() * 6).toFixed(2);
    const w = (28 + Math.random() * 18).toFixed(0);
    smoke += `<span class="al-smoke" style="left:${left}%; width:${w}px; height:${w * 3}px; animation-delay:${delay}s; animation-duration:${duration}s;"></span>`;
  }
  let dust = "";
  for (let i = 0; i < 14; i++) {
    const left = (Math.random() * 96 + 1).toFixed(1);
    const top = (Math.random() * 90 + 3).toFixed(1);
    const delay = (Math.random() * 6).toFixed(2);
    const duration = (5 + Math.random() * 4).toFixed(2);
    dust += `<span class="al-dust" style="left:${left}%; top:${top}%; animation-delay:${delay}s; animation-duration:${duration}s;"></span>`;
  }
  return `
    <div class="al-sky">
      <div class="al-glow"></div>
      <div class="al-dust-field">${dust}</div>
      <div class="al-smoke-field">${smoke}</div>
    </div>`;
}

function loadActivitySection() {
  const wrap = document.getElementById("activityWrap");
  if (!wrap) return;

  const scopeKey = getUserScopeKey();
  const feed = getActivityFeed(scopeKey)
    .slice()
    .sort((a, b) => b.timestamp - a.timestamp);
  const scene = buildLogbookScene();

  if (!feed.length) {
    wrap.innerHTML = `
      <div class="al-scene">
        ${scene}
        <div class="al-content">
          <div class="no-course">
            <i class="fa-solid fa-feather-pointed"></i>
            <h3>The Ledger Is Empty</h3>
            <p>Come back after your first session \u2014 your study time, guides opened, and notes generated will be recorded here.</p>
          </div>
        </div>
      </div>`;
    return;
  }

  const todayKey = formatDateKey(new Date());
  const yestKey = formatDateKey(new Date(Date.now() - 86400000));
  const weekAgo = Date.now() - 7 * 86400000;

  let todayMinutes = 0;
  let weekSessions = 0;
  feed.forEach((e) => {
    if (e.type === "session") {
      if (formatDateKey(new Date(e.timestamp)) === todayKey) {
        todayMinutes += e.minutes || 0;
      }
      if (e.timestamp >= weekAgo) weekSessions++;
    }
  });

  const groups = { Today: [], Yesterday: [], "Earlier This Week": [], Earlier: [] };
  feed.forEach((e) => {
    const dKey = formatDateKey(new Date(e.timestamp));
    if (dKey === todayKey) groups.Today.push(e);
    else if (dKey === yestKey) groups.Yesterday.push(e);
    else if (e.timestamp >= weekAgo) groups["Earlier This Week"].push(e);
    else groups.Earlier.push(e);
  });

  const ICONS = {
    session: "fa-hourglass-half",
    guide: "fa-book-open",
    notes: "fa-feather-pointed",
  };

  const buildGroup = (label, items) => {
    if (!items.length) return "";
    const rows = items
      .map(
        (e) => `
        <div class="al-entry">
          <span class="al-entry-icon"><i class="fa-solid ${ICONS[e.type] || "fa-scroll"}"></i></span>
          <span class="al-entry-text">${e.text}</span>
          <span class="al-entry-time">${relativeTime(e.timestamp)}</span>
        </div>`,
      )
      .join("");
    return `
      <div class="al-day-group">
        <div class="al-day-label"><span>${label}</span></div>
        <div class="al-day-entries">${rows}</div>
      </div>`;
  };

  const groupsHtml = Object.entries(groups)
    .map(([label, items]) => buildGroup(label, items))
    .join("");

  wrap.innerHTML = `
    <div class="al-scene">
      ${scene}
      <div class="al-content">
        <div class="al-stat-strip">
          <div class="al-stat">
            <span class="al-stat-value">${todayMinutes}</span>
            <span class="al-stat-label">Minutes Today</span>
          </div>
          <div class="al-stat-divider"></div>
          <div class="al-stat">
            <span class="al-stat-value">${weekSessions}</span>
            <span class="al-stat-label">Sessions This Week</span>
          </div>
        </div>
        <div class="al-timeline">${groupsHtml}</div>
      </div>
    </div>`;
}
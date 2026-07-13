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
                    <div class="cp-laurel-value">${"RCA/" + new Date().getFullYear() + "/" + (cu.studentId || "00000").replace("RCA", "")}</div>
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
                    <div class="cp-laurel-value">${new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "long", year: "numeric" })}</div>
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
                  <div class="cp-sig-script">${enrollment.trainer ? enrollment.trainer.replace("Chef ", "") : "Rahul Mehta"}</div>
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
      const diffDays = Math.round((new Date(d) - new Date(prev)) / 86400000);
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
        ${active ? '<i class="fa-solid fa-fire cal-cell-icon"></i>' : ""}
      </div>`;
    idx++;
  }

  return {
    monthLabel,
    html: `<div class="cal-widget"><div class="cal-grid">${dow}${cells}</div></div>`,
  };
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

    <div class="streak-cal-header">
      <div class="streak-cal-title"><i class="fa-solid fa-calendar-days"></i> ${cal.monthLabel}</div>
    </div>
    ${cal.html}
  `;

  wrap.querySelectorAll(".streak-stat-value").forEach((el) => {
    const target = parseInt(el.getAttribute("data-target"), 10) || 0;
    animateCountUp(el, target);
  });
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
    const label = bank && bank[k] ? bank[k].title : `Assessment ${idx + 1}`;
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
    const label = bank && bank[k] ? bank[k].title : `Assessment ${idx + 1}`;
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

  if (!notifs.length) {
    wrap.innerHTML = `
      <div class="no-course">
        <i class="fa-solid fa-check-double"></i>
        <h3>You're All Caught Up</h3>
        <p>No new notifications right now \u2014 check back after your next class or quiz.</p>
      </div>`;
    return;
  }

  const typeLabel = {
    warning: "Action Needed",
    info: "Update",
    success: "Achievement",
  };

  let html = `<div class="notif-list">`;
  notifs.forEach((n, i) => {
    html += `
      <div class="notif-card notif-${n.type}" style="animation-delay:${i * 70}ms">
        <div class="notif-icon"><i class="fa-solid ${n.icon}"></i></div>
        <div class="notif-body">
          <span class="notif-tag">${typeLabel[n.type]}</span>
          <div class="notif-title">${n.title}</div>
          <div class="notif-text">${n.text}</div>
        </div>
        <button class="notif-dismiss" onclick="dismissNotification('${n.id}')" title="Dismiss">
          <i class="fa-solid fa-xmark"></i>
        </button>
      </div>`;
  });
  html += `</div>`;
  wrap.innerHTML = html;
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

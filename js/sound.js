/* ============================================================
   ROYAL CULINARY ACADEMY — SOUND SYSTEM
   js/sound.js
   
   Works on all pages:
   - index.html   → click, modal ambient, signup success, login success, transition
   - courses.html → click, modal ambient, enroll success, transition
   - quiz.html    → quiz music, correct/wrong, timer warning, achievement
   - dashboard.html → notification, achievement, click, transition
============================================================ */

const RCA_SOUND = (function () {
  /* ── Safe localStorage wrapper (handles Edge tracking prevention) ── */
  const safeStorage = {
    _mem: {},
    getItem(k) {
      try {
        return localStorage.getItem(k);
      } catch (e) {
        return this._mem[k] || null;
      }
    },
    setItem(k, v) {
      try {
        localStorage.setItem(k, v);
      } catch (e) {
        this._mem[k] = v;
      }
    },
  };

  /* ── Base path to audio folder ── */
  const BASE = "assets/audio/";

  /* ── All sound file mappings ── */
  const FILES = {
    quizMusic: BASE + "quiz-music.mp3",
    modalAmbient: BASE + "modal-music.mp3",
    success: BASE + "sparkle sound.mp3",
    click: BASE + "click sound.mp3",
    notification: BASE + "Notification.mp3",
    correct: BASE + "correct-ans.mp3",
    wrong: BASE + "wrong-ans.mp3",
    timerWarning: BASE + "timer-waiting.mp3",
    achievement: BASE + "achievement-unlock.mp3",
    transition: BASE + "page-transition.mp3",
    loginSuccess: BASE + "login-sucess.mp3",
    /* Section 11 — Learning Streak calendar open/close.
       Replace these two filenames with whatever you drop into
       assets/audio/ once you share them. */
    rainOpen: BASE + "rain-open.mp3",
    sandClose: BASE + "sand-close.mp3",
    windWoosh: BASE + "wind-woosh.mp3",
  };

  /* ── Default volumes (0 to 1) matching your spec ── */
  const VOLUMES = {
    quizMusic: 0.9,
    modalAmbient: 0.15,
    success: 0.3,
    click: 0.12,
    notification: 0.11,
    correct: 0.25,
    wrong: 0.18,
    timerWarning: 0.2,
    achievement: 0.35,
    transition: 0.15,
    loginSuccess: 0.25,
    rainOpen: 0.22,
    sandClose: 0.55,
    windWoosh: 0.3,
  };

  /* ── State ── */
  let muted = safeStorage.getItem("rca_muted") === "true";
  let inited = false;
  const pool = {}; // { key: HTMLAudioElement }
  let timerWarningPlaying = false;
  let modalAmbientActive = false;
  let quizMusicActive = false;

  /* ── Preload all sounds ── */
  function init() {
    if (inited) return;
    inited = true;
    Object.entries(FILES).forEach(([key, src]) => {
      const audio = new Audio(src);
      audio.preload = "auto";
      audio.volume = VOLUMES[key] || 0.2;
      if (
        key === "quizMusic" ||
        key === "modalAmbient" ||
        key === "timerWarning"
      ) {
        audio.loop = true;
      }
      pool[key] = audio;
    });

    /* Warm up short one-shot sounds so the very first real play() has
       no decode/startup lag — browsers keep the decoded audio cached
       after this primer, even though the primer itself is silent. */
    ["click", "transition", "notification", "correct", "wrong", "success"].forEach(
      (key) => {
        const audio = pool[key];
        if (!audio) return;
        audio.muted = true;
        const p = audio.play();
        if (p && p.then) {
          p.then(() => {
            audio.pause();
            audio.currentTime = 0;
            audio.muted = false;
          }).catch(() => {
            audio.muted = false;
          });
        } else {
          audio.muted = false;
        }
      },
    );
  }

  /* ── Play a sound ── */
  function play(key) {
    if (muted) return;
    init();
    const audio = pool[key];
    if (!audio) return;
    try {
      audio.currentTime = 0;
    } catch (e) {
      /* not buffered enough to seek yet — fine, play() below still works */
    }
    audio.play().catch(() => {}); // ignore autoplay block
  }

  /* ── Stop a sound ── */
  function stop(key) {
    const audio = pool[key];
    if (!audio) return;
    try {
      audio.pause();
      audio.currentTime = 0;
    } catch (e) {}
  }

  /* ── Fade out a looping sound ── */
  function fadeOut(key, duration = 1000) {
    const audio = pool[key];
    if (!audio) return;
    const step = audio.volume / (duration / 50);
    const interval = setInterval(() => {
      if (audio.volume > step) {
        audio.volume -= step;
      } else {
        audio.volume = 0;
        audio.pause();
        audio.currentTime = 0;
        audio.volume = VOLUMES[key] || 0.1; // restore for next play
        clearInterval(interval);
      }
    }, 50);
  }

  /* ── Fade in a looping sound ── */
  function fadeIn(key, duration = 1000) {
    if (muted) return;
    init();
    const audio = pool[key];
    if (!audio) return;
    audio.volume = 0;
    audio.play().catch(() => {});
    const target = VOLUMES[key] || 0.1;
    const step = target / (duration / 50);
    const interval = setInterval(() => {
      if (audio.volume + step < target) {
        audio.volume += step;
      } else {
        audio.volume = target;
        clearInterval(interval);
      }
    }, 50);
  }

  /* ── Mute toggle ── */
  function toggleMute() {
    muted = !muted;
    safeStorage.setItem("rca_muted", muted);
    if (muted) {
      Object.keys(pool).forEach((k) => {
        pool[k].pause();
      });
    } else {
      /* Resume any looping ambience that should still be playing */
      if (quizMusicActive)
        pool.quizMusic && pool.quizMusic.play().catch(() => {});
      if (modalAmbientActive)
        pool.modalAmbient && pool.modalAmbient.play().catch(() => {});
      if (timerWarningPlaying)
        pool.timerWarning && pool.timerWarning.play().catch(() => {});
    }
    updateMuteBtn();
    return muted;
  }

  function updateMuteBtn() {
    const btn = document.getElementById("rcaSoundToggle");
    if (!btn) return;
    btn.innerHTML = muted
      ? '<i class="fa-solid fa-volume-xmark"></i>'
      : '<i class="fa-solid fa-volume-high"></i>';
    btn.title = muted ? "Unmute Sounds" : "Mute Sounds";
  }

  /* ── Named sound actions ── */
  const actions = {
    /* UI: button click */
    click() {
      play("click");
    },

    /* Page transition */
    transition() {
      play("transition");
    },

    /* Modal open → start ambient */
    modalOpen() {
      if (modalAmbientActive) return;
      modalAmbientActive = true;
      fadeIn("modalAmbient", 800);
    },

    /* Modal close → fade out ambient */
    modalClose() {
      if (!modalAmbientActive) return;
      modalAmbientActive = false;
      fadeOut("modalAmbient", 800);
    },

    /* Signup / Enroll success */
    success() {
      stop("modalAmbient");
      modalAmbientActive = false;
      play("success");
    },

    /* Login success → before dashboard redirect */
    loginSuccess() {
      play("loginSuccess");
    },

    /* Quiz start → fade in quiz music */
    quizStart() {
      quizMusicActive = true;
      fadeIn("quizMusic", 1200);
    },

    /* Quiz end / submit → fade out quiz music */
    quizEnd() {
      quizMusicActive = false;
      fadeOut("quizMusic", 1000);
    },

    /* Correct answer */
    correct() {
      play("correct");
    },

    /* Wrong answer */
    wrong() {
      play("wrong");
    },

    /* Timer warning (last 60s) — play once, looping */
    timerWarning() {
      if (timerWarningPlaying) return;
      timerWarningPlaying = true;
      play("timerWarning");
    },

    /* Stop timer warning (after submit) */
    timerWarningStop() {
      timerWarningPlaying = false;
      stop("timerWarning");
    },

    /* Badge / Achievement earned */
    achievement() {
      stop("quizMusic");
      play("achievement");
    },

    /* Dashboard notification */
    notification() {
      play("notification");
    },
  };

  /* ── Inject mute button into page ── */
  function injectMuteBtn() {
    if (document.getElementById("rcaSoundToggle")) return;
    const btn = document.createElement("button");
    btn.id = "rcaSoundToggle";
    btn.innerHTML = muted
      ? '<i class="fa-solid fa-volume-xmark"></i>'
      : '<i class="fa-solid fa-volume-high"></i>';
    btn.title = muted ? "Unmute Sounds" : "Mute Sounds";
    btn.setAttribute("aria-label", "Toggle Sound");
    btn.style.cssText = `
      position: fixed;
      bottom: 24px;
      right: 24px;
      z-index: 9999;
      width: 44px;
      height: 44px;
      border-radius: 50%;
      border: none;
      background: rgba(30,46,84,0.92);
      color: #FFE4AB;
      font-size: 16px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 4px 16px rgba(0,0,0,0.3);
      transition: transform 0.2s, background 0.2s;
      backdrop-filter: blur(8px);
    `;
    btn.addEventListener(
      "mouseenter",
      () => (btn.style.transform = "scale(1.1)"),
    );
    btn.addEventListener(
      "mouseleave",
      () => (btn.style.transform = "scale(1)"),
    );
    btn.addEventListener("click", () => toggleMute());
    document.body.appendChild(btn);
  }

  /* ── Auto-detect page and wire triggers ── */
  function wirePageTriggers() {
    const page = window.location.pathname.split("/").pop() || "index.html";

    /* ── GLOBAL: click sound on all buttons/links ── */
    document.addEventListener(
      "click",
      function (e) {
        const el = e.target.closest(
          "button, a, .nav-tile, .sidebar-link, .option-item",
        );
        if (el && el.id !== "rcaSoundToggle") {
          actions.click();
        }
      },
      true,
    );

    /* ── index.html ── */
    if (page === "index.html" || page === "") {
      wireIndexTriggers();
    }

    /* ── courses.html ── */
    if (page === "courses.html") {
      wireCourseTriggers();
    }

    /* ── quiz.html ── */
    if (page === "quiz.html") {
      wireQuizTriggers();
    }

    /* ── dashboard.html ── */
    if (page === "dashboard.html") {
      wireDashboardTriggers();
    }
  }

  /* ============================================================
     INDEX.HTML TRIGGERS
  ============================================================ */
  function wireIndexTriggers() {
    /* Signup modal open */
    patchFunction("openSignup", () => actions.modalOpen());

    /* Signup modal close */
    patchFunction("closeSignup", () => actions.modalClose());

    /* Signup form submit success — hook after form submit */
    const signupForm = document.getElementById("signupForm");
    if (signupForm) {
      signupForm.addEventListener("submit", function () {
        /* Small delay so validation runs first */
        setTimeout(() => {
          /* Check if signup succeeded — user saved to localStorage */
          const users = JSON.parse(localStorage.getItem("users") || "[]");
          if (users.length > 0) {
            actions.success();
          }
        }, 100);
      });
    }

    /* Profile panel open/close */
    patchFunction("openProfilePanel", () => actions.modalOpen());
    patchFunction("closeProfilePanel", () => actions.modalClose());

    /* Login success — when dashboard redirect fires */
    patchFunction("updateNavbarAuth", () => {
      const cu = JSON.parse(localStorage.getItem("currentUser") || "{}");
      if (cu && cu.name) actions.loginSuccess();
    });

    /* Page transition → dashboard */
    patchAnchor("dashboard.html", () => actions.transition());
  }

  /* ============================================================
     COURSES.HTML TRIGGERS
  ============================================================ */
  function wireCourseTriggers() {
    /* Book Your Seat modal */
    patchFunction("openBookSeat", () => actions.modalOpen());
    patchFunction("closeBookSeat", () => actions.modalClose());

    /* Enroll modal */
    patchFunction("openEnrollModal", () => actions.modalOpen());
    patchFunction("closeEnrollModal", () => actions.modalClose());

    /* Enrollment success — Step 6 bill generated */
    patchFunction("generateEnrollBill", () => {
      setTimeout(() => {
        const billSuccess = document.querySelector(".enroll-bill-success");
        if (billSuccess) {
          actions.success();
        }
      }, 400);
    });

    /* Transition to dashboard after enrollment */
    patchAnchor("dashboard.html", () => actions.transition());
  }

  /* ============================================================
     QUIZ.HTML TRIGGERS
  ============================================================ */
  function wireQuizTriggers() {
    /* Quiz start → fade in music */
    patchFunction("startQuiz", () => {
      setTimeout(() => actions.quizStart(), 200);
    });

    /* Answer selection — correct/wrong */
    patchFunction("selectAnswer", (idx) => {
      /* We check answer correctness after state updates */
      setTimeout(() => {
        const currentQ = window.CURRENT_Q;
        const questions = window.QUESTIONS;
        if (questions && currentQ !== undefined) {
          const correctAns = questions[currentQ] && questions[currentQ].answer;
          if (idx === correctAns) {
            actions.correct();
          } else {
            actions.wrong();
          }
        }
      }, 50);
    });

    /* Timer warning — last 60 seconds */
    patchFunction("updateTimerDisplay", () => {
      const secs = window.TIMER_SECONDS;
      if (secs !== undefined && secs <= 60 && secs > 0) {
        actions.timerWarning();
      }
    });

    /* Quiz submit / auto-submit → stop music */
    patchFunction("finalizeSubmit", () => {
      actions.quizEnd();
      actions.timerWarningStop();
    });

    /* Result: badge earned → achievement sound */
    patchFunction("renderResult", (correct, total, pct, passed) => {
      setTimeout(() => {
        if (passed) {
          actions.achievement();
        }
      }, 800);
    });
  }

  /* ============================================================
     DASHBOARD.HTML TRIGGERS
  ============================================================ */
  function wireDashboardTriggers() {
    /* Login success sound on dashboard load */
    const loginSoundPlayed = sessionStorage.getItem("rca_login_sound");
    if (!loginSoundPlayed) {
      const cu = JSON.parse(localStorage.getItem("currentUser") || "{}");
      if (cu && cu.name) {
        setTimeout(() => actions.loginSuccess(), 600);
        sessionStorage.setItem("rca_login_sound", "true");
      }
    }

    /* Notification items — play on click */
    document.addEventListener("click", function (e) {
      const notifItem = e.target.closest(".notif-item, .topbar-icon-btn");
      if (notifItem) actions.notification();
    });

    /* Achievement — quiz badge earned (check on load) */
    const newBadge = sessionStorage.getItem("rca_new_badge");
    if (newBadge) {
      setTimeout(() => actions.achievement(), 1000);
      sessionStorage.removeItem("rca_new_badge");
    }

    /* Sidebar/section transitions */
    document.querySelectorAll(".sidebar-link").forEach((link) => {
      link.addEventListener("click", () => actions.transition());
    });
  }

  /* ============================================================
     HELPER: Patch global functions to add sound hooks
     (Non-destructive — wraps original function)
  ============================================================ */
  function patchFunction(name, soundCallback) {
    const original = window[name];
    if (typeof original !== "function") {
      /* Function not yet defined — watch for it */
      let attempts = 0;
      const interval = setInterval(() => {
        attempts++;
        if (typeof window[name] === "function") {
          clearInterval(interval);
          const orig = window[name];
          window[name] = function (...args) {
            soundCallback(...args);
            return orig.apply(this, args);
          };
        }
        if (attempts > 50) clearInterval(interval); // give up after 5s
      }, 100);
      return;
    }
    window[name] = function (...args) {
      soundCallback(...args);
      return original.apply(this, args);
    };
  }

  /* ── Patch anchor clicks to play transition before navigate ── */
  function patchAnchor(href, callback) {
    document.addEventListener("click", function (e) {
      const a = e.target.closest("a[href]");
      if (a && a.href && a.href.includes(href)) {
        callback();
      }
    });
  }

  /* ── Public API ── */
  return {
    init,
    play,
    stop,
    fadeIn,
    fadeOut,
    toggleMute,
    ...actions,
    /* Expose for external calls */
    loginSuccess: () => actions.loginSuccess(),
    modalOpen: () => actions.modalOpen(),
    modalClose: () => actions.modalClose(),
    success: () => actions.success(),
    achievement: () => actions.achievement(),
    notification: () => actions.notification(),
    quizStart: () => actions.quizStart(),
    quizEnd: () => actions.quizEnd(),
    correct: () => actions.correct(),
    wrong: () => actions.wrong(),
    timerWarning: () => actions.timerWarning(),
    timerWarningStop: () => actions.timerWarningStop(),
  };
})();

/* ── Auto-initialize on DOM ready ── */
document.addEventListener("DOMContentLoaded", function () {
  RCA_SOUND.init();
  RCA_SOUND.wirePageTriggers && RCA_SOUND.wirePageTriggers ? null : null;

  /* Internal wire call */
  (function () {
    const page = window.location.pathname.split("/").pop() || "index.html";

    /* Global click sounds */
    document.addEventListener(
      "click",
      function (e) {
        const el = e.target.closest(
          "button, a, .nav-tile, .sidebar-link, .option-item",
        );
        if (el && el.id !== "rcaSoundToggle" && !el.closest("[data-skip-click-sound]")) RCA_SOUND.click();
      },
      true,
    );

    /* Notification sound on any native alert()/confirm() dialog — all pages */
    patchGlobal("alert", () => RCA_SOUND.notification());
    patchGlobal("confirm", () => RCA_SOUND.notification());

    if (page === "index.html" || page === "") {
      /* Signup modal */
      patchGlobal("openSignup", () => RCA_SOUND.modalOpen());
      patchGlobal("closeSignup", () => RCA_SOUND.modalClose());
      patchGlobal("openProfilePanel", () => RCA_SOUND.modalOpen());
      patchGlobal("closeProfilePanel", () => RCA_SOUND.modalClose());

      /* Signup success */
      const sf = document.getElementById("signupForm");
      if (sf)
        sf.addEventListener("submit", () => {
          setTimeout(() => {
            const cu = JSON.parse(localStorage.getItem("currentUser") || "{}");
            if (cu && cu.name) RCA_SOUND.success();
          }, 200);
        });

      /* Login success — fires when navbar updates to logged-in state */
      patchGlobal("updateNavbarAuth", () => {
        const cu = JSON.parse(localStorage.getItem("currentUser") || "{}");
        const prev = sessionStorage.getItem("rca_was_logged_in");
        if (cu && cu.name && !prev) {
          setTimeout(() => RCA_SOUND.loginSuccess(), 300);
          sessionStorage.setItem("rca_was_logged_in", "true");
        } else if (!cu || !cu.name) {
          sessionStorage.removeItem("rca_was_logged_in");
        }
      });
    }

    if (page === "courses.html") {
      patchGlobal("openBookSeat", () => RCA_SOUND.modalOpen());
      patchGlobal("closeBookSeat", () => RCA_SOUND.modalClose());
      patchGlobal("openEnrollModal", () => RCA_SOUND.modalOpen());
      patchGlobal("closeEnrollModal", () => RCA_SOUND.modalClose());
      patchGlobal("generateEnrollBill", () => {
        setTimeout(() => {
          const bill = document.querySelector(".enroll-bill-success");
          if (bill) RCA_SOUND.success();
        }, 500);
      });
    }

    if (page === "quiz.html") {
      /* Quiz ambient music — starts only once the actual question screen
         appears (after instructions, checklist, and camera steps are done),
         and stops again as soon as the results screen shows. */
      patchGlobal("startQuiz", () =>
        setTimeout(() => RCA_SOUND.quizStart(), 200),
      );

      /* NOTE: no sound on individual answer selection anymore — playing a
         distinct correct/wrong sound per click let students guess the right
         answer by ear. Feedback is silent until the results screen. */

      patchGlobal("updateTimerDisplay", () => {
        const s = window.TIMER_SECONDS;
        if (typeof s === "number" && s <= 60 && s > 0) RCA_SOUND.timerWarning();
        if (typeof s === "number" && s === 0) RCA_SOUND.timerWarningStop();
      });

      patchGlobal("finalizeSubmit", () => {
        RCA_SOUND.quizEnd();
        RCA_SOUND.timerWarningStop();
      });

      patchGlobal("renderResult", (correct, total, pct, passed) => {
        setTimeout(() => {
          if (passed) {
            /* Signal dashboard to play achievement on next load */
            sessionStorage.setItem("rca_new_badge", "true");
            RCA_SOUND.achievement();
          }
        }, 700);
      });
    }

    if (page === "dashboard.html") {
      /* Login success — first visit after login */
      if (!sessionStorage.getItem("rca_dash_welcome")) {
        const cu = JSON.parse(localStorage.getItem("currentUser") || "{}");
        if (cu && cu.name) {
          setTimeout(() => RCA_SOUND.loginSuccess(), 800);
          sessionStorage.setItem("rca_dash_welcome", "true");
        }
      }

      /* New badge achievement */
      if (sessionStorage.getItem("rca_new_badge")) {
        setTimeout(() => RCA_SOUND.achievement(), 1200);
        sessionStorage.removeItem("rca_new_badge");
      }

      /* Notification bell */
      document.addEventListener("click", function (e) {
        if (e.target.closest(".topbar-icon-btn")) {
          RCA_SOUND.notification();
        }
      });

      /* Sidebar navigation transition */
      document.querySelectorAll(".sidebar-link").forEach((l) => {
        l.addEventListener("click", () => RCA_SOUND.transition());
      });
    }
  })();

  /* Inject mute button */
  injectMuteButton();
});

/* ── Helper: non-destructive function wrapper ── */
function patchGlobal(name, before) {
  const tryPatch = () => {
    if (typeof window[name] === "function") {
      const orig = window[name];
      window[name] = function (...args) {
        try {
          before(...args);
        } catch (e) {}
        return orig.apply(this, args);
      };
      return true;
    }
    return false;
  };
  if (!tryPatch()) {
    let t = 0;
    const iv = setInterval(() => {
      if (tryPatch() || ++t > 60) clearInterval(iv);
    }, 100);
  }
}

/* ── Safe localStorage wrapper for use outside the RCA_SOUND IIFE ── */
const rcaMuteStorage = {
  _mem: {},
  getItem(k) {
    try {
      return localStorage.getItem(k);
    } catch (e) {
      return this._mem[k] || null;
    }
  },
  setItem(k, v) {
    try {
      localStorage.setItem(k, v);
    } catch (e) {
      this._mem[k] = v;
    }
  },
};

/* ── Inject mute toggle button ── */
function injectMuteButton() {
  if (document.getElementById("rcaSoundToggle")) return;
  const muted = rcaMuteStorage.getItem("rca_muted") === "true";
  const btn = document.createElement("button");
  btn.id = "rcaSoundToggle";
  btn.innerHTML = muted
    ? '<i class="fa-solid fa-volume-xmark"></i>'
    : '<i class="fa-solid fa-volume-high"></i>';
  btn.title = muted ? "Unmute Sounds" : "Mute Sounds";
  btn.style.cssText = `
    position:fixed; bottom:24px; right:24px; z-index:9999;
    width:44px; height:44px; border-radius:50%; border:none;
    background:rgba(30,46,84,0.92); color:#FFE4AB;
    font-size:16px; cursor:pointer;
    display:flex; align-items:center; justify-content:center;
    box-shadow:0 4px 16px rgba(0,0,0,0.3);
    transition:transform 0.2s, background 0.2s;
    backdrop-filter:blur(8px);
  `;
  btn.addEventListener(
    "mouseenter",
    () => (btn.style.transform = "scale(1.1)"),
  );
  btn.addEventListener(
    "mouseleave",
    () => (btn.style.transform = "scale(1.0)"),
  );
  btn.addEventListener("click", () => {
    RCA_SOUND.toggleMute();
    const nowMuted = rcaMuteStorage.getItem("rca_muted") === "true";
    btn.innerHTML = nowMuted
      ? '<i class="fa-solid fa-volume-xmark"></i>'
      : '<i class="fa-solid fa-volume-high"></i>';
    btn.title = nowMuted ? "Unmute Sounds" : "Mute Sounds";
  });
  document.body.appendChild(btn);
}
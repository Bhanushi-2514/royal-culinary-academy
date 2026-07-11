document.addEventListener("DOMContentLoaded", function () {
  /* =========================================
       SIGNUP MODAL SYSTEM
    ========================================= */

  const signupModal = document.getElementById("signupModal");
  const signupOverlay = document.getElementById("signupOverlay");
  const openSignupBtn = document.getElementById("openPopup");
  const closeSignupBtn = document.getElementById("closeSignup");
  const signupForm = document.getElementById("signupForm");

  const passwordInput = document.getElementById("password");
  const togglePassword = document.getElementById("togglePassword");

  const weakBar = document.querySelector(".password-strength .weak");
  const mediumBar = document.querySelector(".password-strength .medium");
  const strongBar = document.querySelector(".password-strength .strong");

  /* OPEN SIGNUP */
  function openSignup() {
    if (signupModal) {
      signupModal.classList.add("show-modal");
      document.body.classList.add("modal-open");
    }
  }

  /* CLOSE SIGNUP */
  function closeSignup() {
    if (signupModal) {
      signupModal.classList.remove("show-modal");
      document.body.classList.remove("modal-open");
    }
  }

  if (openSignupBtn) {
    openSignupBtn.addEventListener("click", openSignup);
  }

  /* DELEGATED: handles the Sign Up button even after navbar re-renders */
  document.addEventListener("click", function (e) {
    if (e.target && e.target.closest("#openPopup")) {
      openSignup();
    }
  });

  if (closeSignupBtn) {
    closeSignupBtn.addEventListener("click", closeSignup);
  }

  if (signupOverlay) {
    signupOverlay.addEventListener("click", closeSignup);
  }

  /* ESC CLOSE */
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeSignup();
      closeProfilePanel();
      closeBookSeat();
    }
  });

  /* =========================================
       PASSWORD TOGGLE
    ========================================= */

  if (togglePassword && passwordInput) {
    togglePassword.addEventListener("click", function () {
      const type = passwordInput.type === "password" ? "text" : "password";

      passwordInput.type = type;

      togglePassword.classList.toggle("fa-eye");
      togglePassword.classList.toggle("fa-eye-slash");
    });
  }

  /* =========================================
       PASSWORD STRENGTH
    ========================================= */

  if (passwordInput) {
    passwordInput.addEventListener("input", function () {
      const value = passwordInput.value;

      weakBar?.classList.remove("active");
      mediumBar?.classList.remove("active");
      strongBar?.classList.remove("active");

      if (!value) return;

      let strength = 0;

      if (value.length >= 6) strength++;
      if (/[A-Z]/.test(value)) strength++;
      if (/[0-9]/.test(value)) strength++;
      if (/[@$!%*?&]/.test(value)) strength++;

      if (strength <= 1) {
        weakBar?.classList.add("active");
      } else if (strength <= 3) {
        weakBar?.classList.add("active");
        mediumBar?.classList.add("active");
      } else {
        weakBar?.classList.add("active");
        mediumBar?.classList.add("active");
        strongBar?.classList.add("active");
      }
    });
  }

  /* =========================================
       SIGNUP VALIDATION
    ========================================= */

  if (signupForm) {
    signupForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const firstName = document.getElementById("firstName").value.trim();
      const lastName = document.getElementById("lastName").value.trim();

      const name = `${firstName} ${lastName}`;

      const email = signupForm
        .querySelector('input[type="email"]')
        .value.trim();

      const password = passwordInput.value;

      const emailPattern = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;

      const passwordPattern = /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{6,8}$/;

      if (!firstName || !lastName || !email || !password) {
        alert("All fields required");
        return;
      }

      if (!emailPattern.test(email)) {
        alert("Only @gmail.com allowed");
        return;
      }

      if (!passwordPattern.test(password)) {
        alert(
          "Password must contain:\n1 Uppercase\n1 Number\n1 Special Character\nLength: 6-8",
        );
        return;
      }

      let users = JSON.parse(localStorage.getItem("users")) || [];

      const emailExists = users.some((u) => u.email === email);

      if (emailExists) {
        alert("Email already registered");
        return;
      }

      /* SAVE USER ACCOUNT */
      const userData = {
        name,
        email,
        password,
      };

      users.push(userData);

      localStorage.setItem("users", JSON.stringify(users));

      /* AUTO LOGIN USER */
      localStorage.setItem(
        "currentUser",
        JSON.stringify({
          name,
          email,
        }),
      );

      /* SUCCESS MESSAGE */
      alert(`Welcome ${name}! 🎉 Your account has been created successfully.`);

      /* UPDATE NAVBAR */
      updateNavbarAuth();

      /* RESET FORM */
      signupForm.reset();

      /* CLOSE MODAL */
      closeSignup();
    });
  }

  /* =========================================
       NAVBAR AUTH
    ========================================= */

  function getCurrentUser() {
    return JSON.parse(localStorage.getItem("currentUser"));
  }

  function updateNavbarAuth() {
    const authArea = document.getElementById("authArea");

    if (!authArea) return;

    const currentUser = getCurrentUser();

    if (!currentUser) {
      authArea.innerHTML = `
        <button class="signup-btn" id="openPopup">
          Sign Up
        </button>
      `;
      return;
    }

    authArea.innerHTML = `
      <button class="user-btn" id="userProfileBtn">
        <i class="fas fa-user"></i>
        ${currentUser.name}
      </button>
    `;
  }

  /* =========================================
       PROFILE PANEL
    ========================================= */

  const profilePanel = document.getElementById("profilePanel");
  const profilePanelOverlay = document.getElementById("profilePanelOverlay");
  const closeProfilePanelBtn = document.getElementById("closeProfilePanel");
  const logoutBtn = document.getElementById("logoutBtn");

  function openProfilePanel() {
    profilePanel?.classList.add("show-panel");
    profilePanelOverlay?.classList.add("show-panel");
  }

  function closeProfilePanel() {
    profilePanel?.classList.remove("show-panel");
    profilePanelOverlay?.classList.remove("show-panel");
  }

  /* DELEGATED: handles the user profile button even after navbar re-renders */
  document.addEventListener("click", function (e) {
    if (e.target && e.target.closest("#userProfileBtn")) {
      const currentUser = getCurrentUser();
      const profileIdEl = document.getElementById("profileId");

      if (currentUser) {
        document.getElementById("profileName").innerText = currentUser.name;

        if (profileIdEl) {
          profileIdEl.innerText = currentUser.studentId
            ? `Student ID ${currentUser.studentId}`
            : "Not Enrolled Yet";
        }
      }

      openProfilePanel();
    }
  });

  if (closeProfilePanelBtn) {
    closeProfilePanelBtn.addEventListener("click", closeProfilePanel);
  }

  if (profilePanelOverlay) {
    profilePanelOverlay.addEventListener("click", closeProfilePanel);
  }

  if (logoutBtn) {
    logoutBtn.addEventListener("click", function () {
      localStorage.removeItem("currentUser");
      closeProfilePanel();
      updateNavbarAuth();
    });
  }

  /* Dashboard link in profile panel */
  const dashboardMenuItem = document.getElementById("dashboardMenuItem");
  if (dashboardMenuItem) {
    dashboardMenuItem.addEventListener("click", function () {
      const cu = getCurrentUser();
      if (cu && cu.name) {
        window.location.href = "dashboard.html";
      } else {
        alert("Please sign up or log in first to access your dashboard.");
      }
    });
  }

  /* RUN ON PAGE LOAD */
  updateNavbarAuth();

  /* =========================================
       BOOK YOUR SEAT MODAL
    ========================================= */

  const bookSeatModal = document.getElementById("bookSeatModal");
  const bookSeatOverlay = document.getElementById("bookSeatOverlay");
  const closeBookSeatBtn = document.getElementById("closeBookSeat");
  const bookSeatForm = document.getElementById("bookSeatForm");
  const bookSeatCuisineEl = document.getElementById("bookSeatCuisine");
  const bookSeatImageBadgeEl = document.getElementById("bookSeatImageBadge");
  const bookSeatImageEl = document.getElementById("bookSeatImage");
  const bookSeatShayriEl = document.getElementById("bookSeatShayri");
  const bookSeatTrainerSelect = document.getElementById("bookSeatTrainer");
  const bookSeatNameInput = document.getElementById("bookSeatName");
  const bookSeatEmailInput = document.getElementById("bookSeatEmail");
  const bookSeatPhoneInput = document.getElementById("bookSeatPhone");

  /* DATA CAPTURED (passed to Enroll Modal in Phase 2) */
  let bookingData = {
    cuisine: "",
    trainers: [],
    fast: 0,
    diploma: 0,
    name: "",
    email: "",
    phone: "",
    trainer: "",
  };

  /* OPEN */
  function openBookSeat() {
    if (bookSeatModal && bookSeatOverlay) {
      bookSeatModal.classList.add("show-modal");
      bookSeatOverlay.classList.add("show-modal");
      document.body.classList.add("modal-open");
    }
  }

  /* CLOSE */
  function closeBookSeat() {
    if (bookSeatModal && bookSeatOverlay) {
      bookSeatModal.classList.remove("show-modal");
      bookSeatOverlay.classList.remove("show-modal");
      document.body.classList.remove("modal-open");
      clearAllErrors();
    }
  }

  if (closeBookSeatBtn) {
    closeBookSeatBtn.addEventListener("click", closeBookSeat);
  }

  if (bookSeatOverlay) {
    bookSeatOverlay.addEventListener("click", closeBookSeat);
  }

  /* =========================================
       INLINE VALIDATION HELPERS
    ========================================= */

  function showError(fieldId, show) {
    const field = document.getElementById(fieldId);

    if (!field) return;

    if (show) {
      field.classList.add("has-error");
      const input = field.querySelector("input, select");

      if (input) {
        input.classList.add("shake");
        setTimeout(() => input.classList.remove("shake"), 400);
      }
    } else {
      field.classList.remove("has-error");
    }
  }

  function clearAllErrors() {
    ["fieldName", "fieldEmail", "fieldPhone", "fieldTrainer"].forEach((id) => {
      showError(id, false);
    });
  }

  /* Live clear errors on input */
  [
    [bookSeatNameInput, "fieldName"],
    [bookSeatEmailInput, "fieldEmail"],
    [bookSeatPhoneInput, "fieldPhone"],
    [bookSeatTrainerSelect, "fieldTrainer"],
  ].forEach(([el, fieldId]) => {
    if (el) {
      el.addEventListener("input", () => showError(fieldId, false));
      el.addEventListener("change", () => showError(fieldId, false));
    }
  });

  /* =========================================
       SHAYRI MAP (one per cuisine)
    ========================================= */

  const cuisineShayri = {
    "Indian Cuisine":
      "Masalon ki khusboo mein<br>chupi hai ek poori duniya —<br>yahan seekhoge woh hunar<br>jo dil ko chhu jaaye.",

    "Italian Cuisine":
      "Har pasta mein ek ehsaas hai,<br>har sauce mein ek sapna —<br>Italia ki ruh ko<br>apne haathon se jeena seekho.",

    "Chinese Cuisine":
      "Wok ki aag mein<br>chhupi hai ek kahani —<br>balance ka hunar,<br>flavours ka jadoo sikhega yahan.",

    "Continental Cuisine":
      "Fine dining ka andaz alag hota hai,<br>har plate ek painting —<br>seekho woh craft<br>jo duniya ko hairan kare.",
  };

  /* =========================================
       OPEN FROM CUISINE BUTTONS ONLY
    ========================================= */

  /* Only .cuisine-btn.enroll-trigger — NOT the General Enrollment navbar button */
  document.querySelectorAll(".cuisine-btn.enroll-trigger").forEach((btn) => {
    btn.addEventListener("click", function (e) {
      e.preventDefault();

      const course = this.dataset.course || "Course";
      const image = this.dataset.image || "";
      const layout = this.dataset.layout || "normal";
      const fast = +this.dataset.fast || 0;
      const diploma = +this.dataset.diploma || 0;
      const trainers = this.dataset.trainers
        ? this.dataset.trainers.split(",").map((t) => t.trim())
        : [];

      /* STORE */
      bookingData.cuisine = course;
      bookingData.trainers = trainers;
      bookingData.fast = fast;
      bookingData.diploma = diploma;

      /* SET CUISINE NAME */
      if (bookSeatCuisineEl) bookSeatCuisineEl.innerText = course;
      if (bookSeatImageBadgeEl) bookSeatImageBadgeEl.innerText = course;

      /* SET SHAYRI */
      if (bookSeatShayriEl) {
        bookSeatShayriEl.innerHTML =
          cuisineShayri[course] || "Seekho woh hunar jo duniya badal de.";
      }

      /* SET IMAGE */
      if (bookSeatImageEl) bookSeatImageEl.src = image;

      /* SET LAYOUT (normal = image left | reverse = image right) */
      if (bookSeatModal) {
        bookSeatModal.classList.toggle("reverse", layout === "reverse");
      }

      /* POPULATE TRAINERS */
      if (bookSeatTrainerSelect) {
        bookSeatTrainerSelect.innerHTML = "";

        trainers.forEach((trainer) => {
          const option = document.createElement("option");

          option.textContent = trainer;

          bookSeatTrainerSelect.appendChild(option);
        });
      }

      /* CLEAR FIELDS & ERRORS */
      if (bookSeatNameInput) bookSeatNameInput.value = "";
      if (bookSeatEmailInput) bookSeatEmailInput.value = "";
      if (bookSeatPhoneInput) bookSeatPhoneInput.value = "";

      clearAllErrors();
      openBookSeat();
    });
  });

  /* =========================================
       BOOK YOUR SEAT SUBMIT
    ========================================= */

  if (bookSeatForm) {
    bookSeatForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const name = bookSeatNameInput.value.trim();
      const email = bookSeatEmailInput.value.trim();
      const phone = bookSeatPhoneInput.value.trim();
      const trainer = bookSeatTrainerSelect.value;

      const emailPattern = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;

      /* Strip +91 or 91 prefix, then validate 10-digit Indian mobile */
      const rawPhone = phone.replace(/\s+/g, "");
      const strippedPhone = rawPhone.replace(/^(\+91|91)/, "");
      const phonePattern = /^[6-9]\d{9}$/;

      /* VALIDATE EACH FIELD */
      let valid = true;

      if (!name) {
        showError("fieldName", true);
        valid = false;
      }

      if (!email || !emailPattern.test(email)) {
        showError("fieldEmail", true);
        valid = false;
      }

      if (!rawPhone || !phonePattern.test(strippedPhone)) {
        showError("fieldPhone", true);
        valid = false;
      }

      if (!trainer) {
        showError("fieldTrainer", true);
        valid = false;
      }

      if (!valid) return;

      /* SAVE */
      bookingData.name = name;
      bookingData.email = email;
      bookingData.phone = "+91 " + strippedPhone;
      bookingData.trainer = trainer;

      closeBookSeat();
      bookSeatForm.reset();

      /* OPEN ENROLL MODAL */
      openEnrollModal();
    });
  }

  /* =========================================
       ENROLL MODAL SYSTEM
    ========================================= */

  const enrollModal = document.getElementById("enrollModal");
  const enrollOverlay = document.getElementById("enrollOverlay");
  const closeEnrollBtn = document.getElementById("closeEnroll");
  const enrollNextBtn = document.getElementById("enrollNextBtn");
  const enrollBackBtn = document.getElementById("enrollBackBtn");
  const enrollStepLabel = document.getElementById("enrollStepLabel");

  let enrollCurrentStep = 1;
  const ENROLL_TOTAL_STEPS = 6;

  let enrollData = {
    duration: "",
    payment: "",
    installmentCount: 3,
    method: "",
  };

  /* OPEN */
  function openEnrollModal() {
    if (enrollModal && enrollOverlay) {
      enrollCurrentStep = 1;
      enrollData = {
        duration: "",
        payment: "",
        installmentCount: 3,
        method: "",
      };

      /* Pre-fill Step 1 from bookingData */
      document.getElementById("enrollName").value = bookingData.name;
      document.getElementById("enrollEmail").value = bookingData.email;
      document.getElementById("enrollPhone").value = bookingData.phone;

      /* Clear editable fields */
      document.getElementById("enrollPassword").value = "";
      document.getElementById("enrollConfirmPassword").value = "";
      document.getElementById("enrollState").value = "";
      document.getElementById("enrollCity").value = "";
      populateCityDropdown(""); // reset city dropdown
      document.getElementById("enrollGender").value = "";

      /* Clear all errors */
      clearEnrollErrors();

      /* Reset options */
      document
        .querySelectorAll(".enroll-option-btn")
        .forEach((b) => b.classList.remove("selected"));
      document.getElementById("installmentCountWrap").style.display = "none";

      /* Show step 1 */
      showEnrollStep(1);

      enrollOverlay.classList.add("show-enroll");
      enrollModal.classList.add("show-enroll");
      document.body.classList.add("modal-open");
    }
  }

  /* CLOSE */
  function closeEnrollModal() {
    if (enrollModal && enrollOverlay) {
      enrollOverlay.classList.remove("show-enroll");
      enrollModal.classList.remove("show-enroll");
      document.body.classList.remove("modal-open");
    }
  }

  if (closeEnrollBtn) {
    closeEnrollBtn.addEventListener("click", closeEnrollModal);
  }

  if (enrollOverlay) {
    enrollOverlay.addEventListener("click", closeEnrollModal);
  }

  /* SHOW STEP */
  function showEnrollStep(step) {
    /* Hide all panels */
    document
      .querySelectorAll(".enroll-panel")
      .forEach((p) => p.classList.remove("active"));
    document.getElementById("enrollStep" + step).classList.add("active");

    /* Update step indicators */
    document.querySelectorAll(".enroll-step").forEach((el, i) => {
      const s = i + 1;
      el.classList.remove("active", "done");
      if (s < step) el.classList.add("done");
      if (s === step) el.classList.add("active");
    });

    /* Update step lines */
    document.querySelectorAll(".enroll-step-line").forEach((line, i) => {
      line.classList.toggle("done", i < step - 1);
    });

    /* Update label */
    if (enrollStepLabel)
      enrollStepLabel.textContent = `Step ${step} of ${ENROLL_TOTAL_STEPS}`;

    /* Update Next button */
    if (enrollNextBtn) {
      enrollNextBtn.textContent =
        step === ENROLL_TOTAL_STEPS ? "Submit" : "Next →";
      enrollNextBtn.className =
        step === ENROLL_TOTAL_STEPS
          ? "enroll-next-btn submit-btn"
          : "enroll-next-btn";
    }

    /* Back btn */
    if (enrollBackBtn)
      enrollBackBtn.style.visibility = step === 1 ? "hidden" : "visible";

    /* Step 2: populate summary */
    if (step === 2) {
      document.getElementById("summaryName").textContent = bookingData.name;
      document.getElementById("summaryCuisine").textContent =
        bookingData.cuisine;
      document.getElementById("summaryTrainer").textContent =
        bookingData.trainer;
    }

    /* Step 3: show fees */
    if (step === 3) {
      document.getElementById("priceFast").textContent =
        "₹" + Number(bookingData.fast).toLocaleString("en-IN");
      document.getElementById("priceDiploma").textContent =
        "₹" + Number(bookingData.diploma).toLocaleString("en-IN");
    }

    /* Step 6: generate bill */
    if (step === 6) generateEnrollBill();

    enrollCurrentStep = step;
  }

  /* CLEAR ERRORS */
  function clearEnrollErrors() {
    document
      .querySelectorAll(".enroll-error")
      .forEach((e) => (e.textContent = ""));
  }

  /* NEXT */
  window.enrollNext = function () {
    clearEnrollErrors();
    let valid = true;

    if (enrollCurrentStep === 1) {
      const password = document.getElementById("enrollPassword").value;
      const confirm = document.getElementById("enrollConfirmPassword").value;
      const state = document.getElementById("enrollState").value;
      const city = document.getElementById("enrollCity").value;
      const gender = document.getElementById("enrollGender").value;
      const passPattern = /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{6,8}$/;

      if (!passPattern.test(password)) {
        document.getElementById("errPassword").textContent =
          "Min 6 chars, 1 uppercase, 1 number, 1 special char";
        valid = false;
      }
      if (password !== confirm) {
        document.getElementById("errConfirmPassword").textContent =
          "Passwords do not match";
        valid = false;
      }
      if (!state) {
        document.getElementById("errState").textContent =
          "Please select your state";
        valid = false;
      }
      if (!city) {
        document.getElementById("errCity").textContent =
          "Please select your city";
        valid = false;
      }
      if (!gender) {
        document.getElementById("errGender").textContent =
          "Please select gender";
        valid = false;
      }
    }

    if (enrollCurrentStep === 3 && !enrollData.duration) {
      document.getElementById("errDuration").textContent =
        "Please select a course duration";
      valid = false;
    }

    if (enrollCurrentStep === 4 && !enrollData.payment) {
      document.getElementById("errPayment").textContent =
        "Please select a payment plan";
      valid = false;
    }

    if (enrollCurrentStep === 5 && !enrollData.method) {
      document.getElementById("errMethod").textContent =
        "Please select a payment method";
      valid = false;
    }

    if (!valid) return;

    if (enrollCurrentStep === ENROLL_TOTAL_STEPS) {
      closeEnrollModal();
      return;
    }

    showEnrollStep(enrollCurrentStep + 1);
  };

  /* PREV */
  window.enrollPrev = function () {
    if (enrollCurrentStep > 1) showEnrollStep(enrollCurrentStep - 1);
  };

  /* SELECT DURATION */
  window.selectDuration = function (type) {
    enrollData.duration = type;
    document
      .getElementById("btnFastTrack")
      .classList.toggle("selected", type === "fast");
    document
      .getElementById("btnDiploma")
      .classList.toggle("selected", type === "diploma");
    document.getElementById("errDuration").textContent = "";
  };

  /* SELECT PAYMENT PLAN */
  window.selectPayment = function (type) {
    enrollData.payment = type;
    ["btnOnetime", "btn5050", "btnInstallment"].forEach((id) =>
      document.getElementById(id).classList.remove("selected"),
    );
    const map = {
      onetime: "btnOnetime",
      5050: "btn5050",
      installment: "btnInstallment",
    };
    document.getElementById(map[type])?.classList.add("selected");
    document.getElementById("installmentCountWrap").style.display =
      type === "installment" ? "block" : "none";
    document.getElementById("errPayment").textContent = "";
  };

  document
    .getElementById("installmentCount")
    ?.addEventListener("change", function () {
      enrollData.installmentCount = +this.value;
    });

  /* SELECT METHOD */
  window.selectMethod = function (type) {
    enrollData.method = type;
    ["btnUPI", "btnCard", "btnCash"].forEach((id) =>
      document.getElementById(id).classList.remove("selected"),
    );
    const map = { upi: "btnUPI", card: "btnCard", cash: "btnCash" };
    document.getElementById(map[type])?.classList.add("selected");
    document.getElementById("errMethod").textContent = "";
  };

  /* =========================================
       GENERATE STUDENT ID
    ========================================= */

  function generateStudentId() {
    return "RCA" + Math.floor(1000 + Math.random() * 9000);
  }

  function saveStudentId(email, name) {
    let users = JSON.parse(localStorage.getItem("users")) || [];
    let user = users.find((u) => u.email === email);
    let studentId;

    if (user) {
      studentId = user.studentId || generateStudentId();
      user.studentId = studentId;
    } else {
      studentId = generateStudentId();
      users.push({ name, email, studentId });
    }

    localStorage.setItem("users", JSON.stringify(users));

    const currentUser = getCurrentUser();
    if (currentUser && currentUser.email === email) {
      currentUser.studentId = studentId;
      localStorage.setItem("currentUser", JSON.stringify(currentUser));
      const profileIdEl = document.getElementById("profileId");
      if (profileIdEl) profileIdEl.innerText = "Student ID " + studentId;
    }

    return studentId;
  }

  /* =========================================
       GENERATE BILL (Step 6)
    ========================================= */

  function generateEnrollBill() {
    const baseFee =
      enrollData.duration === "fast" ? bookingData.fast : bookingData.diploma;
    const gst = Math.round(baseFee * 0.18);
    const total = baseFee + gst;
    const studentId = saveStudentId(bookingData.email, bookingData.name);

    const city = document.getElementById("enrollCity").value.trim();
    const state = document.getElementById("enrollState").value.trim();
    const gender = document.getElementById("enrollGender").value;

    /* Installment breakdown */
    let paymentDetail = "";
    if (enrollData.payment === "onetime") {
      paymentDetail = "Full Payment - Rs. " + total.toLocaleString("en-IN");
    } else if (enrollData.payment === "5050") {
      const half = Math.round(total / 2);
      paymentDetail = "50-50 - 2 x Rs. " + half.toLocaleString("en-IN");
    } else {
      const n = enrollData.installmentCount;
      const inst = Math.round(total / n);
      paymentDetail =
        n + " Installments - Rs. " + inst.toLocaleString("en-IN") + " each";
    }

    const durationLabel =
      enrollData.duration === "fast"
        ? "Fast Track (6 Months)"
        : "Diploma (1 Year)";
    const methodLabel = { upi: "UPI", card: "Card", cash: "Cash" }[
      enrollData.method
    ];

    /* Store for PDF */
    window._enrollBillData = {
      studentId,
      baseFee,
      gst,
      total,
      paymentDetail,
      durationLabel,
      methodLabel,
      city,
      state,
      gender,
    };

    /* ── Save enrollment to localStorage for dashboard ── */
    const enrollmentRecord = {
      studentId,
      name: bookingData.name,
      email: bookingData.email,
      phone: bookingData.phone,
      cuisine: bookingData.cuisine,
      trainer: bookingData.trainer,
      duration: durationLabel,
      city,
      state,
      gender,
      enrollDate: new Date().toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
      progress: 0,
      paymentPlan: paymentDetail,
      paymentMethod: methodLabel,
      totalFee: total,
    };

    /* Save to currentUser */
    const cu = JSON.parse(localStorage.getItem("currentUser") || "{}");
    cu.studentId = studentId;
    cu.enrollment = enrollmentRecord;
    localStorage.setItem("currentUser", JSON.stringify(cu));

    /* Also save in enrolledCourses list */
    let enrolledCourses = JSON.parse(
      localStorage.getItem("enrolledCourses") || "[]",
    );
    const already = enrolledCourses.findIndex(
      (c) => c.cuisine === bookingData.cuisine && c.email === bookingData.email,
    );
    if (already === -1) enrolledCourses.push(enrollmentRecord);
    else enrolledCourses[already] = enrollmentRecord;
    localStorage.setItem("enrolledCourses", JSON.stringify(enrolledCourses));

    document.getElementById("enrollBillBox").innerHTML = `
      <div class="enroll-bill">
        <div class="enroll-bill-header">
          <h3>🎓 Admission Receipt</h3>
          <span class="enroll-student-id">Student ID: ${studentId}</span>
        </div>

        <div class="enroll-bill-section">
          <div class="enroll-bill-section-title">Personal Details</div>
          <div class="enroll-bill-row"><span>Name</span><span>${bookingData.name}</span></div>
          <div class="enroll-bill-row"><span>Email</span><span>${bookingData.email}</span></div>
          <div class="enroll-bill-row"><span>Phone</span><span>${bookingData.phone}</span></div>
          <div class="enroll-bill-row"><span>City / State</span><span>${city}, ${state}</span></div>
          <div class="enroll-bill-row"><span>Gender</span><span>${gender}</span></div>
        </div>

        <div class="enroll-bill-section">
          <div class="enroll-bill-section-title">Course Details</div>
          <div class="enroll-bill-row"><span>Cuisine</span><span>${bookingData.cuisine}</span></div>
          <div class="enroll-bill-row"><span>Trainer</span><span>${bookingData.trainer}</span></div>
          <div class="enroll-bill-row"><span>Duration</span><span>${durationLabel}</span></div>
        </div>

        <div class="enroll-bill-section">
          <div class="enroll-bill-section-title">Payment Details</div>
          <div class="enroll-bill-row"><span>Base Fee</span><span>₹${baseFee.toLocaleString("en-IN")}</span></div>
          <div class="enroll-bill-row"><span>GST (18%)</span><span>₹${gst.toLocaleString("en-IN")}</span></div>
          <div class="enroll-bill-divider"></div>
          <div class="enroll-bill-total">
            <span>Total Amount</span>
            <span>₹${total.toLocaleString("en-IN")}</span>
          </div>
          <div class="enroll-bill-row"><span>Plan</span><span>${paymentDetail}</span></div>
          <div class="enroll-bill-row"><span>Method</span><span>${methodLabel}</span></div>
        </div>

        <div class="enroll-bill-success">🎉 Admission Successfully Reserved!</div>

        <div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:4px;">
          <button class="enroll-pdf-btn" onclick="downloadEnrollPDF()">
            ⬇ Download Receipt as PDF
          </button>
          <button class="enroll-pdf-btn" onclick="window.location.href='dashboard.html'" style="background:linear-gradient(135deg,#1F6F5F,#13293D);">
            🎓 Go to My Dashboard
          </button>
        </div>
      </div>
    `;
  }

  /* =========================================
       PDF DOWNLOAD (jsPDF)
    ========================================= */

  window.downloadEnrollPDF = function () {
    const { jsPDF } = window.jspdf;
    const d = window._enrollBillData;

    /* ── Build a hidden styled HTML receipt ── */
    const receiptEl = document.createElement("div");
    receiptEl.id = "pdfReceiptRender";
    receiptEl.style.cssText = `
      position: fixed; left: -9999px; top: 0;
      width: 794px; background: #fff;
      font-family: 'Poppins', sans-serif;
      overflow: hidden;
    `;

    receiptEl.innerHTML = `
      <div style="
        background: linear-gradient(135deg, #0d1b4b 0%, #1B2758 60%, #215B63 100%);
        padding: 36px 40px 28px;
        position: relative;
        overflow: hidden;
      ">
        <!-- Background circles -->
        <div style="position:absolute;width:260px;height:260px;border-radius:50%;background:rgba(255,255,255,0.04);top:-80px;right:-60px;"></div>
        <div style="position:absolute;width:180px;height:180px;border-radius:50%;background:rgba(199,154,18,0.1);bottom:-60px;left:40px;"></div>

        <!-- Top row -->
        <div style="display:flex;justify-content:space-between;align-items:flex-start;">
          <div>
            <div style="font-size:11px;letter-spacing:3px;color:#C79A12;font-weight:700;margin-bottom:6px;">ROYAL CULINARY ACADEMY</div>
            <div style="font-size:28px;font-weight:800;color:#fff;letter-spacing:1px;line-height:1.1;">Admission<br>Receipt</div>
            <div style="margin-top:10px;font-size:12px;color:rgba(255,255,255,0.55);letter-spacing:0.5px;">EST. 2024 &nbsp;|&nbsp; Professional Culinary Training</div>
          </div>
          <div style="text-align:center;">
            <div style="
              background: linear-gradient(135deg, #C79A12, #F7DD7D);
              border-radius: 16px;
              padding: 14px 24px;
              box-shadow: 0 8px 24px rgba(199,154,18,0.4);
            ">
              <div style="font-size:10px;font-weight:700;color:#1B2758;letter-spacing:2px;">STUDENT ID</div>
              <div style="font-size:22px;font-weight:800;color:#1B2758;margin-top:4px;">${d.studentId}</div>
            </div>
            <div style="margin-top:10px;font-size:11px;color:rgba(255,255,255,0.5);">
              📅 ${new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}
            </div>
          </div>
        </div>
      </div>

      <!-- Gold divider -->
      <div style="height:4px;background:linear-gradient(90deg,#C79A12,#F7DD7D,#35858E,#72BAA9);"></div>

      <!-- Body -->
      <div style="background:#F8FAFC;padding:28px 40px 32px;">

        <!-- PERSONAL DETAILS -->
        <div style="margin-bottom:24px;">
          <div style="
            display:flex;align-items:center;gap:10px;
            margin-bottom:14px;padding-bottom:8px;
            border-bottom:2px solid #E2E8F0;
          ">
            <span style="font-size:18px;">👤</span>
            <span style="font-size:11px;font-weight:700;letter-spacing:2px;color:#35858E;text-transform:uppercase;">Personal Details</span>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
            ${infoCard("Full Name", bookingData.name)}
            ${infoCard("Email", bookingData.email)}
            ${infoCard("Phone", bookingData.phone)}
            ${infoCard("City / State", d.city + ", " + d.state)}
            ${infoCard("Gender", d.gender)}
          </div>
        </div>

        <!-- COURSE DETAILS -->
        <div style="margin-bottom:24px;">
          <div style="
            display:flex;align-items:center;gap:10px;
            margin-bottom:14px;padding-bottom:8px;
            border-bottom:2px solid #E2E8F0;
          ">
            <span style="font-size:18px;">🍽️</span>
            <span style="font-size:11px;font-weight:700;letter-spacing:2px;color:#35858E;text-transform:uppercase;">Course Details</span>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px;">
            ${infoCard("Cuisine", bookingData.cuisine)}
            ${infoCard("Trainer", bookingData.trainer)}
            ${infoCard("Duration", d.durationLabel)}
          </div>
        </div>

        <!-- PAYMENT DETAILS -->
        <div style="margin-bottom:24px;">
          <div style="
            display:flex;align-items:center;gap:10px;
            margin-bottom:14px;padding-bottom:8px;
            border-bottom:2px solid #E2E8F0;
          ">
            <span style="font-size:18px;">💳</span>
            <span style="font-size:11px;font-weight:700;letter-spacing:2px;color:#35858E;text-transform:uppercase;">Payment Details</span>
          </div>

          <!-- Fee rows -->
          <div style="background:#fff;border-radius:14px;overflow:hidden;border:1px solid #E2E8F0;margin-bottom:14px;">
            ${feeRow("Base Fee", "Rs. " + d.baseFee.toLocaleString("en-IN"), false)}
            ${feeRow("GST (18%)", "Rs. " + d.gst.toLocaleString("en-IN"), false)}
            <!-- Total -->
            <div style="
              display:flex;justify-content:space-between;align-items:center;
              padding:16px 20px;
              background:linear-gradient(135deg,#1B2758,#215B63);
            ">
              <span style="font-size:13px;font-weight:700;color:rgba(255,255,255,0.85);">Total Amount</span>
              <span style="font-size:22px;font-weight:800;color:#F7DD7D;">Rs. ${d.total.toLocaleString("en-IN")}</span>
            </div>
          </div>

          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
            ${infoCard("Payment Plan", d.paymentDetail)}
            ${infoCard("Payment Method", d.methodLabel)}
          </div>
        </div>

        <!-- SUCCESS BANNER -->
        <div style="
          background:linear-gradient(135deg,#AAFFC7,#64f58d);
          border-radius:16px;
          padding:18px 24px;
          display:flex;
          align-items:center;
          gap:14px;
          margin-bottom:20px;
          box-shadow:0 6px 20px rgba(100,245,141,0.3);
        ">
          <span style="font-size:28px;">🎉</span>
          <div>
            <div style="font-size:14px;font-weight:800;color:#124170;">Admission Successfully Reserved!</div>
            <div style="font-size:11px;color:#215B63;margin-top:2px;">Welcome to Royal Culinary Academy. Your journey begins here.</div>
          </div>
        </div>

        <!-- Footer note -->
        <div style="
          text-align:center;font-size:10px;color:#94A3B8;
          padding-top:16px;border-top:1px solid #E2E8F0;
          line-height:1.7;
        ">
          This is a computer-generated receipt. Please retain it for your records.<br>
          For queries: <strong style="color:#35858E;">admissions@royalculinaryacademy.com</strong>
        </div>
      </div>

      <!-- Bottom footer band -->
      <div style="
        background:linear-gradient(135deg,#0d1b4b,#1B2758);
        padding:14px 40px;
        display:flex;justify-content:space-between;align-items:center;
      ">
        <span style="font-size:10px;color:rgba(255,255,255,0.55);">Royal Culinary Academy &nbsp;|&nbsp; EST. 2024</span>
        <span style="font-size:10px;color:rgba(255,255,255,0.55);">www.royalculinaryacademy.com</span>
      </div>
    `;

    function infoCard(label, value) {
      return `
        <div style="
          background:#fff;border-radius:12px;
          padding:12px 16px;
          border:1px solid #E2E8F0;
        ">
          <div style="font-size:10px;font-weight:600;color:#94A3B8;letter-spacing:0.5px;margin-bottom:4px;text-transform:uppercase;">${label}</div>
          <div style="font-size:13px;font-weight:700;color:#1B2758;">${value}</div>
        </div>
      `;
    }

    function feeRow(label, value, isLast) {
      return `
        <div style="
          display:flex;justify-content:space-between;align-items:center;
          padding:12px 20px;
          border-bottom:${isLast ? "none" : "1px solid #F1F5F9"};
        ">
          <span style="font-size:13px;color:#64748B;">${label}</span>
          <span style="font-size:13px;font-weight:700;color:#1B2758;">${value}</span>
        </div>
      `;
    }

    document.body.appendChild(receiptEl);

    /* ── Render to canvas then PDF ── */
    html2canvas(receiptEl, {
      scale: 2,
      useCORS: true,
      allowTaint: true,
      backgroundColor: "#ffffff",
      logging: false,
    })
      .then((canvas) => {
        document.body.removeChild(receiptEl);

        const imgData = canvas.toDataURL("image/jpeg", 1.0);
        const pdf = new jsPDF({
          unit: "px",
          format: [canvas.width / 2, canvas.height / 2],
        });
        pdf.addImage(
          imgData,
          "JPEG",
          0,
          0,
          canvas.width / 2,
          canvas.height / 2,
        );
        pdf.save("RCA_Receipt_" + d.studentId + ".pdf");
      })
      .catch((err) => {
        document.body.removeChild(receiptEl);
        console.error("PDF generation failed:", err);
        alert("Could not generate PDF. Please try again.");
      });
  };

  /* =========================================
       STATE → CITY DATA & DYNAMIC DROPDOWN
    ========================================= */

  const stateCityData = {
    "Andhra Pradesh": [
      "Visakhapatnam",
      "Vijayawada",
      "Guntur",
      "Nellore",
      "Kurnool",
      "Tirupati",
      "Kakinada",
      "Rajahmundry",
      "Kadapa",
      "Anantapur",
    ],
    "Arunachal Pradesh": [
      "Itanagar",
      "Naharlagun",
      "Tawang",
      "Pasighat",
      "Ziro",
      "Bomdila",
      "Tezu",
      "Along",
      "Roing",
      "Khonsa",
    ],
    Assam: [
      "Guwahati",
      "Silchar",
      "Dibrugarh",
      "Jorhat",
      "Nagaon",
      "Tinsukia",
      "Tezpur",
      "Bongaigaon",
      "Dhubri",
      "Karimganj",
    ],
    Bihar: [
      "Patna",
      "Gaya",
      "Bhagalpur",
      "Muzaffarpur",
      "Purnia",
      "Darbhanga",
      "Bihar Sharif",
      "Arrah",
      "Begusarai",
      "Katihar",
    ],
    Chhattisgarh: [
      "Raipur",
      "Bhilai",
      "Bilaspur",
      "Korba",
      "Durg",
      "Rajnandgaon",
      "Jagdalpur",
      "Raigarh",
      "Ambikapur",
      "Dhamtari",
    ],
    Goa: [
      "Panaji",
      "Margao",
      "Vasco da Gama",
      "Mapusa",
      "Ponda",
      "Bicholim",
      "Curchorem",
      "Sanquelim",
      "Canacona",
      "Quepem",
    ],
    Gujarat: [
      "Ahmedabad",
      "Surat",
      "Vadodara",
      "Rajkot",
      "Bhavnagar",
      "Jamnagar",
      "Gandhinagar",
      "Junagadh",
      "Anand",
      "Nadiad",
    ],
    Haryana: [
      "Faridabad",
      "Gurgaon",
      "Panipat",
      "Ambala",
      "Yamunanagar",
      "Rohtak",
      "Hisar",
      "Karnal",
      "Sonipat",
      "Panchkula",
    ],
    "Himachal Pradesh": [
      "Shimla",
      "Dharamshala",
      "Solan",
      "Mandi",
      "Kullu",
      "Hamirpur",
      "Una",
      "Nahan",
      "Palampur",
      "Chamba",
    ],
    Jharkhand: [
      "Ranchi",
      "Jamshedpur",
      "Dhanbad",
      "Bokaro",
      "Hazaribagh",
      "Giridih",
      "Deoghar",
      "Dumka",
      "Phusro",
      "Chirkunda",
    ],
    Karnataka: [
      "Bengaluru",
      "Mysuru",
      "Mangaluru",
      "Hubballi",
      "Belagavi",
      "Kalaburagi",
      "Ballari",
      "Vijayapura",
      "Shivamogga",
      "Tumakuru",
    ],
    Kerala: [
      "Thiruvananthapuram",
      "Kochi",
      "Kozhikode",
      "Thrissur",
      "Kollam",
      "Palakkad",
      "Alappuzha",
      "Malappuram",
      "Kannur",
      "Kasaragod",
    ],
    "Madhya Pradesh": [
      "Bhopal",
      "Indore",
      "Jabalpur",
      "Gwalior",
      "Ujjain",
      "Sagar",
      "Dewas",
      "Satna",
      "Ratlam",
      "Rewa",
    ],
    Maharashtra: [
      "Mumbai",
      "Pune",
      "Nagpur",
      "Nashik",
      "Aurangabad",
      "Solapur",
      "Thane",
      "Kolhapur",
      "Amravati",
      "Nanded",
    ],
    Manipur: [
      "Imphal",
      "Thoubal",
      "Bishnupur",
      "Churachandpur",
      "Senapati",
      "Ukhrul",
      "Chandel",
      "Jiribam",
      "Kakching",
      "Moreh",
    ],
    Meghalaya: [
      "Shillong",
      "Tura",
      "Jowai",
      "Nongstoin",
      "Baghmara",
      "Williamnagar",
      "Mairang",
      "Cherrapunji",
      "Nongpoh",
      "Resubelpara",
    ],
    Mizoram: [
      "Aizawl",
      "Lunglei",
      "Champhai",
      "Kolasib",
      "Serchhip",
      "Lawngtlai",
      "Mamit",
      "Saiha",
      "Khawzawl",
      "Hnahthial",
    ],
    Nagaland: [
      "Kohima",
      "Dimapur",
      "Mokokchung",
      "Tuensang",
      "Wokha",
      "Mon",
      "Zunheboto",
      "Phek",
      "Kiphire",
      "Longleng",
    ],
    Odisha: [
      "Bhubaneswar",
      "Cuttack",
      "Rourkela",
      "Berhampur",
      "Sambalpur",
      "Puri",
      "Balasore",
      "Bhadrak",
      "Baripada",
      "Jharsuguda",
    ],
    Punjab: [
      "Ludhiana",
      "Amritsar",
      "Jalandhar",
      "Patiala",
      "Bathinda",
      "Mohali",
      "Pathankot",
      "Hoshiarpur",
      "Batala",
      "Moga",
    ],
    Rajasthan: [
      "Jaipur",
      "Jodhpur",
      "Udaipur",
      "Kota",
      "Ajmer",
      "Bikaner",
      "Alwar",
      "Bharatpur",
      "Sikar",
      "Pali",
    ],
    Sikkim: [
      "Gangtok",
      "Namchi",
      "Gyalshing",
      "Mangan",
      "Rangpo",
      "Jorethang",
      "Nayabazar",
      "Ravangla",
      "Singtam",
      "Yuksom",
    ],
    "Tamil Nadu": [
      "Chennai",
      "Coimbatore",
      "Madurai",
      "Tiruchirappalli",
      "Salem",
      "Tirunelveli",
      "Tiruppur",
      "Vellore",
      "Erode",
      "Thoothukkudi",
    ],
    Telangana: [
      "Hyderabad",
      "Warangal",
      "Nizamabad",
      "Karimnagar",
      "Ramagundam",
      "Khammam",
      "Mahbubnagar",
      "Nalgonda",
      "Adilabad",
      "Suryapet",
    ],
    Tripura: [
      "Agartala",
      "Dharmanagar",
      "Udaipur",
      "Kailasahar",
      "Belonia",
      "Khowai",
      "Ambassa",
      "Sonamura",
      "Sabroom",
      "Melaghar",
    ],
    "Uttar Pradesh": [
      "Lucknow",
      "Kanpur",
      "Ghaziabad",
      "Agra",
      "Varanasi",
      "Meerut",
      "Allahabad",
      "Bareilly",
      "Aligarh",
      "Moradabad",
    ],
    Uttarakhand: [
      "Dehradun",
      "Haridwar",
      "Roorkee",
      "Haldwani",
      "Rudrapur",
      "Kashipur",
      "Rishikesh",
      "Pithoragarh",
      "Ramnagar",
      "Mussoorie",
    ],
    "West Bengal": [
      "Kolkata",
      "Asansol",
      "Siliguri",
      "Durgapur",
      "Bardhaman",
      "Malda",
      "Baharampur",
      "Habra",
      "Kharagpur",
      "Shantipur",
    ],
    Delhi: [
      "New Delhi",
      "Dwarka",
      "Rohini",
      "Janakpuri",
      "Lajpat Nagar",
      "Saket",
      "Karol Bagh",
      "Pitampura",
      "Shahdara",
      "Vasant Kunj",
    ],
    "Jammu & Kashmir": [
      "Srinagar",
      "Jammu",
      "Anantnag",
      "Sopore",
      "Baramulla",
      "Kathua",
      "Udhampur",
      "Punch",
      "Rajouri",
      "Leh",
    ],
    Ladakh: [
      "Leh",
      "Kargil",
      "Padum",
      "Nubra",
      "Zanskar",
      "Diskit",
      "Khalsi",
      "Nyoma",
      "Turtuk",
      "Dras",
    ],
    Chandigarh: [
      "Chandigarh",
      "Mohali",
      "Panchkula",
      "Zirakpur",
      "Kharar",
      "Derabassi",
      "Mullanpur",
      "Dera Bassi",
      "Banur",
      "Fatehgarh Sahib",
    ],
    Puducherry: [
      "Puducherry",
      "Karaikal",
      "Mahe",
      "Yanam",
      "Ozhukarai",
      "Villianur",
      "Ariyankuppam",
      "Nettapakkam",
      "Mannadipet",
      "Bahour",
    ],
    "Andaman & Nicobar": [
      "Port Blair",
      "Diglipur",
      "Rangat",
      "Mayabunder",
      "Campbell Bay",
      "Car Nicobar",
      "Havelock",
      "Baratang",
      "Neil Island",
      "Little Andaman",
    ],
    "Dadra & Nagar Haveli": [
      "Silvassa",
      "Amli",
      "Khanvel",
      "Naroli",
      "Sayli",
      "Rakholi",
      "Dapada",
      "Dudhani",
      "Athal",
      "Vasona",
    ],
    "Daman & Diu": [
      "Daman",
      "Diu",
      "Moti Daman",
      "Nani Daman",
      "Kadaiya",
      "Ringanwada",
      "Bhimpore",
      "Kachigam",
      "Fudam",
      "Vanakbara",
    ],
    Lakshadweep: [
      "Kavaratti",
      "Agatti",
      "Amini",
      "Androth",
      "Kadmat",
      "Kalpeni",
      "Minicoy",
      "Chetlat",
      "Kiltan",
      "Bitra",
    ],
  };

  function populateStateDropdown() {
    const stateEl = document.getElementById("enrollState");
    if (!stateEl) return;
    stateEl.innerHTML = '<option value="">Select State</option>';
    Object.keys(stateCityData)
      .sort()
      .forEach((state) => {
        const opt = document.createElement("option");
        opt.value = state;
        opt.textContent = state;
        stateEl.appendChild(opt);
      });
  }

  function populateCityDropdown(selectedState) {
    const cityEl = document.getElementById("enrollCity");
    if (!cityEl) return;
    cityEl.innerHTML = '<option value="">Select City</option>';
    cityEl.disabled = !selectedState;
    if (selectedState && stateCityData[selectedState]) {
      stateCityData[selectedState].forEach((city) => {
        const opt = document.createElement("option");
        opt.value = city;
        opt.textContent = city;
        cityEl.appendChild(opt);
      });
    }
  }

  /* Init state dropdown on page load */
  populateStateDropdown();
  populateCityDropdown("");

  /* On state change, update city */
  document
    .getElementById("enrollState")
    ?.addEventListener("change", function () {
      populateCityDropdown(this.value);
      document.getElementById("errState").textContent = "";
      document.getElementById("errCity").textContent = "";
    });

  document
    .getElementById("enrollCity")
    ?.addEventListener("change", function () {
      document.getElementById("errCity").textContent = "";
    });
});

/*→      start of string
(?=.*[A-Z]) →     must contain at least one uppercase letter
(?=.*\d) →    must contain at least one number (0–9)
(?=.*[@$!%*?&]) →     must contain at least one special character from this set
.{6,8} →         total length must be between 6 and 8 characters
$ →               end of string 
*/

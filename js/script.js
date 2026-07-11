document.addEventListener("DOMContentLoaded", function () {

    /* =====================================
       CUISINE CARD SCROLL REVEAL
    ===================================== */
    const cards = document.querySelectorAll(".cuisine-card");

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("show-card");
            }
        });
    }, {
        threshold: 0.18
    });

    cards.forEach(function (card) {
        observer.observe(card);
    });


    /* =====================================
       FINAL CTA POLL SECTION
    ===================================== */
    const pollButtons = document.querySelectorAll(".poll-options button");
    const pollBox = document.querySelector(".cta-poll-box");

    if (pollButtons.length > 0 && pollBox) {

        const resultMsg = document.createElement("p");
        resultMsg.classList.add("poll-result");
        pollBox.appendChild(resultMsg);

        let pollTimer;

        pollButtons.forEach(function (button) {

            button.addEventListener("click", function () {

                // remove old active button
                pollButtons.forEach(function (btn) {
                    btn.classList.remove("active");
                });

                // active current button
                this.classList.add("active");

                // thank you message
                resultMsg.innerHTML =
                    "Thanks for sharing your feedback ❤️";

                // scroll CTA buttons
                const ctaBtns =
                    document.querySelector(".cta-buttons");

                if (ctaBtns) {
                    setTimeout(function () {
                        ctaBtns.scrollIntoView({
                            behavior: "smooth",
                            block: "center"
                        });
                    }, 300);
                }

                // clear previous timer
                clearTimeout(pollTimer);

                // reset after 3 sec
                pollTimer = setTimeout(function () {

                    pollButtons.forEach(function (btn) {
                        btn.classList.remove("active");
                    });

                    resultMsg.innerHTML = "";

                }, 3000);

            });

        });
    }


    /* =====================================
       MOBILE HAMBURGER MENU
    ===================================== */
    const menuToggle = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", function () {
            navLinks.classList.toggle("active");
        });

        // close menu after clicking nav link
        document.querySelectorAll(".nav-links a").forEach(function(link) {
            link.addEventListener("click", function () {
                navLinks.classList.remove("active");
            });
        });
    }

});


/* =====================================
   TRAINER POPUP OPEN
===================================== */
function openTrainer(id) {

    closeAllTrainer();

    const popup = document.getElementById(id);
    const overlay = document.getElementById("trainerOverlay");

    if (popup) {
        popup.classList.add("show-trainer");
    }

    if (overlay) {
        overlay.classList.add("show-overlay");
    }

    document.body.style.overflow = "hidden";
}


/* =====================================
   CLOSE SINGLE TRAINER
===================================== */
function closeTrainer(id) {

    const popup = document.getElementById(id);
    const overlay = document.getElementById("trainerOverlay");

    if (popup) {
        popup.classList.remove("show-trainer");
    }

    if (overlay) {
        overlay.classList.remove("show-overlay");
    }

    document.body.style.overflow = "auto";
}


/* =====================================
   CLOSE ALL TRAINER POPUPS
===================================== */
function closeAllTrainer() {

    const popups = document.querySelectorAll(".trainer-canvas");
    const overlay = document.getElementById("trainerOverlay");

    popups.forEach(function (item) {
        item.classList.remove("show-trainer");
    });

    if (overlay) {
        overlay.classList.remove("show-overlay");
    }

    document.body.style.overflow = "auto";
}


/* =====================================
   ESC KEY CLOSE
===================================== */
document.addEventListener("keydown", function (e) {

    if (e.key === "Escape") {
        closeAllTrainer();
    }

});


/* =====================================
   CLICK OUTSIDE CLOSE
===================================== */
document.addEventListener("click", function (e) {

    if (e.target.id === "trainerOverlay") {
        closeAllTrainer();
    }

});
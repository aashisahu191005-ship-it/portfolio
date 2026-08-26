/* =========================================
   CERTIFICATES PAGE
========================================= */

document.addEventListener("DOMContentLoaded", () => {


    /* =========================================
       ACTIVE NAVIGATION
    ========================================== */

    const currentPage =
        window.location.pathname.split("/").pop()
        || "certificates.html";

    const navLinks =
        document.querySelectorAll(".nav-link");

    navLinks.forEach((link) => {

        const href =
            link.getAttribute("href");

        if (!href) {
            return;
        }

        const linkPage =
            href.split("/").pop();

        if (linkPage === currentPage) {

            link.classList.add("active");

        } else {

            link.classList.remove("active");

        }

    });


    /* =========================================
       CERTIFICATE CARD ANIMATION
    ========================================== */

    const cards =
        document.querySelectorAll(".certificate-card");

    if (cards.length > 0) {

        const cardObserver =
            new IntersectionObserver(
                (entries, observer) => {

                    entries.forEach((entry) => {

                        if (
                            entry.isIntersecting
                        ) {

                            entry.target.classList.add(
                                "show"
                            );

                            observer.unobserve(
                                entry.target
                            );
                        }

                    });

                },
                {
                    threshold: 0.12
                }
            );


        cards.forEach((card, index) => {

            card.style.transitionDelay =
                `${index * 0.12}s`;

            cardObserver.observe(card);

        });

    }


    /* =========================================
       RESUME BUTTON FEEDBACK
    ========================================== */

    const buttons =
        document.querySelectorAll(".btn");

    buttons.forEach((button) => {

        button.addEventListener(
            "click",
            () => {

                button.style.transform =
                    "translateY(-1px)";

                setTimeout(() => {

                    button.style.transform = "";

                }, 150);

            }
        );

    });


    /* =========================================
       CERTIFICATE BUTTONS
    ========================================== */

    const certificateButtons =
        document.querySelectorAll(
            ".certificate-button"
        );

    certificateButtons.forEach((button) => {

        button.addEventListener(
            "click",
            () => {

                button.style.transform =
                    "translateY(-1px)";

                setTimeout(() => {

                    button.style.transform = "";

                }, 150);

            }
        );

    });

});
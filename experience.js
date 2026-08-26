document.addEventListener("DOMContentLoaded", () => {

    /* =========================================
       ACTIVE NAVIGATION
    ========================================== */

    const currentPage =
        window.location.pathname.split("/").pop()
        || "experience.html";

    const navLinks =
        document.querySelectorAll(".nav-link");

    navLinks.forEach((link) => {

        const href = link.getAttribute("href");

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
       EXPERIENCE TIMELINE ANIMATION
    ========================================== */

    const timelineItems =
        document.querySelectorAll(".timeline-item");

    if (timelineItems.length > 0) {

        const observer =
            new IntersectionObserver(
                (entries, observerInstance) => {

                    entries.forEach((entry) => {

                        if (entry.isIntersecting) {

                            entry.target.classList.add(
                                "visible"
                            );

                            observerInstance.unobserve(
                                entry.target
                            );

                        }

                    });

                },
                {
                    threshold: 0.12
                }
            );


        timelineItems.forEach((item, index) => {

            item.style.transitionDelay =
                `${index * 0.12}s`;

            observer.observe(item);

        });

    }


    /* =========================================
       RESUME BUTTON
    ========================================== */

    const resumeButton =
        document.querySelector(".resume-button");

    if (resumeButton) {

        resumeButton.addEventListener(
            "click",
            () => {

                resumeButton.style.transform =
                    "translateY(-1px)";

                setTimeout(() => {

                    resumeButton.style.transform = "";

                }, 150);

            }
        );

    }

});
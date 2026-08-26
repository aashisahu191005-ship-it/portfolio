/* =========================================
   PORTFOLIO HOME PAGE
========================================= */

document.addEventListener("DOMContentLoaded", () => {


    /* =========================================
       ACTIVE NAVIGATION
    ========================================== */

    const currentPage =
        window.location.pathname.split("/").pop() || "index.html";

    const navLinks =
        document.querySelectorAll(".nav-link");

    navLinks.forEach((link) => {

        const linkPage =
            link.getAttribute("href").split("/").pop();

        if (linkPage === currentPage) {
            link.classList.add("active");
        } else {
            link.classList.remove("active");
        }

    });


    /* =========================================
       RESUME BUTTONS
    ========================================== */

    const resumeButtons =
        document.querySelectorAll(".btn");

    resumeButtons.forEach((button) => {

        button.addEventListener("click", () => {

            button.style.transform =
                "translateY(-1px)";

            setTimeout(() => {

                button.style.transform = "";

            }, 150);

        });

    });


    /* =========================================
       SOCIAL ICONS
    ========================================== */

    const socialIcons =
        document.querySelectorAll(".social-icon");

    socialIcons.forEach((icon) => {

        icon.addEventListener("mouseenter", () => {

            icon.style.transition =
                "all 0.25s ease";

        });

    });


    /* =========================================
       PROFILE IMAGE
    ========================================== */

    const profileImage =
        document.querySelector(".profile-image");

    if (profileImage) {

        profileImage.addEventListener("error", () => {

            profileImage.style.opacity = "0.6";

        });

    }


    /* =========================================
       ABOUT / SKILLS ANIMATION
    ========================================== */

    const aboutSection =
        document.querySelector(".about-section");

    if (aboutSection) {

        const aboutObserver =
            new IntersectionObserver(
                (entries, observer) => {

                    entries.forEach((entry) => {

                        if (entry.isIntersecting) {

                            aboutSection.classList.add("show");

                            observer.unobserve(
                                aboutSection
                            );

                        }

                    });

                },
                {
                    threshold: 0.12
                }
            );

        aboutObserver.observe(aboutSection);
    }

});
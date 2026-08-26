/* =========================================
   PROJECTS PAGE
========================================= */

document.addEventListener("DOMContentLoaded", () => {


    /* =========================================
       ACTIVE NAVIGATION
    ========================================== */

    const currentPage =
        window.location.pathname.split("/").pop()
        || "projects.html";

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
       PROJECT DATA
       
       All information here comes from the
       latest resume.
    ========================================== */

    const projectData = {

        sales: {

            label: "FEATURED PROJECT",

            title: "Sales Revenue Forecasting",

            date: "Jun 2026 – Aug 2026",

            description:
                "Developed a machine learning-based sales revenue forecasting system using XGBoost, with time-series decomposition and feature engineering for existing and new products.",

            features: [

                "Time-series decomposition and feature engineering using lag, rolling mean, trend, seasonal, and calendar-based features.",

                "Hybrid forecasting approach for warm-start and cold-start products using XGBoost and Nearest Neighbors.",

                "Forecasting performance evaluated using MAE, RMSE, and MAPE.",

                "Interactive Power BI and web dashboards for forecasts, KPIs, sales trends, and business insights."

            ],

            technologies: [
                "Python",
                "Pandas",
                "NumPy",
                "Scikit-learn",
                "XGBoost",
                "Machine Learning",
                "Power BI",
                "HTML",
                "CSS",
                "JavaScript"
            ]

        },


        credit: {

            label: "MACHINE LEARNING",

            title:
                "Credit Risk Detection Using Multivariable Analysis",

            date: "Jan 2026 – May 2026",

            description:
                "Developed a machine learning-based credit risk detection system to identify potential high-risk and low-risk customers using customer financial data.",

            features: [

                "Performed data preprocessing, exploratory data analysis, and multivariable analysis on customer financial data.",

                "Applied feature selection and machine learning techniques to analyze factors influencing credit risk.",

                "Trained and evaluated classification models to predict credit risk.",

                "Visualized key financial patterns and model results for data-driven credit risk assessment."

            ],

            technologies: [
                "Python",
                "Pandas",
                "NumPy",
                "Scikit-learn",
                "Machine Learning"
            ]

        },


        aura: {

            label: "AI / WEB APPLICATION",

            title: "Aura AI",

            date: "May 2026",

            description:
                "Developed an AI-powered resume screening web application for smart recruitment and candidate analysis.",

            features: [

                "Resume upload and AI-based analysis system.",

                "Skill extraction and role prediction features.",

                "Responsive recruiter dashboard with modern UI and interactive functionality.",

                "Flask backend APIs and database connectivity for real-time processing and data handling.",

                "Deployed the complete project online using Render and GitHub for live access and testing."

            ],

            technologies: [
                "Python",
                "Flask",
                "HTML",
                "CSS",
                "JavaScript",
                "Machine Learning",
                "MySQL"
            ]

        },


        review: {

            label: "NLP / MACHINE LEARNING",

            title: "Customer Review Rating Predictor",

            date: "May 2026",

            description:
                "Developed an NLP-based machine learning model to predict customer ratings from review text.",

            features: [

                "Performed text preprocessing and sentiment analysis for review classification.",

                "Trained and evaluated machine learning models using customer review datasets.",

                "Built an end-to-end review analysis system using Python, Pandas, Scikit-learn, and NLTK."

            ],

            technologies: [
                "Python",
                "Pandas",
                "Scikit-learn",
                "NLTK",
                "Machine Learning",
                "NLP"
            ]

        },


        bayflix: {

            label: "JAVA APPLICATION",

            title: "Bayflix",

            date: "Mar 2025 – May 2025",

            description:
                "Designed and developed a Netflix-style web application with a responsive interface and interactive functionality.",

            features: [

                "Responsive user interface with movie cards, banners, and navigation.",

                "Interactive features designed for a smooth and engaging user experience."

            ],

            technologies: [
                "Java",
                "MySQL"
            ]

        },


        railway: {

            label: "PYTHON APPLICATION",

            title: "Railway Reservation System",

            date: "Mar 2024 – May 2024",

            description:
                "Developed a menu-driven railway reservation booking system with passenger record storage and core reservation functionality.",

            features: [

                "Passenger record storage using the Pickle module.",

                "Booking, cancellation, and search functionalities.",

                "Tested the system for smooth and error-free execution."

            ],

            technologies: [
                "Python",
                "Pickle"
            ]

        }

    };


    /* =========================================
       PROJECT DETAILS MODAL
    ========================================== */

    const modal =
        document.getElementById("projectModal");

    const modalClose =
        document.getElementById("modalClose");

    const modalLabel =
        document.getElementById("modalLabel");

    const modalTitle =
        document.getElementById("modalTitle");

    const modalDate =
        document.getElementById("modalDate");

    const modalDescription =
        document.getElementById("modalDescription");

    const modalFeatures =
        document.getElementById("modalFeatures");

    const modalTags =
        document.getElementById("modalTags");


    const detailButtons =
        document.querySelectorAll(
            ".details-button"
        );


    function openProjectModal(projectKey) {

        const project =
            projectData[projectKey];

        if (!project) {
            return;
        }


        modalLabel.textContent =
            project.label;

        modalTitle.textContent =
            project.title;

        modalDate.textContent =
            project.date;

        modalDescription.textContent =
            project.description;


        modalFeatures.innerHTML = "";

        project.features.forEach((feature) => {

            const li =
                document.createElement("li");

            li.textContent = feature;

            modalFeatures.appendChild(li);

        });


        modalTags.innerHTML = "";

        project.technologies.forEach((technology) => {

            const tag =
                document.createElement("span");

            tag.textContent = technology;

            modalTags.appendChild(tag);

        });


        modal.classList.add("active");

        document.body.style.overflow =
            "hidden";
    }


    function closeProjectModal() {

        modal.classList.remove("active");

        document.body.style.overflow = "";

    }


    detailButtons.forEach((button) => {

        button.addEventListener(
            "click",
            () => {

                const projectKey =
                    button.dataset.project;

                openProjectModal(projectKey);

            }
        );

    });


    if (modalClose) {

        modalClose.addEventListener(
            "click",
            closeProjectModal
        );

    }


    if (modal) {

        modal.addEventListener(
            "click",
            (event) => {

                if (
                    event.target === modal
                ) {

                    closeProjectModal();

                }

            }
        );

    }


    /* =========================================
       ESCAPE KEY
    ========================================== */

    document.addEventListener(
        "keydown",
        (event) => {

            if (
                event.key === "Escape" &&
                modal.classList.contains("active")
            ) {

                closeProjectModal();

            }

        }
    );


    /* =========================================
       PROJECT CARD ANIMATION
    ========================================== */

    const projectCards =
        document.querySelectorAll(
            ".project-card"
        );

    if (projectCards.length > 0) {

        const cardObserver =
            new IntersectionObserver(
                (entries, observer) => {

                    entries.forEach((entry) => {

                        if (
                            entry.isIntersecting
                        ) {

                            entry.target.classList.add(
                                "visible"
                            );

                            observer.unobserve(
                                entry.target
                            );

                        }

                    });

                },
                {
                    threshold: 0.10
                }
            );


        projectCards.forEach((card, index) => {

            card.style.transitionDelay =
                `${index * 0.08}s`;

            cardObserver.observe(card);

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

                    resumeButton.style.transform =
                        "";

                }, 150);

            }
        );

    }

});
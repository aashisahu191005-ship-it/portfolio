/* =========================================
   CONTACT PAGE
========================================= */

document.addEventListener("DOMContentLoaded", () => {


    /* =========================================
       ACTIVE NAVIGATION
    ========================================== */

    const currentPage =
        window.location.pathname.split("/").pop()
        || "contact.html";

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
       CONTACT FORM
       
       Frontend validation only.
       No fake "message sent" response.
    ========================================== */

    const form =
        document.getElementById("contactForm");

    const nameInput =
        document.getElementById("name");

    const emailInput =
        document.getElementById("email");

    const messageInput =
        document.getElementById("message");

    const nameError =
        document.getElementById("nameError");

    const emailError =
        document.getElementById("emailError");

    const messageError =
        document.getElementById("messageError");

    const formStatus =
        document.getElementById("formStatus");


    /* =========================================
       CLEAR ERRORS
    ========================================== */

    function clearErrors() {

        nameError.textContent = "";
        emailError.textContent = "";
        messageError.textContent = "";

        formStatus.textContent = "";

        formStatus.classList.remove("error");

        document
            .querySelectorAll(".form-group")
            .forEach((group) => {

                group.classList.remove("error");

            });
    }


    /* =========================================
       FIELD ERROR
    ========================================== */

    function showFieldError(
        input,
        errorElement,
        message
    ) {

        errorElement.textContent =
            message;

        const group =
            input.closest(".form-group");

        if (group) {
            group.classList.add("error");
        }
    }


    /* =========================================
       EMAIL VALIDATION
    ========================================== */

    function isValidEmail(email) {

        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/
            .test(email);

    }


    /* =========================================
       FORM VALIDATION
    ========================================== */

    function validateForm() {

        clearErrors();

        let isValid = true;


        const name =
            nameInput.value.trim();

        const email =
            emailInput.value.trim();

        const message =
            messageInput.value.trim();


        /* NAME */

        if (!name) {

            showFieldError(
                nameInput,
                nameError,
                "Please enter your name."
            );

            isValid = false;

        } else if (name.length < 2) {

            showFieldError(
                nameInput,
                nameError,
                "Please enter a valid name."
            );

            isValid = false;
        }


        /* EMAIL */

        if (!email) {

            showFieldError(
                emailInput,
                emailError,
                "Please enter your email address."
            );

            isValid = false;

        } else if (!isValidEmail(email)) {

            showFieldError(
                emailInput,
                emailError,
                "Please enter a valid email address."
            );

            isValid = false;
        }


        /* MESSAGE */

        if (!message) {

            showFieldError(
                messageInput,
                messageError,
                "Please enter a message."
            );

            isValid = false;

        } else if (message.length < 10) {

            showFieldError(
                messageInput,
                messageError,
                "Please enter at least 10 characters."
            );

            isValid = false;
        }


        return isValid;
    }


    /* =========================================
       FORM SUBMIT
    ========================================== */

    if (form) {

        form.addEventListener(
            "submit",
            (event) => {

                event.preventDefault();


                const valid =
                    validateForm();


                if (!valid) {

                    formStatus.textContent =
                        "Please correct the highlighted fields.";

                    formStatus.classList.add("error");

                    return;
                }


                /*
                 * There is currently no backend/email
                 * service connected to this form.
                 *
                 * Therefore we intentionally do NOT
                 * claim that the message was sent.
                 */

                formStatus.textContent =
                    "Your message is ready. Connect a backend or email service to submit it.";

                formStatus.classList.remove("error");

            }
        );

    }


    /* =========================================
       REAL-TIME ERROR CLEANUP
    ========================================== */

    [
        nameInput,
        emailInput,
        messageInput
    ].forEach((input) => {

        if (!input) {
            return;
        }

        input.addEventListener(
            "input",
            () => {

                const group =
                    input.closest(".form-group");

                if (group) {

                    group.classList.remove("error");

                }


                if (input === nameInput) {

                    nameError.textContent = "";

                }


                if (input === emailInput) {

                    emailError.textContent = "";

                }


                if (input === messageInput) {

                    messageError.textContent = "";

                }


                formStatus.textContent = "";

            }
        );

    });


    /* =========================================
       SUBTLE SCROLL ANIMATION
    ========================================== */

    const animatedElements =
        document.querySelectorAll(
            ".contact-card, .contact-form-wrapper"
        );


    animatedElements.forEach(
        (element, index) => {

            element.style.opacity = "0";

            element.style.transform =
                "translateY(18px)";

            element.style.transition =
                `opacity 0.55s ease ${index * 0.06}s,
                 transform 0.55s ease ${index * 0.06}s`;

        }
    );


    const observer =
        new IntersectionObserver(
            (entries, observerInstance) => {

                entries.forEach((entry) => {

                    if (entry.isIntersecting) {

                        entry.target.style.opacity =
                            "1";

                        entry.target.style.transform =
                            "translateY(0)";

                        observerInstance.unobserve(
                            entry.target
                        );

                    }

                });

            },
            {
                threshold: 0.08
            }
        );


    animatedElements.forEach(
        (element) => {

            observer.observe(element);

        }
    );

});
/* ==================================================
   RAJ SHARMA PORTFOLIO
================================================== */

document.addEventListener("DOMContentLoaded", function () {


    /* ==================================================
       LIGHT / DARK MODE
    ================================================== */

    const themeButton =
        document.getElementById("theme-toggle");

    const themeIcon =
        themeButton.querySelector("i");


    /* Load saved theme */

    const savedTheme =
        localStorage.getItem("portfolio-theme");


    if (savedTheme === "light") {

        document.body.classList.add("light-mode");

        themeIcon.classList.remove("fa-sun");

        themeIcon.classList.add("fa-moon");

    }


    /* Toggle theme */

    themeButton.addEventListener("click", function () {

        document.body.classList.toggle("light-mode");


        const isLight =
            document.body.classList.contains("light-mode");


        if (isLight) {

            themeIcon.classList.remove("fa-sun");

            themeIcon.classList.add("fa-moon");

            localStorage.setItem(
                "portfolio-theme",
                "light"
            );

        } else {

            themeIcon.classList.remove("fa-moon");

            themeIcon.classList.add("fa-sun");

            localStorage.setItem(
                "portfolio-theme",
                "dark"
            );

        }

    });



    /* ==================================================
       MOBILE MENU
    ================================================== */

    const menuButton =
        document.getElementById("menu-btn");

    const navMenu =
        document.getElementById("nav-menu");


    menuButton.addEventListener("click", function () {

        navMenu.classList.toggle("open");


        const icon =
            menuButton.querySelector("i");


        if (navMenu.classList.contains("open")) {

            icon.classList.remove("fa-bars");

            icon.classList.add("fa-xmark");

        } else {

            icon.classList.remove("fa-xmark");

            icon.classList.add("fa-bars");

        }

    });



    /* Close menu after navigation */

    const navLinks =
        document.querySelectorAll(".nav-link");


    navLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            navMenu.classList.remove("open");


            const icon =
                menuButton.querySelector("i");


            icon.classList.remove("fa-xmark");

            icon.classList.add("fa-bars");

        });

    });



    /* ==================================================
       ACTIVE NAVIGATION
    ================================================== */

    const sections =
        document.querySelectorAll("section[id]");


    window.addEventListener("scroll", function () {

        let current = "";


        sections.forEach(function (section) {

            const sectionTop =
                section.offsetTop - 180;


            const sectionBottom =
                sectionTop + section.offsetHeight;


            if (
                window.scrollY >= sectionTop &&
                window.scrollY < sectionBottom
            ) {

                current =
                    section.getAttribute("id");

            }

        });


        navLinks.forEach(function (link) {

            link.classList.remove("active");


            if (
                link.getAttribute("href") ===
                "#" + current
            ) {

                link.classList.add("active");

            }

        });

    });



    /* ==================================================
       PROJECT FILTER
    ================================================== */

    const filterButtons =
        document.querySelectorAll(".filter-btn");


    const projectCards =
        document.querySelectorAll(".project-card");


    filterButtons.forEach(function (button) {

        button.addEventListener("click", function () {


            filterButtons.forEach(function (btn) {

                btn.classList.remove("active");

            });


            button.classList.add("active");


            const filter =
                button.getAttribute("data-filter");


            projectCards.forEach(function (card) {

                const category =
                    card.getAttribute("data-category");


                if (
                    filter === "all" ||
                    category === filter
                ) {

                    card.style.display = "block";


                    setTimeout(function () {

                        card.style.opacity = "1";

                        card.style.transform =
                            "translateY(0)";

                    }, 50);

                } else {

                    card.style.opacity = "0";

                    card.style.transform =
                        "translateY(20px)";


                    setTimeout(function () {

                        card.style.display = "none";

                    }, 300);

                }

            });

        });

    });



    /* ==================================================
       LEETCODE COUNTER
    ================================================== */

    const counter =
        document.getElementById("leetcode-counter");


    const progress =
        document.querySelector(".progress-fill");


    let counterStarted = false;


    function startCounter() {

        if (counterStarted) {
            return;
        }


        counterStarted = true;


        let number = 0;

        const target = 100;


        const timer =
            setInterval(function () {

                number++;

                counter.textContent = number;


                if (number >= target) {

                    clearInterval(timer);

                }

            }, 15);


        if (progress) {

            progress.style.width = "75%";

        }

    }



    /* Start counter when visible */

    const codingSection =
        document.getElementById("coding");


    if (codingSection) {

        const codingObserver =
            new IntersectionObserver(

                function (entries) {

                    entries.forEach(function (entry) {

                        if (entry.isIntersecting) {

                            startCounter();

                        }

                    });

                },

                {
                    threshold: 0.3
                }

            );


        codingObserver.observe(codingSection);

    }



    /* ==================================================
       SCROLL REVEAL
    ================================================== */

    const revealElements =
        document.querySelectorAll(
            ".section-heading, " +
            ".about-container, " +
            ".skill-card, " +
            ".project-card, " +
            ".coding-container, " +
            ".timeline-item, " +
            ".learning-card, " +
            ".contact-container"
        );


    revealElements.forEach(function (element) {

        element.classList.add("reveal");

    });


    const revealObserver =
        new IntersectionObserver(

            function (entries) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("show");

                    }

                });

            },

            {
                threshold: 0.1
            }

        );


    revealElements.forEach(function (element) {

        revealObserver.observe(element);

    });



    /* ==================================================
       CONTACT FORM
    ================================================== */

    const contactForm =
        document.getElementById("contact-form");


    const formMessage =
        document.getElementById("form-message");


    contactForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();


            const name =
                document
                .getElementById("name")
                .value
                .trim();


            const email =
                document
                .getElementById("email")
                .value
                .trim();


            const message =
                document
                .getElementById("message")
                .value
                .trim();


            if (
                name === "" ||
                email === "" ||
                message === ""
            ) {

                formMessage.style.color =
                    "#ff6b6b";

                formMessage.textContent =
                    "Please fill in all fields.";

                return;

            }


            formMessage.style.color =
                "#69d391";


            formMessage.textContent =
                "Thanks " +
                name +
                "! Your message has been received.";


            contactForm.reset();

        }
    );



    /* ==================================================
       SCROLL TO TOP
    ================================================== */

    const scrollTop =
        document.getElementById("scroll-top");


    window.addEventListener("scroll", function () {

        if (window.scrollY > 500) {

            scrollTop.classList.add("show");

        } else {

            scrollTop.classList.remove("show");

        }

    });


    scrollTop.addEventListener("click", function () {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });



    /* ==================================================
       PROJECT 3D EFFECT
    ================================================== */

    projectCards.forEach(function (card) {


        card.addEventListener(
            "mousemove",
            function (event) {

                const rect =
                    card.getBoundingClientRect();


                const x =
                    event.clientX - rect.left;


                const y =
                    event.clientY - rect.top;


                const rotateX =
                    ((y - rect.height / 2) /
                    rect.height) * -3;


                const rotateY =
                    ((x - rect.width / 2) /
                    rect.width) * 3;


                card.style.transform =
                    `translateY(-8px)
                     rotateX(${rotateX}deg)
                     rotateY(${rotateY}deg)`;

            }
        );


        card.addEventListener(
            "mouseleave",
            function () {

                card.style.transform =
                    "translateY(0)";

            }
        );

    });


    console.log(
        "Raj Sharma Portfolio Loaded Successfully 🚀"
    );

});
/* =========================================================
   PAGE LOADER
========================================================= */

function initPageLoader() {

    const loader = document.querySelector(".loader");

    if (!loader) return;

    setTimeout(() => {

        loader.classList.add("hide");

        setTimeout(() => {
            loader.style.display = "none";
        }, 1000);

    }, 1400);
}


/* =========================================================
   MOVING TEXT — INFINITE LOOP
========================================================= */

function initMovingText() {

    const movingText = document.querySelector(".moving-text");

    if (!movingText) return;

    /* Prevent duplicate initialization */
    if (movingText.dataset.initialized === "true") return;

    movingText.dataset.initialized = "true";

    /* Save original content */
    const originalContent = movingText.innerHTML;

    /* Duplicate content */
    movingText.innerHTML =
        originalContent + originalContent;

}


/* =========================================================
   START EVERYTHING
========================================================= */

if (document.readyState === "loading") {

    document.addEventListener("DOMContentLoaded", () => {

        initPageLoader();
        initMovingText();

    });

} else {

    initPageLoader();
    initMovingText();

}



/* =========================================================
   MOBILE MENU
========================================================= */

const menuButton = document.getElementById("menuButton");
const navMenu = document.getElementById("navMenu");

if (menuButton && navMenu) {

    menuButton.addEventListener("click", () => {

        navMenu.classList.toggle("open");

        const icon = menuButton.querySelector("i");

        if (icon) {

            if (navMenu.classList.contains("open")) {

                icon.classList.remove("fa-bars");
                icon.classList.add("fa-xmark");

            } else {

                icon.classList.remove("fa-xmark");
                icon.classList.add("fa-bars");

            }
        }
    });
}


/* =========================================================
   CLOSE MOBILE MENU WHEN LINK IS CLICKED
========================================================= */

document.querySelectorAll(".nav-link").forEach((link) => {

    link.addEventListener("click", () => {

        if (navMenu) {
            navMenu.classList.remove("open");
        }

        if (menuButton) {

            const icon = menuButton.querySelector("i");

            if (icon) {
                icon.classList.remove("fa-xmark");
                icon.classList.add("fa-bars");
            }
        }
    });
});


/* =========================================================
   NAVBAR SCROLL EFFECT
========================================================= */

const navbar = document.querySelector(".navbar");

function navbarScroll() {

    if (!navbar) return;

    if (window.scrollY > 40) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }
}

window.addEventListener("scroll", navbarScroll, {
    passive: true
});

navbarScroll();


/* =========================================================
   ACTIVE NAVIGATION
========================================================= */

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-link");

function activeNavigation() {

    let current = "";

    sections.forEach((section) => {

        const sectionTop =
            section.getBoundingClientRect().top +
            window.scrollY -
            180;

        const sectionBottom =
            sectionTop + section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionBottom
        ) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach((link) => {

        link.classList.remove("active");

        const href = link.getAttribute("href");

        if (href === "#" + current) {
            link.classList.add("active");
        }
    });
}

window.addEventListener("scroll", activeNavigation, {
    passive: true
});

activeNavigation();


/* =========================================================
   SCROLL REVEAL ANIMATIONS
========================================================= */

const revealElements = document.querySelectorAll(
    ".reveal, .reveal-left, .reveal-right"
);

if (revealElements.length > 0) {

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                    observer.unobserve(entry.target);
                }
            });

        },
        {
            threshold: 0.12,
            rootMargin: "0px 0px -50px 0px"
        }
    );

    revealElements.forEach((element) => {
        revealObserver.observe(element);
    });
}


/* =========================================================
   FILTER BUTTONS
========================================================= */

const filterButtons =
    document.querySelectorAll(".filter-btn");

const creativeItems =
    document.querySelectorAll(
        ".creative-video-card, .creative-photo-card"
    );

filterButtons.forEach((button) => {

    button.addEventListener("click", () => {

        /* Remove active from all buttons */

        filterButtons.forEach((btn) => {
            btn.classList.remove("active");
        });

        /* Add active to clicked button */

        button.classList.add("active");

        const filter =
            button.getAttribute("data-filter");

        creativeItems.forEach((item) => {

            const shouldShow =
                filter === "all" ||
                item.classList.contains(filter);

            if (shouldShow) {

                /* Make visible first */

                item.classList.remove("filter-hide");
                item.classList.add("filter-show");

                item.style.display = "";

                /* Small delay allows transition */

                requestAnimationFrame(() => {
                    item.classList.remove("filter-hide");
                    item.classList.add("filter-show");
                });

            } else {

                /* Animate out */

                item.classList.remove("filter-show");
                item.classList.add("filter-hide");

                /* Wait until transition finishes */

                setTimeout(() => {

                    if (
                        item.classList.contains("filter-hide")
                    ) {
                        item.style.display = "none";
                    }

                }, 450);
            }
        });
    });
});


/* =========================================================
   HERO MOUSE PARALLAX
========================================================= */

const heroImage =
    document.querySelector(".hero-image");

let mouseX = 0;
let mouseY = 0;

let currentX = 0;
let currentY = 0;

if (heroImage) {

    window.addEventListener("mousemove", (event) => {

        if (window.innerWidth <= 700) {
            return;
        }

        mouseX =
            (window.innerWidth / 2 - event.clientX) / 25;

        mouseY =
            (window.innerHeight / 2 - event.clientY) / 35;
    });

    function heroAnimation() {

        currentX +=
            (mouseX - currentX) * 0.08;

        currentY +=
            (mouseY - currentY) * 0.08;

        /*
            IMPORTANT:
            We use CSS variables instead of
            directly changing transform.

            This prevents JS from breaking
            CSS hover transforms.
        */

        heroImage.style.setProperty(
            "--mouse-x",
            `${currentX}px`
        );

        heroImage.style.setProperty(
            "--mouse-y",
            `${currentY}px`
        );

        requestAnimationFrame(heroAnimation);
    }

    heroAnimation();
}


/* =========================================================
   FOOTER YEAR
========================================================= */

const year =
    document.getElementById("year");

if (year) {
    year.textContent =
        new Date().getFullYear();
}


/* =========================================================
   CONTACT FORM
========================================================= */

const contactForm =
    document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener(
        "submit",
        async (e) => {

            e.preventDefault();

            const submitButton =
                contactForm.querySelector(
                    ".contact-submit"
                );

            if (!submitButton) return;

            /* Prevent double submission */

            if (submitButton.disabled) return;

            submitButton.disabled = true;

            submitButton.innerHTML =
                'Sending... <i class="fa-solid fa-spinner fa-spin"></i>';

            const formData =
                new FormData(contactForm);

            try {

                const response =
                    await fetch(
                        contactForm.action,
                        {
                            method: "POST",
                            body: formData
                        }
                    );

                const text =
                    await response.text();

                let result = null;

                try {
                    result = JSON.parse(text);
                } catch (error) {
                    result = null;
                }

                if (
                    response.ok &&
                    result &&
                    result.success
                ) {

                    window.location.href =
                        "success.html";

                    return;
                }

                if (response.ok) {

                    window.location.href =
                        "success.html";

                    return;
                }

                throw new Error(
                    "Form submission failed"
                );

            } catch (error) {

                console.error(
                    "Contact form error:",
                    error
                );

                alert(
                    "Unable to send message. Please try again."
                );

                submitButton.disabled = false;

                submitButton.innerHTML =
                    'Send Message <i class="fa-solid fa-arrow-right"></i>';
            }
        }
    );
}


document.querySelectorAll('a[href^="#"]').forEach((link) => {

    link.addEventListener("click", (e) => {

        const targetId =
            link.getAttribute("href");

        if (
            !targetId ||
            targetId === "#" ||
            targetId.length <= 1
        ) {
            return;
        }

        const target =
            document.querySelector(targetId);

        if (!target) return;

        e.preventDefault();

        const navbarHeight =
            navbar
                ? navbar.offsetHeight
                : 75;

        const targetPosition =
            target.getBoundingClientRect().top +
            window.scrollY -
            navbarHeight -
            10;

        window.scrollTo({
            top: targetPosition,
            behavior: "smooth"
        });
    });
});


/* =========================================================
   CARD STAGGER ANIMATION
========================================================= */

const animatedGroups = [
    ".interest-card",
    ".creative-photo-card",
    ".creative-video-card",
    ".file-item",
    ".social-card"
];

animatedGroups.forEach((selector) => {

    const items =
        document.querySelectorAll(selector);

    items.forEach((item, index) => {

        item.style.transitionDelay =
            `${index * 0.08}s`;
    });
});


/* =========================================================
   IMAGE LOAD ANIMATION
========================================================= */

document.querySelectorAll("img").forEach((image) => {

    if (image.complete) {
        image.classList.add("loaded");
    } else {

        image.addEventListener("load", () => {
            image.classList.add("loaded");
        });
    }
});


/* =========================================================
   CLOSE MENU WHEN CLICKING OUTSIDE
========================================================= */

document.addEventListener("click", (event) => {

    if (!navMenu || !menuButton) return;

    const clickedInsideMenu =
        navMenu.contains(event.target);

    const clickedButton =
        menuButton.contains(event.target);

    if (
        navMenu.classList.contains("open") &&
        !clickedInsideMenu &&
        !clickedButton
    ) {

        navMenu.classList.remove("open");

        const icon =
            menuButton.querySelector("i");

        if (icon) {

            icon.classList.remove("fa-xmark");
            icon.classList.add("fa-bars");
        }
    }
});


/* =========================================================
   ESC KEY CLOSE MOBILE MENU
========================================================= */

document.addEventListener("keydown", (event) => {

    if (event.key !== "Escape") return;

    if (!navMenu || !menuButton) return;

    navMenu.classList.remove("open");

    const icon =
        menuButton.querySelector("i");

    if (icon) {

        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");
    }
})

/*=========================================
        EDUNOVA INSTITUTE
        FINAL SCRIPT.JS - PART 1
=========================================*/

document.addEventListener("DOMContentLoaded", () => {

    /*=========================
        MOBILE MENU
    =========================*/

    const menuBtn = document.getElementById("menuBtn");
    const navbar = document.getElementById("navbar");

    if (menuBtn && navbar) {

        menuBtn.addEventListener("click", () => {

            navbar.classList.toggle("active");
            menuBtn.classList.toggle("active");

        });

        document.querySelectorAll("#navbar a").forEach(link => {

            link.addEventListener("click", () => {

                navbar.classList.remove("active");
                menuBtn.classList.remove("active");

            });

        });

    }

    /*=========================
        STICKY HEADER
    =========================*/

    const header = document.querySelector(".header");

    function stickyHeader() {

        if (!header) return;

        if (window.scrollY > 80) {

            header.classList.add("sticky");

        } else {

            header.classList.remove("sticky");

        }

    }

    stickyHeader();

    window.addEventListener("scroll", stickyHeader);

    /*=========================
        ACTIVE MENU
    =========================*/

    const currentPage = window.location.pathname.split("/").pop() || "index.html";

    document.querySelectorAll("#navbar a").forEach(link => {

        const href = link.getAttribute("href");

        if (href === currentPage) {

            link.classList.add("active");

        }

    });

    /*=========================
        SMOOTH SCROLL
    =========================*/

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {

        anchor.addEventListener("click", function (e) {

            const target = document.querySelector(this.getAttribute("href"));

            if (target) {

                e.preventDefault();

                target.scrollIntoView({

                    behavior: "smooth"

                });

            }

        });

    });

    /*=========================
        BACK TO TOP
    =========================*/

    const backTop = document.getElementById("backTop");

    if (backTop) {

        function toggleBackTop() {

            if (window.scrollY > 300) {

                backTop.classList.add("show");

            } else {

                backTop.classList.remove("show");

            }

        }

        toggleBackTop();

        window.addEventListener("scroll", toggleBackTop);

        backTop.addEventListener("click", () => {

            window.scrollTo({

                top: 0,
                behavior: "smooth"

            });

        });

    }

    /*=========================
        CONTACT FORM
    =========================*/

    const form = document.querySelector(".contact-form");
    const popup = document.getElementById("popup");
    const popupClose = document.getElementById("popupClose");

    if (form) {

        form.addEventListener("submit", function (e) {

            e.preventDefault();

            let valid = true;

            this.querySelectorAll("[required]").forEach(input => {

                if (input.value.trim() === "") {

                    valid = false;
                    input.style.border = "2px solid red";

                } else {

                    input.style.border = "1px solid #ddd";

                }

            });

            const email = this.querySelector('input[type="email"]');

            if (email) {

                const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

                if (!pattern.test(email.value)) {

                    valid = false;

                    email.style.border = "2px solid red";

                }

            }

            if (!valid) {

                return;

            }

            if (popup) {

                popup.classList.add("active");

            }

            this.reset();

        });

    }

    if (popupClose && popup) {

        popupClose.addEventListener("click", () => {

            popup.classList.remove("active");

        });

    }

});

/*=========================================
        EDUNOVA INSTITUTE
        FINAL SCRIPT.JS - PART 2
=========================================*/

document.addEventListener("DOMContentLoaded", () => {

    /*=================================
        COUNTER ANIMATION
    =================================*/

    const counters = document.querySelectorAll(".counter-box h2");

    if (counters.length) {

        let started = false;

        function runCounter() {

            const section = document.querySelector(".counter");

            if (!section || started) return;

            const top = section.getBoundingClientRect().top;

            if (top < window.innerHeight - 100) {

                started = true;

                counters.forEach(counter => {

                    const target = parseInt(counter.dataset.target || counter.innerText.replace(/\D/g, ""));

                    let count = 0;

                    const step = Math.max(1, Math.ceil(target / 100));

                    const timer = setInterval(() => {

                        count += step;

                        if (count >= target) {

                            counter.innerText = target + "+";

                            clearInterval(timer);

                        } else {

                            counter.innerText = count + "+";

                        }

                    }, 20);

                });

            }

        }

        runCounter();

        window.addEventListener("scroll", runCounter);

    }

    /*=================================
        SCROLL ANIMATION
    =================================*/

    const reveals = document.querySelectorAll(
        ".course-card,.team-card,.why-card,.feature-card,.gallery-item,.testimonial-card,.contact-card"
    );

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.15
    });

    reveals.forEach(item => {

        item.style.opacity = "0";
        item.style.transform = "translateY(40px)";
        item.style.transition = ".6s ease";

        observer.observe(item);

    });

    /*=================================
        IMAGE ERROR HANDLER
    =================================*/

    document.querySelectorAll("img").forEach(img => {

        img.onerror = function () {

            this.src = "images/no-image.png";

        };

    });

    /*=================================
        COURSE HOVER EFFECT
    =================================*/

    document.querySelectorAll(".course-card").forEach(card => {

        card.addEventListener("mouseenter", () => {

            card.style.transform = "translateY(-10px)";

        });

        card.addEventListener("mouseleave", () => {

            card.style.transform = "";

        });

    });

    /*=================================
        LOADER
    =================================*/

    const loader = document.querySelector(".loader");

    if (loader) {

        window.addEventListener("load", () => {

            loader.style.opacity = "0";

            setTimeout(() => {

                loader.style.display = "none";

            }, 500);

        });

    }

    /*=================================
        WHATSAPP BUTTON
    =================================*/

    const whatsapp = document.querySelector(".whatsapp");

    if (whatsapp) {

        whatsapp.addEventListener("click", () => {

            console.log("WhatsApp Clicked");

        });

    }

    /*=================================
        CURRENT YEAR
    =================================*/

    const year = document.getElementById("year");

    if (year) {

        year.textContent = new Date().getFullYear();

    }

    /*=================================
        PREVENT EMPTY LINKS
    =================================*/

    document.querySelectorAll("a").forEach(link => {

        if (link.getAttribute("href") === "#") {

            link.addEventListener("click", e => {

                e.preventDefault();

            });

        }

    });

    /*=================================
        CONSOLE MESSAGE
    =================================*/

    console.log(
        "%cEduNova Institute Website Loaded Successfully",
        "color:#6C4DF6;font-size:16px;font-weight:bold;"
    );

});

/*=========================================
        EDUNOVA INSTITUTE
        FINAL SCRIPT.JS - PART 3
=========================================*/


/*=========================================
        POPUP AUTO CLOSE
=========================================*/

const popup = document.getElementById("popup");

if (popup) {

    const observer = new MutationObserver(() => {

        if (popup.classList.contains("active")) {

            setTimeout(() => {

                popup.classList.remove("active");

            }, 3000);

        }

    });

    observer.observe(popup, {
        attributes: true,
        attributeFilter: ["class"]
    });

}


/*=========================================
        CLOSE POPUP (ESC KEY)
=========================================*/

document.addEventListener("keydown", function (e) {

    if (e.key === "Escape") {

        if (popup) {

            popup.classList.remove("active");

        }

    }

});


/*=========================================
    CLOSE POPUP CLICK OUTSIDE
=========================================*/

window.addEventListener("click", function (e) {

    if (popup && e.target === popup) {

        popup.classList.remove("active");

    }

});


/*=========================================
        LAZY IMAGE LOADING
=========================================*/

document.querySelectorAll("img").forEach(img => {

    img.setAttribute("loading", "lazy");

});


/*=========================================
        BUTTON RIPPLE EFFECT
=========================================*/

document.querySelectorAll(".btn").forEach(button => {

    button.addEventListener("click", function (e) {

        const circle = document.createElement("span");

        const size = Math.max(this.clientWidth, this.clientHeight);

        circle.style.width = size + "px";
        circle.style.height = size + "px";

        circle.style.position = "absolute";
        circle.style.borderRadius = "50%";
        circle.style.background = "rgba(255,255,255,.4)";
        circle.style.pointerEvents = "none";
        circle.style.left = (e.offsetX - size / 2) + "px";
        circle.style.top = (e.offsetY - size / 2) + "px";
        circle.style.transform = "scale(0)";
        circle.style.animation = "ripple .6s linear";

        this.style.position = "relative";
        this.style.overflow = "hidden";

        this.appendChild(circle);

        setTimeout(() => {

            circle.remove();

        }, 600);

    });

});


/*=========================================
        SCROLL PROGRESS BAR
=========================================*/

const progress = document.createElement("div");

progress.id = "progressBar";

progress.style.position = "fixed";
progress.style.top = "0";
progress.style.left = "0";
progress.style.height = "4px";
progress.style.width = "0%";
progress.style.background = "#6C4DF6";
progress.style.zIndex = "99999";

document.body.appendChild(progress);

window.addEventListener("scroll", () => {

    const total =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const percent =
        (window.pageYOffset / total) * 100;

    progress.style.width = percent + "%";

});


/*=========================================
        HERO TYPING EFFECT
=========================================*/

const typing = document.getElementById("typing");

if (typing) {

    const text = typing.innerText;

    typing.innerText = "";

    let i = 0;

    function typeWriter() {

        if (i < text.length) {

            typing.innerHTML += text.charAt(i);

            i++;

            setTimeout(typeWriter, 50);

        }

    }

    typeWriter();

}


/*=========================================
        PRELOAD ANIMATION
=========================================*/

window.addEventListener("load", () => {

    document.body.classList.add("loaded");

});


/*=========================================
        PERFORMANCE
=========================================*/

window.addEventListener("resize", () => {

    if (window.innerWidth > 992) {

        const navbar = document.getElementById("navbar");
        const menuBtn = document.getElementById("menuBtn");

        if (navbar) navbar.classList.remove("active");

        if (menuBtn) menuBtn.classList.remove("active");

    }

});


/*=========================================
        RIPPLE KEYFRAMES
=========================================*/

const style = document.createElement("style");

style.innerHTML = `

@keyframes ripple{

from{

transform:scale(0);

opacity:1;

}

to{

transform:scale(4);

opacity:0;

}

}

`;

document.head.appendChild(style);


/*=========================================
        WEBSITE READY
=========================================*/

console.log("%c✔ EduNova Institute V5 Ready",
"color:green;font-size:18px;font-weight:bold;");

// CONTACT FORM POPUP

const contactForm = document.getElementById("contactForm");
const successPopup = document.getElementById("successPopup");


if(contactForm){

contactForm.addEventListener("submit", function(e){

    e.preventDefault();

    successPopup.classList.add("active");

    contactForm.reset();

});

}



// CLOSE POPUP

function closePopup(){

    successPopup.classList.remove("active");

}
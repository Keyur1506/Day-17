/*=========================================================
        EDUNOVA INSTITUTE
        FINAL SCRIPT.JS
        PART 1
=========================================================*/

"use strict";

/*=========================================
      SELECT ELEMENTS
=========================================*/

const header = document.querySelector(".header");
const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("navbar");

const contactForm = document.getElementById("contactForm");

const popup = document.getElementById("popup");
const closePopup = document.getElementById("closePopup");

const backTop = document.getElementById("backTop");

/*=========================================
      MOBILE MENU
=========================================*/

if(menuBtn && navbar){

    menuBtn.addEventListener("click",()=>{

        navbar.classList.toggle("active");
        menuBtn.classList.toggle("active");

    });

}

/*=========================================
      CLOSE MENU AFTER CLICK
=========================================*/

document.querySelectorAll("#navbar a").forEach(link=>{

    link.addEventListener("click",()=>{

        navbar.classList.remove("active");
        menuBtn.classList.remove("active");

    });

});

/*=========================================
      STICKY HEADER
=========================================*/

window.addEventListener("scroll",()=>{

    if(!header) return;

    if(window.scrollY>80){

        header.classList.add("sticky");

    }
    else{

        header.classList.remove("sticky");

    }

});

/*=========================================
      ACTIVE NAVIGATION
=========================================*/

const currentPage =
window.location.pathname.split("/").pop() || "index.html";

document.querySelectorAll("#navbar a").forEach(link=>{

    const page = link.getAttribute("href");

    if(page===currentPage){

        link.classList.add("active");

    }

});

/*=========================================
      SMOOTH SCROLL
=========================================*/

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

    anchor.addEventListener("click",function(e){

        const target=document.querySelector(this.getAttribute("href"));

        if(target){

            e.preventDefault();

            target.scrollIntoView({

                behavior:"smooth"

            });

        }

    });

});

/*=========================================
      BACK TO TOP
=========================================*/

if(backTop){

    window.addEventListener("scroll",()=>{

        if(window.scrollY>300){

            backTop.classList.add("show");

        }
        else{

            backTop.classList.remove("show");

        }

    });

    backTop.addEventListener("click",()=>{

        window.scrollTo({

            top:0,
            behavior:"smooth"

        });

    });

}

/*=========================================
      PAGE LOADED
=========================================*/

window.addEventListener("load",()=>{

    document.body.style.opacity="1";

    console.log("✅ EduNova Loaded Successfully");

});

/*=========================================================
        EDUNOVA INSTITUTE
        FINAL SCRIPT.JS
        PART 2
=========================================================*/

/*=========================================
      CONTACT FORM
=========================================*/

if(contactForm){

    contactForm.addEventListener("submit",function(e){

        e.preventDefault();

        const name =
        document.getElementById("name");

        const email =
        document.getElementById("email");

        const phone =
        document.getElementById("phone");

        const subject =
        document.getElementById("subject");

        const message =
        document.getElementById("message");

        let valid = true;

        /* Remove Old Border */

        [name,email,phone,subject,message].forEach(input=>{

            if(input){

                input.style.border="1px solid #ddd";

            }

        });

        /* Name Validation */

        if(name && name.value.trim()===""){

            name.style.border="2px solid red";

            valid=false;

        }

        /* Email Validation */

        const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if(email && !emailPattern.test(email.value.trim())){

            email.style.border="2px solid red";

            valid=false;

        }

        /* Phone Validation */

        const phonePattern =
        /^[0-9]{10}$/;

        if(phone && !phonePattern.test(phone.value.trim())){

            phone.style.border="2px solid red";

            valid=false;

        }

        /* Subject Validation */

        if(subject && subject.value.trim()===""){

            subject.style.border="2px solid red";

            valid=false;

        }

        /* Message Validation */

        if(message && message.value.trim()===""){

            message.style.border="2px solid red";

            valid=false;

        }

        if(!valid){

            alert("Please fill all details correctly.");

            return;

        }

        /* SUCCESS POPUP */

        if(popup){

           popup.classList.add("active");

        }

        /* RESET FORM */

        contactForm.reset();

    });

}

/*=========================================
      CLOSE POPUP BUTTON
=========================================*/

if(closePopup){

    closePopup.addEventListener("click",()=>{

        popup.classList.remove("active");

    });

}

/*=========================================
      CLOSE POPUP OUTSIDE
=========================================*/

window.addEventListener("click",(e)=>{

    if(e.target===popup){

        popup.classList.remove("active");

    }

});

/*=========================================
      ESC KEY CLOSE POPUP
=========================================*/

document.addEventListener("keydown",(e)=>{

    if(e.key==="Escape"){

        if(popup){

            popup.classList.remove("active");

        }

    }

});

/*=========================================
      INPUT FOCUS EFFECT
=========================================*/

document.querySelectorAll("input, textarea").forEach(input=>{

    input.addEventListener("focus",()=>{

        input.style.border="2px solid #6C4DF6";

    });

    input.addEventListener("blur",()=>{

        input.style.border="1px solid #ddd";

    });

});

/*=========================================================
        EDUNOVA INSTITUTE
        FINAL SCRIPT.JS
        PART 3
=========================================================*/

/*=========================================
      COUNTER ANIMATION
=========================================*/

const counters = document.querySelectorAll(".counter-box h2");

let counterStarted = false;

function startCounter(){

    const section = document.querySelector(".counter");

    if(!section) return;

    const top = section.getBoundingClientRect().top;

    if(top < window.innerHeight-100 && !counterStarted){

        counterStarted = true;

        counters.forEach(counter=>{

            const target = parseInt(
                counter.innerText.replace(/\D/g,"")
            );

            let count = 0;

            const speed = Math.max(1,target/100);

            const timer = setInterval(()=>{

                count += speed;

                if(count>=target){

                    counter.innerText = target + "+";
                    clearInterval(timer);

                }else{

                    counter.innerText =
                    Math.floor(count)+"+";

                }

            },20);

        });

    }

}

window.addEventListener("scroll",startCounter);


/*=========================================
      SCROLL REVEAL
=========================================*/

const reveals =
document.querySelectorAll(
".card,.course-card,.team-card,.gallery-item,.why-card,.feature-card,.testimonial-card"
);

function revealElements(){

    reveals.forEach(item=>{

        const top =
        item.getBoundingClientRect().top;

        if(top < window.innerHeight-80){

            item.style.opacity="1";
            item.style.transform="translateY(0)";

        }

    });

}

reveals.forEach(item=>{

    item.style.opacity="0";
    item.style.transform="translateY(40px)";
    item.style.transition=".7s ease";

});

window.addEventListener("scroll",revealElements);
window.addEventListener("load",revealElements);


/*=========================================
      COURSE HOVER
=========================================*/

document.querySelectorAll(".course-card").forEach(card=>{

    card.addEventListener("mouseenter",()=>{

        card.style.transform="translateY(-10px)";

    });

    card.addEventListener("mouseleave",()=>{

        card.style.transform="translateY(0)";

    });

});


/*=========================================
      TEAM CARD EFFECT
=========================================*/

document.querySelectorAll(".team-card").forEach(card=>{

    card.addEventListener("mouseenter",()=>{

        card.style.transform="translateY(-12px)";

    });

    card.addEventListener("mouseleave",()=>{

        card.style.transform="translateY(0)";

    });

});


/*=========================================
      GALLERY ZOOM EFFECT
=========================================*/

document.querySelectorAll(".gallery-item").forEach(item=>{

    item.addEventListener("mouseenter",()=>{

        item.style.transform="scale(1.03)";

    });

    item.addEventListener("mouseleave",()=>{

        item.style.transform="scale(1)";

    });

});


/*=========================================
      IMAGE ERROR HANDLER
=========================================*/

document.querySelectorAll("img").forEach(img=>{

    img.addEventListener("error",()=>{

        img.src="images/no-image.png";

    });

});


/*=========================================
      WHATSAPP BUTTON
=========================================*/

const whatsapp =
document.querySelector(".whatsapp");

if(whatsapp){

    whatsapp.addEventListener("click",()=>{

        const message =
        encodeURIComponent(
        "Hello EduNova Institute, I want admission."
        );

        window.open(

        "https://wa.me/918000747574?text="+message,

        "_blank"

        );

    });

}


/*=========================================
      BUTTON RIPPLE EFFECT
=========================================*/

document.querySelectorAll(".btn").forEach(btn=>{

    btn.addEventListener("click",function(e){

        const circle =
        document.createElement("span");

        const size =
        Math.max(this.clientWidth,this.clientHeight);

        circle.style.width=size+"px";
        circle.style.height=size+"px";

        circle.style.position="absolute";
        circle.style.borderRadius="50%";
        circle.style.background="rgba(255,255,255,.4)";
        circle.style.left=
        e.offsetX-size/2+"px";
        circle.style.top=
        e.offsetY-size/2+"px";
        circle.style.pointerEvents="none";
        circle.style.transform="scale(0)";
        circle.style.transition=".5s";

        this.appendChild(circle);

        requestAnimationFrame(()=>{

            circle.style.transform="scale(3)";
            circle.style.opacity="0";

        });

        setTimeout(()=>{

            circle.remove();

        },500);

    });

});


/*=========================================
      CONSOLE MESSAGE
=========================================*/

console.log(
"✅ EduNova Institute Final JS Loaded Successfully"
);

/*=========================================================
        EDUNOVA INSTITUTE
        FINAL SCRIPT.JS
        PART 4
=========================================================*/


/*=========================================
        LOADER
=========================================*/

window.addEventListener("load",()=>{

    const loader=document.querySelector(".loader");

    if(loader){

        setTimeout(()=>{

            loader.style.opacity="0";
            loader.style.visibility="hidden";

        },700);

    }

});


/*=========================================
        AUTO YEAR
=========================================*/

const year=document.getElementById("year");

if(year){

    year.textContent=new Date().getFullYear();

}


/*=========================================
        ACTIVE SECTION ON SCROLL
=========================================*/

const sections=document.querySelectorAll("section");
const navLinks=document.querySelectorAll("#navbar a");

window.addEventListener("scroll",()=>{

    let current="";

    sections.forEach(section=>{

        const sectionTop=section.offsetTop-120;

        if(window.scrollY>=sectionTop){

            current=section.getAttribute("id");

        }

    });

    navLinks.forEach(link=>{

        link.classList.remove("active");

        if(link.getAttribute("href")==="#"+current){

            link.classList.add("active");

        }

    });

});


/*=========================================
        TYPING EFFECT
=========================================*/

const typing=document.querySelector(".typing");

if(typing){

    const words=[
        "Future Ready Skills",
        "Professional Courses",
        "100% Placement Support",
        "Industry Experts"
    ];

    let wordIndex=0;
    let charIndex=0;
    let deleting=false;

    function typeEffect(){

        let currentWord=words[wordIndex];

        if(!deleting){

            typing.textContent=currentWord.substring(0,charIndex++);
        }
        else{

            typing.textContent=currentWord.substring(0,charIndex--);

        }

        if(charIndex===currentWord.length+1){

            deleting=true;

            setTimeout(typeEffect,1200);

            return;

        }

        if(charIndex===0 && deleting){

            deleting=false;

            wordIndex++;

            if(wordIndex>=words.length){

                wordIndex=0;

            }

        }

        setTimeout(typeEffect,deleting?40:90);

    }

    typeEffect();

}


/*=========================================
        PREVENT DOUBLE SUBMIT
=========================================*/

if(contactForm){

    contactForm.addEventListener("submit",function(){

        const btn=this.querySelector("button");

        if(btn){

            btn.disabled=true;

            btn.innerHTML="Sending...";

            setTimeout(()=>{

                btn.disabled=false;

                btn.innerHTML="Send Message";

            },2500);

        }

    });

}


/*=========================================
        LAZY IMAGE EFFECT
=========================================*/

const lazyImages=document.querySelectorAll("img");

const observer=new IntersectionObserver(entries=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.style.opacity="1";
            entry.target.style.transform="scale(1)";
        }

    });

});

lazyImages.forEach(img=>{

    img.style.opacity=".3";
    img.style.transform="scale(.95)";
    img.style.transition=".6s";

    observer.observe(img);

});


/*=========================================
        DISABLE RIGHT CLICK
=========================================*/

document.addEventListener("contextmenu",(e)=>{

    e.preventDefault();

});


/*=========================================
        DISABLE F12
=========================================*/

document.addEventListener("keydown",(e)=>{

    if(

        e.key==="F12" ||

        (e.ctrlKey && e.shiftKey && e.key==="I") ||

        (e.ctrlKey && e.shiftKey && e.key==="J") ||

        (e.ctrlKey && e.key==="U")

    ){

        e.preventDefault();

    }

});


/*=========================================
        WEBSITE READY
=========================================*/

console.log(
"========================================"
);

console.log(
" EduNova Institute Final Version Loaded "
);

console.log(
" All Features Working Successfully "
);

console.log(
"========================================");
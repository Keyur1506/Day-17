/*=========================================
        EDUNOVA INSTITUTE
        FINAL SCRIPT.JS
        PART 1
=========================================*/


// ========================================
// MOBILE MENU
// ========================================

const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("navbar");


if(menuBtn && navbar){


    menuBtn.addEventListener("click",()=>{


        navbar.classList.toggle("active");


        menuBtn.classList.toggle("active");


    });


}



// Close menu when clicking any link

const navLinks = document.querySelectorAll("#navbar a");


if(navLinks.length > 0){


    navLinks.forEach(link=>{


        link.addEventListener("click",()=>{


            if(navbar){

                navbar.classList.remove("active");

            }


            if(menuBtn){

                menuBtn.classList.remove("active");

            }


        });


    });


}





// ========================================
// ACTIVE NAVBAR LINK
// ========================================


const currentPage = window.location.pathname.split("/").pop();


document.querySelectorAll("#navbar a").forEach(link=>{


    let linkPage = link.getAttribute("href");


    if(linkPage === currentPage){


        link.classList.add("active");


    }


});





// ========================================
// CONTACT FORM VALIDATION + POPUP
// ========================================


const contactForm = document.querySelector(".contact-form");



if(contactForm){


    contactForm.addEventListener("submit",function(e){


        e.preventDefault();



        let formInputs = this.querySelectorAll("input, textarea");

        let isValid = true;



        formInputs.forEach(input=>{


            if(input.hasAttribute("required") && input.value.trim()===""){


                input.style.border="2px solid red";

                isValid=false;


            }

            else{


                input.style.border="";


            }


        });




        if(!isValid){


            alert("Please fill all required fields.");

            return;


        }




        // Email Validation


        let email = this.querySelector('input[type="email"]');



        if(email){


            let pattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;



            if(!pattern.test(email.value)){


                alert("Please enter a valid email address.");

                email.focus();

                return;


            }


        }




        // Success Popup


        alert("✅ Your form submitted successfully!");



        this.reset();



    });


}






// ========================================
// BACK TO TOP BUTTON
// ========================================


const backTop = document.getElementById("backTop") 
|| document.getElementById("scrollTop");



if(backTop){


    window.addEventListener("scroll",()=>{


        if(window.scrollY > 300){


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





// ========================================
// SMOOTH SCROLL
// ========================================


document.querySelectorAll('a[href^="#"]').forEach(anchor=>{


    anchor.addEventListener("click",function(e){


        let target = document.querySelector(this.getAttribute("href"));



        if(target){


            e.preventDefault();


            target.scrollIntoView({


                behavior:"smooth"


            });


        }


    });


});


/*=========================================
        EDUNOVA INSTITUTE
        FINAL SCRIPT.JS
        PART 2
=========================================*/


// ========================================
// COUNTER ANIMATION
// ========================================


const counters = document.querySelectorAll(".counter-box h2");


if(counters.length > 0){


    let started = false;



    function startCounter(){


        const counterSection = document.querySelector(".counter");


        if(!counterSection) return;



        let position = counterSection.getBoundingClientRect().top;



        if(position < window.innerHeight - 100 && !started){


            started = true;



            counters.forEach(counter=>{


                let target = parseInt(counter.innerText.replace(/\D/g,""));


                let count = 0;



                let speed = target / 100;



                let timer = setInterval(()=>{


                    count += speed;



                    if(count >= target){


                        counter.innerText = target + "+";


                        clearInterval(timer);


                    }

                    else{


                        counter.innerText = Math.floor(count) + "+";


                    }


                },20);



            });


        }



    }



    window.addEventListener("scroll",startCounter);


}





// ========================================
// IMAGE LOAD ERROR HANDLER
// ========================================


const images = document.querySelectorAll("img");


images.forEach(image=>{


    image.addEventListener("error",()=>{


        console.log(
            "Image Missing : " + image.src
        );


        image.style.display="none";


    });



});





// ========================================
// COURSE CARD HOVER EFFECT
// ========================================


const cards = document.querySelectorAll(
    ".course-card, .why-card, .feature-card"
);



cards.forEach(card=>{


    card.addEventListener("mouseenter",()=>{


        card.style.transform="translateY(-8px)";


    });



    card.addEventListener("mouseleave",()=>{


        card.style.transform="translateY(0)";


    });



});






// ========================================
// FORM INPUT FOCUS EFFECT
// ========================================


const formInputs = document.querySelectorAll(
    "input, textarea"
);



formInputs.forEach(input=>{


    input.addEventListener("focus",()=>{


        input.style.transition="0.3s";


        input.style.borderColor="#6C4DF6";


    });



    input.addEventListener("blur",()=>{


        input.style.borderColor="";


    });



});






// ========================================
// PAGE FADE IN EFFECT
// ========================================


window.addEventListener("load",()=>{


    document.body.style.opacity="1";


});





// ========================================
// WHATSAPP BUTTON EFFECT
// ========================================


const whatsappBtn = document.querySelector(".whatsapp");


if(whatsappBtn){


    whatsappBtn.addEventListener("click",()=>{


        console.log("WhatsApp button clicked");


    });


}





// ========================================
// CONSOLE MESSAGE
// ========================================


console.log(
"🚀 EduNova Institute Website Loaded Successfully"
);
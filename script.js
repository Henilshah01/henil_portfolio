// ==============================
// Typing Effect
// ==============================

const text = [
  "Full Stack Developer",
  "React Developer",
  "React Native Developer",
  "JavaScript Developer",
  "AI Enthusiast"
];

let count = 0;
let index = 0;
let currentText = "";
let letter = "";

(function type() {

    if(count === text.length){
        count = 0;
    }

    currentText = text[count];
    letter = currentText.slice(0, ++index);

    document.querySelector(".typing").textContent = letter;

    if(letter.length === currentText.length){
        count++;
        index = 0;
        setTimeout(type,1500);
    }else{
        setTimeout(type,120);
    }

})();


// ==============================
// Cursor Effect
// ==============================

const cursor = document.querySelector(".cursor");

document.addEventListener("mousemove",(e)=>{

    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";

});


// ==============================
// Navbar Background
// ==============================

const nav = document.querySelector("nav");

window.addEventListener("scroll",()=>{

    if(window.scrollY > 50){

        nav.style.background = "rgba(9,9,11,.85)";
        nav.style.backdropFilter = "blur(20px)";
        nav.style.boxShadow = "0 10px 30px rgba(0,0,0,.4)";

    }else{

        nav.style.background = "rgba(255,255,255,.05)";
        nav.style.boxShadow = "none";

    }

});


// ==============================
// Reveal Animation
// ==============================

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

});

document.querySelectorAll("section").forEach((section)=>{

    section.classList.add("hidden");

    observer.observe(section);

});


// ==============================
// Active Navbar Link
// ==============================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll",()=>{

    let current = "";

    sections.forEach(section=>{

        const sectionTop = section.offsetTop - 150;

        if(scrollY >= sectionTop){

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link=>{

        link.classList.remove("active");

        if(link.getAttribute("href") === "#" + current){

            link.classList.add("active");

        }

    });

});


// ==============================
// Button Hover Scale
// ==============================

document.querySelectorAll(".btn,.btn-outline").forEach(btn=>{

    btn.addEventListener("mouseenter",()=>{

        btn.style.transform = "scale(1.05)";

    });

    btn.addEventListener("mouseleave",()=>{

        btn.style.transform = "scale(1)";

    });

});


// ==============================
// Project Card Tilt
// ==============================

document.querySelectorAll(".project-card").forEach(card=>{

    card.addEventListener("mousemove",(e)=>{

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const rotateX = (y - rect.height/2) / 18;
        const rotateY = (rect.width/2 - x) / 18;

        card.style.transform =
        `perspective(1000px)
         rotateX(${rotateX}deg)
         rotateY(${rotateY}deg)
         scale(1.04)`;

    });

    card.addEventListener("mouseleave",()=>{

        card.style.transform =
        "perspective(1000px) rotateX(0) rotateY(0) scale(1)";

    });

});


// ==============================
// Smooth Scroll
// ==============================

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

    anchor.addEventListener("click",(e)=>{

        e.preventDefault();

        document.querySelector(anchor.getAttribute("href"))
        .scrollIntoView({

            behavior:"smooth"

        });

    });

});



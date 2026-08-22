/* ==========================
GLOBAL
========================== */

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");
const music = document.getElementById("bgMusic");

/* ==========================
MOBILE MENU
========================== */

if(menuBtn){

menuBtn.addEventListener("click",()=>{

navLinks.classList.toggle("active");

});

}

/* ==========================
SMOOTH SCROLL
========================== */

function scrollToSection(id){

const section = document.getElementById(id);

if(section){

section.scrollIntoView({
behavior:"smooth"
});

}

}

/* ==========================
ENVELOPE
========================== */

function toggleLetter(){

const envelope =
document.querySelector(".envelope");

envelope.classList.toggle("open");

}

/* ==========================
ROSE GIFTS
========================== */

function showGift(text){

const popup =
document.getElementById("giftPopup");

popup.innerHTML = text;

popup.classList.add("show");

setTimeout(()=>{

popup.classList.remove("show");

},2500);

}

/* ==========================
AUTOPLAY MUSIC
========================== */

document.addEventListener("click",()=>{

if(music){

music.play().catch(()=>{});

}

},{once:true});

/* ==========================
FLOATING HEARTS
========================== */

function createHeart(){

const heart =
document.createElement("div");

heart.innerHTML = "❤️";

heart.classList.add("floating-heart");

heart.style.left =
Math.random()*100+"vw";

heart.style.fontSize =
(20+Math.random()*25)+"px";

document.body.appendChild(heart);

setTimeout(()=>{

heart.remove();

},8000);

}

setInterval(createHeart,1200);

/* ==========================
SCROLL REVEAL
========================== */

const observer =
new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

},{
threshold:.15
});

document.querySelectorAll(
".preview-card,.queen-card,.reason-card,.dream-card,.rose,.love-note"
).forEach(el=>{

el.classList.add("hidden");
observer.observe(el);

});

/* ==========================
PARALLAX HERO
========================== */

window.addEventListener("scroll",()=>{

const hero =
document.querySelector(".hero");

if(hero){

hero.style.backgroundPositionY =
window.scrollY * 0.4 + "px";

}

});

/* ==========================
MOUSE GLOW
========================== */

const glow =
document.createElement("div");

glow.className = "mouse-glow";

document.body.appendChild(glow);

document.addEventListener(
"mousemove",
(e)=>{

glow.style.left =
e.clientX + "px";

glow.style.top =
e.clientY + "px";

}
);

/* ==========================
NAVBAR SCROLL EFFECT
========================== */

window.addEventListener("scroll",()=>{

const nav =
document.querySelector(".navbar");

if(window.scrollY > 100){

nav.style.background =
"rgba(0,0,0,.45)";

nav.style.backdropFilter =
"blur(20px)";

}else{

nav.style.background =
"rgba(255,255,255,.05)";

}

});

/* ==========================
CARD TILT EFFECT
========================== */

document.querySelectorAll(
".preview-card,.queen-card"
).forEach(card=>{

card.addEventListener(
"mousemove",
(e)=>{

const rect =
card.getBoundingClientRect();

const x =
e.clientX - rect.left;

const y =
e.clientY - rect.top;

const rotateY =
((x / rect.width)-0.5)*12;

const rotateX =
((y / rect.height)-0.5)*-12;

card.style.transform =
`perspective(1000px)
rotateX(${rotateX}deg)
rotateY(${rotateY}deg)
translateY(-10px)`;

});

card.addEventListener(
"mouseleave",
()=>{

card.style.transform =
"perspective(1000px) rotateX(0) rotateY(0)";

});

});

/* ==========================
LOADING ANIMATION
========================== */

window.addEventListener("load",()=>{

document.body.classList.add("loaded");

});

/* ==========================
TYPEWRITER HERO
========================== */

const heroText =
document.querySelector(".hero-text");

if(heroText){

const original =
heroText.innerHTML;

heroText.innerHTML = "";

let i = 0;

function typing(){

if(i < original.length){

heroText.innerHTML +=
original.charAt(i);

i++;

setTimeout(typing,25);

}

}

typing();

}

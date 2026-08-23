
/* ===================================
ROOM NAVIGATION
=================================== */

const rooms =
document.querySelectorAll(".room");

function showRoom(roomId){

rooms.forEach(room=>{

room.classList.remove("active");

});

const targetRoom =
document.getElementById(roomId);

if(targetRoom){

targetRoom.classList.add("active");

}

window.scrollTo({
top:0,
behavior:"smooth"
});

closeMobileMenu();

}

/* ===================================
MOBILE MENU
=================================== */

const menuBtn =
document.querySelector(".menu-btn");

const navLinks =
document.querySelector(".nav-links");

if(menuBtn){

menuBtn.addEventListener("click",()=>{

navLinks.classList.toggle("active");

});

}

function closeMobileMenu(){

if(navLinks){

navLinks.classList.remove("active");

}

}

/* ===================================
ENVELOPE
=================================== */

function toggleEnvelope(){

const envelope =
document.querySelector(".envelope");

if(envelope){

envelope.classList.toggle("open");

}

}

/* ===================================
ROSE GIFTS
=================================== */

function showGift(message){

const popup =
document.getElementById("giftPopup");

if(!popup) return;

popup.innerHTML = message;

popup.classList.add("show");

setTimeout(()=>{

popup.classList.remove("show");

},2500);

}

/* ===================================
FLOATING HEARTS
=================================== */

function createHeart(){

const heart =
document.createElement("div");

heart.classList.add("floating-heart");

heart.innerHTML = "❤️";

heart.style.left =
Math.random() * 100 + "%";

heart.style.fontSize =
(Math.random()*20+15)+"px";

document.body.appendChild(heart);

setTimeout(()=>{

heart.remove();

},8000);

}

setInterval(createHeart,2500);

/* ===================================
PARTICLES
=================================== */

const particleContainer =
document.getElementById("particles");

function createParticle(){

if(!particleContainer) return;

const particle =
document.createElement("span");

particle.style.position = "absolute";

particle.style.left =
Math.random()*100+"%";

particle.style.top =
Math.random()*100+"%";

particle.style.width = "3px";
particle.style.height = "3px";

particle.style.borderRadius = "50%";

particle.style.background =
"rgba(255,255,255,.8)";

particle.style.boxShadow =
"0 0 10px white";

particle.style.opacity =
Math.random();

particleContainer.appendChild(
particle
);

setTimeout(()=>{

particle.remove();

},5000);

}

for(let i=0;i<120;i++){

createParticle();

}

setInterval(createParticle,200);

/* ===================================
MUSIC
=================================== */

const bgMusic =
document.getElementById("bgMusic");

function startMusic(){

if(!bgMusic) return;

bgMusic.volume = 0.5;

bgMusic.play()
.catch(()=>{

console.log(
"Autoplay blocked by browser"
);

});

}

window.addEventListener(
"load",
startMusic
);

document.addEventListener(
"click",
startMusic,
{ once:true }
);

/* ===================================
KEYBOARD SHORTCUTS
=================================== */

document.addEventListener(
"keydown",
(e)=>{

if(e.key==="1"){

showRoom("castleRoom");

}

if(e.key==="2"){

showRoom("queenRoom");

}

if(e.key==="3"){

showRoom("reasonsRoom");

}

if(e.key==="4"){

showRoom("lettersRoom");

}

if(e.key==="5"){

showRoom("gardenRoom");

}

if(e.key==="6"){

showRoom("dreamRoom");

}

if(e.key==="7"){

showRoom("towerRoom");

}

});

/* ===================================
ROOM TRANSITION EFFECT
=================================== */

rooms.forEach(room=>{

room.addEventListener(
"transitionend",
()=>{

window.scrollTo(
0,
0
);

});

});

/* ===================================
WELCOME MESSAGE
=================================== */

window.addEventListener(
"load",
()=>{

console.log(
"Welcome To Swasti's Castle ❤️"
);

});

/* ===================================
PRELOAD IMAGES
=================================== */

const images = [

"assets/castle-bg.jpg",
"assets/queen-room.jpg",
"assets/library-room.jpg",
"assets/letters-room.jpg",
"assets/rose-garden.jpg",
"assets/dream-room.jpg",
"assets/tower-room.jpg",

"assets/swasti1.jpg",
"assets/swasti2.jpg",
"assets/swasti3.jpg",
"assets/swasti4.jpg",
"assets/swasti5.jpg",
"assets/swasti6.jpg"

];

images.forEach(src=>{

const img = new Image();

img.src = src;

});

/* ===================================
NAV LINK ACTIVE STATE
=================================== */

const navItems =
document.querySelectorAll(
".nav-links a"
);

navItems.forEach(link=>{

link.addEventListener(
"click",
()=>{

navItems.forEach(item=>{

item.classList.remove(
"active-link"
);

});

link.classList.add(
"active-link"
);

});

});

/* ===================================
END
=================================== */

/* ==================================================
   SWASTI CASTLE WEBSITE
   SCRIPT.JS
================================================== */

/* =========================
   MUSIC AUTOPLAY
========================= */

const bgMusic = document.getElementById("bgMusic");

let musicStarted = false;

document.addEventListener(
    "click",
    () => {

        if (!musicStarted && bgMusic) {

            bgMusic.play().catch(() => {});

            musicStarted = true;

        }

    },
    { once: true }
);

/* =========================
   ROOM NAVIGATION
========================= */

function nextRoom(currentId, nextId) {

    const current =
        document.getElementById(currentId);

    const next =
        document.getElementById(nextId);

    if (!current || !next) return;

    current.style.opacity = "0";

    current.style.transform =
        "scale(1.05)";

    setTimeout(() => {

        current.classList.remove("active");

        next.classList.add("active");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }, 600);
}

window.nextRoom = nextRoom;

/* =========================
   1000 REASONS
========================= */

const reasons = [

"Tari Smile 😊",
"Tari Eyes ✨",
"Tari Kindness ❤️",
"Tari Hasi 😂",
"Tari Care 🤍",
"Tari Sweetness 🍫",
"Tari Loyalty ❤️",
"Tari Innocence 🌸",
"Tari Personality 💖",
"Tari Voice 🎶",
"Tari Confidence ⭐",
"Tari Happiness 😊",
"Tari Cute Expressions 😍",
"Tari Energy ✨",
"Tari Nature 🌷",
"Tari Presence ❤️",
"The Way You Make Me Smile 💕",
"The Way You Care ❤️",
"The Way You Listen 🤍",
"The Way You Exist 🌙"

];

let reasonIndex = 0;

function nextReason() {

    const text =
        document.getElementById("reasonText");

    const number =
        document.getElementById("reasonNumber");

    if (!text || !number) return;

    reasonIndex++;

    if (reasonIndex >= reasons.length) {
        reasonIndex = 0;
    }

    text.style.opacity = "0";

    setTimeout(() => {

        text.innerHTML =
            reasons[reasonIndex];

        number.innerHTML =
            `Reason #${reasonIndex + 1}`;

        text.style.opacity = "1";

    }, 300);
}

window.nextReason = nextReason;

/* =========================
   GIFT MODAL SYSTEM
========================= */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        const roses =
            document.querySelectorAll(".rose");

        const modal =
            document.getElementById("giftModal");

        const giftText =
            document.getElementById("giftText");

        const closeBtn =
            document.querySelector(".close-modal");

        roses.forEach((rose) => {

            rose.addEventListener(
                "click",
                () => {

                    const gift =
                        rose.getAttribute(
                            "data-gift"
                        );

                    giftText.textContent =
                        gift;

                    modal.style.display =
                        "flex";

                }
            );

        });

        if (closeBtn) {

            closeBtn.addEventListener(
                "click",
                () => {

                    modal.style.display =
                        "none";

                }
            );

        }

        window.addEventListener(
            "click",
            (e) => {

                if (e.target === modal) {

                    modal.style.display =
                        "none";

                }

            }
        );

    }
);

/* =========================
   FLOATING HEARTS
========================= */

function createHeart() {

    const heart =
        document.createElement("div");

    heart.innerHTML =
        ["❤️","💖","💕","💗"]
        [
            Math.floor(
                Math.random() * 4
            )
        ];

    heart.style.position = "fixed";

    heart.style.left =
        Math.random() *
        window.innerWidth + "px";

    heart.style.bottom = "-50px";

    heart.style.fontSize =
        (20 + Math.random()*20)
        + "px";

    heart.style.pointerEvents =
        "none";

    heart.style.zIndex = "9999";

    document.body.appendChild(
        heart
    );

    let pos = -50;

    const move = setInterval(
        () => {

            pos += 2;

            heart.style.bottom =
                pos + "px";

            heart.style.opacity =
                1 - pos /
                window.innerHeight;

            if (
                pos >
                window.innerHeight
            ) {

                clearInterval(move);

                heart.remove();

            }

        },
        20
    );
}

setInterval(
    createHeart,
    1800
);

/* =========================
   CURSOR SPARKLES
========================= */

document.addEventListener(
    "mousemove",
    (e) => {

        if (Math.random() > 0.9) {

            const spark =
                document.createElement(
                    "div"
                );

            spark.innerHTML = "✨";

            spark.style.position =
                "fixed";

            spark.style.left =
                e.clientX + "px";

            spark.style.top =
                e.clientY + "px";

            spark.style.pointerEvents =
                "none";

            spark.style.zIndex =
                "99999";

            spark.style.transition =
                "1s";

            document.body.appendChild(
                spark
            );

            setTimeout(() => {

                spark.style.opacity =
                    "0";

                spark.style.transform =
                    "translateY(-30px) scale(2)";

            }, 20);

            setTimeout(() => {

                spark.remove();

            }, 1000);

        }

    }
);

/* =========================
   TWINKLING STARS
========================= */

function createStar() {

    const star =
        document.createElement("div");

    star.innerHTML = "✨";

    star.style.position =
        "fixed";

    star.style.left =
        Math.random() *
        window.innerWidth +
        "px";

    star.style.top =
        Math.random() *
        window.innerHeight +
        "px";

    star.style.opacity =
        Math.random();

    star.style.pointerEvents =
        "none";

    star.style.zIndex = "5";

    document.body.appendChild(
        star
    );

    setTimeout(() => {

        star.remove();

    }, 3000);
}

setInterval(
    createStar,
    700
);

/* =========================
   HEART BURST
========================= */

function heartBurst() {

    for (let i = 0; i < 80; i++) {

        setTimeout(() => {

            createHeart();

        }, i * 40);

    }
}

/* =========================
   FOREVER BUTTON
========================= */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        const foreverBtn =
            document.getElementById(
                "foreverBtn"
            );

        if (!foreverBtn) return;

        foreverBtn.addEventListener(
            "click",
            () => {

                heartBurst();

                heartRain();

                launchFireworks();

                setTimeout(() => {

                    alert(
`❤️ SWASTI ❤️

Out of all the people
in all the worlds...

I would still choose you.

Forever.
Always.
Every Day.

❤️`
                    );

                }, 1200);

            }
        );

    }
);

/* =========================
   SIMPLE FIREWORKS
========================= */

function launchFireworks() {

    const canvas =
        document.getElementById(
            "fireworks"
        );

    if (!canvas) return;

    const ctx =
        canvas.getContext("2d");

    canvas.width =
        window.innerWidth;

    canvas.height =
        window.innerHeight;

    let particles = [];

    for (let i = 0; i < 120; i++) {

        particles.push({

            x:
                canvas.width / 2,

            y:
                canvas.height / 2,

            dx:
                (Math.random()-0.5)
                * 12,

            dy:
                (Math.random()-0.5)
                * 12,

            size:
                Math.random()*4+1

        });

    }

    let frame = 0;

    function animate() {

        frame++;

        ctx.clearRect(
            0,
            0,
            canvas.width,
            canvas.height
        );

        particles.forEach(
            p => {

                p.x += p.dx;

                p.y += p.dy;

                ctx.beginPath();

                ctx.arc(
                    p.x,
                    p.y,
                    p.size,
                    0,
                    Math.PI*2
                );

                ctx.fillStyle =
                    "white";

                ctx.fill();

            }
        );

        if (frame < 60) {

            requestAnimationFrame(
                animate
            );

        } else {

            ctx.clearRect(
                0,
                0,
                canvas.width,
                canvas.height
            );

        }

    }

    animate();
}
document.addEventListener(
    "DOMContentLoaded",
    () => {

        const cover =
            document.querySelector(
                ".envelope-cover"
            );

        const letter =
            document.querySelector(
                ".secret-letter"
            );

        if(cover && letter){

            cover.addEventListener(
                "click",
                () => {

                    cover.style.display =
                        "none";

                    letter.classList.add(
                        "show"
                    );

                }
            );

        }

    }
);
function heartRain(){

    for(let i=0;i<150;i++){

        setTimeout(()=>{

            const heart =
            document.createElement("div");

            heart.innerHTML="❤️";

            heart.style.position="fixed";

            heart.style.left=
            Math.random()*window.innerWidth+"px";

            heart.style.top="-50px";

            heart.style.fontSize=
            (20+Math.random()*25)+"px";

            heart.style.zIndex="99999";

            heart.style.pointerEvents="none";

            document.body.appendChild(heart);

            let pos=-50;

            const fall=setInterval(()=>{

                pos+=5;

                heart.style.top=pos+"px";

                if(pos>window.innerHeight){

                    clearInterval(fall);

                    heart.remove();

                }

            },16);

        },i*70);

    }

}
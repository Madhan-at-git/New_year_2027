
 // ======================================
 // NEW YEAR 2027 - PERSONALISED EDITION
 // ======================================

/*const targetDate = new Date(
    "2027-01-01T00:00:00+05:30"
).getTime();*/

const targetDate = Date.now() + 10000;

const nameForm = document.getElementById("nameForm");
const nameSection = document.getElementById("nameSection");
const countdownSection = document.getElementById("countdownSection");
const celebration = document.getElementById("celebration");

let visitor = "";
let celebrationStarted = false;

// Motivational quotes
const quotes = [
    "Great things never come from comfort zones.",
    "Your only limit is your mind. Dream big and make it happen.",
    "Small steps every day lead to extraordinary results.",
    "Believe in yourself. You are capable of amazing things.",
    "Don't wait for opportunity. Create it.",
    "The future depends on what you do today.",
    "Every new beginning comes from another beginning's end.",
    "Make your dreams bigger than your fears.",
    "Success is the sum of small efforts repeated every day.",
    "One year. Twelve months. Countless opportunities. Make them yours!"
];

// Name submission
nameForm.addEventListener("submit", function(event) {

    event.preventDefault();

    visitor = document.getElementById("visitorName")
        .value.trim();

    if (!visitor) {
        return;
    }

    nameSection.hidden = true;

    // Check if New Year has already arrived
    updateCountdown();

});

// Countdown
function updateCountdown() {

    if (!visitor) {
        return;
    }

    const now = Date.now();
    const difference = targetDate - now;

    // Midnight reached
    if (difference <= 0) {

        countdownSection.hidden = true;
        celebration.hidden = false;

        if (!celebrationStarted) {

            celebrationStarted = true;

            document.getElementById("greetingName")
                .textContent = visitor + "";

            // Select a random motivational quote
            const randomIndex = Math.floor(
                Math.random() * quotes.length
            );

            document.getElementById("quote")
                .textContent = '"' + quotes[randomIndex] + '"';

            startFireworks();
        }

        return;
    }

    // Show countdown
    countdownSection.hidden = false;

    const days = Math.floor(difference / 86400000);
    const hours = Math.floor((difference / 3600000) % 24);
    const minutes = Math.floor((difference / 60000) % 60);
    const seconds = Math.floor((difference / 1000) % 60);

    document.getElementById("days").textContent =
        String(days).padStart(2, "0");

    document.getElementById("hours").textContent =
        String(hours).padStart(2, "0");

    document.getElementById("minutes").textContent =
        String(minutes).padStart(2, "0");

    document.getElementById("seconds").textContent =
        String(seconds).padStart(2, "0");
}


// ======================================
// LIVE CLOCK - ALWAYS RUNNING
// ======================================

function updateClock() {

    const now = new Date();

    const time = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hourCycle: "h23"
    }).format(now);

    const date = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    }).format(now);

    document.getElementById("clock").textContent = time;
    document.getElementById("date").textContent = date;
}


// ======================================
// FIREWORKS ANIMATION
// ======================================

const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

let particles = [];

function resizeCanvas() {

    const ratio = Math.min(
        window.devicePixelRatio || 1, 2
    );

    canvas.width = window.innerWidth * ratio;
    canvas.height = window.innerHeight * ratio;

    canvas.style.width = window.innerWidth + "px";
    canvas.style.height = window.innerHeight + "px";

    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();


function createFirework() {

    const x = Math.random() * window.innerWidth;
    const y = Math.random() * window.innerHeight * 0.65;

    const colors = [
        "#ffd166",
        "#ff4d6d",
        "#4cc9f0",
        "#ffffff",
        "#c77dff"
    ];

    const color = colors[
        Math.floor(Math.random() * colors.length)
    ];

    for (let i = 0; i < 65; i++) {

        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 5 + 1;

        particles.push({
            x: x,
            y: y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            life: 85,
            color: color
        });
    }
}


function animateFireworks() {

    ctx.clearRect(
        0, 0,
        window.innerWidth,
        window.innerHeight
    );

    particles.forEach((particle, index) => {

        particle.x += particle.vx;
        particle.y += particle.vy;

        particle.vy += 0.035;
        particle.vx *= 0.99;

        particle.life--;

        ctx.globalAlpha = Math.max(
            0, particle.life / 85
        );

        ctx.fillStyle = particle.color;

        ctx.beginPath();

        ctx.arc(
            particle.x,
            particle.y,
            2,
            0,
            Math.PI * 2
        );

        ctx.fill();

        if (particle.life <= 0) {
            particles.splice(index, 1);
        }

    });

    ctx.globalAlpha = 1;

    requestAnimationFrame(animateFireworks);
}


function startFireworks() {

    createFirework();

    setInterval(createFirework, 650);

    animateFireworks();
}


// Start both independent clocks
updateClock();

setInterval(updateClock, 250);

setInterval(updateCountdown, 250);

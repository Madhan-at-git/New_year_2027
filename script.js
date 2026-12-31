
// ==================================
// NEW YEAR COUNTDOWN - MADHAN 2027
// ==================================

// Midnight in India Standard Time
const targetDate = new Date(
    "2027-01-01T00:00:00+05:30"
).getTime();


const countdownSection = document.getElementById("countdownSection");
const celebration = document.getElementById("celebration");

let celebrationStarted = false;

// Countdown function
function updateCountdown() {

    const now = Date.now();
    const difference = targetDate - now;

    // New Year has arrived!
    if (difference <= 0) {

        countdownSection.hidden = true;
        celebration.hidden = false;

        document.getElementById("clock").textContent =
            "WELCOME TO 2027 • INDIA STANDARD TIME";

        if (!celebrationStarted) {
            celebrationStarted = true;
            startFireworks();
        }

        return;
    }

    // Convert milliseconds
    const days = Math.floor(difference / 86400000);
    const hours = Math.floor((difference / 3600000) % 24);
    const minutes = Math.floor((difference / 60000) % 60);
    const seconds = Math.floor((difference / 1000) % 60);

    // Display countdown
    document.getElementById("days").textContent =
        String(days).padStart(2, "0");

    document.getElementById("hours").textContent =
        String(hours).padStart(2, "0");

    document.getElementById("minutes").textContent =
        String(minutes).padStart(2, "0");

    document.getElementById("seconds").textContent =
        String(seconds).padStart(2, "0");

    document.getElementById("clock").textContent =
        "INDIA STANDARD TIME • COUNTING DOWN LIVE";
}

// ==================================
// FIREWORKS ANIMATION
// ==================================

const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

let particles = [];

function resizeCanvas() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);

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

    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    particles.forEach((particle, index) => {

        particle.x += particle.vx;
        particle.y += particle.vy;

        particle.vy += 0.035;
        particle.vx *= 0.99;

        particle.life--;

        ctx.globalAlpha = Math.max(0, particle.life / 85);
        ctx.fillStyle = particle.color;

        ctx.beginPath();
        ctx.arc(particle.x, particle.y, 2, 0, Math.PI * 2);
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

// Start countdown immediately
updateCountdown();

// Refresh countdown every 250 milliseconds
setInterval(updateCountdown, 250);

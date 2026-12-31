
const targetDate = new Date("2027-01-01T00:00:00+05:30").getTime();

function updateCountdown() {

    const currentTime = Date.now();
    const difference = targetDate - currentTime;

    if (difference <= 0) {

        document.querySelector(".container").innerHTML =
            "<h1>🎆 HAPPY NEW YEAR, MADHAN! 🎆</h1>" +
            "<p>Welcome to 2027. A new chapter begins!</p>";

        return;
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((difference / (1000 * 60)) % 60);
    const seconds = Math.floor((difference / 1000) % 60);

    document.getElementById("days").textContent =
        String(days).padStart(2, "0");
    document.getElementById("hours").textContent = String(hours).padStart(2, "0");
    document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
    document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);

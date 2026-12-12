
const WORKER_URL = "https://misty-mode-adpost-tracker2c.javadmobin1999.workers.dev/";

 const SEVEN_DAYS = 7 * 24 * 60 * 60 * 1000;
// const SEVEN_DAYS = 30 * 24 * 60 * 60 * 1000; // this is Eru theme test
// HTML ELEMENTS

const daysElement = document.getElementById("days");
const hoursElement = document.getElementById("hours");
const minutesElement = document.getElementById("minutes");
const secondsElement = document.getElementById("seconds");

const dateElement = document.getElementById("last-post-date");
const eyebrowElement = document.getElementById("eyebrow");
const headlineElement = document.getElementById("headline");

const themeColor = document.querySelector('meta[name="theme-color"]');


// PUBLICATION DATE

let lastPostDate = null;
let manualTheme = "auto";

const themeToggle = document.getElementById("theme-toggle");


// THEME SWITCHING


function updateTheme() {

    if (!lastPostDate) return;

    const elapsed = Date.now() - lastPostDate.getTime();

    const eruIsReigning = manualTheme === "eru"
        ? true
        : manualTheme === "melkor"
            ? false
            : elapsed >= 0 && elapsed < SEVEN_DAYS;

    if (eruIsReigning) {

        document.body.classList.remove("melkor-mode");
        document.body.classList.add("eru-mode");

        eyebrowElement.textContent = "ERU REIGNS";
        headlineElement.textContent =
            "Light of Eärendil shines upon Middle&#8209;earth";

        document.title = "Eru Reigns";
        themeColor.setAttribute("content", "#102F25");

    } else {

        document.body.classList.remove("eru-mode");
        document.body.classList.add("melkor-mode");

        eyebrowElement.textContent = "MELKOR REIGNS.";
        headlineElement.textContent = "The silence continues.";

        document.title = "The Silence Continues";
        themeColor.setAttribute("content", "#101114");
    }

    themeToggle.title = "Theme: " +
        manualTheme.charAt(0).toUpperCase() + manualTheme.slice(1);
}


// MANUAL THEME SWITCH

themeToggle.addEventListener("click", () => {

    if (manualTheme === "auto") {
        manualTheme = "eru";
    } else if (manualTheme === "eru") {
        manualTheme = "melkor";
    } else {
        manualTheme = "auto";
    }

    updateTheme();
});



// COUNTER

function updateCounter() {

    if (!lastPostDate) return;

    const totalSeconds = Math.max(
        0,
        Math.floor((Date.now() - lastPostDate.getTime()) / 1000)
    );

    const days = Math.floor(totalSeconds / 86400);

    const hours = Math.floor((totalSeconds % 86400) / 3600);

    const minutes = Math.floor((totalSeconds % 3600) / 60);

    const seconds = totalSeconds % 60;

    daysElement.textContent = String(days).padStart(3, "0");
    hoursElement.textContent = String(hours).padStart(2, "0");
    minutesElement.textContent = String(minutes).padStart(2, "0");
    secondsElement.textContent = String(seconds).padStart(2, "0");

    updateTheme();
}


// FETCH LATEST PUBLICATION

async function getLatestPost() {

    try {

        const response = await fetch(WORKER_URL, {
            cache: "no-store"
        });

        if (!response.ok) {
            throw new Error("Unable to retrieve publication data.");
        }

        const data = await response.json();

        if (!data.lastPublished) {
            throw new Error("No publication date was returned.");
        }

        const newDate = new Date(data.lastPublished);

        if (Number.isNaN(newDate.getTime())) {
            throw new Error("Invalid publication date.");
        }

        lastPostDate = newDate;

        dateElement.textContent = lastPostDate.toLocaleString();

        updateCounter();

    } catch (error) {

        console.error("Publication check failed:", error);

        if (!lastPostDate) {
            dateElement.textContent = "Unable to retrieve publication date";
        }
    }
}


// START

getLatestPost();

setInterval(getLatestPost, 60000);

setInterval(updateCounter, 1000);

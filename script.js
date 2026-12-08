
const WORKER_URL = "https://misty-mode-adpost-tracker2c.javadmobin1999.workers.dev/";

const daysElement = document.getElementById("days");
const hoursElement = document.getElementById("hours");
const minutesElement = document.getElementById("minutes");
const secondsElement = document.getElementById("seconds");
const dateElement = document.getElementById("last-post-date");

let lastPostDate = null;

async function getLatestPost() {
    try {
        const response = await fetch(WORKER_URL);
        const data = await response.json();

        if (data.lastPublished) {
            lastPostDate = new Date(data.lastPublished);
            dateElement.textContent = lastPostDate.toLocaleString();
            updateCounter();
        }
    } catch (error) {
        dateElement.textContent = "Unable to retrieve publication date";
        console.error(error);
    }
}

function updateCounter() {
    if (!lastPostDate) return;

    const totalSeconds = Math.floor((Date.now() - lastPostDate) / 1000);

    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    daysElement.textContent = String(days).padStart(3, "0");
    hoursElement.textContent = String(hours).padStart(2, "0");
    minutesElement.textContent = String(minutes).padStart(2, "0");
    secondsElement.textContent = String(seconds).padStart(2, "0");
}

getLatestPost();
setInterval(getLatestPost, 60000);
setInterval(updateCounter, 1000);

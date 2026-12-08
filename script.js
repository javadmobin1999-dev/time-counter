
// TEMPORARY TEST DATE
// This simulates a post published 48 hours ago.

const lastPostDate = new Date("2026-11-22T15:54:17Z");



// FIND THE HTML ELEMENTS

const daysElement = document.getElementById("days");
const hoursElement = document.getElementById("hours");
const minutesElement = document.getElementById("minutes");
const secondsElement = document.getElementById("seconds");

const dateElement = document.getElementById("last-post-date");


// UPDATE THE COUNTER

function updateCounter() {

    const now = new Date();

    const elapsed = now - lastPostDate;

    const totalSeconds = Math.floor(elapsed / 1000);

    const days = Math.floor(totalSeconds / 86400);

    const hours = Math.floor((totalSeconds % 86400) / 3600);

    const minutes = Math.floor((totalSeconds % 3600) / 60);

    const seconds = totalSeconds % 60;


    // DISPLAY THE RESULTS

    daysElement.textContent = String(days).padStart(3, "0");

    hoursElement.textContent = String(hours).padStart(2, "0");

    minutesElement.textContent = String(minutes).padStart(2, "0");

    secondsElement.textContent = String(seconds).padStart(2, "0");
}


// DISPLAY THE PUBLICATION DATE

dateElement.textContent = lastPostDate.toLocaleString();


// START THE COUNTER

updateCounter();

setInterval(updateCounter, 1000);

// TAB SWITCHING
function openTab(tabName) {
    document.querySelectorAll(".tab-btn").forEach(btn => btn.classList.remove("active"));
    document.querySelectorAll(".tab-content").forEach(tab => tab.classList.remove("active"));

    event.target.classList.add("active");
    document.getElementById(tabName).classList.add("active");
}

// LIVE CLOCK
setInterval(() => {
    const now = new Date();
    document.getElementById("liveClock").textContent =
        now.toLocaleTimeString();
}, 1000);

// ALARM
let alarmTime = null;

function setAlarm() {
    const input = document.getElementById("alarmTime").value;
    if (!input) {
        alert("Please select a time!");
        return;
    }
    alarmTime = input;
    document.getElementById("alarmStatus").innerText = "Alarm Set for " + alarmTime;
}

setInterval(() => {
    if (!alarmTime) return;

    const now = new Date();
    const current = now.getHours().toString().padStart(2, "0") + ":" +
        now.getMinutes().toString().padStart(2, "0");

    if (current === alarmTime) {
        document.getElementById("alarmSound").play();
        alert("Alarm ringing!");
        alarmTime = null;
    }
}, 1000);

// STOPWATCH
let swInterval;
let swTime = 0;

function startSW() {
    swInterval = setInterval(() => {
        swTime++;
        updateSW();
    }, 1000);
}

function stopSW() {
    clearInterval(swInterval);
}

function resetSW() {
    swTime = 0;
    updateSW();
}

function updateSW() {
    document.getElementById("swDisplay").innerText =
        new Date(swTime * 1000).toISOString().substr(11, 8);
}

// TIMER
let timer;
function startTimer() {
    let seconds = parseInt(document.getElementById("timerInput").value);

    if (isNaN(seconds) || seconds <= 0) {
        alert("Enter valid seconds!");
        return;
    }

    timer = setInterval(() => {
        seconds--;
        document.getElementById("timerDisplay").innerText = seconds;

        if (seconds <= 0) {
            clearInterval(timer);
            document.getElementById("alarmSound").play();
            alert("Timer Finished!");
        }
    }, 1000);
}

function resetTimer() {
    clearInterval(timer);
    document.getElementById("timerDisplay").innerText = "00";
}

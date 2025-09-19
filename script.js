let timer;
let seconds = 0;
let minutes = 0;
let hours = 0;
let running = false;

const display = document.getElementById("display");
const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");
const lapBtn = document.getElementById("lapBtn");
const lapsList = document.getElementById("lapsList");

// Format time with leading zeros
function formatTime(num) {
  return num < 10 ? "0" + num : num;
}

// Update stopwatch display
function updateDisplay() {
  display.textContent = `${formatTime(hours)}:${formatTime(minutes)}:${formatTime(seconds)}`;
}

// Start button
startBtn.addEventListener("click", () => {
  if (!running) {
    running = true;
    timer = setInterval(() => {
      seconds++;
      if (seconds === 60) {
        seconds = 0;
        minutes++;
      }
      if (minutes === 60) {
        minutes = 0;
        hours++;
      }
      updateDisplay();
    }, 1000);
  }
});

// Pause button
pauseBtn.addEventListener("click", () => {
  running = false;
  clearInterval(timer);
});

// Reset button
resetBtn.addEventListener("click", () => {
  running = false;
  clearInterval(timer);
  seconds = 0;
  minutes = 0;
  hours = 0;
  updateDisplay();
  lapsList.innerHTML = "";
});

// Lap button
lapBtn.addEventListener("click", () => {
  if (running) {
    const lapTime = document.createElement("li");
    lapTime.textContent = display.textContent;
    lapsList.appendChild(lapTime);
  }
});

// Initialize display
updateDisplay();

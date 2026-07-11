const timeDisplay = document.querySelector("#time");
const timeInput = document.querySelector("#timeInput");
const startButton = document.querySelector("#start");
const pauseButton = document.querySelector("#pause");
const resetButton = document.querySelector("#reset");

let totalSeconds = 0;
let timerId = null;

function showTime(seconds) {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  timeDisplay.textContent = `${String(minutes).padStart(2, "0")}:${String(
    remainingSeconds
  ).padStart(2, "0")}`;
}

function startTimer() {
  if (timerId !== null) return;

  if (totalSeconds === 0) {
    totalSeconds = Number(timeInput.value);
  }

  if (totalSeconds <= 0) {
    alert("Please enter a time greater than 0.");
    return;
  }

  showTime(totalSeconds);

  timerId = setInterval(() => {
    totalSeconds--;
    showTime(totalSeconds);

    if (totalSeconds === 0) {
      clearInterval(timerId);
      timerId = null;
      alert("Time is up!");
    }
  }, 1000);
}

function pauseTimer() {
  clearInterval(timerId);
  timerId = null;
}

function resetTimer() {
  pauseTimer();
  totalSeconds = 0;
  timeInput.value = "";
  showTime(totalSeconds);
}

startButton.addEventListener("click", startTimer);
pauseButton.addEventListener("click", pauseTimer);
resetButton.addEventListener("click", resetTimer);

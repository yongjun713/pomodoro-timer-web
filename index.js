const timerDisplay = document.querySelector("#timer");
const startButton = document.querySelector("#start-btn");
const stopButton = document.querySelector("#stop-btn");
const resetButton = document.querySelector("#reset-btn");

let durationMinutes = loadMinutes();
let remainingMs = durationMinutes * 60 * 1000;
let endTime = 0;
let intervalId = null; // null이면 타이머가 멈춘 상태

function render() {
  const totalSeconds = Math.ceil(remainingMs / 1000);
  const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
  const seconds = String(totalSeconds % 60).padStart(2, "0");
  timerDisplay.textContent = `${minutes}:${seconds}`;
}

// setInterval은 지연될 수 있으므로, 종료 시각을 기준으로 남은 시간을 계산한다
function tick() {
  remainingMs = Math.max(0, endTime - Date.now());
  render();

  if (remainingMs === 0) {
    clearTimer();
  }
}

function clearTimer() {
  clearInterval(intervalId);
  intervalId = null;
}

startButton.onclick = function () {
  // 이미 실행 중이거나 시간이 다 된 경우에는 무시
  if (intervalId !== null || remainingMs === 0) return;

  endTime = Date.now() + remainingMs;
  intervalId = setInterval(tick, 200);
};

stopButton.onclick = function () {
  if (intervalId === null) return;

  tick();
  clearTimer();
};

function resetTimer() {
  clearTimer();
  remainingMs = durationMinutes * 60 * 1000;
  render();
}

resetButton.onclick = resetTimer;

// 설정 시간이 바뀐 경우에만 타이머를 새 시간으로 초기화한다
function applySavedMinutes() {
  const minutes = loadMinutes();
  if (minutes === durationMinutes) return;

  durationMinutes = minutes;
  resetTimer();
}

// 다른 탭에서 저장한 경우
window.addEventListener("storage", applySavedMinutes);
// 뒤로 가기로 이전 화면이 그대로 복원된 경우
window.addEventListener("pageshow", applySavedMinutes);

render();

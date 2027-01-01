// 메인 페이지와 설정 페이지가 함께 사용하는 타이머 설정 저장소
const STORAGE_KEY = "pomodoro.minutes";
const DEFAULT_MINUTES = 25;
const MIN_MINUTES = 1;
const MAX_MINUTES = 60;

function isValidMinutes(minutes) {
  return Number.isInteger(minutes) && minutes >= MIN_MINUTES && minutes <= MAX_MINUTES;
}

// 저장된 값이 없거나 잘못된 값이면 기본값을 사용한다
function loadMinutes() {
  const minutes = Number(localStorage.getItem(STORAGE_KEY));
  return isValidMinutes(minutes) ? minutes : DEFAULT_MINUTES;
}

function saveMinutes(minutes) {
  localStorage.setItem(STORAGE_KEY, String(minutes));
}

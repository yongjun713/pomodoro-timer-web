const minutesInput = document.querySelector("#timer-minutes");
const saveButton = document.querySelector("#save-btn");

// 입력칸이 비어 있으면 저장 버튼을 누를 수 없다
function updateSaveButton() {
  saveButton.disabled = minutesInput.value === "";
}

minutesInput.value = loadMinutes();
updateSaveButton();

minutesInput.oninput = updateSaveButton;

saveButton.onclick = function () {
  const minutes = Number(minutesInput.value);

  if (!isValidMinutes(minutes)) {
    minutesInput.setCustomValidity(`${MIN_MINUTES}분 이상 ${MAX_MINUTES}분 이하의 정수를 입력하세요.`);
    minutesInput.reportValidity();
    // 메시지를 남겨두면 값을 고친 뒤에도 잘못된 입력으로 취급된다
    minutesInput.setCustomValidity("");
    return;
  }

  saveMinutes(minutes);
  location.href = "index.html";
};

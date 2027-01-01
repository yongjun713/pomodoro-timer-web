const currentTimeEl = document.getElementById('current-time');

function updateCurrentTime() {
  const now = new Date();
  const text = [now.getHours(), now.getMinutes(), now.getSeconds()]
    .map((value) => String(value).padStart(2, '0'))
    .join(':');

  currentTimeEl.textContent = text;
  currentTimeEl.dateTime = text;
}

updateCurrentTime();
setInterval(updateCurrentTime, 1000);

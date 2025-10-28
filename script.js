// Countdown Timer
// How to use:
// 1. Pick a future date/time.
// 2. Click Start.
// 3. The boxes update every second.
// 4. You can commit this to GitHub as a mini JS project.
//
// Bonus talking points in your README:
// - DOM manipulation
// - setInterval / clearInterval
// - date/time math with timestamps

const targetInput = document.getElementById('target');
const startBtn = document.getElementById('startBtn');

const daysEl    = document.getElementById('days');
const hoursEl   = document.getElementById('hours');
const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');

let timerId = null;

function format(num) {
  return String(num).padStart(2, '0');
}

function tick(endTs) {
  const now = Date.now();
  const diff = endTs - now;

  if (diff <= 0) {
    clearInterval(timerId);
    daysEl.textContent = '00';
    hoursEl.textContent = '00';
    minutesEl.textContent = '00';
    secondsEl.textContent = '00';
    alert('🎉 Time reached!');
    return;
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  daysEl.textContent = format(days);
  hoursEl.textContent = format(hours);
  minutesEl.textContent = format(minutes);
  secondsEl.textContent = format(seconds);
}

startBtn.addEventListener('click', () => {
  // clear previous timer
  if (timerId) clearInterval(timerId);

  const value = targetInput.value;
  if (!value) {
    alert('Please choose a future date/time first.');
    return;
  }

  const endTs = new Date(value).getTime();
  if (isNaN(endTs) || endTs < Date.now()) {
    alert('Please choose a *future* time.');
    return;
  }

  // update immediately then every second
  tick(endTs);
  timerId = setInterval(() => tick(endTs), 1000);
});

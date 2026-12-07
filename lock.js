// ---- Passcode lock ----
const PASSCODE = '19012008';   // <-- set your passcode here

const lock = document.getElementById('lock');
const lockForm = document.getElementById('lockForm');
const input = document.getElementById('passcode');
const errorEl = document.getElementById('lockError');

lockForm.addEventListener('submit', e => {
  e.preventDefault();

  if (input.value.trim().toLowerCase() === PASSCODE.toLowerCase()) {
    try {
      sessionStorage.setItem('unlocked', '1');
      sessionStorage.removeItem('musicTime');   // song starts fresh
    } catch (err) {}

    lock.classList.add('hide');
    setTimeout(() => { window.location.href = 'birthday.html'; }, 1300);
  } else {
    errorEl.textContent = 'try again baka';
    input.value = '';
    lockForm.classList.remove('shake');
    void lockForm.offsetWidth;   // restarts the shake animation
    lockForm.classList.add('shake');
  }
});
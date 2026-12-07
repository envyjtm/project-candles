// ---- Set her name here ----
const HER_NAME = 'mary baby (:';
document.getElementById('name').textContent = HER_NAME;

// ---- Balloons and confetti ----
const party = document.getElementById('party');
const balloonColors = ['#f7a8c0', '#d9628b', '#ffcad4', '#f4acb7', '#ffb3c8', '#e8a0bf'];
const confettiColors = ['#f7a8c0', '#d9628b', '#ffd166', '#a0e7e5', '#ffffff', '#c3b1e1'];
const pick = arr => arr[Math.floor(Math.random() * arr.length)];

function spawnBalloon() {
  const b = document.createElement('div');
  b.className = 'balloon';
  b.style.left = Math.random() * 95 + 'vw';
  b.style.background = pick(balloonColors);
  b.style.animationDuration = 8 + Math.random() * 6 + 's';
  b.style.setProperty('--drift', (Math.random() * 120 - 60) + 'px');
  b.style.setProperty('--spin', (Math.random() * 30 - 15) + 'deg');
  party.appendChild(b);
  setTimeout(() => b.remove(), 15000);
}

function spawnConfetti() {
  const c = document.createElement('div');
  c.className = 'confetti';
  c.style.left = Math.random() * 100 + 'vw';
  c.style.background = pick(confettiColors);
  c.style.animationDuration = 4 + Math.random() * 4 + 's';
  c.style.setProperty('--drift', (Math.random() * 200 - 100) + 'px');
  c.style.setProperty('--spin', (Math.random() * 1080) + 'deg');
  party.appendChild(c);
  setTimeout(() => c.remove(), 9000);
}

function startParty() {
  for (let i = 0; i < 60; i++) setTimeout(spawnConfetti, i * 40);
  for (let i = 0; i < 8; i++) setTimeout(spawnBalloon, i * 300);
  setInterval(spawnBalloon, 1500);
  setInterval(spawnConfetti, 150);
}

startParty();

// ---- Music (fadeTo / playMusic live in music.js) ----
const bgm = document.getElementById('bgm');
playMusic(bgm);

// ---- Go to the next page ----
const nextBtn = document.getElementById('nextBtn');

nextBtn.addEventListener('click', () => {
  nextBtn.disabled = true;
  document.body.classList.add('leaving');
  fadeTo(bgm, 0, 1500);

  setTimeout(() => {
    saveMusicTime(bgm);
    window.location.href = 'index2.html';
  }, 1600);
});

// If she presses Back, make sure the page isn't stuck faded out
window.addEventListener('pageshow', e => {
  if (e.persisted) document.body.classList.remove('leaving');
});
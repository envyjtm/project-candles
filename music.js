const MUSIC_VOLUME = 0.1;
let fadeTimer;

function fadeTo(audio, target, duration = 3000) {
  clearInterval(fadeTimer);
  const steps = 30;
  const stepTime = duration / steps;
  const change = (target - audio.volume) / steps;

  fadeTimer = setInterval(() => {
    const next = audio.volume + change;
    audio.volume = Math.min(1, Math.max(0, next));

    const done = change > 0 ? audio.volume >= target : audio.volume <= target;
    if (done) {
      audio.volume = target;
      clearInterval(fadeTimer);
      if (target === 0) audio.pause();
    }
  }, stepTime);
}

// Remember where the song was, so the next page can carry on from there
function saveMusicTime(audio) {
  try { sessionStorage.setItem('musicTime', audio.currentTime); } catch (e) {}
}

// Start the song (resuming if it was already playing on the last page) and fade it in
function playMusic(audio) {
  let t = 0;
  try { t = parseFloat(sessionStorage.getItem('musicTime')) || 0; } catch (e) {}
  const fadeMs = t ? 3000 : 10000;   // first time: your slow 10s fade

  audio.volume = 0;

  const begin = () => {
    if (t) audio.currentTime = t;
    return audio.play().then(() => fadeTo(audio, MUSIC_VOLUME, fadeMs));
  };

  const go = () => begin().catch(() => {
    // Browser blocked autoplay: start on her first tap instead
    const retry = () => begin().catch(() => {});
    document.addEventListener('click', retry, { once: true });
    document.addEventListener('touchstart', retry, { once: true });
  });

  if (audio.readyState === 0) {
    audio.addEventListener('loadedmetadata', go, { once: true });
    audio.load();
  } else {
    go();
  }
}
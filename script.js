// Cyberpunk 2077 — Netrunner Cyberdeck (Aldo Faturrachman)
// Built-in Offline Soundtrack: assets/bgm.wav ("Night City Netrunner Protocol — Cyberpunk Darksynth OST")

let bgmVolume = 0.85;
let bgmActive = false;

const bgmAudio = new Audio('assets/bgm.wav');
bgmAudio.loop = true;
bgmAudio.volume = bgmVolume;

function updateAudioUI() {
  const btn = document.getElementById('btn-bgm-toggle');
  const eq = document.getElementById('cp-eq');
  if (btn) btn.textContent = bgmActive ? '❚❚ BGM' : '▶ BGM';
  if (eq) eq.classList.toggle('paused', !bgmActive);
}

function startBgm() {
  bgmAudio.volume = bgmVolume;
  bgmAudio.play().then(() => {
    bgmActive = true;
    updateAudioUI();
  }).catch(() => {
    bgmActive = false;
    updateAudioUI();
  });
}

function pauseBgm() {
  bgmAudio.pause();
  bgmActive = false;
  updateAudioUI();
}

bgmAudio.addEventListener('play', () => {
  bgmActive = true;
  updateAudioUI();
});

bgmAudio.addEventListener('pause', () => {
  bgmActive = false;
  updateAudioUI();
});

document.getElementById('btn-bgm-toggle').addEventListener('click', () => {
  if (bgmActive) pauseBgm();
  else startBgm();
});

document.getElementById('bgm-volume').addEventListener('input', (e) => {
  bgmVolume = Number(e.target.value) / 100;
  bgmAudio.volume = bgmVolume;
});

// Optional: User can also swap in their own custom MP3 from device via "+ MP3" in the top bar
document.getElementById('mp3-upload').addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;
  pauseBgm();
  bgmAudio.src = URL.createObjectURL(file);
  bgmAudio.load();
  document.querySelector('.ticker-song').textContent = file.name;
  startBgm();
});

// Jack In Transition -> Starts built-in Cyberpunk Darksynth soundtrack immediately
document.getElementById('btn-jack-in').addEventListener('click', () => {
  document.getElementById('cp-intro').classList.remove('active');
  startBgm();
});

document.getElementById('btn-replay-breach').addEventListener('click', () => {
  document.getElementById('cp-intro').classList.add('active');
});

// Cyberdeck Module Switching
document.querySelectorAll('.cp-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.cp-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.cp-panel').forEach(p => p.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById(tab.dataset.target).classList.add('active');
  });
});

// Copy Discord ID
document.getElementById('copy-discord').addEventListener('click', () => {
  navigator.clipboard?.writeText('kiro._1');
  document.getElementById('copy-toast').textContent = '> [SYSTEM] Discord ID "kiro._1" berhasil disalin ke clipboard.';
});

// Direct Transmission Form
document.getElementById('net-msg-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const sender = document.getElementById('sender-name').value;
  document.getElementById('copy-toast').textContent = `> [UPLINK SENT] Transmisi dari ${sender} berhasil dikirim ke Cyberdeck Aldo Faturrachman.`;
  e.target.reset();
});

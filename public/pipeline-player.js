const figure = document.querySelector('.pipeline-capacity');
const video = figure.querySelector('video');
const chart = figure.querySelector('picture');
const controls = figure.querySelector('.schedule-controls');
const toggle = controls.querySelector('button');
const slider = controls.querySelector('input');
const elapsed = controls.querySelector('span');
const motion = matchMedia('(prefers-reduced-motion: reduce)');

let wantsPlay = !motion.matches;
let visible = false;
let frame;

function updateTime() {
  const seconds = Math.floor(video.currentTime);
  elapsed.textContent = '0:' + String(seconds).padStart(2, '0');
  slider.value = video.currentTime;
}

function syncControls() {
  toggle.textContent = video.paused ? '▶' : 'Ⅱ';
  toggle.setAttribute('aria-label', video.paused ? 'Play animation' : 'Pause animation');
  cancelAnimationFrame(frame);
  function tick() {
    updateTime();
    if (!video.paused) frame = requestAnimationFrame(tick);
  }
  tick();
}

function playback() {
  if (visible && wantsPlay) video.play().catch(syncControls);
  else video.pause();
}

toggle.onclick = () => {
  wantsPlay = video.paused;
  visible = true;
  playback();
};
slider.oninput = () => {
  wantsPlay = false;
  video.pause();
  video.currentTime = slider.valueAsNumber;
  updateTime();
};
video.onplay = video.onpause = syncControls;
video.onloadedmetadata = () => {
  slider.max = video.duration;
  slider.disabled = false;
};
function showMovie() {
  chart.hidden = true;
  video.hidden = false;
}
video.onloadeddata = showMovie;
motion.onchange = () => {
  wantsPlay = !motion.matches;
  playback();
};

// Keep the static capacity example if playback is unsupported or the video fails.
const observer = new IntersectionObserver(([entry]) => {
  visible = entry.intersectionRatio >= 0.4;
  if (visible && video.preload === 'none' && !motion.matches) video.preload = 'metadata';
  playback();
}, { threshold: 0.4 });
video.onerror = () => {
  observer.disconnect();
  cancelAnimationFrame(frame);
  video.hidden = controls.hidden = true;
  chart.hidden = false;
};
if (video.canPlayType('video/mp4') && !video.error) {
  slider.disabled = true;
  if (!motion.matches) showMovie();
  controls.hidden = false;
  observer.observe(figure);
}

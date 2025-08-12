(() => {
  const display = document.getElementById('display');
  const startBtn = document.getElementById('startBtn');
  const pauseBtn = document.getElementById('pauseBtn');
  const resetBtn = document.getElementById('resetBtn');
  const lapBtn = document.getElementById('lapBtn');
  const lapsList = document.getElementById('laps');

  let startTime = 0;        // time when run started (performance.now)
  let elapsed = 0;          // elapsed ms (when paused or during run)
  let rafId = null;
  let running = false;

  function formatTime(ms) {
    // Show hh:mm:ss.cc (centiseconds)
    const totalCentis = Math.floor(ms / 10);
    const centi = totalCentis % 100;
    const totalSeconds = Math.floor(totalCentis / 100);
    const sec = totalSeconds % 60;
    const totalMinutes = Math.floor(totalSeconds / 60);
    const min = totalMinutes % 60;
    const hr = Math.floor(totalMinutes / 60);

    const HH = String(hr).padStart(2, '0');
    const MM = String(min).padStart(2, '0');
    const SS = String(sec).padStart(2, '0');
    const CC = String(centi).padStart(2, '0');

    return `${HH}:${MM}:${SS}.${CC}`;
  }

  function update() {
    const now = performance.now();
    elapsed = now - startTime;
    display.textContent = formatTime(elapsed);
    rafId = requestAnimationFrame(update);
  }

  startBtn.addEventListener('click', () => {
    if (!running) {
      startTime = performance.now() - elapsed; // resume from elapsed
      running = true;
      rafId = requestAnimationFrame(update);
      startBtn.disabled = true;
      pauseBtn.disabled = false;
      resetBtn.disabled = false;
      lapBtn.disabled = false;
    }
  });

  pauseBtn.addEventListener('click', () => {
    if (running) {
      running = false;
      cancelAnimationFrame(rafId);
      rafId = null;
      // elapsed already updated by update()
      startBtn.disabled = false;
      pauseBtn.disabled = true;
    }
  });

  resetBtn.addEventListener('click', () => {
    running = false;
    cancelAnimationFrame(rafId);
    rafId = null;
    elapsed = 0;
    display.textContent = '00:00:00.00';
    startBtn.disabled = false;
    pauseBtn.disabled = true;
    resetBtn.disabled = true;
    lapBtn.disabled = true;
    lapsList.innerHTML = '';
  });

  lapBtn.addEventListener('click', () => {
    const li = document.createElement('li');
    li.textContent = formatTime(elapsed);
    lapsList.prepend(li);
  });

  // small keyboard helpers
  document.addEventListener('keydown', (e) => {
    if (e.code === 'Space') {
      e.preventDefault();
      if (running) pauseBtn.click(); else startBtn.click();
    } else if (e.key.toLowerCase() === 'r') {
      resetBtn.click();
    } else if (e.key.toLowerCase() === 'l') {
      if (!lapBtn.disabled) lapBtn.click();
    }
  });
})();

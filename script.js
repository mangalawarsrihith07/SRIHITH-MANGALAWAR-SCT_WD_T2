/* ═══════════════════════════════════════════════════════════════
   QUANTUM STOPWATCH — script.js
   Futuristic Precision Timer · Vanilla ES6
   ═══════════════════════════════════════════════════════════════ */

(() => {
  'use strict';

  /* ── DOM References ── */
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => document.querySelectorAll(sel);

  const dom = {
    hours:        $('#hours'),
    minutes:      $('#minutes'),
    seconds:      $('#seconds'),
    milliseconds: $('#milliseconds'),
    startBtn:     $('#startBtn'),
    pauseBtn:     $('#pauseBtn'),
    resumeBtn:    $('#resumeBtn'),
    lapBtn:       $('#lapBtn'),
    resetBtn:     $('#resetBtn'),
    timerCard:    $('#timerCard'),
    statusBadge:  $('#statusBadge'),
    ringProgress: $('#ringProgress'),
    lapsList:     $('#lapsList'),
    lapsEmpty:    $('#lapsEmpty'),
    themeToggle:  $('#themeToggle'),
    soundToggle:  $('#soundToggle'),
    fullscreenBtn:$('#fullscreenBtn'),
    canvas:       $('#particleCanvas'),
    // Stats
    statElapsed:  $('#statElapsed'),
    statLaps:     $('#statLaps'),
    statFastest:  $('#statFastest'),
    statSlowest:  $('#statSlowest'),
    statAverage:  $('#statAverage'),
  };

  /* ── State ── */
  const state = {
    running: false,
    paused: false,
    startTime: 0,
    elapsed: 0,
    pausedElapsed: 0,
    rafId: null,
    laps: [],           // { lapTime, splitTime } in ms
    lastLapTime: 0,
    soundEnabled: true,
  };

  const RING_CIRCUMFERENCE = 2 * Math.PI * 120; // r=120

  /* ═══════════════════ Timer Core ═══════════════════ */

  function startTimer() {
    state.startTime = performance.now() - state.pausedElapsed;
    state.running = true;
    state.paused = false;
    tick();
    updateUI('running');
    playSound('start');
  }

  function pauseTimer() {
    state.running = false;
    state.paused = true;
    state.pausedElapsed = state.elapsed;
    cancelAnimationFrame(state.rafId);
    updateUI('paused');
    playSound('pause');
  }

  function resumeTimer() {
    state.startTime = performance.now() - state.pausedElapsed;
    state.running = true;
    state.paused = false;
    tick();
    updateUI('running');
    playSound('start');
  }

  function resetTimer() {
    state.running = false;
    state.paused = false;
    state.elapsed = 0;
    state.pausedElapsed = 0;
    state.laps = [];
    state.lastLapTime = 0;
    cancelAnimationFrame(state.rafId);
    renderTime(0);
    updateRing(0);
    updateUI('ready');
    clearLaps();
    updateStats();
    playSound('reset');
  }

  function tick() {
    state.elapsed = performance.now() - state.startTime;
    state.pausedElapsed = state.elapsed;
    renderTime(state.elapsed);
    updateRing(state.elapsed);
    updateStatElapsed(state.elapsed);
    state.rafId = requestAnimationFrame(tick);
  }

  /* ── Render Time ── */
  function renderTime(ms) {
    const total = Math.floor(ms);
    const h  = Math.floor(total / 3600000);
    const m  = Math.floor((total % 3600000) / 60000);
    const s  = Math.floor((total % 60000) / 1000);
    const cs = Math.floor((total % 1000) / 10);

    dom.hours.textContent        = String(h).padStart(2, '0');
    dom.minutes.textContent      = String(m).padStart(2, '0');
    dom.seconds.textContent      = String(s).padStart(2, '0');
    dom.milliseconds.textContent = String(cs).padStart(2, '0');
  }

  function formatTime(ms) {
    const total = Math.floor(ms);
    const m  = Math.floor((total % 3600000) / 60000);
    const s  = Math.floor((total % 60000) / 1000);
    const cs = Math.floor((total % 1000) / 10);
    return `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}.${String(cs).padStart(2,'0')}`;
  }

  function formatTimeFull(ms) {
    const total = Math.floor(ms);
    const h  = Math.floor(total / 3600000);
    const m  = Math.floor((total % 3600000) / 60000);
    const s  = Math.floor((total % 60000) / 1000);
    return `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
  }

  /* ── Ring Progress ── */
  function updateRing(ms) {
    // One full revolution every 60 seconds
    const fraction = (ms % 60000) / 60000;
    const offset = RING_CIRCUMFERENCE * (1 - fraction);
    dom.ringProgress.style.strokeDasharray = RING_CIRCUMFERENCE;
    dom.ringProgress.style.strokeDashoffset = offset;
  }

  /* ═══════════════════ Laps ═══════════════════ */

  function recordLap() {
    if (!state.running) return;

    const splitTime = state.elapsed;
    const lapTime = splitTime - state.lastLapTime;
    state.lastLapTime = splitTime;

    state.laps.push({ lapTime, splitTime });
    renderLaps();
    updateStats();
    playSound('lap');
  }

  function renderLaps() {
    // Determine fastest / slowest
    let fastestIdx = -1, slowestIdx = -1;
    if (state.laps.length >= 2) {
      let min = Infinity, max = -Infinity;
      state.laps.forEach((l, i) => {
        if (l.lapTime < min) { min = l.lapTime; fastestIdx = i; }
        if (l.lapTime > max) { max = l.lapTime; slowestIdx = i; }
      });
    }

    dom.lapsEmpty.style.display = state.laps.length ? 'none' : 'flex';

    // Build rows (newest first)
    const rows = state.laps.map((l, i) => {
      const num = i + 1;
      let cls = 'lap-row';
      if (i === fastestIdx) cls += ' fastest';
      if (i === slowestIdx) cls += ' slowest';
      return `<div class="${cls}" style="animation-delay:${0}ms">
        <span class="lap-num">${String(num).padStart(2,'0')}</span>
        <span>${formatTime(l.lapTime)}</span>
        <span>${formatTime(l.splitTime)}</span>
      </div>`;
    }).reverse();

    dom.lapsList.innerHTML = (dom.lapsEmpty.style.display === 'none' ? '' : dom.lapsEmpty.outerHTML) + rows.join('');
  }

  function clearLaps() {
    dom.lapsList.innerHTML = '';
    dom.lapsEmpty.style.display = 'flex';
    dom.lapsList.appendChild(dom.lapsEmpty);
  }

  /* ═══════════════════ Stats ═══════════════════ */

  function updateStatElapsed(ms) {
    dom.statElapsed.textContent = formatTimeFull(ms);
  }

  function updateStats() {
    dom.statLaps.textContent = state.laps.length;

    if (state.laps.length === 0) {
      dom.statFastest.textContent = '--:--';
      dom.statSlowest.textContent = '--:--';
      dom.statAverage.textContent = '--:--';
      dom.statElapsed.textContent = '00:00:00';
      return;
    }

    const times = state.laps.map(l => l.lapTime);
    const fastest = Math.min(...times);
    const slowest = Math.max(...times);
    const avg = times.reduce((a,b) => a + b, 0) / times.length;

    dom.statFastest.textContent = formatTime(fastest);
    dom.statSlowest.textContent = formatTime(slowest);
    dom.statAverage.textContent = formatTime(avg);
  }

  /* ═══════════════════ UI State ═══════════════════ */

  function updateUI(mode) {
    const card = dom.timerCard;
    const badge = dom.statusBadge;

    card.classList.remove('running', 'paused');
    badge.classList.remove('running', 'paused');

    // Button visibility
    dom.startBtn.classList.add('hidden');
    dom.pauseBtn.classList.add('hidden');
    dom.resumeBtn.classList.add('hidden');

    switch (mode) {
      case 'running':
        card.classList.add('running');
        badge.classList.add('running');
        badge.querySelector('.status-text').textContent = 'Running';
        dom.pauseBtn.classList.remove('hidden');
        dom.lapBtn.disabled = false;
        dom.resetBtn.disabled = false;
        break;
      case 'paused':
        card.classList.add('paused');
        badge.classList.add('paused');
        badge.querySelector('.status-text').textContent = 'Paused';
        dom.resumeBtn.classList.remove('hidden');
        dom.lapBtn.disabled = true;
        dom.resetBtn.disabled = false;
        break;
      case 'ready':
      default:
        badge.querySelector('.status-text').textContent = 'Ready';
        dom.startBtn.classList.remove('hidden');
        dom.lapBtn.disabled = true;
        dom.resetBtn.disabled = true;
        break;
    }
  }

  /* ═══════════════════ Sound FX (Web Audio) ═══════════════════ */

  let audioCtx = null;

  function getAudioCtx() {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    return audioCtx;
  }

  function playSound(type) {
    if (!state.soundEnabled) return;
    try {
      const ctx = getAudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);

      switch (type) {
        case 'start':
          osc.frequency.setValueAtTime(880, ctx.currentTime);
          osc.frequency.exponentialRampToValueAtTime(1320, ctx.currentTime + 0.08);
          gain.gain.setValueAtTime(0.12, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);
          osc.start(ctx.currentTime);
          osc.stop(ctx.currentTime + 0.15);
          break;
        case 'pause':
          osc.frequency.setValueAtTime(660, ctx.currentTime);
          osc.frequency.exponentialRampToValueAtTime(440, ctx.currentTime + 0.12);
          gain.gain.setValueAtTime(0.1, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);
          osc.start(ctx.currentTime);
          osc.stop(ctx.currentTime + 0.15);
          break;
        case 'lap':
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(1047, ctx.currentTime);
          gain.gain.setValueAtTime(0.08, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1);
          osc.start(ctx.currentTime);
          osc.stop(ctx.currentTime + 0.1);
          break;
        case 'reset':
          osc.frequency.setValueAtTime(440, ctx.currentTime);
          osc.frequency.exponentialRampToValueAtTime(220, ctx.currentTime + 0.2);
          gain.gain.setValueAtTime(0.1, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);
          osc.start(ctx.currentTime);
          osc.stop(ctx.currentTime + 0.25);
          break;
      }
    } catch (_) {
      // Silently fail
    }
  }

  /* ═══════════════════ Ripple Effect ═══════════════════ */

  function createRipple(e, btn) {
    const circle = document.createElement('span');
    const diameter = Math.max(btn.clientWidth, btn.clientHeight);
    const rect = btn.getBoundingClientRect();
    circle.style.width = circle.style.height = `${diameter}px`;
    circle.style.left = `${e.clientX - rect.left - diameter / 2}px`;
    circle.style.top  = `${e.clientY - rect.top - diameter / 2}px`;
    circle.classList.add('ripple');
    const existing = btn.querySelector('.ripple');
    if (existing) existing.remove();
    btn.appendChild(circle);
    setTimeout(() => circle.remove(), 600);
  }

  /* ═══════════════════ Theme Toggle ═══════════════════ */

  function toggleTheme() {
    const html = document.documentElement;
    const current = html.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    localStorage.setItem('qs-theme', next);

    const icon = dom.themeToggle.querySelector('i');
    icon.className = next === 'dark' ? 'fa-solid fa-moon' : 'fa-solid fa-sun';
  }

  function loadTheme() {
    const saved = localStorage.getItem('qs-theme') || 'dark';
    document.documentElement.setAttribute('data-theme', saved);
    const icon = dom.themeToggle.querySelector('i');
    icon.className = saved === 'dark' ? 'fa-solid fa-moon' : 'fa-solid fa-sun';
  }

  /* ═══════════════════ Sound Toggle ═══════════════════ */

  function toggleSound() {
    state.soundEnabled = !state.soundEnabled;
    const icon = dom.soundToggle.querySelector('i');
    icon.className = state.soundEnabled ? 'fa-solid fa-volume-high' : 'fa-solid fa-volume-xmark';
    dom.soundToggle.classList.toggle('active', !state.soundEnabled);
  }

  /* ═══════════════════ Fullscreen ═══════════════════ */

  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
      dom.fullscreenBtn.querySelector('i').className = 'fa-solid fa-compress';
    } else {
      document.exitFullscreen();
      dom.fullscreenBtn.querySelector('i').className = 'fa-solid fa-expand';
    }
  }

  /* ═══════════════════ Particle Canvas ═══════════════════ */

  function initParticles() {
    const canvas = dom.canvas;
    const ctx = canvas.getContext('2d');
    let particles = [];
    const PARTICLE_COUNT = 50;

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }

    function createParticle() {
      return {
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        size: Math.random() * 2 + 0.5,
        alpha: Math.random() * 0.4 + 0.1,
        color: ['#7C3AED','#D946EF','#22D3EE','#2DD4BF'][Math.floor(Math.random() * 4)],
      };
    }

    function init() {
      resize();
      particles = Array.from({ length: PARTICLE_COUNT }, createParticle);
    }

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;

        // Wrap
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.fill();
      });

      ctx.globalAlpha = 1;

      // Draw subtle connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = particles[i].color;
            ctx.globalAlpha = 0.04 * (1 - dist / 120);
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
      ctx.globalAlpha = 1;

      requestAnimationFrame(animate);
    }

    window.addEventListener('resize', resize);
    init();
    animate();
  }

  /* ═══════════════════ Event Listeners ═══════════════════ */

  function init() {
    loadTheme();
    initParticles();

    // Buttons
    dom.startBtn.addEventListener('click', (e) => {
      createRipple(e, dom.startBtn);
      startTimer();
    });
    dom.pauseBtn.addEventListener('click', (e) => {
      createRipple(e, dom.pauseBtn);
      pauseTimer();
    });
    dom.resumeBtn.addEventListener('click', (e) => {
      createRipple(e, dom.resumeBtn);
      resumeTimer();
    });
    dom.lapBtn.addEventListener('click', (e) => {
      createRipple(e, dom.lapBtn);
      recordLap();
    });
    dom.resetBtn.addEventListener('click', (e) => {
      createRipple(e, dom.resetBtn);
      resetTimer();
    });

    // Top bar
    dom.themeToggle.addEventListener('click', toggleTheme);
    dom.soundToggle.addEventListener('click', toggleSound);
    dom.fullscreenBtn.addEventListener('click', toggleFullscreen);

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
      // Ignore if user is typing in an input
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

      switch (e.code) {
        case 'Space':
          e.preventDefault();
          if (!state.running && !state.paused) {
            startTimer();
          } else if (state.running) {
            pauseTimer();
          } else if (state.paused) {
            resumeTimer();
          }
          break;
        case 'KeyL':
          e.preventDefault();
          recordLap();
          break;
        case 'KeyR':
          e.preventDefault();
          resetTimer();
          break;
      }
    });

    // Fullscreen change listener
    document.addEventListener('fullscreenchange', () => {
      const icon = dom.fullscreenBtn.querySelector('i');
      icon.className = document.fullscreenElement ? 'fa-solid fa-compress' : 'fa-solid fa-expand';
    });
  }

  // Boot
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

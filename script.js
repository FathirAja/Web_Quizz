/* ============================================================
   CodeQuiz — Premium Web Dev Quiz
   script.js — Full Application Logic
   ============================================================ */

'use strict';

// ============================================================
// QUIZ DATA — 20 Questions (HTML, CSS, PHP)
// ============================================================
const QUESTIONS = [
  // ===== HTML =====
  {
    id: 1,
    topic: 'HTML',
    difficulty: 'basic',
    question: 'Kepanjangan dari HTML adalah...',
    options: [
      'Hyper Text Makeup Language',
      'Hyper Text Markup Language',
      'High Tech Modern Language',
      'Home Tool Markup Language',
      'Hyper Transfer Markup Language'
    ],
    answer: 1
  },
  {
    id: 2,
    topic: 'HTML',
    difficulty: 'basic',
    question: 'Tag HTML yang digunakan untuk membuat paragraf adalah...',
    options: [
      '<code>&lt;paragraph&gt;</code>',
      '<code>&lt;text&gt;</code>',
      '<code>&lt;p&gt;</code>',
      '<code>&lt;par&gt;</code>',
      '<code>&lt;pg&gt;</code>'
    ],
    answer: 2
  },
  {
    id: 3,
    topic: 'HTML',
    difficulty: 'basic',
    question: 'Tag HTML yang digunakan untuk membuat judul terbesar (Heading 1) adalah...',
    options: [
      '<code>&lt;head&gt;</code>',
      '<code>&lt;title&gt;</code>',
      '<code>&lt;h6&gt;</code>',
      '<code>&lt;h1&gt;</code>',
      '<code>&lt;big&gt;</code>'
    ],
    answer: 3
  },
  {
    id: 4,
    topic: 'HTML',
    difficulty: 'basic',
    question: 'Tag HTML yang digunakan untuk menampilkan gambar adalah...',
    options: [
      '<code>&lt;picture&gt;</code>',
      '<code>&lt;image&gt;</code>',
      '<code>&lt;photo&gt;</code>',
      '<code>&lt;img&gt;</code>',
      '<code>&lt;src&gt;</code>'
    ],
    answer: 3
  },
  {
    id: 5,
    topic: 'HTML',
    difficulty: 'basic',
    question: 'Tag HTML yang digunakan untuk membuat daftar tak berurutan (bullet list) adalah...',
    options: [
      '<code>&lt;ol&gt;</code>',
      '<code>&lt;list&gt;</code>',
      '<code>&lt;ul&gt;</code>',
      '<code>&lt;dl&gt;</code>',
      '<code>&lt;li&gt;</code>'
    ],
    answer: 2
  },
  {
    id: 6,
    topic: 'HTML',
    difficulty: 'basic',
    question: 'Tag HTML yang digunakan untuk membuat tautan (link) ke halaman lain adalah...',
    options: [
      '<code>&lt;link&gt;</code>',
      '<code>&lt;url&gt;</code>',
      '<code>&lt;href&gt;</code>',
      '<code>&lt;a&gt;</code>',
      '<code>&lt;nav&gt;</code>'
    ],
    answer: 3
  },
  {
    id: 7,
    topic: 'HTML',
    difficulty: 'basic',
    question: 'Cara yang benar untuk menulis komentar di HTML adalah...',
    options: [
      '<code>// ini komentar</code>',
      '<code>/* ini komentar */</code>',
      '<code># ini komentar</code>',
      '<code>&lt;!-- ini komentar --&gt;</code>',
      '<code>-- ini komentar --</code>'
    ],
    answer: 3
  },
  // ===== CSS =====
  {
    id: 8,
    topic: 'CSS',
    difficulty: 'basic',
    question: 'Kepanjangan dari CSS adalah...',
    options: [
      'Creative Style Sheet',
      'Colorful Style Sheet',
      'Cascading Style Sheet',
      'Computer Style Syntax',
      'Cascading Syntax Sheet'
    ],
    answer: 2
  },
  {
    id: 9,
    topic: 'CSS',
    difficulty: 'basic',
    question: 'Properti CSS yang digunakan untuk mengubah warna teks adalah...',
    options: [
      '<code>text-color</code>',
      '<code>font-color</code>',
      '<code>foreground</code>',
      '<code>color</code>',
      '<code>tint</code>'
    ],
    answer: 3
  },
  {
    id: 10,
    topic: 'CSS',
    difficulty: 'basic',
    question: 'Properti CSS yang digunakan untuk mengubah warna latar belakang elemen adalah...',
    options: [
      '<code>bg-color</code>',
      '<code>background-color</code>',
      '<code>color-background</code>',
      '<code>back-color</code>',
      '<code>fill</code>'
    ],
    answer: 1
  },
  {
    id: 11,
    topic: 'CSS',
    difficulty: 'basic',
    question: 'Properti CSS yang digunakan untuk mengatur ukuran huruf adalah...',
    options: [
      '<code>text-size</code>',
      '<code>font-size</code>',
      '<code>letter-size</code>',
      '<code>size</code>',
      '<code>font-weight</code>'
    ],
    answer: 1
  },
  {
    id: 12,
    topic: 'CSS',
    difficulty: 'basic',
    question: 'Selector CSS yang digunakan untuk memilih elemen berdasarkan nama CLASS adalah...',
    options: [
      '<code>#nama-class</code>',
      '<code>*nama-class</code>',
      '<code>.nama-class</code>',
      '<code>@nama-class</code>',
      '<code>&amp;nama-class</code>'
    ],
    answer: 2
  },
  {
    id: 13,
    topic: 'CSS',
    difficulty: 'basic',
    question: 'Properti CSS yang digunakan agar teks menjadi tebal (bold) adalah...',
    options: [
      '<code>font-style: bold</code>',
      '<code>text-weight: bold</code>',
      '<code>font-bold: true</code>',
      '<code>font-weight: bold</code>',
      '<code>text-style: bold</code>'
    ],
    answer: 3
  },
  {
    id: 14,
    topic: 'CSS',
    difficulty: 'basic',
    question: 'Properti CSS yang mengatur jarak di DALAM elemen (antara konten dan border) adalah...',
    options: [
      '<code>margin</code>',
      '<code>border</code>',
      '<code>spacing</code>',
      '<code>gap</code>',
      '<code>padding</code>'
    ],
    answer: 4
  },
  // ===== PHP =====
  {
    id: 15,
    topic: 'PHP',
    difficulty: 'basic',
    question: 'Cara yang benar untuk membuat variabel di PHP adalah...',
    options: [
      '<code>var nama = "Budi"</code>',
      '<code>let nama = "Budi"</code>',
      '<code>dim nama = "Budi"</code>',
      '<code>$nama = "Budi"</code>',
      '<code>@nama = "Budi"</code>'
    ],
    answer: 3
  },
  {
    id: 16,
    topic: 'PHP',
    difficulty: 'basic',
    question: 'Perintah PHP yang digunakan untuk menampilkan teks ke layar adalah...',
    options: [
      '<code>print_text()</code>',
      '<code>console.log()</code>',
      '<code>display()</code>',
      '<code>show()</code>',
      '<code>echo</code>'
    ],
    answer: 4
  },
  {
    id: 17,
    topic: 'PHP',
    difficulty: 'basic',
    question: 'Tanda yang digunakan untuk mengakhiri setiap pernyataan (statement) di PHP adalah...',
    options: [
      '. (titik)',
      ': (titik dua)',
      ', (koma)',
      '! (tanda seru)',
      '; (titik koma)'
    ],
    answer: 4
  },
  {
    id: 18,
    topic: 'PHP',
    difficulty: 'basic',
    question: 'Cara penulisan komentar satu baris yang benar di PHP adalah...',
    options: [
      '<code>&lt;!-- ini komentar --&gt;</code>',
      '<code>/* ini komentar */</code>',
      '<code>** ini komentar</code>',
      '<code>## ini komentar</code>',
      '<code>// ini komentar</code>'
    ],
    answer: 4
  },
  {
    id: 19,
    topic: 'PHP',
    difficulty: 'basic',
    question: 'Operator yang digunakan untuk menggabungkan dua buah string di PHP adalah...',
    options: [
      '+ (plus)',
      '& (ampersand)',
      '* (bintang)',
      '. (titik)',
      '~ (tilde)'
    ],
    answer: 3
  },
  {
    id: 20,
    topic: 'PHP',
    difficulty: 'basic',
    question: 'Superglobal PHP yang digunakan untuk mengambil data kiriman dari formulir dengan method POST adalah...',
    options: [
      '<code>$_DATA</code>',
      '<code>$_FORM</code>',
      '<code>$_INPUT</code>',
      '<code>$_REQUEST</code>',
      '<code>$_POST</code>'
    ],
    answer: 4
  }
];

// ============================================================
// AUDIO ENGINE
// ============================================================
const AudioEngine = (() => {
  let ctx = null;
  let muted = false;
  let volume = 0.4;
  let bgGainNode = null;
  let bgPlaying = false;

  function getCtx() {
    if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
    return ctx;
  }

  function playTone(freq, duration, type = 'sine', vol = 0.3) {
    if (muted) return;
    try {
      const c = getCtx();
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.connect(gain);
      gain.connect(c.destination);
      osc.type = type;
      osc.frequency.setValueAtTime(freq, c.currentTime);
      gain.gain.setValueAtTime(vol * volume, c.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, c.currentTime + duration);
      osc.start(c.currentTime);
      osc.stop(c.currentTime + duration);
    } catch(e) {}
  }

  function playClick() {
    playTone(880, 0.06, 'square', 0.15);
  }

  function playSelect() {
    playTone(440, 0.08, 'sine', 0.25);
    setTimeout(() => playTone(660, 0.1, 'sine', 0.2), 60);
  }

  function playSubmit() {
    [523, 659, 784, 1047].forEach((f, i) => {
      setTimeout(() => playTone(f, 0.15, 'sine', 0.3), i * 80);
    });
  }

  function playWrong() {
    playTone(200, 0.2, 'sawtooth', 0.2);
    setTimeout(() => playTone(150, 0.3, 'sawtooth', 0.15), 150);
  }

  function playComplete(score) {
    if (score >= 70) {
      [523, 659, 784, 1047, 1318].forEach((f, i) => {
        setTimeout(() => playTone(f, 0.2, 'triangle', 0.35), i * 100);
      });
    } else {
      [392, 330, 262].forEach((f, i) => {
        setTimeout(() => playTone(f, 0.25, 'sine', 0.25), i * 120);
      });
    }
  }

  function startAmbient() {
    if (bgPlaying || muted) return;
    bgPlaying = true;
    try {
      const c = getCtx();
      bgGainNode = c.createGain();
      bgGainNode.gain.setValueAtTime(0.03 * volume, c.currentTime);
      bgGainNode.connect(c.destination);

      const bufferSize = c.sampleRate * 2;
      const buffer = c.createBuffer(1, bufferSize, c.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * 0.5;
      }

      const noise = c.createBufferSource();
      noise.buffer = buffer;
      noise.loop = true;

      const filter = c.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 200;

      noise.connect(filter);
      filter.connect(bgGainNode);
      noise.start();
    } catch(e) {}
  }

  function setMuted(val) {
    muted = val;
    if (bgGainNode) {
      bgGainNode.gain.setValueAtTime(muted ? 0 : 0.03 * volume, getCtx().currentTime);
    }
  }

  function setVolume(val) {
    volume = val;
    if (bgGainNode && !muted) {
      bgGainNode.gain.setValueAtTime(0.03 * val, getCtx().currentTime);
    }
  }

  return { playClick, playSelect, playSubmit, playWrong, playComplete, startAmbient, setMuted, setVolume };
})();

// ============================================================
// PARTICLES ENGINE
// ============================================================
function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, particles = [];

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  function createParticle() {
    return {
      x: Math.random() * W,
      y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      r: Math.random() * 1.5 + 0.5,
      alpha: Math.random() * 0.5 + 0.1,
      color: ['#3B82F6', '#8B5CF6', '#06B6D4'][Math.floor(Math.random() * 3)]
    };
  }

  function init() {
    resize();
    particles = [];
    for (let i = 0; i < 70; i++) particles.push(createParticle());
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = p.alpha;
      ctx.fill();
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0) p.x = W;
      if (p.x > W) p.x = 0;
      if (p.y < 0) p.y = H;
      if (p.y > H) p.y = 0;
    });
    ctx.globalAlpha = 1;
    requestAnimationFrame(draw);
  }

  window.addEventListener('resize', init);
  init();
  draw();
}

// ============================================================
// CONFETTI ENGINE
// ============================================================
function launchConfetti() {
  const canvas = document.getElementById('confettiCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors = ['#3B82F6', '#8B5CF6', '#06B6D4', '#10B981', '#F59E0B', '#EF4444'];
  const pieces = Array.from({ length: 120 }, () => ({
    x: Math.random() * canvas.width,
    y: -10,
    r: Math.random() * 6 + 3,
    d: Math.random() * 80 + 20,
    color: colors[Math.floor(Math.random() * colors.length)],
    tilt: Math.random() * 10 - 10,
    tiltAngle: 0,
    tiltAngleInc: Math.random() * 0.07 + 0.05,
    vx: (Math.random() - 0.5) * 3,
    vy: Math.random() * 2 + 2
  }));

  let frame = 0;
  const maxFrames = 200;

  function animate() {
    if (frame > maxFrames) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      return;
    }
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach(p => {
      ctx.beginPath();
      ctx.lineWidth = p.r / 2;
      ctx.strokeStyle = p.color;
      ctx.moveTo(p.x + p.tilt + p.r / 3, p.y);
      ctx.lineTo(p.x + p.tilt, p.y + p.tilt + p.r / 5);
      ctx.stroke();

      p.tiltAngle += p.tiltAngleInc;
      p.y += p.vy;
      p.x += p.vx;
      p.tilt = Math.sin(p.tiltAngle) * 15;

      if (p.y > canvas.height) {
        p.y = -10;
        p.x = Math.random() * canvas.width;
      }
    });
    frame++;
    requestAnimationFrame(animate);
  }
  animate();
}

// ============================================================
// TERMINAL ANIMATION
// ============================================================
function initTerminal() {
  const typingEl = document.getElementById('terminalTyping');
  const outputEl = document.getElementById('terminalOutput');
  if (!typingEl || !outputEl) return;

  const cmd = 'npm run quiz -- --topic=web-dev';
  const outputs = [
    '<span style="color:#10B981">✔</span> Loading question bank...',
    '<span style="color:#10B981">✔</span> Topics: HTML5, CSS3, PHP',
    '<span style="color:#06B6D4">ℹ</span> 20 questions ready. Good luck!',
  ];

  let ci = 0;
  const typeInterval = setInterval(() => {
    if (ci < cmd.length) {
      typingEl.textContent += cmd[ci++];
    } else {
      clearInterval(typeInterval);
      let oi = 0;
      const lineInterval = setInterval(() => {
        if (oi < outputs.length) {
          const div = document.createElement('div');
          div.className = 't-line';
          div.innerHTML = outputs[oi++];
          div.style.animationDelay = `${oi * 0.1}s`;
          outputEl.appendChild(div);
        } else {
          clearInterval(lineInterval);
        }
      }, 400);
    }
  }, 50);
}

// ============================================================
// QUIZ STATE
// ============================================================
const state = {
  playerName: '',
  currentQ: 0,
  answers: new Array(QUESTIONS.length).fill(null),
  timerSeconds: 30 * 60,
  timerInterval: null,
  quizStarted: false
};

// ============================================================
// DOM HELPERS
// ============================================================
function $(id) { return document.getElementById(id); }

function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const el = $(id);
  if (el) el.classList.add('active');
}

function addRipple(btn, e) {
  const rect = btn.getBoundingClientRect();
  const ripple = document.createElement('span');
  ripple.className = 'ripple';
  const size = Math.max(rect.width, rect.height);
  ripple.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX - rect.left - size/2}px;top:${e.clientY - rect.top - size/2}px`;
  btn.appendChild(ripple);
  setTimeout(() => ripple.remove(), 600);
}

// ============================================================
// AUDIO CONTROLS
// ============================================================
function initAudioControls() {
  const toggle = $('audioToggle');
  const slider = $('volumeSlider');
  const onIcon = $('soundOnIcon');
  const offIcon = $('soundOffIcon');
  let isMuted = false;

  toggle.addEventListener('click', () => {
    isMuted = !isMuted;
    AudioEngine.setMuted(isMuted);
    onIcon.style.display = isMuted ? 'none' : '';
    offIcon.style.display = isMuted ? '' : 'none';
    AudioEngine.playClick();
  });

  slider.addEventListener('input', () => {
    const val = parseFloat(slider.value);
    AudioEngine.setVolume(val);
    const pct = val * 100;
    slider.style.background = `linear-gradient(to right, var(--accent-cyan) 0%, var(--accent-cyan) ${pct}%, rgba(255,255,255,0.15) ${pct}%)`;
  });
}

// ============================================================
// LANDING SCREEN
// ============================================================
function initLanding() {
  const btnStart = $('btnStart');
  const nameInput = $('playerName');
  const nameError = $('nameError');

  nameInput.addEventListener('input', () => {
    if (nameInput.value.trim()) {
      nameError.classList.remove('show');
    }
  });

  nameInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') btnStart.click();
  });

  btnStart.addEventListener('click', (e) => {
    addRipple(btnStart, e);
    AudioEngine.playClick();

    const name = nameInput.value.trim();
    if (!name) {
      nameError.classList.add('show');
      nameInput.focus();
      nameInput.style.borderColor = 'var(--accent-red)';
      nameInput.style.boxShadow = '0 0 0 3px rgba(239,68,68,0.15)';
      setTimeout(() => {
        nameInput.style.borderColor = '';
        nameInput.style.boxShadow = '';
      }, 1500);
      return;
    }

    state.playerName = name;
    startQuiz();
  });
}

// ============================================================
// START QUIZ
// ============================================================
function startQuiz() {
  AudioEngine.startAmbient();
  state.currentQ = 0;
  state.answers = new Array(QUESTIONS.length).fill(null);
  state.timerSeconds = 30 * 60;

  $('quizPlayerName').textContent = state.playerName;
  buildNavigator();
  renderQuestion(0);
  startTimer();
  showScreen('screenQuiz');
  AudioEngine.playSubmit();
}

// ============================================================
// NAVIGATOR
// ============================================================
function buildNavigator() {
  const nav = $('qNavigator');
  nav.innerHTML = '';
  QUESTIONS.forEach((q, i) => {
    const dot = document.createElement('button');
    dot.className = 'q-nav-dot' + (i === 0 ? ' active' : '');
    dot.textContent = String(i + 1).padStart(2, '0');
    dot.setAttribute('aria-label', `Question ${i + 1}`);
    dot.addEventListener('click', () => {
      AudioEngine.playClick();
      goToQuestion(i);
    });
    nav.appendChild(dot);
  });
}

function updateNavigator() {
  const dots = document.querySelectorAll('.q-nav-dot');
  dots.forEach((dot, i) => {
    dot.className = 'q-nav-dot';
    if (i === state.currentQ) dot.classList.add('active');
    if (state.answers[i] !== null) dot.classList.add('answered');
  });

  // Scroll active dot into view
  const activeDot = dots[state.currentQ];
  if (activeDot) {
    activeDot.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
  }
}

// ============================================================
// RENDER QUESTION
// ============================================================
function renderQuestion(idx) {
  const q = QUESTIONS[idx];

  // Animate card
  const card = $('questionCard');
  card.style.opacity = '0';
  card.style.transform = 'translateY(16px)';

  requestAnimationFrame(() => {
    $('qNumber').textContent = String(idx + 1).padStart(2, '0');

    const catEl = $('qCategory');
    catEl.textContent = q.topic;
    catEl.style.color = q.topic === 'HTML' ? '#FB923C' : q.topic === 'CSS' ? '#60A5FA' : '#A78BFA';
    catEl.style.borderColor = q.topic === 'HTML' ? 'rgba(251,146,60,0.3)' : q.topic === 'CSS' ? 'rgba(96,165,250,0.3)' : 'rgba(167,139,250,0.3)';
    catEl.style.background = q.topic === 'HTML' ? 'rgba(251,146,60,0.08)' : q.topic === 'CSS' ? 'rgba(96,165,250,0.08)' : 'rgba(167,139,250,0.08)';

    const diffEl = $('qDifficulty');
    diffEl.textContent = q.difficulty === 'basic' ? 'Basic' : 'Intermediate';
    diffEl.className = 'q-difficulty ' + q.difficulty;

    $('qText').innerHTML = q.question;

    // Options
    const grid = $('optionsGrid');
    grid.innerHTML = '';
    const letters = ['A', 'B', 'C', 'D', 'E'];
    q.options.forEach((opt, oi) => {
      const item = document.createElement('div');
      item.className = 'option-item' + (state.answers[idx] === oi ? ' selected' : '');
      item.innerHTML = `<span class="option-letter">${letters[oi]}</span><span class="option-text">${opt}</span>`;
      item.addEventListener('click', () => selectOption(idx, oi, item));
      grid.appendChild(item);
    });

    // Nav buttons
    $('btnPrev').disabled = idx === 0;
    $('btnNext').style.display = idx === QUESTIONS.length - 1 ? 'none' : '';
    $('btnSubmit').style.display = idx === QUESTIONS.length - 1 ? '' : 'none';

    // Progress
    const pct = ((idx + 1) / QUESTIONS.length) * 100;
    $('progressBar').style.width = pct + '%';
    $('progressText').textContent = `${idx + 1} / ${QUESTIONS.length}`;

    updateNavigator();

    // Animate in
    setTimeout(() => {
      card.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
      card.style.opacity = '1';
      card.style.transform = 'translateY(0)';
    }, 20);
  });
}

function selectOption(qIdx, optIdx, el) {
  AudioEngine.playSelect();
  state.answers[qIdx] = optIdx;

  document.querySelectorAll('.option-item').forEach(o => o.classList.remove('selected'));
  el.classList.add('selected');

  updateNavigator();
}

function goToQuestion(idx) {
  if (idx < 0 || idx >= QUESTIONS.length) return;
  state.currentQ = idx;
  renderQuestion(idx);
}

// ============================================================
// QUIZ NAVIGATION BUTTONS
// ============================================================
function initQuizNav() {
  $('btnPrev').addEventListener('click', (e) => {
    addRipple($('btnPrev'), e);
    AudioEngine.playClick();
    if (state.currentQ > 0) goToQuestion(state.currentQ - 1);
  });

  $('btnNext').addEventListener('click', (e) => {
    addRipple($('btnNext'), e);
    AudioEngine.playClick();
    if (state.currentQ < QUESTIONS.length - 1) goToQuestion(state.currentQ + 1);
  });

  $('btnSubmit').addEventListener('click', () => {
    AudioEngine.playClick();
    openSubmitModal();
  });
}

// ============================================================
// TIMER
// ============================================================
function startTimer() {
  clearInterval(state.timerInterval);
  updateTimerDisplay();
  state.timerInterval = setInterval(() => {
    state.timerSeconds--;
    updateTimerDisplay();
    if (state.timerSeconds <= 0) {
      clearInterval(state.timerInterval);
      submitQuiz(true);
    }
  }, 1000);
}

function updateTimerDisplay() {
  const m = Math.floor(state.timerSeconds / 60);
  const s = state.timerSeconds % 60;
  $('timerDisplay').textContent = `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;

  const wrap = $('timerWrap');
  wrap.className = 'timer-wrap';
  if (state.timerSeconds <= 60) wrap.classList.add('danger');
  else if (state.timerSeconds <= 300) wrap.classList.add('warning');
}

// ============================================================
// SUBMIT MODAL
// ============================================================
function openSubmitModal() {
  const unanswered = state.answers.filter(a => a === null).length;
  $('modalText').textContent = unanswered > 0
    ? `You have ${unanswered} unanswered question${unanswered > 1 ? 's' : ''}. Are you sure?`
    : 'All questions answered. Ready to submit?';
  $('submitModal').classList.add('open');
}

function closeSubmitModal() {
  $('submitModal').classList.remove('open');
}

function initModal() {
  $('modalCancel').addEventListener('click', () => {
    AudioEngine.playClick();
    closeSubmitModal();
  });

  $('modalConfirm').addEventListener('click', () => {
    AudioEngine.playClick();
    closeSubmitModal();
    submitQuiz(false);
  });

  $('submitModal').addEventListener('click', (e) => {
    if (e.target === $('submitModal')) closeSubmitModal();
  });
}

// ============================================================
// SUBMIT & RESULTS
// ============================================================
function submitQuiz(timedOut) {
  clearInterval(state.timerInterval);
  AudioEngine.playSubmit();

  let correct = 0;
  const wrongList = [];

  QUESTIONS.forEach((q, i) => {
    if (state.answers[i] === q.answer) {
      correct++;
    } else {
      wrongList.push(i + 1);
    }
  });

  const wrong = QUESTIONS.length - correct - state.answers.filter(a => a === null).length;
  const skipped = state.answers.filter(a => a === null).length;
  const pct = Math.round((correct / QUESTIONS.length) * 100);

  showResults({ correct, wrong, skipped, pct, wrongList, timedOut });
}

function showResults({ correct, wrong, skipped, pct, wrongList, timedOut }) {
  // Messages
  let icon, title, subtitle;
  if (timedOut) {
    icon = '⏰'; title = 'Time\'s Up!'; subtitle = 'Your time ran out.';
  } else if (pct >= 90) {
    icon = '🏆'; title = 'Outstanding!'; subtitle = 'Excellent Work 🔥';
  } else if (pct >= 75) {
    icon = '🚀'; title = 'Great Job!'; subtitle = 'Great Progress 🚀';
  } else if (pct >= 60) {
    icon = '💡'; title = 'Good Effort!'; subtitle = 'Keep Practicing 💪';
  } else if (pct >= 40) {
    icon = '📚'; title = 'Keep Learning!'; subtitle = 'Review & Retry 📖';
  } else {
    icon = '🎯'; title = 'Quiz Complete!'; subtitle = 'Don\'t give up! Try again.';
  }

  $('resultIcon').textContent = icon;
  $('resultTitle').textContent = title;
  $('resultSubtitle').textContent = subtitle;

  showScreen('screenResult');
  AudioEngine.playComplete(pct);

  // Animated score counter
  animateCounter($('resCorrect'), correct);
  animateCounter($('resWrong'), wrong);
  animateCounter($('resSkipped'), skipped);
  animatePercentage($('scorePct'), pct);
  animateRing(pct);

  // Wrong questions list
  if (wrongList.length > 0) {
    const wqDiv = $('wrongQuestions');
    const wqList = $('wqList');
    wqDiv.style.display = '';
    wqList.innerHTML = '';
    wrongList.forEach(n => {
      const badge = document.createElement('div');
      badge.className = 'wq-badge';
      badge.innerHTML = `<span>Q${String(n).padStart(2,'0')}</span>`;
      wqList.appendChild(badge);
    });
  } else {
    $('wrongQuestions').style.display = 'none';
  }

  if (pct >= 70) {
    setTimeout(launchConfetti, 500);
  }
}

function animateCounter(el, target) {
  let cur = 0;
  const step = Math.max(1, Math.floor(target / 20));
  const interval = setInterval(() => {
    cur = Math.min(cur + step, target);
    el.textContent = cur;
    if (cur >= target) clearInterval(interval);
  }, 50);
}

function animatePercentage(el, target) {
  let cur = 0;
  const interval = setInterval(() => {
    cur = Math.min(cur + 2, target);
    el.textContent = cur + '%';
    if (cur >= target) clearInterval(interval);
  }, 30);
}

function animateRing(pct) {
  // Inject SVG gradient
  const svgEl = document.querySelector('.score-ring');
  const existingDefs = svgEl.querySelector('defs');
  if (!existingDefs) {
    const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
    defs.innerHTML = `<linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#3B82F6"/>
      <stop offset="100%" stop-color="#8B5CF6"/>
    </linearGradient>`;
    svgEl.appendChild(defs);
  }

  const ring = $('ringFill');
  const circumference = 2 * Math.PI * 65; // 408.41
  const offset = circumference - (pct / 100) * circumference;

  ring.setAttribute('stroke', 'url(#ringGrad)');

  setTimeout(() => {
    ring.style.strokeDashoffset = offset;
  }, 300);
}

// ============================================================
// RESTART
// ============================================================
function initRestart() {
  $('btnRestart').addEventListener('click', (e) => {
    addRipple($('btnRestart'), e);
    AudioEngine.playClick();
    // Reset state
    state.currentQ = 0;
    state.answers = new Array(QUESTIONS.length).fill(null);
    // Reset terminal
    const typingEl = $('terminalTyping');
    const outputEl = $('terminalOutput');
    if (typingEl) typingEl.textContent = '';
    if (outputEl) outputEl.innerHTML = '';
    // Show landing
    showScreen('screenLanding');
    setTimeout(initTerminal, 400);
  });
}

// ============================================================
// INIT APP
// ============================================================
function init() {
  initParticles();
  initAudioControls();
  initLanding();
  initQuizNav();
  initModal();
  initRestart();
  initTerminal();
}

document.addEventListener('DOMContentLoaded', init);

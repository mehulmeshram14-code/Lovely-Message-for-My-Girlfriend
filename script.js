/**
 * CUTE ROMANTIC MAAFI NAMA - INTERACTIVE SCRIPT
 * Vanilla JavaScript only - zero external libraries, pure love ❤️
 */

document.addEventListener('DOMContentLoaded', () => {
  // --------------------------------------------------------------------------
  // 1. LOADER DISMISSAL
  // --------------------------------------------------------------------------
  const loaderOverlay = document.getElementById('loaderOverlay');
  if (loaderOverlay) {
    setTimeout(() => {
      loaderOverlay.classList.add('fade-out');
      setTimeout(() => {
        loaderOverlay.style.display = 'none';
      }, 600);
    }, 700);
  }

  // --------------------------------------------------------------------------
  // 2. SCROLL PROGRESS INDICATOR
  // --------------------------------------------------------------------------
  const progressBar = document.getElementById('progressBar');
  const progressHeart = document.getElementById('progressHeart');

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const progress = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
    
    if (progressBar) {
      progressBar.style.width = `${progress}%`;
    }
    if (progressHeart) {
      progressHeart.style.left = `${progress}%`;
    }
  }, { passive: true });

  // --------------------------------------------------------------------------
  // 3. AMBIENT FLOATING HEARTS BACKGROUND
  // --------------------------------------------------------------------------
  const ambientBg = document.getElementById('ambientBg');
  const heartEmojis = ['💖', '💕', '🌸', '✨', '🧸', '💗', '🍓', '🌷'];

  function createAmbientHeart() {
    if (!ambientBg) return;
    const heart = document.createElement('div');
    heart.className = 'ambient-heart';
    heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
    
    const size = Math.random() * 1.2 + 0.8; // 0.8rem - 2rem
    const left = Math.random() * 96; // 0% - 96%
    const duration = Math.random() * 8 + 9; // 9s - 17s
    const delay = Math.random() * 2;

    heart.style.left = `${left}%`;
    heart.style.fontSize = `${size}rem`;
    heart.style.animationDuration = `${duration}s`;
    heart.style.animationDelay = `${delay}s`;

    // Click on ambient heart for mini easter egg
    heart.addEventListener('click', (e) => {
      e.stopPropagation();
      showHeartBurst(e.clientX, e.clientY, 12);
      heart.remove();
    });

    ambientBg.appendChild(heart);

    // Clean up after animation finishes
    setTimeout(() => {
      heart.remove();
    }, (duration + delay) * 1000);
  }

  // Pre-populate initial ambient hearts
  for (let i = 0; i < 16; i++) {
    setTimeout(createAmbientHeart, i * 400);
  }
  // Regularly spawn new ones
  setInterval(createAmbientHeart, 1200);

  // --------------------------------------------------------------------------
  // 4. DESKTOP HEART CURSOR TRAIL
  // --------------------------------------------------------------------------
  let lastCursorX = 0;
  let lastCursorY = 0;
  let cursorThrottle = false;

  window.addEventListener('mousemove', (e) => {
    // Check if device has fine pointer (mouse)
    if (window.matchMedia('(pointer: fine)').matches) {
      const dist = Math.hypot(e.clientX - lastCursorX, e.clientY - lastCursorY);
      if (dist > 25 && !cursorThrottle) {
        cursorThrottle = true;
        lastCursorX = e.clientX;
        lastCursorY = e.clientY;

        const cursorHeart = document.createElement('div');
        cursorHeart.className = 'cursor-heart';
        const trailIcons = ['💖', '💕', '🌸', '✨', '❤️'];
        cursorHeart.textContent = trailIcons[Math.floor(Math.random() * trailIcons.length)];
        cursorHeart.style.left = `${e.clientX}px`;
        cursorHeart.style.top = `${e.clientY}px`;
        cursorHeart.style.fontSize = `${Math.random() * 0.6 + 0.75}rem`;

        document.body.appendChild(cursorHeart);
        setTimeout(() => cursorHeart.remove(), 950);

        setTimeout(() => { cursorThrottle = false; }, 60);
      }
    }
  }, { passive: true });

  // --------------------------------------------------------------------------
  // 5. HEART BURST PARTICLES UTILITY
  // --------------------------------------------------------------------------
  function showHeartBurst(x, y, count = 16) {
    const burstIcons = ['💖', '❤️', '💕', '✨', '🌸', '🥰'];
    for (let i = 0; i < count; i++) {
      const particle = document.createElement('div');
      particle.className = 'cursor-heart';
      particle.textContent = burstIcons[Math.floor(Math.random() * burstIcons.length)];
      particle.style.left = `${x}px`;
      particle.style.top = `${y}px`;
      particle.style.fontSize = `${Math.random() * 0.9 + 1}rem`;
      particle.style.zIndex = '99999';

      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
      const distance = Math.random() * 80 + 50;
      const destX = Math.cos(angle) * distance;
      const destY = Math.sin(angle) * distance - 40;

      particle.animate([
        { transform: 'translate(-50%, -50%) scale(0.6)', opacity: 1 },
        { transform: `translate(calc(-50% + ${destX}px), calc(-50% + ${destY}px)) scale(1.4)`, opacity: 0 }
      ], {
        duration: 900 + Math.random() * 400,
        easing: 'cubic-bezier(0.1, 0.8, 0.3, 1)',
        fill: 'forwards'
      });

      document.body.appendChild(particle);
      setTimeout(() => particle.remove(), 1300);
    }
  }

  // --------------------------------------------------------------------------
  // 6. ROMANTIC BACKGROUND MUSIC & WEB AUDIO SYNTHESIZER
  // --------------------------------------------------------------------------
  const musicToggleBtn = document.getElementById('musicToggleBtn');
  const bgMusic = document.getElementById('bgMusic');
  const musicIcon = document.getElementById('musicIcon');
  const musicLabel = document.getElementById('musicLabel');

  let isMusicPlaying = false;
  let webAudioSynth = null;

  // Romantic Music Box Synthesizer (Zero-dependency fallback that plays a sweet lullaby)
  class MusicBoxLullaby {
    constructor() {
      this.ctx = null;
      this.isPlaying = false;
      this.timer = null;
      this.step = 0;
      // "Can't Help Falling In Love" / Sweet romantic melody frequencies
      this.notes = [
        261.63, 329.63, 392.00, 523.25, // C chord
        293.66, 349.23, 440.00, 587.33, // Dm chord
        261.63, 329.63, 392.00, 659.25, // Em chord
        220.00, 261.63, 329.63, 440.00, // Am chord
        174.61, 220.00, 261.63, 349.23, // F chord
        196.00, 246.94, 293.66, 392.00, // G chord
        261.63, 329.63, 392.00, 523.25  // C resolve
      ];
    }

    init() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
    }

    playNote(freq, time) {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      // Sine + soft harmonics for a music-box chime timbre
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, time);

      // Bell / music-box envelope: crisp attack, lingering decay
      gain.gain.setValueAtTime(0, time);
      gain.gain.linearRampToValueAtTime(0.18, time + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, time + 1.8);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(time);
      osc.stop(time + 1.8);
    }

    start() {
      this.init();
      this.isPlaying = true;
      this.step = 0;

      const scheduleLoop = () => {
        if (!this.isPlaying) return;
        const note = this.notes[this.step % this.notes.length];
        this.playNote(note, this.ctx.currentTime);
        // Play gentle fifth/harmony every 2 steps
        if (this.step % 2 === 0) {
          this.playNote(note * 1.5, this.ctx.currentTime + 0.1);
        }
        this.step++;
        this.timer = setTimeout(scheduleLoop, 450);
      };

      scheduleLoop();
    }

    stop() {
      this.isPlaying = false;
      if (this.timer) clearTimeout(this.timer);
    }
  }

  function toggleMusic() {
    if (!isMusicPlaying) {
      // Attempt playing real audio file first
      if (bgMusic && bgMusic.src && bgMusic.duration && bgMusic.duration > 1) {
        bgMusic.play().then(() => {
          updateMusicUI(true);
        }).catch(() => {
          // Fallback to Web Audio Music Box
          startSynth();
        });
      } else {
        startSynth();
      }
    } else {
      if (bgMusic && !bgMusic.paused) {
        bgMusic.pause();
      }
      if (webAudioSynth) {
        webAudioSynth.stop();
      }
      updateMusicUI(false);
    }
  }

  function startSynth() {
    if (!webAudioSynth) {
      webAudioSynth = new MusicBoxLullaby();
    }
    webAudioSynth.start();
    updateMusicUI(true);
  }

  function updateMusicUI(playing) {
    isMusicPlaying = playing;
    if (playing) {
      musicToggleBtn.classList.add('is-playing');
      musicIcon.textContent = '🎵';
      musicLabel.textContent = 'Music Playing 💕';
    } else {
      musicToggleBtn.classList.remove('is-playing');
      musicIcon.textContent = '🔇';
      musicLabel.textContent = 'Play Music 🎶';
    }
  }

  if (musicToggleBtn) {
    musicToggleBtn.addEventListener('click', toggleMusic);
  }

  // --------------------------------------------------------------------------
  // 7. SECTION 1: INTRO SCREEN INTERACTIONS
  // --------------------------------------------------------------------------
  const openMaafiBtn = document.getElementById('openMaafiBtn');
  const letterSection = document.getElementById('letterSection');
  const envelope = document.getElementById('envelope');
  const waxSeal = document.getElementById('waxSeal');
  const envelopeFlap = document.getElementById('envelopeFlap');
  const closeLetterBtn = document.getElementById('closeLetterBtn');

  function openEnvelope() {
    if (envelope) {
      envelope.classList.add('is-open');
      const rect = envelope.getBoundingClientRect();
      showHeartBurst(rect.left + rect.width / 2, rect.top + 80, 20);
    }
  }

  function closeEnvelope() {
    if (envelope) {
      envelope.classList.remove('is-open');
    }
  }

  if (openMaafiBtn) {
    openMaafiBtn.addEventListener('click', (e) => {
      const rect = openMaafiBtn.getBoundingClientRect();
      showHeartBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 24);

      if (letterSection) {
        letterSection.scrollIntoView({ behavior: 'smooth' });
      }

      // Automatically open envelope when reaching the section
      setTimeout(() => {
        openEnvelope();
      }, 700);
    });
  }

  // --------------------------------------------------------------------------
  // 8. SECTION 2: INTERACTIVE APOLOGY LETTER
  // --------------------------------------------------------------------------
  if (waxSeal) {
    waxSeal.addEventListener('click', (e) => {
      e.stopPropagation();
      openEnvelope();
    });
  }

  if (envelopeFlap) {
    envelopeFlap.addEventListener('click', () => {
      if (!envelope.classList.contains('is-open')) {
        openEnvelope();
      }
    });
  }

  if (closeLetterBtn) {
    closeLetterBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      closeEnvelope();
      if (letterSection) {
        letterSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  // --------------------------------------------------------------------------
  // 9. SECTION 3: CUTE DOODLE COMPANIONS
  // --------------------------------------------------------------------------
  const doodleBtns = document.querySelectorAll('.doodle-interact-btn');
  doodleBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const msg = btn.getAttribute('data-msg');
      const rect = btn.getBoundingClientRect();
      showHeartBurst(rect.left + rect.width / 2, rect.top, 14);
      openModal("A Sweet Message 🌸", msg);
    });
  });

  // --------------------------------------------------------------------------
  // 10. SECTION 4: WHY YOU ARE SPECIAL TO ME CARDS
  // --------------------------------------------------------------------------
  const specialCards = document.querySelectorAll('.special-card');
  specialCards.forEach(card => {
    // 3D Tilt effect on hover
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -8;
      const rotateY = ((x - centerX) / centerX) * 8;
      card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });

    // Click to toggle secret message
    card.addEventListener('click', (e) => {
      card.classList.toggle('is-active');
      const rect = card.getBoundingClientRect();
      showHeartBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 10);
    });
  });

  // --------------------------------------------------------------------------
  // 11. SECTION 6: INTERACTIVE FORGIVENESS BUTTONS
  // --------------------------------------------------------------------------
  const btnForgiveYes = document.getElementById('btnForgiveYes');
  const btnForgiveAngry = document.getElementById('btnForgiveAngry');
  const forgiveResultBox = document.getElementById('forgiveResultBox');
  const forgiveBearImg = document.getElementById('forgiveBearImg');
  const speechBubble = document.getElementById('speechBubble');

  if (btnForgiveYes) {
    btnForgiveYes.addEventListener('click', (e) => {
      const rect = btnForgiveYes.getBoundingClientRect();
      showHeartBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 30);
      launchConfetti();

      // Switch to hugging bears
      if (forgiveBearImg) {
        forgiveBearImg.src = 'assets/hug.svg';
        forgiveBearImg.style.transform = 'scale(1.1)';
      }
      if (speechBubble) {
        speechBubble.textContent = '“YOU ARE THE BEST! I LOVE YOU SO MUCH! 🥹❤️🎉”';
      }

      // Display celebratory result
      if (forgiveResultBox) {
        forgiveResultBox.style.display = 'block';
        forgiveResultBox.innerHTML = `
          <h3 class="result-heading">YAYYYYY! 🥹❤️</h3>
          <p class="result-text">
            You just made your silly boy’s entire world a little brighter.
          </p>
          <div class="result-hug-preview">
            <img src="assets/hug.svg" alt="Hugging bears">
          </div>
          <p class="result-text">
            Thank you for giving me another chance.
          </p>
          <p class="result-text" style="font-weight: 700; color: #FF4D6D;">
            I promise to keep trying, keep understanding, and keep loving you better. 🧸✨
          </p>
        `;
        forgiveResultBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  }

  if (btnForgiveAngry) {
    btnForgiveAngry.addEventListener('click', (e) => {
      const rect = btnForgiveAngry.getBoundingClientRect();
      showHeartBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 12);

      if (speechBubble) {
        speechBubble.textContent = '“I understand, princess. I am right here waiting patiently... 🥺🧸”';
      }

      if (forgiveResultBox) {
        forgiveResultBox.style.display = 'block';
        forgiveResultBox.innerHTML = `
          <h3 class="result-heading" style="color: #FF758F;">Okay, my princess. 🥺</h3>
          <p class="result-text">
            I understand.
          </p>
          <p class="result-text">
            You don’t have to forgive me before you’re ready.
          </p>
          <div class="result-hug-preview">
            <img src="assets/teddy.svg" alt="Cute teddy bear">
          </div>
          <p class="result-text">
            I’ll be patient, and I’ll do my best to make things right.
          </p>
          <p class="result-text" style="font-weight: 700; color: #FF4D6D;">
            Sending you the softest virtual hug. 🧸❤️
          </p>
          <div style="margin-top: 18px;">
            <button class="btn btn-secondary btn-sm" id="retryForgiveBtn">
              I'm feeling a little better now... 🥺👉👈
            </button>
          </div>
        `;

        const retryBtn = document.getElementById('retryForgiveBtn');
        if (retryBtn) {
          retryBtn.addEventListener('click', () => {
            btnForgiveYes.click();
          });
        }

        forgiveResultBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  }

  // --------------------------------------------------------------------------
  // 12. SECTION 7: FINAL LOVE NOTE & VIRTUAL HUG
  // --------------------------------------------------------------------------
  const sendHugBtn = document.getElementById('sendHugBtn');
  const hugFeedback = document.getElementById('hugFeedback');
  const finalHugImg = document.getElementById('finalHugImg');

  if (sendHugBtn) {
    sendHugBtn.addEventListener('click', (e) => {
      const rect = sendHugBtn.getBoundingClientRect();
      showHeartBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 35);
      launchConfetti();

      if (finalHugImg) {
        finalHugImg.style.animation = 'none';
        void finalHugImg.offsetWidth; // trigger reflow
        finalHugImg.style.animation = 'teddyHop 0.8s ease-in-out infinite';
      }

      if (hugFeedback) {
        hugFeedback.innerHTML = `
          ✨ Virtual Hug Delivered Successfully! ❤️<br>
          <span style="font-size: 0.95rem; font-weight: 500; color: #FFAEC0;">
            (Sending 10,000 warm forehead kisses right now)
          </span>
        `;
      }
    });
  }

  // --------------------------------------------------------------------------
  // 13. FLOATING POOKIE BUTTON & MODAL
  // --------------------------------------------------------------------------
  const floatingPookieBtn = document.getElementById('floatingPookieBtn');
  const loveModal = document.getElementById('loveModal');
  const modalBackdrop = document.getElementById('modalBackdrop');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const modalActionBtn = document.getElementById('modalActionBtn');
  const modalTitle = document.getElementById('modalTitle');
  const modalBody = document.getElementById('modalBody');

  const pookieNotes = [
    "Reminder: You are the cutest, most precious human on Earth. 🥺💖",
    "Did you know? My favourite view in the entire universe is you smiling! 🌸",
    "I'm sorry again, meri jaan. I never want to be the reason behind your tears. 🧸❤️",
    "In every lifetime, every universe, my heart will always choose you. ♾️✨",
    "Virtual hug status: In progress... (Charging 100% loving cuddles) 🫂💕",
    "You have my whole heart, today, tomorrow, and forever. 🔒❤️"
  ];

  function openModal(title, text) {
    if (!loveModal) return;
    if (modalTitle) modalTitle.textContent = title;
    if (modalBody) modalBody.textContent = text;
    loveModal.classList.add('is-active');
  }

  function closeModal() {
    if (loveModal) {
      loveModal.classList.remove('is-active');
    }
  }

  if (floatingPookieBtn) {
    floatingPookieBtn.addEventListener('click', (e) => {
      const rect = floatingPookieBtn.getBoundingClientRect();
      showHeartBurst(rect.left + rect.width / 2, rect.top, 16);
      const randomNote = pookieNotes[Math.floor(Math.random() * pookieNotes.length)];
      openModal("Pookie's Secret Note 💌", randomNote);
    });
  }

  if (modalBackdrop) modalBackdrop.addEventListener('click', closeModal);
  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
  if (modalActionBtn) {
    modalActionBtn.addEventListener('click', () => {
      const rect = modalActionBtn.getBoundingClientRect();
      showHeartBurst(rect.left + rect.width / 2, rect.top, 20);
      closeModal();
    });
  }

  // --------------------------------------------------------------------------
  // 14. FULL-SCREEN HEART CONFETTI EFFECT
  // --------------------------------------------------------------------------
  const canvas = document.getElementById('confettiCanvas');
  let confettiCtx = null;
  let confettiParticles = [];
  let confettiAnimationId = null;

  if (canvas) {
    confettiCtx = canvas.getContext('2d');
    function resizeCanvas() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
  }

  class ConfettiHeart {
    constructor() {
      this.reset();
    }

    reset() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * -canvas.height * 0.5;
      this.size = Math.random() * 14 + 10;
      this.speedY = Math.random() * 3 + 2;
      this.speedX = (Math.random() - 0.5) * 3;
      this.rotation = Math.random() * Math.PI * 2;
      this.rotationSpeed = (Math.random() - 0.5) * 0.08;
      this.opacity = 1;
      
      const colors = ['#FF4D6D', '#FF758F', '#FF85A1', '#FFA8BA', '#FFD6E0', '#E8D5FF', '#FFD700'];
      this.color = colors[Math.floor(Math.random() * colors.length)];
    }

    update() {
      this.y += this.speedY;
      this.x += this.speedX + Math.sin(this.y * 0.02) * 1.5;
      this.rotation += this.rotationSpeed;
      if (this.y > canvas.height) {
        this.opacity -= 0.02;
      }
    }

    draw(ctx) {
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.rotate(this.rotation);
      ctx.fillStyle = this.color;
      ctx.globalAlpha = Math.max(0, this.opacity);

      // Draw Heart Shape
      const s = this.size / 2;
      ctx.beginPath();
      ctx.moveTo(0, s * 0.3);
      ctx.bezierCurveTo(-s, -s * 0.5, -s * 1.2, s * 0.4, 0, s * 1.3);
      ctx.bezierCurveTo(s * 1.2, s * 0.4, s, -s * 0.5, 0, s * 0.3);
      ctx.closePath();
      ctx.fill();

      ctx.restore();
    }
  }

  function launchConfetti(count = 80) {
    if (!canvas || !confettiCtx) return;
    confettiParticles = [];
    for (let i = 0; i < count; i++) {
      confettiParticles.push(new ConfettiHeart());
    }

    if (confettiAnimationId) {
      cancelAnimationFrame(confettiAnimationId);
    }

    function renderConfetti() {
      confettiCtx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;

      for (let i = 0; i < confettiParticles.length; i++) {
        const p = confettiParticles[i];
        p.update();
        p.draw(confettiCtx);
        if (p.opacity > 0) alive = true;
      }

      if (alive) {
        confettiAnimationId = requestAnimationFrame(renderConfetti);
      } else {
        confettiCtx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }

    renderConfetti();
  }

  // Easter egg: Clicking anywhere with Shift or double clicking creates heart burst
  window.addEventListener('dblclick', (e) => {
    showHeartBurst(e.clientX, e.clientY, 18);
  });
});


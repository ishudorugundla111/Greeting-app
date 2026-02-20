(function () {
  const ANIMATION_TYPES = ['confetti', 'partyPopper', 'glowBurst'];
  const CONFETTI_COLORS = ['#7c5cff', '#ff6b9d', '#4ecdc4', '#ffe66d', '#95e1d3', '#f38181'];
  const CONFETTI_DURATION = 2500;
  const POPPER_DURATION = 1200;
  const GLOW_DURATION = 1200;

  const container = document.getElementById('animation-container');
  const nameInput = document.getElementById('name-input');
  const greetBtn = document.getElementById('greet-btn');
  const greetingOutput = document.getElementById('greeting-output');

  let clearTimeoutId = null;

  function clearAnimations() {
    if (clearTimeoutId) {
      clearTimeout(clearTimeoutId);
      clearTimeoutId = null;
    }
    container.innerHTML = '';
  }

  function scheduleClear(delayMs) {
    if (clearTimeoutId) clearTimeout(clearTimeoutId);
    clearTimeoutId = setTimeout(function () {
      container.innerHTML = '';
      clearTimeoutId = null;
    }, delayMs);
  }

  function runConfetti() {
    clearAnimations();
    const fragment = document.createDocumentFragment();
    const count = 60;

    for (let i = 0; i < count; i++) {
      const piece = document.createElement('div');
      piece.className = 'confetti-piece';
      piece.style.left = Math.random() * 100 + '%';
      piece.style.top = '-20px';
      piece.style.background = CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)];
      piece.style.animationDuration = (CONFETTI_DURATION / 1000) + (Math.random() * 0.5) + 's';
      piece.style.animationDelay = Math.random() * 0.3 + 's';
      fragment.appendChild(piece);
    }

    container.appendChild(fragment);

    scheduleClear(CONFETTI_DURATION + 500);
  }

  function runPartyPopper() {
    clearAnimations();
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;
    const count = 40;
    const fragment = document.createDocumentFragment();

    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + Math.random() * 0.5;
      const dist = 150 + Math.random() * 200;
      const endX = Math.cos(angle) * dist;
      const endY = Math.sin(angle) * dist;

      const particle = document.createElement('div');
      particle.className = 'popper-particle';
      particle.style.left = centerX + 'px';
      particle.style.top = centerY + 'px';
      particle.style.background = CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)];
      particle.style.setProperty('--popper-end', `translate(${endX}px, ${endY}px) scale(0)`);
      particle.style.animationDuration = POPPER_DURATION / 1000 + 's';
      fragment.appendChild(particle);
    }

    container.appendChild(fragment);

    scheduleClear(POPPER_DURATION + 300);
  }

  function runGlowBurst() {
    clearAnimations();
    const glow = document.createElement('div');
    glow.className = 'glow-burst';
    container.appendChild(glow);

    scheduleClear(GLOW_DURATION + 200);
  }

  function pickAndRunAnimation() {
    const index = Math.floor(Math.random() * ANIMATION_TYPES.length);
    const type = ANIMATION_TYPES[index];

    switch (type) {
      case 'confetti':
        runConfetti();
        break;
      case 'partyPopper':
        runPartyPopper();
        break;
      case 'glowBurst':
        runGlowBurst();
        break;
    }
  }

  function handleGreet() {
    const name = nameInput.value.trim();
    const displayName = name || 'there';
    greetingOutput.textContent = 'Hello ' + displayName;
    greetingOutput.style.opacity = '1';

    pickAndRunAnimation();
  }

  greetBtn.addEventListener('click', handleGreet);

  nameInput.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') {
      handleGreet();
    }
  });
})();

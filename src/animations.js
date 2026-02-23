const CONFETTI_COLORS = ['#7c5cff', '#ff6b9d', '#ffd93d', '#6bcb77', '#4d96ff'];
const CONFETTI_COUNT = 60;
const PARTY_POPPER_COUNT = 40;
const BURST_DURATION = 1200;
const CONFETTI_DURATION = 2500;
const PARTY_DURATION = 2200;

/**
 * Clears any running animation and removes all children from the container.
 * Returns a promise that resolves when clear is done (next frame).
 */
export function clearAnimation(container) {
  if (!container) return Promise.resolve();
  return new Promise((resolve) => {
    requestAnimationFrame(() => {
      container.innerHTML = '';
      container.className = 'animation-container';
      requestAnimationFrame(resolve);
    });
  });
}

/**
 * Runs one of the three animations: confetti, partyPopper, or glowingBurst.
 * Call clearAnimation first to avoid overlap.
 */
export function runRandomAnimation(container, type) {
  if (!container) return;
  switch (type) {
    case 'confetti':
      runConfetti(container);
      break;
    case 'partyPopper':
      runPartyPopper(container);
      break;
    case 'glowingBurst':
      runGlowingBurst(container);
      break;
    default:
      runConfetti(container);
  }
}

function runConfetti(container) {
  const centerX = window.innerWidth / 2;
  const centerY = window.innerHeight / 2;

  for (let i = 0; i < CONFETTI_COUNT; i++) {
    const el = document.createElement('div');
    el.className = 'particle confetti-piece';
    const size = 6 + Math.random() * 8;
    const color = CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)];
    const angle = (Math.PI * 2 * i) / CONFETTI_COUNT + Math.random() * 0.5;
    const velocity = 120 + Math.random() * 180;
    const vx = Math.cos(angle) * velocity * (0.5 + Math.random());
    const vy = Math.sin(angle) * velocity * (0.5 + Math.random()) - 80;

    el.style.cssText = `
      left: ${centerX}px;
      top: ${centerY}px;
      width: ${size}px;
      height: ${size}px;
      background: ${color};
      border-radius: ${Math.random() > 0.5 ? '2px' : '50%'};
      --vx: ${vx};
      --vy: ${vy};
      --rot: ${(Math.random() - 0.5) * 720}deg;
      animation: confetti-fall ${CONFETTI_DURATION}ms ease-out forwards;
    `;
    container.appendChild(el);
  }

  setTimeout(() => clearAnimation(container), CONFETTI_DURATION + 100);
}

function runPartyPopper(container) {
  const centerX = window.innerWidth / 2;
  const centerY = window.innerHeight / 2;

  for (let i = 0; i < PARTY_POPPER_COUNT; i++) {
    const el = document.createElement('div');
    el.className = 'particle party-streamer';
    const length = 20 + Math.random() * 40;
    const color = CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)];
    const angle = (Math.PI * 2 * i) / PARTY_POPPER_COUNT + Math.random();
    const dist = 80 + Math.random() * 200;
    const endX = centerX + Math.cos(angle) * dist;
    const endY = centerY + Math.sin(angle) * dist;

    el.style.cssText = `
      left: ${centerX}px;
      top: ${centerY}px;
      width: ${length}px;
      height: 4px;
      background: linear-gradient(90deg, ${color}, transparent);
      border-radius: 2px;
      --end-x: ${endX - centerX}px;
      --end-y: ${endY - centerY}px;
      --angle: ${angle}rad;
      animation: party-pop ${PARTY_DURATION}ms ease-out forwards;
    `;
    container.appendChild(el);
  }

  setTimeout(() => clearAnimation(container), PARTY_DURATION + 100);
}

function runGlowingBurst(container) {
  const centerX = window.innerWidth / 2;
  const centerY = window.innerHeight / 2;
  const rings = 4;

  for (let i = 0; i < rings; i++) {
    const el = document.createElement('div');
    el.className = 'burst-circle';
    const delay = i * 80;
    const hue = 260 + i * 20;

    el.style.cssText = `
      left: ${centerX}px;
      top: ${centerY}px;
      width: 0;
      height: 0;
      margin-left: 0;
      margin-top: 0;
      background: radial-gradient(circle, hsla(${hue}, 70%, 60%, 0.5) 0%, hsla(${hue}, 70%, 50%, 0) 70%);
      animation: burst-expand ${BURST_DURATION}ms ease-out ${delay}ms forwards;
    `;
    container.appendChild(el);
  }

  setTimeout(() => clearAnimation(container), BURST_DURATION + 300);
}

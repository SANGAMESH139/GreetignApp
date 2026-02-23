import { runRandomAnimation, clearAnimation } from './animations.js';

const ANIMATION_TYPES = ['confetti', 'partyPopper', 'glowingBurst'];

export function initApp() {
  const nameInput = document.getElementById('name-input');
  const greetBtn = document.getElementById('greet-btn');
  const greetingMessage = document.getElementById('greeting-message');
  const animationContainer = document.getElementById('animation-container');

  if (!nameInput || !greetBtn || !greetingMessage || !animationContainer) {
    return;
  }

  greetBtn.addEventListener('click', () => {
    const name = nameInput.value.trim();
    const displayText = name ? `Hello, ${name}!` : 'Hello';

    greetingMessage.textContent = displayText;
    greetingMessage.hidden = false;

    clearAnimation(animationContainer).then(() => {
      const randomIndex = Math.floor(Math.random() * ANIMATION_TYPES.length);
      const animationType = ANIMATION_TYPES[randomIndex];
      runRandomAnimation(animationContainer, animationType);
    });
  });
}

export function getAnimationTypes() {
  return [...ANIMATION_TYPES];
}

import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { clearAnimation, runRandomAnimation } from './animations.js';

describe('Animations', () => {
  let container;

  beforeEach(() => {
    container = document.createElement('div');
    container.id = 'animation-container';
    document.body.appendChild(container);
  });

  afterEach(() => {
    container?.remove();
  });

  describe('clearAnimation', () => {
    it('clears container innerHTML', async () => {
      container.innerHTML = '<div class="particle">x</div>';
      await clearAnimation(container);
      expect(container.innerHTML).toBe('');
    });

    it('returns a promise', () => {
      const result = clearAnimation(container);
      expect(result).toBeInstanceOf(Promise);
    });
  });

  describe('runRandomAnimation', () => {
    it('runs confetti when type is confetti', () => {
      runRandomAnimation(container, 'confetti');
      const particles = container.querySelectorAll('.confetti-piece');
      expect(particles.length).toBeGreaterThan(0);
    });

    it('runs party popper when type is partyPopper', () => {
      runRandomAnimation(container, 'partyPopper');
      const particles = container.querySelectorAll('.party-streamer');
      expect(particles.length).toBeGreaterThan(0);
    });

    it('runs glowing burst when type is glowingBurst', () => {
      runRandomAnimation(container, 'glowingBurst');
      const circles = container.querySelectorAll('.burst-circle');
      expect(circles.length).toBeGreaterThan(0);
    });
  });
});

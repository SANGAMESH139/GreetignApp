import { describe, it, expect, vi, beforeEach } from 'vitest';
import { initApp, getAnimationTypes } from './app.js';
import * as animations from './animations.js';

describe('Greeting App', () => {
  beforeEach(() => {
    document.body.innerHTML = `
      <div id="app">
        <main class="card">
          <label for="name-input">Enter Your Name</label>
          <input id="name-input" type="text" placeholder="Type your name here" />
          <button id="greet-btn" type="button">Greet</button>
          <p id="greeting-message" class="greeting-message" hidden></p>
        </main>
      </div>
      <div id="animation-container" class="animation-container"></div>
    `;
    vi.spyOn(animations, 'clearAnimation').mockResolvedValue(undefined);
    vi.spyOn(animations, 'runRandomAnimation').mockImplementation(() => {});
  });

  describe('UI elements on load', () => {
    it('has label "Enter Your Name"', () => {
      initApp();
      const label = document.querySelector('label[for="name-input"]');
      expect(label).toBeTruthy();
      expect(label?.textContent).toBe('Enter Your Name');
    });

    it('has text input with placeholder "Type your name here"', () => {
      initApp();
      const input = document.getElementById('name-input');
      expect(input).toBeTruthy();
      expect(input?.getAttribute('placeholder')).toBe('Type your name here');
    });

    it('has button labeled "Greet"', () => {
      initApp();
      const btn = document.getElementById('greet-btn');
      expect(btn).toBeTruthy();
      expect(btn?.textContent).toBe('Greet');
    });
  });

  describe('Greet button click', () => {
    it('displays "Hello" when input is empty', () => {
      initApp();
      const input = document.getElementById('name-input');
      const message = document.getElementById('greeting-message');
      const btn = document.getElementById('greet-btn');

      input.value = '';
      btn.click();

      expect(message?.textContent).toBe('Hello');
      expect(message?.hidden).toBe(false);
    });

    it('displays "Hello, <name>!" when name is entered', () => {
      initApp();
      const input = document.getElementById('name-input');
      const message = document.getElementById('greeting-message');
      const btn = document.getElementById('greet-btn');

      input.value = 'Alice';
      btn.click();

      expect(message?.textContent).toBe('Hello, Alice!');
      expect(message?.hidden).toBe(false);
    });
  });

  describe('Animations', () => {
    it('calls clearAnimation then runRandomAnimation on greet click', async () => {
      initApp();
      const btn = document.getElementById('greet-btn');
      const container = document.getElementById('animation-container');

      btn.click();

      await vi.waitFor(() => {
        expect(animations.clearAnimation).toHaveBeenCalledWith(container);
      });
      expect(animations.runRandomAnimation).toHaveBeenCalledWith(container, expect.any(String));
    });

    it('getAnimationTypes returns exactly 3 types including confetti, partyPopper, glowingBurst', () => {
      const types = getAnimationTypes();
      expect(types).toHaveLength(3);
      expect(types).toContain('confetti');
      expect(types).toContain('partyPopper');
      expect(types).toContain('glowingBurst');
    });
  });
});

import { test, expect } from '@playwright/test';

test.describe('Greeting App', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('page loads with label "Enter Your Name"', async ({ page }) => {
    await expect(page.getByText('Enter Your Name')).toBeVisible();
  });

  test('text input has placeholder "Type your name here"', async ({ page }) => {
    await expect(page.getByPlaceholder('Type your name here')).toBeVisible();
  });

  test('Greet button is visible', async ({ page }) => {
    await expect(page.getByRole('button', { name: 'Greet' })).toBeVisible();
  });

  test('clicking Greet displays Hello below the button', async ({ page }) => {
    await expect(page.locator('#greeting-message')).toBeHidden();
    await page.getByRole('button', { name: 'Greet' }).click();
    await expect(page.getByText('Hello')).toBeVisible();
    await expect(page.locator('#greeting-message')).toContainText('Hello');
  });

  test('entering name and clicking Greet shows personalized greeting', async ({ page }) => {
    await page.getByPlaceholder('Type your name here').fill('World');
    await page.getByRole('button', { name: 'Greet' }).click();
    await expect(page.getByText('Hello, World!')).toBeVisible();
  });

  test('animation container exists and can receive animation elements', async ({ page }) => {
    const container = page.locator('#animation-container');
    await expect(container).toBeAttached();
    await page.getByRole('button', { name: 'Greet' }).click();
    await page.waitForTimeout(500);
    const hasParticlesOrCircles = await container.locator('.particle, .burst-circle').count() > 0;
    expect(hasParticlesOrCircles).toBe(true);
  });
});

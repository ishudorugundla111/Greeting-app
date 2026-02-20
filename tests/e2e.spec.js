// @ts-check
const { test, expect } = require('@playwright/test');

test.describe('Greeting App', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('displays label "Enter Your Name"', async ({ page }) => {
    await expect(page.getByText('Enter Your Name')).toBeVisible();
  });

  test('has text input with placeholder "Type your name here"', async ({ page }) => {
    const input = page.getByPlaceholder('Type your name here');
    await expect(input).toBeVisible();
    await expect(input).toHaveAttribute('placeholder', 'Type your name here');
  });

  test('has button labeled "Greet"', async ({ page }) => {
    await expect(page.getByRole('button', { name: 'Greet' })).toBeVisible();
  });

  test('shows "Hello " + name below button when Greet is clicked', async ({ page }) => {
    const input = page.getByPlaceholder('Type your name here');
    const btn = page.getByRole('button', { name: 'Greet' });

    await input.fill('Iswarya');
    await btn.click();

    await expect(page.getByText('Hello Iswarya')).toBeVisible();
    await expect(page.locator('#greeting-output')).toHaveText('Hello Iswarya');
  });

  test('shows "Hello there" when input is empty and Greet is clicked', async ({ page }) => {
    await page.getByRole('button', { name: 'Greet' }).click();
    await expect(page.getByText('Hello there')).toBeVisible();
  });

  test('updates greeting when name changes and Greet is clicked again', async ({ page }) => {
    const input = page.getByPlaceholder('Type your name here');
    const btn = page.getByRole('button', { name: 'Greet' });

    await input.fill('Alice');
    await btn.click();
    await expect(page.locator('#greeting-output')).toHaveText('Hello Alice');

    await input.fill('Bob');
    await btn.click();
    await expect(page.locator('#greeting-output')).toHaveText('Hello Bob');
  });

  test('triggers an animation when Greet is clicked', async ({ page }) => {
    const container = page.locator('#animation-container');

    await page.getByRole('button', { name: 'Greet' }).click();

    // Animation container should get content (confetti pieces, popper particles, or glow)
    await page.waitForTimeout(100);
    const hasContent = await container.evaluate((el) => el.children.length > 0);
    expect(hasContent).toBe(true);
  });

  test('animations clear before next run (no overlap)', async ({ page }) => {
    const container = page.locator('#animation-container');
    const btn = page.getByRole('button', { name: 'Greet' });

    await btn.click();
    await page.waitForTimeout(100);
    const count1 = await container.evaluate((el) => el.children.length);
    expect(count1).toBeGreaterThan(0);

    // Wait for animation to finish (longest is confetti ~3s)
    await page.waitForTimeout(3500);

    await btn.click();
    await page.waitForTimeout(50);
    const count2 = await container.evaluate((el) => el.children.length);
    expect(count2).toBeGreaterThan(0);
    // Only one animation type at a time: either many small elements (confetti/popper) or 1 glow
    expect(count2).toBeLessThanOrEqual(100);
  });

  test('Enter key in input triggers greet', async ({ page }) => {
    await page.getByPlaceholder('Type your name here').fill('Test');
    await page.getByPlaceholder('Type your name here').press('Enter');
    await expect(page.getByText('Hello Test')).toBeVisible();
  });
});

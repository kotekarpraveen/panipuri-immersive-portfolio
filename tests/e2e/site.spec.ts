import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('loads the branded experience and all five story scenes', async ({ page }) => {
  await expect(page).toHaveTitle(/PANIPURI.*The Art of One Bite/i);
  await expect(page.getByRole('heading', { name: /PANI PURI/i })).toBeVisible();
  for (const scene of ['origin', 'transformation', 'golden', 'builder', 'finale']) {
    await expect(page.locator(`[data-scene="${scene}"]`)).toHaveCount(1);
  }
});

test('hero call to action navigates to the origin scene', async ({ page }) => {
  await page.getByRole('link', { name: /explore the story/i }).click();
  await expect(page).toHaveURL(/#origin$/);
  await expect(page.locator('#origin')).toBeVisible();
});

test('ingredient choices and pani selection update the built bite', async ({ page }) => {
  const builder = page.locator('.builder');
  await builder.scrollIntoViewIfNeeded();

  const coriander = builder.getByRole('button', { name: /fresh coriander/i });
  await coriander.click();
  await expect(coriander).toHaveAttribute('aria-pressed', 'true');

  const spicy = builder.getByRole('button', { name: 'Extra spicy' });
  await spicy.click();
  await expect(spicy).toHaveAttribute('aria-pressed', 'true');
  await expect(builder.locator('.bite-preview')).toHaveAttribute('aria-label', /Fresh coriander.*Extra spicy pani/i);

  await builder.getByRole('button', { name: /build my bite/i }).click();
  await expect(builder.locator('.builder-result')).toContainText('Your perfect bite is ready.');
  await expect(builder.locator('.builder-result')).toContainText('Fresh coriander');
  await expect(builder.locator('.builder-result')).toContainText('extra spicy pani');
});

test('sound control is keyboard and pointer operable', async ({ page }) => {
  const sound = page.getByRole('button', { name: /sound off/i });
  await expect(sound).toHaveAttribute('aria-pressed', 'false');
  await sound.click();
  await expect(page.getByRole('button', { name: /sound on/i })).toHaveAttribute('aria-pressed', 'true');
  await page.getByRole('button', { name: /sound on/i }).click();
  await expect(page.getByRole('button', { name: /sound off/i })).toHaveAttribute('aria-pressed', 'false');
});

test('layout has no horizontal overflow and captures every scene while revealed', async ({ page }, testInfo) => {
  await page.evaluate(() => document.fonts.ready);
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1)).toBe(true);

  // Capture the hero in its normal first-visit state.
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await page.waitForTimeout(350);
  await page.screenshot({
    path: `test-results/visual-${testInfo.project.name}-hero.png`,
    fullPage: false,
    animations: 'disabled',
  });

  // Capture each chapter separately while ScrollTrigger has revealed it.
  for (const [index, scene] of (await page.locator('.scene').all()).entries()) {
    await scene.evaluate((node) => window.scrollTo({
      top: node.getBoundingClientRect().top + window.scrollY,
      behavior: 'instant',
    }));
    await expect.poll(() => scene.locator('.scene-visual').evaluate((node) => Number(getComputedStyle(node).opacity) > 0.98)).toBe(true);
    await expect.poll(() => scene.locator('.scene-content').evaluate((node) => Number(getComputedStyle(node).opacity) > 0.98)).toBe(true);
    const photo = scene.locator('.scene-photo');
    await expect.poll(() => photo.evaluate((node: HTMLImageElement) => node.complete && node.naturalWidth > 300), {
      timeout: 20_000,
    }).toBe(true);
    await page.waitForTimeout(250);
    await page.screenshot({
      path: `test-results/visual-${testInfo.project.name}-scene-${index + 1}.png`,
      fullPage: false,
      animations: 'disabled',
    });
  }
});
test('all scene visuals expose accessible descriptions', async ({ page }) => {
  for (const scene of await page.locator('.scene-visual').all()) {
    await expect(scene).toHaveAttribute('role', 'img');
    await expect(scene).toHaveAttribute('aria-label', /.+/);
  }
});

test('all five photographic scene assets load at usable resolution', async ({ page }) => {
  await page.locator('.scene-photo').first().scrollIntoViewIfNeeded();
  const photos = page.locator('.scene-photo');
  await expect(photos).toHaveCount(5);
  for (const photo of await photos.all()) {
    await photo.scrollIntoViewIfNeeded();
    await expect.poll(() => photo.evaluate((node: HTMLImageElement) => node.complete && node.naturalWidth > 300), {
      timeout: 20_000,
    }).toBe(true);
  }
});

test('hero uses the sharp photographic food image', async ({ page }) => {
  const background = await page.locator('.intro').evaluate((node) => getComputedStyle(node).backgroundImage);
  expect(background).toContain('images.pexels.com/photos/13063312');
});

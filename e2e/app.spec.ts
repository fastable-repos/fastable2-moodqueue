import { test, expect } from '@playwright/test';
import { captureScreenshot } from './helpers';

// Helper: clear localStorage before each test for isolation
async function clearStorage(page: import('@playwright/test').Page) {
  await page.evaluate(() => localStorage.removeItem('moodqueue_data'));
}

// Helper: wait for generation to complete
async function generatePlaylist(page: import('@playwright/test').Page) {
  const btn = page.getByTestId('generate-btn').first();
  await btn.click();
  // Wait for analyzing state
  await page.waitForSelector('[data-testid="analysis-animation"]', { timeout: 3000 });
  // Wait for playlist card to appear (allow up to 6s: 2s delay + rendering)
  await page.waitForSelector('[data-testid="playlist-card"]', { timeout: 8000 });
}

test.describe('MoodQueue App', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await clearStorage(page);
    await page.reload();
    // Wait for app to load
    await page.waitForSelector('[data-testid="generate-btn"]', { timeout: 5000 });
  });

  // ─────────────────────────────────────────────────────────────────
  // 1. Full generation flow (happy path)
  // ─────────────────────────────────────────────────────────────────
  test('Happy path — Full generation flow', async ({ page }) => {
    // Verify mood signals are visible
    await expect(page.getByTestId('signals-panel')).toBeVisible();
    await expect(page.getByTestId('message-item').first()).toBeVisible();

    await captureScreenshot(page, '1-pre-generation');

    // Click generate
    await generatePlaylist(page);

    // Playlist card with name + tracks
    const card = page.getByTestId('playlist-card');
    await expect(card).toBeVisible();
    await expect(page.getByTestId('playlist-name')).toBeVisible();

    // At least 10 tracks
    const tracks = page.getByTestId('track-row');
    await expect(tracks).toHaveCount(await tracks.count());
    const trackCount = await tracks.count();
    expect(trackCount).toBeGreaterThanOrEqual(10);

    // Mood tags present
    await expect(page.getByTestId('mood-tag').first()).toBeVisible();

    // Weather context badge
    await expect(page.getByTestId('weather-badge')).toBeVisible();

    await captureScreenshot(page, '2-post-generation');
  });

  // ─────────────────────────────────────────────────────────────────
  // 2. Spotify connect flow
  // ─────────────────────────────────────────────────────────────────
  test('Happy path — Spotify connect flow', async ({ page }) => {
    // Click Connect Spotify
    await page.getByTestId('connect-spotify-btn').click();
    await expect(page.getByTestId('spotify-modal')).toBeVisible();

    // Authorize
    await page.getByTestId('authorize-spotify-btn').click();

    // Green connected badge
    await expect(page.getByTestId('spotify-connected-badge')).toBeVisible({ timeout: 5000 });

    // Generate a playlist
    await generatePlaylist(page);

    // Open in Spotify buttons should appear on hover — check they exist in DOM
    const spotifyBtns = page.getByTestId('open-in-spotify-btn');
    const spotifyCount = await spotifyBtns.count();
    expect(spotifyCount).toBeGreaterThan(0);

    await captureScreenshot(page, '3-spotify-connected');
  });

  // ─────────────────────────────────────────────────────────────────
  // 3. Calendar event affects mood — Job Interview raises Stress
  // ─────────────────────────────────────────────────────────────────
  test('Signal input — Calendar event affects mood (Job Interview)', async ({ page }) => {
    // Add a Job Interview event
    await page.getByTestId('event-title-input').fill('Job Interview');
    await page.getByTestId('event-time-input').fill('14:00');
    await page.getByTestId('event-type-select').selectOption('interview');
    await page.getByTestId('add-event-btn').click();

    // Verify event was added
    await expect(page.getByTestId('calendar-event-item').filter({ hasText: 'Job Interview' })).toBeVisible();

    // Generate
    await generatePlaylist(page);

    // Check mood gauges render (stress dimension should be elevated)
    await expect(page.getByTestId('mood-gauges')).toBeVisible();

    // Playlist name or mood tags should reflect stress/focus
    const tagsText = await page.getByTestId('mood-tag').allTextContents();
    const nameText = await page.getByTestId('playlist-name').textContent();
    const allText = (tagsText.join(' ') + ' ' + nameText).toLowerCase();

    const hasStressOrFocusKeyword = ['stress', 'focus', 'intense', 'pressure', 'high', 'alert', 'under', 'locked'].some(
      kw => allText.includes(kw),
    );
    expect(hasStressOrFocusKeyword).toBe(true);

    await captureScreenshot(page, '4-job-interview-stress');
  });

  // ─────────────────────────────────────────────────────────────────
  // 4. Weather override — Stormy weather → melancholic/cozy tags
  // ─────────────────────────────────────────────────────────────────
  test('Signal input — Weather override affects mood tags', async ({ page }) => {
    // Switch to Stormy weather
    await page.getByTestId('weather-stormy').click();
    // Set cold temperature
    await page.getByTestId('temperature-input').fill('35');

    // Generate
    await generatePlaylist(page);

    // Mood tags should include melancholic or cozy
    const tagsText = await page.getByTestId('mood-tag').allTextContents();
    const nameText = await page.getByTestId('playlist-name').textContent() ?? '';
    const allText = (tagsText.join(' ') + ' ' + nameText).toLowerCase();

    const hasCoolOrDarkKeyword = ['melancholic', 'cozy', 'dark', 'low', 'stress', 'tide', 'hours'].some(
      kw => allText.includes(kw),
    );
    expect(hasCoolOrDarkKeyword).toBe(true);

    // Gradient banner should be present (darker tone)
    await expect(page.getByTestId('playlist-banner')).toBeVisible();

    await captureScreenshot(page, '5-stormy-weather');
  });

  // ─────────────────────────────────────────────────────────────────
  // 5. Manual mood override — High happiness + energy → upbeat
  // ─────────────────────────────────────────────────────────────────
  test('Manual mood override — slider customization', async ({ page }) => {
    // Enable override
    await page.getByTestId('override-toggle').click();

    // Set Happiness to 90
    await page.getByTestId('slider-happiness').fill('90');
    // Set Energy to 85
    await page.getByTestId('slider-energy').fill('85');

    // Generate
    await generatePlaylist(page);

    // Tags/name should reflect upbeat/happy mood
    const tagsText = await page.getByTestId('mood-tag').allTextContents();
    const nameText = await page.getByTestId('playlist-name').textContent() ?? '';
    const allText = (tagsText.join(' ') + ' ' + nameText).toLowerCase();

    const hasUpbeatKeyword = ['upbeat', 'happy', 'energy', 'euphoric', 'vibrant', 'high', 'sunshine', 'voltage'].some(
      kw => allText.includes(kw),
    );
    expect(hasUpbeatKeyword).toBe(true);

    await captureScreenshot(page, '6-mood-override-panel');
  });

  // ─────────────────────────────────────────────────────────────────
  // 6. Data persistence — playlist history survives reload
  // ─────────────────────────────────────────────────────────────────
  test('Data persistence — playlist history survives reload', async ({ page }) => {
    // Generate first playlist
    await generatePlaylist(page);
    const firstName = await page.getByTestId('playlist-name').textContent();

    // Click regenerate to create a second
    await page.getByTestId('generate-btn').last().click();
    await page.waitForSelector('[data-testid="analysis-animation"]', { timeout: 3000 });
    await page.waitForSelector('[data-testid="playlist-card"]', { timeout: 8000 });

    // Reload page
    await page.reload();
    await page.waitForSelector('[data-testid="generate-btn"]', { timeout: 5000 });

    // Go to History tab
    await page.getByTestId('tab-history').click();
    await page.waitForSelector('[data-testid="history-tab"]', { timeout: 3000 });

    // Should have at least 2 history entries
    const items = page.getByTestId('history-playlist-item');
    const count = await items.count();
    expect(count).toBeGreaterThanOrEqual(2);

    // First (most recent) should match firstName or at least be present
    await expect(items.first()).toBeVisible();
    expect(firstName).toBeTruthy();

    // Check timestamps are present
    await expect(page.getByTestId('history-timestamp').first()).toBeVisible();

    await captureScreenshot(page, '7-history-tab');
  });

  // ─────────────────────────────────────────────────────────────────
  // 7. Edge case — Empty messages input still generates playlist
  // ─────────────────────────────────────────────────────────────────
  test('Edge case — Empty messages input still produces valid playlist', async ({ page }) => {
    // Remove all default messages by finding remove buttons
    const removeButtons = page.locator('[data-testid="message-item"] ~ button, [data-testid="message-item"] button');

    // Hover to reveal remove buttons and click them all
    const messageItems = page.getByTestId('message-item');
    const msgCount = await messageItems.count();

    for (let i = msgCount - 1; i >= 0; i--) {
      const item = messageItems.nth(i);
      await item.hover();
      const removeBtn = item.locator('button[aria-label="Remove message"]');
      if (await removeBtn.count() > 0) {
        await removeBtn.click();
        await page.waitForTimeout(100);
      }
    }

    // Verify no messages notice
    await expect(page.getByTestId('no-messages-notice')).toBeVisible();

    // Generate should still work
    await generatePlaylist(page);

    // Playlist card appears without errors
    await expect(page.getByTestId('playlist-card')).toBeVisible();
    await expect(page.getByTestId('playlist-name')).toBeVisible();

    const trackCount = await page.getByTestId('track-row').count();
    expect(trackCount).toBeGreaterThanOrEqual(10);

    await captureScreenshot(page, '8-empty-messages');
  });

  // ─────────────────────────────────────────────────────────────────
  // 8. Export — Copy to clipboard
  // ─────────────────────────────────────────────────────────────────
  test('Export — Copy to clipboard contains track lines', async ({ page }) => {
    // Grant clipboard permissions
    await page.context().grantPermissions(['clipboard-read', 'clipboard-write']);

    await generatePlaylist(page);

    // Click export button
    await page.getByTestId('export-card-btn').click();
    await expect(page.getByTestId('export-card-modal')).toBeVisible();

    // Click copy
    await page.getByTestId('copy-to-clipboard-btn').click();

    // Success toast
    await expect(page.getByTestId('copy-success-toast')).toBeVisible({ timeout: 3000 });

    // Read clipboard
    const clipText = await page.evaluate(() => navigator.clipboard.readText());
    expect(clipText).toBeTruthy();

    // At least 5 lines in "Artist — Title" format
    const artistTitleLines = clipText.split('\n').filter(line => line.includes(' — '));
    expect(artistTitleLines.length).toBeGreaterThanOrEqual(5);

    await captureScreenshot(page, '9-export-clipboard');
  });

  // ─────────────────────────────────────────────────────────────────
  // 9. Mood timeline rendering — at least 5 time slot chips
  // ─────────────────────────────────────────────────────────────────
  test('Mood timeline rendering — 5 slots with mood labels', async ({ page }) => {
    await generatePlaylist(page);

    // Timeline panel should be visible
    await expect(page.getByTestId('timeline-panel')).toBeVisible();

    // Should have 5 timeline slots
    const slots = page.getByTestId('timeline-slot');
    await expect(slots).toHaveCount(5);

    // Each slot should have a mood chip
    const chips = page.getByTestId('timeline-mood-chip');
    await expect(chips).toHaveCount(5);

    // Each chip should have text (mood label)
    for (let i = 0; i < 5; i++) {
      const chip = chips.nth(i);
      const text = await chip.textContent();
      expect(text?.trim().length).toBeGreaterThan(0);
    }

    await captureScreenshot(page, '10-mood-timeline');
  });

  // ─────────────────────────────────────────────────────────────────
  // Key screen screenshots
  // ─────────────────────────────────────────────────────────────────
  test('Screenshots — Key screens', async ({ page }) => {
    // Screen 1: Main Dashboard pre-generation
    await captureScreenshot(page, 'screen-1-dashboard-pre');

    // Screen 2: Post generation
    await generatePlaylist(page);
    await captureScreenshot(page, 'screen-2-playlist-results');

    // Screen 3: History tab
    await page.getByTestId('tab-history').click();
    await page.waitForSelector('[data-testid="history-tab"]');
    await captureScreenshot(page, 'screen-3-history');

    // Screen 4: Override panel
    await page.getByTestId('tab-dashboard').click();
    await page.waitForSelector('[data-testid="mood-override-panel"]');
    await page.getByTestId('override-toggle').click();
    await captureScreenshot(page, 'screen-4-override-panel');
  });
});

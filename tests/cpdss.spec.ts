import { test, expect } from "@playwright/test";
 
test.describe("Admin Test", () => {
  test.use({ storageState: ".auth/cpdss1.json" });
  test.beforeEach(async ({ page }) => {
    // Maximize the browser window
    await page.setViewportSize({ width: 1920, height: 1080 });
    await page.goto("https://mol-qa.cp-dss.com/login");
  });
 
   test("fleet page ", async ({ page }) => {
    // Click the expand button and wait for it to take effect
    await page.locator('.vessel-card-expand-collapse-btn').click();
    await page.waitForTimeout(1000); // Wait for expansion animation



    // Define locators for the heading and the icon
    // const vesselHeading = page.locator('.vessel-card-heading:has-text("ATLANTIC PIONEER")');
    // // const statusIcon = page.locator('.vessel-card-heading:has-text("ATLANTIC PIONEER") a.menu-item-icon.status[tooltipposition="top"]');

    // // Wait for the heading to be visible and hover to reveal the icon
    // await vesselHeading.waitFor({ state: 'visible', timeout: 10000 });
    // await vesselHeading.hover();
    // await vesselHeading.locator('css=+ div.vessel-card-submenu a.menu-item-icon.status').click();

    // Wait for the status icon to be visible and then click it
    // await statusIcon.waitFor({ state: 'visible', timeout: 10000 });
    // await statusIcon.click();
    const vesselCard = page.locator('.vessel-card', { has: page.locator('.vessel-card-heading', { hasText: 'ATLANTIC PIONEER' }) });

// Hover over its heading
await vesselCard.locator('.vessel-card-heading').hover();

// Click the status icon inside its submenu
await vesselCard.locator('.vessel-card-submenu a.menu-item-icon.status').click();
await page.waitForURL("**/cpdss/business/voyage-status", { timeout: 10000 });
expect(page.url()).toBe("https://mol-qa.cp-dss.com/cpdss/business/voyage-status");
await page.waitForLoadState('networkidle');
await page.getByText('Create New Voyage').click(); 
await page.pause();
    
   });
 });
import { test as setup, expect } from "@playwright/test";
 
setup("create cpdss auth", async ({ page, context }) => {
  const username = "cpdssuser";
  const password = "Admin@123";
  const cpdssAuthfile1 = ".auth/cpdss1.json";
 
  // Navigate to login page
  await page.goto("https://mol-qa.cp-dss.com/login", { waitUntil: 'load' });
  
  // Wait for initial page load and the sign-in options to be visible
  await page.waitForSelector('text="Sign In With"', { state: 'visible', timeout: 30000 });
  
  // Click the "Other Users" button using the exact selector from the page
  const otherUsersButton = page.getByRole('button', { name: 'Other Users', exact: true });
  await otherUsersButton.waitFor({ state: 'visible', timeout: 30000 });
  await otherUsersButton.click();
  
  // Wait for the login form to be visible
  await page.waitForSelector('text="Sign in to your account"', { state: 'visible', timeout: 30000 });

  // Fill in the login form using the exact locators from the page
  await page.getByRole('textbox', { name: 'Username or email' }).fill(username);
  await page.getByRole('textbox', { name: 'Password' }).fill(password);
  await page.getByRole('button', { name: 'Sign In' }).click();
 
  // Wait for the initial navigation after login
  await page.waitForURL("**/cpdss/**", { timeout: 30000 });
  
  // Wait for the Fleet section to be visible in the navigation
  await page.waitForSelector('text=Fleet', { state: 'visible', timeout: 30000 });
  
  // Store the authentication state
  await context.storageState({ path: cpdssAuthfile1 });
})

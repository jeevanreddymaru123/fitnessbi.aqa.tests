import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';

Given('I am on the main dashboard', async function(this: CustomWorld) {
  await this.analyzeAdminPage.gotoDashboard();
});

Then('I should see the following left menu items:', async function(this: CustomWorld, dataTable) {
  const expectedItems = dataTable.raw().map((row: string[]) => row[0]);
  const actualItems = await this.analyzeAdminPage.getLeftMenuItems();
  for (const item of expectedItems) {
    const found = actualItems.some(actual => actual.includes(item));
    if (!found) {
      throw new Error(`Expected menu item '${item}' not found. Actual items: ${actualItems.join(', ')}`);
    }
  }
});

When('I click on the {string} tab', async function(this: CustomWorld, tabName: string) {
  if (tabName === 'Analyze') {
    await this.analyzeAdminPage.clickAnalyzeTab();
  } else if (tabName === 'Customize') {
    await this.analyzeAdminPage.clickCustomizeTab();
  } else {
    throw new Error(`Tab ${tabName} not implemented.`);
  }
});

Then('I should see the following under the Analyze tab:', async function(this: CustomWorld, dataTable) {
  const expectedItems = dataTable.raw().map((row: string[]) => row[0]);
  const actualItems = await this.analyzeAdminPage.getAnalyzeTabItems();
  for (const item of expectedItems) {
    const found = actualItems.some(actual => actual.includes(item));
    if (!found) {
      throw new Error(`Expected Analyze tab item '${item}' not found. Actual items: ${actualItems.join(', ')}`);
    }
  }
});

Then('I should see the following under the Customize tab:', async function(this: CustomWorld, dataTable) {
  const expectedItems = dataTable.raw().map((row: string[]) => row[0]);
  const actualItems = await this.analyzeAdminPage.getCustomizeTabItems();
  for (const item of expectedItems) {
    const found = actualItems.some(actual => actual.includes(item));
    if (!found) {
      throw new Error(`Expected Customize tab item '${item}' not found. Actual items: ${actualItems.join(', ')}`);
    }
  }
});

When('I click on the user profile menu', async function(this: CustomWorld) {
  // Dismiss any Pendo overlay first
  try {
    const pendoClose = this.page.locator('button._pendo-close-guide, [id*="pendo-close"]');
    if (await pendoClose.count() > 0) {
      await pendoClose.first().click();
      await this.page.waitForTimeout(1000);
    }
  } catch { /* no pendo overlay */ }

  await this.homePage.profileIcon.click();
});

Then('I should see the following user options:', async function(this: CustomWorld, dataTable) {
  const expectedOptions = dataTable.raw().map((row: string[]) => row[0]);
  await this.page.waitForTimeout(2000);

  // Collect menu items from both menuitem role and the settings menu container
  const menuContainer = this.page.getByTestId('settings-menu-menu-btn');
  const allItems = menuContainer.locator('[role="menuitem"], [data-testid*="menu-item"]');
  await allItems.first().waitFor({ state: 'visible', timeout: 10000 });
  const actualOptions = (await allItems.allTextContents()).map(t => t.trim()).filter(t => t.length > 0);

  console.log(`[AnalyzeAdmin] Profile menu options: ${actualOptions.join(', ')}`);

  for (const option of expectedOptions) {
    const found = actualOptions.some(actual => actual.toLowerCase().includes(option.toLowerCase()));
    if (!found) {
      throw new Error(`Expected user option '${option}' not found. Actual options: ${actualOptions.join(', ')}`);
    }
  }
});

Then('I should see the {string} section', async function(this: CustomWorld, sectionName: string) {
  const visible = await this.homePage.hasSection(sectionName);
  if (!visible) {
    throw new Error(`Section '${sectionName}' not found on the page.`);
  }
});

Then('I should see the message {string}', async function(this: CustomWorld, message: string) {
  const visible = await this.homePage.getSectionFallbackMessage(message);
  if (!visible) {
    throw new Error(`Expected message '${message}' not found on the page.`);
  }
});

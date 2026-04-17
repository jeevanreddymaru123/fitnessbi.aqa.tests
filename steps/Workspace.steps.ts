import { When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';

When('I click on the +create button', async function(this: CustomWorld) {
  await this.homePage.clickPlusCreateButton();
});

When('I click on the global search bar', async function(this: CustomWorld) {
  await this.homePage.searchBar.click();
});

When('I type {string} in the search bar', async function(this: CustomWorld, text: string) {
  await this.homePage.searchBar.fill(text);
});

When('I select {string} from the search results', async function(this: CustomWorld, workspaceName: string) {
  await this.page.getByText(workspaceName, { exact: true }).click();
});

Then('I should be navigated to the {string} workspace', async function(this: CustomWorld, workspaceName: string) {
  await this.page.waitForLoadState('networkidle');
  await this.page.waitForTimeout(3000);
  const workspaceText = this.page.getByText(workspaceName).first();
  await expect(workspaceText).toBeVisible({ timeout: 10000 });
}); 
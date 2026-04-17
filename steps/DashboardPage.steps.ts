import { When, Then } from '@cucumber/cucumber';
import { CustomWorld } from '../support/world';

When('I select the {string} tab', async function (this: CustomWorld, tabName: 'Analyze' | 'Customize') {
  await this.dashboardPage.selectTab(tabName);
});

Then('I should see the {string} tags for the dashboard {string}', async function (this: CustomWorld, filterName: 'Tags' | 'Quick Dates' | 'Add to tag' | 'Delete' | 'Add to tag and Delete', dashboardName: string) {
  await this.dashboardPage.assertFilterVisibleForDashboard(filterName, dashboardName);
});

Then('I should see the {string} filter for the dashboard {string}', async function (this: CustomWorld, filterName: 'Tags' | 'Quick Dates' | 'Add to tag' | 'Delete' | 'Add to tag and Delete', dashboardName: string) {
  await this.dashboardPage.assertFilterVisibleForDashboard(filterName, dashboardName);
});

Then('I should see available filters for the dashboard {string}', async function (this: CustomWorld, dashboardName: string) {
  const availableFilters = await this.dashboardPage.getAvailableFiltersOnDashboard(dashboardName);
  console.log(`Available filters on "${dashboardName}": ${availableFilters.join(', ')}`);
});

Then('I should see all available saved dashboards', async function (this: CustomWorld) {
  await this.dashboardPage.listAllSavedDashboards();
});

Then('I should inspect the page for title elements', async function (this: CustomWorld) {
  await this.dashboardPage.inspectPageForTitleElements();
});

When('I view the saved dashboard named {string}', async function (this: CustomWorld, dashboardName: string) {
  await this.dashboardPage.viewSavedDashboard(dashboardName);
});

Then('I should see the dashboard title {string}', async function (this: CustomWorld, expectedTitle: string) {
  await this.dashboardPage.assertDashboardTitle(expectedTitle);
});

When('I click on the {string} quick action button', async function(this: CustomWorld, dashboardName: string) {
  await this.dashboardPage.clickQuickActionButton(dashboardName);
});

When('I select quick action {string} option', async function(this: CustomWorld, option: string) {
  await this.dashboardPage.selectQuickActionOption(option);
});

When('I select the {string} tag', async function(this: CustomWorld, tagName: string) {
  await this.dashboardPage.selectTag(tagName);
});

When('I should wait until assertion complete', async function(this: CustomWorld) {
  await this.dashboardPage.waitForAssertionComplete()
});

When('I unselect the {string} tag', async function(this: CustomWorld, tagName: string) {
  await this.dashboardPage.unselectTag(tagName);
});

When('I click on the {string} dashboard', async function(this: CustomWorld, dashboardName: string) {
  await this.dashboardPage.viewSavedDashboard(dashboardName);
});

When('I click on the {string} dropdown', async function(this: CustomWorld, dropdownName: string) {
  await this.dashboardPage.clickDropdown(dropdownName);
});

When('I select {string}', async function(this: CustomWorld, option: string) {
  await this.dashboardPage.selectDropdownOption(option);
});

When('I enter the dashboard name as {string}', async function(this: CustomWorld, name: string) {
  await this.dashboardPage.enterDashboardName(name);
});

When('I click back to list', async function(this: CustomWorld) {
  await this.dashboardPage.clickBackToList();
});

When('I go to the data fields {string} tab', async function(this: CustomWorld, tabName: string) {
  await this.dashboardPage.selectTab(tabName as 'Analyze' | 'Customize');
});

When('I search for the dashboard {string}', async function(this: CustomWorld, dashboardName: string) {
  await this.dashboardPage.searchDashboard(dashboardName);
});

When('I search for the saved dashboard {string}', async function(this: CustomWorld, dashboardName: string) {
  await this.dashboardPage.saveSearchDashboard(dashboardName);
});

Then('I should see the dashboard {string}', async function(this: CustomWorld, dashboardName: string) {
  await this.dashboardPage.assertDashboardVisible(dashboardName);
});

Then('I should clear the text {string}', async function(this: CustomWorld, dashboardName: string) {
  await this.dashboardPage.clearText(dashboardName);
});

When('I click {string} in the dialog', async function(this: CustomWorld, action: string) {
  await this.dashboardPage.clickDialogAction(action.toLowerCase());
});

Then('I select action {string} option', async function(this: CustomWorld, action: string) {
  await this.dashboardPage.clickDialogAction(action);
});
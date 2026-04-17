import { When, Then } from '@cucumber/cucumber';
import { CustomWorld } from '../support/world';

When('I enter the report name as {string}', async function(this: CustomWorld, reportName: string) {
  await this.adhocReportsPage.enterReportName(reportName);
});

When('I select the {string} dataset', async function(this: CustomWorld, dataset: string) {
  await this.adhocReportsPage.selectDataset(dataset);
});

When('I add the {string} and {string} columns', async function(this: CustomWorld, col1: string, col2: string) {
  await this.adhocReportsPage.addColumns([col1, col2]);
});

When('I save the report', async function(this: CustomWorld) {
  await this.adhocReportsPage.saveReport();
});

When('I open the report named {string}', async function(this: CustomWorld, reportName: string) {
  await this.adhocReportsPage.openReport(reportName);
});

When('I add a filter for {string} with value {string}', async function(this: CustomWorld, field: string, value: string) {
  await this.adhocReportsPage.addFilter(field, value);
});

When('I apply the filters', async function(this: CustomWorld) {
  await this.adhocReportsPage.applyFilters();
});

Then('I should see the filtered results for {string} region', async function(this: CustomWorld, region: string) {
  await this.adhocReportsPage.assertFilteredResults(region);
});

When('I click on the "Share" button', async function(this: CustomWorld) {
  await this.adhocReportsPage.clickShareButton();
});

When('I enter the email {string}', async function(this: CustomWorld, email: string) {
  await this.adhocReportsPage.enterShareEmail(email);
});

When('I send the share invitation', async function(this: CustomWorld) {
  await this.adhocReportsPage.sendShareInvitation();
});

When('I click on the "Schedule Email" button', async function(this: CustomWorld) {
  await this.adhocReportsPage.clickScheduleEmailButton();
});

When('I set the schedule to {string}', async function(this: CustomWorld, schedule: string) {
  await this.adhocReportsPage.setSchedule(schedule);
});

When('I save the schedule', async function(this: CustomWorld) {
  await this.adhocReportsPage.saveSchedule();
});

When('I click on the "Copy" button', async function(this: CustomWorld) {
  await this.adhocReportsPage.clickCopyButton();
});

When('I select the workspace {string}', async function(this: CustomWorld, workspace: string) {
  await this.adhocReportsPage.selectWorkspace(workspace);
});

When(
  /^I select the Destination workspace "([^"]*)"$/,
  async function (this: CustomWorld, workspace: string) {
    await this.adhocReportsPage.selectWorkspace(workspace);
  }
);

When('I wait for the destination workspace to load', async function(this: CustomWorld) {
  await this.adhocReportsPage.waitForDestinationWorkspaceLoaded();
});

When('I confirm the copy', async function(this: CustomWorld) {
  await this.adhocReportsPage.confirmCopy();
});

When('I search for the report {string}', async function(this: CustomWorld, reportName: string) {
  await this.adhocReportsPage.searchReport(reportName);
});

When('I click on the quick action button for {string}', async function(this: CustomWorld, reportName: string) {
  await this.adhocReportsPage.clickQuickActionButton(reportName);
});

When('I select the option {string} in the {string} dropdown', async function(this: CustomWorld, option: string, dropdownLabel: string) {
  await this.adhocReportsPage.selectDropdown(dropdownLabel, option);
});

When('I go to the {string} tab', async function(this: CustomWorld, tabName: string) {
  await this.adhocReportsPage.goToTab(tabName);
});

When('I search for {string} in the search bar', async function(this: CustomWorld, searchTerm: string) {
  await this.adhocReportsPage.searchInTab(searchTerm);
});

When('I search for {string} in the dimensions search bar', async function(this: CustomWorld, searchTerm: string) {
  await this.adhocReportsPage.searchInTab(searchTerm);
});

When('I drag {string} to the values area', async function(this: CustomWorld, itemText: string) {
  await this.adhocReportsPage.dragItemToValues(itemText);
});

When('I drag {string} to the dimensions', async function(this: CustomWorld, itemText: string) {
  await this.adhocReportsPage.dragItemToDimensions(itemText);
});

When('I click on "Filters" tab of report parameters', async function(this: CustomWorld) {
  await this.adhocReportsPage.goToTab('Filters (0)');
});

When('I drag {string} to the filters area', async function(this: CustomWorld, itemText: string) {
  await this.adhocReportsPage.dragItemToFilters(itemText);
});

When('I enter {string} in the filter value input', async function(this: CustomWorld, value: string) {
  await this.adhocReportsPage.enterFilterValue(value);
});

When('I click on the {string} actions dropdown', async function(this: CustomWorld, action: string) {
  await this.adhocReportsPage.clickActionsDropdown(action);
});

When('I select report actions {string} option', async function(this: CustomWorld, reportAction: string) {
  await this.adhocReportsPage.selectShareReportOption(reportAction);
});

When('I search for {string} in the share search bar', async function(this: CustomWorld, searchTerm: string) {
  await this.adhocReportsPage.searchShareUser(searchTerm);
});

When('I select the first user in the search results', async function(this: CustomWorld) {
  await this.adhocReportsPage.selectFirstShareUser();
});

When('I click on the Add Schedule button', async function(this: CustomWorld) {
  await this.adhocReportsPage.clickAddScheduleButton();
});

When('I fill today\'s date in the start date input field', async function(this: CustomWorld) {
  await this.adhocReportsPage.fillStartDateWithToday();
});

When('I fill {string} in the Email Subject input field', async function(this: CustomWorld, subject: string) {
  await this.adhocReportsPage.fillEmailSubject(subject);
});

When('I search for {string} in the subscribers field', async function(this: CustomWorld, subscriber: string) {
  await this.adhocReportsPage.searchSubscriber(subscriber);
});

When('I wait for the subscribers list to load', async function(this: CustomWorld) {
  await this.adhocReportsPage.waitForSubscribersList();
});

When('I click on the edit icon of the schedule', async function(this: CustomWorld) {
  await this.adhocReportsPage.clickEditScheduleIcon();
});

When('I change the date to tomorrow\'s date', async function(this: CustomWorld) {
  await this.adhocReportsPage.fillStartDateWithTomorrow();
});

When('I click on the delete icon of the schedule', async function(this: CustomWorld) {
  await this.adhocReportsPage.clickDeleteScheduleIcon();
});

When('I confirm to delete the schedule', async function(this: CustomWorld) {
  await this.adhocReportsPage.clickConfirmButton();
});



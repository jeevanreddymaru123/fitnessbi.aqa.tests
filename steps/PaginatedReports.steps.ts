import { When, Then } from '@cucumber/cucumber';
import { CustomWorld } from '../support/world';

When('I search for {string} in search bar', async function(this: CustomWorld, reportName: string) {
  // First inspect the page to see what elements are available
  await this.paginatedReportsPage.inspectPageForElements();
  // Then try to search
  await this.paginatedReportsPage.searchReport(reportName);
});

When('I select the report {string}', async function(this: CustomWorld, reportName: string) {
  await this.paginatedReportsPage.selectReport(reportName);
});

When('I click on the "Actions" button for paginated report', async function(this: CustomWorld) {
  await this.paginatedReportsPage.clickActionsButton();
});

When('I select paginated report actions {string} option', async function(this: CustomWorld, action: string) {
  await this.paginatedReportsPage.selectReportAction(action);
});

When('I click on the Add Schedule button for paginated report', async function(this: CustomWorld) {
  await this.paginatedReportsPage.clickAddScheduleButton();
});

When('I select the option {string} in the {string} dropdown for paginated report', async function(this: CustomWorld, option: string, dropdownName: string){
   await this.paginatedReportsPage.selectSchedulingCycle(option);
});

When('I select the location {string} for paginated report', async function(this: CustomWorld, location: string) {
  await this.paginatedReportsPage.selectLocation(location);
});

When('I click the location dropdown header to close it', async function(this: CustomWorld) {
  await this.paginatedReportsPage.closeLocationDropdown();
});

When('I open the date picker and select date {string}', async function(this: CustomWorld, day: string) {
  await this.paginatedReportsPage.openDatePicker();
  await this.paginatedReportsPage.selectDate(day);
});

When('I fill {string} in the textbox with name {string}', async function(this: CustomWorld, text: string, fieldName: string) {
  await this.paginatedReportsPage.fillTextInField(fieldName, text);
});

When('I scroll down the navigation bar', async function(this: CustomWorld) {
  await this.paginatedReportsPage.scrollDownNavigationBar();
});

When('I search for {string} in the Subscribers field', async function(this: CustomWorld, subscriberName: string) {
  await this.paginatedReportsPage.searchSubscriber(subscriberName);
});

When('I click on the "Save" button for paginated report', async function(this: CustomWorld) {
  await this.paginatedReportsPage.clickSaveButton();
});

When('I click on the edit icon of the paginated report schedule', async function(this: CustomWorld) {
  await this.paginatedReportsPage.clickEditScheduleIcon();
});

When('I change the date to tomorrow\'s date for paginated report', async function(this: CustomWorld) {
  // This would need to be implemented based on the actual date picker functionality
  await this.paginatedReportsPage.openDatePicker();
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  await this.paginatedReportsPage.selectDate(tomorrow.getDate().toString());
});

When('I click on the delete icon of the paginated report schedule', async function(this: CustomWorld) {
  await this.paginatedReportsPage.clickDeleteScheduleIcon();
});

When('I confirm to delete the paginated report schedule', async function(this: CustomWorld) {
  await this.paginatedReportsPage.confirmDelete();
});

When('I open the location dropdown in the report iframe', async function(this: CustomWorld) {
  await this.paginatedReportsPage.openLocationDropdownInIframe();
});

When('I select the location from  dropdown in the report iframe', async function (this: CustomWorld) {         
  await this.paginatedReportsPage.selectLocationInIframe();

});

When('I submit the report parameters', async function(this: CustomWorld) {
  await this.paginatedReportsPage.submitReportParameters();
});

When('I click on the quick action button for paginated report {string}', async function(this: CustomWorld, reportName: string) {
  await this.paginatedReportsPage.clickQuickActionButton(reportName);
});

When('I select quick action view option for paginated report', async function(this: CustomWorld) {
  await this.paginatedReportsPage.selectQuickActionOption();
});

When('I click on the "Report" actions dropdown for paginated report', async function(this: CustomWorld) {
  await this.paginatedReportsPage.clickReportActionsDropdown();
});

Then('I should see the tags for the paginated report', async function(this: CustomWorld) {
  await this.paginatedReportsPage.assertTagsVisible();
}); 
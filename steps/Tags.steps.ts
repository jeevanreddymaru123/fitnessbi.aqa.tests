import { Given, When, Then } from '@cucumber/cucumber';
import { CustomWorld } from '../support/world';

// Click the Create Tag button
When('I click on the Create Tag button', async function(this: CustomWorld) {
  await this.tagsPage.createTagButton.click();
});

// Enter tag name
When('I enter the tag name {string}', async function(this: CustomWorld, tagName: string) {
  await this.tagsPage.enterTagName(tagName);
});

// Enter tag description
When('I enter the tag description {string}', async function(this: CustomWorld, description: string) {
  await this.tagsPage.enterTagDescription(description);
});

// Select tag user
When('I select the tag user {string} using search {string}', async function(this: CustomWorld, userOptionText: string, searchText: string) {
  await this.tagsPage.selectTagUser(userOptionText, searchText);
});

// Remove selected tag user chip
When('I remove the existing tag user', async function(this: CustomWorld) {
  // Click the close icon on the first selected chip inside UsersTag wrapper
  const wrapper = this.page.getByTestId('UsersTag-multiselect-wrapper');
  const chipDelete = wrapper.locator('[class*="MuiChip-deleteIcon"], [data-testid="chip-delete-icon"]').first();
  await chipDelete.click();
});

// Select tag dashboard
When('I select the tag dashboard {string}', async function(this: CustomWorld, dashboardName: string) {
  await this.tagsPage.selectTagDashboard(dashboardName);
});

// Remove selected dashboard chip
When('I remove the existing tag dashboard', async function(this: CustomWorld) {
  const wrapper = this.page.getByTestId('PowerBIReportsTags-multiselect-wrapper');
  const chipDelete = wrapper.locator('[class*="MuiChip-deleteIcon"], [data-testid="chip-delete-icon"]').first();
  await chipDelete.click();
});

// Select tag report
When('I select the tag report {string}', async function(this: CustomWorld, reportName: string) {
  await this.tagsPage.selectTagReport(reportName);
});

// Select tag report by type (Custom | Standard | Corporate)
When('I select the {string} tag report {string}', async function(this: CustomWorld, reportType: string, reportName: string) {
  await this.tagsPage.selectTagReportByType(reportType, reportName);
});

// Remove selected report chip
When('I remove the existing tag report', async function(this: CustomWorld) {
  const wrapper = this.page.getByTestId('PaginatedReportsTags-multiselect-wrapper');
  const chipDelete = wrapper.locator('[class*="MuiChip-deleteIcon"], [data-testid="chip-delete-icon"]').first();
  await chipDelete.click();
});

// Select tag quickfact
When('I select the tag quickfact {string}', async function(this: CustomWorld, quickfactName: string) {
  await this.tagsPage.selectTagQuickfact(quickfactName);
});

// Select tag adhoc report
When('I select the tag adhoc report {string} using search {string}', async function(this: CustomWorld, adhocReportOptionText: string, searchText: string) {
  await this.tagsPage.selectTagAdhocReport(adhocReportOptionText, searchText);
});

// Search for tags
When('I search tags with {string}', async function(this: CustomWorld, tagName: string) {
  await this.tagsPage.searchTags(tagName);
});

// Open edit for tag
When('I click on edit icon for tag {string}', async function(this: CustomWorld, tagName: string) {
  await this.tagsPage.openEditIconForTag(tagName);
});

// Update tag name
When('I update the tag name to {string}', async function(this: CustomWorld, newName: string) {
  await this.tagsPage.updateTagName(newName);
});

// Click delete icon for tag
When('I click on delete icon for tag {string}', async function(this: CustomWorld, tagName: string) {
  await this.tagsPage.clickDeleteIcon(tagName);
});

// Confirm tag deletion
When('I confirm to delete the tag', async function(this: CustomWorld) {
  await this.tagsPage.confirmDeleteTag();
});

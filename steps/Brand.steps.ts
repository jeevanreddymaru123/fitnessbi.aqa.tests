import { Given, When, Then } from '@cucumber/cucumber';
import { CustomWorld } from '../support/world';

// Click the Create Label button
When('I click on the Create Label button', async function(this: CustomWorld) {
  await this.brandPage.createLabelButton.click();
});

// Enter label name
When('I enter the brand label name {string}', async function(this: CustomWorld, labelName: string) {
  await this.brandPage.enterLabelName(labelName);
});

// Select club for the label
When('I select the brand club {string}', async function(this: CustomWorld, clubName: string) {
  await this.brandPage.selectBrandClub(clubName);
});

// Select user for the label (search + pick option)
When('I select the brand user option {string} using search {string}', async function(this: CustomWorld, userOptionText: string, userSearchText: string) {
  await this.brandPage.selectBrandUser(userOptionText, userSearchText);
});

// Optional alias without quotes for Save click
When('I click on save', async function(this: CustomWorld) {
  await this.commonPage.clickButton('Save');
});

// Search for a label in grid
When('I search brand labels with {string}', async function(this: CustomWorld, labelName: string) {
  await this.brandPage.searchBrandLabels(labelName);
});

// Open edit drawer for label
When('I open edit for brand label', async function(this: CustomWorld) {
  await this.brandPage.clickFirstRowEditIcon();
});

// Update label name text
When('I update the brand label name to {string}', async function(this: CustomWorld, newName: string) {
  await this.brandPage.enterLabelName(newName);
});

// Click delete icon for label
When('I click on the delete icon for the brand label', async function(this: CustomWorld) {
  await this.brandPage.clickDeleteIcon();
});

// Confirm label deletion
When('I confirm to delete the brand label', async function(this: CustomWorld) {
  await this.brandPage.confirmDeleteLabel();
});


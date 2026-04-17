import { When, Then } from '@cucumber/cucumber';
import { CustomWorld } from '../support/world';

When('I move to the Gl Codes tab', async function(this: CustomWorld) {
  await this.glCodesPage.openTab();
});

When('I search GL Codes with {string}', async function(this: CustomWorld, term: string) {
  await this.glCodesPage.search(term);
});

When('I click on edit icon for the first GL code row', async function(this: CustomWorld) {
  await this.glCodesPage.openFirstRowEdit();
});

When('I update the GL Code with {string}', async function(this: CustomWorld, newCode: string) {
  await this.glCodesPage.updateCode(newCode);
});

When('I save GL code changes', async function(this: CustomWorld) {
  await this.glCodesPage.save();
});

When('I clear GL code changes', async function(this: CustomWorld) {
  await this.glCodesPage.clearChanges();
});

When('I confirm to clear GL code changes', async function(this: CustomWorld) {
  await this.glCodesPage.confirmClearChanges();
});




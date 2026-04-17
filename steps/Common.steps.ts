import { When, Then } from '@cucumber/cucumber';
import { CustomWorld } from '../support/world';

When('I navigate to the {string} page', async function(this: CustomWorld, pageName: string) {
  await this.commonPage.navigateToPage(pageName);
});

When('I navigate to the "{string}" page', async function(this: CustomWorld, pageName: string) {
  await this.commonPage.navigateToPage(pageName);
});

When('I click on the {string} button', async function(this: CustomWorld, buttonName: string) {
  await this.commonPage.clickButton(buttonName);
});

Then('I should see the notification as {string}', async function(this: CustomWorld, message: string) {
  await this.commonPage.assertMessage(message);
}); 
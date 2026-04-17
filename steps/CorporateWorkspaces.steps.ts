import { Given, When, Then } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { CustomWorld } from "../support/world";

// Quick action button steps
When(
  "I click on quick action button for {string}",
  async function (this: CustomWorld, workspaceName: string) {
    await this.corporateWorkspacesPage.clickQuickActionButton(workspaceName);
  }
);

When(
  "I click on {string} option",
  async function (this: CustomWorld, optionName: string) {
    if (optionName === "Details") {
      await this.corporateWorkspacesPage.clickDetailsOption();
    }
  }
);

// Dropdown and toggle steps
When(
  "I uncollapse the dropdown for {string}",
  async function (this: CustomWorld, workspaceName: string) {
    await this.corporateWorkspacesPage.uncollapseDropdown(workspaceName);
  }
);

When(
 /^I switch (on|off) "([^"]+)"$/,
  async function (this: CustomWorld, action: string, featureName: string) {
    await this.corporateWorkspacesPage.toggleFeatures(featureName);
  }
);

// Page reload step
When("I reload the page", async function (this: CustomWorld) {
  await this.corporateWorkspacesPage.reloadPage();
});

Then(
  `the {string} menu item should be {string}`,
  async function (this: CustomWorld, label: string, state: string) {
    if (state === "visible") {
      await this.corporateWorkspacesPage.assertVisible(label);
    } else {
      await this.corporateWorkspacesPage.assertNotVisible(label);
    }
  }
);

Then(
  `the {string} tab should be {string}`,
  async function (this: CustomWorld, tabName: string, state: string) {
    if (state === "visible") {
      await this.corporateWorkspacesPage.assertTabVisible(tabName);
    } else {
      await this.corporateWorkspacesPage.assertTabNotVisible(tabName);
    }
  }
);

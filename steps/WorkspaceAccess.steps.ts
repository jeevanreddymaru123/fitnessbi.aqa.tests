import { Given, When, Then } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { CustomWorld } from "../support/world";

// Create access steps
When('I click on the Create Access button', async function(this: CustomWorld) {
  await this.workspaceAccessPage.clickCreateAccessButton();
});

When('I enter {string} as the name', async function(this: CustomWorld, name: string) {
  await this.workspaceAccessPage.enterName(name);
});

When('I enter {string} as the description', async function(this: CustomWorld, description: string) {
  await this.workspaceAccessPage.enterDescription(description);
});

When('I search for {string} in the users and select the first result', async function(this: CustomWorld, searchTerm: string) {
  await this.workspaceAccessPage.searchAndSelectUser(searchTerm);
});

// Workspace selection steps - functions implemented but locators left empty
When('I select {string} as the {string} workspace', async function(this: CustomWorld, workspaceName: string, workspaceType: string) {
  await this.workspaceAccessPage.selectWorkspace(workspaceType as 'analyze' | 'customize' | 'other', workspaceName);
});



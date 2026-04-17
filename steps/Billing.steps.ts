import { When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';

When('I click on change plan', async function(this: CustomWorld) {
  await this.billingPage.clickChangePlanButton();
});

When('I change the workspace plan to {string}', async function(this: CustomWorld, planName: string) {
  await this.billingPage.changePlan(planName);
});

Then('I should see the updated plan as {string}', async function(this: CustomWorld, planName: string) {
  await this.billingPage.assertPlan(planName);
});

When('I disable the workspace', async function(this: CustomWorld) {
  await this.billingPage.disableWorkspace();
});

When('I change the billing date to {string}', async function(this: CustomWorld, date: string) {
  await this.billingPage.changeBillingDate(date);
});

When('I change the billing end date to {string}', async function(this: CustomWorld, date: string) {
  await this.billingPage.changeBillingEndDate(date);
});

When('I set the clubs slider to {string}', async function(this: CustomWorld, clubs: string) {
  await this.billingPage.setClubsValue(clubs);
});

When('I fill in the monthly fee field with {string}', async function(this: CustomWorld, monthlyFee: string) {
  await this.billingPage.setMonthlyFee(monthlyFee);
});

When('I click on the "Start Date" field', async function(this: CustomWorld) {
  await this.billingPage.clickStartDateField();
});

When('I set the "Start Date" to today\'s date', async function(this: CustomWorld) {
  await this.billingPage.setStartDateToToday();
});

When('I click on the "End Date" field', async function(this: CustomWorld) {
  await this.billingPage.clickEndDateField();
});

When('I set the "End Date" to next year\'s today\'s date', async function(this: CustomWorld) {
  await this.billingPage.setEndDateToNextYear();
});

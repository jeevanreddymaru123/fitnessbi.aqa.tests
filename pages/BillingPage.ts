import { expect, Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class BillingPage extends BasePage {
  readonly page: Page;

  constructor(page: Page) {
    super(page);
    this.page = page;
  }

  async clickChangePlanButton() {
    await this.page.getByTestId('changePlan').click();
  }

  async setClubsValue(clubs: string) {
    await this.page.getByTestId('clubs-input').locator('input').fill(clubs);
  }

  async setMonthlyFee(fee: string) {
    await this.page.getByTestId('monthly-fee-input').locator('input').fill(fee);
  }

  async clickSubmitButton() {
    await this.page.getByTestId('submit-plan-button').click();
  }

  async clickStartDateField() {
    await this.page.getByTestId('start-date-field').click();
  }

  async setStartDateToToday() {
    const today = new Date();
    await this.page.getByTestId('start-date-field').locator('input').fill(today.toLocaleDateString());
  }

  async clickEndDateField() {
    await this.page.getByTestId('end-date-field').click();
  }

  async setEndDateToNextYear() {
    const nextYear = new Date();
    nextYear.setFullYear(nextYear.getFullYear() + 1);
    await this.page.getByTestId('end-date-field').locator('input').fill(nextYear.toLocaleDateString());
  }

  async changePlan(planName: string) {
    await this.page.waitForTimeout(2000);
    const planOption = this.page.locator(`[data-testid*="plan"]`).filter({ hasText: planName }).first();
    try {
      await planOption.waitFor({ state: 'visible', timeout: 5000 });
      await planOption.click();
    } catch {
      const dropdown = this.page.locator('select, [role="combobox"], [role="listbox"]').first();
      await dropdown.click();
      await this.page.getByRole('option', { name: planName }).click();
    }
    await this.page.waitForTimeout(1000);
  }

  async assertPlan(planName: string) {
    await this.page.waitForTimeout(2000);
    const planText = this.page.getByText(planName);
    await expect(planText.first()).toBeVisible({ timeout: 10000 });
  }

  async disableWorkspace() {
    await this.page.waitForTimeout(1000);
    const disableToggle = this.page.locator('[data-testid*="disable"], [data-testid*="toggle"], [role="switch"]').first();
    try {
      await disableToggle.waitFor({ state: 'visible', timeout: 5000 });
      await disableToggle.click();
    } catch {
      const disableBtn = this.page.getByRole('button', { name: /disable/i }).first();
      await disableBtn.click();
    }
    await this.page.waitForTimeout(1000);
  }

  async changeBillingDate(date: string) {
    await this.page.waitForTimeout(1000);
    const dateInput = this.page.locator('[data-testid*="billing-date"], [data-testid*="billingDate"], input[type="date"]').first();
    await dateInput.waitFor({ state: 'visible', timeout: 10000 });
    await dateInput.fill(date);
    
    const saveBtn = this.page.getByRole('button', { name: /save|update|submit/i }).first();
    try {
      await saveBtn.waitFor({ state: 'visible', timeout: 5000 });
      await saveBtn.click();
    } catch {
      await this.page.keyboard.press('Enter');
    }
    await this.page.waitForTimeout(2000);
  }
  async changeBillingEndDate(date: string) {
    await this.page.waitForTimeout(1000);
    const endDateInput = this.page.getByTestId('end-date-field').locator('input');
    await endDateInput.waitFor({ state: 'visible', timeout: 10000 });
    await endDateInput.fill(date);

    const saveBtn = this.page.getByRole('button', { name: /save|update|submit/i }).first();
    try {
      await saveBtn.waitFor({ state: 'visible', timeout: 5000 });
      await saveBtn.click();
    } catch {
      await this.page.keyboard.press('Enter');
    }
    await this.page.waitForTimeout(2000);
  }
}

export default BillingPage;
import { expect, Page } from "@playwright/test";
import { CommonPage } from "./CommonPage";

function escapeRegExp(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export class AdhocReportsPage extends CommonPage {
  constructor(page: Page) {
    super(page);
  }

  async clickButton(buttonName: string) {
    await this.page
      .getByRole("button", { name: buttonName, exact: true })
      .click();
  }

  async enterReportName(reportName: string) {
    const container = this.page.locator('div:has(em:text("Report Name"))');
    const input = container.locator('input[placeholder="Type text here"]');

    // Fill the input field
    await input.fill(reportName);
  }

  async selectDataset(dataset: string) {
    await this.page.getByRole("option", { name: dataset, exact: true }).click();
  }

  async addColumns(columns: string[]) {
    for (const col of columns) {
      await this.page.getByText(col, { exact: true }).click();
    }
  }

  async saveReport() {
    await this.page.getByRole("button", { name: "Save", exact: true }).click();
  }

  async openReport(reportName: string) {
    await this.page.getByText(reportName, { exact: true }).click();
  }

  async addFilter(field: string, value: string) {
    await this.page.getByLabel(field).fill(value);
  }

  async applyFilters() {
    await this.page
      .getByRole("button", { name: "Apply Filters", exact: true })
      .click();
  }

  async assertFilteredResults(region: string) {
    await expect(this.page.getByText(region, { exact: true })).toBeVisible();
  }

  async clickShareButton() {
    await this.page.getByRole("button", { name: "Share", exact: true }).click();
  }

  async enterShareEmail(email: string) {
    await this.page.getByPlaceholder("Enter email").fill(email);
  }

  async sendShareInvitation() {
    await this.page.getByRole("button", { name: "Send", exact: true }).click();
  }

  async clickScheduleEmailButton() {
    await this.page
      .getByRole("button", { name: "Schedule Email", exact: true })
      .click();
  }

  async setSchedule(schedule: string) {
    await this.page.getByLabel("Schedule").fill(schedule);
  }

  async saveSchedule() {
    await this.page
      .getByRole("button", { name: "Save Schedule", exact: true })
      .click();
  }

  async clickCopyButton() {
    await this.page.getByRole("button", { name: "Copy", exact: true }).click();
  }

  /**
   * Pick destination workspace in the Copy-to dialog. Scopes to the modal so we do not
   * target comboboxes on the underlying report page (nth(1) on the whole page was flaky).
   */
  async selectWorkspace(workspace: string) {
    const dialog = this.page.getByRole("dialog").last();
    await dialog.waitFor({ state: "visible", timeout: 25000 });

    const directInput = dialog.locator('input[role="combobox"]').first();
    if (await directInput.isVisible().catch(() => false)) {
      await directInput.fill("");
      await directInput.fill(workspace);
    } else {
      const combo = dialog.getByRole("combobox").first();
      await combo.waitFor({ state: "visible", timeout: 15000 });
      await combo.click();
      const inner = combo.locator("input").first();
      await inner.fill("");
      await inner.fill(workspace);
    }

    await this.page.waitForTimeout(400);

    const option = this.page
      .getByRole("option", { name: new RegExp(escapeRegExp(workspace), "i") })
      .first();
    await option.waitFor({ state: "visible", timeout: 20000 });
    await option.click();
  }

  /**
   * Ad Hoc Reports list: search to surface the row, then open the actions menu.
   * Reduces timeouts when the report is off-screen or the table is still loading.
   */
  async clickQuickActionButton(reportName: string) {
    await this.page.waitForLoadState("domcontentloaded");
    await this.page.waitForLoadState("networkidle").catch(() => {});

    const search = this.page.getByPlaceholder(/search reports/i).first();
    if (await search.isVisible({ timeout: 5000 }).catch(() => false)) {
      await search.fill("");
      await search.fill(reportName);
      await this.page.waitForTimeout(600);
    }

    const row = this.page
      .getByTestId("table-row")
      .filter({ hasText: reportName })
      .first();
    try {
      await row.waitFor({ state: "visible", timeout: 25000 });
      await row.getByTestId("actions-menu-button").first().click();
      return;
    } catch {
      const fallbackRow = this.page
        .locator("tbody tr")
        .filter({ hasText: reportName })
        .first();
      await fallbackRow.waitFor({ state: "visible", timeout: 25000 });
      const menuBtn = fallbackRow.getByTestId("actions-menu-button").first();
      if (await menuBtn.isVisible({ timeout: 3000 }).catch(() => false)) {
        await menuBtn.click();
        return;
      }
      await fallbackRow.locator("button").last().click();
    }
  }

  async waitForDestinationWorkspaceLoaded() {
    await this.page.waitForTimeout(600);
    await this.page
      .locator('[role="listbox"]:visible')
      .waitFor({ state: "hidden", timeout: 15000 })
      .catch(() => {});
    await this.page.waitForTimeout(400);
  }

  async confirmCopy() {
    await this.page
      .getByRole("button", { name: "Confirm", exact: true })
      .click();
  }

  async searchReport(reportName: string) {
    await this.page.getByPlaceholder("Search reports").fill(reportName);
  }

  async selectQuickActionOption(option: string) {
    await this.page
      .getByRole("menuitem", { name: option, exact: true })
      .click();
  }

  // Select a value from a dropdown by label and option text
  async selectDropdown(label: string, option: string) {
    // Use the label exactly as provided in the feature file
    let comboboxIndex = 0;
    if (label === "Category") {
      comboboxIndex = 1; // 2nd combobox (nth(1)) for Category
    } else if (label === "Sub-Category") {
      comboboxIndex = 2; // 3rd combobox (nth(2)) for Sub-Category
    } else {
      comboboxIndex = 0; // fallback to first combobox
    }
    const combobox = this.page
      .locator('div[role="combobox"]')
      .nth(comboboxIndex);
    await combobox.click();
    await this.page.waitForSelector('ul[role="listbox"]');
    await this.page.locator('li[role="option"]', { hasText: option }).click();
  }

  // Go to a tab by its name
  async goToTab(tabName: string) {
    await this.page.getByRole("tab", { name: tabName, exact: true }).click();
  }

  // Search in the current tab's search bar
  async searchInTab(searchTerm: string) {
    // Try common search bar selectors
    const searchInput = this.page.locator(
      'input[placeholder="Search"], input[type="search"]'
    );
    await searchInput.first().fill(searchTerm);
    await this.page.waitForTimeout(500); // Wait for results to update
  }

  // Click Save & Exit button
  async clickSaveAndExit() {
    await this.page
      .getByRole("button", { name: "Save & Exit", exact: true })
      .click();
  }

  // Assert notification with dynamic report name
  async assertReportCreatedNotification(reportName: string) {
    const notification = this.page.locator(
      `div:has-text('Report "${reportName}" successfully created')`
    );
    await notification.waitFor({ state: "visible", timeout: 5000 });
    await expect(notification).toBeVisible();
  }

  // Drag a specific item to the values drop area
  async dragItemToValues(itemText: string) {
    // Find the draggable item by its text
    const source = this.page
      .locator('div[draggable="true"]', { hasText: itemText })
      .first();
    // Find the values drop area (adjust selector as needed for your app)
    const dropZone = this.page
      .locator('div[role="region"].MuiAccordion-region')
      .first();
    // Perform drag and drop
    await source.dragTo(dropZone);
  }

  // Drag a specific item to the dimensions drop area
  async dragItemToDimensions(itemText: string) {
    // Find the draggable item by its text
    const source = this.page
      .locator('div[draggable="true"]', { hasText: itemText })
      .first();
    // Find the dimensions drop area (adjust selector as needed for your app)
    const dropZone = this.page
      .locator('div[role="region"].MuiAccordion-region')
      .nth(1); // assuming second region is for dimensions
    // Perform drag and drop
    await source.dragTo(dropZone);
  }

  // Drag a specific item to the filters drop area
  async dragItemToFilters(itemText: string) {
    const source = this.page
      .locator('div[draggable="true"]', { hasText: itemText })
      .first();

    const dropZone = this.page.locator('div[role="Dustbin"]').first();

    await source.dragTo(dropZone);
  }

  // Enter a value in the filter input
  async enterFilterValue(value: string) {
    await this.page.locator('input[placeholder="Enter value"]').fill(value);
  }

  async clickActionsDropdown(action: string) {
    // Use selector from selectors.ts: CLICK_REPORT_ACTION
    await this.page
      .locator(`//button[normalize-space()='${action} actions']`)
      .click();
  }

  async selectShareReportOption(reportAction: string) {
    // Use selector from selectors.ts: CLICK_SHAREREPORT
    await this.page
      .locator(`//li[normalize-space()='${reportAction}']`)
      .click();
  }

  async searchShareUser(searchTerm: string) {
    await this.page.getByTestId("search-input").fill(searchTerm);
    await this.page.waitForTimeout(500); // Wait for results to update
  }

  async selectFirstShareUser() {
    // Use selector from selectors.ts: CLICK_CHECKBOX
    await this.page.locator("(//input[@type='checkbox'])[1]").check();
  }

  async clickAddScheduleButton() {
    // Use selector from selectors.ts: CLICK_ADDSCHEDULE
    await this.page
      .locator("//button[normalize-space()='Add Schedule']")
      .click();
  }

  async fillStartDateWithToday() {
    const today = new Date();
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const dd = String(today.getDate()).padStart(2, "0");
    const yyyy = today.getFullYear();
    const todayStr = `${mm}/${dd}/${yyyy}`; // Format: mm/dd/yyyy

    await this.page.locator("input[placeholder='mm/dd/yyyy']").fill(todayStr);
  }

  async fillEmailSubject(subject: string) {
    await this.page.locator("input[name='emailSubject']").fill(subject);
  }

  async searchSubscriber(subscriber: string) {
    // Type into the subscriber autocomplete input
    await this.page
      .locator("input[placeholder='Please select']")
      .nth(0)
      .fill(subscriber);

    // Wait for the dropdown options to appear
    const firstOption = this.page.locator('[role="option"]').first();
    await firstOption.waitFor({ state: "visible" });

    // Click the first available option
    await firstOption.click();
  }

  /** After subscriber search/selection, wait for chips or list UI to settle before Save */
  async waitForSubscribersList() {
    await this.page.waitForTimeout(600);
    await this.page
      .locator('[data-testid="chip-item"], [role="listbox"]:visible')
      .first()
      .waitFor({ state: "visible", timeout: 20000 })
      .catch(() => {});
    await this.page.waitForTimeout(400);
  }

  async clickEditScheduleIcon() {
    // Wait for the page to load and any schedules to appear
    await this.page.waitForTimeout(2000);

    // Try multiple selectors for the edit icon
    const possibleSelectors = [
      'svg[data-testid="edit-btn-icon"]',
      '[data-testid="edit-btn-icon"]',
      'svg[aria-label*="edit"]',
      'button[aria-label*="edit"]',
      'svg[title*="edit"]',
      'button[title*="edit"]',
      '.MuiIconButton-root svg[data-testid*="edit"]',
      '.MuiIconButton-root[aria-label*="edit"]'
    ];

    let editIconFound = false;

    for (const selector of possibleSelectors) {
      try {
        const editIcon = this.page.locator(selector).first();
        if (await editIcon.isVisible({ timeout: 3000 })) {
          await editIcon.click();
          console.log(`Edit icon clicked using selector: ${selector}`);
          editIconFound = true;
          break;
        }
      } catch (e) {
        // Continue to next selector
      }
    }

    // Fallback: try any visible element with data-testid or aria-label containing 'edit'
    if (!editIconFound) {
      const fallbackSelectors = [
        '[data-testid*="edit"]',
        '[aria-label*="edit"]',
        '[title*="edit"]',
        'svg[class*="edit"]',
        'button[class*="edit"]'
      ];
      for (const selector of fallbackSelectors) {
        try {
          const fallbackIcon = this.page.locator(selector).first();
          if (await fallbackIcon.isVisible({ timeout: 2000 })) {
            await fallbackIcon.click();
            console.log(`Edit icon clicked using fallback selector: ${selector}`);
            editIconFound = true;
            break;
          }
        } catch (e) {
          // Continue to next fallback selector
        }
      }
    }

    if (!editIconFound) {
      // Get page text to help debug
      const pageText = await this.page.textContent('body');
      console.log('Page text content around edit icon:', pageText?.substring(0, 1000) + '...');

      // Try to find any edit-related elements
      const editElements = this.page.locator('[data-testid*="edit"]');
      const count = await editElements.count();
      console.log(`Found ${count} elements with data-testid containing "edit"`);

      for (let i = 0; i < Math.min(count, 5); i++) {
        const element = editElements.nth(i);
        const testId = await element.getAttribute('data-testid');
        const className = await element.getAttribute('class');
        const ariaLabel = await element.getAttribute('aria-label');
        console.log(`  Element ${i + 1}: testId="${testId}", class="${className}", aria-label="${ariaLabel}"`);
      }

      throw new Error(`Edit icon not found. Tried selectors: ${possibleSelectors.concat('[data-testid*="edit"]', '[aria-label*="edit"]', '[title*="edit"]', 'svg[class*="edit"]', 'button[class*="edit"]').join(', ')}`);
    }
  }

  async fillStartDateWithTomorrow() {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);

    const mm = String(tomorrow.getMonth() + 1).padStart(2, "0");
    const dd = String(tomorrow.getDate()).padStart(2, "0");
    const yyyy = tomorrow.getFullYear();

    const formattedDate = `${mm}/${dd}/${yyyy}`; // correct format

    await this.page
      .locator("input[placeholder='mm/dd/yyyy']")
      .fill(formattedDate);
  }

  async clickDeleteScheduleIcon() {
    await this.page
      .locator("svg")
      .filter({ has: this.page.locator("path[fill='#d0021b']") })
      .click();
  }

  async clickConfirmButton() {
    await this.page.locator('[data-testid="confirm-dialog-button"]').click();
  }
}

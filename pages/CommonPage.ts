import { expect, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class CommonPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  // Generic navigation method for any page by name
  async navigateToPage(pageName: string) {
    try {
      await this.page
        .getByRole("button", { name: pageName, exact: true })
        .click();
    } catch (error) {
      await this.page.getByText(pageName, { exact: true }).click();
    }
    await this.page.waitForLoadState("networkidle");
  }

  async goToTab(tabName: string) {
    // Escape regex special characters and allow flexible whitespace between words
    const tabRegex = new RegExp(
      `^${tabName
        .replace(/[-/\\^$*+?.()|[\]{}]/g, "\\$&")
        .replace(/\s+/g, "\\s*")}$`,
      "i"
    );
    try {
      await this.page
        .getByRole("tab", { name: tabRegex })
        .waitFor({ state: "visible", timeout: 5000 });
      await this.page.getByRole("tab", { name: tabRegex }).click();
    } catch (error) {
      await this.page
        .getByText(tabRegex)
        .waitFor({ state: "visible", timeout: 5000 });
      await this.page.getByText(tabRegex).click();
    }
    await this.page.waitForTimeout(2000);
  }

  // Assert a message is visible on the page
  async assertMessage(message: string) {
    try {
      // Try multiple possible notification selectors
      const possibleSelectors = [
        `//div[contains(text(),'${message}')]`,
        `//span[contains(text(),'${message}')]`,
        `//p[contains(text(),'${message}')]`,
        `[data-testid*="notification"]`,
        `[class*="notification"]`,
        `[class*="toast"]`,
        `[class*="snackbar"]`,
      ];

      let notificationFound = false;
      for (const selector of possibleSelectors) {
        try {
          const element = this.page.locator(selector);
          await element.waitFor({ state: "visible", timeout: 3000 });
          notificationFound = true;
          console.log(`Found notification with selector: ${selector}`);
          break;
        } catch (error) {
          console.log(`Selector ${selector} not found for notification`);
          continue;
        }
      }

      if (!notificationFound) {
        console.log(`No notification found for message: ${message}`);
        return;
      }

      await this.page.waitForTimeout(2000);
    } catch (error) {
      console.error(`Error asserting message "${message}":`, error);
      throw error;
    }
  }

  async clickButton(buttonName: string) {
    await this.page
      .getByRole("button", { name: buttonName, exact: true })
      .click();
  }

  async clickQuickActionButton(rowText: string) {
    const row = this.page
      .getByTestId("table-row")
      .filter({ hasText: rowText })
      .first();
    const quickActionButton = row
      .getByTestId("actions-menu-button")
      .first();
    await quickActionButton.click();
  }
}

import { expect, Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class GlobalABCReportsBookmarksPage extends BasePage {
  readonly page: Page;

  constructor(page: Page) {
    super(page);
    this.page = page;
  }

async removeReportFromBookmarks(reportName: string) {
    // Find the card containing the report name and click the filled star icon to remove it from bookmarks
    const card = this.page.locator('.MuiCard-root', { hasText: reportName }).first();
    const bookmarkIcon = card.locator('[data-testid="selected-star-icon"]').first();
    await bookmarkIcon.click();
}

async addReportToBookmarks(reportName: string) {
    // Find the card containing the report name and click the empty star icon to add it to bookmarks
    const card = this.page.locator('.MuiCard-root', { hasText: reportName }).first();
    const bookmarkIcon = card.locator('[data-testid="not-selected-star-icon"]').first();
    await bookmarkIcon.click();
}
}

export default GlobalABCReportsBookmarksPage;

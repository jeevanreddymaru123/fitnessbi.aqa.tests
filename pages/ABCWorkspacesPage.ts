import { expect, Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class ABCWorkspacesPage extends BasePage {
  readonly page: Page;

  constructor(page: Page) {
    super(page);
    this.page = page;
  }

  async openTab() {
    // TODO: Add actual tab navigation and implementations
  }
}

export default ABCWorkspacesPage;
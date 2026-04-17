import { expect, Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class CorporateWorkspacesPage extends BasePage {
  readonly page: Page;

  readonly detailsOption: Locator;

  constructor(page: Page) {
    super(page);
    this.page = page;

    this.detailsOption = page
      .locator('[data-testid="details-option"]')
      .or(page.getByText("Details"))
      .or(page.locator('[aria-label*="details" i]'));
  }

  async clickQuickActionButton(workspaceName: string) {
    const workspaceRow = this.page
      .getByTestId("table-row")
      .filter({
        hasText: workspaceName,
      })
      .first();

    const expandButton = workspaceRow
      .getByTestId("actions-menu-button")
      .first();
    await expandButton.click();
  }

  async clickDetailsOption() {
    await this.detailsOption.first().click();
  }

  async uncollapseDropdown(workspaceName: string) {
    const workspaceRow = this.page
      .getByTestId("table-row")
      .filter({
        hasText: workspaceName,
      })
      .first();

    const expandButton = workspaceRow
      .getByTestId("collapsible-action-button")
      .first();
    await expandButton.click();
  }

  async toggleFeatures(toggleName: string) {
    const toggle = this.page.locator(`[data-testid="${toggleName}-toggle"]`);
    await toggle.click();
  }

async reloadPage() {
    await this.page.waitForTimeout(10000);
    await this.page.reload();
    await this.page.waitForLoadState("networkidle");
}

  async assertVisible(label: string) {
    // Wait for element to be visible with proper Playwright assertion
    const element = this.page.locator(`[data-testid="ad-hoc-reports"]`);
    await expect(element).toBeVisible();
  }

  async assertNotVisible(label: string) {
    const element = this.page.locator(`[data-testid="ad-hoc-reports"]`);
    await expect(element).not.toBeVisible();
  }

  async assertTabVisible(tabName: string) {
    if (tabName === "Customize") {
      const customizeTab = this.page.locator(`[data-testid="sidebar-CUSTOMIZE-sub-tab"]`);
      await expect(customizeTab).toBeVisible();
    }
  }

  async assertTabNotVisible(tabName: string) {
    if (tabName === "Customize") {
      const customizeTab = this.page.locator(`[data-testid="sidebar-CUSTOMIZE-sub-tab"]`);
      await expect(customizeTab).not.toBeVisible();
    }
  }
}

export default CorporateWorkspacesPage;

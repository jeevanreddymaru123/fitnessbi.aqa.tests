import { Page, expect } from "@playwright/test";
import { CommonPage } from "./CommonPage";

export class RecentPage extends CommonPage {
  constructor(page: Page) {
    super(page);
  }

  async accessEntity(entityType: string, entityName: string) {
    await this.navigateToPage(entityType);
    await this.page.waitForTimeout(3000);
    if (entityType === "Dashboards") {
      await this.accessDashboard(entityName);
    } else if (entityType === "Reports") {
      await this.accessReport(entityName);
    }
    await this.page.waitForTimeout(3000);
  }

  private async accessDashboard(entityName: string) {
    const card = this.page.locator('[data-testid="card-with-image-box"]', {
      has: this.page.locator('[data-testid="card-with-image-card-name"]', {
        hasText: entityName,
      }),
    });
    await card.waitFor({ state: 'visible', timeout: 10000 });
    await card.click();
  }

  private async accessReport(entityName: string) {
    const row = this.page
      .getByTestId('table-row')
      .filter({ hasText: entityName })
      .first();
    await row.waitFor({ state: 'visible', timeout: 10000 });
    await row.click();
  }

  async isEntityInRecent(entityType: string, entityName: string) {
    await this.page.waitForTimeout(3000);

    const row = this.page
      .getByTestId('table-row')
      .filter({ hasText: entityType })
      .filter({ hasText: entityName })
      .first();

    await expect(row).toBeVisible({ timeout: 10000 });
  }

  async assertEntityInRecent(entityType: string, entityName: string) {
    await this.isEntityInRecent(entityType, entityName);
  }
}

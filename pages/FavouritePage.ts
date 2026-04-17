import { Page, Locator, expect } from "@playwright/test";
import { CommonPage } from "./CommonPage";
import { clearScreenDown } from "readline";

export class FavouritePage extends CommonPage {
  constructor(page: Page) {
    super(page);
  }

  async addEntityToFavourites(entityType: string, entityName: string) {
    await this.navigateToPage(entityType);
    if (entityType === "Dashboards") {
      await this.addDashboardToFavourites(entityName);
    } else if (entityType === "Reports") {
      await this.addReportToFavourites(entityName);
    } else if(entityType === "Ad Hoc Reports"){
      await this.addAdHocReportToFavourites(entityName);
    }
  }

  private async addDashboardToFavourites(entityName: string) {
    const card = this.page.locator('[data-testid="card-with-image-box"]', {
      has: this.page.locator('[data-testid="card-with-image-card-name"]', {
        hasText: entityName,
      }),
    });
    await card.locator('[data-testid="not-selected-star-icon"]').click();
  }

  private async addReportToFavourites(entityName: string) {
    // Add your custom logic for Reports here
    const row = await this.page.locator('[data-testid="table-row"]', {
      has: this.page.locator(`text=${entityName}`),
    });
    await row.locator("svg").first().click();
  }

    private async addAdHocReportToFavourites(entityName: string) {
    // Add your custom logic for Ad Hoc Reports here
    const row = await this.page.locator('[data-testid="table-row"]', {
      has: this.page.locator(`text=${entityName}`),
    });
    await row.locator('[data-testid="not-selected-star-icon"]').click();
  }

  async isEntityInFavourites(entityType: string, entityName: string) {
    if (entityType === "Dashboards") {
      await expect(
        this.page.locator('[data-testid="card-with-image-box"]', {
          has: this.page.locator('[data-testid="card-with-image-card-name"]', {
            hasText: entityName,
          }),
        })
      ).toBeVisible();
    } else if (entityType === "Reports") {
      await expect(
        this.page.locator('[data-testid="table-row"]', {
          has: this.page.locator(`text=${entityName}`),
        })
      ).toBeVisible();
    } else if (entityType === "Ad Hoc Reports") {
      await expect(
        this.page.locator('[data-testid="table-row"]', {
          has: this.page.locator(`text=${entityName}`),
        })
      ).toBeVisible();
    }
  }

  async assertEntityInFavourites(entityType: string, entityName: string) {
    await this.goToTab(entityType);
    await this.isEntityInFavourites(entityType, entityName);
  }

  async removeEntityFromFavourites(entityType: string, entityName: string) {
    await this.goToTab(entityType);
    if (entityType === "Dashboards") {
      await this.removeDashboardFromFavourites(entityName);
    } else if (entityType === "Reports") {
      await this.removeReportFromFavourites(entityName);
    } else if (entityType.toLowerCase().replace(/\s/g, '') === "adhocreports") {
      await this.removeAdHocReportFromFavourites(entityName);
    }
  }

  private async removeDashboardFromFavourites(entityName: string) {
    const card = this.page.locator('[data-testid="card-with-image-box"]', {
      has: this.page.locator('[data-testid="card-with-image-card-name"]', {
        hasText: entityName,
      }),
    });
    await card.locator('[data-testid="selected-star-icon"]').click();
    await card.locator('[data-testid="selected-star-icon"]').waitFor({ state: "detached" });
  }

  private async removeReportFromFavourites(entityName: string) {   
    const card = this.page.locator('[data-testid="card-without-image-box"]', {
        has: this.page.getByText(`${entityName}`, {exact: true }),
      });
    await card.locator('[data-testid="selected-star-icon"]').click();
    await card.locator('[data-testid="selected-star-icon"]').waitFor({ state: "detached" });
  }

  private async removeAdHocReportFromFavourites(entityName: string) {
   await this.page.getByRole('tab', { name: /ad\s*hoc reports/i }).click();
    const card = this.page.locator('[data-testid="card-without-image-box"]', {
        has: this.page.getByText(`${entityName}`, {
          exact: true,
        }),
      });
    await card.locator('[data-testid="selected-star-icon"]').click();
    await card.locator('[data-testid="selected-star-icon"]').waitFor({ state: "detached" });
  }

  async goToFavoritesTab() {clearScreenDown
    await this.page.getByRole('tab', { name: /favorites?/i }).click();
  }

  async goToAdHocReportsTabInFavorites() {
    await this.page.getByRole('tab', { name: /ad\s*hoc reports/i }).click();
  }

  async removeSelectedAdHocReportsFromFavorites(reportNames: string[]) {
    await this.goToFavoritesTab();
    await this.goToAdHocReportsTabInFavorites();
    for (const name of reportNames) {
      await this.removeAdHocReportFromFavourites(name);
    }
  }

  async validateRemovedFavoritesMessage(reportName: string) {
    // Adjust selector/message as needed for your app
    await expect(this.page.getByText(new RegExp(`${reportName}.*removed from favorites`, 'i'))).toBeVisible();
  }

  async verifyReportNotInFavorites(reportName: string) {
    // Verify that the report is NOT present in the favorites page
    const reportCard = this.page.locator('[data-testid="card-without-image-box"]', {
      has: this.page.getByText(`${reportName}`, { exact: true }),
    });
    
    await expect(reportCard).not.toBeVisible();
  }

  async verifyReportInFavorites(reportName: string) {
    // Verify that the report IS present in the favorites page
    const reportCard = this.page.locator('[data-testid="card-without-image-box"]', {
      has: this.page.getByText(`${reportName}`, { exact: true }),
    });
    
    await expect(reportCard).toBeVisible();
  }

  async verifyDashboardNotInFavorites(dashboardName: string) {
    // Verify that the dashboard is NOT present in the favorites page
    const dashboardCard = this.page.locator('[data-testid="card-with-image-box"]', {
      has: this.page.locator('[data-testid="card-with-image-card-name"]', {
        hasText: dashboardName,
      }),
    });
    
    await expect(dashboardCard).not.toBeVisible();
  }

  async verifyDashboardInFavorites(dashboardName: string) {
    // Verify that the dashboard IS present in the favorites page
    const dashboardCard = this.page.locator('[data-testid="card-with-image-box"]', {
      has: this.page.locator('[data-testid="card-with-image-card-name"]', {
        hasText: dashboardName,
      }),
    });
    
    await expect(dashboardCard).toBeVisible();
  }

}

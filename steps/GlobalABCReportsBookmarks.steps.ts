import { Given, When, Then } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { CustomWorld } from "../support/world";

// Store current context for determining if we're working with reports or dashboards
let currentContext = "reports"; // default to reports

// Remove bookmark from Global ABC Reports Bookmarks
When(
  "I remove {string} from bookmarks",
  async function (this: CustomWorld, itemName: string) {
    await this.globalABCReportsBookmarksPage.removeReportFromBookmarks(
      itemName
    );
  }
);

// Add bookmark to Global ABC Reports Bookmarks
When(
  "I add {string} to bookmarks",
  async function (this: CustomWorld, itemName: string) {
    await this.globalABCReportsBookmarksPage.addReportToBookmarks(itemName);
  }
);

// Navigation to tab within favorites or admin panel - also track context
When(
  "I go to {string} tab",
  async function (this: CustomWorld, tabName: string) {
    // Track the current context based on tab name
    if (tabName.toLowerCase() === "dashboards") {
      currentContext = "dashboards";
    } else if (tabName.toLowerCase() === "reports") {
      currentContext = "reports";
    }

    await this.commonPage.goToTab(tabName);
  }
);

// Verify item is not in favorites (handles both reports and dashboards)
Then(
  "I should verify that {string} is not in favorites",
  async function (this: CustomWorld, itemName: string) {
    if (currentContext === "dashboards") {
      await this.favouritePage.verifyDashboardNotInFavorites(itemName);
    } else {
      await this.favouritePage.verifyReportNotInFavorites(itemName);
    }
  }
);

// Verify item is present in favorites (handles both reports and dashboards)
Then(
  "I should verify that {string} is present in favorites",
  async function (this: CustomWorld, itemName: string) {
    if (currentContext === "dashboards") {
      await this.favouritePage.verifyDashboardInFavorites(itemName);
    } else {
      await this.favouritePage.verifyReportInFavorites(itemName);
    }
  }
);

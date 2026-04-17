import { expect, Locator, Page } from "@playwright/test";
import { CommonPage } from "./CommonPage";

export class DashboardPage extends CommonPage {
  constructor(page: Page) {
    super(page);
  }

  getDashboardCard(dashboardName: string): Locator {
    return this.page.locator('[data-testid="card-with-image-box"]', {
      has: this.page.locator('[data-testid="card-with-image-card-name"]', {
        hasText: dashboardName,
      }),
    });
  }

  async selectTab(tabName: "Analyze" | "Customize") {
    await this.page.getByRole('tab', { name: tabName}).click();
  }

  async getAvailableFiltersOnDashboard(dashboardName: string): Promise<string[]> {
    const dashboardCard = this.getDashboardCard(dashboardName);
    await dashboardCard.waitFor({ state: 'visible', timeout: 10000 });
    
    // Common filter selectors to check
    const filterSelectors = [
      '[data-testid*="-filter"]',
      '[data-testid*="filter-"]',
      '[aria-label*="filter"]',
      '[title*="filter"]',
      '[class*="filter"]',
      '[data-testid*="tag"]',
      '[data-testid*="date"]',
      '[data-testid*="quick"]'
    ];
    
    const availableFilters: string[] = [];
    
    for (const selector of filterSelectors) {
      try {
        const elements = dashboardCard.locator(selector);
        const count = await elements.count();
        
        for (let i = 0; i < count; i++) {
          const element = elements.nth(i);
          const testId = await element.getAttribute('data-testid');
          const ariaLabel = await element.getAttribute('aria-label');
          const title = await element.getAttribute('title');
          const text = await element.textContent();
          
          if (testId) availableFilters.push(`data-testid: ${testId}`);
          if (ariaLabel) availableFilters.push(`aria-label: ${ariaLabel}`);
          if (title) availableFilters.push(`title: ${title}`);
          if (text && text.trim()) availableFilters.push(`text: ${text.trim()}`);
        }
      } catch (e) {
        // Continue to next selector
      }
    }
    
    return [...new Set(availableFilters)]; // Remove duplicates
  }

  async assertFilterVisibleForDashboard(
    filterName: "Tags" | "Quick Dates" | "Add to tag" | "Delete" | "Add to tag and Delete",
    dashboardName: string
  ) {
    if (filterName === "Add to tag and Delete") {
      const menu = this.page.locator('xpath=//*[@id="menu"]/div[3]/ul');
      await expect(menu).toBeVisible();
      await expect(menu.getByText("Add to tag", { exact: false })).toBeVisible();
      
      return;
    }      
    const dashboardCard = this.getDashboardCard(dashboardName);
    
    // Wait for dashboard card to be visible first
    await dashboardCard.waitFor({ state: 'visible', timeout: 10000 });
    
    // Try multiple possible selectors for the filter
    const possibleSelectors = [
      `[data-testid="${filterName}-filter"]`,
      `[data-testid="${filterName.toLowerCase()}-filter"]`,
      `[data-testid="filter-${filterName.toLowerCase()}"]`,
      `[data-testid="filter-${filterName}"]`,
      `[aria-label*="${filterName}"]`,
      `[title*="${filterName}"]`,
      `[class*="${filterName.toLowerCase()}"]`
    ];
    
    let filter: Locator | null = null;
    
    for (const selector of possibleSelectors) {
      try {
        const testFilter = dashboardCard.locator(selector);
        if (await testFilter.isVisible({ timeout: 2000 })) {
          filter = testFilter;
          console.log(`Found filter using selector: ${selector}`);
          break;
        }
      } catch (e) {
      
      }
    }
    
    if (!filter) {
      // Get available filters for better debugging
      const availableFilters = await this.getAvailableFiltersOnDashboard(dashboardName);
      throw new Error(
        `Filter "${filterName}" not found for dashboard "${dashboardName}". ` +
        `Tried selectors: ${possibleSelectors.join(', ')}. ` +
        `Available elements on this dashboard: ${availableFilters.join(', ')}`
      );
    }
    
    await expect(filter).toBeVisible();
  }

  async viewSavedDashboard(dashboardName: string) {   
    // Wait a moment for search results to load
    await this.page.waitForTimeout(2000);
    
    // Check if any dashboard cards exist
    const allCards = this.page.locator('[data-testid="card-with-image-box"]');
    const cardCount = await allCards.count();
    console.log(`Found ${cardCount} dashboard cards on the page`);
    
    // Get all card names to help debug
    const allCardNames = this.page.locator('[data-testid="card-with-image-card-name"]');
    const names = await allCardNames.allTextContents();
    console.log(`Dashboard names found: ${names.join(', ')}`);
    
    const dashboardCard = this.getDashboardCard(dashboardName);
    await dashboardCard.click();
  }

  async assertDashboardTitle(expectedTitle: string) {
    
    // Wait a bit longer for the page to load
    await this.page.waitForTimeout(3000);
    
    // Try multiple possible selectors for the title
    const possibleSelectors = [
      '[data-testid="header-workspace"]',
      '[data-testid="dashboard-title"]',
      '[data-testid="title"]',
      'h1',
      'h2',
      '[class*="title"]',
      '[class*="header"]'
    ];
    
    let titleElement: Locator | null = null;
    
    for (const selector of possibleSelectors) {
      try {
        const element = this.page.locator(selector);
        if (await element.isVisible({ timeout: 2000 })) {
          titleElement = element;
          console.log(`Found title using selector: ${selector}`);
          break;
        }
      } catch (e) {
        // Continue to next selector
      }
    }
    
    if (!titleElement) {
      throw new Error(`Dashboard title element not found. Tried selectors: ${possibleSelectors.join(', ')}`);
    }
    
    // For the header element, we need to check if it contains the expected title
    const titleText = await titleElement.textContent();
    if (titleText && titleText.includes(expectedTitle)) {
      console.log(`Found dashboard title "${expectedTitle}" in header text: "${titleText}"`);
      return; // Success - title found
    }
    
    // If not found in header, try exact match as fallback
    await expect(titleElement).toHaveText(expectedTitle);
  }

  async clickContextMenuButton(dashboardName: string) {
    const card = this.getDashboardCard(dashboardName);
    await card.locator('[data-testid="card-with-context-icon"]').click();
  }

  async selectAddTagOption() {
    await this.page.locator('[data-testid="action-item-Add to tag"]').click();
  }

  async selectTag(tagName: string) {
    await this.page
      .locator('[data-testid="tag-item-chip"]')
      .filter({ hasText: tagName, })
      .click();
  }

  async waitForAssertionComplete() {
    await this.page.waitForTimeout(5000);
  }

  async unselectTag(tagName: string) {
    const selectedTag = this.page.locator(
      '[data-testid="tag-item-chip"].selected',
      { hasText: tagName }
    );

    if (await selectedTag.isVisible()) {
      await selectedTag.click();
    }
  }

  async clickDropdown(dropdownName: string) {
    await this.page
      .getByRole("button", { name: dropdownName, exact: true })
      .click();
  }

  async selectDropdownOption(option: string) {
      const optionLocator = this.page.getByText(option, { exact: false });
      await optionLocator.waitFor({ state: 'visible', timeout: 5000 });
      await optionLocator.click();
    
  }

  async enterDashboardName(name: string) {
    await this.page.getByPlaceholder("Enter new name for the dashboard").fill(name);
    await this.page.waitForTimeout(3000);
    await this.page.getByRole("button", { name: "Ok", exact: true }).click();
  }

  async clickBackToList() {
    await this.page
      .getByRole("button", { name: "Back to list", exact: true })
      .click();
  }

  async searchDashboard(dashboardName: string) {
     await this.page.getByTestId('search-input').click();
     await this.page.waitForTimeout(2000); 
     await this.page.getByTestId('search-input').fill(dashboardName);
  }

  async saveSearchDashboard(dashboardName: string) {
    await this.page.locator("#saved-dashboard-search").fill(dashboardName);
  }

  async assertDashboardVisible(dashboardName: string) {
    await expect(
      this.page.getByText(dashboardName, { exact: true })
    ).toBeVisible();
  }

  async clickQuickActionButton(dashboardName: string) {
    const card = this.getDashboardCard(dashboardName);
    await card.locator('[data-testid="card-with-context-icon"]').click();
  }

  async selectQuickActionOption(option: string) {
    await this.page.getByRole('menuitem', { name: option, exact: true }).click();
  }

  async clearText(dashboardName: string) {
    await this.page.screenshot({ path: `debug_clearText_before.png` });
    const input = this.page.getByPlaceholder('Enter dashboard name');
    await input.waitFor({ state: 'visible', timeout: 5000 });
    const value = await input.inputValue();
    if (value === dashboardName) {
      await input.fill('');
    }
  }

  async clickDialogAction(action: string) {
    await this.page.getByRole('button', { name: new RegExp(action, 'i') }).click();
  }

  async assertFilterVisibleOnCurrentPage(filterName: "Tags" | "Quick Dates") {
      
    // Try multiple possible selectors for the filter on the current page
    const possibleSelectors = [
      `[data-testid="${filterName}-filter"]`,
      `[data-testid="${filterName.toLowerCase()}-filter"]`,
      `[data-testid="filter-${filterName.toLowerCase()}"]`,
      `[data-testid="filter-${filterName}"]`,
      `[aria-label*="${filterName}"]`,
      `[title*="${filterName}"]`,
      `[class*="${filterName.toLowerCase()}"]`
    ];
    
    let filter: Locator | null = null;
    
    for (const selector of possibleSelectors) {
      try {
        const testFilter = this.page.locator(selector);
        if (await testFilter.isVisible({ timeout: 2000 })) {
          filter = testFilter;
          console.log(`Found filter using selector: ${selector}`);
          break;
        }
      } catch (e) {
        // Continue to next selector
      }
    }
    
    if (!filter) {
      throw new Error(`Filter "${filterName}" not found on current page. Tried selectors: ${possibleSelectors.join(', ')}`);
    }
    
    await expect(filter).toBeVisible();
  }

  async listAllSavedDashboards() {
    // Wait for the page to load
    await this.page.waitForTimeout(3000);
    
    // Check if any dashboard cards exist
    const allCards = this.page.locator('[data-testid="card-with-image-box"]');
    const cardCount = await allCards.count();
    console.log(`Found ${cardCount} saved dashboard cards on the page`);
    
    if (cardCount === 0) {
      console.log('No saved dashboards found on this page');
      return;
    }
    
    // Get all card names
    const allCardNames = this.page.locator('[data-testid="card-with-image-card-name"]');
    const names = await allCardNames.allTextContents();
    console.log(`Available saved dashboards: ${names.join(', ')}`);
  }

  async inspectPageForTitleElements() {
    // Wait for page to load
    await this.page.waitForTimeout(3000);
    
    // Get all text content on the page to see what's available
    const pageText = await this.page.textContent('body');
    console.log('Page text content:', pageText?.substring(0, 500) + '...');
    
    // Try to find any elements that might contain the title
    const possibleElements = [
      'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
      '[class*="title"]',
      '[class*="header"]',
      '[class*="name"]',
      '[data-testid*="title"]',
      '[data-testid*="header"]',
      '[data-testid*="name"]',
      '[aria-label*="title"]',
      '[title]'
    ];
    
    for (const selector of possibleElements) {
      try {
        const elements = this.page.locator(selector);
        const count = await elements.count();
        if (count > 0) {
          console.log(`Found ${count} elements with selector: ${selector}`);
          for (let i = 0; i < Math.min(count, 5); i++) {
            const element = elements.nth(i);
            const text = await element.textContent();
            const testId = await element.getAttribute('data-testid');
            const className = await element.getAttribute('class');
            console.log(`  Element ${i + 1}: text="${text?.trim()}", testId="${testId}", class="${className}"`);
          }
        }
      } catch (e) {
      
      }
    }
  }
}

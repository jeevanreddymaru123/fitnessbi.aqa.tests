import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class AnalyzeAdminPage extends BasePage {
  readonly page: Page;
  readonly analyzeTab: Locator;
  readonly customizeTab: Locator;

  constructor(page: Page) {
    super(page);
    this.page = page;
    this.analyzeTab = page.getByTestId('sidebar-ANALYZE-sub-tab');
    this.customizeTab = page.getByTestId('sidebar-CUSTOMIZE-sub-tab');
  }

  async gotoDashboard() {
    await this.page.goto('https://test.fitnessbi.com/home');
    await this.page.waitForLoadState('networkidle');
  }

  async getLeftMenuItems(): Promise<string[]> {
    await this.page.waitForTimeout(3000);
    const buttons = this.page.locator('div[role="button"]');
    const count = await buttons.count();
    const items: string[] = [];
    for (let i = 0; i < count; i++) {
      const text = (await buttons.nth(i).textContent())?.trim();
      if (text) items.push(text);
    }
    console.log(`[AnalyzeAdmin] Left menu items: ${items.join(', ')}`);
    return items;
  }

  async clickAnalyzeTab() {
    await this.analyzeTab.click();
    await this.page.waitForTimeout(2000);
  }

  async getAnalyzeTabItems(): Promise<string[]> {
    await this.page.waitForTimeout(2000);
    // After clicking Analyze tab, sidebar shows navigation items like Dashboards, Reports, etc.
    const knownTestIds = ['analyze-dashboards', 'analyze-reports', 'ad-hoc-reports'];
    const names: string[] = [];
    for (const testId of knownTestIds) {
      const el = this.page.getByTestId(testId);
      if (await el.isVisible()) {
        const text = (await el.textContent())?.trim();
        if (text) names.push(text);
      }
    }
    // Also check for any other sidebar items
    const allButtons = this.page.locator('div[role="button"]');
    const count = await allButtons.count();
    for (let i = 0; i < count; i++) {
      const text = (await allButtons.nth(i).textContent())?.trim();
      if (text && !names.includes(text)) {
        names.push(text);
      }
    }
    console.log(`[AnalyzeAdmin] Analyze tab items: ${names.join(', ')}`);
    return names;
  }

  async clickCustomizeTab() {
    await this.customizeTab.click();
    await this.page.waitForTimeout(2000);
  }

  async getCustomizeTabItems(): Promise<string[]> {
    await this.page.waitForTimeout(2000);
    const allButtons = this.page.locator('div[role="button"]');
    const count = await allButtons.count();
    const names: string[] = [];
    for (let i = 0; i < count; i++) {
      const text = (await allButtons.nth(i).textContent())?.trim();
      if (text) names.push(text);
    }
    console.log(`[AnalyzeAdmin] Customize tab items: ${names.join(', ')}`);
    return names;
  }
}

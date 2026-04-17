import { expect, Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class GLCodesPage extends BasePage {
  readonly page: Page;
  readonly searchInput: Locator;
  readonly codeInput: Locator;
  readonly saveButton: Locator;
  readonly clearChangesButton: Locator;

  constructor(page: Page) {
    super(page);
    this.page = page;
    this.searchInput = page.locator('#gl-codes-search');
    this.codeInput = page.locator('#GLCodeInput');
    this.saveButton = page.getByTestId('save-drawer-btn');
    this.clearChangesButton = page.getByRole('button', { name: /clear changes/i });
  }

  async openTab() {
    await this.page.getByRole('tab', { name: 'Gl Codes', exact: true }).click();
    await expect(this.page.getByRole('tab', { name: 'Gl Codes', exact: true })).toHaveAttribute('aria-selected', 'true');
  }

  async search(term: string) {
    await this.searchInput.click();
    await this.searchInput.fill(term);
    await this.page.waitForTimeout(2000);
  }

  async openFirstRowEdit() {
    const firstRow = this.page.getByTestId('gl-codes-table').getByRole('row').nth(1);
    await firstRow.hover();
    const editIcon = firstRow.getByTestId('edit-btn-icon');
    await editIcon.click();
  }

  async updateCode(newCode: string) {
    await this.codeInput.click();
    await this.codeInput.fill(newCode);
  }

  async save() {
    await this.saveButton.click();
  }

  async clearChanges() {
    await this.clearChangesButton.click();
  }

  async confirmClearChanges() {
    await this.page.getByTestId('confirm-dialog-button').click();
  }
}

export default GLCodesPage;



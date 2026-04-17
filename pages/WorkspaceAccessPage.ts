import { expect, Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class WorkspaceAccessPage extends BasePage {
  readonly page: Page;

  // Main page locators
  readonly createAccessButton: Locator;
  readonly nameInput: Locator;
  readonly descriptionInput: Locator;

  // Users multi-select locators (MultiSelectAutocomplete)
  readonly usersMultiSelect: Locator;

  // Workspace selectors (SearchableMultiSelect)
  readonly analyzeWorkspaceSelect: Locator;
  readonly customizeWorkspaceSelect: Locator;
  readonly otherWorkspaceSelect: Locator;

  // Edit functionality locators
  readonly editButtons: Locator;

  constructor(page: Page) {
    super(page);
    this.page = page;

    // Main page locators
    this.createAccessButton = page.getByTestId("create-access-tag-button");
    this.nameInput = page.getByTestId("access-tag-name").locator("input");
    this.descriptionInput = page
      .getByTestId("access-tag-description")
      .locator("textarea:not([readonly])");

    // Users multi-select locators (MultiSelectAutocomplete)
    this.usersMultiSelect = page.getByTestId("Users-multi-select");

    // Workspace selectors (SearchableMultiSelect)
    this.analyzeWorkspaceSelect = page.getByTestId(
      "Add Analyze Workspaces-search-multi-select"
    );
    this.customizeWorkspaceSelect = page.getByTestId(
      "Add Customize Workspaces-search-multi-select"
    );
    this.otherWorkspaceSelect = page.getByTestId(
      "Add Other Workspaces-search-multi-select"
    );

    // Edit functionality locators
    this.editButtons = page.locator('[data-testid*="edit"]').or(page.locator('button[title*="edit" i]')).or(page.locator('svg[data-testid*="edit"]')).or(page.locator('[aria-label*="edit" i]'));
  }

  async openTab() {
    // TODO: Add actual tab navigation
  }

  async clickCreateAccessButton() {
    await this.createAccessButton.click();
  }

  async enterName(name: string) {
    await this.nameInput.fill(name);
  }

  async enterDescription(description: string) {
    await this.descriptionInput.fill(description);
  }

  async searchAndSelectUser(searchTerm: string) {
    const wrapper = this.usersMultiSelect;
    await wrapper.click();
    const combo = wrapper.locator('input[role="combobox"]').first();
    await combo.fill(searchTerm);

    const option = this.page.getByRole("option").first();
    await option.click();
  }

  /**
   * Selects a workspace from the given type ('analyze' | 'customize' | 'other') and workspace name.
   */
  async selectWorkspace(
    type: "analyze" | "customize" | "other",
    workspaceName: string
  ) {
    let wrapper: Locator;
    if (type === "analyze") {
      wrapper = this.analyzeWorkspaceSelect;
    } else if (type === "customize") {
      wrapper = this.customizeWorkspaceSelect;
    } else if (type === "other") {
      wrapper = this.otherWorkspaceSelect;
    } else {
      throw new Error(`Unknown workspace type: ${type}`);
    }

    await wrapper.scrollIntoViewIfNeeded();
    await wrapper.click();
    await this.page.waitForTimeout(2000);

    const searchInput = this.page.locator('#options-search').first();
    await searchInput.waitFor({ state: 'visible', timeout: 10000 });
    await searchInput.fill(workspaceName);
    await this.page.waitForTimeout(2000);

    const option = this.page.getByTestId("options-list-item").filter({ hasText: workspaceName }).first();
    await option.waitFor({ state: "visible", timeout: 10000 });
    await option.click();
  }

  async clickEditIconForTag(tagName: string) {
    // Find the row containing the tag name and click the edit button within that row
    const tagRow = this.page.locator('tr, .row, [data-testid*="row"]').filter({
      hasText: tagName,
    }).first();
    
    const editButton = tagRow.locator('[data-testid*="edit"], button[title*="edit" i], svg[data-testid*="edit"], [aria-label*="edit" i]').first();
    await editButton.click();
  }
}

export default WorkspaceAccessPage;

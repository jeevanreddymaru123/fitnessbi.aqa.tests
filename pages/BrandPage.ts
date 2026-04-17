import { expect, Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class BrandPage extends BasePage {
  readonly page: Page;
  readonly createLabelButton: Locator;
  readonly labelNameInput: Locator;
  readonly saveButton: Locator;
  readonly labelsSearchInput: Locator;

  constructor(page: Page) {
    super(page);
    this.page = page;

    this.createLabelButton = page.getByRole("button", {
      name: "Create Label",
      exact: true,
    });
    this.labelNameInput = page.locator("#label-name");
    this.saveButton = page.getByTestId("save-drawer-btn");
    this.labelsSearchInput = page.locator("#labels-search");
  }

  async openBrandTab() {
    await this.page.getByRole("tab", { name: "Brand", exact: true }).click();
    await expect(
      this.page.getByRole("tab", { name: "Brand", exact: true })
    ).toHaveAttribute("aria-selected", "true");
  }

  async openClubDropdown() {
    // 1️⃣ Try clicking the combobox itself (label or role)
    try {
      const clubByLabel = this.page.getByLabel(/clubs?/i); // matches "Club" or "Clubs"
      await clubByLabel.waitFor({ state: "visible", timeout: 2000 });
      await clubByLabel.click();
      return;
    } catch {}

    // 2️⃣ Try clicking the dropdown "Open" button inside the combobox
    try {
      const openButton = this.page.getByRole("button", { name: /open/i });
      await openButton.waitFor({ state: "visible", timeout: 2000 });
      await openButton.click();
      return;
    } catch {}

    // 3️⃣ Fallback: click the first visible combobox
    try {
      const firstCombo = this.page.getByRole("combobox").first();
      await firstCombo.waitFor({ state: "visible", timeout: 2000 });
      await firstCombo.click();
    } catch (err) {
      throw new Error(`Failed to open Club dropdown: ${err}`);
    }
  }

  async selectClubByName(clubName: string) {
    // After opening, pick the option by visible text (case-insensitive) and wait for it to appear
    const option = this.page.getByRole("option", {
      name: new RegExp(clubName, "i"),
    });
    await option.waitFor({ state: "visible" });
    await option.click();
  }

  async openUserDropdown() {
    // User dropdown shows an accessible name "Please select" in current UI
    await this.page.getByRole("combobox", { name: /please select/i }).click();
  }

  async selectUserByTyping(searchText: string, userOptionText: string) {
    const userCombo = this.page.getByRole("combobox", {
      name: /please select/i,
    });
    await userCombo.waitFor({ state: "visible" });
    await userCombo.fill(searchText);

    // Wait for the list of options to appear and select case-insensitively
    const option = this.page.getByRole("option", {
      name: new RegExp(userOptionText, "i"),
    });
    try {
      await option.waitFor({ state: "visible", timeout: 4000 });
      await option.click();
      return;
    } catch {}

    // Fallbacks: try generic list items
    const liExact = this.page
      .locator(`//li[normalize-space()="${userOptionText}"]`)
      .first();
    if (await liExact.count()) {
      await liExact.click();
      return;
    }
    const liRegex = this.page
      .locator(
        `//li[contains(normalize-space(), ${JSON.stringify(userOptionText)})]`
      )
      .first();
    await liRegex.click();
  }

  async createLabel(
    labelName: string,
    clubName: string,
    userSearchText: string,
    userOptionText: string
  ) {
    await this.createLabelButton.click();
    await this.labelNameInput.fill(labelName);

    await this.openClubDropdown();
    await this.selectClubByName(clubName);

    await this.openUserDropdown();
    await this.selectUserByTyping(userSearchText, userOptionText);

    await this.saveButton.click();
  }

  async startCreateLabel(labelName: string) {
    await this.createLabelButton.click();
    await this.labelNameInput.fill(labelName);
  }

  async enterLabelName(labelName: string) {
    await this.labelNameInput.fill(labelName);
  }

  async selectBrandClub(clubName: string) {
    await this.openClubDropdown();
    await this.selectClubByName(clubName);
  }

  async selectBrandUser(desiredOption: string, searchText: string) {
    // Try each combobox input to find the user dropdown
    const comboboxes = this.page.locator('input[role="combobox"]');
    const count = await comboboxes.count();

    for (let i = count - 1; i >= 0; i--) {
      try {
        const input = comboboxes.nth(i);
        await input.click();
        await input.fill(searchText);
        await this.page.waitForTimeout(2000);

        const option = this.page.getByRole("option", {
          name: new RegExp(desiredOption, "i"),
        });
        const optCount = await option.count();
        if (optCount > 0) {
          await option.first().waitFor({ state: "visible", timeout: 10000 });
          await option.first().click();
          return;
        }
        // Clear and try next combobox
        await input.clear();
      } catch { continue; }
    }
    throw new Error(`Brand user "${desiredOption}" not found after searching "${searchText}"`);
  }

  async searchBrandLabels(labelName: string) {
    await this.labelsSearchInput.click();
    await this.labelsSearchInput.fill(labelName);
  }

  async clickFirstRowEditIcon() {
    const firstRow = this.page.getByRole("row").first();
    await firstRow.hover();

    const editIcon = firstRow.locator('[data-testid="edit-btn-icon"]').first();
    await editIcon.waitFor({ state: "visible", timeout: 3000 });
    await editIcon.click();
  }

async clickDeleteIcon() {
  // Locate the first row in the table
  const firstRow = this.page.getByRole('row').first();
  
  // Hover the entire row to reveal action icons
  await firstRow.hover();

  // Locate delete icon inside the hovered row by attribute 'name'
  const deleteIcon = firstRow.locator('svg[name="homeDelete"]').first();
  
  // Wait for delete icon to be visible after hover
  await deleteIcon.waitFor({ state: 'visible', timeout: 3000 });

  // Scroll into view to avoid click interception
  await deleteIcon.scrollIntoViewIfNeeded();

  // Click the delete icon
  await deleteIcon.click();
}

  async confirmDeleteLabel() {
    await this.page.getByTestId("confirm-dialog-button").click();
  }
}

export default BrandPage;

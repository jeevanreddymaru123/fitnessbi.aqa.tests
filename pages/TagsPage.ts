import { expect, Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class TagsPage extends BasePage {
  readonly page: Page;
  readonly createTagButton: Locator;
  readonly tagNameInput: Locator;
  readonly tagDescriptionInput: Locator;
  readonly saveButton: Locator;
  readonly tagsSearchInput: Locator;

  constructor(page: Page) {
    super(page);
    this.page = page;

    this.createTagButton = page.getByRole("button", {
      name: "Create Tag",
      exact: true,
    });
    this.tagNameInput = page.locator("#tag-name");
    this.tagDescriptionInput = page.locator("#tag-description");
    this.saveButton = page.getByTestId("save-drawer-btn");
    this.tagsSearchInput = page.locator("#tags-search");
  }

  async openTagsTab() {
    await this.page.getByRole("tab", { name: "Tags", exact: true }).click();
    await expect(
      this.page.getByRole("tab", { name: "Tags", exact: true })
    ).toHaveAttribute("aria-selected", "true");
  }

  async enterTagName(tagName: string) {
    await this.tagNameInput.fill(tagName);
  }

  async enterTagDescription(description: string) {
    await this.tagDescriptionInput.click();
    await this.tagDescriptionInput.fill(description);
  }

  async selectTagUser(userOptionText: string, searchText: string) {
    const wrapper = this.page.getByTestId("UsersTag-multiselect-wrapper");
    await wrapper.click();
    const combo = wrapper.locator('input[role="combobox"]').first();
    await combo.fill(searchText);
    await this.page.waitForTimeout(3000);

    const option = this.page.getByRole("option", {
      name: new RegExp(userOptionText, "i"),
    });
    await option.first().waitFor({ state: "visible", timeout: 10000 });
    await option.first().click();
  }

  async selectTagDashboard(dashboardName: string) {
    const wrapper = this.page.getByTestId(
      "PowerBIReportsTags-multiselect-wrapper"
    );
    await wrapper.click();
    const option = this.page.getByRole("option", {
      name: new RegExp(`^${dashboardName}$`, "i"),
    });
    await option.first().click();
  }

  async selectTagReport(reportName: string) {
    const wrapper = this.page.getByTestId(
      "PaginatedReportsTags-multiselect-wrapper"
    );
    await wrapper.click();
    const option = this.page.getByRole("option", {
      name: new RegExp(`^${reportName}$`, "i"),
    });
    await option.first().waitFor({ state: "visible", timeout: 5000 });
    await option.first().click();
  }

  async selectTagReportByType(reportType: string, reportName: string) {
    const typeNormalized = reportType.trim(); // expected: Custom | Standard | Corporate
    const wrapper = this.page.getByTestId(
      "PaginatedReportsTags-multiselect-wrapper"
    );
    await wrapper.click();

    // Try selecting the option within the specific group header (type)
    // Strategy A: header exact match then nth option of exact name under that header
    const groupHeader = this.page
      .locator(`xpath=//li[normalize-space(.)='${typeNormalized}']`)
      .last();
    await groupHeader.scrollIntoViewIfNeeded();
    await groupHeader.waitFor({ state: "visible" });

    // Collect all matching names under this group until next header
    const optionsAfter = this.page.locator(
      `xpath=//li[normalize-space(.)='${typeNormalized}']/following-sibling::li[@role='option' and normalize-space(.)='${reportName}']`
    );
    const count = await optionsAfter.count();
    if (count > 0) {
      await optionsAfter.nth(0).click();
      return;
    }

    // Strategy B: header exact match then contains name
    const optionInGroupContains = this.page.locator(
      `xpath=(//li[normalize-space(.)='${typeNormalized}'])[last()]/following-sibling::li[@role='option'][contains(normalize-space(.), '${reportName}')][1]`
    );
    try {
      await optionInGroupContains.waitFor({ state: "visible", timeout: 5000 });
      await optionInGroupContains.click();
      return;
    } catch {}

    // Strategy C: disambiguate by index on plain name
    const plain = this.page.getByRole("option", {
      name: reportName,
      exact: true,
    });
    await plain.first().click();
  }

  async selectTagQuickfact(quickfactName: string) {
    const wrapper = this.page.getByTestId("DashboardTags-multiselect-wrapper");
    await wrapper.click();
    const option = this.page.getByRole("option", {
      name: new RegExp(quickfactName, "i"),
    });
    await option.waitFor({ state: "visible", timeout: 5000 });
    await option.click();
  }

  async selectTagAdhocReport(
    adhocReportOptionText: string,
    searchText: string
  ) {
    const wrapper = this.page.getByTestId(
      "PredefinedReportsTags-multiselect-wrapper"
    );
    await wrapper.click();
    const combo = wrapper.locator('input[role="combobox"]').first();
    await combo.fill(searchText);

    const option = this.page.getByRole("option", {
      name: new RegExp(`^${adhocReportOptionText}$`, "i"),
    });
    await option.click();
  }

  async searchTags(tagName: string) {
    await this.tagsSearchInput.click();
    await this.tagsSearchInput.fill(tagName);
  }

  async openEditIconForTag(tagName: string) {
    // Locate an element containing the tagName text (case-insensitive)
    const tagElement = this.page.locator(`text=${tagName}`).first();

    await tagElement.scrollIntoViewIfNeeded();
    await tagElement.waitFor({ state: "visible" });
    await tagElement.hover();

    // From the tag element’s parent (or nearby), find the edit icon by test id
    const editIcon = tagElement
      .locator("xpath=..")
      .getByTestId("edit-btn-icon")
      .first();

    await editIcon.waitFor({ state: "visible" });
    await editIcon.click();
  }

  async updateTagName(newName: string) {
    await this.tagNameInput.click();
    await this.tagNameInput.fill(newName);
  }

  async clickDeleteIcon(tagName: string) {
    // Locate the chip container (role=button) that contains the tag name text
    const chip = this.page
      .locator('div[role="button"]')
      .filter({ hasText: tagName })
      .first();

    await chip.scrollIntoViewIfNeeded();
    await chip.waitFor({ state: "visible" });
    await chip.hover();

    // Find delete icon inside that chip container
    const deleteIcon = chip.getByTestId("delete-btn-icon").first();

    await deleteIcon.waitFor({ state: "visible" });
    await deleteIcon.click();
  }

  async confirmDeleteTag() {
    await this.page.getByTestId("confirm-dialog-button").click();
  }
}

export default TagsPage;

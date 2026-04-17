import { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";
import { BASE_URL } from "../testData/UserData";

export class HomePage extends BasePage {
  readonly page: Page;
  readonly homeButton: Locator;
  readonly profileIcon: Locator;
  readonly logoutButton: Locator;
  readonly searchBar: Locator;
  readonly profileMenuProfile: Locator;
  readonly profileMenuWorkspaceSettings: Locator;
  readonly profileEmail: Locator;
  readonly createButton: Locator;
  readonly createWorkspaceOption: Locator;
  readonly workspaceNameInput: Locator;
  readonly createWorkspaceOkButton: Locator;
  readonly createWorkspaceSuccessMessage: Locator;

  //check wether datatestid require some specific naming from playwright docs side
  constructor(page: Page) {
    super(page);
    this.page = page;
    this.homeButton = page.getByTestId("side-bar-home-menu-btn");
    this.profileIcon = page.getByTestId("settings-menu-user-name");
    this.logoutButton = page.getByTestId("settings-menu-logout-menu-item");
    this.searchBar = page.getByTestId("search-input");
    this.profileMenuProfile = page.getByTestId(
      "settings-menu-profile-menu-item"
    );
    this.profileMenuWorkspaceSettings = page.getByTestId(
      "settings-menu-workspace-settings-menu-item"
    );
    this.profileEmail = page.locator("input#email");
    this.createButton = page.getByTestId("item-text");
    this.createWorkspaceOption = page.getByTestId("create-workspace-option");
    this.workspaceNameInput = page.getByTestId("workspace-name-input");
    this.createWorkspaceOkButton = page.getByTestId("create-workspace-ok-btn");
    this.createWorkspaceSuccessMessage = page.getByText(
      "New workspace successfully created!",
      { exact: true }
    );
    this.url = BASE_URL + "/home";
  }

  getWorkSpace(name: string) {
    return this.page.getByRole("button", { name: name });
  }

  async logoutFromApp() {
    await this.profileIcon.click();
    await this.logoutButton.click();
  }

  async searchWorkspace(name: string) {
    await this.searchBar.click();
    await this.searchBar.fill(name);
  }

  async selectFormaGym() {
    await this.searchWorkspace("Forma Gym");
    await this.page.locator(".MuiStack-root.jss7600.css-dvxtzn").click();
  }

  async searchAndSelectWorkspace(workspace: string) {
    // Clear the search input first
    await this.page.getByTestId("search-input").clear();

    // Fill the workspace name
    await this.page.getByTestId("search-input").fill(workspace);

    // Wait for the search results to load
    await this.page.waitForLoadState("networkidle");
    await this.page.waitForTimeout(2000);

    // Try to find and click the workspace
    const workspaceItem = this.page
      .getByTestId("workspaces-item")
      .getByText(workspace, { exact: true });

    await workspaceItem.click();
  }

  async openProfile() {
    await this.profileMenuProfile.click();
  }

  async openWorkspaceSettings() {
    await this.profileMenuWorkspaceSettings.click();
  }

  async getProfileEmail(): Promise<string> {
    await this.profileEmail.waitFor({ state: "visible" });
    return this.profileEmail.inputValue();
  }

  async getProfileMenuOptions(): Promise<string[]> {
    await this.profileIcon.click();
    // Assume all options in the dropdown have role="menuitem" and are visible after click
    const options = await this.page
      .locator('[role="menuitem"]')
      .allTextContents();
    return options.map((opt) => opt.trim());
  }

  async gotoHomePage() {
    await this.page.goto(this.url);
    await this.waitForPageLoad();
  }

  async hasSection(sectionName: string): Promise<boolean> {
    // Try to find a section by its visible text
    const section = this.page.getByText(sectionName, { exact: true });
    return section.isVisible();
  }

  async getSectionFallbackMessage(message: string): Promise<boolean> {
    // Try to find a fallback message by its visible text
    const msg = this.page.getByText(message, { exact: true });
    return msg.isVisible();
  }

  async clickPlusCreateButton() {
    // The "+create" button is a separate UI element (e.g. a FAB or "+" icon button)
    const selectors = [
      this.page.getByTestId('add-workspace-button'),
      this.page.getByTestId('item-text'),
      this.page.locator('button:has-text("+")').first(),
      this.page.getByRole('button', { name: /\+\s*create/i }),
      this.page.getByRole('button', { name: /add.*workspace/i }),
      this.page.locator('[data-testid*="add"]').first(),
      this.page.locator('button[aria-label*="create" i], button[aria-label*="add" i]').first(),
    ];

    for (const sel of selectors) {
      try {
        await sel.waitFor({ state: 'visible', timeout: 5000 });
        await sel.click();
        return;
      } catch { continue; }
    }
    throw new Error('+create button not found');
  }

  async clickCreateButton() {
    await this.createButton.click();
  }

  async selectCreateWorkspaceOption() {
    const selectors = [
      this.createWorkspaceOption,
      this.page.getByRole('menuitem', { name: /workspace/i }),
      this.page.getByText('Workspace', { exact: true }),
    ];

    for (const sel of selectors) {
      try {
        await sel.waitFor({ state: 'visible', timeout: 5000 });
        await sel.click();
        return;
      } catch { continue; }
    }
    throw new Error('Create workspace option not found');
  }

  async typeWorkspaceName(name: string) {
    await this.page.waitForTimeout(2000);
    const input = this.page.locator('#name').first();
    await input.waitFor({ state: 'visible', timeout: 10000 });
    await input.fill(name);
  }

  async clickCreateWorkspaceOk() {
    const btn = this.createWorkspaceOkButton.or(
      this.page.getByRole('button', { name: /ok|create|submit|save/i }).first()
    );
    await btn.waitFor({ state: 'visible', timeout: 10000 });
    await btn.click();
  }

  async assertWorkspaceCreatedSuccess() {
    await this.createWorkspaceSuccessMessage.waitFor({ state: "visible", timeout: 10000 });
  }
}

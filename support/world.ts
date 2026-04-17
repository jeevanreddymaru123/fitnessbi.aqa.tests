import { setWorldConstructor, World } from "@cucumber/cucumber";
import { Browser, BrowserContext, Page, devices, chromium, firefox } from "@playwright/test";
import LoginPage from "../pages/LoginPage";
import WorkspacePage from "../pages/WorkspacePage";
import { HomePage } from "../pages/HomePage";
import { setDefaultTimeout } from "@cucumber/cucumber";
import AdminPanelPage from "../pages/AdminPanelPage";
import { AnalyzeAdminPage } from "../pages/AnalyzeAdminPage";
import { OutlookMailPage } from "../pages/OutlookMailPage";
import { SetPasswordPage } from "../pages/SetPasswordPage";
import { FavouritePage } from "../pages/FavouritePage";
import { CommonPage } from "../pages/CommonPage";
import { RecentPage } from "../pages/RecentPage";
import { DashboardPage } from "../pages/DashboardPage";
import { AdhocReportsPage } from "../pages/AdhocReportsPage";
import { PaginatedReportsPage } from "../pages/PaginatedReportsPage";
import TagsPage from "../pages/TagsPage";
import BrandPage from "../pages/BrandPage";
import GLCodesPage from "../pages/GLCodesPage";
import BillingPage from "../pages/BillingPage";
import WorkspaceAccessPage from "../pages/WorkspaceAccessPage";
import GlobalABCReportsBookmarksPage from "../pages/GlobalABCReportsBookmarksPage";
import CorporateWorkspacesPage from "../pages/CorporateWorkspacesPage";
import ABCWorkspacesPage from "../pages/ABCWorkspacesPage";

import * as fs from "fs";
import * as path from "path";

// Increase default timeout to 60 seconds
setDefaultTimeout(100 * 1000);

export class CustomWorld extends World {
  browser!: Browser;
  context!: BrowserContext;
  page!: Page;
  resetPage?: Page;
  loginPage!: LoginPage;
  workspacePage!: WorkspacePage;
  homePage!: HomePage;
  adminPanelPage!: AdminPanelPage;
  analyzeAdminPage!: AnalyzeAdminPage;
  outlookMailPage!: OutlookMailPage;
  setPasswordPage!: SetPasswordPage;
  favouritePage!: FavouritePage;
  commonPage!: CommonPage;
  recentPage!: RecentPage;
  dashboardPage!: DashboardPage;
  adhocReportsPage!: AdhocReportsPage;
  paginatedReportsPage!: PaginatedReportsPage;
  brandPage!: BrandPage;
  tagsPage!: TagsPage;
  glCodesPage!: GLCodesPage;
  billingPage!: BillingPage;
  workspaceAccessPage!: WorkspaceAccessPage;
  globalABCReportsBookmarksPage!: GlobalABCReportsBookmarksPage;
  corporateWorkspacesPage!: CorporateWorkspacesPage;
  abcWorkspacesPage!: ABCWorkspacesPage;
  

  async init() {
    console.log("Initializing browser...");
    this.browser = await firefox.launch({
      headless: true,
      args: ["--disable-web-security", "--allow-running-insecure-content"],
    });

    console.log("Creating browser context...");
    this.context = await this.browser.newContext({
      ...devices["Desktop Safari"],
      viewport: { width: 1366, height: 768 },
      ignoreHTTPSErrors: true,
    });

    console.log("Creating new page...");
    this.page = await this.context.newPage();
    
    // Increase page timeouts
    this.page.setDefaultTimeout(120 * 1000);
    this.page.setDefaultNavigationTimeout(120 * 1000);

    console.log("Initializing page objects...");
    this.loginPage = new LoginPage(this.page);
    this.workspacePage = new WorkspacePage(this.page);
    this.homePage = new HomePage(this.page);
    this.adminPanelPage = new AdminPanelPage(this.page);
    this.analyzeAdminPage = new AnalyzeAdminPage(this.page);
    this.outlookMailPage = new OutlookMailPage(this.page);
    this.setPasswordPage = new SetPasswordPage(this.page);
    this.favouritePage = new FavouritePage(this.page);
    this.commonPage = new CommonPage(this.page);
    this.recentPage = new RecentPage(this.page);
    this.dashboardPage = new DashboardPage(this.page);
    this.adhocReportsPage = new AdhocReportsPage(this.page);
    this.paginatedReportsPage = new PaginatedReportsPage(this.page);
    this.brandPage = new BrandPage(this.page);
    this.tagsPage = new TagsPage(this.page);
    this.glCodesPage = new GLCodesPage(this.page);
    this.billingPage = new BillingPage(this.page);
    this.workspaceAccessPage = new WorkspaceAccessPage(this.page);
    this.globalABCReportsBookmarksPage = new GlobalABCReportsBookmarksPage(this.page);
    this.corporateWorkspacesPage = new CorporateWorkspacesPage(this.page);
    this.abcWorkspacesPage = new ABCWorkspacesPage(this.page);
    

    if (process.env.BASE_URL) {
      console.log("Navigating to base URL...");
      await this.page.goto(process.env.BASE_URL);
    }
    console.log("Browser initialization complete.");
  }

  async takeScreenshot(name: string) {
    const screenshotsDir = this.parameters?.screenshotsDir ?? "screenshots";
    const screenshotPath = path.join(screenshotsDir, `${name}.png`);

    const screenshotBuffer = await this.page.screenshot({
      path: screenshotPath,
    });
    this.attach(screenshotBuffer, "image/png");
    return screenshotPath;
  }

  async close() {
    await this.page.close();
    await this.context.close();
    await this.browser.close();
  }
}

setWorldConstructor(CustomWorld);

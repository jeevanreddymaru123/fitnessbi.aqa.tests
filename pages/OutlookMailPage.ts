import { expect, Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";
import { MAILBOX } from "../testData/UserData";

export class OutlookMailPage extends BasePage {
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly signinBtn: Locator;
  readonly nextBtn: Locator;
  readonly skipOtp: Locator;
  readonly selectEmailLink: Locator;
  readonly setNewPasswordBtn: Locator;

  constructor(page: Page) {
    super(page);
    this.usernameInput = page.locator("(//input[@id='i0116'])[1]");
    this.passwordInput = page.locator("(//input[@id='i0118'])[1]");
    this.signinBtn = page.locator("#idSIButton9");
    this.nextBtn = page.locator("#idSubmit_ProofUp_Redirect");
    this.skipOtp = page.locator("a[role='link']");
    this.selectEmailLink = page.locator("(//div[@class='EeHm8'])[3]");
    this.setNewPasswordBtn = page.locator(
      "//a[normalize-space()='Set new password']"
    );
  }

  async mailBoxAccess(mailData: {
    mailUrl: string;
    username: string;
    password: string;
  }) {
    await this.page.goto(mailData.mailUrl);
    await this.usernameInput.fill(mailData.username);
    await this.signinBtn.click();
    await this.passwordInput.fill(mailData.password);
    await this.signinBtn.click();
    await this.nextBtn.click();
    await this.skipOtp.click();
    await this.signinBtn.click();
  }

  async openMailbox() {
    await this.page.goto("https://outlook.office.com/");
  }

  async followResetLink(): Promise<Page> {
    let activePage = this.page;
    const contextPages = this.page.context().pages();
    if (contextPages.length > 0) {
      activePage = contextPages[contextPages.length - 1];
    }
    console.log(`[Outlook] Active page URL: ${activePage.url()}`);

    const maxWaitMs = 75000;
    const pollIntervalMs = 4000;
    const startTime = Date.now();

    // Selectors ordered from most specific (actual reset action email)
    // to least specific. Excludes "has been reset" notification emails.
    const resetMailSelectors = [
      'div[role="option"][aria-label*="set your password"]',
      'div[role="option"][aria-label*="Set your password"]',
      'div[role="option"][aria-label*="Set Your Password"]',
      'div[role="option"][aria-label*="reset your password"]',
      'div[role="option"][aria-label*="Reset your password"]',
    ];

    // Broader fallback selectors (still skip notification-style emails)
    const broadMailSelectors = [
      'div[role="option"][aria-label*="password"]',
      'div[role="option"][aria-label*="Password"]',
      'div[role="option"][aria-label*="FitnessBI"]',
      'div[role="option"][aria-label*="fitnessbi"]',
    ];

    let latestMail: import("@playwright/test").Locator | null = null;

    while (Date.now() - startTime < maxWaitMs) {
      const currentPages = activePage.context().pages();
      if (currentPages.length > 0) {
        activePage = currentPages[currentPages.length - 1];
      }

      const allEmails = activePage.locator('div[role="option"]');
      const emailCount = await allEmails.count().catch(() => 0);

      if (emailCount > 0) {
        for (let i = 0; i < Math.min(emailCount, 10); i++) {
          const ariaLabel = await allEmails.nth(i).getAttribute("aria-label").catch(() => "");
          console.log(`  Email ${i}: "${ariaLabel?.substring(0, 130)}"`);
        }

        for (const selector of resetMailSelectors) {
          const matches = activePage.locator(selector);
          const count = await matches.count().catch(() => 0);
          if (count > 0) {
            latestMail = matches.first();
            console.log(`[Outlook] Matched reset email: ${selector}`);
            break;
          }
        }

        if (!latestMail) {
          for (const selector of broadMailSelectors) {
            const matches = activePage.locator(selector);
            const count = await matches.count().catch(() => 0);
            for (let i = 0; i < count; i++) {
              const label = await matches.nth(i).getAttribute("aria-label") ?? "";
              if (label.toLowerCase().includes("has been reset")) continue;
              latestMail = matches.nth(i);
              console.log(`[Outlook] Matched email (broad): ${selector} — "${label.substring(0, 100)}"`);
              break;
            }
            if (latestMail) break;
          }
        }

        if (latestMail) break;
      }

      const elapsed = Math.round((Date.now() - startTime) / 1000);
      console.log(`[Outlook] Waiting for reset email... (${elapsed}s)`);
      await new Promise(r => setTimeout(r, pollIntervalMs));
    }

    if (!latestMail) {
      const allEmails = activePage.locator('div[role="option"]');
      const emailCount = await allEmails.count().catch(() => 0);
      if (emailCount > 0) {
        console.log("[Outlook] Fallback: clicking the first email");
        latestMail = allEmails.first();
      } else {
        throw new Error("No emails found in Outlook inbox");
      }
    }

    await latestMail.click();
    await activePage.waitForTimeout(8000);

    // Fast JS-based scanner that finds password-reset links in one evaluation
    const findResetHref = () => {
      const patterns = [
        /set.*password/i, /reset.*password/i,
        /setpassword/i, /resetpassword/i,
      ];
      for (const a of Array.from(document.querySelectorAll("a[href]"))) {
        const h = a.getAttribute("href") ?? "";
        const t = a.textContent ?? "";
        for (const p of patterns) {
          if (p.test(h) || p.test(t)) return h;
        }
      }
      return null;
    };

    let href: string | null = null;

    // 1) Search the main page
    href = await activePage.evaluate(findResetHref).catch(() => null);
    if (href) {
      console.log(`[Outlook] Found reset link on main page: ${href.substring(0, 120)}`);
    }

    // 2) Search inside all frames
    if (!href) {
      const frames = activePage.frames();
      console.log(`[Outlook] Searching ${frames.length} frames for reset link...`);
      for (const frame of frames) {
        try {
          const frameUrl = frame.url();
          if (frameUrl === "about:blank") continue;
          console.log(`[Outlook]   Checking frame: ${frameUrl.substring(0, 100)}`);
          href = await frame.evaluate(findResetHref).catch(() => null);
          if (href) {
            console.log(`[Outlook] Found reset link in frame: ${href.substring(0, 120)}`);
            break;
          }
        } catch { continue; }
      }
    }

    // 3) Retry after a short wait (email body may still be rendering)
    if (!href) {
      console.log("[Outlook] Link not found yet, waiting for email body to render...");
      await activePage.waitForTimeout(5000);

      href = await activePage.evaluate(findResetHref).catch(() => null);
      if (!href) {
        for (const frame of activePage.frames()) {
          try {
            if (frame.url() === "about:blank") continue;
            href = await frame.evaluate(findResetHref).catch(() => null);
            if (href) break;
          } catch { continue; }
        }
      }
      if (href) console.log(`[Outlook] Found reset link on retry: ${href.substring(0, 120)}`);
    }

    if (!href) {
      try {
        await activePage.screenshot({ path: "screenshots/outlook_debug.png" });
        console.log("[Outlook] Debug screenshot saved to screenshots/outlook_debug.png");
      } catch { /* ignore */ }
      throw new Error("Reset password link not found in the email body");
    }

    const newPage = await activePage.context().newPage();
    await newPage.goto(href);
    await newPage.waitForLoadState("domcontentloaded");
    return newPage;
  }

  async loginToOutlook() {
    await this.page.goto(MAILBOX.mailUrl, { waitUntil: "domcontentloaded", timeout: 60000 });

    await this.usernameInput.waitFor({ state: "visible", timeout: 30000 });
    await this.usernameInput.fill(MAILBOX.username);
    await this.signinBtn.waitFor({ state: "visible", timeout: 10000 });
    await this.signinBtn.click();

    await this.passwordInput.waitFor({ state: "visible", timeout: 30000 });
    await this.passwordInput.fill(MAILBOX.password);
    await this.signinBtn.waitFor({ state: "visible", timeout: 10000 });
    await this.signinBtn.click();

    await this.page.waitForTimeout(5000);

    const noButton = this.page.locator(
      'input[type="button"][id="idBtn_Back"][value="No"]'
    );
    try {
      await noButton.waitFor({ state: "visible", timeout: 15000 });
      await noButton.click();
    } catch {
      console.log('"Stay signed in?" prompt not shown, continuing...');
    }

    // Wait for Outlook to settle after login
    try {
      await this.page.waitForURL(/outlook\.office/, { timeout: 30000 });
    } catch {
      console.log(`[Outlook] URL after login: ${this.page.url()}`);
    }
    await this.page.waitForTimeout(5000);
  }
}

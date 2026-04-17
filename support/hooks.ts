import { After, Before, BeforeAll, AfterAll, Status } from '@cucumber/cucumber';
import { CustomWorld } from './world';
import * as fs from "fs";
import * as path from "path";

BeforeAll(async function () {
  console.log("BeforeAll: Deleting screenshots...");
  const screenshotsDir = path.resolve(__dirname, "../screenshots");

  // Remove the entire screenshots directory recursively to handle nested files/dirs
  if (fs.existsSync(screenshotsDir)) {
    try {
      fs.rmSync(screenshotsDir, { recursive: true, force: true });
      console.log("🧹 Cleared screenshots directory recursively");
    } catch (err) {
      console.warn("Failed to rm screenshots dir, falling back to per-file cleanup:", err);
      try {
        const entries = fs.readdirSync(screenshotsDir);
        for (const entry of entries) {
          const p = path.join(screenshotsDir, entry);
          try {
            const stat = fs.statSync(p);
            if (stat.isDirectory()) {
              fs.rmSync(p, { recursive: true, force: true });
            } else {
              fs.unlinkSync(p);
            }
          } catch {}
        }
      } catch {}
    }
  }
  // Recreate screenshots directory
  fs.mkdirSync(screenshotsDir, { recursive: true });
  console.log("Created screenshots directory.");
});

Before(async function (this: CustomWorld) {
  await this.init();
});

After(async function (this: CustomWorld, scenario) {
  if (scenario.result?.status === Status.FAILED) {
    // Sanitize scenario name to produce a safe filename (remove path separators and special chars)
    const scenarioNameSanitized = scenario.pickle.name
      .replace(/[\\/:*?"<>|]/g, '')
      .replace(/\s+/g, '_');
    await this.takeScreenshot(`failed_${scenarioNameSanitized}`);
    // Wait a bit before closing to allow for debugging
    await this.page.waitForTimeout(3000);
  }
  await this.close();
});

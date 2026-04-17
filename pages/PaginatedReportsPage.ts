import { expect, Page } from "@playwright/test";
import { CommonPage } from "./CommonPage";

export class PaginatedReportsPage extends CommonPage {
  constructor(page: Page) {
    super(page);
  }

  async searchReport(reportName: string) {
    // Check if page is still valid
    try {
      await this.page.waitForLoadState('networkidle', { timeout: 5000 });
    } catch (e) {
      console.log("Page load state check failed, continuing anyway...");   }   

      await this.page.waitForTimeout(2000);
      
    // Use the correct selector based on the actual element found
    const searchInput = this.page.locator('[data-testid="search-input"]');
    
    if (await searchInput.isVisible({ timeout: 5000 })) {
      console.log('Found search input using data-testid="search-input"');
      await searchInput.fill(reportName);
    } else {
      throw new Error('Search input with data-testid="search-input" not found or not visible');
    }
  }

  async selectReport(reportName: string) {
     await this.page.waitForTimeout(3000); 
    // Get all text content to see what reports are available
    const pageText = await this.page.textContent('body');
    console.log('Page text after search:', pageText?.substring(0, 1000) + '...');
    
    // Try to find report elements
    const possibleSelectors = [
      '[data-testid*="report"]',
      '[class*="report"]',
      'div[role="button"]',
      'a',
      'button'
    ];
    
    for (const selector of possibleSelectors) {
      try {
        const elements = this.page.locator(selector);
        const count = await elements.count();
        if (count > 0) {
          console.log(`Found ${count} elements with selector: ${selector}`);
          for (let i = 0; i < Math.min(count, 10); i++) {
            const element = elements.nth(i);
            const text = await element.textContent();
            const testId = await element.getAttribute('data-testid');
            if (text && text.trim()) {
              console.log(`  Element ${i + 1}: text="${text.trim()}", testId="${testId}"`);
            }
          }
        }
      } catch (e) {
        // Continue to next selector
      }
    }
    
    // Try to find the specific report
    const reportElement = this.page.getByText(reportName, { exact: true });
    
    if (await reportElement.isVisible({ timeout: 5000 })) {
      console.log(`Found report "${reportName}", clicking...`);
      await reportElement.click();
    } else {
   
      throw new Error(`Report "${reportName}" not found on the page`);
    }
  }

  async clickActionsButton() {
    await this.page.getByRole("button", { name: "Actions", exact: true }).click();
  }

  async selectReportAction(action: string) {
    await this.page.getByRole("menuitem", { name: action, exact: true }).click();
  }

  async clickAddScheduleButton() {
    await this.page.getByRole("button", { name: "Add Schedule", exact: true }).click();
  }

  async selectSchedulingCycle(cycle: string) {
     await this.page.waitForTimeout(2000);
      try {
      await this.page.waitForSelector('text="Loading parameters, please wait."', { state: 'hidden', timeout: 10000 });
      console.log('Loading completed, proceeding with dropdown selection');
    } catch (e) {
      console.log('Loading message not found or already completed, continuing...');
    }    
    // Get page text content for debugging
    const pageText = await this.page.textContent('body');
    console.log('Page text content around scheduling:', pageText?.substring(0, 1000) + '...');
    
    // Try to find any elements that might be dropdowns or select elements
    const allElements = await this.page.locator('*').all();
    console.log(`Total elements on page: ${allElements.length}`);
    
    // Look for elements with specific attributes that might be dropdowns
    const possibleSelectors = [
      '[data-testid*="cycle"]',
      '[data-testid*="schedule"]',
      '[data-testid*="dropdown"]',
      '[data-testid*="select"]',
      'select',
      '[role="combobox"]',
      '[role="listbox"]',
      '[class*="select"]',
      '[class*="dropdown"]',
      '[class*="menu"]',
      'input[list]',
      '[aria-haspopup="true"]',
      '[aria-expanded]'
    ];
    
    let dropdown = null;
    let foundSelector = '';
    
    for (const selector of possibleSelectors) {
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
            const role = await element.getAttribute('role');
            const ariaLabel = await element.getAttribute('aria-label');
            console.log(`  Element ${i + 1}: text="${text?.trim()}", testId="${testId}", class="${className}", role="${role}", aria-label="${ariaLabel}"`);
            
            // Check if this element is visible and might be our dropdown
            if (await element.isVisible({ timeout: 1000 })) {
              const elementText = await element.textContent();
              if (elementText && (elementText.toLowerCase().includes('cycle') || 
                                 elementText.toLowerCase().includes('schedule') ||
                                 elementText.toLowerCase().includes('current') ||
                                 elementText.toLowerCase().includes('month'))) {
                dropdown = element;
                foundSelector = selector;
                console.log(`Found potential dropdown with selector: ${selector}`);
                break;
              }
            }
          }
          if (dropdown) break;
        }
      } catch (e) {
        console.log(`Error with selector ${selector}:`, e);
      }
    }
    
    if (!dropdown) {
      // Try to find any clickable elements that might contain the cycle text
      console.log('Trying to find elements by text content...');
      const cycleElements = this.page.locator('*:has-text("Current Month"), *:has-text("Last Month"), *:has-text("cycle"), *:has-text("schedule")');
      const cycleCount = await cycleElements.count();
      console.log(`Found ${cycleCount} elements containing cycle-related text`);
      
      for (let i = 0; i < Math.min(cycleCount, 10); i++) {
        const element = cycleElements.nth(i);
        const text = await element.textContent();
        const testId = await element.getAttribute('data-testid');
        const className = await element.getAttribute('class');
        console.log(`  Cycle element ${i + 1}: text="${text?.trim()}", testId="${testId}", class="${className}"`);
      }
      throw new Error(`Scheduling Cycle dropdown not found. Tried selectors: ${possibleSelectors.join(', ')}`);
    }
    
    console.log(`Using dropdown found with selector: ${foundSelector}`);
    
    // Click the dropdown to open it
    await dropdown.click();
    
    // Wait for options to appear
    await this.page.waitForTimeout(1000);    
    // Try to find the option
    const option = this.page.getByRole("option", { name: cycle, exact: true });
    
    if (await option.isVisible({ timeout: 5000 })) {
      console.log(`Found option "${cycle}", clicking...`);
      await option.click();
    } else {
      // Try alternative ways to find the option
      console.log(`Option "${cycle}" not found with role="option", trying alternatives...`);
      
      const optionSelectors = [
        `text="${cycle}"`,
        `[data-testid*="${cycle.toLowerCase().replace(' ', '-')}"]`,
        `[class*="${cycle.toLowerCase().replace(' ', '-')}"]`
      ];
      
      let foundOption = false;
      for (const optionSelector of optionSelectors) {
        try {
          const altOption = this.page.locator(optionSelector);
          if (await altOption.isVisible({ timeout: 2000 })) {
            console.log(`Found option with selector: ${optionSelector}`);
            await altOption.click();
            foundOption = true;
            break;
          }
        } catch (e) {
          // Continue to next selector
        }
      }
      
      if (!foundOption) {
        throw new Error(`Option "${cycle}" not found in the dropdown`);
      }
    }
  }

  async selectLocation(location: string) {
    await this.page.waitForTimeout(2000);    
    const pageText = await this.page.textContent('body');
    console.log('Page text content around location selection:', pageText?.substring(0, 1000) + '...');
    
    // Try multiple selectors for the location dropdown
    const possibleSelectors = [
      '[data-testid="selected-options-wrapper"]',
      '[data-testid="multiselect-wrapper"]',
      '[data-testid="please-select"]',
      '[role="combobox"]',
      '[class*="select"]',
      '[class*="dropdown"]',
      'select',
      '[aria-haspopup="true"]'
    ];
    
    let locationDropdown = null;
    let foundSelector = '';
    
    for (const selector of possibleSelectors) {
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
            const role = await element.getAttribute('role');
            const ariaLabel = await element.getAttribute('aria-label');
            console.log(`  Element ${i + 1}: text="${text?.trim()}", testId="${testId}", class="${className}", role="${role}", aria-label="${ariaLabel}"`);
            
            // Check if this element is visible and might be our location dropdown
            if (await element.isVisible({ timeout: 1000 })) {
              const elementText = await element.textContent();
              if (elementText && (elementText.toLowerCase().includes('location') || 
                                 elementText.toLowerCase().includes('select') ||
                                 elementText.toLowerCase().includes('please'))) {
                locationDropdown = element;
                foundSelector = selector;
                console.log(`Found potential location dropdown with selector: ${selector}`);
                break;
              }
            }
          }
          if (locationDropdown) break;
        }
      } catch (e) {
        console.log(`Error with selector ${selector}:`, e);
      }
    }
    
    if (!locationDropdown) {
      // Try to find any clickable elements that might contain location-related text
      console.log('Trying to find elements by text content...');
      const locationElements = this.page.locator('*:has-text("Location"), *:has-text("Please select"), *:has-text("FORMA GYM")');
      const locationCount = await locationElements.count();
      console.log(`Found ${locationCount} elements containing location-related text`);
      
      for (let i = 0; i < Math.min(locationCount, 10); i++) {
        const element = locationElements.nth(i);
        const text = await element.textContent();
        const testId = await element.getAttribute('data-testid');
        const className = await element.getAttribute('class');
        console.log(`  Location element ${i + 1}: text="${text?.trim()}", testId="${testId}", class="${className}"`);
      }
      
      // Take a screenshot and throw a more descriptive error
      await this.page.screenshot({ path: 'debug_location_dropdown_not_found.png' });
      throw new Error(`Location dropdown not found. Tried selectors: ${possibleSelectors.join(', ')}`);
    }
    
    console.log(`Using location dropdown found with selector: ${foundSelector}`); 
    await locationDropdown.click();
    await this.page.waitForTimeout(1000);    
    // Log all available options in the dropdown
    console.log('Searching for all available location options...');
    const allOptions = this.page.locator('[role="option"], [data-testid*="option"], [class*="option"], [class*="item"]');
    const optionCount = await allOptions.count();
    console.log(`Found ${optionCount} potential option elements`);
    
    for (let i = 0; i < Math.min(optionCount, 20); i++) {
      try {
        const option = allOptions.nth(i);
        const text = await option.textContent();
        const testId = await option.getAttribute('data-testid');
        const className = await option.getAttribute('class');
        const role = await option.getAttribute('role');
        console.log(`  Option ${i + 1}: text="${text?.trim()}", testId="${testId}", class="${className}", role="${role}"`);
      } catch (e) {
        console.log(`  Error reading option ${i + 1}:`, e);
      }
    }
    
    // Also try to find any text that might contain location names
    console.log('Searching for any text containing location-related content...');
    const locationTextElements = this.page.locator('*:has-text("FORMA"), *:has-text("GYM"), *:has-text("05538")');
    const locationTextCount = await locationTextElements.count();
    console.log(`Found ${locationTextCount} elements containing location-related text`);
    
    for (let i = 0; i < Math.min(locationTextCount, 10); i++) {
      try {
        const element = locationTextElements.nth(i);
        const text = await element.textContent();
        const testId = await element.getAttribute('data-testid');
        const className = await element.getAttribute('class');
        console.log(`  Location text element ${i + 1}: text="${text?.trim()}", testId="${testId}", class="${className}"`);
      } catch (e) {
        console.log(`  Error reading location text element ${i + 1}:`, e);
      }
    }
    
    // Try to find the location option
    const option = this.page.getByRole("option", { name: location, exact: true });
    
    if (await option.isVisible({ timeout: 5000 })) {
      console.log(`Found location option "${location}", clicking...`);
      await option.click();
    } else {
      // Try alternative ways to find the option
      console.log(`Location option "${location}" not found with role="option", trying alternatives...`);
      
      const optionSelectors = [
        `text="${location}"`,
        `[data-testid*="${location.toLowerCase().replace(/[^a-z0-9]/g, '-')}"]`,
        `[class*="${location.toLowerCase().replace(/[^a-z0-9]/g, '-')}"]`
      ];
      
      let foundOption = false;
      for (const optionSelector of optionSelectors) {
        try {
          const altOption = this.page.locator(optionSelector);
          if (await altOption.isVisible({ timeout: 2000 })) {
            console.log(`Found location option with selector: ${optionSelector}`);
            await altOption.click();
            foundOption = true;
            break;
          }
        } catch (e) {
          // Continue to next selector
        }
      }
      
      if (!foundOption) {
        throw new Error(`Location option "${location}" not found in the dropdown`);
      }
    }
  }

  async closeLocationDropdown() {
    await this.page.waitForTimeout(1000);    
    const locationDropdown = this.page.locator('[data-testid="selected-options-wrapper"]');
    
    try {
      // Check if the dropdown is still visible/open
      if (await locationDropdown.isVisible({ timeout: 2000 })) {
        console.log('Location dropdown is still open, attempting to close it...');
        await locationDropdown.click();
        console.log('Location dropdown closed successfully');
      } else {
        console.log('Location dropdown is already closed or not visible');
      }
    } catch (e) {
      console.log('Location dropdown close operation failed, but continuing...', e);
    }
  }

  async openDatePicker() {
    // Wait for the page to load
    await this.page.waitForTimeout(2000);   
    
    // Get page text content for debugging
    const pageText = await this.page.textContent('body');
    console.log('Page text content around date picker:', pageText?.substring(0, 1000) + '...');
    
    // Try multiple selectors for the date picker
    const possibleSelectors = [
      '[data-testid*="date"]',
      '[data-testid*="picker"]',
      '[data-testid*="calendar"]',
      '[role="button"]',
      '[class*="date"]',
      '[class*="picker"]',
      '[class*="calendar"]',
      'input[type="date"]',
      'input[placeholder*="date"]',
      'button[aria-label*="date"]',
      'button[aria-label*="picker"]'
    ];
    
    let datePicker = null;
    let foundSelector = '';
    
    for (const selector of possibleSelectors) {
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
            const role = await element.getAttribute('role');
            const ariaLabel = await element.getAttribute('aria-label');
            const placeholder = await element.getAttribute('placeholder');
            console.log(`  Element ${i + 1}: text="${text?.trim()}", testId="${testId}", class="${className}", role="${role}", aria-label="${ariaLabel}", placeholder="${placeholder}"`);
            
            // Check if this element is visible and might be our date picker
            if (await element.isVisible({ timeout: 1000 })) {
              const elementText = await element.textContent();
              const elementAriaLabel = await element.getAttribute('aria-label');
              const elementPlaceholder = await element.getAttribute('placeholder');
              if ((elementText && (elementText.toLowerCase().includes('date') || 
                                  elementText.toLowerCase().includes('select'))) ||
                  (elementAriaLabel && (elementAriaLabel.toLowerCase().includes('date') || 
                                       elementAriaLabel.toLowerCase().includes('picker'))) ||
                  (elementPlaceholder && elementPlaceholder.toLowerCase().includes('date'))) {
                datePicker = element;
                foundSelector = selector;
                console.log(`Found potential date picker with selector: ${selector}`);
                break;
              }
            }
          }
          if (datePicker) break;
        }
      } catch (e) {
        console.log(`Error with selector ${selector}:`, e);
      }
    }
    
    if (!datePicker) {
      // Try to find any clickable elements that might contain date-related text
      console.log('Trying to find elements by text content...');
      const dateElements = this.page.locator('*:has-text("date"), *:has-text("Date"), *:has-text("picker"), *:has-text("calendar")');
      const dateCount = await dateElements.count();
      console.log(`Found ${dateCount} elements containing date-related text`);
      
      for (let i = 0; i < Math.min(dateCount, 10); i++) {
        const element = dateElements.nth(i);
        const text = await element.textContent();
        const testId = await element.getAttribute('data-testid');
        const className = await element.getAttribute('class');
        console.log(`  Date element ${i + 1}: text="${text?.trim()}", testId="${testId}", class="${className}"`);
      }
      throw new Error(`Date picker not found. Tried selectors: ${possibleSelectors.join(', ')}`);
    }
    
    console.log(`Using date picker found with selector: ${foundSelector}`);
    
    // Click the date picker to open it
    await datePicker.click();
    
    // Wait for the date picker to open
    await this.page.waitForTimeout(1000);    
    console.log('Date picker opened successfully');
  }

  async selectDate(day: string) {
    // Wait for the date picker to fully open
    await this.page.waitForTimeout(1000);  
    
    // Get page text content for debugging
    const pageText = await this.page.textContent('body');
    console.log('Page text content around date selection:', pageText?.substring(0, 1000) + '...');
    
    // Try multiple selectors for the date
    const possibleSelectors = [
      `[role="button"][name="${day}"]`,
      `[role="button"]:has-text("${day}")`,
      `button:has-text("${day}")`,
      `[data-testid*="day"]:has-text("${day}")`,
      `[class*="day"]:has-text("${day}")`,
      `[class*="date"]:has-text("${day}")`,
      `[aria-label*="${day}"]`,
      `[title*="${day}"]`
    ];
    
    let dateButton = null;
    let foundSelector = '';
    
    for (const selector of possibleSelectors) {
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
            const role = await element.getAttribute('role');
            const ariaLabel = await element.getAttribute('aria-label');
            console.log(`  Element ${i + 1}: text="${text?.trim()}", testId="${testId}", class="${className}", role="${role}", aria-label="${ariaLabel}"`);
            
            // Check if this element is visible and contains the day number
            if (await element.isVisible({ timeout: 1000 })) {
              const elementText = await element.textContent();
              if (elementText && elementText.trim() === day) {
                dateButton = element;
                foundSelector = selector;
                console.log(`Found potential date button with selector: ${selector}`);
                break;
              }
            }
          }
          if (dateButton) break;
        }
      } catch (e) {
        console.log(`Error with selector ${selector}:`, e);
      }
    }
    
    if (!dateButton) {
      // Try to find any clickable elements that might contain the day number
      console.log('Trying to find elements by text content...');
      const dayElements = this.page.locator(`*:has-text("${day}")`);
      const dayCount = await dayElements.count();
      console.log(`Found ${dayCount} elements containing day "${day}"`);
      
      for (let i = 0; i < Math.min(dayCount, 10); i++) {
        const element = dayElements.nth(i);
        const text = await element.textContent();
        const testId = await element.getAttribute('data-testid');
        const className = await element.getAttribute('class');
        const role = await element.getAttribute('role');
        console.log(`  Day element ${i + 1}: text="${text?.trim()}", testId="${testId}", class="${className}", role="${role}"`);
      }
      
      throw new Error(`Date "${day}" not found in the date picker. Tried selectors: ${possibleSelectors.join(', ')}`);
    }
    
    console.log(`Using date button found with selector: ${foundSelector}`);    
    await dateButton.click();    
    await this.page.waitForTimeout(1000);     
    console.log(`Date "${day}" selected successfully`);
  }

  async fillTextInField(fieldName: string, text: string) {
    await this.page.getByPlaceholder(fieldName).fill(text);
  }

  async scrollDownNavigationBar() {
    await this.page.evaluate(() => {
      window.scrollTo(0, document.body.scrollHeight);
    });
  }

  async searchSubscriber(subscriberName: string) {
    // Wait for the page to load
    await this.page.waitForTimeout(2000);  
   
    // Get page text content for debugging
    const pageText = await this.page.textContent('body');
    console.log('Page text content around subscriber search:', pageText?.substring(0, 1000) + '...');
    
    // Try multiple selectors for the subscriber search field
    const possibleSelectors = [
      '[data-testid*="subscriber"]',
      '[data-testid*="search"]',
      '[placeholder*="subscriber"]',
      '[placeholder*="Search subscribers"]',
      '[placeholder*="search"]',
      '[aria-label*="subscriber"]',
      '[aria-label*="search"]',
      'input[type="text"]',
      'input[placeholder]',
      '[class*="search"]',
      '[class*="input"]'
    ];
    
    let subscriberField = null;
    let foundSelector = '';
    
    for (const selector of possibleSelectors) {
      try {
        const elements = this.page.locator(selector);
        const count = await elements.count();
        if (count > 0) {
          console.log(`Found ${count} elements with selector: ${selector}`);
          for (let i = 0; i < Math.min(count, 5); i++) {
            const element = elements.nth(i);
            const placeholder = await element.getAttribute('placeholder');
            const testId = await element.getAttribute('data-testid');
            const className = await element.getAttribute('class');
            const ariaLabel = await element.getAttribute('aria-label');
            const type = await element.getAttribute('type');
            console.log(`  Element ${i + 1}: placeholder="${placeholder}", testId="${testId}", class="${className}", aria-label="${ariaLabel}", type="${type}"`);
            
            if (await element.isVisible({ timeout: 1000 })) {
              const elementPlaceholder = await element.getAttribute('placeholder');
              const elementAriaLabel = await element.getAttribute('aria-label');
              if ((elementPlaceholder && (elementPlaceholder.toLowerCase().includes('subscriber') || 
                                         elementPlaceholder.toLowerCase().includes('search'))) ||
                  (elementAriaLabel && (elementAriaLabel.toLowerCase().includes('subscriber') || 
                                       elementAriaLabel.toLowerCase().includes('search')))) {
                subscriberField = element;
                foundSelector = selector;
                console.log(`Found potential subscriber search field with selector: ${selector}`);
                break;
              }
            }
          }
          if (subscriberField) break;
        }
      } catch (e) {
        console.log(`Error with selector ${selector}:`, e);
      }
    }
    
    if (!subscriberField) {
    
      console.log('Trying to find any input elements...');
      const inputElements = this.page.locator('input');
      const inputCount = await inputElements.count();
      console.log(`Found ${inputCount} input elements`);
      
      for (let i = 0; i < Math.min(inputCount, 10); i++) {
        const element = inputElements.nth(i);
        const placeholder = await element.getAttribute('placeholder');
        const testId = await element.getAttribute('data-testid');
        const className = await element.getAttribute('class');
        const type = await element.getAttribute('type');
        console.log(`  Input element ${i + 1}: placeholder="${placeholder}", testId="${testId}", class="${className}", type="${type}"`);
      }
      
      throw new Error(`Subscriber search field not found. Tried selectors: ${possibleSelectors.join(', ')}`);
    }
    
    console.log(`Using subscriber search field found with selector: ${foundSelector}`);
    
    // Fill the subscriber search field
    await subscriberField.fill(subscriberName);    
    // Wait for the search to complete
    await this.page.waitForTimeout(1000);    
    
    console.log(`Subscriber search for "${subscriberName}" completed successfully`);
  }

  async clickSaveButton() {
    await this.page.getByRole("button", { name: "Save", exact: true }).click();
  }

  async assertNotification(message: string) {
    await expect(this.page.getByText(message, { exact: true })).toBeVisible();
  }

  async clickEditScheduleIcon() {
    // Wait for the page to load
    await this.page.waitForTimeout(4000);
    await this.page.locator('[data-testid*="edit-btn-icon"]').first().click();
    
  }

  async clickDeleteScheduleIcon() {
    // Wait for the page to load and for schedules to appear
    await this.page.waitForTimeout(3000);    
    await this.page.locator('path[d^="M5 0C4.447"]').first().click();
  }

  async confirmDelete() {
    await this.page.getByRole("button", { name: "Confirm", exact: true }).click();
  }

  async openLocationDropdownInIframe() {
    await this.page.waitForTimeout(3000)
    await this.page.locator('iframe').contentFrame().locator('iframe').contentFrame().getByRole('button', { name: 'Open Location' }).click();
    await this.page.locator('iframe').contentFrame().locator('iframe').contentFrame().getByRole('menuitemcheckbox', { name: 'Select All' }).click();
    await this.page.locator('iframe').contentFrame().locator('iframe').contentFrame().getByTestId('react-renderer-report-container').click();
    await this.page.waitForTimeout(2000);
  }

  async selectLocationInIframe() {
  await this.page.waitForTimeout(3000)  
  await this.page.locator('iframe').contentFrame().locator('iframe').contentFrame().getByRole('button', { name: 'Open Date' }).click();
  await this.page.locator('iframe').contentFrame().locator('iframe').contentFrame().getByRole('option', { name: 'Jan 2025' }).click();
  await this.page.waitForTimeout(5000);
  
  }

  async submitReportParameters() {
    await this.page.locator('iframe').contentFrame().locator('iframe').contentFrame().getByTestId('parameter-pane-submit-action').click();
  }

  async clickQuickActionButton(reportName: string) {
    // Wait for the page to load
    await this.page.waitForTimeout(2000);     
    // Get page text content for debugging
    const pageText = await this.page.textContent('body');
    console.log('Page text content around quick action button:', pageText?.substring(0, 1000) + '...');
    
    // First, try to find report cards
    console.log('Looking for report cards...');
    const reportCards = this.page.locator('[data-testid="report-card"]');
    const reportCardCount = await reportCards.count();
    console.log(`Found ${reportCardCount} report cards`);
    
    for (let i = 0; i < Math.min(reportCardCount, 5); i++) {
      const card = reportCards.nth(i);
      const text = await card.textContent();
      const testId = await card.getAttribute('data-testid');
      console.log(`  Report card ${i + 1}: text="${text?.trim()}", testId="${testId}"`);
    }
    
    // Try to find the specific report card with the given name
    const reportCard = this.page.locator('[data-testid="report-card"]', {
      has: this.page.locator('[data-testid="report-name"]', {
        hasText: reportName,
      }),
    });
    
    const specificCardCount = await reportCard.count();
    console.log(`Found ${specificCardCount} report cards for "${reportName}"`);
    
    if (specificCardCount === 0) {
      // Try alternative selectors for finding the report
      console.log('Trying alternative selectors for finding the report...');
      const alternativeSelectors = [
        `[data-testid*="report"]:has-text("${reportName}")`,
        `[class*="report"]:has-text("${reportName}")`,
        `*:has-text("${reportName}")`
      ];
      
      for (const selector of alternativeSelectors) {
        const elements = this.page.locator(selector);
        const count = await elements.count();
        console.log(`Found ${count} elements with selector: ${selector}`);
        for (let i = 0; i < Math.min(count, 3); i++) {
          const element = elements.nth(i);
          const text = await element.textContent();
          const testId = await element.getAttribute('data-testid');
          const className = await element.getAttribute('class');
          console.log(`  Element ${i + 1}: text="${text?.trim()}", testId="${testId}", class="${className}"`);
        }
      }
      throw new Error(`Report card for "${reportName}" not found. Please check if the report exists and is visible.`);
    }
    
    // Now try to find the quick action button within the report card
    console.log('Looking for quick action button within the report card...');
    const quickActionButton = reportCard.locator('[data-testid="quick-action-button"]');
    const quickActionCount = await quickActionButton.count();
    console.log(`Found ${quickActionCount} quick action buttons`);
    
    if (quickActionCount === 0) {
      // Try alternative selectors for quick action buttons
      console.log('Trying alternative selectors for quick action buttons...');
      const quickActionSelectors = [
        '[data-testid*="action"]',
        '[data-testid*="quick"]',
        '[aria-label*="action"]',
        '[aria-label*="menu"]',
        '[class*="action"]',
        '[class*="menu"]',
        'button[aria-label*="action"]',
        'button[aria-label*="menu"]'
      ];
      
      for (const selector of quickActionSelectors) {
        const elements = reportCard.locator(selector);
        const count = await elements.count();
        if (count > 0) {
          console.log(`Found ${count} elements with selector: ${selector}`);
          for (let i = 0; i < Math.min(count, 3); i++) {
            const element = elements.nth(i);
            const text = await element.textContent();
            const testId = await element.getAttribute('data-testid');
            const className = await element.getAttribute('class');
            const ariaLabel = await element.getAttribute('aria-label');
            console.log(`  Quick action element ${i + 1}: text="${text?.trim()}", testId="${testId}", class="${className}", aria-label="${ariaLabel}"`);
          }
        }
      }
      throw new Error(`Quick action button not found for report "${reportName}". Please check if quick actions are available for this report.`);
    }
    
    console.log('Clicking quick action button...');
    await quickActionButton.click();
    await this.page.waitForTimeout(2000);  
    console.log('Quick action button clicked successfully');
  }

  async selectQuickActionOption() {
    await this.page.locator('[data-testid="MoreVertIcon"]').first().click();
  }

  async clickReportActionsDropdown() {
    await this.page.getByRole("button", { name: "Report actions" }).click();
  }

  async assertTagsVisible() {
    await expect(this.page.locator('[data-testid="action-item-View"]')).toBeVisible();
    await expect(this.page.locator('[data-testid="action-item-Add to tag"]')).toBeVisible();
  }

  async inspectPageForElements() {
    // Wait for page to load
    await this.page.waitForTimeout(3000);
    
    // Take a screenshot
    await this.page.screenshot({ path: 'debug_page_inspection_paginated.png' });
    
    // Get all text content on the page to see what's available
    const pageText = await this.page.textContent('body');
    console.log('Page text content:', pageText?.substring(0, 500) + '...');
    
    // Try to find any input elements that might be search inputs
    const possibleElements = [
      'input',
      'input[placeholder]',
      '[data-testid*="search"]',
      '[data-testid*="input"]',
      '[class*="search"]',
      '[class*="input"]'
    ];
    
    for (const selector of possibleElements) {
      try {
        const elements = this.page.locator(selector);
        const count = await elements.count();
        if (count > 0) {
          console.log(`Found ${count} elements with selector: ${selector}`);
          for (let i = 0; i < Math.min(count, 5); i++) {
            const element = elements.nth(i);
            const placeholder = await element.getAttribute('placeholder');
            const testId = await element.getAttribute('data-testid');
            const className = await element.getAttribute('class');
            const type = await element.getAttribute('type');
            console.log(`  Element ${i + 1}: placeholder="${placeholder}", testId="${testId}", class="${className}", type="${type}"`);
          }
        }
      } catch (e) {
        // Continue to next selector
      }
    }
  }
} 
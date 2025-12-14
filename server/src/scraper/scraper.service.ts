import { Injectable, Logger } from '@nestjs/common';
import { chromium } from 'playwright';

@Injectable()
export class ScraperService {
  private readonly logger = new Logger(ScraperService.name);

  async scrape(url: string, selector?: string) {
    this.logger.log(`🕵️‍♂️ Launching browser for: ${url} (Selector: ${selector || 'ALL'})`);
    
    // Launch headless browser
    const browser = await chromium.launch({ headless: true });
    const context = await browser.newContext({
      userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
    });
    
    const page = await context.newPage();

    try {
      // Go to URL and wait for content to load
      // extended timeout to 30s just in case
      await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });
      
      let content = '';
      
      if (selector) {
        // 🎯 TARGETED MODE: Wait for the element and grab text
        try {
          await page.waitForSelector(selector, { timeout: 5000 });
          const text = await page.textContent(selector);
          content = text ? text.trim() : '';
        } catch (e) {
          throw new Error(`Selector "${selector}" not found on page`);
        }
      } else {
        // 🌍 WHOLE PAGE MODE (Default)
        content = await page.content();
      }

      const title = await page.title();
      this.logger.log(`✅ Scraped successfully: ${title}`);

      return {
        title,
        content,
        timestamp: new Date(),
      };

    } catch (error: any) {
      this.logger.error(`❌ Scraping failed: ${error.message}`);
      throw error;
    } finally {
      await browser.close();
    }
  }

  
}
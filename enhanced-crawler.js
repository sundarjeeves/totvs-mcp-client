import puppeteer from 'puppeteer';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

class EnhancedTOTVSAPICrawler {
  constructor() {
    this.browser = null;
    this.page = null;
    this.apiData = {};
  }

  async init() {
    console.log('🚀 Starting Enhanced TOTVS API Crawler...');
    this.browser = await puppeteer.launch({
      headless: 'new',
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });
    this.page = await this.browser.newPage();
    
    // Set user agent to avoid detection
    await this.page.setUserAgent('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36');
    
    // Set viewport
    await this.page.setViewport({ width: 1920, height: 1080 });
  }

  async crawlDistributionLogistics() {
    try {
      console.log('📡 Navigating to TOTVS API Reference...');
      await this.page.goto('https://api.totvs.com.br/referencelist', {
        waitUntil: 'networkidle2',
        timeout: 30000
      });

      console.log('⏳ Waiting for page to load completely...');
      await new Promise(resolve => setTimeout(resolve, 5000));

      // Take a screenshot to see what's on the page
      await this.page.screenshot({ path: 'crawled-data/page-initial.png', fullPage: true });
      console.log('📸 Initial screenshot saved');

      // Look for the "Distribuição e Logística" category
      console.log('🔍 Looking for "Distribuição e Logística" category...');
      
      // Try to find and click on the "Distribuição e Logística" category
      const distributionCategory = await this.page.evaluate(() => {
        const elements = document.querySelectorAll('*');
        for (let el of elements) {
          if (el.textContent && el.textContent.includes('Distribuição e Logística')) {
            return {
              tagName: el.tagName,
              text: el.textContent.trim(),
              className: el.className,
              id: el.id,
              isClickable: el.tagName === 'A' || el.tagName === 'BUTTON' || el.onclick !== null
            };
          }
        }
        return null;
      });

      if (distributionCategory) {
        console.log('✅ Found "Distribuição e Logística" category:', distributionCategory);
        
        // Try to click on the category
        try {
          await this.page.click('text="Distribuição e Logística"');
          console.log('🖱️ Clicked on "Distribuição e Logística" category');
          
          // Wait for the page to load after clicking
          await new Promise(resolve => setTimeout(resolve, 3000));
          
          // Take another screenshot after clicking
          await this.page.screenshot({ path: 'crawled-data/page-after-click.png', fullPage: true });
          console.log('📸 Screenshot after click saved');
          
        } catch (clickError) {
          console.log('⚠️ Could not click on category, trying alternative approach:', clickError.message);
        }
      } else {
        console.log('❌ Could not find "Distribuição e Logística" category');
      }

      // Extract API data from the current page
      console.log('🔍 Extracting API data...');
      const apiData = await this.page.evaluate(() => {
        const data = {
          categories: [],
          apis: [],
          endpoints: [],
          allText: document.body.textContent
        };

        // Extract all API cards/titles
        const apiElements = document.querySelectorAll('h1, h2, h3, h4, h5, h6, [class*="card"], [class*="api"]');
        apiElements.forEach((el, index) => {
          const text = el.textContent?.trim();
          if (text && text.length > 0 && text.length < 200) {
            data.apis.push({
              id: index,
              title: text,
              element: el.tagName,
              className: el.className
            });
          }
        });

        // Look for any text that might contain API paths or endpoints
        const apiPathRegex = /\/api\/[a-zA-Z0-9\/\-_]+/g;
        const apiPaths = data.allText.match(apiPathRegex) || [];
        data.apiPaths = [...new Set(apiPaths)];

        // Look for HTTP methods
        const methodRegex = /(GET|POST|PUT|DELETE|PATCH)\s+\/[a-zA-Z0-9\/\-_]+/g;
        const methods = data.allText.match(methodRegex) || [];
        data.httpMethods = [...new Set(methods)];

        // Look for any URLs
        const urlRegex = /https?:\/\/[^\s]+/g;
        const urls = data.allText.match(urlRegex) || [];
        data.urls = [...new Set(urls)];

        return data;
      });

      this.apiData = apiData;
      console.log('✅ Data extraction completed!');
      console.log(`Found ${apiData.apis.length} API elements`);
      console.log(`Found ${apiData.apiPaths?.length || 0} API paths`);
      console.log(`Found ${apiData.httpMethods?.length || 0} HTTP methods`);

      return apiData;

    } catch (error) {
      console.error('❌ Error during crawling:', error);
      throw error;
    }
  }

  async saveResults() {
    const outputDir = path.join(__dirname, 'crawled-data');
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }

    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const filename = `distribution-logistics-api-data-${timestamp}.json`;
    const filepath = path.join(outputDir, filename);

    fs.writeFileSync(filepath, JSON.stringify(this.apiData, null, 2));
    console.log(`💾 Results saved to: ${filepath}`);

    // Also save a readable version
    const readableFilename = `distribution-logistics-api-readable-${timestamp}.txt`;
    const readableFilepath = path.join(outputDir, readableFilename);
    
    let readableContent = 'TOTVS Distribution & Logistics API Documentation\n';
    readableContent += '===============================================\n\n';
    
    if (this.apiData.apis?.length > 0) {
      readableContent += 'APIS FOUND:\n';
      this.apiData.apis.forEach((api, index) => {
        readableContent += `${index + 1}. ${api.title} (${api.element})\n`;
      });
      readableContent += '\n';
    }

    if (this.apiData.apiPaths?.length > 0) {
      readableContent += 'API PATHS:\n';
      this.apiData.apiPaths.forEach((path, index) => {
        readableContent += `${index + 1}. ${path}\n`;
      });
      readableContent += '\n';
    }

    if (this.apiData.httpMethods?.length > 0) {
      readableContent += 'HTTP METHODS:\n';
      this.apiData.httpMethods.forEach((method, index) => {
        readableContent += `${index + 1}. ${method}\n`;
      });
      readableContent += '\n';
    }

    if (this.apiData.urls?.length > 0) {
      readableContent += 'URLS FOUND:\n';
      this.apiData.urls.forEach((url, index) => {
        readableContent += `${index + 1}. ${url}\n`;
      });
    }

    fs.writeFileSync(readableFilepath, readableContent);
    console.log(`📄 Readable results saved to: ${readableFilepath}`);

    return { filepath, readableFilepath };
  }

  async close() {
    if (this.browser) {
      await this.browser.close();
      console.log('🔒 Browser closed');
    }
  }

  async run() {
    try {
      await this.init();
      await this.crawlDistributionLogistics();
      const files = await this.saveResults();
      console.log('🎉 Enhanced crawling completed successfully!');
      return { success: true, files, data: this.apiData };
    } catch (error) {
      console.error('💥 Enhanced crawling failed:', error);
      return { success: false, error: error.message };
    } finally {
      await this.close();
    }
  }
}

// Run the crawler if this file is executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  const crawler = new EnhancedTOTVSAPICrawler();
  crawler.run().then(result => {
    if (result.success) {
      console.log('\n✅ Enhanced crawling completed successfully!');
      console.log('📁 Check the crawled-data directory for results');
    } else {
      console.log('\n❌ Enhanced crawling failed:', result.error);
      process.exit(1);
    }
  });
}

export default EnhancedTOTVSAPICrawler;

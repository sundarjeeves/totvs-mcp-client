import puppeteer from 'puppeteer';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

class TOTVSAPICrawler {
  constructor() {
    this.browser = null;
    this.page = null;
    this.apiData = {};
  }

  async init() {
    console.log('🚀 Starting TOTVS API Crawler...');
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

  async crawl() {
    try {
      console.log('📡 Navigating to TOTVS API Reference...');
      await this.page.goto('https://api.totvs.com.br/referencelist', {
        waitUntil: 'networkidle2',
        timeout: 30000
      });

      console.log('⏳ Waiting for page to load completely...');
      // Wait for the page to fully load
      await new Promise(resolve => setTimeout(resolve, 5000));

      // Take a screenshot to see what's on the page
      await this.page.screenshot({ path: 'crawled-data/page-screenshot.png', fullPage: true });
      console.log('📸 Screenshot saved');

      // Get page title and URL
      const pageInfo = await this.page.evaluate(() => ({
        title: document.title,
        url: window.location.href,
        bodyText: document.body.textContent.substring(0, 1000)
      }));
      console.log('📄 Page info:', pageInfo);

      // Try to find API documentation elements
      console.log('🔍 Searching for API documentation...');
      
      // Look for common patterns in API documentation
      const apiData = await this.page.evaluate(() => {
        const data = {
          apis: [],
          endpoints: [],
          categories: [],
          allElements: [],
          allText: document.body.textContent
        };

        // Get all elements with their classes and text
        const allElements = document.querySelectorAll('*');
        allElements.forEach((el, index) => {
          if (el.textContent && el.textContent.trim().length > 0 && el.textContent.trim().length < 200) {
            data.allElements.push({
              tag: el.tagName,
              classes: el.className,
              text: el.textContent.trim(),
              id: el.id
            });
          }
        });

        // Try to find API categories/sections
        const categorySelectors = [
          '[class*="category"]',
          '[class*="section"]', 
          '[class*="group"]',
          '[class*="menu"]',
          '[class*="nav"]',
          'h1', 'h2', 'h3', 'h4', 'h5', 'h6'
        ];
        
        categorySelectors.forEach(selector => {
          const elements = document.querySelectorAll(selector);
          elements.forEach((el, index) => {
            const text = el.textContent?.trim();
            if (text && text.length > 0 && text.length < 100) {
              data.categories.push({
                id: `${selector}-${index}`,
                name: text,
                element: el.tagName,
                selector: selector
              });
            }
          });
        });

        // Try to find API endpoints with more patterns
        const endpointSelectors = [
          '[class*="endpoint"]',
          '[class*="api"]',
          '[class*="method"]',
          '[class*="url"]',
          '[class*="path"]',
          'a[href*="/api/"]',
          'a[href*="api/"]',
          'code',
          'pre'
        ];
        
        endpointSelectors.forEach(selector => {
          const elements = document.querySelectorAll(selector);
          elements.forEach((el, index) => {
            const text = el.textContent?.trim();
            const href = el.href || el.getAttribute('href');
            if (text && (text.includes('GET') || text.includes('POST') || text.includes('PUT') || text.includes('DELETE') || text.includes('PATCH') || href || text.includes('/api/'))) {
              data.endpoints.push({
                id: `${selector}-${index}`,
                text: text,
                href: href,
                element: el.tagName,
                selector: selector
              });
            }
          });
        });

        // Look for any text that might contain API paths
        const apiPathRegex = /\/api\/[a-zA-Z0-9\/\-_]+/g;
        const apiPaths = data.allText.match(apiPathRegex) || [];
        data.apiPaths = [...new Set(apiPaths)]; // Remove duplicates

        // Look for HTTP methods
        const methodRegex = /(GET|POST|PUT|DELETE|PATCH)\s+\/[a-zA-Z0-9\/\-_]+/g;
        const methods = data.allText.match(methodRegex) || [];
        data.httpMethods = [...new Set(methods)];

        // Look for any URLs or links
        const urlRegex = /https?:\/\/[^\s]+/g;
        const urls = data.allText.match(urlRegex) || [];
        data.urls = [...new Set(urls)];

        return data;
      });

      this.apiData = apiData;
      console.log('✅ Crawling completed!');
      console.log(`Found ${apiData.categories.length} categories`);
      console.log(`Found ${apiData.endpoints.length} endpoints`);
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
    const filename = `totvs-api-data-${timestamp}.json`;
    const filepath = path.join(outputDir, filename);

    fs.writeFileSync(filepath, JSON.stringify(this.apiData, null, 2));
    console.log(`💾 Results saved to: ${filepath}`);

    // Also save a readable version
    const readableFilename = `totvs-api-data-readable-${timestamp}.txt`;
    const readableFilepath = path.join(outputDir, readableFilename);
    
    let readableContent = 'TOTVS API Documentation Crawled Data\n';
    readableContent += '=====================================\n\n';
    
    if (this.apiData.categories?.length > 0) {
      readableContent += 'CATEGORIES:\n';
      this.apiData.categories.forEach((cat, index) => {
        readableContent += `${index + 1}. ${cat.name} (${cat.element})\n`;
      });
      readableContent += '\n';
    }

    if (this.apiData.endpoints?.length > 0) {
      readableContent += 'ENDPOINTS:\n';
      this.apiData.endpoints.forEach((endpoint, index) => {
        readableContent += `${index + 1}. ${endpoint.text}\n`;
        if (endpoint.href) {
          readableContent += `   URL: ${endpoint.href}\n`;
        }
        readableContent += '\n';
      });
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
      await this.crawl();
      const files = await this.saveResults();
      console.log('🎉 Crawling completed successfully!');
      return { success: true, files, data: this.apiData };
    } catch (error) {
      console.error('💥 Crawling failed:', error);
      return { success: false, error: error.message };
    } finally {
      await this.close();
    }
  }
}

// Run the crawler if this file is executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  const crawler = new TOTVSAPICrawler();
  crawler.run().then(result => {
    if (result.success) {
      console.log('\n✅ Crawling completed successfully!');
      console.log('📁 Check the crawled-data directory for results');
    } else {
      console.log('\n❌ Crawling failed:', result.error);
      process.exit(1);
    }
  });
}

export default TOTVSAPICrawler;

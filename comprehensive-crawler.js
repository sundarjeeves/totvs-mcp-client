import puppeteer from 'puppeteer';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

class ComprehensiveTOTVSAPICrawler {
  constructor() {
    this.browser = null;
    this.page = null;
    this.allAPIs = {};
    this.categories = [];
    this.products = [];
  }

  async init() {
    console.log('🚀 Starting Comprehensive TOTVS API Crawler...');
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

  async crawlAllAPIs() {
    try {
      console.log('📡 Navigating to TOTVS API Reference...');
      await this.page.goto('https://api.totvs.com.br/referencelist', {
        waitUntil: 'networkidle2',
        timeout: 30000
      });

      console.log('⏳ Waiting for page to load completely...');
      await new Promise(resolve => setTimeout(resolve, 5000));

      // Take initial screenshot
      await this.page.screenshot({ path: 'crawled-data/comprehensive-initial.png', fullPage: true });
      console.log('📸 Initial screenshot saved');

      // Extract all categories and products
      await this.extractCategoriesAndProducts();

      // Click "Load More APIs" button to get all APIs
      await this.loadAllAPIs();

      // Extract detailed API information
      await this.extractAllAPIDetails();

      console.log('✅ Comprehensive crawling completed!');
      return this.allAPIs;

    } catch (error) {
      console.error('❌ Error during comprehensive crawling:', error);
      throw error;
    }
  }

  async extractCategoriesAndProducts() {
    console.log('🔍 Extracting categories and products...');
    
    const categoryData = await this.page.evaluate(() => {
      const data = {
        categories: [],
        products: [],
        allElements: []
      };

      // Extract categories from the filter list
      const categoryElements = document.querySelectorAll('li a');
      categoryElements.forEach((el, index) => {
        const text = el.textContent?.trim();
        const countMatch = text?.match(/\((\d+)\)$/);
        if (countMatch) {
          const name = text.replace(/\s*\(\d+\)$/, '');
          const count = parseInt(countMatch[1]);
          data.categories.push({
            id: `cat-${index}`,
            name: name,
            count: count,
            element: el.tagName,
            href: el.href
          });
        }
      });

      // Extract products from the product filter list
      const productElements = document.querySelectorAll('li a');
      productElements.forEach((el, index) => {
        const text = el.textContent?.trim();
        const countMatch = text?.match(/\((\d+)\)$/);
        if (countMatch && !data.categories.find(cat => cat.name === text.replace(/\s*\(\d+\)$/, ''))) {
          const name = text.replace(/\s*\(\d+\)$/, '');
          const count = parseInt(countMatch[1]);
          data.products.push({
            id: `prod-${index}`,
            name: name,
            count: count,
            element: el.tagName,
            href: el.href
          });
        }
      });

      return data;
    });

    this.categories = categoryData.categories;
    this.products = categoryData.products;

    console.log(`📊 Found ${this.categories.length} categories`);
    console.log(`📊 Found ${this.products.length} products`);
  }

  async loadAllAPIs() {
    console.log('🔄 Loading all APIs...');
    
    try {
      // Look for "Load More APIs" button and click it multiple times
      let loadMoreButton = await this.page.$('button:has-text("Carregar mais APIs")');
      let clickCount = 0;
      const maxClicks = 10; // Prevent infinite clicking

      while (loadMoreButton && clickCount < maxClicks) {
        try {
          await loadMoreButton.click();
          console.log(`🖱️ Clicked "Load More APIs" (${clickCount + 1})`);
          await new Promise(resolve => setTimeout(resolve, 2000));
          clickCount++;
          
          // Check if button still exists
          loadMoreButton = await this.page.$('button:has-text("Carregar mais APIs")');
        } catch (clickError) {
          console.log('⚠️ Could not click load more button:', clickError.message);
          break;
        }
      }

      // Take screenshot after loading
      await this.page.screenshot({ path: 'crawled-data/comprehensive-after-load.png', fullPage: true });
      console.log('📸 Screenshot after loading all APIs saved');

    } catch (error) {
      console.log('⚠️ Error loading more APIs:', error.message);
    }
  }

  async extractAllAPIDetails() {
    console.log('🔍 Extracting detailed API information...');
    
    const apiData = await this.page.evaluate(() => {
      const data = {
        apis: [],
        categories: [],
        products: []
      };

      // Extract all API cards
      const apiCards = document.querySelectorAll('[class*="card"], h1, h2, h3, h4, h5, h6');
      apiCards.forEach((card, index) => {
        const title = card.querySelector('h1, h2, h3, h4, h5, h6')?.textContent?.trim();
        const description = card.querySelector('p')?.textContent?.trim();
        const version = card.textContent?.match(/Versão:\s*([0-9.]+)/)?.[1];
        const availableIn = [];
        const groups = [];

        // Extract available products
        const productButtons = card.querySelectorAll('button');
        productButtons.forEach(btn => {
          const text = btn.textContent?.trim();
          if (text && !text.includes('+') && !text.includes('Também') && !text.includes('Disponível')) {
            availableIn.push(text);
          }
        });

        // Extract group information
        const groupText = card.textContent?.match(/Agrupadores:([^]+?)(?=Também|$)/)?.[1];
        if (groupText) {
          const groupButtons = card.querySelectorAll('button');
          groupButtons.forEach(btn => {
            const text = btn.textContent?.trim();
            if (text && groupText.includes(text)) {
              groups.push(text);
            }
          });
        }

        if (title && title.length > 0 && title.length < 200) {
          data.apis.push({
            id: `api-${index}`,
            title: title,
            description: description || '',
            version: version || '1.000',
            availableIn: availableIn,
            groups: groups,
            element: card.tagName,
            className: card.className,
            fullText: card.textContent?.trim().substring(0, 500) || ''
          });
        }
      });

      return data;
    });

    this.allAPIs = apiData;
    console.log(`📊 Extracted ${apiData.apis.length} APIs`);
  }

  async saveComprehensiveResults() {
    const outputDir = path.join(__dirname, 'crawled-data');
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }

    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    
    // Save comprehensive JSON data
    const comprehensiveData = {
      timestamp: new Date().toISOString(),
      source: 'https://api.totvs.com.br/referencelist',
      categories: this.categories,
      products: this.products,
      apis: this.allAPIs.apis || []
    };

    const filename = `totvs-comprehensive-api-data-${timestamp}.json`;
    const filepath = path.join(outputDir, filename);
    fs.writeFileSync(filepath, JSON.stringify(comprehensiveData, null, 2));
    console.log(`💾 Comprehensive results saved to: ${filepath}`);

    // Save categorized APIs
    await this.saveCategorizedAPIs(comprehensiveData, outputDir, timestamp);

    // Save readable summary
    await this.saveReadableSummary(comprehensiveData, outputDir, timestamp);

    return { filepath, comprehensiveData };
  }

  async saveCategorizedAPIs(data, outputDir, timestamp) {
    console.log('📁 Saving categorized APIs...');
    
    // Group APIs by categories
    const categorizedAPIs = {};
    
    data.apis.forEach(api => {
      api.groups.forEach(group => {
        if (!categorizedAPIs[group]) {
          categorizedAPIs[group] = [];
        }
        categorizedAPIs[group].push(api);
      });
    });

    // Save each category
    for (const [category, apis] of Object.entries(categorizedAPIs)) {
      const categoryFilename = `totvs-${category.toLowerCase().replace(/\s+/g, '-')}-apis-${timestamp}.json`;
      const categoryFilepath = path.join(outputDir, categoryFilename);
      
      const categoryData = {
        category: category,
        count: apis.length,
        apis: apis,
        timestamp: new Date().toISOString()
      };
      
      fs.writeFileSync(categoryFilepath, JSON.stringify(categoryData, null, 2));
      console.log(`📄 ${category} APIs saved: ${categoryFilename}`);
    }
  }

  async saveReadableSummary(data, outputDir, timestamp) {
    const summaryFilename = `totvs-api-summary-${timestamp}.txt`;
    const summaryFilepath = path.join(outputDir, summaryFilename);
    
    let summary = 'TOTVS API Comprehensive Summary\n';
    summary += '================================\n\n';
    
    summary += `Total APIs Found: ${data.apis.length}\n`;
    summary += `Total Categories: ${data.categories.length}\n`;
    summary += `Total Products: ${data.products.length}\n\n`;
    
    summary += 'CATEGORIES:\n';
    data.categories.forEach((cat, index) => {
      summary += `${index + 1}. ${cat.name} (${cat.count} APIs)\n`;
    });
    
    summary += '\nPRODUCTS:\n';
    data.products.forEach((prod, index) => {
      summary += `${index + 1}. ${prod.name} (${prod.count} APIs)\n`;
    });
    
    summary += '\nAPI DETAILS:\n';
    data.apis.forEach((api, index) => {
      summary += `${index + 1}. ${api.title}\n`;
      summary += `   Version: ${api.version}\n`;
      summary += `   Available in: ${api.availableIn.join(', ')}\n`;
      summary += `   Groups: ${api.groups.join(', ')}\n`;
      if (api.description) {
        summary += `   Description: ${api.description}\n`;
      }
      summary += '\n';
    });
    
    fs.writeFileSync(summaryFilepath, summary);
    console.log(`📄 Readable summary saved: ${summaryFilename}`);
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
      const result = await this.crawlAllAPIs();
      const files = await this.saveComprehensiveResults();
      console.log('🎉 Comprehensive crawling completed successfully!');
      return { success: true, files, data: result };
    } catch (error) {
      console.error('💥 Comprehensive crawling failed:', error);
      return { success: false, error: error.message };
    } finally {
      await this.close();
    }
  }
}

// Run the crawler if this file is executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  const crawler = new ComprehensiveTOTVSAPICrawler();
  crawler.run().then(result => {
    if (result.success) {
      console.log('\n✅ Comprehensive crawling completed successfully!');
      console.log('📁 Check the crawled-data directory for results');
    } else {
      console.log('\n❌ Comprehensive crawling failed:', result.error);
      process.exit(1);
    }
  });
}

export default ComprehensiveTOTVSAPICrawler;

import puppeteer from 'puppeteer';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

class AdvancedTOTVSCrawler {
  constructor() {
    this.browser = null;
    this.page = null;
    this.allAPIs = [];
    this.visitedUrls = new Set();
    this.categories = new Map();
    this.products = new Map();
    this.apiDetails = new Map();
  }

  async init() {
    console.log('🚀 Starting Advanced TOTVS API Crawler...');
    this.browser = await puppeteer.launch({
      headless: 'new',
      args: [
        '--no-sandbox', 
        '--disable-setuid-sandbox',
        '--disable-web-security',
        '--disable-features=VizDisplayCompositor'
      ]
    });
    this.page = await this.browser.newPage();
    
    // Set user agent and viewport
    await this.page.setUserAgent('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36');
    await this.page.setViewport({ width: 1920, height: 1080 });
    
    // Enable request interception to monitor network activity
    await this.page.setRequestInterception(true);
    this.page.on('request', (request) => {
      request.continue();
    });
  }

  async crawlAllAPIs() {
    try {
      console.log('📡 Starting comprehensive crawl of TOTVS API Reference...');
      
      // Step 1: Load main page and extract all links
      await this.loadMainPage();
      
      // Step 2: Extract all category and product links
      await this.extractAllLinks();
      
      // Step 3: Load all APIs by clicking through categories
      await this.loadAllCategories();
      
      // Step 4: Load all APIs by clicking through products
      await this.loadAllProducts();
      
      // Step 5: Extract detailed API information
      await this.extractDetailedAPIInfo();
      
      // Step 6: Try to load more APIs if pagination exists
      await this.loadMoreAPIs();
      
      console.log('✅ Advanced crawling completed!');
      return this.compileResults();

    } catch (error) {
      console.error('❌ Error during advanced crawling:', error);
      throw error;
    }
  }

  async loadMainPage() {
    console.log('📡 Loading main TOTVS API Reference page...');
    await this.page.goto('https://api.totvs.com.br/referencelist', {
      waitUntil: 'networkidle2',
      timeout: 30000
    });

    // Wait for page to fully load
    await new Promise(resolve => setTimeout(resolve, 5000));
    
    // Take screenshot
    await this.page.screenshot({ path: 'crawled-data/advanced-main-page.png', fullPage: true });
    console.log('📸 Main page screenshot saved');
  }

  async extractAllLinks() {
    console.log('🔍 Extracting all links from main page...');
    
    const links = await this.page.evaluate(() => {
      const allLinks = [];
      
      // Extract all clickable elements that might lead to APIs
      const selectors = [
        'a[href]',
        'button[onclick]',
        '[role="button"]',
        '.card',
        '.api-item',
        '.category-item',
        '.product-item'
      ];
      
      selectors.forEach(selector => {
        const elements = document.querySelectorAll(selector);
        elements.forEach((el, index) => {
          const href = el.href || el.getAttribute('href');
          const text = el.textContent?.trim();
          const onclick = el.getAttribute('onclick');
          
          if (href || onclick || text) {
            allLinks.push({
              type: selector,
              href: href,
              text: text,
              onclick: onclick,
              className: el.className,
              id: el.id,
              index: index
            });
          }
        });
      });
      
      return allLinks;
    });

    console.log(`📊 Found ${links.length} potential links`);
    
    // Save links for analysis
    const linksPath = path.join(__dirname, 'crawled-data', 'all-links.json');
    fs.writeFileSync(linksPath, JSON.stringify(links, null, 2));
    console.log(`💾 Links saved to: ${linksPath}`);
  }

  async loadAllCategories() {
    console.log('📂 Loading all category filters...');
    
    try {
      // Look for category filter elements
      const categoryElements = await this.page.$$('li a, .filter-item, .category-item');
      
      for (let i = 0; i < categoryElements.length; i++) {
        try {
          const element = categoryElements[i];
          const text = await element.evaluate(el => el.textContent?.trim());
          
          if (text && text.length > 0 && text.length < 100 && !text.includes('(')) {
            console.log(`🖱️ Clicking category: ${text}`);
            await element.click();
            await new Promise(resolve => setTimeout(resolve, 2000));
            
            // Extract APIs from this category
            await this.extractAPIsFromCurrentPage(text, 'category');
          }
        } catch (clickError) {
          console.log(`⚠️ Could not click category element ${i}:`, clickError.message);
        }
      }
    } catch (error) {
      console.log('⚠️ Error loading categories:', error.message);
    }
  }

  async loadAllProducts() {
    console.log('🏭 Loading all product filters...');
    
    try {
      // Look for product filter elements
      const productElements = await this.page.$$('li a, .product-item, .filter-item');
      
      for (let i = 0; i < productElements.length; i++) {
        try {
          const element = productElements[i];
          const text = await element.evaluate(el => el.textContent?.trim());
          
          if (text && text.length > 0 && text.length < 100 && !text.includes('(')) {
            console.log(`🖱️ Clicking product: ${text}`);
            await element.click();
            await new Promise(resolve => setTimeout(resolve, 2000));
            
            // Extract APIs from this product
            await this.extractAPIsFromCurrentPage(text, 'product');
          }
        } catch (clickError) {
          console.log(`⚠️ Could not click product element ${i}:`, clickError.message);
        }
      }
    } catch (error) {
      console.log('⚠️ Error loading products:', error.message);
    }
  }

  async extractAPIsFromCurrentPage(context, type) {
    console.log(`🔍 Extracting APIs from ${type}: ${context}`);
    
    const apis = await this.page.evaluate((ctx, ctxType) => {
      const apiElements = document.querySelectorAll('h1, h2, h3, h4, h5, h6, .card, .api-item, [class*="api"]');
      const foundAPIs = [];
      
      apiElements.forEach((el, index) => {
        const title = el.textContent?.trim();
        const description = el.querySelector('p')?.textContent?.trim() || '';
        const version = el.textContent?.match(/Versão:\s*([0-9.]+)/)?.[1] || '1.000';
        
        // Extract available products
        const availableIn = [];
        const productButtons = el.querySelectorAll('button, .product-tag, .available-in');
        productButtons.forEach(btn => {
          const text = btn.textContent?.trim();
          if (text && !text.includes('+') && !text.includes('Também') && !text.includes('Disponível')) {
            availableIn.push(text);
          }
        });
        
        // Extract groups/categories
        const groups = [];
        const groupText = el.textContent?.match(/Agrupadores:([^]+?)(?=Também|$)/)?.[1];
        if (groupText) {
          const groupButtons = el.querySelectorAll('button');
          groupButtons.forEach(btn => {
            const text = btn.textContent?.trim();
            if (text && groupText.includes(text)) {
              groups.push(text);
            }
          });
        }
        
        if (title && title.length > 0 && title.length < 200) {
          foundAPIs.push({
            id: `${ctxType}-${ctx}-${index}`,
            title: title,
            description: description,
            version: version,
            availableIn: availableIn,
            groups: groups,
            context: ctx,
            contextType: ctxType,
            element: el.tagName,
            className: el.className,
            fullText: el.textContent?.trim().substring(0, 1000) || ''
          });
        }
      });
      
      return foundAPIs;
    }, context, type);
    
    // Add to our collection
    this.allAPIs.push(...apis);
    console.log(`📊 Found ${apis.length} APIs in ${type}: ${context}`);
  }

  async loadMoreAPIs() {
    console.log('🔄 Attempting to load more APIs...');
    
    try {
      // Look for "Load More" or pagination buttons
      const loadMoreSelectors = [
        'button:contains("Carregar mais")',
        'button:contains("Load more")',
        'button:contains("Ver mais")',
        'button:contains("Show more")',
        '.load-more',
        '.pagination',
        '.next-page'
      ];
      
      let loadedMore = true;
      let attempts = 0;
      const maxAttempts = 10;
      
      while (loadedMore && attempts < maxAttempts) {
        loadedMore = false;
        attempts++;
        
        for (const selector of loadMoreSelectors) {
          try {
            const button = await this.page.$(selector);
            if (button) {
              console.log(`🖱️ Clicking load more button (attempt ${attempts})`);
              await button.click();
              await new Promise(resolve => setTimeout(resolve, 3000));
              loadedMore = true;
              break;
            }
          } catch (error) {
            // Try alternative approach
            try {
              const buttons = await this.page.$$('button');
              for (const btn of buttons) {
                const text = await btn.evaluate(el => el.textContent?.trim());
                if (text && (text.includes('Carregar') || text.includes('Load') || text.includes('Ver mais'))) {
                  console.log(`🖱️ Clicking button: ${text}`);
                  await btn.click();
                  await new Promise(resolve => setTimeout(resolve, 3000));
                  loadedMore = true;
                  break;
                }
              }
            } catch (altError) {
              // Continue to next selector
            }
          }
        }
        
        if (loadedMore) {
          // Extract any new APIs that appeared
          await this.extractAPIsFromCurrentPage('load-more', 'pagination');
        }
      }
      
      console.log(`✅ Load more attempts completed (${attempts} attempts)`);
    } catch (error) {
      console.log('⚠️ Error loading more APIs:', error.message);
    }
  }

  async extractDetailedAPIInfo() {
    console.log('🔍 Extracting detailed API information...');
    
    // Get all unique APIs
    const uniqueAPIs = this.getUniqueAPIs();
    
    for (const api of uniqueAPIs) {
      try {
        // Try to click on the API to get more details
        const apiElement = await this.page.$(`*:contains("${api.title}")`);
        if (apiElement) {
          await apiElement.click();
          await new Promise(resolve => setTimeout(resolve, 1000));
          
          // Extract detailed information
          const details = await this.page.evaluate(() => {
            return {
              endpoints: document.querySelectorAll('code, pre, .endpoint').length,
              parameters: document.querySelectorAll('.parameter, .param').length,
              examples: document.querySelectorAll('.example, .code-example').length,
              documentation: document.querySelector('.documentation, .api-docs')?.textContent?.trim() || ''
            };
          });
          
          api.details = details;
        }
      } catch (error) {
        console.log(`⚠️ Could not get details for API: ${api.title}`);
      }
    }
    
    this.allAPIs = uniqueAPIs;
  }

  getUniqueAPIs() {
    const uniqueAPIs = [];
    const seenTitles = new Set();
    
    for (const api of this.allAPIs) {
      if (!seenTitles.has(api.title)) {
        seenTitles.add(api.title);
        uniqueAPIs.push(api);
      }
    }
    
    return uniqueAPIs;
  }

  compileResults() {
    const categories = new Set();
    const products = new Set();
    
    this.allAPIs.forEach(api => {
      api.groups.forEach(group => {
        if (group && group !== '+ 0' && group.trim() !== '') {
          categories.add(group);
        }
      });
      api.availableIn.forEach(product => {
        if (product && product.trim() !== '') {
          products.add(product);
        }
      });
    });
    
    return {
      timestamp: new Date().toISOString(),
      source: 'https://api.totvs.com.br/referencelist',
      totalAPIs: this.allAPIs.length,
      categories: Array.from(categories),
      products: Array.from(products),
      apis: this.allAPIs
    };
  }

  async saveResults(results) {
    const outputDir = path.join(__dirname, 'crawled-data');
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }

    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    
    // Save comprehensive results
    const filename = `totvs-advanced-api-data-${timestamp}.json`;
    const filepath = path.join(outputDir, filename);
    fs.writeFileSync(filepath, JSON.stringify(results, null, 2));
    console.log(`💾 Advanced results saved to: ${filepath}`);

    // Save categorized APIs
    await this.saveCategorizedAPIs(results, outputDir, timestamp);
    
    // Save readable summary
    await this.saveReadableSummary(results, outputDir, timestamp);
    
    return { filepath, results };
  }

  async saveCategorizedAPIs(data, outputDir, timestamp) {
    console.log('📁 Saving categorized APIs...');
    
    const categorizedAPIs = {};
    
    data.apis.forEach(api => {
      api.groups.forEach(group => {
        if (group && group !== '+ 0' && group.trim() !== '') {
          if (!categorizedAPIs[group]) {
            categorizedAPIs[group] = [];
          }
          categorizedAPIs[group].push(api);
        }
      });
    });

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
    const summaryFilename = `totvs-advanced-api-summary-${timestamp}.txt`;
    const summaryFilepath = path.join(outputDir, summaryFilename);
    
    let summary = 'TOTVS Advanced API Crawl Summary\n';
    summary += '==================================\n\n';
    
    summary += `Total APIs Found: ${data.apis.length}\n`;
    summary += `Total Categories: ${data.categories.length}\n`;
    summary += `Total Products: ${data.products.length}\n`;
    summary += `Source: ${data.source}\n`;
    summary += `Timestamp: ${data.timestamp}\n\n`;
    
    summary += 'CATEGORIES:\n';
    data.categories.forEach((cat, index) => {
      summary += `${index + 1}. ${cat}\n`;
    });
    
    summary += '\nPRODUCTS:\n';
    data.products.forEach((prod, index) => {
      summary += `${index + 1}. ${prod}\n`;
    });
    
    summary += '\nALL APIs:\n';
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
    console.log(`📄 Advanced summary saved: ${summaryFilename}`);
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
      const results = await this.crawlAllAPIs();
      const files = await this.saveResults(results);
      console.log('🎉 Advanced crawling completed successfully!');
      return { success: true, files, data: results };
    } catch (error) {
      console.error('💥 Advanced crawling failed:', error);
      return { success: false, error: error.message };
    } finally {
      await this.close();
    }
  }
}

// Run the crawler if this file is executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  const crawler = new AdvancedTOTVSCrawler();
  crawler.run().then(result => {
    if (result.success) {
      console.log('\n✅ Advanced crawling completed successfully!');
      console.log('📁 Check the crawled-data directory for results');
    } else {
      console.log('\n❌ Advanced crawling failed:', result.error);
      process.exit(1);
    }
  });
}

export default AdvancedTOTVSCrawler;

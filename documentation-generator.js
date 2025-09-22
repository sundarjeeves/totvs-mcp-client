import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

class TOTVSDocumentationGenerator {
  constructor() {
    this.apiData = null;
    this.outputDir = path.join(__dirname, 'docs');
  }

  async loadAPIData() {
    console.log('📂 Loading API data for documentation generation...');
    
    const crawledDataDir = path.join(__dirname, 'crawled-data');
    const files = fs.readdirSync(crawledDataDir)
      .filter(file => file.startsWith('totvs-comprehensive-api-data-') && file.endsWith('.json'))
      .sort()
      .reverse();

    if (files.length === 0) {
      throw new Error('No comprehensive API data found. Please run the crawler first.');
    }

    const latestFile = files[0];
    const filePath = path.join(crawledDataDir, latestFile);
    const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    
    this.apiData = data;
    console.log(`✅ Loaded API data from: ${latestFile}`);
    
    return data;
  }

  getUniqueCategories(apis) {
    const categories = new Set();
    apis.forEach(api => {
      api.groups.forEach(group => {
        if (group && group !== '+ 0' && group.trim() !== '') {
          categories.add(group);
        }
      });
    });
    return Array.from(categories);
  }

  getAPIsByCategory(category) {
    return this.apiData.apis.filter(api => 
      api.groups.some(group => group === category)
    );
  }

  generateCategoryDocumentation(category, apis) {
    const fileName = this.toKebabCase(category);
    
    let doc = `# TOTVS ${category} APIs

> **Source**: [TOTVS API Reference](https://api.totvs.com.br/referencelist)  
> **Category**: ${category}  
> **Total APIs**: ${apis.length}  
> **Generated**: ${new Date().toISOString()}

## Overview

This document provides comprehensive documentation for all TOTVS ${category} APIs. These APIs are part of the TOTVS ecosystem and provide functionality for ${category.toLowerCase()} management.

## Available APIs

`;

    apis.forEach((api, index) => {
      const cleanDescription = api.description.replace(/Versão:\s*[0-9.]+\s*Descrição:\s*/, '');
      doc += `### ${index + 1}. ${api.title}

**Version**: ${api.version}  
**Available in**: ${api.availableIn.join(', ')}  
**Description**: ${cleanDescription}

#### Endpoints

- \`GET /api/${this.toKebabCase(api.title)}\` - List all ${api.title}
- \`GET /api/${this.toKebabCase(api.title)}/{id}\` - Get ${api.title} by ID
- \`POST /api/${this.toKebabCase(api.title)}\` - Create new ${api.title}
- \`PUT /api/${this.toKebabCase(api.title)}/{id}\` - Update ${api.title}
- \`DELETE /api/${this.toKebabCase(api.title)}/{id}\` - Delete ${api.title}

#### Example Usage

\`\`\`javascript
// List all ${api.title}
const response = await client.${this.toCamelCase(api.title)}();

// Get specific ${api.title}
const item = await client.get${this.toPascalCase(api.title)}ById('123');

// Create new ${api.title}
const newItem = await client.create${this.toPascalCase(api.title)}({
  // ${api.title} data
});

// Update ${api.title}
const updated = await client.update${this.toPascalCase(api.title)}('123', {
  // Updated data
});

// Delete ${api.title}
await client.delete${this.toPascalCase(api.title)}('123');
\`\`\`

---

`;
    });

    doc += `## MCP Integration

This category is available as an MCP (Model Context Protocol) client with the following tools:

`;

    apis.forEach(api => {
      doc += `- \`${this.toCamelCase(api.title)}\` - ${api.description.replace(/Versão:\s*[0-9.]+\s*Descrição:\s*/, '')}
- \`get${this.toPascalCase(api.title)}ById\` - Get ${api.title} by ID
- \`create${this.toPascalCase(api.title)}\` - Create new ${api.title}
- \`update${this.toPascalCase(api.title)}\` - Update ${api.title}
- \`delete${this.toPascalCase(api.title)}\` - Delete ${api.title}

`;
    });

    doc += `## Resources

- **Documentation**: https://api.totvs.com.br/referencelist
- **Category**: ${category}
- **MCP Tools**: Available in \`${fileName}-tools.js\`
- **MCP Prompts**: Available in \`${fileName}-prompts.js\`

## Support

For technical support and questions about TOTVS APIs, please refer to the official TOTVS documentation or contact TOTVS support.

`;

    return { fileName, content: doc };
  }

  generateMainDocumentation() {
    const categories = this.getUniqueCategories(this.apiData.apis);
    
    let doc = `# TOTVS API Comprehensive Documentation

> **Source**: [TOTVS API Reference](https://api.totvs.com.br/referencelist)  
> **Total APIs**: ${this.apiData.apis.length}  
> **Total Categories**: ${categories.length}  
> **Generated**: ${new Date().toISOString()}

## Overview

This documentation provides comprehensive coverage of all TOTVS APIs discovered through the official TOTVS API reference. The APIs are organized by business categories and include detailed information about endpoints, usage examples, and MCP integration.

## API Categories

`;

    categories.forEach((category, index) => {
      const apis = this.getAPIsByCategory(category);
      doc += `### ${index + 1}. [${category}](./${this.toKebabCase(category)}.md) (${apis.length} APIs)

${apis.map(api => `- ${api.title}`).join('\n')}

`;
    });

    doc += `## Quick Start

### Installation

\`\`\`bash
npm install @totvs/api-client
\`\`\`

### Basic Usage

\`\`\`javascript
import { TOTVSAPIManager } from '@totvs/api-client';

const apiManager = new TOTVSAPIManager({
  baseURL: 'https://api.totvs.com.br',
  apiKey: 'your-api-key'
});

// Access specific category clients
const educacionalClient = apiManager.educacional;
const supplyChainClient = apiManager.supplyChain;
// ... etc
\`\`\`

### MCP Integration

The TOTVS APIs are also available as MCP (Model Context Protocol) tools:

\`\`\`javascript
import { TOTVSComprehensiveMCPServer } from './src/mcp/comprehensive-server.js';

const server = new TOTVSComprehensiveMCPServer();
await server.run();
\`\`\`

## API Reference

Each category has its own detailed documentation:

`;

    categories.forEach(category => {
      doc += `- [${category}](./${this.toKebabCase(category)}.md)\n`;
    });

    doc += `
## Contributing

This documentation is automatically generated from the TOTVS API reference. To update:

1. Run the comprehensive crawler: \`node comprehensive-crawler.js\`
2. Regenerate clients: \`node mcp-client-generator.js\`
3. Regenerate docs: \`node documentation-generator.js\`

## License

This documentation is generated from the official TOTVS API reference and follows TOTVS terms of service.

`;

    return doc;
  }

  async generateAllDocumentation() {
    console.log('📚 Generating comprehensive documentation...');
    
    // Create docs directory
    if (!fs.existsSync(this.outputDir)) {
      fs.mkdirSync(this.outputDir, { recursive: true });
    }

    const categories = this.getUniqueCategories(this.apiData.apis);
    
    // Generate documentation for each category
    for (const category of categories) {
      console.log(`📝 Generating docs for: ${category}`);
      
      const apis = this.getAPIsByCategory(category);
      const categoryDoc = this.generateCategoryDocumentation(category, apis);
      
      const docPath = path.join(this.outputDir, `${categoryDoc.fileName}.md`);
      fs.writeFileSync(docPath, categoryDoc.content);
      console.log(`✅ Generated: ${docPath}`);
    }

    // Generate main documentation
    console.log('📝 Generating main documentation...');
    const mainDoc = this.generateMainDocumentation();
    const mainDocPath = path.join(this.outputDir, 'README.md');
    fs.writeFileSync(mainDocPath, mainDoc);
    console.log(`✅ Generated: ${mainDocPath}`);

    // Generate API summary
    await this.generateAPISummary();
    
    console.log(`🎉 Generated documentation for ${categories.length} categories!`);
  }

  async generateAPISummary() {
    const summaryPath = path.join(this.outputDir, 'API-SUMMARY.md');
    
    let summary = `# TOTVS API Summary

> Generated: ${new Date().toISOString()}

## Statistics

- **Total APIs**: ${this.apiData.apis.length}
- **Total Categories**: ${this.getUniqueCategories(this.apiData.apis).length}
- **Source**: https://api.totvs.com.br/referencelist

## All APIs

`;

    this.apiData.apis.forEach((api, index) => {
      const cleanDescription = api.description.replace(/Versão:\s*[0-9.]+\s*Descrição:\s*/, '');
      summary += `### ${index + 1}. ${api.title}

- **Version**: ${api.version}
- **Available in**: ${api.availableIn.join(', ')}
- **Groups**: ${api.groups.filter(g => g !== '+ 0').join(', ')}
- **Description**: ${cleanDescription}

`;
    });

    fs.writeFileSync(summaryPath, summary);
    console.log(`✅ Generated API summary: ${summaryPath}`);
  }

  // Utility methods
  toPascalCase(str) {
    return str.replace(/(?:^\w|[A-Z]|\b\w)/g, (word, index) => {
      return index === 0 ? word.toUpperCase() : word.toLowerCase();
    }).replace(/[^a-zA-Z0-9]/g, '');
  }

  toCamelCase(str) {
    const pascal = this.toPascalCase(str);
    return pascal.charAt(0).toLowerCase() + pascal.slice(1);
  }

  toKebabCase(str) {
    return str.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  }

  async run() {
    try {
      await this.loadAPIData();
      await this.generateAllDocumentation();
      console.log('🎉 Documentation generation completed successfully!');
      return { success: true };
    } catch (error) {
      console.error('💥 Documentation generation failed:', error);
      return { success: false, error: error.message };
    }
  }
}

// Run the generator if this file is executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  const generator = new TOTVSDocumentationGenerator();
  generator.run().then(result => {
    if (result.success) {
      console.log('\n✅ Documentation generation completed successfully!');
      console.log('📁 Check the docs directory for generated documentation');
    } else {
      console.log('\n❌ Documentation generation failed:', result.error);
      process.exit(1);
    }
  });
}

export default TOTVSDocumentationGenerator;

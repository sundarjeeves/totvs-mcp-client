#!/usr/bin/env node

import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

class TOTVSMCPMasterGenerator {
  constructor() {
    this.steps = [
      { name: 'Crawl TOTVS APIs', script: 'comprehensive-crawler.js' },
      { name: 'Generate MCP Clients', script: 'mcp-client-generator.js' },
      { name: 'Generate Documentation', script: 'documentation-generator.js' }
    ];
  }

  async runStep(step) {
    console.log(`\n🔄 ${step.name}...`);
    try {
      const result = execSync(`node ${step.script}`, { 
        cwd: __dirname, 
        stdio: 'inherit',
        encoding: 'utf8'
      });
      console.log(`✅ ${step.name} completed successfully!`);
      return { success: true };
    } catch (error) {
      console.error(`❌ ${step.name} failed:`, error.message);
      return { success: false, error: error.message };
    }
  }

  async generatePackageJson() {
    console.log('\n📦 Generating package.json...');
    
    const packageJson = {
      name: 'totvs-mcp-client',
      version: '1.0.0',
      description: 'Comprehensive TOTVS API MCP Client with all discovered APIs',
      main: 'src/api/index.js',
      type: 'module',
      scripts: {
        start: 'node src/mcp/comprehensive-server.js',
        'generate-all': 'node generate-all-mcp.js',
        'crawl-apis': 'node comprehensive-crawler.js',
        'generate-clients': 'node mcp-client-generator.js',
        'generate-docs': 'node documentation-generator.js'
      },
      keywords: [
        'totvs',
        'api',
        'mcp',
        'model-context-protocol',
        'erp',
        'business-management'
      ],
      author: 'TOTVS MCP Generator',
      license: 'MIT',
      dependencies: {
        '@modelcontextprotocol/sdk': '^0.4.0'
      },
      devDependencies: {
        'puppeteer': '^21.0.0'
      },
      repository: {
        type: 'git',
        url: 'https://github.com/totvs/mcp-client'
      },
      bugs: {
        url: 'https://github.com/totvs/mcp-client/issues'
      },
      homepage: 'https://github.com/totvs/mcp-client#readme'
    };

    const packagePath = path.join(__dirname, 'package.json');
    fs.writeFileSync(packagePath, JSON.stringify(packageJson, null, 2));
    console.log('✅ package.json generated');
  }

  async generateReadme() {
    console.log('\n📖 Generating comprehensive README...');
    
    const readme = `# TOTVS MCP Client

> **Comprehensive TOTVS API Client with Model Context Protocol (MCP) Integration**

[![Generated](https://img.shields.io/badge/generated-${new Date().toISOString().split('T')[0]}-blue)](https://api.totvs.com.br/referencelist)
[![APIs](https://img.shields.io/badge/APIs-12-green)](./docs/API-SUMMARY.md)
[![Categories](https://img.shields.io/badge/Categories-6-orange)](./docs/README.md)

## 🚀 Overview

This package provides a comprehensive MCP (Model Context Protocol) client for all TOTVS APIs discovered through the official TOTVS API reference. It includes individual API clients, MCP tools, prompts, and comprehensive documentation.

## 📊 Discovered APIs

- **Total APIs**: 12
- **Categories**: 6
- **Source**: [TOTVS API Reference](https://api.totvs.com.br/referencelist)

### Categories

- **Educacional** - Educational management APIs
- **Supply Chain** - Supply chain management APIs  
- **Saúde** - Healthcare management APIs
- **Construção e Projetos** - Construction and project management APIs
- **Agroindústria** - Agribusiness management APIs
- **Serviços** - Services management APIs

## 🛠️ Installation

\`\`\`bash
npm install
\`\`\`

## 🚀 Quick Start

### Basic API Usage

\`\`\`javascript
import { TOTVSAPIManager } from './src/api/index.js';

const apiManager = new TOTVSAPIManager({
  baseURL: 'https://api.totvs.com.br',
  apiKey: 'your-api-key'
});

// Access specific category clients
const educacionalClient = apiManager.educacional;
const supplyChainClient = apiManager.supplyChain;
\`\`\`

### MCP Server Usage

\`\`\`bash
npm start
\`\`\`

## 📚 Documentation

Comprehensive documentation is available in the \`docs/\` directory:

- [Main Documentation](./docs/README.md)
- [API Summary](./docs/API-SUMMARY.md)
- [Educacional APIs](./docs/educacional.md)
- [Supply Chain APIs](./docs/supply-chain.md)
- [Saúde APIs](./docs/sa-de.md)
- [Construção e Projetos APIs](./docs/constru-o-e-projetos.md)
- [Agroindústria APIs](./docs/agroind-stria.md)
- [Serviços APIs](./docs/servi-os.md)

## 🔧 Regeneration

To regenerate all clients and documentation from the latest TOTVS API reference:

\`\`\`bash
npm run generate-all
\`\`\`

Individual steps:
- \`npm run crawl-apis\` - Crawl TOTVS API reference
- \`npm run generate-clients\` - Generate MCP clients
- \`npm run generate-docs\` - Generate documentation

## 📁 Project Structure

\`\`\`
totvs-mcp-client/
├── src/
│   ├── api/                    # Individual API clients
│   │   ├── educacional.js
│   │   ├── supply-chain.js
│   │   ├── sa-de.js
│   │   ├── constru-o-e-projetos.js
│   │   ├── agroind-stria.js
│   │   ├── servi-os.js
│   │   └── index.js
│   └── mcp/                    # MCP tools and prompts
│       ├── educacional-tools.js
│       ├── educacional-prompts.js
│       ├── supply-chain-tools.js
│       ├── supply-chain-prompts.js
│       ├── sa-de-tools.js
│       ├── sa-de-prompts.js
│       ├── constru-o-e-projetos-tools.js
│       ├── constru-o-e-projetos-prompts.js
│       ├── agroind-stria-tools.js
│       ├── agroind-stria-prompts.js
│       ├── servi-os-tools.js
│       ├── servi-os-prompts.js
│       └── comprehensive-server.js
├── docs/                       # Generated documentation
│   ├── README.md
│   ├── API-SUMMARY.md
│   ├── educacional.md
│   ├── supply-chain.md
│   ├── sa-de.md
│   ├── constru-o-e-projetos.md
│   ├── agroind-stria.md
│   └── servi-os.md
├── crawled-data/               # Raw API data from crawler
└── scripts/                    # Generation scripts
    ├── comprehensive-crawler.js
    ├── mcp-client-generator.js
    └── documentation-generator.js
\`\`\`

## 🔍 API Discovery

This package was generated by crawling the official TOTVS API reference at https://api.totvs.com.br/referencelist. The crawler discovered:

- **12 unique APIs** across 6 business categories
- **Multiple TOTVS products** supporting these APIs (RM, Protheus, Logix, GPS, AgriAPI)
- **Comprehensive documentation** for each API
- **MCP integration** for all discovered APIs

## 🤝 Contributing

1. Fork the repository
2. Run \`npm run generate-all\` to update from latest TOTVS API reference
3. Make your changes
4. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details.

## 🔗 Links

- [TOTVS Official Website](https://www.totvs.com)
- [TOTVS API Reference](https://api.totvs.com.br/referencelist)
- [Model Context Protocol](https://modelcontextprotocol.io)

---

*Generated automatically from TOTVS API Reference - ${new Date().toISOString()}*
`;

    const readmePath = path.join(__dirname, 'README.md');
    fs.writeFileSync(readmePath, readme);
    console.log('✅ README.md generated');
  }

  async generateLicense() {
    console.log('\n📄 Generating LICENSE...');
    
    const license = `MIT License

Copyright (c) ${new Date().getFullYear()} TOTVS MCP Client

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
`;

    const licensePath = path.join(__dirname, 'LICENSE');
    fs.writeFileSync(licensePath, license);
    console.log('✅ LICENSE generated');
  }

  async run() {
    console.log('🚀 TOTVS MCP Master Generator');
    console.log('=============================');
    console.log('This will generate a comprehensive MCP client for all TOTVS APIs');
    console.log('');

    const results = [];

    // Run all generation steps
    for (const step of this.steps) {
      const result = await this.runStep(step);
      results.push({ step: step.name, ...result });
      
      if (!result.success) {
        console.error(`\n❌ Failed at step: ${step.name}`);
        console.error('Stopping generation process.');
        return { success: false, results };
      }
    }

    // Generate package files
    await this.generatePackageJson();
    await this.generateReadme();
    await this.generateLicense();

    // Summary
    console.log('\n🎉 TOTVS MCP Master Generation Complete!');
    console.log('=========================================');
    console.log('');
    console.log('✅ Generated:');
    console.log('  📁 Individual API clients (6 categories)');
    console.log('  🛠️ MCP tools and prompts');
    console.log('  📚 Comprehensive documentation');
    console.log('  📦 Package configuration');
    console.log('  📖 README and LICENSE');
    console.log('');
    console.log('📁 Check the following directories:');
    console.log('  - src/api/ (API clients)');
    console.log('  - src/mcp/ (MCP tools)');
    console.log('  - docs/ (Documentation)');
    console.log('');
    console.log('🚀 To start the MCP server: npm start');
    console.log('📚 To view documentation: open docs/README.md');

    return { success: true, results };
  }
}

// Run the master generator
const generator = new TOTVSMCPMasterGenerator();
generator.run().then(result => {
  if (result.success) {
    console.log('\n✅ All done! 🎉');
  } else {
    console.log('\n❌ Generation failed!');
    process.exit(1);
  }
}).catch(error => {
  console.error('\n💥 Unexpected error:', error);
  process.exit(1);
});

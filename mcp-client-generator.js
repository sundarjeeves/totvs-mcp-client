import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

class TOTVSMCPClientGenerator {
  constructor() {
    this.apiData = null;
    this.outputDir = path.join(__dirname, 'src', 'api');
    this.mcpDir = path.join(__dirname, 'src', 'mcp');
  }

  async loadAPIData() {
    console.log('📂 Loading API data...');
    
    // Find the most recent comprehensive API data file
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
    console.log(`📊 Found ${data.apis.length} APIs across ${this.getUniqueCategories(data.apis).length} categories`);
    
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

  generateAPIClient(category, apis) {
    const className = this.toPascalCase(category);
    const fileName = this.toKebabCase(category);
    
    let clientCode = `export class TOTVS${className}Client {
  constructor(apiClient) {
    this.apiClient = apiClient;
  }

  // ========================================
  // TOTVS ${category.toUpperCase()} APIs
  // Based on TOTVS API Reference: https://api.totvs.com.br/referencelist
  // Category: ${category}
  // ========================================

`;

    // Generate methods for each API
    apis.forEach((api, index) => {
      const methodName = this.toCamelCase(api.title);
      const cleanDescription = api.description.replace(/Versão:\s*[0-9.]+\s*Descrição:\s*/, '');
      
      clientCode += `  /**
   * ${api.title}
   * ${cleanDescription}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ')}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('/api/${this.toKebabCase(api.title)}', params);
  }

  /**
   * Get ${api.title} by ID
   * @param {string} id - ${api.title} ID
   * @returns {Promise} API response
   */
  async get${this.toPascalCase(api.title)}ById(id) {
    return await this.apiClient.get(\`/api/${this.toKebabCase(api.title)}/\${id}\`);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - ${api.title} data
   * @returns {Promise} API response
   */
  async create${this.toPascalCase(api.title)}(data) {
    return await this.apiClient.post('/api/${this.toKebabCase(api.title)}', data);
  }

  /**
   * Update ${api.title}
   * @param {string} id - ${api.title} ID
   * @param {Object} data - Updated ${api.title} data
   * @returns {Promise} API response
   */
  async update${this.toPascalCase(api.title)}(id, data) {
    return await this.apiClient.put(\`/api/${this.toKebabCase(api.title)}/\${id}\`, data);
  }

  /**
   * Delete ${api.title}
   * @param {string} id - ${api.title} ID
   * @returns {Promise} API response
   */
  async delete${this.toPascalCase(api.title)}(id) {
    return await this.apiClient.delete(\`/api/${this.toKebabCase(api.title)}/\${id}\`);
  }

`;
    });

    clientCode += `}`;
    return { className, fileName, code: clientCode };
  }

  generateMCPTools(category, apis) {
    const className = this.toPascalCase(category);
    const fileName = this.toKebabCase(category);
    
    let toolsCode = `// TOTVS ${category} MCP Tools
// Generated from TOTVS API Reference: https://api.totvs.com.br/referencelist

export const ${this.toCamelCase(category)}Tools = [
`;

    apis.forEach((api, index) => {
      const methodName = this.toCamelCase(api.title);
      const cleanDescription = api.description.replace(/Versão:\s*[0-9.]+\s*Descrição:\s*/, '');
      
      toolsCode += `  {
    name: '${methodName}',
    description: '${cleanDescription}',
    parameters: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for ${api.title}',
          properties: {
            page: { type: 'number', description: 'Page number' },
            limit: { type: 'number', description: 'Number of items per page' },
            search: { type: 'string', description: 'Search term' }
          }
        }
      }
    }
  },
  {
    name: 'get${this.toPascalCase(api.title)}ById',
    description: 'Get ${api.title} by ID',
    parameters: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: '${api.title} ID'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'create${this.toPascalCase(api.title)}',
    description: 'Create new ${api.title}',
    parameters: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: '${api.title} data to create'
        }
      },
      required: ['data']
    }
  },
  {
    name: 'update${this.toPascalCase(api.title)}',
    description: 'Update ${api.title}',
    parameters: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: '${api.title} ID'
        },
        data: {
          type: 'object',
          description: 'Updated ${api.title} data'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'delete${this.toPascalCase(api.title)}',
    description: 'Delete ${api.title}',
    parameters: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: '${api.title} ID'
        }
      },
      required: ['id']
    }
  }${index < apis.length - 1 ? ',' : ''}
`;
    });

    toolsCode += `];`;
    return { fileName, code: toolsCode };
  }

  generateMCPPrompts(category, apis) {
    const className = this.toPascalCase(category);
    const fileName = this.toKebabCase(category);
    
    let promptsCode = `// TOTVS ${category} MCP Prompts
// Generated from TOTVS API Reference: https://api.totvs.com.br/referencelist

export const ${this.toCamelCase(category)}Prompts = {
  system: \`You are a TOTVS ${category} API specialist. You help users interact with TOTVS ${category} APIs.

Available APIs:
${apis.map(api => `- ${api.title}: ${api.description.replace(/Versão:\s*[0-9.]+\s*Descrição:\s*/, '')}`).join('\n')}

Always provide helpful, accurate information about TOTVS ${category} APIs and guide users through proper usage.\`,

  user: {
    list: \`List all available ${category} APIs and their descriptions\`,
    help: \`How do I use the TOTVS ${category} APIs?\`,
    example: \`Show me an example of using the ${apis[0]?.title || 'API'} endpoint\`
  }
};

export const ${this.toCamelCase(category)}Resources = {
  documentation: 'https://api.totvs.com.br/referencelist',
  category: '${category}',
  apis: ${JSON.stringify(apis, null, 2)}
};
`;

    return { fileName, code: promptsCode };
  }

  async generateAllClients() {
    console.log('🏗️ Generating MCP clients for all categories...');
    
    const categories = this.getUniqueCategories(this.apiData.apis);
    
    for (const category of categories) {
      console.log(`📝 Generating client for: ${category}`);
      
      const apis = this.getAPIsByCategory(category);
      
      // Generate API client
      const client = this.generateAPIClient(category, apis);
      const clientPath = path.join(this.outputDir, `${client.fileName}.js`);
      fs.writeFileSync(clientPath, client.code);
      console.log(`✅ Generated API client: ${clientPath}`);
      
      // Generate MCP tools
      const tools = this.generateMCPTools(category, apis);
      const toolsPath = path.join(this.mcpDir, `${tools.fileName}-tools.js`);
      fs.writeFileSync(toolsPath, tools.code);
      console.log(`✅ Generated MCP tools: ${toolsPath}`);
      
      // Generate MCP prompts
      const prompts = this.generateMCPPrompts(category, apis);
      const promptsPath = path.join(this.mcpDir, `${prompts.fileName}-prompts.js`);
      fs.writeFileSync(promptsPath, prompts.code);
      console.log(`✅ Generated MCP prompts: ${promptsPath}`);
    }
    
    // Generate main index file
    await this.generateMainIndex(categories);
    
    console.log(`🎉 Generated MCP clients for ${categories.length} categories!`);
  }

  async generateMainIndex(categories) {
    console.log('📝 Generating main index file...');
    
    let indexCode = `// TOTVS API MCP Clients
// Generated from TOTVS API Reference: https://api.totvs.com.br/referencelist

`;

    // Import all API clients
    categories.forEach(category => {
      const fileName = this.toKebabCase(category);
      const className = this.toPascalCase(category);
      indexCode += `import { TOTVS${className}Client } from './api/${fileName}.js';\n`;
    });

    indexCode += `\nexport class TOTVSAPIManager {
  constructor(apiClient) {
    this.apiClient = apiClient;
`;

    // Initialize all clients
    categories.forEach(category => {
      const className = this.toPascalCase(category);
      const propertyName = this.toCamelCase(category);
      indexCode += `    this.${propertyName} = new TOTVS${className}Client(apiClient);\n`;
    });

    indexCode += `  }
}

// Export individual clients
`;

    categories.forEach(category => {
      const className = this.toPascalCase(category);
      indexCode += `export { TOTVS${className}Client } from './api/${this.toKebabCase(category)}.js';\n`;
    });

    const indexPath = path.join(this.outputDir, 'index.js');
    fs.writeFileSync(indexPath, indexCode);
    console.log(`✅ Generated main index: ${indexPath}`);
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
      await this.generateAllClients();
      console.log('🎉 MCP client generation completed successfully!');
      return { success: true };
    } catch (error) {
      console.error('💥 MCP client generation failed:', error);
      return { success: false, error: error.message };
    }
  }
}

// Run the generator if this file is executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  const generator = new TOTVSMCPClientGenerator();
  generator.run().then(result => {
    if (result.success) {
      console.log('\n✅ MCP client generation completed successfully!');
      console.log('📁 Check the src/api and src/mcp directories for generated files');
    } else {
      console.log('\n❌ MCP client generation failed:', result.error);
      process.exit(1);
    }
  });
}

export default TOTVSMCPClientGenerator;

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

class ComprehensiveMCPGenerator {
  constructor() {
    this.apiData = null;
    this.categories = new Map();
    this.products = new Map();
  }

  async loadAPIData() {
    console.log('📊 Loading comprehensive API data...');
    
    // Find the most recent advanced API data file
    const dataDir = path.join(__dirname, 'crawled-data');
    const files = fs.readdirSync(dataDir);
    const advancedFiles = files.filter(f => f.startsWith('totvs-advanced-api-data-'));
    
    if (advancedFiles.length === 0) {
      throw new Error('No advanced API data found. Please run the advanced crawler first.');
    }
    
    // Get the most recent file
    const latestFile = advancedFiles.sort().pop();
    const filePath = path.join(dataDir, latestFile);
    
    console.log(`📁 Loading data from: ${latestFile}`);
    this.apiData = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    
    console.log(`✅ Loaded ${this.apiData.apis.length} APIs from ${this.apiData.categories.length} categories`);
    return this.apiData;
  }

  async categorizeAPIs() {
    console.log('📂 Categorizing APIs...');
    
    // Group APIs by their primary category/group
    this.apiData.apis.forEach(api => {
      // Clean up and normalize the API data
      const cleanAPI = this.cleanAPIData(api);
      
      // Determine primary category
      let primaryCategory = 'Geral'; // Default category
      
      if (cleanAPI.groups && cleanAPI.groups.length > 0) {
        // Use the first non-empty group as primary category
        const validGroups = cleanAPI.groups.filter(g => g && g.trim() !== '' && g !== '+ 0');
        if (validGroups.length > 0) {
          primaryCategory = validGroups[0];
        }
      } else if (cleanAPI.availableIn && cleanAPI.availableIn.length > 0) {
        // If no groups, use the first available product as category
        const validProducts = cleanAPI.availableIn.filter(p => p && p.trim() !== '');
        if (validProducts.length > 0) {
          primaryCategory = validProducts[0];
        }
      }
      
      // Normalize category name
      primaryCategory = this.normalizeCategoryName(primaryCategory);
      
      if (!this.categories.has(primaryCategory)) {
        this.categories.set(primaryCategory, []);
      }
      
      this.categories.get(primaryCategory).push(cleanAPI);
    });
    
    console.log(`📊 Categorized into ${this.categories.size} categories:`);
    for (const [category, apis] of this.categories) {
      console.log(`   ${category}: ${apis.length} APIs`);
    }
  }

  cleanAPIData(api) {
    return {
      id: api.id || `api-${Math.random().toString(36).substr(2, 9)}`,
      title: this.cleanTitle(api.title),
      description: this.cleanDescription(api.description),
      version: api.version || '1.000',
      availableIn: this.cleanArray(api.availableIn),
      groups: this.cleanArray(api.groups),
      context: api.context || '',
      contextType: api.contextType || '',
      fullText: api.fullText || '',
      details: api.details || {}
    };
  }

  cleanTitle(title) {
    if (!title) return 'Untitled API';
    
    // Remove version info and extra text
    let clean = title.replace(/Versão:\s*[0-9.]+/g, '').trim();
    clean = clean.replace(/Descrição:.*$/g, '').trim();
    clean = clean.replace(/Disponível em:.*$/g, '').trim();
    clean = clean.replace(/Agrupadores:.*$/g, '').trim();
    
    // If title is too long or contains too much info, extract the first meaningful part
    if (clean.length > 100) {
      const parts = clean.split(/[,\s]+/);
      clean = parts[0] || 'API';
    }
    
    return clean || 'Untitled API';
  }

  cleanDescription(description) {
    if (!description) return '';
    
    // Clean up description text
    let clean = description.replace(/Versão:\s*[0-9.]+/g, '').trim();
    clean = clean.replace(/Disponível em:.*$/g, '').trim();
    clean = clean.replace(/Agrupadores:.*$/g, '').trim();
    
    return clean || '';
  }

  cleanArray(arr) {
    if (!Array.isArray(arr)) return [];
    return arr.filter(item => item && item.trim() !== '' && item !== '+ 0').map(item => item.trim());
  }

  normalizeCategoryName(category) {
    if (!category) return 'Geral';
    
    // Map common variations to standard names
    const categoryMap = {
      'Saúde': 'Saude',
      'Serviços': 'Servicos',
      'Distribuição e Logística': 'DistribuicaoLogistica',
      'Gestão de Frete Embarcador': 'GestaoFreteEmbarcador',
      'Construção e Projetos': 'ConstrucaoProjetos',
      'Recursos Humanos': 'RecursosHumanos',
      'Hospitais e Clínicas': 'HospitaisClinicas',
      'Central de Obrigacoes - DIOPS': 'CentralObrigacoesDIOPS',
      'Central de Obrigacoes - SIB': 'CentralObrigacoesSIB',
      'Central de Obrigacoes - DMED': 'CentralObrigacoesDMED',
      'Central de Obrigacoes - Monitoramento': 'CentralObrigacoesMonitoramento'
    };
    
    return categoryMap[category] || category.replace(/[^a-zA-Z0-9]/g, '');
  }

  async generateAPIClients() {
    console.log('🔧 Generating API clients...');
    
    for (const [categoryName, apis] of this.categories) {
      await this.generateCategoryClient(categoryName, apis);
    }
    
    // Generate main index file
    await this.generateMainIndex();
  }

  async generateCategoryClient(categoryName, apis) {
    console.log(`📝 Generating client for category: ${categoryName} (${apis.length} APIs)`);
    
    const className = `TOTVS${categoryName}Client`;
    const fileName = `${categoryName.toLowerCase()}.js`;
    const filePath = path.join(__dirname, 'src', 'api', fileName);
    
    let clientCode = `/**
 * TOTVS ${categoryName} API Client
 * 
 * This client provides access to ${apis.length} TOTVS APIs in the ${categoryName} category.
 * Generated from official TOTVS API Reference: https://api.totvs.com.br/referencelist
 * 
 * @class ${className}
 */

export class ${className} {
  constructor(apiClient) {
    this.apiClient = apiClient;
  }

  // ========================================
  // TOTVS ${categoryName.toUpperCase()} APIs
  // Based on TOTVS API Reference: https://api.totvs.com.br/referencelist
  // Category: ${categoryName}
  // Total APIs: ${apis.length}
  // ========================================

`;

    // Generate methods for each API
    apis.forEach((api, index) => {
      const methodName = this.generateMethodName(api.title);
      const endpoint = this.generateEndpoint(api.title);
      
      clientCode += `  /**
   * \${api.title}
   * \${api.description || 'API endpoint for ' + api.title}
   * Version: \${api.version}
   * Available in: \${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: \${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async \${methodName}(params = {}) {
    return await this.apiClient.get('\${endpoint}', params);
  }

  /**
   * Create new \${api.title}
   * @param {Object} data - Data for the new \${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create\${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('\${endpoint}', data);
  }

  /**
   * Update \${api.title}
   * @param {string|number} id - ID of the \${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update\${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('\${endpoint}/\${id}', data);
  }

  /**
   * Delete \${api.title}
   * @param {string|number} id - ID of the \${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete\${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('\${endpoint}/\${id}');
  }

`;
    });

    clientCode += `  // ========================================
  // UTILITY METHODS
  // ========================================

  /**
   * Get all available APIs in this category
   * @returns {Array} List of available APIs
   */
  getAvailableAPIs() {
    return [
${apis.map(api => `      { title: '${api.title}', version: '${api.version}', availableIn: [${api.availableIn.map(p => `'${p}'`).join(', ')}] }`).join(',\n')}
    ];
  }

  /**
   * Get API information by title
   * @param {string} title - API title
   * @returns {Object|null} API information
   */
  getAPIInfo(title) {
    return this.getAvailableAPIs().find(api => api.title === title) || null;
  }
}
`;

    // Ensure directory exists
    const apiDir = path.join(__dirname, 'src', 'api');
    if (!fs.existsSync(apiDir)) {
      fs.mkdirSync(apiDir, { recursive: true });
    }

    fs.writeFileSync(filePath, clientCode);
    console.log(`✅ Generated: ${fileName}`);
  }

  generateMethodName(title) {
    // Convert title to camelCase method name
    let method = title
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, '')
      .replace(/\s+/g, ' ')
      .trim()
      .split(' ')
      .map((word, index) => index === 0 ? word : word.charAt(0).toUpperCase() + word.slice(1))
      .join('');
    
    // Ensure it starts with a letter
    if (!/^[a-zA-Z]/.test(method)) {
      method = 'api' + method;
    }
    
    // Limit length
    if (method.length > 50) {
      method = method.substring(0, 50);
    }
    
    return method || 'apiEndpoint';
  }

  generateEndpoint(title) {
    // Convert title to URL-friendly endpoint
    let endpoint = title
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, '')
      .replace(/\s+/g, '-')
      .trim();
    
    return `/api/${endpoint}`;
  }

  async generateMainIndex() {
    console.log('📝 Generating main API index...');
    
    const indexPath = path.join(__dirname, 'src', 'api', 'index.js');
    
    let indexCode = `/**
 * TOTVS API Clients Index
 * 
 * This file exports all TOTVS API clients generated from the official API reference.
 * Source: https://api.totvs.com.br/referencelist
 * 
 * Generated: ${new Date().toISOString()}
 * Total Categories: ${this.categories.size}
 * Total APIs: ${this.apiData.apis.length}
 */

`;

    // Add imports
    for (const categoryName of this.categories.keys()) {
      const className = `TOTVS${categoryName}Client`;
      const fileName = `${categoryName.toLowerCase()}.js`;
      indexCode += `import { ${className} } from './${fileName}';\n`;
    }

    indexCode += `\n// ========================================\n`;
    indexCode += `// API CLIENT EXPORTS\n`;
    indexCode += `// ========================================\n\n`;

    // Add exports
    for (const categoryName of this.categories.keys()) {
      const className = `TOTVS${categoryName}Client`;
      indexCode += `export { ${className} } from './${categoryName.toLowerCase()}.js';\n`;
    }

    indexCode += `\n// ========================================\n`;
    indexCode += `// MAIN API MANAGER\n`;
    indexCode += `// ========================================\n\n`;

    indexCode += `export class TOTVSAPIManager {\n`;
    indexCode += `  constructor(apiClient) {\n`;
    indexCode += `    this.apiClient = apiClient;\n`;
    indexCode += `    \n`;
    
    // Add client instances
    for (const categoryName of this.categories.keys()) {
      const className = `TOTVS${categoryName}Client`;
      const instanceName = `${categoryName.toLowerCase()}Client`;
      indexCode += `    this.${instanceName} = new ${className}(apiClient);\n`;
    }
    
    indexCode += `  }\n`;
    indexCode += `  \n`;
    indexCode += `  // ========================================\n`;
    indexCode += `  // CATEGORY ACCESS METHODS\n`;
    indexCode += `  // ========================================\n`;
    
    // Add category access methods
    for (const categoryName of this.categories.keys()) {
      const className = `TOTVS${categoryName}Client`;
      const instanceName = `${categoryName.toLowerCase()}Client`;
      const methodName = `get${categoryName}Client`;
      indexCode += `  \n`;
      indexCode += `  /**\n`;
      indexCode += `   * Get ${categoryName} API client\n`;
      indexCode += `   * @returns {${className}} ${categoryName} client instance\n`;
      indexCode += `   */\n`;
      indexCode += `  ${methodName}() {\n`;
      indexCode += `    return this.${instanceName};\n`;
      indexCode += `  }\n`;
    }
    
    indexCode += `  \n`;
    indexCode += `  // ========================================\n`;
    indexCode += `  // UTILITY METHODS\n`;
    indexCode += `  // ========================================\n`;
    indexCode += `  \n`;
    indexCode += `  /**\n`;
    indexCode += `   * Get all available categories\n`;
    indexCode += `   * @returns {Array} List of category names\n`;
    indexCode += `   */\n`;
    indexCode += `  getAvailableCategories() {\n`;
    indexCode += `    return [${Array.from(this.categories.keys()).map(cat => `'${cat}'`).join(', ')}];\n`;
    indexCode += `  }\n`;
    indexCode += `  \n`;
    indexCode += `  /**\n`;
    indexCode += `   * Get total API count\n`;
    indexCode += `   * @returns {number} Total number of APIs\n`;
    indexCode += `   */\n`;
    indexCode += `  getTotalAPICount() {\n`;
    indexCode += `    return ${this.apiData.apis.length};\n`;
    indexCode += `  }\n`;
    indexCode += `  \n`;
    indexCode += `  /**\n`;
    indexCode += `   * Get API count by category\n`;
    indexCode += `   * @returns {Object} API counts by category\n`;
    indexCode += `   */\n`;
    indexCode += `  getAPICountsByCategory() {\n`;
    indexCode += `    return {\n`;
    for (const [categoryName, apis] of this.categories) {
      indexCode += `      '${categoryName}': ${apis.length},\n`;
    }
    indexCode += `    };\n`;
    indexCode += `  }\n`;
    indexCode += `}\n`;

    fs.writeFileSync(indexPath, indexCode);
    console.log('✅ Generated main API index');
  }

  async generateMCPTools() {
    console.log('🔧 Generating MCP tools...');
    
    for (const [categoryName, apis] of this.categories) {
      await this.generateCategoryMCPTools(categoryName, apis);
    }
  }

  async generateCategoryMCPTools(categoryName, apis) {
    console.log(`📝 Generating MCP tools for category: ${categoryName}`);
    
    const fileName = `${categoryName.toLowerCase()}-tools.js`;
    const filePath = path.join(__dirname, 'src', 'mcp', fileName);
    
    let toolsCode = `/**
 * MCP Tools for TOTVS ${categoryName} APIs
 * 
 * Generated from official TOTVS API Reference: https://api.totvs.com.br/referencelist
 * Category: ${categoryName}
 * Total APIs: ${apis.length}
 */

export const ${categoryName.toLowerCase()}Tools = [
`;

    // Generate tool definitions for each API
    apis.forEach((api, index) => {
      const methodName = this.generateMethodName(api.title);
      const endpoint = this.generateEndpoint(api.title);
      
      toolsCode += `  {
    name: '${methodName}',
    description: '${api.description || `Access ${api.title} API`}',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}',
    description: 'Create new ${api.title}',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new ${api.title.toLowerCase()}',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}',
    description: 'Update existing ${api.title}',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the ${api.title.toLowerCase()} to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the ${api.title.toLowerCase()}'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}',
    description: 'Delete ${api.title}',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the ${api.title.toLowerCase()} to delete'
        }
      },
      required: ['id']
    }
  }${index < apis.length - 1 ? ',' : ''}
`;
    });

    toolsCode += `];

export const ${categoryName.toLowerCase()}Prompts = {
  system: \`You are a TOTVS ${categoryName} API specialist. You have access to ${apis.length} APIs in the ${categoryName} category.

Available APIs:
${apis.map(api => `- ${api.title} (v${api.version}) - ${api.description || 'No description available'}`).join('\n')}

Use the appropriate API methods to help users interact with TOTVS ${categoryName} systems.\`,
  
  resources: {
    '${categoryName.toLowerCase()}-apis': {
      name: '${categoryName} APIs',
      description: 'Complete list of ${categoryName} APIs available in TOTVS',
      content: ${JSON.stringify(apis, null, 2)}
    }
  }
};
`;

    // Ensure directory exists
    const mcpDir = path.join(__dirname, 'src', 'mcp');
    if (!fs.existsSync(mcpDir)) {
      fs.mkdirSync(mcpDir, { recursive: true });
    }

    fs.writeFileSync(filePath, toolsCode);
    console.log(`✅ Generated MCP tools: ${fileName}`);
  }

  async generateComprehensiveServer() {
    console.log('🔧 Generating comprehensive MCP server...');
    
    const serverPath = path.join(__dirname, 'src', 'mcp', 'comprehensive-server.js');
    
    let serverCode = `/**
 * Comprehensive TOTVS MCP Server
 * 
 * This server provides access to all ${this.apiData.apis.length} TOTVS APIs
 * across ${this.categories.size} categories.
 * 
 * Generated from: https://api.totvs.com.br/referencelist
 * Generated: ${new Date().toISOString()}
 */

import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { CallToolRequestSchema, ListToolsRequestSchema } from '@modelcontextprotocol/sdk/types.js';

// Import all category tools and prompts
`;

    // Add imports for all categories
    for (const categoryName of this.categories.keys()) {
      const toolsName = `${categoryName.toLowerCase()}Tools`;
      const promptsName = `${categoryName.toLowerCase()}Prompts`;
      serverCode += `import { ${toolsName}, ${promptsName} } from './${categoryName.toLowerCase()}-tools.js';\n`;
    }

    serverCode += `
// Combine all tools
const allTools = [
`;

    // Add all tools
    for (const categoryName of this.categories.keys()) {
      const toolsName = `${categoryName.toLowerCase()}Tools`;
      serverCode += `  ...${toolsName},\n`;
    }

    serverCode += `];

// Combine all prompts and resources
const allPrompts = {
`;

    // Add all prompts
    for (const categoryName of this.categories.keys()) {
      const promptsName = `${categoryName.toLowerCase()}Prompts`;
      serverCode += `  ...${promptsName},\n`;
    }

    serverCode += `};

const server = new Server(
  {
    name: 'totvs-comprehensive-api-server',
    version: '1.0.0',
  },
  {
    capabilities: {
      tools: {},
    },
  }
);

// List tools handler
server.setRequestHandler(ListToolsRequestSchema, async () => {
  return {
    tools: allTools.map(tool => ({
      name: tool.name,
      description: tool.description,
      inputSchema: tool.inputSchema
    }))
  };
});

// Call tool handler
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;
  
  // Find the tool
  const tool = allTools.find(t => t.name === name);
  if (!tool) {
    throw new Error(\`Tool \${name} not found\`);
  }
  
  // For now, return a mock response
  // In a real implementation, this would call the actual TOTVS API
  return {
    content: [
      {
        type: 'text',
        text: \`Tool \${name} called with arguments: \${JSON.stringify(args)}\`
      }
    ]
  };
});

// Start the server
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error('TOTVS Comprehensive MCP Server running on stdio');
}

main().catch(console.error);
`;

    fs.writeFileSync(serverPath, serverCode);
    console.log('✅ Generated comprehensive MCP server');
  }

  async generateDocumentation() {
    console.log('📚 Generating comprehensive documentation...');
    
    const docsDir = path.join(__dirname, 'docs');
    if (!fs.existsSync(docsDir)) {
      fs.mkdirSync(docsDir, { recursive: true });
    }

    // Generate main README
    await this.generateMainREADME();
    
    // Generate category-specific documentation
    for (const [categoryName, apis] of this.categories) {
      await this.generateCategoryDocs(categoryName, apis);
    }
  }

  async generateMainREADME() {
    const readmePath = path.join(__dirname, 'docs', 'README.md');
    
    let readme = `# TOTVS Comprehensive API Client

This is a comprehensive MCP (Model Context Protocol) client for all TOTVS APIs, generated from the official TOTVS API Reference.

## Overview

- **Total APIs**: ${this.apiData.apis.length}
- **Categories**: ${this.categories.size}
- **Source**: [TOTVS API Reference](https://api.totvs.com.br/referencelist)
- **Generated**: ${new Date().toISOString()}

## Categories

`;

    for (const [categoryName, apis] of this.categories) {
      readme += `### ${categoryName}
- **APIs**: ${apis.length}
- **Documentation**: [${categoryName} APIs](./${categoryName.toLowerCase()}.md)

`;
    }

    readme += `## Usage

\`\`\`javascript
import { TOTVSAPIManager } from './src/api/index.js';

const apiManager = new TOTVSAPIManager(apiClient);

// Access specific category clients
const saudeClient = apiManager.getSaudeClient();
const servicosClient = apiManager.getServicosClient();

// Use the APIs
const appointments = await saudeClient.getAppointment();
\`\`\`

## MCP Server

To run the MCP server:

\`\`\`bash
node src/mcp/comprehensive-server.js
\`\`\`

## Generated Files

- **API Clients**: \`src/api/*.js\`
- **MCP Tools**: \`src/mcp/*-tools.js\`
- **MCP Server**: \`src/mcp/comprehensive-server.js\`
- **Documentation**: \`docs/*.md\`
`;

    fs.writeFileSync(readmePath, readme);
    console.log('✅ Generated main README');
  }

  async generateCategoryDocs(categoryName, apis) {
    const docPath = path.join(__dirname, 'docs', `${categoryName.toLowerCase()}.md`);
    
    let doc = `# ${categoryName} APIs

This document describes all ${apis.length} APIs available in the ${categoryName} category.

## Overview

- **Total APIs**: ${apis.length}
- **Category**: ${categoryName}
- **Source**: [TOTVS API Reference](https://api.totvs.com.br/referencelist)

## APIs

`;

    apis.forEach((api, index) => {
      doc += `### ${index + 1}. ${api.title}

- **Version**: ${api.version}
- **Available In**: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
- **Groups**: ${api.groups.join(', ') || 'General'}
- **Description**: ${api.description || 'No description available'}

\`\`\`javascript
// Get ${api.title}
const ${this.generateMethodName(api.title)} = await client.${this.generateMethodName(api.title)}();

// Create new ${api.title}
const new${this.generateMethodName(api.title).charAt(0).toUpperCase() + this.generateMethodName(api.title).slice(1)} = await client.create${this.generateMethodName(api.title).charAt(0).toUpperCase() + this.generateMethodName(api.title).slice(1)}(data);
\`\`\`

`;
    });

    fs.writeFileSync(docPath, doc);
    console.log(`✅ Generated documentation: ${categoryName.toLowerCase()}.md`);
  }

  async run() {
    try {
      console.log('🚀 Starting Comprehensive MCP Generation...');
      
      await this.loadAPIData();
      await this.categorizeAPIs();
      await this.generateAPIClients();
      await this.generateMCPTools();
      await this.generateComprehensiveServer();
      await this.generateDocumentation();
      
      console.log('🎉 Comprehensive MCP generation completed successfully!');
      console.log(`📊 Generated ${this.categories.size} category clients with ${this.apiData.apis.length} total APIs`);
      
      return { success: true, categories: this.categories.size, apis: this.apiData.apis.length };
    } catch (error) {
      console.error('💥 Comprehensive MCP generation failed:', error);
      return { success: false, error: error.message };
    }
  }
}

// Run the generator if this file is executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  const generator = new ComprehensiveMCPGenerator();
  generator.run().then(result => {
    if (result.success) {
      console.log('\n✅ Comprehensive MCP generation completed successfully!');
      console.log(`📊 Generated ${result.categories} categories with ${result.apis} APIs`);
    } else {
      console.log('\n❌ Comprehensive MCP generation failed:', result.error);
      process.exit(1);
    }
  });
}

export default ComprehensiveMCPGenerator;

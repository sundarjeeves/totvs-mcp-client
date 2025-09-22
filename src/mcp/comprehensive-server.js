/**
 * Comprehensive TOTVS MCP Server
 * 
 * This server provides access to all 1806 TOTVS APIs
 * across 3 categories.
 * 
 * Generated from: https://api.totvs.com.br/referencelist
 * Generated: 2025-09-22T15:17:14.797Z
 */

import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { CallToolRequestSchema, ListToolsRequestSchema } from '@modelcontextprotocol/sdk/types.js';

// Import all category tools and prompts
import { geralTools, geralPrompts } from './geral-tools.js';
import { saudeTools, saudePrompts } from './saude-tools.js';
import { servicosTools, servicosPrompts } from './servicos-tools.js';

// Combine all tools
const allTools = [
  ...geralTools,
  ...saudeTools,
  ...servicosTools,
];

// Combine all prompts and resources
const allPrompts = {
  ...geralPrompts,
  ...saudePrompts,
  ...servicosPrompts,
};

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
    throw new Error(`Tool ${name} not found`);
  }
  
  // For now, return a mock response
  // In a real implementation, this would call the actual TOTVS API
  return {
    content: [
      {
        type: 'text',
        text: `Tool ${name} called with arguments: ${JSON.stringify(args)}`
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

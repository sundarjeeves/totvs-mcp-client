import { TOTVSAPIClient } from '../api/totvs-client.js';

export class MCPServer {
  constructor(config) {
    this.name = config.name;
    this.version = config.version;
    this.tools = new Map();
    this.resources = new Map();
    this.prompts = new Map();
    this.apiClient = new TOTVSAPIClient(config.totvs);
  }

  addTools(tools) {
    tools.forEach(tool => {
      this.tools.set(tool.name, tool);
    });
  }

  addResources(resources) {
    resources.forEach(resource => {
      this.resources.set(resource.name, resource);
    });
  }

  addPrompts(prompts) {
    prompts.forEach(prompt => {
      this.prompts.set(prompt.name, prompt);
    });
  }

  async handleToolCall(request) {
    const { name, arguments: args } = request;
    
    if (!this.tools.has(name)) {
      throw new Error(`Tool '${name}' not found`);
    }

    const tool = this.tools.get(name);
    
    try {
      const result = await tool.execute(args, this.apiClient);
      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify(result, null, 2)
          }
        ]
      };
    } catch (error) {
      throw new Error(`Tool execution failed: ${error.message}`);
    }
  }

  async handleResourceRead(request) {
    const { name, uri } = request;
    
    if (!this.resources.has(name)) {
      throw new Error(`Resource '${name}' not found`);
    }

    const resource = this.resources.get(name);
    
    try {
      const result = await resource.read(uri, this.apiClient);
      return {
        contents: [
          {
            uri: uri,
            mimeType: 'application/json',
            text: JSON.stringify(result, null, 2)
          }
        ]
      };
    } catch (error) {
      throw new Error(`Resource read failed: ${error.message}`);
    }
  }

  async handleResourceList(request) {
    const { name } = request;
    
    if (name && !this.resources.has(name)) {
      throw new Error(`Resource '${name}' not found`);
    }

    const resources = name 
      ? [this.resources.get(name)]
      : Array.from(this.resources.values());

    return {
      resources: resources.map(resource => ({
        name: resource.name,
        description: resource.description,
        uri: resource.uri
      }))
    };
  }

  async handlePromptList(request) {
    const { name } = request;
    
    if (name && !this.prompts.has(name)) {
      throw new Error(`Prompt '${name}' not found`);
    }

    const prompts = name 
      ? [this.prompts.get(name)]
      : Array.from(this.prompts.values());

    return {
      prompts: prompts.map(prompt => ({
        name: prompt.name,
        description: prompt.description,
        arguments: prompt.arguments
      }))
    };
  }

  getCapabilities() {
    return {
      name: this.name,
      version: this.version,
      capabilities: {
        tools: {
          list: Array.from(this.tools.values()).map(tool => ({
            name: tool.name,
            description: tool.description,
            inputSchema: tool.inputSchema
          }))
        },
        resources: {
          list: Array.from(this.resources.values()).map(resource => ({
            name: resource.name,
            description: resource.description,
            uri: resource.uri
          }))
        },
        prompts: {
          list: Array.from(this.prompts.values()).map(prompt => ({
            name: prompt.name,
            description: prompt.description,
            arguments: prompt.arguments
          }))
        }
      }
    };
  }
} 
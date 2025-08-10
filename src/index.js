import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import dotenv from 'dotenv';
import { config } from './config/config.js';
import { MCPServer } from './mcp/server.js';
import { totvsTools } from './mcp/tools.js';
import { totvsResources } from './mcp/resources.js';
import { totvsPrompts } from './mcp/prompts.js';

// Load environment variables
dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(helmet());
app.use(cors());
app.use(morgan('combined'));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Initialize MCP Server
const mcpServer = new MCPServer({
  name: 'totvs-mcp-server',
  version: '1.0.0',
  totvs: config.totvs
});

// Register MCP capabilities
mcpServer.addTools(totvsTools);
mcpServer.addResources(totvsResources);
mcpServer.addPrompts(totvsPrompts);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    service: 'totvs-mcp-server',
    version: '1.0.0'
  });
});

// MCP endpoints
app.post('/mcp/tools/call', async (req, res) => {
  try {
    const result = await mcpServer.handleToolCall(req.body);
    res.json(result);
  } catch (error) {
    console.error('Tool call error:', error);
    res.status(500).json({
      error: 'Tool call failed',
      message: error.message
    });
  }
});

app.get('/mcp/resources/read', async (req, res) => {
  try {
    const result = await mcpServer.handleResourceRead(req.query);
    res.json(result);
  } catch (error) {
    console.error('Resource read error:', error);
    res.status(500).json({
      error: 'Resource read failed',
      message: error.message
    });
  }
});

app.get('/mcp/resources/list', async (req, res) => {
  try {
    const result = await mcpServer.handleResourceList(req.query);
    res.json(result);
  } catch (error) {
    console.error('Resource list error:', error);
    res.status(500).json({
      error: 'Resource list failed',
      message: error.message
    });
  }
});

app.get('/mcp/prompts/list', async (req, res) => {
  try {
    const result = await mcpServer.handlePromptList(req.query);
    res.json(result);
  } catch (error) {
    console.error('Prompt list error:', error);
    res.status(500).json({
      error: 'Prompt list failed',
      message: error.message
    });
  }
});

// Error handling middleware
app.use((error, req, res, next) => {
  console.error('Unhandled error:', error);
  res.status(500).json({
    error: 'Internal server error',
    message: process.env.NODE_ENV === 'development' ? error.message : 'Something went wrong'
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    error: 'Not found',
    message: `Route ${req.originalUrl} not found`
  });
});

// Start server
app.listen(port, () => {
  console.log(`🚀 TOTVS MCP Server running on port ${port}`);
  console.log(`📊 Health check: http://localhost:${port}/api/health`);
  console.log(`🔧 MCP Tools: http://localhost:${port}/mcp/tools/call`);
  console.log(`📚 MCP Resources: http://localhost:${port}/mcp/resources/read`);
  console.log(`📋 MCP Prompts: http://localhost:${port}/mcp/prompts/list`);
});

export default app; 
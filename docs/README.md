# TOTVS Comprehensive API Client

This is a comprehensive MCP (Model Context Protocol) client for all TOTVS APIs, generated from the official TOTVS API Reference.

## Overview

- **Total APIs**: 1806
- **Categories**: 3
- **Source**: [TOTVS API Reference](https://api.totvs.com.br/referencelist)
- **Generated**: 2025-09-22T15:17:14.798Z

## Categories

### Geral
- **APIs**: 1081
- **Documentation**: [Geral APIs](./geral.md)

### Saude
- **APIs**: 502
- **Documentation**: [Saude APIs](./saude.md)

### Servicos
- **APIs**: 223
- **Documentation**: [Servicos APIs](./servicos.md)

## Usage

```javascript
import { TOTVSAPIManager } from './src/api/index.js';

const apiManager = new TOTVSAPIManager(apiClient);

// Access specific category clients
const saudeClient = apiManager.getSaudeClient();
const servicosClient = apiManager.getServicosClient();

// Use the APIs
const appointments = await saudeClient.getAppointment();
```

## MCP Server

To run the MCP server:

```bash
node src/mcp/comprehensive-server.js
```

## Generated Files

- **API Clients**: `src/api/*.js`
- **MCP Tools**: `src/mcp/*-tools.js`
- **MCP Server**: `src/mcp/comprehensive-server.js`
- **Documentation**: `docs/*.md`

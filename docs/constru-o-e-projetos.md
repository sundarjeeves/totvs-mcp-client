# TOTVS Construção e Projetos APIs

> **Source**: [TOTVS API Reference](https://api.totvs.com.br/referencelist)  
> **Category**: Construção e Projetos  
> **Total APIs**: 2  
> **Generated**: 2025-09-22T14:54:13.316Z

## Overview

This document provides comprehensive documentation for all TOTVS Construção e Projetos APIs. These APIs are part of the TOTVS ecosystem and provide functionality for construção e projetos management.

## Available APIs

### 1. Insumos para Projetos

**Version**: 1.000  
**Available in**: RM, Construção e Projetos  
**Description**: API de insumos para projetos

#### Endpoints

- `GET /api/insumos-para-projetos` - List all Insumos para Projetos
- `GET /api/insumos-para-projetos/{id}` - Get Insumos para Projetos by ID
- `POST /api/insumos-para-projetos` - Create new Insumos para Projetos
- `PUT /api/insumos-para-projetos/{id}` - Update Insumos para Projetos
- `DELETE /api/insumos-para-projetos/{id}` - Delete Insumos para Projetos

#### Example Usage

```javascript
// List all Insumos para Projetos
const response = await client.insumosparaprojetos();

// Get specific Insumos para Projetos
const item = await client.getInsumosparaprojetosById('123');

// Create new Insumos para Projetos
const newItem = await client.createInsumosparaprojetos({
  // Insumos para Projetos data
});

// Update Insumos para Projetos
const updated = await client.updateInsumosparaprojetos('123', {
  // Updated data
});

// Delete Insumos para Projetos
await client.deleteInsumosparaprojetos('123');
```

---

### 2. Insumos para Projetos

**Version**: 1.000  
**Available in**: RM, Construção e Projetos  
**Description**: API de insumos para projetos

#### Endpoints

- `GET /api/insumos-para-projetos` - List all Insumos para Projetos
- `GET /api/insumos-para-projetos/{id}` - Get Insumos para Projetos by ID
- `POST /api/insumos-para-projetos` - Create new Insumos para Projetos
- `PUT /api/insumos-para-projetos/{id}` - Update Insumos para Projetos
- `DELETE /api/insumos-para-projetos/{id}` - Delete Insumos para Projetos

#### Example Usage

```javascript
// List all Insumos para Projetos
const response = await client.insumosparaprojetos();

// Get specific Insumos para Projetos
const item = await client.getInsumosparaprojetosById('123');

// Create new Insumos para Projetos
const newItem = await client.createInsumosparaprojetos({
  // Insumos para Projetos data
});

// Update Insumos para Projetos
const updated = await client.updateInsumosparaprojetos('123', {
  // Updated data
});

// Delete Insumos para Projetos
await client.deleteInsumosparaprojetos('123');
```

---

## MCP Integration

This category is available as an MCP (Model Context Protocol) client with the following tools:

- `insumosparaprojetos` - API de insumos para projetos
- `getInsumosparaprojetosById` - Get Insumos para Projetos by ID
- `createInsumosparaprojetos` - Create new Insumos para Projetos
- `updateInsumosparaprojetos` - Update Insumos para Projetos
- `deleteInsumosparaprojetos` - Delete Insumos para Projetos

- `insumosparaprojetos` - API de insumos para projetos
- `getInsumosparaprojetosById` - Get Insumos para Projetos by ID
- `createInsumosparaprojetos` - Create new Insumos para Projetos
- `updateInsumosparaprojetos` - Update Insumos para Projetos
- `deleteInsumosparaprojetos` - Delete Insumos para Projetos

## Resources

- **Documentation**: https://api.totvs.com.br/referencelist
- **Category**: Construção e Projetos
- **MCP Tools**: Available in `constru-o-e-projetos-tools.js`
- **MCP Prompts**: Available in `constru-o-e-projetos-prompts.js`

## Support

For technical support and questions about TOTVS APIs, please refer to the official TOTVS documentation or contact TOTVS support.


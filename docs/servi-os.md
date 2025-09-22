# TOTVS Serviços APIs

> **Source**: [TOTVS API Reference](https://api.totvs.com.br/referencelist)  
> **Category**: Serviços  
> **Total APIs**: 2  
> **Generated**: 2025-09-22T14:59:51.360Z

## Overview

This document provides comprehensive documentation for all TOTVS Serviços APIs. These APIs are part of the TOTVS ecosystem and provide functionality for serviços management.

## Available APIs

### 1. Apontamento de Visita

**Version**: 1.000  
**Available in**: Protheus, Serviços  
**Description**: API para a entidade Apontamento de Visita (annotation) para produtos TOTVS

#### Endpoints

- `GET /api/apontamento-de-visita` - List all Apontamento de Visita
- `GET /api/apontamento-de-visita/{id}` - Get Apontamento de Visita by ID
- `POST /api/apontamento-de-visita` - Create new Apontamento de Visita
- `PUT /api/apontamento-de-visita/{id}` - Update Apontamento de Visita
- `DELETE /api/apontamento-de-visita/{id}` - Delete Apontamento de Visita

#### Example Usage

```javascript
// List all Apontamento de Visita
const response = await client.apontamentodevisita();

// Get specific Apontamento de Visita
const item = await client.getApontamentodevisitaById('123');

// Create new Apontamento de Visita
const newItem = await client.createApontamentodevisita({
  // Apontamento de Visita data
});

// Update Apontamento de Visita
const updated = await client.updateApontamentodevisita('123', {
  // Updated data
});

// Delete Apontamento de Visita
await client.deleteApontamentodevisita('123');
```

---

### 2. Apontamento de Visita

**Version**: 1.000  
**Available in**: Protheus, Serviços  
**Description**: API para a entidade Apontamento de Visita (annotation) para produtos TOTVS

#### Endpoints

- `GET /api/apontamento-de-visita` - List all Apontamento de Visita
- `GET /api/apontamento-de-visita/{id}` - Get Apontamento de Visita by ID
- `POST /api/apontamento-de-visita` - Create new Apontamento de Visita
- `PUT /api/apontamento-de-visita/{id}` - Update Apontamento de Visita
- `DELETE /api/apontamento-de-visita/{id}` - Delete Apontamento de Visita

#### Example Usage

```javascript
// List all Apontamento de Visita
const response = await client.apontamentodevisita();

// Get specific Apontamento de Visita
const item = await client.getApontamentodevisitaById('123');

// Create new Apontamento de Visita
const newItem = await client.createApontamentodevisita({
  // Apontamento de Visita data
});

// Update Apontamento de Visita
const updated = await client.updateApontamentodevisita('123', {
  // Updated data
});

// Delete Apontamento de Visita
await client.deleteApontamentodevisita('123');
```

---

## MCP Integration

This category is available as an MCP (Model Context Protocol) client with the following tools:

- `apontamentodevisita` - API para a entidade Apontamento de Visita (annotation) para produtos TOTVS
- `getApontamentodevisitaById` - Get Apontamento de Visita by ID
- `createApontamentodevisita` - Create new Apontamento de Visita
- `updateApontamentodevisita` - Update Apontamento de Visita
- `deleteApontamentodevisita` - Delete Apontamento de Visita

- `apontamentodevisita` - API para a entidade Apontamento de Visita (annotation) para produtos TOTVS
- `getApontamentodevisitaById` - Get Apontamento de Visita by ID
- `createApontamentodevisita` - Create new Apontamento de Visita
- `updateApontamentodevisita` - Update Apontamento de Visita
- `deleteApontamentodevisita` - Delete Apontamento de Visita

## Resources

- **Documentation**: https://api.totvs.com.br/referencelist
- **Category**: Serviços
- **MCP Tools**: Available in `servi-os-tools.js`
- **MCP Prompts**: Available in `servi-os-prompts.js`

## Support

For technical support and questions about TOTVS APIs, please refer to the official TOTVS documentation or contact TOTVS support.


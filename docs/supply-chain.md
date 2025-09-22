# TOTVS Supply Chain APIs

> **Source**: [TOTVS API Reference](https://api.totvs.com.br/referencelist)  
> **Category**: Supply Chain  
> **Total APIs**: 2  
> **Generated**: 2025-09-22T14:54:13.315Z

## Overview

This document provides comprehensive documentation for all TOTVS Supply Chain APIs. These APIs are part of the TOTVS ecosystem and provide functionality for supply chain management.

## Available APIs

### 1. Cotação de Compra

**Version**: 1.000  
**Available in**: Logix, Supply Chain  
**Description**: API para manutenção do cadastro de cotação de compra.

#### Endpoints

- `GET /api/cota-o-de-compra` - List all Cotação de Compra
- `GET /api/cota-o-de-compra/{id}` - Get Cotação de Compra by ID
- `POST /api/cota-o-de-compra` - Create new Cotação de Compra
- `PUT /api/cota-o-de-compra/{id}` - Update Cotação de Compra
- `DELETE /api/cota-o-de-compra/{id}` - Delete Cotação de Compra

#### Example Usage

```javascript
// List all Cotação de Compra
const response = await client.cotaodecompra();

// Get specific Cotação de Compra
const item = await client.getCotaodecompraById('123');

// Create new Cotação de Compra
const newItem = await client.createCotaodecompra({
  // Cotação de Compra data
});

// Update Cotação de Compra
const updated = await client.updateCotaodecompra('123', {
  // Updated data
});

// Delete Cotação de Compra
await client.deleteCotaodecompra('123');
```

---

### 2. Cotação de Compra

**Version**: 1.000  
**Available in**: Logix, Supply Chain  
**Description**: API para manutenção do cadastro de cotação de compra.

#### Endpoints

- `GET /api/cota-o-de-compra` - List all Cotação de Compra
- `GET /api/cota-o-de-compra/{id}` - Get Cotação de Compra by ID
- `POST /api/cota-o-de-compra` - Create new Cotação de Compra
- `PUT /api/cota-o-de-compra/{id}` - Update Cotação de Compra
- `DELETE /api/cota-o-de-compra/{id}` - Delete Cotação de Compra

#### Example Usage

```javascript
// List all Cotação de Compra
const response = await client.cotaodecompra();

// Get specific Cotação de Compra
const item = await client.getCotaodecompraById('123');

// Create new Cotação de Compra
const newItem = await client.createCotaodecompra({
  // Cotação de Compra data
});

// Update Cotação de Compra
const updated = await client.updateCotaodecompra('123', {
  // Updated data
});

// Delete Cotação de Compra
await client.deleteCotaodecompra('123');
```

---

## MCP Integration

This category is available as an MCP (Model Context Protocol) client with the following tools:

- `cotaodecompra` - API para manutenção do cadastro de cotação de compra.
- `getCotaodecompraById` - Get Cotação de Compra by ID
- `createCotaodecompra` - Create new Cotação de Compra
- `updateCotaodecompra` - Update Cotação de Compra
- `deleteCotaodecompra` - Delete Cotação de Compra

- `cotaodecompra` - API para manutenção do cadastro de cotação de compra.
- `getCotaodecompraById` - Get Cotação de Compra by ID
- `createCotaodecompra` - Create new Cotação de Compra
- `updateCotaodecompra` - Update Cotação de Compra
- `deleteCotaodecompra` - Delete Cotação de Compra

## Resources

- **Documentation**: https://api.totvs.com.br/referencelist
- **Category**: Supply Chain
- **MCP Tools**: Available in `supply-chain-tools.js`
- **MCP Prompts**: Available in `supply-chain-prompts.js`

## Support

For technical support and questions about TOTVS APIs, please refer to the official TOTVS documentation or contact TOTVS support.


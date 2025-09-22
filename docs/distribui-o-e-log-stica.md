# TOTVS Distribuição e Logística APIs

> **Source**: [TOTVS API Reference](https://api.totvs.com.br/referencelist)  
> **Category**: Distribuição e Logística  
> **Total APIs**: 4  
> **Generated**: 2025-09-22T14:59:51.363Z

## Overview

This document provides comprehensive documentation for all TOTVS Distribuição e Logística APIs. These APIs are part of the TOTVS ecosystem and provide functionality for distribuição e logística management.

## Available APIs

### 1. Pedidos

**Version**: 1.000  
**Available in**: Winthor, Distribuição e Logística  
**Description**: API de Pedidos de Venda TOTVS

#### Endpoints

- `GET /api/pedidos` - List all Pedidos
- `GET /api/pedidos/{id}` - Get Pedidos by ID
- `POST /api/pedidos` - Create new Pedidos
- `PUT /api/pedidos/{id}` - Update Pedidos
- `DELETE /api/pedidos/{id}` - Delete Pedidos

#### Example Usage

```javascript
// List all Pedidos
const response = await client.pedidos();

// Get specific Pedidos
const item = await client.getPedidosById('123');

// Create new Pedidos
const newItem = await client.createPedidos({
  // Pedidos data
});

// Update Pedidos
const updated = await client.updatePedidos('123', {
  // Updated data
});

// Delete Pedidos
await client.deletePedidos('123');
```

---

### 2. Pedidos

**Version**: 1.000  
**Available in**: Winthor, Distribuição e Logística  
**Description**: API de Pedidos de Venda TOTVS

#### Endpoints

- `GET /api/pedidos` - List all Pedidos
- `GET /api/pedidos/{id}` - Get Pedidos by ID
- `POST /api/pedidos` - Create new Pedidos
- `PUT /api/pedidos/{id}` - Update Pedidos
- `DELETE /api/pedidos/{id}` - Delete Pedidos

#### Example Usage

```javascript
// List all Pedidos
const response = await client.pedidos();

// Get specific Pedidos
const item = await client.getPedidosById('123');

// Create new Pedidos
const newItem = await client.createPedidos({
  // Pedidos data
});

// Update Pedidos
const updated = await client.updatePedidos('123', {
  // Updated data
});

// Delete Pedidos
await client.deletePedidos('123');
```

---

### 3. Prazo permanência

**Version**: 2.000  
**Available in**: Sara, Distribuição e Logística  
**Description**: API para Consulta RFB - 2.2.9 - Prazo Permanência

#### Endpoints

- `GET /api/prazo-perman-ncia` - List all Prazo permanência
- `GET /api/prazo-perman-ncia/{id}` - Get Prazo permanência by ID
- `POST /api/prazo-perman-ncia` - Create new Prazo permanência
- `PUT /api/prazo-perman-ncia/{id}` - Update Prazo permanência
- `DELETE /api/prazo-perman-ncia/{id}` - Delete Prazo permanência

#### Example Usage

```javascript
// List all Prazo permanência
const response = await client.prazopermanncia();

// Get specific Prazo permanência
const item = await client.getPrazopermannciaById('123');

// Create new Prazo permanência
const newItem = await client.createPrazopermanncia({
  // Prazo permanência data
});

// Update Prazo permanência
const updated = await client.updatePrazopermanncia('123', {
  // Updated data
});

// Delete Prazo permanência
await client.deletePrazopermanncia('123');
```

---

### 4. Prazo permanência

**Version**: 2.000  
**Available in**: Sara, Distribuição e Logística  
**Description**: API para Consulta RFB - 2.2.9 - Prazo Permanência

#### Endpoints

- `GET /api/prazo-perman-ncia` - List all Prazo permanência
- `GET /api/prazo-perman-ncia/{id}` - Get Prazo permanência by ID
- `POST /api/prazo-perman-ncia` - Create new Prazo permanência
- `PUT /api/prazo-perman-ncia/{id}` - Update Prazo permanência
- `DELETE /api/prazo-perman-ncia/{id}` - Delete Prazo permanência

#### Example Usage

```javascript
// List all Prazo permanência
const response = await client.prazopermanncia();

// Get specific Prazo permanência
const item = await client.getPrazopermannciaById('123');

// Create new Prazo permanência
const newItem = await client.createPrazopermanncia({
  // Prazo permanência data
});

// Update Prazo permanência
const updated = await client.updatePrazopermanncia('123', {
  // Updated data
});

// Delete Prazo permanência
await client.deletePrazopermanncia('123');
```

---

## MCP Integration

This category is available as an MCP (Model Context Protocol) client with the following tools:

- `pedidos` - API de Pedidos de Venda TOTVS
- `getPedidosById` - Get Pedidos by ID
- `createPedidos` - Create new Pedidos
- `updatePedidos` - Update Pedidos
- `deletePedidos` - Delete Pedidos

- `pedidos` - API de Pedidos de Venda TOTVS
- `getPedidosById` - Get Pedidos by ID
- `createPedidos` - Create new Pedidos
- `updatePedidos` - Update Pedidos
- `deletePedidos` - Delete Pedidos

- `prazopermanncia` - API para Consulta RFB - 2.2.9 - Prazo Permanência
- `getPrazopermannciaById` - Get Prazo permanência by ID
- `createPrazopermanncia` - Create new Prazo permanência
- `updatePrazopermanncia` - Update Prazo permanência
- `deletePrazopermanncia` - Delete Prazo permanência

- `prazopermanncia` - API para Consulta RFB - 2.2.9 - Prazo Permanência
- `getPrazopermannciaById` - Get Prazo permanência by ID
- `createPrazopermanncia` - Create new Prazo permanência
- `updatePrazopermanncia` - Update Prazo permanência
- `deletePrazopermanncia` - Delete Prazo permanência

## Resources

- **Documentation**: https://api.totvs.com.br/referencelist
- **Category**: Distribuição e Logística
- **MCP Tools**: Available in `distribui-o-e-log-stica-tools.js`
- **MCP Prompts**: Available in `distribui-o-e-log-stica-prompts.js`

## Support

For technical support and questions about TOTVS APIs, please refer to the official TOTVS documentation or contact TOTVS support.


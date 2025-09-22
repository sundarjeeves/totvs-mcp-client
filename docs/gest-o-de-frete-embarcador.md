# TOTVS Gestão de Frete Embarcador APIs

> **Source**: [TOTVS API Reference](https://api.totvs.com.br/referencelist)  
> **Category**: Gestão de Frete Embarcador  
> **Total APIs**: 2  
> **Generated**: 2025-09-22T14:59:51.364Z

## Overview

This document provides comprehensive documentation for all TOTVS Gestão de Frete Embarcador APIs. These APIs are part of the TOTVS ecosystem and provide functionality for gestão de frete embarcador management.

## Available APIs

### 1. FreightInvoices

**Version**: 1.000  
**Available in**: Protheus, Gestão de Frete Embarcador  
**Description**: API para o cadastro de fatura de frete no SIGAGFE - TOTVS

#### Endpoints

- `GET /api/freightinvoices` - List all FreightInvoices
- `GET /api/freightinvoices/{id}` - Get FreightInvoices by ID
- `POST /api/freightinvoices` - Create new FreightInvoices
- `PUT /api/freightinvoices/{id}` - Update FreightInvoices
- `DELETE /api/freightinvoices/{id}` - Delete FreightInvoices

#### Example Usage

```javascript
// List all FreightInvoices
const response = await client.freightinvoices();

// Get specific FreightInvoices
const item = await client.getFreightinvoicesById('123');

// Create new FreightInvoices
const newItem = await client.createFreightinvoices({
  // FreightInvoices data
});

// Update FreightInvoices
const updated = await client.updateFreightinvoices('123', {
  // Updated data
});

// Delete FreightInvoices
await client.deleteFreightinvoices('123');
```

---

### 2. FreightInvoices

**Version**: 1.000  
**Available in**: Protheus, Gestão de Frete Embarcador  
**Description**: API para o cadastro de fatura de frete no SIGAGFE - TOTVS

#### Endpoints

- `GET /api/freightinvoices` - List all FreightInvoices
- `GET /api/freightinvoices/{id}` - Get FreightInvoices by ID
- `POST /api/freightinvoices` - Create new FreightInvoices
- `PUT /api/freightinvoices/{id}` - Update FreightInvoices
- `DELETE /api/freightinvoices/{id}` - Delete FreightInvoices

#### Example Usage

```javascript
// List all FreightInvoices
const response = await client.freightinvoices();

// Get specific FreightInvoices
const item = await client.getFreightinvoicesById('123');

// Create new FreightInvoices
const newItem = await client.createFreightinvoices({
  // FreightInvoices data
});

// Update FreightInvoices
const updated = await client.updateFreightinvoices('123', {
  // Updated data
});

// Delete FreightInvoices
await client.deleteFreightinvoices('123');
```

---

## MCP Integration

This category is available as an MCP (Model Context Protocol) client with the following tools:

- `freightinvoices` - API para o cadastro de fatura de frete no SIGAGFE - TOTVS
- `getFreightinvoicesById` - Get FreightInvoices by ID
- `createFreightinvoices` - Create new FreightInvoices
- `updateFreightinvoices` - Update FreightInvoices
- `deleteFreightinvoices` - Delete FreightInvoices

- `freightinvoices` - API para o cadastro de fatura de frete no SIGAGFE - TOTVS
- `getFreightinvoicesById` - Get FreightInvoices by ID
- `createFreightinvoices` - Create new FreightInvoices
- `updateFreightinvoices` - Update FreightInvoices
- `deleteFreightinvoices` - Delete FreightInvoices

## Resources

- **Documentation**: https://api.totvs.com.br/referencelist
- **Category**: Gestão de Frete Embarcador
- **MCP Tools**: Available in `gest-o-de-frete-embarcador-tools.js`
- **MCP Prompts**: Available in `gest-o-de-frete-embarcador-prompts.js`

## Support

For technical support and questions about TOTVS APIs, please refer to the official TOTVS documentation or contact TOTVS support.


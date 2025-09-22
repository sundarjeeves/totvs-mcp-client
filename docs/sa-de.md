# TOTVS Saúde APIs

> **Source**: [TOTVS API Reference](https://api.totvs.com.br/referencelist)  
> **Category**: Saúde  
> **Total APIs**: 4  
> **Generated**: 2025-09-22T14:59:51.363Z

## Overview

This document provides comprehensive documentation for all TOTVS Saúde APIs. These APIs are part of the TOTVS ecosystem and provide functionality for saúde management.

## Available APIs

### 1. Conta Corrente Cooperado

**Version**: 1.100  
**Available in**: Central de Obrigacoes - DIOPS, Saúde  
**Description**: API para cadastro da entidade Conta Corrente Cooperado

#### Endpoints

- `GET /api/conta-corrente-cooperado` - List all Conta Corrente Cooperado
- `GET /api/conta-corrente-cooperado/{id}` - Get Conta Corrente Cooperado by ID
- `POST /api/conta-corrente-cooperado` - Create new Conta Corrente Cooperado
- `PUT /api/conta-corrente-cooperado/{id}` - Update Conta Corrente Cooperado
- `DELETE /api/conta-corrente-cooperado/{id}` - Delete Conta Corrente Cooperado

#### Example Usage

```javascript
// List all Conta Corrente Cooperado
const response = await client.contacorrentecooperado();

// Get specific Conta Corrente Cooperado
const item = await client.getContacorrentecooperadoById('123');

// Create new Conta Corrente Cooperado
const newItem = await client.createContacorrentecooperado({
  // Conta Corrente Cooperado data
});

// Update Conta Corrente Cooperado
const updated = await client.updateContacorrentecooperado('123', {
  // Updated data
});

// Delete Conta Corrente Cooperado
await client.deleteContacorrentecooperado('123');
```

---

### 2. Conta Corrente Cooperado

**Version**: 1.100  
**Available in**: Central de Obrigacoes - DIOPS, Saúde  
**Description**: API para cadastro da entidade Conta Corrente Cooperado

#### Endpoints

- `GET /api/conta-corrente-cooperado` - List all Conta Corrente Cooperado
- `GET /api/conta-corrente-cooperado/{id}` - Get Conta Corrente Cooperado by ID
- `POST /api/conta-corrente-cooperado` - Create new Conta Corrente Cooperado
- `PUT /api/conta-corrente-cooperado/{id}` - Update Conta Corrente Cooperado
- `DELETE /api/conta-corrente-cooperado/{id}` - Delete Conta Corrente Cooperado

#### Example Usage

```javascript
// List all Conta Corrente Cooperado
const response = await client.contacorrentecooperado();

// Get specific Conta Corrente Cooperado
const item = await client.getContacorrentecooperadoById('123');

// Create new Conta Corrente Cooperado
const newItem = await client.createContacorrentecooperado({
  // Conta Corrente Cooperado data
});

// Update Conta Corrente Cooperado
const updated = await client.updateContacorrentecooperado('123', {
  // Updated data
});

// Delete Conta Corrente Cooperado
await client.deleteContacorrentecooperado('123');
```

---

### 3. CoverageModuleGroup

**Version**: 1.000  
**Available in**: GPS, Saúde  
**Description**: API para a entidade CoverageModuleGroup para produtos TOTVS

#### Endpoints

- `GET /api/coveragemodulegroup` - List all CoverageModuleGroup
- `GET /api/coveragemodulegroup/{id}` - Get CoverageModuleGroup by ID
- `POST /api/coveragemodulegroup` - Create new CoverageModuleGroup
- `PUT /api/coveragemodulegroup/{id}` - Update CoverageModuleGroup
- `DELETE /api/coveragemodulegroup/{id}` - Delete CoverageModuleGroup

#### Example Usage

```javascript
// List all CoverageModuleGroup
const response = await client.coveragemodulegroup();

// Get specific CoverageModuleGroup
const item = await client.getCoveragemodulegroupById('123');

// Create new CoverageModuleGroup
const newItem = await client.createCoveragemodulegroup({
  // CoverageModuleGroup data
});

// Update CoverageModuleGroup
const updated = await client.updateCoveragemodulegroup('123', {
  // Updated data
});

// Delete CoverageModuleGroup
await client.deleteCoveragemodulegroup('123');
```

---

### 4. CoverageModuleGroup

**Version**: 1.000  
**Available in**: GPS, Saúde  
**Description**: API para a entidade CoverageModuleGroup para produtos TOTVS

#### Endpoints

- `GET /api/coveragemodulegroup` - List all CoverageModuleGroup
- `GET /api/coveragemodulegroup/{id}` - Get CoverageModuleGroup by ID
- `POST /api/coveragemodulegroup` - Create new CoverageModuleGroup
- `PUT /api/coveragemodulegroup/{id}` - Update CoverageModuleGroup
- `DELETE /api/coveragemodulegroup/{id}` - Delete CoverageModuleGroup

#### Example Usage

```javascript
// List all CoverageModuleGroup
const response = await client.coveragemodulegroup();

// Get specific CoverageModuleGroup
const item = await client.getCoveragemodulegroupById('123');

// Create new CoverageModuleGroup
const newItem = await client.createCoveragemodulegroup({
  // CoverageModuleGroup data
});

// Update CoverageModuleGroup
const updated = await client.updateCoveragemodulegroup('123', {
  // Updated data
});

// Delete CoverageModuleGroup
await client.deleteCoveragemodulegroup('123');
```

---

## MCP Integration

This category is available as an MCP (Model Context Protocol) client with the following tools:

- `contacorrentecooperado` - API para cadastro da entidade Conta Corrente Cooperado
- `getContacorrentecooperadoById` - Get Conta Corrente Cooperado by ID
- `createContacorrentecooperado` - Create new Conta Corrente Cooperado
- `updateContacorrentecooperado` - Update Conta Corrente Cooperado
- `deleteContacorrentecooperado` - Delete Conta Corrente Cooperado

- `contacorrentecooperado` - API para cadastro da entidade Conta Corrente Cooperado
- `getContacorrentecooperadoById` - Get Conta Corrente Cooperado by ID
- `createContacorrentecooperado` - Create new Conta Corrente Cooperado
- `updateContacorrentecooperado` - Update Conta Corrente Cooperado
- `deleteContacorrentecooperado` - Delete Conta Corrente Cooperado

- `coveragemodulegroup` - API para a entidade CoverageModuleGroup para produtos TOTVS
- `getCoveragemodulegroupById` - Get CoverageModuleGroup by ID
- `createCoveragemodulegroup` - Create new CoverageModuleGroup
- `updateCoveragemodulegroup` - Update CoverageModuleGroup
- `deleteCoveragemodulegroup` - Delete CoverageModuleGroup

- `coveragemodulegroup` - API para a entidade CoverageModuleGroup para produtos TOTVS
- `getCoveragemodulegroupById` - Get CoverageModuleGroup by ID
- `createCoveragemodulegroup` - Create new CoverageModuleGroup
- `updateCoveragemodulegroup` - Update CoverageModuleGroup
- `deleteCoveragemodulegroup` - Delete CoverageModuleGroup

## Resources

- **Documentation**: https://api.totvs.com.br/referencelist
- **Category**: Saúde
- **MCP Tools**: Available in `sa-de-tools.js`
- **MCP Prompts**: Available in `sa-de-prompts.js`

## Support

For technical support and questions about TOTVS APIs, please refer to the official TOTVS documentation or contact TOTVS support.


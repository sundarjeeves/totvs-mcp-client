# TOTVS Educacional APIs

> **Source**: [TOTVS API Reference](https://api.totvs.com.br/referencelist)  
> **Category**: Educacional  
> **Total APIs**: 2  
> **Generated**: 2025-09-22T14:54:13.313Z

## Overview

This document provides comprehensive documentation for all TOTVS Educacional APIs. These APIs are part of the TOTVS ecosystem and provide functionality for educacional management.

## Available APIs

### 1. Processos seletivos (venda online de cursos)

**Version**: 1.000  
**Available in**: RM, Educacional  
**Description**: API para a entidade de processos seletivos (venda online de cursos)

#### Endpoints

- `GET /api/processos-seletivos-venda-online-de-cursos` - List all Processos seletivos (venda online de cursos)
- `GET /api/processos-seletivos-venda-online-de-cursos/{id}` - Get Processos seletivos (venda online de cursos) by ID
- `POST /api/processos-seletivos-venda-online-de-cursos` - Create new Processos seletivos (venda online de cursos)
- `PUT /api/processos-seletivos-venda-online-de-cursos/{id}` - Update Processos seletivos (venda online de cursos)
- `DELETE /api/processos-seletivos-venda-online-de-cursos/{id}` - Delete Processos seletivos (venda online de cursos)

#### Example Usage

```javascript
// List all Processos seletivos (venda online de cursos)
const response = await client.processosseletivosvendaonlinedecursos();

// Get specific Processos seletivos (venda online de cursos)
const item = await client.getProcessosseletivosvendaonlinedecursosById('123');

// Create new Processos seletivos (venda online de cursos)
const newItem = await client.createProcessosseletivosvendaonlinedecursos({
  // Processos seletivos (venda online de cursos) data
});

// Update Processos seletivos (venda online de cursos)
const updated = await client.updateProcessosseletivosvendaonlinedecursos('123', {
  // Updated data
});

// Delete Processos seletivos (venda online de cursos)
await client.deleteProcessosseletivosvendaonlinedecursos('123');
```

---

### 2. Processos seletivos (venda online de cursos)

**Version**: 1.000  
**Available in**: RM, Educacional  
**Description**: API para a entidade de processos seletivos (venda online de cursos)

#### Endpoints

- `GET /api/processos-seletivos-venda-online-de-cursos` - List all Processos seletivos (venda online de cursos)
- `GET /api/processos-seletivos-venda-online-de-cursos/{id}` - Get Processos seletivos (venda online de cursos) by ID
- `POST /api/processos-seletivos-venda-online-de-cursos` - Create new Processos seletivos (venda online de cursos)
- `PUT /api/processos-seletivos-venda-online-de-cursos/{id}` - Update Processos seletivos (venda online de cursos)
- `DELETE /api/processos-seletivos-venda-online-de-cursos/{id}` - Delete Processos seletivos (venda online de cursos)

#### Example Usage

```javascript
// List all Processos seletivos (venda online de cursos)
const response = await client.processosseletivosvendaonlinedecursos();

// Get specific Processos seletivos (venda online de cursos)
const item = await client.getProcessosseletivosvendaonlinedecursosById('123');

// Create new Processos seletivos (venda online de cursos)
const newItem = await client.createProcessosseletivosvendaonlinedecursos({
  // Processos seletivos (venda online de cursos) data
});

// Update Processos seletivos (venda online de cursos)
const updated = await client.updateProcessosseletivosvendaonlinedecursos('123', {
  // Updated data
});

// Delete Processos seletivos (venda online de cursos)
await client.deleteProcessosseletivosvendaonlinedecursos('123');
```

---

## MCP Integration

This category is available as an MCP (Model Context Protocol) client with the following tools:

- `processosseletivosvendaonlinedecursos` - API para a entidade de processos seletivos (venda online de cursos)
- `getProcessosseletivosvendaonlinedecursosById` - Get Processos seletivos (venda online de cursos) by ID
- `createProcessosseletivosvendaonlinedecursos` - Create new Processos seletivos (venda online de cursos)
- `updateProcessosseletivosvendaonlinedecursos` - Update Processos seletivos (venda online de cursos)
- `deleteProcessosseletivosvendaonlinedecursos` - Delete Processos seletivos (venda online de cursos)

- `processosseletivosvendaonlinedecursos` - API para a entidade de processos seletivos (venda online de cursos)
- `getProcessosseletivosvendaonlinedecursosById` - Get Processos seletivos (venda online de cursos) by ID
- `createProcessosseletivosvendaonlinedecursos` - Create new Processos seletivos (venda online de cursos)
- `updateProcessosseletivosvendaonlinedecursos` - Update Processos seletivos (venda online de cursos)
- `deleteProcessosseletivosvendaonlinedecursos` - Delete Processos seletivos (venda online de cursos)

## Resources

- **Documentation**: https://api.totvs.com.br/referencelist
- **Category**: Educacional
- **MCP Tools**: Available in `educacional-tools.js`
- **MCP Prompts**: Available in `educacional-prompts.js`

## Support

For technical support and questions about TOTVS APIs, please refer to the official TOTVS documentation or contact TOTVS support.


# TOTVS Agroindústria APIs

> **Source**: [TOTVS API Reference](https://api.totvs.com.br/referencelist)  
> **Category**: Agroindústria  
> **Total APIs**: 2  
> **Generated**: 2025-09-22T14:54:13.316Z

## Overview

This document provides comprehensive documentation for all TOTVS Agroindústria APIs. These APIs are part of the TOTVS ecosystem and provide functionality for agroindústria management.

## Available APIs

### 1. Equipment Resource Type API

**Version**: 1.000  
**Available in**: AgriAPI, Agroindústria  
**Description**: The TOTVS Agriculture API (aka T-Agri API) is a RESTFul API that provides entities and resources based on the agriculture context for TOTVS' solutions.

Below is a list of available REST API call for business agriculture resources.

#### Endpoints

- `GET /api/equipment-resource-type-api` - List all Equipment Resource Type API
- `GET /api/equipment-resource-type-api/{id}` - Get Equipment Resource Type API by ID
- `POST /api/equipment-resource-type-api` - Create new Equipment Resource Type API
- `PUT /api/equipment-resource-type-api/{id}` - Update Equipment Resource Type API
- `DELETE /api/equipment-resource-type-api/{id}` - Delete Equipment Resource Type API

#### Example Usage

```javascript
// List all Equipment Resource Type API
const response = await client.equipmentresourcetypeapi();

// Get specific Equipment Resource Type API
const item = await client.getEquipmentresourcetypeapiById('123');

// Create new Equipment Resource Type API
const newItem = await client.createEquipmentresourcetypeapi({
  // Equipment Resource Type API data
});

// Update Equipment Resource Type API
const updated = await client.updateEquipmentresourcetypeapi('123', {
  // Updated data
});

// Delete Equipment Resource Type API
await client.deleteEquipmentresourcetypeapi('123');
```

---

### 2. Equipment Resource Type API

**Version**: 1.000  
**Available in**: AgriAPI, Agroindústria  
**Description**: The TOTVS Agriculture API (aka T-Agri API) is a RESTFul API that provides entities and resources based on the agriculture context for TOTVS' solutions.

Below is a list of available REST API call for business agriculture resources.

#### Endpoints

- `GET /api/equipment-resource-type-api` - List all Equipment Resource Type API
- `GET /api/equipment-resource-type-api/{id}` - Get Equipment Resource Type API by ID
- `POST /api/equipment-resource-type-api` - Create new Equipment Resource Type API
- `PUT /api/equipment-resource-type-api/{id}` - Update Equipment Resource Type API
- `DELETE /api/equipment-resource-type-api/{id}` - Delete Equipment Resource Type API

#### Example Usage

```javascript
// List all Equipment Resource Type API
const response = await client.equipmentresourcetypeapi();

// Get specific Equipment Resource Type API
const item = await client.getEquipmentresourcetypeapiById('123');

// Create new Equipment Resource Type API
const newItem = await client.createEquipmentresourcetypeapi({
  // Equipment Resource Type API data
});

// Update Equipment Resource Type API
const updated = await client.updateEquipmentresourcetypeapi('123', {
  // Updated data
});

// Delete Equipment Resource Type API
await client.deleteEquipmentresourcetypeapi('123');
```

---

## MCP Integration

This category is available as an MCP (Model Context Protocol) client with the following tools:

- `equipmentresourcetypeapi` - The TOTVS Agriculture API (aka T-Agri API) is a RESTFul API that provides entities and resources based on the agriculture context for TOTVS' solutions.

Below is a list of available REST API call for business agriculture resources.
- `getEquipmentresourcetypeapiById` - Get Equipment Resource Type API by ID
- `createEquipmentresourcetypeapi` - Create new Equipment Resource Type API
- `updateEquipmentresourcetypeapi` - Update Equipment Resource Type API
- `deleteEquipmentresourcetypeapi` - Delete Equipment Resource Type API

- `equipmentresourcetypeapi` - The TOTVS Agriculture API (aka T-Agri API) is a RESTFul API that provides entities and resources based on the agriculture context for TOTVS' solutions.

Below is a list of available REST API call for business agriculture resources.
- `getEquipmentresourcetypeapiById` - Get Equipment Resource Type API by ID
- `createEquipmentresourcetypeapi` - Create new Equipment Resource Type API
- `updateEquipmentresourcetypeapi` - Update Equipment Resource Type API
- `deleteEquipmentresourcetypeapi` - Delete Equipment Resource Type API

## Resources

- **Documentation**: https://api.totvs.com.br/referencelist
- **Category**: Agroindústria
- **MCP Tools**: Available in `agroind-stria-tools.js`
- **MCP Prompts**: Available in `agroind-stria-prompts.js`

## Support

For technical support and questions about TOTVS APIs, please refer to the official TOTVS documentation or contact TOTVS support.


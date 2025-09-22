// TOTVS Agroindústria MCP Tools
// Generated from TOTVS API Reference: https://api.totvs.com.br/referencelist

export const agroindstriaTools = [
  {
    name: 'equipmentresourcetypeapi',
    description: 'The TOTVS Agriculture API (aka T-Agri API) is a RESTFul API that provides entities and resources based on the agriculture context for TOTVS solutions. Below is a list of available REST API call for business agriculture resources.',
    parameters: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for Equipment Resource Type API',
          properties: {
            page: { type: 'number', description: 'Page number' },
            limit: { type: 'number', description: 'Number of items per page' },
            search: { type: 'string', description: 'Search term' }
          }
        }
      }
    }
  },
  {
    name: 'getEquipmentresourcetypeapiById',
    description: 'Get Equipment Resource Type API by ID',
    parameters: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'Equipment Resource Type API ID'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'createEquipmentresourcetypeapi',
    description: 'Create new Equipment Resource Type API',
    parameters: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Equipment Resource Type API data to create'
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateEquipmentresourcetypeapi',
    description: 'Update Equipment Resource Type API',
    parameters: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'Equipment Resource Type API ID'
        },
        data: {
          type: 'object',
          description: 'Updated Equipment Resource Type API data'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteEquipmentresourcetypeapi',
    description: 'Delete Equipment Resource Type API',
    parameters: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'Equipment Resource Type API ID'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'equipmentresourcetypeapi',
    description: 'The TOTVS Agriculture API (aka T-Agri API) is a RESTFul API that provides entities and resources based on the agriculture context for TOTVS solutions. Below is a list of available REST API call for business agriculture resources.',
    parameters: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for Equipment Resource Type API',
          properties: {
            page: { type: 'number', description: 'Page number' },
            limit: { type: 'number', description: 'Number of items per page' },
            search: { type: 'string', description: 'Search term' }
          }
        }
      }
    }
  },
  {
    name: 'getEquipmentresourcetypeapiById',
    description: 'Get Equipment Resource Type API by ID',
    parameters: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'Equipment Resource Type API ID'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'createEquipmentresourcetypeapi',
    description: 'Create new Equipment Resource Type API',
    parameters: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Equipment Resource Type API data to create'
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateEquipmentresourcetypeapi',
    description: 'Update Equipment Resource Type API',
    parameters: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'Equipment Resource Type API ID'
        },
        data: {
          type: 'object',
          description: 'Updated Equipment Resource Type API data'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteEquipmentresourcetypeapi',
    description: 'Delete Equipment Resource Type API',
    parameters: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'Equipment Resource Type API ID'
        }
      },
      required: ['id']
    }
  }
];
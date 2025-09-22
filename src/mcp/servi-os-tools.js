// TOTVS Serviços MCP Tools
// Generated from TOTVS API Reference: https://api.totvs.com.br/referencelist

export const serviosTools = [
  {
    name: 'apontamentodevisita',
    description: 'API para a entidade Apontamento de Visita (annotation) para produtos TOTVS',
    parameters: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for Apontamento de Visita',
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
    name: 'getApontamentodevisitaById',
    description: 'Get Apontamento de Visita by ID',
    parameters: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'Apontamento de Visita ID'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'createApontamentodevisita',
    description: 'Create new Apontamento de Visita',
    parameters: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Apontamento de Visita data to create'
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateApontamentodevisita',
    description: 'Update Apontamento de Visita',
    parameters: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'Apontamento de Visita ID'
        },
        data: {
          type: 'object',
          description: 'Updated Apontamento de Visita data'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteApontamentodevisita',
    description: 'Delete Apontamento de Visita',
    parameters: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'Apontamento de Visita ID'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'apontamentodevisita',
    description: 'API para a entidade Apontamento de Visita (annotation) para produtos TOTVS',
    parameters: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for Apontamento de Visita',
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
    name: 'getApontamentodevisitaById',
    description: 'Get Apontamento de Visita by ID',
    parameters: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'Apontamento de Visita ID'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'createApontamentodevisita',
    description: 'Create new Apontamento de Visita',
    parameters: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Apontamento de Visita data to create'
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateApontamentodevisita',
    description: 'Update Apontamento de Visita',
    parameters: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'Apontamento de Visita ID'
        },
        data: {
          type: 'object',
          description: 'Updated Apontamento de Visita data'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteApontamentodevisita',
    description: 'Delete Apontamento de Visita',
    parameters: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'Apontamento de Visita ID'
        }
      },
      required: ['id']
    }
  }
];
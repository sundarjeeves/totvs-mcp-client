// TOTVS Construção e Projetos MCP Tools
// Generated from TOTVS API Reference: https://api.totvs.com.br/referencelist

export const construoeprojetosTools = [
  {
    name: 'insumosparaprojetos',
    description: 'API de insumos para projetos',
    parameters: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for Insumos para Projetos',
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
    name: 'getInsumosparaprojetosById',
    description: 'Get Insumos para Projetos by ID',
    parameters: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'Insumos para Projetos ID'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'createInsumosparaprojetos',
    description: 'Create new Insumos para Projetos',
    parameters: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Insumos para Projetos data to create'
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateInsumosparaprojetos',
    description: 'Update Insumos para Projetos',
    parameters: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'Insumos para Projetos ID'
        },
        data: {
          type: 'object',
          description: 'Updated Insumos para Projetos data'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteInsumosparaprojetos',
    description: 'Delete Insumos para Projetos',
    parameters: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'Insumos para Projetos ID'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'insumosparaprojetos',
    description: 'API de insumos para projetos',
    parameters: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for Insumos para Projetos',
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
    name: 'getInsumosparaprojetosById',
    description: 'Get Insumos para Projetos by ID',
    parameters: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'Insumos para Projetos ID'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'createInsumosparaprojetos',
    description: 'Create new Insumos para Projetos',
    parameters: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Insumos para Projetos data to create'
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateInsumosparaprojetos',
    description: 'Update Insumos para Projetos',
    parameters: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'Insumos para Projetos ID'
        },
        data: {
          type: 'object',
          description: 'Updated Insumos para Projetos data'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteInsumosparaprojetos',
    description: 'Delete Insumos para Projetos',
    parameters: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'Insumos para Projetos ID'
        }
      },
      required: ['id']
    }
  }
];
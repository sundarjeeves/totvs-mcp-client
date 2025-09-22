// TOTVS Supply Chain MCP Tools
// Generated from TOTVS API Reference: https://api.totvs.com.br/referencelist

export const supplychainTools = [
  {
    name: 'cotaodecompra',
    description: 'API para manutenção do cadastro de cotação de compra.',
    parameters: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for Cotação de Compra',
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
    name: 'getCotaodecompraById',
    description: 'Get Cotação de Compra by ID',
    parameters: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'Cotação de Compra ID'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'createCotaodecompra',
    description: 'Create new Cotação de Compra',
    parameters: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Cotação de Compra data to create'
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateCotaodecompra',
    description: 'Update Cotação de Compra',
    parameters: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'Cotação de Compra ID'
        },
        data: {
          type: 'object',
          description: 'Updated Cotação de Compra data'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteCotaodecompra',
    description: 'Delete Cotação de Compra',
    parameters: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'Cotação de Compra ID'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'cotaodecompra',
    description: 'API para manutenção do cadastro de cotação de compra.',
    parameters: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for Cotação de Compra',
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
    name: 'getCotaodecompraById',
    description: 'Get Cotação de Compra by ID',
    parameters: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'Cotação de Compra ID'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'createCotaodecompra',
    description: 'Create new Cotação de Compra',
    parameters: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Cotação de Compra data to create'
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateCotaodecompra',
    description: 'Update Cotação de Compra',
    parameters: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'Cotação de Compra ID'
        },
        data: {
          type: 'object',
          description: 'Updated Cotação de Compra data'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteCotaodecompra',
    description: 'Delete Cotação de Compra',
    parameters: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'Cotação de Compra ID'
        }
      },
      required: ['id']
    }
  }
];
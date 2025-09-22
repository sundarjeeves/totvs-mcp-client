// TOTVS Distribuição e Logística MCP Tools
// Generated from TOTVS API Reference: https://api.totvs.com.br/referencelist

export const distribuioelogsticaTools = [
  {
    name: 'pedidos',
    description: 'API de Pedidos de Venda TOTVS',
    parameters: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for Pedidos',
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
    name: 'getPedidosById',
    description: 'Get Pedidos by ID',
    parameters: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'Pedidos ID'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'createPedidos',
    description: 'Create new Pedidos',
    parameters: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Pedidos data to create'
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updatePedidos',
    description: 'Update Pedidos',
    parameters: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'Pedidos ID'
        },
        data: {
          type: 'object',
          description: 'Updated Pedidos data'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deletePedidos',
    description: 'Delete Pedidos',
    parameters: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'Pedidos ID'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'pedidos',
    description: 'API de Pedidos de Venda TOTVS',
    parameters: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for Pedidos',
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
    name: 'getPedidosById',
    description: 'Get Pedidos by ID',
    parameters: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'Pedidos ID'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'createPedidos',
    description: 'Create new Pedidos',
    parameters: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Pedidos data to create'
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updatePedidos',
    description: 'Update Pedidos',
    parameters: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'Pedidos ID'
        },
        data: {
          type: 'object',
          description: 'Updated Pedidos data'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deletePedidos',
    description: 'Delete Pedidos',
    parameters: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'Pedidos ID'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'prazopermanncia',
    description: 'API para Consulta RFB - 2.2.9 - Prazo Permanência',
    parameters: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for Prazo permanência',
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
    name: 'getPrazopermannciaById',
    description: 'Get Prazo permanência by ID',
    parameters: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'Prazo permanência ID'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'createPrazopermanncia',
    description: 'Create new Prazo permanência',
    parameters: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Prazo permanência data to create'
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updatePrazopermanncia',
    description: 'Update Prazo permanência',
    parameters: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'Prazo permanência ID'
        },
        data: {
          type: 'object',
          description: 'Updated Prazo permanência data'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deletePrazopermanncia',
    description: 'Delete Prazo permanência',
    parameters: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'Prazo permanência ID'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'prazopermanncia',
    description: 'API para Consulta RFB - 2.2.9 - Prazo Permanência',
    parameters: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for Prazo permanência',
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
    name: 'getPrazopermannciaById',
    description: 'Get Prazo permanência by ID',
    parameters: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'Prazo permanência ID'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'createPrazopermanncia',
    description: 'Create new Prazo permanência',
    parameters: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Prazo permanência data to create'
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updatePrazopermanncia',
    description: 'Update Prazo permanência',
    parameters: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'Prazo permanência ID'
        },
        data: {
          type: 'object',
          description: 'Updated Prazo permanência data'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deletePrazopermanncia',
    description: 'Delete Prazo permanência',
    parameters: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'Prazo permanência ID'
        }
      },
      required: ['id']
    }
  }
];
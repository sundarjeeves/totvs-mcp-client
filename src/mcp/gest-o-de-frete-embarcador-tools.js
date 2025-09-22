// TOTVS Gestão de Frete Embarcador MCP Tools
// Generated from TOTVS API Reference: https://api.totvs.com.br/referencelist

export const gestodefreteembarcadorTools = [
  {
    name: 'freightinvoices',
    description: 'API para o cadastro de fatura de frete no SIGAGFE - TOTVS',
    parameters: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for FreightInvoices',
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
    name: 'getFreightinvoicesById',
    description: 'Get FreightInvoices by ID',
    parameters: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'FreightInvoices ID'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'createFreightinvoices',
    description: 'Create new FreightInvoices',
    parameters: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'FreightInvoices data to create'
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateFreightinvoices',
    description: 'Update FreightInvoices',
    parameters: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'FreightInvoices ID'
        },
        data: {
          type: 'object',
          description: 'Updated FreightInvoices data'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteFreightinvoices',
    description: 'Delete FreightInvoices',
    parameters: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'FreightInvoices ID'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'freightinvoices',
    description: 'API para o cadastro de fatura de frete no SIGAGFE - TOTVS',
    parameters: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for FreightInvoices',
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
    name: 'getFreightinvoicesById',
    description: 'Get FreightInvoices by ID',
    parameters: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'FreightInvoices ID'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'createFreightinvoices',
    description: 'Create new FreightInvoices',
    parameters: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'FreightInvoices data to create'
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateFreightinvoices',
    description: 'Update FreightInvoices',
    parameters: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'FreightInvoices ID'
        },
        data: {
          type: 'object',
          description: 'Updated FreightInvoices data'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteFreightinvoices',
    description: 'Delete FreightInvoices',
    parameters: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'FreightInvoices ID'
        }
      },
      required: ['id']
    }
  }
];
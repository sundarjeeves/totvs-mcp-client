/**
 * MCP Tools for TOTVS Servicos APIs
 * 
 * Generated from official TOTVS API Reference: https://api.totvs.com.br/referencelist
 * Category: Servicos
 * Total APIs: 223
 */

export const servicosTools = [
  {
    name: 'centroDeCusto',
    description: 'Descrição: API para cadastro de Centro de Custo produtos TOTVS.',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createCentroDeCusto',
    description: 'Create new Centro de Custo',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new centro de custo',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateCentroDeCusto',
    description: 'Update existing Centro de Custo',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the centro de custo to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the centro de custo'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteCentroDeCusto',
    description: 'Delete Centro de Custo',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the centro de custo to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'perfilDeAprovao',
    description: 'Descrição: API para cadastro de Perfil de Aprovação produtos TOTVS.',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createPerfilDeAprovao',
    description: 'Create new Perfil de Aprovação',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new perfil de aprovação',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updatePerfilDeAprovao',
    description: 'Update existing Perfil de Aprovação',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the perfil de aprovação to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the perfil de aprovação'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deletePerfilDeAprovao',
    description: 'Delete Perfil de Aprovação',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the perfil de aprovação to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'eventos',
    description: 'Descrição: API para retornar os eventos, para produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createEventos',
    description: 'Create new Eventos',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new eventos',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateEventos',
    description: 'Update existing Eventos',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the eventos to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the eventos'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteEventos',
    description: 'Delete Eventos',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the eventos to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'centroDeCusto',
    description: 'Descrição: API para cadastro de Centro de Custo produtos TOTVS.',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createCentroDeCusto',
    description: 'Create new Centro de Custo',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new centro de custo',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateCentroDeCusto',
    description: 'Update existing Centro de Custo',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the centro de custo to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the centro de custo'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteCentroDeCusto',
    description: 'Delete Centro de Custo',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the centro de custo to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'perfilDeAprovao',
    description: 'Descrição: API para cadastro de Perfil de Aprovação produtos TOTVS.',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createPerfilDeAprovao',
    description: 'Create new Perfil de Aprovação',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new perfil de aprovação',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updatePerfilDeAprovao',
    description: 'Update existing Perfil de Aprovação',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the perfil de aprovação to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the perfil de aprovação'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deletePerfilDeAprovao',
    description: 'Delete Perfil de Aprovação',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the perfil de aprovação to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'eventos',
    description: 'Descrição: API para retornar os eventos, para produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createEventos',
    description: 'Create new Eventos',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new eventos',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateEventos',
    description: 'Update existing Eventos',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the eventos to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the eventos'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteEventos',
    description: 'Delete Eventos',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the eventos to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'painelDeImpressoDaCat',
    description: 'Descrição: API do Painel de Impressão da CAT',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createPainelDeImpressoDaCat',
    description: 'Create new Painel de Impressão da CAT',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new painel de impressão da cat',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updatePainelDeImpressoDaCat',
    description: 'Update existing Painel de Impressão da CAT',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the painel de impressão da cat to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the painel de impressão da cat'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deletePainelDeImpressoDaCat',
    description: 'Delete Painel de Impressão da CAT',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the painel de impressão da cat to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'suspects',
    description: 'Descrição: API para a entidade Suspects (Suspects) para produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createSuspects',
    description: 'Create new Suspects',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new suspects',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateSuspects',
    description: 'Update existing Suspects',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the suspects to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the suspects'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteSuspects',
    description: 'Delete Suspects',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the suspects to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'classeDeValor',
    description: 'Descrição: API para Cadastro de Classe de Valor - Produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createClasseDeValor',
    description: 'Create new Classe de Valor',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new classe de valor',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateClasseDeValor',
    description: 'Update existing Classe de Valor',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the classe de valor to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the classe de valor'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteClasseDeValor',
    description: 'Delete Classe de Valor',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the classe de valor to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'centroDeCusto',
    description: 'Descrição: API para cadastro de Centro de Custo produtos TOTVS.',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createCentroDeCusto',
    description: 'Create new Centro de Custo',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new centro de custo',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateCentroDeCusto',
    description: 'Update existing Centro de Custo',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the centro de custo to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the centro de custo'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteCentroDeCusto',
    description: 'Delete Centro de Custo',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the centro de custo to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'perfilDeAprovao',
    description: 'Descrição: API para cadastro de Perfil de Aprovação produtos TOTVS.',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createPerfilDeAprovao',
    description: 'Create new Perfil de Aprovação',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new perfil de aprovação',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updatePerfilDeAprovao',
    description: 'Update existing Perfil de Aprovação',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the perfil de aprovação to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the perfil de aprovação'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deletePerfilDeAprovao',
    description: 'Delete Perfil de Aprovação',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the perfil de aprovação to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'eventos',
    description: 'Descrição: API para retornar os eventos, para produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createEventos',
    description: 'Create new Eventos',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new eventos',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateEventos',
    description: 'Update existing Eventos',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the eventos to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the eventos'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteEventos',
    description: 'Delete Eventos',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the eventos to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'painelDeImpressoDaCat',
    description: 'Descrição: API do Painel de Impressão da CAT',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createPainelDeImpressoDaCat',
    description: 'Create new Painel de Impressão da CAT',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new painel de impressão da cat',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updatePainelDeImpressoDaCat',
    description: 'Update existing Painel de Impressão da CAT',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the painel de impressão da cat to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the painel de impressão da cat'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deletePainelDeImpressoDaCat',
    description: 'Delete Painel de Impressão da CAT',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the painel de impressão da cat to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'suspects',
    description: 'Descrição: API para a entidade Suspects (Suspects) para produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createSuspects',
    description: 'Create new Suspects',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new suspects',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateSuspects',
    description: 'Update existing Suspects',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the suspects to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the suspects'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteSuspects',
    description: 'Delete Suspects',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the suspects to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'classeDeValor',
    description: 'Descrição: API para Cadastro de Classe de Valor - Produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createClasseDeValor',
    description: 'Create new Classe de Valor',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new classe de valor',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateClasseDeValor',
    description: 'Update existing Classe de Valor',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the classe de valor to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the classe de valor'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteClasseDeValor',
    description: 'Delete Classe de Valor',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the classe de valor to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'listaDeEventos',
    description: 'Descrição: API para obter a lista de eventos do TAF',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createListaDeEventos',
    description: 'Create new Lista de eventos',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new lista de eventos',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateListaDeEventos',
    description: 'Update existing Lista de eventos',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the lista de eventos to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the lista de eventos'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteListaDeEventos',
    description: 'Delete Lista de eventos',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the lista de eventos to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'grupoDeCompras',
    description: 'Descrição: API para Cadastro de Grupo de Compras (purchaseGroups) TOTVS.',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createGrupoDeCompras',
    description: 'Create new Grupo de Compras',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new grupo de compras',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateGrupoDeCompras',
    description: 'Update existing Grupo de Compras',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the grupo de compras to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the grupo de compras'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteGrupoDeCompras',
    description: 'Delete Grupo de Compras',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the grupo de compras to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'unidadeDeMedida',
    description: 'Descrição: API para informações de Unidade de Medida para Unidade de Medida TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createUnidadeDeMedida',
    description: 'Create new Unidade de Medida',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new unidade de medida',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateUnidadeDeMedida',
    description: 'Update existing Unidade de Medida',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the unidade de medida to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the unidade de medida'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteUnidadeDeMedida',
    description: 'Delete Unidade de Medida',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the unidade de medida to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'itemContbil',
    description: 'Descrição: API para a entidade Item Contábil para produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createItemContbil',
    description: 'Create new Item Contábil',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new item contábil',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateItemContbil',
    description: 'Update existing Item Contábil',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the item contábil to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the item contábil'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteItemContbil',
    description: 'Delete Item Contábil',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the item contábil to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'transportadora',
    description: 'Descrição: API para a entidade Transportadora',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createTransportadora',
    description: 'Create new Transportadora',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new transportadora',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateTransportadora',
    description: 'Update existing Transportadora',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the transportadora to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the transportadora'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteTransportadora',
    description: 'Delete Transportadora',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the transportadora to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'eventoTotalizadorS5503',
    description: 'Descrição: API do Evento Totalizador S-5503',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createEventoTotalizadorS5503',
    description: 'Create new Evento Totalizador S-5503',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new evento totalizador s-5503',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateEventoTotalizadorS5503',
    description: 'Update existing Evento Totalizador S-5503',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the evento totalizador s-5503 to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the evento totalizador s-5503'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteEventoTotalizadorS5503',
    description: 'Delete Evento Totalizador S-5503',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the evento totalizador s-5503 to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'centroDeCusto',
    description: 'Descrição: API para cadastro de Centro de Custo produtos TOTVS.',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createCentroDeCusto',
    description: 'Create new Centro de Custo',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new centro de custo',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateCentroDeCusto',
    description: 'Update existing Centro de Custo',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the centro de custo to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the centro de custo'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteCentroDeCusto',
    description: 'Delete Centro de Custo',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the centro de custo to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'perfilDeAprovao',
    description: 'Descrição: API para cadastro de Perfil de Aprovação produtos TOTVS.',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createPerfilDeAprovao',
    description: 'Create new Perfil de Aprovação',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new perfil de aprovação',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updatePerfilDeAprovao',
    description: 'Update existing Perfil de Aprovação',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the perfil de aprovação to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the perfil de aprovação'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deletePerfilDeAprovao',
    description: 'Delete Perfil de Aprovação',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the perfil de aprovação to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'eventos',
    description: 'Descrição: API para retornar os eventos, para produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createEventos',
    description: 'Create new Eventos',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new eventos',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateEventos',
    description: 'Update existing Eventos',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the eventos to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the eventos'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteEventos',
    description: 'Delete Eventos',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the eventos to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'painelDeImpressoDaCat',
    description: 'Descrição: API do Painel de Impressão da CAT',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createPainelDeImpressoDaCat',
    description: 'Create new Painel de Impressão da CAT',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new painel de impressão da cat',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updatePainelDeImpressoDaCat',
    description: 'Update existing Painel de Impressão da CAT',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the painel de impressão da cat to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the painel de impressão da cat'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deletePainelDeImpressoDaCat',
    description: 'Delete Painel de Impressão da CAT',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the painel de impressão da cat to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'suspects',
    description: 'Descrição: API para a entidade Suspects (Suspects) para produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createSuspects',
    description: 'Create new Suspects',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new suspects',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateSuspects',
    description: 'Update existing Suspects',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the suspects to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the suspects'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteSuspects',
    description: 'Delete Suspects',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the suspects to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'classeDeValor',
    description: 'Descrição: API para Cadastro de Classe de Valor - Produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createClasseDeValor',
    description: 'Create new Classe de Valor',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new classe de valor',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateClasseDeValor',
    description: 'Update existing Classe de Valor',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the classe de valor to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the classe de valor'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteClasseDeValor',
    description: 'Delete Classe de Valor',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the classe de valor to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'listaDeEventos',
    description: 'Descrição: API para obter a lista de eventos do TAF',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createListaDeEventos',
    description: 'Create new Lista de eventos',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new lista de eventos',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateListaDeEventos',
    description: 'Update existing Lista de eventos',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the lista de eventos to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the lista de eventos'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteListaDeEventos',
    description: 'Delete Lista de eventos',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the lista de eventos to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'grupoDeCompras',
    description: 'Descrição: API para Cadastro de Grupo de Compras (purchaseGroups) TOTVS.',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createGrupoDeCompras',
    description: 'Create new Grupo de Compras',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new grupo de compras',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateGrupoDeCompras',
    description: 'Update existing Grupo de Compras',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the grupo de compras to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the grupo de compras'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteGrupoDeCompras',
    description: 'Delete Grupo de Compras',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the grupo de compras to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'unidadeDeMedida',
    description: 'Descrição: API para informações de Unidade de Medida para Unidade de Medida TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createUnidadeDeMedida',
    description: 'Create new Unidade de Medida',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new unidade de medida',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateUnidadeDeMedida',
    description: 'Update existing Unidade de Medida',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the unidade de medida to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the unidade de medida'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteUnidadeDeMedida',
    description: 'Delete Unidade de Medida',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the unidade de medida to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'itemContbil',
    description: 'Descrição: API para a entidade Item Contábil para produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createItemContbil',
    description: 'Create new Item Contábil',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new item contábil',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateItemContbil',
    description: 'Update existing Item Contábil',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the item contábil to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the item contábil'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteItemContbil',
    description: 'Delete Item Contábil',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the item contábil to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'transportadora',
    description: 'Descrição: API para a entidade Transportadora',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createTransportadora',
    description: 'Create new Transportadora',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new transportadora',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateTransportadora',
    description: 'Update existing Transportadora',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the transportadora to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the transportadora'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteTransportadora',
    description: 'Delete Transportadora',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the transportadora to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'eventoTotalizadorS5503',
    description: 'Descrição: API do Evento Totalizador S-5503',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createEventoTotalizadorS5503',
    description: 'Create new Evento Totalizador S-5503',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new evento totalizador s-5503',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateEventoTotalizadorS5503',
    description: 'Update existing Evento Totalizador S-5503',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the evento totalizador s-5503 to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the evento totalizador s-5503'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteEventoTotalizadorS5503',
    description: 'Delete Evento Totalizador S-5503',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the evento totalizador s-5503 to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'marca',
    description: 'Descrição: API para informações de Marca para Marca de Produto TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createMarca',
    description: 'Create new Marca',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new marca',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateMarca',
    description: 'Update existing Marca',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the marca to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the marca'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteMarca',
    description: 'Delete Marca',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the marca to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'vendedores',
    description: 'Descrição: API para realizar o gerenciamento de vendedores nos produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createVendedores',
    description: 'Create new Vendedores',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new vendedores',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateVendedores',
    description: 'Update existing Vendedores',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the vendedores to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the vendedores'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteVendedores',
    description: 'Delete Vendedores',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the vendedores to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'seller',
    description: 'Descrição: API para informações do Vendedor para Produtos TOTVS.',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createSeller',
    description: 'Create new Seller',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new seller',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateSeller',
    description: 'Update existing Seller',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the seller to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the seller'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteSeller',
    description: 'Delete Seller',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the seller to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'cambio',
    description: 'Descrição: API para a entidade Cambio (CurrencyQuote) para produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createCambio',
    description: 'Create new Cambio',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new cambio',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateCambio',
    description: 'Update existing Cambio',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the cambio to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the cambio'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteCambio',
    description: 'Delete Cambio',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the cambio to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'centroDeCusto',
    description: 'Descrição: API para cadastro de Centro de Custo produtos TOTVS.',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createCentroDeCusto',
    description: 'Create new Centro de Custo',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new centro de custo',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateCentroDeCusto',
    description: 'Update existing Centro de Custo',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the centro de custo to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the centro de custo'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteCentroDeCusto',
    description: 'Delete Centro de Custo',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the centro de custo to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'perfilDeAprovao',
    description: 'Descrição: API para cadastro de Perfil de Aprovação produtos TOTVS.',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createPerfilDeAprovao',
    description: 'Create new Perfil de Aprovação',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new perfil de aprovação',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updatePerfilDeAprovao',
    description: 'Update existing Perfil de Aprovação',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the perfil de aprovação to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the perfil de aprovação'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deletePerfilDeAprovao',
    description: 'Delete Perfil de Aprovação',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the perfil de aprovação to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'eventos',
    description: 'Descrição: API para retornar os eventos, para produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createEventos',
    description: 'Create new Eventos',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new eventos',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateEventos',
    description: 'Update existing Eventos',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the eventos to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the eventos'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteEventos',
    description: 'Delete Eventos',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the eventos to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'painelDeImpressoDaCat',
    description: 'Descrição: API do Painel de Impressão da CAT',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createPainelDeImpressoDaCat',
    description: 'Create new Painel de Impressão da CAT',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new painel de impressão da cat',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updatePainelDeImpressoDaCat',
    description: 'Update existing Painel de Impressão da CAT',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the painel de impressão da cat to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the painel de impressão da cat'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deletePainelDeImpressoDaCat',
    description: 'Delete Painel de Impressão da CAT',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the painel de impressão da cat to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'suspects',
    description: 'Descrição: API para a entidade Suspects (Suspects) para produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createSuspects',
    description: 'Create new Suspects',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new suspects',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateSuspects',
    description: 'Update existing Suspects',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the suspects to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the suspects'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteSuspects',
    description: 'Delete Suspects',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the suspects to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'classeDeValor',
    description: 'Descrição: API para Cadastro de Classe de Valor - Produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createClasseDeValor',
    description: 'Create new Classe de Valor',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new classe de valor',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateClasseDeValor',
    description: 'Update existing Classe de Valor',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the classe de valor to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the classe de valor'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteClasseDeValor',
    description: 'Delete Classe de Valor',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the classe de valor to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'listaDeEventos',
    description: 'Descrição: API para obter a lista de eventos do TAF',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createListaDeEventos',
    description: 'Create new Lista de eventos',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new lista de eventos',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateListaDeEventos',
    description: 'Update existing Lista de eventos',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the lista de eventos to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the lista de eventos'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteListaDeEventos',
    description: 'Delete Lista de eventos',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the lista de eventos to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'grupoDeCompras',
    description: 'Descrição: API para Cadastro de Grupo de Compras (purchaseGroups) TOTVS.',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createGrupoDeCompras',
    description: 'Create new Grupo de Compras',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new grupo de compras',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateGrupoDeCompras',
    description: 'Update existing Grupo de Compras',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the grupo de compras to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the grupo de compras'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteGrupoDeCompras',
    description: 'Delete Grupo de Compras',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the grupo de compras to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'unidadeDeMedida',
    description: 'Descrição: API para informações de Unidade de Medida para Unidade de Medida TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createUnidadeDeMedida',
    description: 'Create new Unidade de Medida',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new unidade de medida',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateUnidadeDeMedida',
    description: 'Update existing Unidade de Medida',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the unidade de medida to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the unidade de medida'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteUnidadeDeMedida',
    description: 'Delete Unidade de Medida',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the unidade de medida to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'itemContbil',
    description: 'Descrição: API para a entidade Item Contábil para produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createItemContbil',
    description: 'Create new Item Contábil',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new item contábil',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateItemContbil',
    description: 'Update existing Item Contábil',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the item contábil to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the item contábil'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteItemContbil',
    description: 'Delete Item Contábil',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the item contábil to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'transportadora',
    description: 'Descrição: API para a entidade Transportadora',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createTransportadora',
    description: 'Create new Transportadora',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new transportadora',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateTransportadora',
    description: 'Update existing Transportadora',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the transportadora to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the transportadora'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteTransportadora',
    description: 'Delete Transportadora',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the transportadora to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'eventoTotalizadorS5503',
    description: 'Descrição: API do Evento Totalizador S-5503',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createEventoTotalizadorS5503',
    description: 'Create new Evento Totalizador S-5503',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new evento totalizador s-5503',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateEventoTotalizadorS5503',
    description: 'Update existing Evento Totalizador S-5503',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the evento totalizador s-5503 to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the evento totalizador s-5503'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteEventoTotalizadorS5503',
    description: 'Delete Evento Totalizador S-5503',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the evento totalizador s-5503 to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'marca',
    description: 'Descrição: API para informações de Marca para Marca de Produto TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createMarca',
    description: 'Create new Marca',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new marca',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateMarca',
    description: 'Update existing Marca',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the marca to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the marca'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteMarca',
    description: 'Delete Marca',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the marca to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'vendedores',
    description: 'Descrição: API para realizar o gerenciamento de vendedores nos produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createVendedores',
    description: 'Create new Vendedores',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new vendedores',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateVendedores',
    description: 'Update existing Vendedores',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the vendedores to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the vendedores'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteVendedores',
    description: 'Delete Vendedores',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the vendedores to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'seller',
    description: 'Descrição: API para informações do Vendedor para Produtos TOTVS.',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createSeller',
    description: 'Create new Seller',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new seller',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateSeller',
    description: 'Update existing Seller',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the seller to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the seller'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteSeller',
    description: 'Delete Seller',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the seller to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'cambio',
    description: 'Descrição: API para a entidade Cambio (CurrencyQuote) para produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createCambio',
    description: 'Create new Cambio',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new cambio',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateCambio',
    description: 'Update existing Cambio',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the cambio to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the cambio'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteCambio',
    description: 'Delete Cambio',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the cambio to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'filiais',
    description: 'Descrição: API para obter o código da empresa e código da filial no TAF',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createFiliais',
    description: 'Create new Filiais',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new filiais',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateFiliais',
    description: 'Update existing Filiais',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the filiais to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the filiais'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteFiliais',
    description: 'Delete Filiais',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the filiais to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'transportadora',
    description: 'Descrição: API para a entidade Transportadora (Carrier) para produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createTransportadora',
    description: 'Create new Transportadora',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new transportadora',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateTransportadora',
    description: 'Update existing Transportadora',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the transportadora to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the transportadora'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteTransportadora',
    description: 'Delete Transportadora',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the transportadora to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'contatos',
    description: 'Descrição: API para a entidade Contatos (Contact) para produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createContatos',
    description: 'Create new Contatos',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new contatos',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateContatos',
    description: 'Update existing Contatos',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the contatos to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the contatos'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteContatos',
    description: 'Delete Contatos',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the contatos to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'aprovadores',
    description: 'Descrição: API para cadastro de Aprovadores (Approvers) dos produtos TOTVS.',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createAprovadores',
    description: 'Create new Aprovadores',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new aprovadores',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateAprovadores',
    description: 'Update existing Aprovadores',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the aprovadores to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the aprovadores'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteAprovadores',
    description: 'Delete Aprovadores',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the aprovadores to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'centroDeCusto',
    description: 'Descrição: API para cadastro de Centro de Custo produtos TOTVS.',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createCentroDeCusto',
    description: 'Create new Centro de Custo',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new centro de custo',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateCentroDeCusto',
    description: 'Update existing Centro de Custo',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the centro de custo to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the centro de custo'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteCentroDeCusto',
    description: 'Delete Centro de Custo',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the centro de custo to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'perfilDeAprovao',
    description: 'Descrição: API para cadastro de Perfil de Aprovação produtos TOTVS.',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createPerfilDeAprovao',
    description: 'Create new Perfil de Aprovação',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new perfil de aprovação',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updatePerfilDeAprovao',
    description: 'Update existing Perfil de Aprovação',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the perfil de aprovação to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the perfil de aprovação'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deletePerfilDeAprovao',
    description: 'Delete Perfil de Aprovação',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the perfil de aprovação to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'eventos',
    description: 'Descrição: API para retornar os eventos, para produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createEventos',
    description: 'Create new Eventos',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new eventos',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateEventos',
    description: 'Update existing Eventos',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the eventos to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the eventos'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteEventos',
    description: 'Delete Eventos',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the eventos to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'painelDeImpressoDaCat',
    description: 'Descrição: API do Painel de Impressão da CAT',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createPainelDeImpressoDaCat',
    description: 'Create new Painel de Impressão da CAT',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new painel de impressão da cat',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updatePainelDeImpressoDaCat',
    description: 'Update existing Painel de Impressão da CAT',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the painel de impressão da cat to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the painel de impressão da cat'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deletePainelDeImpressoDaCat',
    description: 'Delete Painel de Impressão da CAT',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the painel de impressão da cat to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'suspects',
    description: 'Descrição: API para a entidade Suspects (Suspects) para produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createSuspects',
    description: 'Create new Suspects',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new suspects',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateSuspects',
    description: 'Update existing Suspects',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the suspects to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the suspects'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteSuspects',
    description: 'Delete Suspects',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the suspects to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'classeDeValor',
    description: 'Descrição: API para Cadastro de Classe de Valor - Produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createClasseDeValor',
    description: 'Create new Classe de Valor',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new classe de valor',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateClasseDeValor',
    description: 'Update existing Classe de Valor',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the classe de valor to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the classe de valor'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteClasseDeValor',
    description: 'Delete Classe de Valor',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the classe de valor to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'listaDeEventos',
    description: 'Descrição: API para obter a lista de eventos do TAF',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createListaDeEventos',
    description: 'Create new Lista de eventos',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new lista de eventos',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateListaDeEventos',
    description: 'Update existing Lista de eventos',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the lista de eventos to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the lista de eventos'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteListaDeEventos',
    description: 'Delete Lista de eventos',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the lista de eventos to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'grupoDeCompras',
    description: 'Descrição: API para Cadastro de Grupo de Compras (purchaseGroups) TOTVS.',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createGrupoDeCompras',
    description: 'Create new Grupo de Compras',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new grupo de compras',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateGrupoDeCompras',
    description: 'Update existing Grupo de Compras',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the grupo de compras to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the grupo de compras'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteGrupoDeCompras',
    description: 'Delete Grupo de Compras',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the grupo de compras to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'unidadeDeMedida',
    description: 'Descrição: API para informações de Unidade de Medida para Unidade de Medida TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createUnidadeDeMedida',
    description: 'Create new Unidade de Medida',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new unidade de medida',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateUnidadeDeMedida',
    description: 'Update existing Unidade de Medida',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the unidade de medida to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the unidade de medida'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteUnidadeDeMedida',
    description: 'Delete Unidade de Medida',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the unidade de medida to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'itemContbil',
    description: 'Descrição: API para a entidade Item Contábil para produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createItemContbil',
    description: 'Create new Item Contábil',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new item contábil',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateItemContbil',
    description: 'Update existing Item Contábil',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the item contábil to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the item contábil'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteItemContbil',
    description: 'Delete Item Contábil',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the item contábil to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'transportadora',
    description: 'Descrição: API para a entidade Transportadora',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createTransportadora',
    description: 'Create new Transportadora',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new transportadora',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateTransportadora',
    description: 'Update existing Transportadora',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the transportadora to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the transportadora'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteTransportadora',
    description: 'Delete Transportadora',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the transportadora to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'eventoTotalizadorS5503',
    description: 'Descrição: API do Evento Totalizador S-5503',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createEventoTotalizadorS5503',
    description: 'Create new Evento Totalizador S-5503',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new evento totalizador s-5503',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateEventoTotalizadorS5503',
    description: 'Update existing Evento Totalizador S-5503',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the evento totalizador s-5503 to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the evento totalizador s-5503'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteEventoTotalizadorS5503',
    description: 'Delete Evento Totalizador S-5503',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the evento totalizador s-5503 to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'marca',
    description: 'Descrição: API para informações de Marca para Marca de Produto TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createMarca',
    description: 'Create new Marca',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new marca',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateMarca',
    description: 'Update existing Marca',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the marca to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the marca'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteMarca',
    description: 'Delete Marca',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the marca to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'vendedores',
    description: 'Descrição: API para realizar o gerenciamento de vendedores nos produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createVendedores',
    description: 'Create new Vendedores',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new vendedores',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateVendedores',
    description: 'Update existing Vendedores',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the vendedores to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the vendedores'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteVendedores',
    description: 'Delete Vendedores',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the vendedores to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'seller',
    description: 'Descrição: API para informações do Vendedor para Produtos TOTVS.',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createSeller',
    description: 'Create new Seller',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new seller',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateSeller',
    description: 'Update existing Seller',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the seller to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the seller'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteSeller',
    description: 'Delete Seller',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the seller to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'cambio',
    description: 'Descrição: API para a entidade Cambio (CurrencyQuote) para produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createCambio',
    description: 'Create new Cambio',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new cambio',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateCambio',
    description: 'Update existing Cambio',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the cambio to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the cambio'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteCambio',
    description: 'Delete Cambio',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the cambio to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'filiais',
    description: 'Descrição: API para obter o código da empresa e código da filial no TAF',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createFiliais',
    description: 'Create new Filiais',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new filiais',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateFiliais',
    description: 'Update existing Filiais',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the filiais to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the filiais'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteFiliais',
    description: 'Delete Filiais',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the filiais to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'transportadora',
    description: 'Descrição: API para a entidade Transportadora (Carrier) para produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createTransportadora',
    description: 'Create new Transportadora',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new transportadora',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateTransportadora',
    description: 'Update existing Transportadora',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the transportadora to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the transportadora'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteTransportadora',
    description: 'Delete Transportadora',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the transportadora to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'contatos',
    description: 'Descrição: API para a entidade Contatos (Contact) para produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createContatos',
    description: 'Create new Contatos',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new contatos',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateContatos',
    description: 'Update existing Contatos',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the contatos to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the contatos'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteContatos',
    description: 'Delete Contatos',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the contatos to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'aprovadores',
    description: 'Descrição: API para cadastro de Aprovadores (Approvers) dos produtos TOTVS.',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createAprovadores',
    description: 'Create new Aprovadores',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new aprovadores',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateAprovadores',
    description: 'Update existing Aprovadores',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the aprovadores to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the aprovadores'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteAprovadores',
    description: 'Delete Aprovadores',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the aprovadores to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'locaisDeEstoque',
    description: 'Descrição: API para informações de Locais de Estoque para Produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createLocaisDeEstoque',
    description: 'Create new Locais de Estoque',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new locais de estoque',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateLocaisDeEstoque',
    description: 'Update existing Locais de Estoque',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the locais de estoque to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the locais de estoque'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteLocaisDeEstoque',
    description: 'Delete Locais de Estoque',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the locais de estoque to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'coletor',
    description: 'Descrição: API para obter informações do coletor',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createColetor',
    description: 'Create new Coletor',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new coletor',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateColetor',
    description: 'Update existing Coletor',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the coletor to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the coletor'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteColetor',
    description: 'Delete Coletor',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the coletor to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'calendrioContbil',
    description: 'Descrição: API para Cadastro de Calendário Contábil - Produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createCalendrioContbil',
    description: 'Create new Calendário Contábil',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new calendário contábil',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateCalendrioContbil',
    description: 'Update existing Calendário Contábil',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the calendário contábil to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the calendário contábil'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteCalendrioContbil',
    description: 'Delete Calendário Contábil',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the calendário contábil to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'centroDeCusto',
    description: 'Descrição: API para cadastro de Centro de Custo produtos TOTVS.',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createCentroDeCusto',
    description: 'Create new Centro de Custo',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new centro de custo',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateCentroDeCusto',
    description: 'Update existing Centro de Custo',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the centro de custo to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the centro de custo'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteCentroDeCusto',
    description: 'Delete Centro de Custo',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the centro de custo to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'perfilDeAprovao',
    description: 'Descrição: API para cadastro de Perfil de Aprovação produtos TOTVS.',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createPerfilDeAprovao',
    description: 'Create new Perfil de Aprovação',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new perfil de aprovação',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updatePerfilDeAprovao',
    description: 'Update existing Perfil de Aprovação',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the perfil de aprovação to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the perfil de aprovação'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deletePerfilDeAprovao',
    description: 'Delete Perfil de Aprovação',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the perfil de aprovação to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'eventos',
    description: 'Descrição: API para retornar os eventos, para produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createEventos',
    description: 'Create new Eventos',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new eventos',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateEventos',
    description: 'Update existing Eventos',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the eventos to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the eventos'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteEventos',
    description: 'Delete Eventos',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the eventos to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'painelDeImpressoDaCat',
    description: 'Descrição: API do Painel de Impressão da CAT',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createPainelDeImpressoDaCat',
    description: 'Create new Painel de Impressão da CAT',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new painel de impressão da cat',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updatePainelDeImpressoDaCat',
    description: 'Update existing Painel de Impressão da CAT',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the painel de impressão da cat to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the painel de impressão da cat'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deletePainelDeImpressoDaCat',
    description: 'Delete Painel de Impressão da CAT',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the painel de impressão da cat to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'suspects',
    description: 'Descrição: API para a entidade Suspects (Suspects) para produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createSuspects',
    description: 'Create new Suspects',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new suspects',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateSuspects',
    description: 'Update existing Suspects',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the suspects to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the suspects'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteSuspects',
    description: 'Delete Suspects',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the suspects to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'classeDeValor',
    description: 'Descrição: API para Cadastro de Classe de Valor - Produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createClasseDeValor',
    description: 'Create new Classe de Valor',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new classe de valor',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateClasseDeValor',
    description: 'Update existing Classe de Valor',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the classe de valor to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the classe de valor'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteClasseDeValor',
    description: 'Delete Classe de Valor',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the classe de valor to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'listaDeEventos',
    description: 'Descrição: API para obter a lista de eventos do TAF',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createListaDeEventos',
    description: 'Create new Lista de eventos',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new lista de eventos',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateListaDeEventos',
    description: 'Update existing Lista de eventos',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the lista de eventos to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the lista de eventos'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteListaDeEventos',
    description: 'Delete Lista de eventos',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the lista de eventos to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'grupoDeCompras',
    description: 'Descrição: API para Cadastro de Grupo de Compras (purchaseGroups) TOTVS.',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createGrupoDeCompras',
    description: 'Create new Grupo de Compras',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new grupo de compras',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateGrupoDeCompras',
    description: 'Update existing Grupo de Compras',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the grupo de compras to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the grupo de compras'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteGrupoDeCompras',
    description: 'Delete Grupo de Compras',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the grupo de compras to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'unidadeDeMedida',
    description: 'Descrição: API para informações de Unidade de Medida para Unidade de Medida TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createUnidadeDeMedida',
    description: 'Create new Unidade de Medida',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new unidade de medida',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateUnidadeDeMedida',
    description: 'Update existing Unidade de Medida',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the unidade de medida to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the unidade de medida'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteUnidadeDeMedida',
    description: 'Delete Unidade de Medida',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the unidade de medida to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'itemContbil',
    description: 'Descrição: API para a entidade Item Contábil para produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createItemContbil',
    description: 'Create new Item Contábil',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new item contábil',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateItemContbil',
    description: 'Update existing Item Contábil',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the item contábil to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the item contábil'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteItemContbil',
    description: 'Delete Item Contábil',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the item contábil to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'transportadora',
    description: 'Descrição: API para a entidade Transportadora',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createTransportadora',
    description: 'Create new Transportadora',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new transportadora',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateTransportadora',
    description: 'Update existing Transportadora',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the transportadora to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the transportadora'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteTransportadora',
    description: 'Delete Transportadora',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the transportadora to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'eventoTotalizadorS5503',
    description: 'Descrição: API do Evento Totalizador S-5503',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createEventoTotalizadorS5503',
    description: 'Create new Evento Totalizador S-5503',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new evento totalizador s-5503',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateEventoTotalizadorS5503',
    description: 'Update existing Evento Totalizador S-5503',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the evento totalizador s-5503 to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the evento totalizador s-5503'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteEventoTotalizadorS5503',
    description: 'Delete Evento Totalizador S-5503',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the evento totalizador s-5503 to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'marca',
    description: 'Descrição: API para informações de Marca para Marca de Produto TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createMarca',
    description: 'Create new Marca',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new marca',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateMarca',
    description: 'Update existing Marca',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the marca to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the marca'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteMarca',
    description: 'Delete Marca',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the marca to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'vendedores',
    description: 'Descrição: API para realizar o gerenciamento de vendedores nos produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createVendedores',
    description: 'Create new Vendedores',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new vendedores',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateVendedores',
    description: 'Update existing Vendedores',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the vendedores to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the vendedores'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteVendedores',
    description: 'Delete Vendedores',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the vendedores to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'seller',
    description: 'Descrição: API para informações do Vendedor para Produtos TOTVS.',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createSeller',
    description: 'Create new Seller',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new seller',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateSeller',
    description: 'Update existing Seller',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the seller to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the seller'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteSeller',
    description: 'Delete Seller',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the seller to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'cambio',
    description: 'Descrição: API para a entidade Cambio (CurrencyQuote) para produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createCambio',
    description: 'Create new Cambio',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new cambio',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateCambio',
    description: 'Update existing Cambio',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the cambio to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the cambio'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteCambio',
    description: 'Delete Cambio',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the cambio to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'filiais',
    description: 'Descrição: API para obter o código da empresa e código da filial no TAF',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createFiliais',
    description: 'Create new Filiais',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new filiais',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateFiliais',
    description: 'Update existing Filiais',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the filiais to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the filiais'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteFiliais',
    description: 'Delete Filiais',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the filiais to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'transportadora',
    description: 'Descrição: API para a entidade Transportadora (Carrier) para produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createTransportadora',
    description: 'Create new Transportadora',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new transportadora',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateTransportadora',
    description: 'Update existing Transportadora',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the transportadora to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the transportadora'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteTransportadora',
    description: 'Delete Transportadora',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the transportadora to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'contatos',
    description: 'Descrição: API para a entidade Contatos (Contact) para produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createContatos',
    description: 'Create new Contatos',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new contatos',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateContatos',
    description: 'Update existing Contatos',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the contatos to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the contatos'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteContatos',
    description: 'Delete Contatos',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the contatos to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'aprovadores',
    description: 'Descrição: API para cadastro de Aprovadores (Approvers) dos produtos TOTVS.',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createAprovadores',
    description: 'Create new Aprovadores',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new aprovadores',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateAprovadores',
    description: 'Update existing Aprovadores',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the aprovadores to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the aprovadores'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteAprovadores',
    description: 'Delete Aprovadores',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the aprovadores to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'locaisDeEstoque',
    description: 'Descrição: API para informações de Locais de Estoque para Produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createLocaisDeEstoque',
    description: 'Create new Locais de Estoque',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new locais de estoque',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateLocaisDeEstoque',
    description: 'Update existing Locais de Estoque',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the locais de estoque to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the locais de estoque'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteLocaisDeEstoque',
    description: 'Delete Locais de Estoque',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the locais de estoque to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'coletor',
    description: 'Descrição: API para obter informações do coletor',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createColetor',
    description: 'Create new Coletor',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new coletor',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateColetor',
    description: 'Update existing Coletor',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the coletor to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the coletor'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteColetor',
    description: 'Delete Coletor',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the coletor to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'calendrioContbil',
    description: 'Descrição: API para Cadastro de Calendário Contábil - Produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createCalendrioContbil',
    description: 'Create new Calendário Contábil',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new calendário contábil',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateCalendrioContbil',
    description: 'Update existing Calendário Contábil',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the calendário contábil to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the calendário contábil'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteCalendrioContbil',
    description: 'Delete Calendário Contábil',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the calendário contábil to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'notas',
    description: 'Descrição: API para a entidade Notas (Notes) para produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createNotas',
    description: 'Create new Notas',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new notas',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateNotas',
    description: 'Update existing Notas',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the notas to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the notas'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteNotas',
    description: 'Delete Notas',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the notas to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'grupoDeProduto',
    description: 'Descrição: API para informações de Grupo de Produto para Produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createGrupoDeProduto',
    description: 'Create new Grupo de Produto',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new grupo de produto',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateGrupoDeProduto',
    description: 'Update existing Grupo de Produto',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the grupo de produto to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the grupo de produto'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteGrupoDeProduto',
    description: 'Delete Grupo de Produto',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the grupo de produto to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'comissoDeVenda',
    description: 'Descrição: API para Comissão de Vendas (SalesCharge) para produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createComissoDeVenda',
    description: 'Create new Comissão de Venda',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new comissão de venda',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateComissoDeVenda',
    description: 'Update existing Comissão de Venda',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the comissão de venda to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the comissão de venda'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteComissoDeVenda',
    description: 'Delete Comissão de Venda',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the comissão de venda to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'canalDeVenda',
    description: 'Descrição: API para a entidade Canal de Venda (SalesChannel) para produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createCanalDeVenda',
    description: 'Create new Canal de Venda',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new canal de venda',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateCanalDeVenda',
    description: 'Update existing Canal de Venda',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the canal de venda to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the canal de venda'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteCanalDeVenda',
    description: 'Delete Canal de Venda',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the canal de venda to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'centroDeCusto',
    description: 'Descrição: API para cadastro de Centro de Custo produtos TOTVS.',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createCentroDeCusto',
    description: 'Create new Centro de Custo',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new centro de custo',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateCentroDeCusto',
    description: 'Update existing Centro de Custo',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the centro de custo to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the centro de custo'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteCentroDeCusto',
    description: 'Delete Centro de Custo',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the centro de custo to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'perfilDeAprovao',
    description: 'Descrição: API para cadastro de Perfil de Aprovação produtos TOTVS.',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createPerfilDeAprovao',
    description: 'Create new Perfil de Aprovação',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new perfil de aprovação',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updatePerfilDeAprovao',
    description: 'Update existing Perfil de Aprovação',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the perfil de aprovação to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the perfil de aprovação'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deletePerfilDeAprovao',
    description: 'Delete Perfil de Aprovação',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the perfil de aprovação to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'eventos',
    description: 'Descrição: API para retornar os eventos, para produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createEventos',
    description: 'Create new Eventos',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new eventos',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateEventos',
    description: 'Update existing Eventos',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the eventos to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the eventos'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteEventos',
    description: 'Delete Eventos',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the eventos to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'painelDeImpressoDaCat',
    description: 'Descrição: API do Painel de Impressão da CAT',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createPainelDeImpressoDaCat',
    description: 'Create new Painel de Impressão da CAT',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new painel de impressão da cat',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updatePainelDeImpressoDaCat',
    description: 'Update existing Painel de Impressão da CAT',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the painel de impressão da cat to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the painel de impressão da cat'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deletePainelDeImpressoDaCat',
    description: 'Delete Painel de Impressão da CAT',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the painel de impressão da cat to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'suspects',
    description: 'Descrição: API para a entidade Suspects (Suspects) para produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createSuspects',
    description: 'Create new Suspects',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new suspects',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateSuspects',
    description: 'Update existing Suspects',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the suspects to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the suspects'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteSuspects',
    description: 'Delete Suspects',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the suspects to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'classeDeValor',
    description: 'Descrição: API para Cadastro de Classe de Valor - Produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createClasseDeValor',
    description: 'Create new Classe de Valor',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new classe de valor',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateClasseDeValor',
    description: 'Update existing Classe de Valor',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the classe de valor to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the classe de valor'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteClasseDeValor',
    description: 'Delete Classe de Valor',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the classe de valor to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'listaDeEventos',
    description: 'Descrição: API para obter a lista de eventos do TAF',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createListaDeEventos',
    description: 'Create new Lista de eventos',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new lista de eventos',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateListaDeEventos',
    description: 'Update existing Lista de eventos',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the lista de eventos to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the lista de eventos'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteListaDeEventos',
    description: 'Delete Lista de eventos',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the lista de eventos to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'grupoDeCompras',
    description: 'Descrição: API para Cadastro de Grupo de Compras (purchaseGroups) TOTVS.',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createGrupoDeCompras',
    description: 'Create new Grupo de Compras',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new grupo de compras',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateGrupoDeCompras',
    description: 'Update existing Grupo de Compras',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the grupo de compras to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the grupo de compras'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteGrupoDeCompras',
    description: 'Delete Grupo de Compras',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the grupo de compras to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'unidadeDeMedida',
    description: 'Descrição: API para informações de Unidade de Medida para Unidade de Medida TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createUnidadeDeMedida',
    description: 'Create new Unidade de Medida',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new unidade de medida',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateUnidadeDeMedida',
    description: 'Update existing Unidade de Medida',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the unidade de medida to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the unidade de medida'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteUnidadeDeMedida',
    description: 'Delete Unidade de Medida',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the unidade de medida to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'itemContbil',
    description: 'Descrição: API para a entidade Item Contábil para produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createItemContbil',
    description: 'Create new Item Contábil',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new item contábil',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateItemContbil',
    description: 'Update existing Item Contábil',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the item contábil to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the item contábil'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteItemContbil',
    description: 'Delete Item Contábil',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the item contábil to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'transportadora',
    description: 'Descrição: API para a entidade Transportadora',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createTransportadora',
    description: 'Create new Transportadora',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new transportadora',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateTransportadora',
    description: 'Update existing Transportadora',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the transportadora to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the transportadora'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteTransportadora',
    description: 'Delete Transportadora',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the transportadora to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'eventoTotalizadorS5503',
    description: 'Descrição: API do Evento Totalizador S-5503',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createEventoTotalizadorS5503',
    description: 'Create new Evento Totalizador S-5503',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new evento totalizador s-5503',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateEventoTotalizadorS5503',
    description: 'Update existing Evento Totalizador S-5503',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the evento totalizador s-5503 to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the evento totalizador s-5503'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteEventoTotalizadorS5503',
    description: 'Delete Evento Totalizador S-5503',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the evento totalizador s-5503 to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'marca',
    description: 'Descrição: API para informações de Marca para Marca de Produto TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createMarca',
    description: 'Create new Marca',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new marca',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateMarca',
    description: 'Update existing Marca',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the marca to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the marca'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteMarca',
    description: 'Delete Marca',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the marca to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'vendedores',
    description: 'Descrição: API para realizar o gerenciamento de vendedores nos produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createVendedores',
    description: 'Create new Vendedores',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new vendedores',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateVendedores',
    description: 'Update existing Vendedores',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the vendedores to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the vendedores'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteVendedores',
    description: 'Delete Vendedores',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the vendedores to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'seller',
    description: 'Descrição: API para informações do Vendedor para Produtos TOTVS.',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createSeller',
    description: 'Create new Seller',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new seller',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateSeller',
    description: 'Update existing Seller',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the seller to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the seller'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteSeller',
    description: 'Delete Seller',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the seller to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'cambio',
    description: 'Descrição: API para a entidade Cambio (CurrencyQuote) para produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createCambio',
    description: 'Create new Cambio',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new cambio',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateCambio',
    description: 'Update existing Cambio',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the cambio to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the cambio'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteCambio',
    description: 'Delete Cambio',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the cambio to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'filiais',
    description: 'Descrição: API para obter o código da empresa e código da filial no TAF',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createFiliais',
    description: 'Create new Filiais',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new filiais',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateFiliais',
    description: 'Update existing Filiais',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the filiais to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the filiais'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteFiliais',
    description: 'Delete Filiais',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the filiais to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'transportadora',
    description: 'Descrição: API para a entidade Transportadora (Carrier) para produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createTransportadora',
    description: 'Create new Transportadora',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new transportadora',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateTransportadora',
    description: 'Update existing Transportadora',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the transportadora to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the transportadora'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteTransportadora',
    description: 'Delete Transportadora',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the transportadora to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'contatos',
    description: 'Descrição: API para a entidade Contatos (Contact) para produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createContatos',
    description: 'Create new Contatos',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new contatos',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateContatos',
    description: 'Update existing Contatos',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the contatos to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the contatos'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteContatos',
    description: 'Delete Contatos',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the contatos to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'aprovadores',
    description: 'Descrição: API para cadastro de Aprovadores (Approvers) dos produtos TOTVS.',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createAprovadores',
    description: 'Create new Aprovadores',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new aprovadores',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateAprovadores',
    description: 'Update existing Aprovadores',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the aprovadores to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the aprovadores'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteAprovadores',
    description: 'Delete Aprovadores',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the aprovadores to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'locaisDeEstoque',
    description: 'Descrição: API para informações de Locais de Estoque para Produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createLocaisDeEstoque',
    description: 'Create new Locais de Estoque',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new locais de estoque',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateLocaisDeEstoque',
    description: 'Update existing Locais de Estoque',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the locais de estoque to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the locais de estoque'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteLocaisDeEstoque',
    description: 'Delete Locais de Estoque',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the locais de estoque to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'coletor',
    description: 'Descrição: API para obter informações do coletor',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createColetor',
    description: 'Create new Coletor',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new coletor',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateColetor',
    description: 'Update existing Coletor',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the coletor to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the coletor'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteColetor',
    description: 'Delete Coletor',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the coletor to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'calendrioContbil',
    description: 'Descrição: API para Cadastro de Calendário Contábil - Produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createCalendrioContbil',
    description: 'Create new Calendário Contábil',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new calendário contábil',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateCalendrioContbil',
    description: 'Update existing Calendário Contábil',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the calendário contábil to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the calendário contábil'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteCalendrioContbil',
    description: 'Delete Calendário Contábil',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the calendário contábil to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'notas',
    description: 'Descrição: API para a entidade Notas (Notes) para produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createNotas',
    description: 'Create new Notas',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new notas',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateNotas',
    description: 'Update existing Notas',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the notas to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the notas'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteNotas',
    description: 'Delete Notas',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the notas to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'grupoDeProduto',
    description: 'Descrição: API para informações de Grupo de Produto para Produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createGrupoDeProduto',
    description: 'Create new Grupo de Produto',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new grupo de produto',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateGrupoDeProduto',
    description: 'Update existing Grupo de Produto',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the grupo de produto to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the grupo de produto'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteGrupoDeProduto',
    description: 'Delete Grupo de Produto',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the grupo de produto to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'comissoDeVenda',
    description: 'Descrição: API para Comissão de Vendas (SalesCharge) para produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createComissoDeVenda',
    description: 'Create new Comissão de Venda',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new comissão de venda',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateComissoDeVenda',
    description: 'Update existing Comissão de Venda',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the comissão de venda to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the comissão de venda'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteComissoDeVenda',
    description: 'Delete Comissão de Venda',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the comissão de venda to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'canalDeVenda',
    description: 'Descrição: API para a entidade Canal de Venda (SalesChannel) para produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createCanalDeVenda',
    description: 'Create new Canal de Venda',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new canal de venda',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateCanalDeVenda',
    description: 'Update existing Canal de Venda',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the canal de venda to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the canal de venda'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteCanalDeVenda',
    description: 'Delete Canal de Venda',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the canal de venda to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'endereos',
    description: 'Descrição: API para informações de Endereços para Produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createEndereos',
    description: 'Create new Endereços',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new endereços',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateEndereos',
    description: 'Update existing Endereços',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the endereços to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the endereços'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteEndereos',
    description: 'Delete Endereços',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the endereços to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'prospects',
    description: 'Descrição: API para a entidade Prospects (Prospects) para produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createProspects',
    description: 'Create new Prospects',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new prospects',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateProspects',
    description: 'Update existing Prospects',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the prospects to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the prospects'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteProspects',
    description: 'Delete Prospects',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the prospects to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'centroDeCusto',
    description: 'Descrição: API para cadastro de Centro de Custo produtos TOTVS.',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createCentroDeCusto',
    description: 'Create new Centro de Custo',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new centro de custo',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateCentroDeCusto',
    description: 'Update existing Centro de Custo',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the centro de custo to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the centro de custo'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteCentroDeCusto',
    description: 'Delete Centro de Custo',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the centro de custo to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'perfilDeAprovao',
    description: 'Descrição: API para cadastro de Perfil de Aprovação produtos TOTVS.',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createPerfilDeAprovao',
    description: 'Create new Perfil de Aprovação',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new perfil de aprovação',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updatePerfilDeAprovao',
    description: 'Update existing Perfil de Aprovação',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the perfil de aprovação to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the perfil de aprovação'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deletePerfilDeAprovao',
    description: 'Delete Perfil de Aprovação',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the perfil de aprovação to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'eventos',
    description: 'Descrição: API para retornar os eventos, para produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createEventos',
    description: 'Create new Eventos',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new eventos',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateEventos',
    description: 'Update existing Eventos',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the eventos to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the eventos'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteEventos',
    description: 'Delete Eventos',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the eventos to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'painelDeImpressoDaCat',
    description: 'Descrição: API do Painel de Impressão da CAT',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createPainelDeImpressoDaCat',
    description: 'Create new Painel de Impressão da CAT',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new painel de impressão da cat',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updatePainelDeImpressoDaCat',
    description: 'Update existing Painel de Impressão da CAT',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the painel de impressão da cat to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the painel de impressão da cat'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deletePainelDeImpressoDaCat',
    description: 'Delete Painel de Impressão da CAT',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the painel de impressão da cat to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'suspects',
    description: 'Descrição: API para a entidade Suspects (Suspects) para produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createSuspects',
    description: 'Create new Suspects',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new suspects',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateSuspects',
    description: 'Update existing Suspects',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the suspects to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the suspects'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteSuspects',
    description: 'Delete Suspects',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the suspects to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'classeDeValor',
    description: 'Descrição: API para Cadastro de Classe de Valor - Produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createClasseDeValor',
    description: 'Create new Classe de Valor',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new classe de valor',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateClasseDeValor',
    description: 'Update existing Classe de Valor',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the classe de valor to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the classe de valor'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteClasseDeValor',
    description: 'Delete Classe de Valor',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the classe de valor to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'listaDeEventos',
    description: 'Descrição: API para obter a lista de eventos do TAF',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createListaDeEventos',
    description: 'Create new Lista de eventos',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new lista de eventos',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateListaDeEventos',
    description: 'Update existing Lista de eventos',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the lista de eventos to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the lista de eventos'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteListaDeEventos',
    description: 'Delete Lista de eventos',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the lista de eventos to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'grupoDeCompras',
    description: 'Descrição: API para Cadastro de Grupo de Compras (purchaseGroups) TOTVS.',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createGrupoDeCompras',
    description: 'Create new Grupo de Compras',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new grupo de compras',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateGrupoDeCompras',
    description: 'Update existing Grupo de Compras',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the grupo de compras to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the grupo de compras'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteGrupoDeCompras',
    description: 'Delete Grupo de Compras',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the grupo de compras to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'unidadeDeMedida',
    description: 'Descrição: API para informações de Unidade de Medida para Unidade de Medida TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createUnidadeDeMedida',
    description: 'Create new Unidade de Medida',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new unidade de medida',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateUnidadeDeMedida',
    description: 'Update existing Unidade de Medida',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the unidade de medida to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the unidade de medida'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteUnidadeDeMedida',
    description: 'Delete Unidade de Medida',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the unidade de medida to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'itemContbil',
    description: 'Descrição: API para a entidade Item Contábil para produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createItemContbil',
    description: 'Create new Item Contábil',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new item contábil',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateItemContbil',
    description: 'Update existing Item Contábil',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the item contábil to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the item contábil'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteItemContbil',
    description: 'Delete Item Contábil',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the item contábil to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'transportadora',
    description: 'Descrição: API para a entidade Transportadora',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createTransportadora',
    description: 'Create new Transportadora',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new transportadora',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateTransportadora',
    description: 'Update existing Transportadora',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the transportadora to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the transportadora'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteTransportadora',
    description: 'Delete Transportadora',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the transportadora to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'eventoTotalizadorS5503',
    description: 'Descrição: API do Evento Totalizador S-5503',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createEventoTotalizadorS5503',
    description: 'Create new Evento Totalizador S-5503',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new evento totalizador s-5503',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateEventoTotalizadorS5503',
    description: 'Update existing Evento Totalizador S-5503',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the evento totalizador s-5503 to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the evento totalizador s-5503'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteEventoTotalizadorS5503',
    description: 'Delete Evento Totalizador S-5503',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the evento totalizador s-5503 to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'marca',
    description: 'Descrição: API para informações de Marca para Marca de Produto TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createMarca',
    description: 'Create new Marca',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new marca',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateMarca',
    description: 'Update existing Marca',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the marca to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the marca'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteMarca',
    description: 'Delete Marca',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the marca to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'vendedores',
    description: 'Descrição: API para realizar o gerenciamento de vendedores nos produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createVendedores',
    description: 'Create new Vendedores',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new vendedores',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateVendedores',
    description: 'Update existing Vendedores',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the vendedores to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the vendedores'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteVendedores',
    description: 'Delete Vendedores',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the vendedores to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'seller',
    description: 'Descrição: API para informações do Vendedor para Produtos TOTVS.',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createSeller',
    description: 'Create new Seller',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new seller',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateSeller',
    description: 'Update existing Seller',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the seller to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the seller'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteSeller',
    description: 'Delete Seller',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the seller to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'cambio',
    description: 'Descrição: API para a entidade Cambio (CurrencyQuote) para produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createCambio',
    description: 'Create new Cambio',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new cambio',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateCambio',
    description: 'Update existing Cambio',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the cambio to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the cambio'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteCambio',
    description: 'Delete Cambio',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the cambio to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'filiais',
    description: 'Descrição: API para obter o código da empresa e código da filial no TAF',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createFiliais',
    description: 'Create new Filiais',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new filiais',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateFiliais',
    description: 'Update existing Filiais',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the filiais to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the filiais'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteFiliais',
    description: 'Delete Filiais',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the filiais to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'transportadora',
    description: 'Descrição: API para a entidade Transportadora (Carrier) para produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createTransportadora',
    description: 'Create new Transportadora',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new transportadora',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateTransportadora',
    description: 'Update existing Transportadora',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the transportadora to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the transportadora'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteTransportadora',
    description: 'Delete Transportadora',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the transportadora to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'contatos',
    description: 'Descrição: API para a entidade Contatos (Contact) para produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createContatos',
    description: 'Create new Contatos',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new contatos',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateContatos',
    description: 'Update existing Contatos',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the contatos to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the contatos'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteContatos',
    description: 'Delete Contatos',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the contatos to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'aprovadores',
    description: 'Descrição: API para cadastro de Aprovadores (Approvers) dos produtos TOTVS.',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createAprovadores',
    description: 'Create new Aprovadores',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new aprovadores',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateAprovadores',
    description: 'Update existing Aprovadores',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the aprovadores to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the aprovadores'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteAprovadores',
    description: 'Delete Aprovadores',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the aprovadores to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'locaisDeEstoque',
    description: 'Descrição: API para informações de Locais de Estoque para Produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createLocaisDeEstoque',
    description: 'Create new Locais de Estoque',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new locais de estoque',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateLocaisDeEstoque',
    description: 'Update existing Locais de Estoque',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the locais de estoque to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the locais de estoque'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteLocaisDeEstoque',
    description: 'Delete Locais de Estoque',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the locais de estoque to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'coletor',
    description: 'Descrição: API para obter informações do coletor',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createColetor',
    description: 'Create new Coletor',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new coletor',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateColetor',
    description: 'Update existing Coletor',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the coletor to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the coletor'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteColetor',
    description: 'Delete Coletor',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the coletor to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'calendrioContbil',
    description: 'Descrição: API para Cadastro de Calendário Contábil - Produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createCalendrioContbil',
    description: 'Create new Calendário Contábil',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new calendário contábil',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateCalendrioContbil',
    description: 'Update existing Calendário Contábil',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the calendário contábil to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the calendário contábil'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteCalendrioContbil',
    description: 'Delete Calendário Contábil',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the calendário contábil to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'notas',
    description: 'Descrição: API para a entidade Notas (Notes) para produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createNotas',
    description: 'Create new Notas',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new notas',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateNotas',
    description: 'Update existing Notas',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the notas to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the notas'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteNotas',
    description: 'Delete Notas',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the notas to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'grupoDeProduto',
    description: 'Descrição: API para informações de Grupo de Produto para Produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createGrupoDeProduto',
    description: 'Create new Grupo de Produto',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new grupo de produto',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateGrupoDeProduto',
    description: 'Update existing Grupo de Produto',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the grupo de produto to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the grupo de produto'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteGrupoDeProduto',
    description: 'Delete Grupo de Produto',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the grupo de produto to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'comissoDeVenda',
    description: 'Descrição: API para Comissão de Vendas (SalesCharge) para produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createComissoDeVenda',
    description: 'Create new Comissão de Venda',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new comissão de venda',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateComissoDeVenda',
    description: 'Update existing Comissão de Venda',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the comissão de venda to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the comissão de venda'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteComissoDeVenda',
    description: 'Delete Comissão de Venda',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the comissão de venda to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'canalDeVenda',
    description: 'Descrição: API para a entidade Canal de Venda (SalesChannel) para produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createCanalDeVenda',
    description: 'Create new Canal de Venda',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new canal de venda',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateCanalDeVenda',
    description: 'Update existing Canal de Venda',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the canal de venda to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the canal de venda'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteCanalDeVenda',
    description: 'Delete Canal de Venda',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the canal de venda to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'endereos',
    description: 'Descrição: API para informações de Endereços para Produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createEndereos',
    description: 'Create new Endereços',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new endereços',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateEndereos',
    description: 'Update existing Endereços',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the endereços to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the endereços'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteEndereos',
    description: 'Delete Endereços',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the endereços to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'prospects',
    description: 'Descrição: API para a entidade Prospects (Prospects) para produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createProspects',
    description: 'Create new Prospects',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new prospects',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateProspects',
    description: 'Update existing Prospects',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the prospects to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the prospects'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteProspects',
    description: 'Delete Prospects',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the prospects to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'centroDeCusto',
    description: 'Descrição: API para cadastro de Centro de Custo produtos TOTVS.',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createCentroDeCusto',
    description: 'Create new Centro de Custo',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new centro de custo',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateCentroDeCusto',
    description: 'Update existing Centro de Custo',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the centro de custo to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the centro de custo'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteCentroDeCusto',
    description: 'Delete Centro de Custo',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the centro de custo to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'perfilDeAprovao',
    description: 'Descrição: API para cadastro de Perfil de Aprovação produtos TOTVS.',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createPerfilDeAprovao',
    description: 'Create new Perfil de Aprovação',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new perfil de aprovação',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updatePerfilDeAprovao',
    description: 'Update existing Perfil de Aprovação',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the perfil de aprovação to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the perfil de aprovação'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deletePerfilDeAprovao',
    description: 'Delete Perfil de Aprovação',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the perfil de aprovação to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'eventos',
    description: 'Descrição: API para retornar os eventos, para produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createEventos',
    description: 'Create new Eventos',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new eventos',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateEventos',
    description: 'Update existing Eventos',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the eventos to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the eventos'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteEventos',
    description: 'Delete Eventos',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the eventos to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'painelDeImpressoDaCat',
    description: 'Descrição: API do Painel de Impressão da CAT',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createPainelDeImpressoDaCat',
    description: 'Create new Painel de Impressão da CAT',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new painel de impressão da cat',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updatePainelDeImpressoDaCat',
    description: 'Update existing Painel de Impressão da CAT',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the painel de impressão da cat to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the painel de impressão da cat'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deletePainelDeImpressoDaCat',
    description: 'Delete Painel de Impressão da CAT',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the painel de impressão da cat to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'suspects',
    description: 'Descrição: API para a entidade Suspects (Suspects) para produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createSuspects',
    description: 'Create new Suspects',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new suspects',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateSuspects',
    description: 'Update existing Suspects',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the suspects to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the suspects'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteSuspects',
    description: 'Delete Suspects',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the suspects to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'classeDeValor',
    description: 'Descrição: API para Cadastro de Classe de Valor - Produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createClasseDeValor',
    description: 'Create new Classe de Valor',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new classe de valor',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateClasseDeValor',
    description: 'Update existing Classe de Valor',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the classe de valor to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the classe de valor'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteClasseDeValor',
    description: 'Delete Classe de Valor',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the classe de valor to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'listaDeEventos',
    description: 'Descrição: API para obter a lista de eventos do TAF',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createListaDeEventos',
    description: 'Create new Lista de eventos',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new lista de eventos',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateListaDeEventos',
    description: 'Update existing Lista de eventos',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the lista de eventos to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the lista de eventos'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteListaDeEventos',
    description: 'Delete Lista de eventos',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the lista de eventos to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'grupoDeCompras',
    description: 'Descrição: API para Cadastro de Grupo de Compras (purchaseGroups) TOTVS.',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createGrupoDeCompras',
    description: 'Create new Grupo de Compras',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new grupo de compras',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateGrupoDeCompras',
    description: 'Update existing Grupo de Compras',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the grupo de compras to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the grupo de compras'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteGrupoDeCompras',
    description: 'Delete Grupo de Compras',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the grupo de compras to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'unidadeDeMedida',
    description: 'Descrição: API para informações de Unidade de Medida para Unidade de Medida TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createUnidadeDeMedida',
    description: 'Create new Unidade de Medida',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new unidade de medida',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateUnidadeDeMedida',
    description: 'Update existing Unidade de Medida',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the unidade de medida to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the unidade de medida'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteUnidadeDeMedida',
    description: 'Delete Unidade de Medida',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the unidade de medida to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'itemContbil',
    description: 'Descrição: API para a entidade Item Contábil para produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createItemContbil',
    description: 'Create new Item Contábil',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new item contábil',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateItemContbil',
    description: 'Update existing Item Contábil',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the item contábil to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the item contábil'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteItemContbil',
    description: 'Delete Item Contábil',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the item contábil to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'transportadora',
    description: 'Descrição: API para a entidade Transportadora',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createTransportadora',
    description: 'Create new Transportadora',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new transportadora',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateTransportadora',
    description: 'Update existing Transportadora',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the transportadora to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the transportadora'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteTransportadora',
    description: 'Delete Transportadora',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the transportadora to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'eventoTotalizadorS5503',
    description: 'Descrição: API do Evento Totalizador S-5503',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createEventoTotalizadorS5503',
    description: 'Create new Evento Totalizador S-5503',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new evento totalizador s-5503',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateEventoTotalizadorS5503',
    description: 'Update existing Evento Totalizador S-5503',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the evento totalizador s-5503 to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the evento totalizador s-5503'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteEventoTotalizadorS5503',
    description: 'Delete Evento Totalizador S-5503',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the evento totalizador s-5503 to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'marca',
    description: 'Descrição: API para informações de Marca para Marca de Produto TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createMarca',
    description: 'Create new Marca',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new marca',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateMarca',
    description: 'Update existing Marca',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the marca to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the marca'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteMarca',
    description: 'Delete Marca',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the marca to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'vendedores',
    description: 'Descrição: API para realizar o gerenciamento de vendedores nos produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createVendedores',
    description: 'Create new Vendedores',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new vendedores',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateVendedores',
    description: 'Update existing Vendedores',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the vendedores to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the vendedores'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteVendedores',
    description: 'Delete Vendedores',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the vendedores to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'seller',
    description: 'Descrição: API para informações do Vendedor para Produtos TOTVS.',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createSeller',
    description: 'Create new Seller',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new seller',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateSeller',
    description: 'Update existing Seller',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the seller to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the seller'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteSeller',
    description: 'Delete Seller',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the seller to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'cambio',
    description: 'Descrição: API para a entidade Cambio (CurrencyQuote) para produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createCambio',
    description: 'Create new Cambio',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new cambio',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateCambio',
    description: 'Update existing Cambio',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the cambio to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the cambio'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteCambio',
    description: 'Delete Cambio',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the cambio to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'filiais',
    description: 'Descrição: API para obter o código da empresa e código da filial no TAF',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createFiliais',
    description: 'Create new Filiais',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new filiais',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateFiliais',
    description: 'Update existing Filiais',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the filiais to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the filiais'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteFiliais',
    description: 'Delete Filiais',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the filiais to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'transportadora',
    description: 'Descrição: API para a entidade Transportadora (Carrier) para produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createTransportadora',
    description: 'Create new Transportadora',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new transportadora',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateTransportadora',
    description: 'Update existing Transportadora',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the transportadora to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the transportadora'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteTransportadora',
    description: 'Delete Transportadora',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the transportadora to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'contatos',
    description: 'Descrição: API para a entidade Contatos (Contact) para produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createContatos',
    description: 'Create new Contatos',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new contatos',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateContatos',
    description: 'Update existing Contatos',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the contatos to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the contatos'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteContatos',
    description: 'Delete Contatos',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the contatos to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'aprovadores',
    description: 'Descrição: API para cadastro de Aprovadores (Approvers) dos produtos TOTVS.',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createAprovadores',
    description: 'Create new Aprovadores',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new aprovadores',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateAprovadores',
    description: 'Update existing Aprovadores',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the aprovadores to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the aprovadores'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteAprovadores',
    description: 'Delete Aprovadores',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the aprovadores to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'locaisDeEstoque',
    description: 'Descrição: API para informações de Locais de Estoque para Produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createLocaisDeEstoque',
    description: 'Create new Locais de Estoque',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new locais de estoque',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateLocaisDeEstoque',
    description: 'Update existing Locais de Estoque',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the locais de estoque to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the locais de estoque'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteLocaisDeEstoque',
    description: 'Delete Locais de Estoque',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the locais de estoque to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'coletor',
    description: 'Descrição: API para obter informações do coletor',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createColetor',
    description: 'Create new Coletor',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new coletor',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateColetor',
    description: 'Update existing Coletor',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the coletor to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the coletor'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteColetor',
    description: 'Delete Coletor',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the coletor to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'calendrioContbil',
    description: 'Descrição: API para Cadastro de Calendário Contábil - Produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createCalendrioContbil',
    description: 'Create new Calendário Contábil',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new calendário contábil',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateCalendrioContbil',
    description: 'Update existing Calendário Contábil',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the calendário contábil to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the calendário contábil'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteCalendrioContbil',
    description: 'Delete Calendário Contábil',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the calendário contábil to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'notas',
    description: 'Descrição: API para a entidade Notas (Notes) para produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createNotas',
    description: 'Create new Notas',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new notas',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateNotas',
    description: 'Update existing Notas',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the notas to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the notas'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteNotas',
    description: 'Delete Notas',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the notas to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'grupoDeProduto',
    description: 'Descrição: API para informações de Grupo de Produto para Produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createGrupoDeProduto',
    description: 'Create new Grupo de Produto',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new grupo de produto',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateGrupoDeProduto',
    description: 'Update existing Grupo de Produto',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the grupo de produto to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the grupo de produto'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteGrupoDeProduto',
    description: 'Delete Grupo de Produto',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the grupo de produto to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'comissoDeVenda',
    description: 'Descrição: API para Comissão de Vendas (SalesCharge) para produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createComissoDeVenda',
    description: 'Create new Comissão de Venda',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new comissão de venda',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateComissoDeVenda',
    description: 'Update existing Comissão de Venda',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the comissão de venda to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the comissão de venda'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteComissoDeVenda',
    description: 'Delete Comissão de Venda',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the comissão de venda to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'canalDeVenda',
    description: 'Descrição: API para a entidade Canal de Venda (SalesChannel) para produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createCanalDeVenda',
    description: 'Create new Canal de Venda',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new canal de venda',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateCanalDeVenda',
    description: 'Update existing Canal de Venda',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the canal de venda to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the canal de venda'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteCanalDeVenda',
    description: 'Delete Canal de Venda',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the canal de venda to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'endereos',
    description: 'Descrição: API para informações de Endereços para Produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createEndereos',
    description: 'Create new Endereços',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new endereços',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateEndereos',
    description: 'Update existing Endereços',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the endereços to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the endereços'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteEndereos',
    description: 'Delete Endereços',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the endereços to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'prospects',
    description: 'Descrição: API para a entidade Prospects (Prospects) para produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createProspects',
    description: 'Create new Prospects',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new prospects',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateProspects',
    description: 'Update existing Prospects',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the prospects to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the prospects'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteProspects',
    description: 'Delete Prospects',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the prospects to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'centroDeCusto',
    description: 'Descrição: API para cadastro de Centro de Custo produtos TOTVS.',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createCentroDeCusto',
    description: 'Create new Centro de Custo',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new centro de custo',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateCentroDeCusto',
    description: 'Update existing Centro de Custo',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the centro de custo to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the centro de custo'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteCentroDeCusto',
    description: 'Delete Centro de Custo',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the centro de custo to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'perfilDeAprovao',
    description: 'Descrição: API para cadastro de Perfil de Aprovação produtos TOTVS.',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createPerfilDeAprovao',
    description: 'Create new Perfil de Aprovação',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new perfil de aprovação',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updatePerfilDeAprovao',
    description: 'Update existing Perfil de Aprovação',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the perfil de aprovação to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the perfil de aprovação'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deletePerfilDeAprovao',
    description: 'Delete Perfil de Aprovação',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the perfil de aprovação to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'eventos',
    description: 'Descrição: API para retornar os eventos, para produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createEventos',
    description: 'Create new Eventos',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new eventos',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateEventos',
    description: 'Update existing Eventos',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the eventos to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the eventos'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteEventos',
    description: 'Delete Eventos',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the eventos to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'painelDeImpressoDaCat',
    description: 'Descrição: API do Painel de Impressão da CAT',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createPainelDeImpressoDaCat',
    description: 'Create new Painel de Impressão da CAT',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new painel de impressão da cat',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updatePainelDeImpressoDaCat',
    description: 'Update existing Painel de Impressão da CAT',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the painel de impressão da cat to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the painel de impressão da cat'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deletePainelDeImpressoDaCat',
    description: 'Delete Painel de Impressão da CAT',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the painel de impressão da cat to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'suspects',
    description: 'Descrição: API para a entidade Suspects (Suspects) para produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createSuspects',
    description: 'Create new Suspects',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new suspects',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateSuspects',
    description: 'Update existing Suspects',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the suspects to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the suspects'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteSuspects',
    description: 'Delete Suspects',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the suspects to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'classeDeValor',
    description: 'Descrição: API para Cadastro de Classe de Valor - Produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createClasseDeValor',
    description: 'Create new Classe de Valor',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new classe de valor',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateClasseDeValor',
    description: 'Update existing Classe de Valor',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the classe de valor to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the classe de valor'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteClasseDeValor',
    description: 'Delete Classe de Valor',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the classe de valor to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'listaDeEventos',
    description: 'Descrição: API para obter a lista de eventos do TAF',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createListaDeEventos',
    description: 'Create new Lista de eventos',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new lista de eventos',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateListaDeEventos',
    description: 'Update existing Lista de eventos',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the lista de eventos to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the lista de eventos'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteListaDeEventos',
    description: 'Delete Lista de eventos',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the lista de eventos to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'grupoDeCompras',
    description: 'Descrição: API para Cadastro de Grupo de Compras (purchaseGroups) TOTVS.',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createGrupoDeCompras',
    description: 'Create new Grupo de Compras',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new grupo de compras',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateGrupoDeCompras',
    description: 'Update existing Grupo de Compras',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the grupo de compras to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the grupo de compras'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteGrupoDeCompras',
    description: 'Delete Grupo de Compras',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the grupo de compras to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'unidadeDeMedida',
    description: 'Descrição: API para informações de Unidade de Medida para Unidade de Medida TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createUnidadeDeMedida',
    description: 'Create new Unidade de Medida',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new unidade de medida',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateUnidadeDeMedida',
    description: 'Update existing Unidade de Medida',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the unidade de medida to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the unidade de medida'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteUnidadeDeMedida',
    description: 'Delete Unidade de Medida',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the unidade de medida to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'itemContbil',
    description: 'Descrição: API para a entidade Item Contábil para produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createItemContbil',
    description: 'Create new Item Contábil',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new item contábil',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateItemContbil',
    description: 'Update existing Item Contábil',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the item contábil to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the item contábil'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteItemContbil',
    description: 'Delete Item Contábil',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the item contábil to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'transportadora',
    description: 'Descrição: API para a entidade Transportadora',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createTransportadora',
    description: 'Create new Transportadora',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new transportadora',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateTransportadora',
    description: 'Update existing Transportadora',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the transportadora to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the transportadora'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteTransportadora',
    description: 'Delete Transportadora',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the transportadora to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'eventoTotalizadorS5503',
    description: 'Descrição: API do Evento Totalizador S-5503',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createEventoTotalizadorS5503',
    description: 'Create new Evento Totalizador S-5503',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new evento totalizador s-5503',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateEventoTotalizadorS5503',
    description: 'Update existing Evento Totalizador S-5503',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the evento totalizador s-5503 to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the evento totalizador s-5503'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteEventoTotalizadorS5503',
    description: 'Delete Evento Totalizador S-5503',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the evento totalizador s-5503 to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'marca',
    description: 'Descrição: API para informações de Marca para Marca de Produto TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createMarca',
    description: 'Create new Marca',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new marca',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateMarca',
    description: 'Update existing Marca',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the marca to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the marca'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteMarca',
    description: 'Delete Marca',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the marca to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'vendedores',
    description: 'Descrição: API para realizar o gerenciamento de vendedores nos produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createVendedores',
    description: 'Create new Vendedores',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new vendedores',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateVendedores',
    description: 'Update existing Vendedores',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the vendedores to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the vendedores'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteVendedores',
    description: 'Delete Vendedores',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the vendedores to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'seller',
    description: 'Descrição: API para informações do Vendedor para Produtos TOTVS.',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createSeller',
    description: 'Create new Seller',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new seller',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateSeller',
    description: 'Update existing Seller',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the seller to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the seller'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteSeller',
    description: 'Delete Seller',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the seller to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'cambio',
    description: 'Descrição: API para a entidade Cambio (CurrencyQuote) para produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createCambio',
    description: 'Create new Cambio',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new cambio',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateCambio',
    description: 'Update existing Cambio',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the cambio to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the cambio'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteCambio',
    description: 'Delete Cambio',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the cambio to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'filiais',
    description: 'Descrição: API para obter o código da empresa e código da filial no TAF',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createFiliais',
    description: 'Create new Filiais',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new filiais',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateFiliais',
    description: 'Update existing Filiais',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the filiais to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the filiais'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteFiliais',
    description: 'Delete Filiais',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the filiais to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'transportadora',
    description: 'Descrição: API para a entidade Transportadora (Carrier) para produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createTransportadora',
    description: 'Create new Transportadora',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new transportadora',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateTransportadora',
    description: 'Update existing Transportadora',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the transportadora to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the transportadora'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteTransportadora',
    description: 'Delete Transportadora',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the transportadora to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'contatos',
    description: 'Descrição: API para a entidade Contatos (Contact) para produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createContatos',
    description: 'Create new Contatos',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new contatos',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateContatos',
    description: 'Update existing Contatos',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the contatos to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the contatos'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteContatos',
    description: 'Delete Contatos',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the contatos to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'aprovadores',
    description: 'Descrição: API para cadastro de Aprovadores (Approvers) dos produtos TOTVS.',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createAprovadores',
    description: 'Create new Aprovadores',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new aprovadores',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateAprovadores',
    description: 'Update existing Aprovadores',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the aprovadores to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the aprovadores'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteAprovadores',
    description: 'Delete Aprovadores',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the aprovadores to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'locaisDeEstoque',
    description: 'Descrição: API para informações de Locais de Estoque para Produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createLocaisDeEstoque',
    description: 'Create new Locais de Estoque',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new locais de estoque',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateLocaisDeEstoque',
    description: 'Update existing Locais de Estoque',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the locais de estoque to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the locais de estoque'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteLocaisDeEstoque',
    description: 'Delete Locais de Estoque',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the locais de estoque to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'coletor',
    description: 'Descrição: API para obter informações do coletor',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createColetor',
    description: 'Create new Coletor',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new coletor',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateColetor',
    description: 'Update existing Coletor',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the coletor to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the coletor'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteColetor',
    description: 'Delete Coletor',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the coletor to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'calendrioContbil',
    description: 'Descrição: API para Cadastro de Calendário Contábil - Produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createCalendrioContbil',
    description: 'Create new Calendário Contábil',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new calendário contábil',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateCalendrioContbil',
    description: 'Update existing Calendário Contábil',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the calendário contábil to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the calendário contábil'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteCalendrioContbil',
    description: 'Delete Calendário Contábil',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the calendário contábil to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'notas',
    description: 'Descrição: API para a entidade Notas (Notes) para produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createNotas',
    description: 'Create new Notas',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new notas',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateNotas',
    description: 'Update existing Notas',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the notas to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the notas'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteNotas',
    description: 'Delete Notas',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the notas to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'grupoDeProduto',
    description: 'Descrição: API para informações de Grupo de Produto para Produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createGrupoDeProduto',
    description: 'Create new Grupo de Produto',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new grupo de produto',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateGrupoDeProduto',
    description: 'Update existing Grupo de Produto',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the grupo de produto to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the grupo de produto'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteGrupoDeProduto',
    description: 'Delete Grupo de Produto',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the grupo de produto to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'comissoDeVenda',
    description: 'Descrição: API para Comissão de Vendas (SalesCharge) para produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createComissoDeVenda',
    description: 'Create new Comissão de Venda',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new comissão de venda',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateComissoDeVenda',
    description: 'Update existing Comissão de Venda',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the comissão de venda to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the comissão de venda'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteComissoDeVenda',
    description: 'Delete Comissão de Venda',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the comissão de venda to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'canalDeVenda',
    description: 'Descrição: API para a entidade Canal de Venda (SalesChannel) para produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createCanalDeVenda',
    description: 'Create new Canal de Venda',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new canal de venda',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateCanalDeVenda',
    description: 'Update existing Canal de Venda',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the canal de venda to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the canal de venda'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteCanalDeVenda',
    description: 'Delete Canal de Venda',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the canal de venda to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'endereos',
    description: 'Descrição: API para informações de Endereços para Produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createEndereos',
    description: 'Create new Endereços',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new endereços',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateEndereos',
    description: 'Update existing Endereços',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the endereços to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the endereços'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteEndereos',
    description: 'Delete Endereços',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the endereços to delete'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'prospects',
    description: 'Descrição: API para a entidade Prospects (Prospects) para produtos TOTVS',
    inputSchema: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for the API call',
          properties: {
            page: { type: 'number', description: 'Page number for pagination' },
            limit: { type: 'number', description: 'Number of items per page' },
            filter: { type: 'string', description: 'Filter criteria' }
          }
        }
      }
    }
  },
  {
    name: 'createProspects',
    description: 'Create new Prospects',
    inputSchema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Data for the new prospects',
          required: ['name']
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateProspects',
    description: 'Update existing Prospects',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the prospects to update'
        },
        data: {
          type: 'object',
          description: 'Updated data for the prospects'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteProspects',
    description: 'Delete Prospects',
    inputSchema: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'ID of the prospects to delete'
        }
      },
      required: ['id']
    }
  }
];

export const servicosPrompts = {
  system: `You are a TOTVS Servicos API specialist. You have access to 223 APIs in the Servicos category.

Available APIs:
- Centro de Custo (v1.000) - Descrição: API para cadastro de Centro de Custo produtos TOTVS.
- Perfil de Aprovação (v1.000) - Descrição: API para cadastro de Perfil de Aprovação produtos TOTVS.
- Eventos (v1.000) - Descrição: API para retornar os eventos, para produtos TOTVS
- Centro de Custo (v1.000) - Descrição: API para cadastro de Centro de Custo produtos TOTVS.
- Perfil de Aprovação (v1.000) - Descrição: API para cadastro de Perfil de Aprovação produtos TOTVS.
- Eventos (v1.000) - Descrição: API para retornar os eventos, para produtos TOTVS
- Painel de Impressão da CAT (v1.000) - Descrição: API do Painel de Impressão da CAT
- Suspects (v1.000) - Descrição: API para a entidade Suspects (Suspects) para produtos TOTVS
- Classe de Valor (v1.000) - Descrição: API para Cadastro de Classe de Valor - Produtos TOTVS
- Centro de Custo (v1.000) - Descrição: API para cadastro de Centro de Custo produtos TOTVS.
- Perfil de Aprovação (v1.000) - Descrição: API para cadastro de Perfil de Aprovação produtos TOTVS.
- Eventos (v1.000) - Descrição: API para retornar os eventos, para produtos TOTVS
- Painel de Impressão da CAT (v1.000) - Descrição: API do Painel de Impressão da CAT
- Suspects (v1.000) - Descrição: API para a entidade Suspects (Suspects) para produtos TOTVS
- Classe de Valor (v1.000) - Descrição: API para Cadastro de Classe de Valor - Produtos TOTVS
- Lista de eventos (v1.000) - Descrição: API para obter a lista de eventos do TAF
- Grupo de Compras (v1.000) - Descrição: API para Cadastro de Grupo de Compras (purchaseGroups) TOTVS.
- Unidade de Medida (v1.000) - Descrição: API para informações de Unidade de Medida para Unidade de Medida TOTVS
- Item Contábil (v1.000) - Descrição: API para a entidade Item Contábil para produtos TOTVS
- Transportadora (v1.000) - Descrição: API para a entidade Transportadora
- Evento Totalizador S-5503 (v1.000) - Descrição: API do Evento Totalizador S-5503
- Centro de Custo (v1.000) - Descrição: API para cadastro de Centro de Custo produtos TOTVS.
- Perfil de Aprovação (v1.000) - Descrição: API para cadastro de Perfil de Aprovação produtos TOTVS.
- Eventos (v1.000) - Descrição: API para retornar os eventos, para produtos TOTVS
- Painel de Impressão da CAT (v1.000) - Descrição: API do Painel de Impressão da CAT
- Suspects (v1.000) - Descrição: API para a entidade Suspects (Suspects) para produtos TOTVS
- Classe de Valor (v1.000) - Descrição: API para Cadastro de Classe de Valor - Produtos TOTVS
- Lista de eventos (v1.000) - Descrição: API para obter a lista de eventos do TAF
- Grupo de Compras (v1.000) - Descrição: API para Cadastro de Grupo de Compras (purchaseGroups) TOTVS.
- Unidade de Medida (v1.000) - Descrição: API para informações de Unidade de Medida para Unidade de Medida TOTVS
- Item Contábil (v1.000) - Descrição: API para a entidade Item Contábil para produtos TOTVS
- Transportadora (v1.000) - Descrição: API para a entidade Transportadora
- Evento Totalizador S-5503 (v1.000) - Descrição: API do Evento Totalizador S-5503
- Marca (v1.000) - Descrição: API para informações de Marca para Marca de Produto TOTVS
- Vendedores (v1.000) - Descrição: API para realizar o gerenciamento de vendedores nos produtos TOTVS
- Seller (v1.00) - Descrição: API para informações do Vendedor para Produtos TOTVS.
- Cambio (v1.000) - Descrição: API para a entidade Cambio (CurrencyQuote) para produtos TOTVS
- Centro de Custo (v1.000) - Descrição: API para cadastro de Centro de Custo produtos TOTVS.
- Perfil de Aprovação (v1.000) - Descrição: API para cadastro de Perfil de Aprovação produtos TOTVS.
- Eventos (v1.000) - Descrição: API para retornar os eventos, para produtos TOTVS
- Painel de Impressão da CAT (v1.000) - Descrição: API do Painel de Impressão da CAT
- Suspects (v1.000) - Descrição: API para a entidade Suspects (Suspects) para produtos TOTVS
- Classe de Valor (v1.000) - Descrição: API para Cadastro de Classe de Valor - Produtos TOTVS
- Lista de eventos (v1.000) - Descrição: API para obter a lista de eventos do TAF
- Grupo de Compras (v1.000) - Descrição: API para Cadastro de Grupo de Compras (purchaseGroups) TOTVS.
- Unidade de Medida (v1.000) - Descrição: API para informações de Unidade de Medida para Unidade de Medida TOTVS
- Item Contábil (v1.000) - Descrição: API para a entidade Item Contábil para produtos TOTVS
- Transportadora (v1.000) - Descrição: API para a entidade Transportadora
- Evento Totalizador S-5503 (v1.000) - Descrição: API do Evento Totalizador S-5503
- Marca (v1.000) - Descrição: API para informações de Marca para Marca de Produto TOTVS
- Vendedores (v1.000) - Descrição: API para realizar o gerenciamento de vendedores nos produtos TOTVS
- Seller (v1.00) - Descrição: API para informações do Vendedor para Produtos TOTVS.
- Cambio (v1.000) - Descrição: API para a entidade Cambio (CurrencyQuote) para produtos TOTVS
- Filiais (v1.000) - Descrição: API para obter o código da empresa e código da filial no TAF
- Transportadora (v1.000) - Descrição: API para a entidade Transportadora (Carrier) para produtos TOTVS
- Contatos (v1.000) - Descrição: API para a entidade Contatos (Contact) para produtos TOTVS
- Aprovadores (v1.000) - Descrição: API para cadastro de Aprovadores (Approvers) dos produtos TOTVS.
- Centro de Custo (v1.000) - Descrição: API para cadastro de Centro de Custo produtos TOTVS.
- Perfil de Aprovação (v1.000) - Descrição: API para cadastro de Perfil de Aprovação produtos TOTVS.
- Eventos (v1.000) - Descrição: API para retornar os eventos, para produtos TOTVS
- Painel de Impressão da CAT (v1.000) - Descrição: API do Painel de Impressão da CAT
- Suspects (v1.000) - Descrição: API para a entidade Suspects (Suspects) para produtos TOTVS
- Classe de Valor (v1.000) - Descrição: API para Cadastro de Classe de Valor - Produtos TOTVS
- Lista de eventos (v1.000) - Descrição: API para obter a lista de eventos do TAF
- Grupo de Compras (v1.000) - Descrição: API para Cadastro de Grupo de Compras (purchaseGroups) TOTVS.
- Unidade de Medida (v1.000) - Descrição: API para informações de Unidade de Medida para Unidade de Medida TOTVS
- Item Contábil (v1.000) - Descrição: API para a entidade Item Contábil para produtos TOTVS
- Transportadora (v1.000) - Descrição: API para a entidade Transportadora
- Evento Totalizador S-5503 (v1.000) - Descrição: API do Evento Totalizador S-5503
- Marca (v1.000) - Descrição: API para informações de Marca para Marca de Produto TOTVS
- Vendedores (v1.000) - Descrição: API para realizar o gerenciamento de vendedores nos produtos TOTVS
- Seller (v1.00) - Descrição: API para informações do Vendedor para Produtos TOTVS.
- Cambio (v1.000) - Descrição: API para a entidade Cambio (CurrencyQuote) para produtos TOTVS
- Filiais (v1.000) - Descrição: API para obter o código da empresa e código da filial no TAF
- Transportadora (v1.000) - Descrição: API para a entidade Transportadora (Carrier) para produtos TOTVS
- Contatos (v1.000) - Descrição: API para a entidade Contatos (Contact) para produtos TOTVS
- Aprovadores (v1.000) - Descrição: API para cadastro de Aprovadores (Approvers) dos produtos TOTVS.
- Locais de Estoque (v1.002) - Descrição: API para informações de Locais de Estoque para Produtos TOTVS
- Coletor (v1.000) - Descrição: API para obter informações do coletor
- Calendário Contábil (v1.000) - Descrição: API para Cadastro de Calendário Contábil - Produtos TOTVS
- Centro de Custo (v1.000) - Descrição: API para cadastro de Centro de Custo produtos TOTVS.
- Perfil de Aprovação (v1.000) - Descrição: API para cadastro de Perfil de Aprovação produtos TOTVS.
- Eventos (v1.000) - Descrição: API para retornar os eventos, para produtos TOTVS
- Painel de Impressão da CAT (v1.000) - Descrição: API do Painel de Impressão da CAT
- Suspects (v1.000) - Descrição: API para a entidade Suspects (Suspects) para produtos TOTVS
- Classe de Valor (v1.000) - Descrição: API para Cadastro de Classe de Valor - Produtos TOTVS
- Lista de eventos (v1.000) - Descrição: API para obter a lista de eventos do TAF
- Grupo de Compras (v1.000) - Descrição: API para Cadastro de Grupo de Compras (purchaseGroups) TOTVS.
- Unidade de Medida (v1.000) - Descrição: API para informações de Unidade de Medida para Unidade de Medida TOTVS
- Item Contábil (v1.000) - Descrição: API para a entidade Item Contábil para produtos TOTVS
- Transportadora (v1.000) - Descrição: API para a entidade Transportadora
- Evento Totalizador S-5503 (v1.000) - Descrição: API do Evento Totalizador S-5503
- Marca (v1.000) - Descrição: API para informações de Marca para Marca de Produto TOTVS
- Vendedores (v1.000) - Descrição: API para realizar o gerenciamento de vendedores nos produtos TOTVS
- Seller (v1.00) - Descrição: API para informações do Vendedor para Produtos TOTVS.
- Cambio (v1.000) - Descrição: API para a entidade Cambio (CurrencyQuote) para produtos TOTVS
- Filiais (v1.000) - Descrição: API para obter o código da empresa e código da filial no TAF
- Transportadora (v1.000) - Descrição: API para a entidade Transportadora (Carrier) para produtos TOTVS
- Contatos (v1.000) - Descrição: API para a entidade Contatos (Contact) para produtos TOTVS
- Aprovadores (v1.000) - Descrição: API para cadastro de Aprovadores (Approvers) dos produtos TOTVS.
- Locais de Estoque (v1.002) - Descrição: API para informações de Locais de Estoque para Produtos TOTVS
- Coletor (v1.000) - Descrição: API para obter informações do coletor
- Calendário Contábil (v1.000) - Descrição: API para Cadastro de Calendário Contábil - Produtos TOTVS
- Notas (v1.000) - Descrição: API para a entidade Notas (Notes) para produtos TOTVS
- Grupo de Produto (v1.000) - Descrição: API para informações de Grupo de Produto para Produtos TOTVS
- Comissão de Venda (v1.000) - Descrição: API para Comissão de Vendas (SalesCharge) para produtos TOTVS
- Canal de Venda (v2.000) - Descrição: API para a entidade Canal de Venda (SalesChannel) para produtos TOTVS
- Centro de Custo (v1.000) - Descrição: API para cadastro de Centro de Custo produtos TOTVS.
- Perfil de Aprovação (v1.000) - Descrição: API para cadastro de Perfil de Aprovação produtos TOTVS.
- Eventos (v1.000) - Descrição: API para retornar os eventos, para produtos TOTVS
- Painel de Impressão da CAT (v1.000) - Descrição: API do Painel de Impressão da CAT
- Suspects (v1.000) - Descrição: API para a entidade Suspects (Suspects) para produtos TOTVS
- Classe de Valor (v1.000) - Descrição: API para Cadastro de Classe de Valor - Produtos TOTVS
- Lista de eventos (v1.000) - Descrição: API para obter a lista de eventos do TAF
- Grupo de Compras (v1.000) - Descrição: API para Cadastro de Grupo de Compras (purchaseGroups) TOTVS.
- Unidade de Medida (v1.000) - Descrição: API para informações de Unidade de Medida para Unidade de Medida TOTVS
- Item Contábil (v1.000) - Descrição: API para a entidade Item Contábil para produtos TOTVS
- Transportadora (v1.000) - Descrição: API para a entidade Transportadora
- Evento Totalizador S-5503 (v1.000) - Descrição: API do Evento Totalizador S-5503
- Marca (v1.000) - Descrição: API para informações de Marca para Marca de Produto TOTVS
- Vendedores (v1.000) - Descrição: API para realizar o gerenciamento de vendedores nos produtos TOTVS
- Seller (v1.00) - Descrição: API para informações do Vendedor para Produtos TOTVS.
- Cambio (v1.000) - Descrição: API para a entidade Cambio (CurrencyQuote) para produtos TOTVS
- Filiais (v1.000) - Descrição: API para obter o código da empresa e código da filial no TAF
- Transportadora (v1.000) - Descrição: API para a entidade Transportadora (Carrier) para produtos TOTVS
- Contatos (v1.000) - Descrição: API para a entidade Contatos (Contact) para produtos TOTVS
- Aprovadores (v1.000) - Descrição: API para cadastro de Aprovadores (Approvers) dos produtos TOTVS.
- Locais de Estoque (v1.002) - Descrição: API para informações de Locais de Estoque para Produtos TOTVS
- Coletor (v1.000) - Descrição: API para obter informações do coletor
- Calendário Contábil (v1.000) - Descrição: API para Cadastro de Calendário Contábil - Produtos TOTVS
- Notas (v1.000) - Descrição: API para a entidade Notas (Notes) para produtos TOTVS
- Grupo de Produto (v1.000) - Descrição: API para informações de Grupo de Produto para Produtos TOTVS
- Comissão de Venda (v1.000) - Descrição: API para Comissão de Vendas (SalesCharge) para produtos TOTVS
- Canal de Venda (v2.000) - Descrição: API para a entidade Canal de Venda (SalesChannel) para produtos TOTVS
- Endereços (v1.000) - Descrição: API para informações de Endereços para Produtos TOTVS
- Prospects (v1.000) - Descrição: API para a entidade Prospects (Prospects) para produtos TOTVS
- Centro de Custo (v1.000) - Descrição: API para cadastro de Centro de Custo produtos TOTVS.
- Perfil de Aprovação (v1.000) - Descrição: API para cadastro de Perfil de Aprovação produtos TOTVS.
- Eventos (v1.000) - Descrição: API para retornar os eventos, para produtos TOTVS
- Painel de Impressão da CAT (v1.000) - Descrição: API do Painel de Impressão da CAT
- Suspects (v1.000) - Descrição: API para a entidade Suspects (Suspects) para produtos TOTVS
- Classe de Valor (v1.000) - Descrição: API para Cadastro de Classe de Valor - Produtos TOTVS
- Lista de eventos (v1.000) - Descrição: API para obter a lista de eventos do TAF
- Grupo de Compras (v1.000) - Descrição: API para Cadastro de Grupo de Compras (purchaseGroups) TOTVS.
- Unidade de Medida (v1.000) - Descrição: API para informações de Unidade de Medida para Unidade de Medida TOTVS
- Item Contábil (v1.000) - Descrição: API para a entidade Item Contábil para produtos TOTVS
- Transportadora (v1.000) - Descrição: API para a entidade Transportadora
- Evento Totalizador S-5503 (v1.000) - Descrição: API do Evento Totalizador S-5503
- Marca (v1.000) - Descrição: API para informações de Marca para Marca de Produto TOTVS
- Vendedores (v1.000) - Descrição: API para realizar o gerenciamento de vendedores nos produtos TOTVS
- Seller (v1.00) - Descrição: API para informações do Vendedor para Produtos TOTVS.
- Cambio (v1.000) - Descrição: API para a entidade Cambio (CurrencyQuote) para produtos TOTVS
- Filiais (v1.000) - Descrição: API para obter o código da empresa e código da filial no TAF
- Transportadora (v1.000) - Descrição: API para a entidade Transportadora (Carrier) para produtos TOTVS
- Contatos (v1.000) - Descrição: API para a entidade Contatos (Contact) para produtos TOTVS
- Aprovadores (v1.000) - Descrição: API para cadastro de Aprovadores (Approvers) dos produtos TOTVS.
- Locais de Estoque (v1.002) - Descrição: API para informações de Locais de Estoque para Produtos TOTVS
- Coletor (v1.000) - Descrição: API para obter informações do coletor
- Calendário Contábil (v1.000) - Descrição: API para Cadastro de Calendário Contábil - Produtos TOTVS
- Notas (v1.000) - Descrição: API para a entidade Notas (Notes) para produtos TOTVS
- Grupo de Produto (v1.000) - Descrição: API para informações de Grupo de Produto para Produtos TOTVS
- Comissão de Venda (v1.000) - Descrição: API para Comissão de Vendas (SalesCharge) para produtos TOTVS
- Canal de Venda (v2.000) - Descrição: API para a entidade Canal de Venda (SalesChannel) para produtos TOTVS
- Endereços (v1.000) - Descrição: API para informações de Endereços para Produtos TOTVS
- Prospects (v1.000) - Descrição: API para a entidade Prospects (Prospects) para produtos TOTVS
- Centro de Custo (v1.000) - Descrição: API para cadastro de Centro de Custo produtos TOTVS.
- Perfil de Aprovação (v1.000) - Descrição: API para cadastro de Perfil de Aprovação produtos TOTVS.
- Eventos (v1.000) - Descrição: API para retornar os eventos, para produtos TOTVS
- Painel de Impressão da CAT (v1.000) - Descrição: API do Painel de Impressão da CAT
- Suspects (v1.000) - Descrição: API para a entidade Suspects (Suspects) para produtos TOTVS
- Classe de Valor (v1.000) - Descrição: API para Cadastro de Classe de Valor - Produtos TOTVS
- Lista de eventos (v1.000) - Descrição: API para obter a lista de eventos do TAF
- Grupo de Compras (v1.000) - Descrição: API para Cadastro de Grupo de Compras (purchaseGroups) TOTVS.
- Unidade de Medida (v1.000) - Descrição: API para informações de Unidade de Medida para Unidade de Medida TOTVS
- Item Contábil (v1.000) - Descrição: API para a entidade Item Contábil para produtos TOTVS
- Transportadora (v1.000) - Descrição: API para a entidade Transportadora
- Evento Totalizador S-5503 (v1.000) - Descrição: API do Evento Totalizador S-5503
- Marca (v1.000) - Descrição: API para informações de Marca para Marca de Produto TOTVS
- Vendedores (v1.000) - Descrição: API para realizar o gerenciamento de vendedores nos produtos TOTVS
- Seller (v1.00) - Descrição: API para informações do Vendedor para Produtos TOTVS.
- Cambio (v1.000) - Descrição: API para a entidade Cambio (CurrencyQuote) para produtos TOTVS
- Filiais (v1.000) - Descrição: API para obter o código da empresa e código da filial no TAF
- Transportadora (v1.000) - Descrição: API para a entidade Transportadora (Carrier) para produtos TOTVS
- Contatos (v1.000) - Descrição: API para a entidade Contatos (Contact) para produtos TOTVS
- Aprovadores (v1.000) - Descrição: API para cadastro de Aprovadores (Approvers) dos produtos TOTVS.
- Locais de Estoque (v1.002) - Descrição: API para informações de Locais de Estoque para Produtos TOTVS
- Coletor (v1.000) - Descrição: API para obter informações do coletor
- Calendário Contábil (v1.000) - Descrição: API para Cadastro de Calendário Contábil - Produtos TOTVS
- Notas (v1.000) - Descrição: API para a entidade Notas (Notes) para produtos TOTVS
- Grupo de Produto (v1.000) - Descrição: API para informações de Grupo de Produto para Produtos TOTVS
- Comissão de Venda (v1.000) - Descrição: API para Comissão de Vendas (SalesCharge) para produtos TOTVS
- Canal de Venda (v2.000) - Descrição: API para a entidade Canal de Venda (SalesChannel) para produtos TOTVS
- Endereços (v1.000) - Descrição: API para informações de Endereços para Produtos TOTVS
- Prospects (v1.000) - Descrição: API para a entidade Prospects (Prospects) para produtos TOTVS
- Centro de Custo (v1.000) - Descrição: API para cadastro de Centro de Custo produtos TOTVS.
- Perfil de Aprovação (v1.000) - Descrição: API para cadastro de Perfil de Aprovação produtos TOTVS.
- Eventos (v1.000) - Descrição: API para retornar os eventos, para produtos TOTVS
- Painel de Impressão da CAT (v1.000) - Descrição: API do Painel de Impressão da CAT
- Suspects (v1.000) - Descrição: API para a entidade Suspects (Suspects) para produtos TOTVS
- Classe de Valor (v1.000) - Descrição: API para Cadastro de Classe de Valor - Produtos TOTVS
- Lista de eventos (v1.000) - Descrição: API para obter a lista de eventos do TAF
- Grupo de Compras (v1.000) - Descrição: API para Cadastro de Grupo de Compras (purchaseGroups) TOTVS.
- Unidade de Medida (v1.000) - Descrição: API para informações de Unidade de Medida para Unidade de Medida TOTVS
- Item Contábil (v1.000) - Descrição: API para a entidade Item Contábil para produtos TOTVS
- Transportadora (v1.000) - Descrição: API para a entidade Transportadora
- Evento Totalizador S-5503 (v1.000) - Descrição: API do Evento Totalizador S-5503
- Marca (v1.000) - Descrição: API para informações de Marca para Marca de Produto TOTVS
- Vendedores (v1.000) - Descrição: API para realizar o gerenciamento de vendedores nos produtos TOTVS
- Seller (v1.00) - Descrição: API para informações do Vendedor para Produtos TOTVS.
- Cambio (v1.000) - Descrição: API para a entidade Cambio (CurrencyQuote) para produtos TOTVS
- Filiais (v1.000) - Descrição: API para obter o código da empresa e código da filial no TAF
- Transportadora (v1.000) - Descrição: API para a entidade Transportadora (Carrier) para produtos TOTVS
- Contatos (v1.000) - Descrição: API para a entidade Contatos (Contact) para produtos TOTVS
- Aprovadores (v1.000) - Descrição: API para cadastro de Aprovadores (Approvers) dos produtos TOTVS.
- Locais de Estoque (v1.002) - Descrição: API para informações de Locais de Estoque para Produtos TOTVS
- Coletor (v1.000) - Descrição: API para obter informações do coletor
- Calendário Contábil (v1.000) - Descrição: API para Cadastro de Calendário Contábil - Produtos TOTVS
- Notas (v1.000) - Descrição: API para a entidade Notas (Notes) para produtos TOTVS
- Grupo de Produto (v1.000) - Descrição: API para informações de Grupo de Produto para Produtos TOTVS
- Comissão de Venda (v1.000) - Descrição: API para Comissão de Vendas (SalesCharge) para produtos TOTVS
- Canal de Venda (v2.000) - Descrição: API para a entidade Canal de Venda (SalesChannel) para produtos TOTVS
- Endereços (v1.000) - Descrição: API para informações de Endereços para Produtos TOTVS
- Prospects (v1.000) - Descrição: API para a entidade Prospects (Prospects) para produtos TOTVS

Use the appropriate API methods to help users interact with TOTVS Servicos systems.`,
  
  resources: {
    'servicos-apis': {
      name: 'Servicos APIs',
      description: 'Complete list of Servicos APIs available in TOTVS',
      content: [
  {
    "id": "product-Serviços-5",
    "title": "Centro de Custo",
    "description": "Descrição: API para cadastro de Centro de Custo produtos TOTVS.",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "RM",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "Serviços",
    "contextType": "product",
    "fullText": "Centro de CustoVersão: 1.000 Descrição: API para cadastro de Centro de Custo produtos TOTVS. Disponível em:Protheus+ 1Também disponível em:RMAgrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "product-Serviços-11",
    "title": "Perfil de Aprovação",
    "description": "Descrição: API para cadastro de Perfil de Aprovação produtos TOTVS.",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Logix",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "Serviços",
    "contextType": "product",
    "fullText": "Perfil de AprovaçãoVersão: 1.000 Descrição: API para cadastro de Perfil de Aprovação produtos TOTVS. Disponível em:Protheus+ 1Também disponível em:LogixAgrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "product-Serviços-13",
    "title": "Eventos",
    "description": "Descrição: API para retornar os eventos, para produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "Serviços",
    "contextType": "product",
    "fullText": "EventosVersão: 1.000 Descrição: API para retornar os eventos, para produtos TOTVS Disponível em:Protheus+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-5",
    "title": "Centro de Custo",
    "description": "Descrição: API para cadastro de Centro de Custo produtos TOTVS.",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "RM",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Centro de CustoVersão: 1.000 Descrição: API para cadastro de Centro de Custo produtos TOTVS. Disponível em:Protheus+ 1Também disponível em:RMAgrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-11",
    "title": "Perfil de Aprovação",
    "description": "Descrição: API para cadastro de Perfil de Aprovação produtos TOTVS.",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Logix",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Perfil de AprovaçãoVersão: 1.000 Descrição: API para cadastro de Perfil de Aprovação produtos TOTVS. Disponível em:Protheus+ 1Também disponível em:LogixAgrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-13",
    "title": "Eventos",
    "description": "Descrição: API para retornar os eventos, para produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "EventosVersão: 1.000 Descrição: API para retornar os eventos, para produtos TOTVS Disponível em:Protheus+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-27",
    "title": "Painel de Impressão da CAT",
    "description": "Descrição: API do Painel de Impressão da CAT",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Painel de Impressão da CATVersão: 1.000 Descrição: API do Painel de Impressão da CAT Disponível em:Protheus+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-35",
    "title": "Suspects",
    "description": "Descrição: API para a entidade Suspects (Suspects) para produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Datasul",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "SuspectsVersão: 1.000 Descrição: API para a entidade Suspects (Suspects) para produtos TOTVS Disponível em:Protheus+ 1Também disponível em:DatasulAgrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-49",
    "title": "Classe de Valor",
    "description": "Descrição: API para Cadastro de Classe de Valor - Produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Classe de ValorVersão: 1.000 Descrição: API para Cadastro de Classe de Valor - Produtos TOTVS Disponível em:Protheus+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-5",
    "title": "Centro de Custo",
    "description": "Descrição: API para cadastro de Centro de Custo produtos TOTVS.",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "RM",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Centro de CustoVersão: 1.000 Descrição: API para cadastro de Centro de Custo produtos TOTVS. Disponível em:Protheus+ 1Também disponível em:RMAgrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-11",
    "title": "Perfil de Aprovação",
    "description": "Descrição: API para cadastro de Perfil de Aprovação produtos TOTVS.",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Logix",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Perfil de AprovaçãoVersão: 1.000 Descrição: API para cadastro de Perfil de Aprovação produtos TOTVS. Disponível em:Protheus+ 1Também disponível em:LogixAgrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-13",
    "title": "Eventos",
    "description": "Descrição: API para retornar os eventos, para produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "EventosVersão: 1.000 Descrição: API para retornar os eventos, para produtos TOTVS Disponível em:Protheus+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-27",
    "title": "Painel de Impressão da CAT",
    "description": "Descrição: API do Painel de Impressão da CAT",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Painel de Impressão da CATVersão: 1.000 Descrição: API do Painel de Impressão da CAT Disponível em:Protheus+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-35",
    "title": "Suspects",
    "description": "Descrição: API para a entidade Suspects (Suspects) para produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Datasul",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "SuspectsVersão: 1.000 Descrição: API para a entidade Suspects (Suspects) para produtos TOTVS Disponível em:Protheus+ 1Também disponível em:DatasulAgrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-49",
    "title": "Classe de Valor",
    "description": "Descrição: API para Cadastro de Classe de Valor - Produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Classe de ValorVersão: 1.000 Descrição: API para Cadastro de Classe de Valor - Produtos TOTVS Disponível em:Protheus+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-63",
    "title": "Lista de eventos",
    "description": "Descrição: API para obter a lista de eventos do TAF",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "RM",
      "Datasul",
      "Logix",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Lista de eventosVersão: 1.000 Descrição: API para obter a lista de eventos do TAF Disponível em:Protheus+ 3Também disponível em:RMDatasulLogixAgrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-85",
    "title": "Grupo de Compras",
    "description": "Descrição: API para Cadastro de Grupo de Compras (purchaseGroups) TOTVS.",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Grupo de ComprasVersão: 1.000 Descrição: API para Cadastro de Grupo de Compras (purchaseGroups) TOTVS. Disponível em:Protheus+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-91",
    "title": "Unidade de Medida",
    "description": "Descrição: API para informações de Unidade de Medida para Unidade de Medida TOTVS",
    "version": "1.000",
    "availableIn": [
      "RM",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Unidade de MedidaVersão: 1.000 Descrição: API para informações de Unidade de Medida para Unidade de Medida TOTVS Disponível em:RM+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-95",
    "title": "Item Contábil",
    "description": "Descrição: API para a entidade Item Contábil para produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Item ContábilVersão: 1.000 Descrição: API para a entidade Item Contábil para produtos TOTVS Disponível em:Protheus+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-105",
    "title": "Transportadora",
    "description": "Descrição: API para a entidade Transportadora",
    "version": "1.000",
    "availableIn": [
      "RM",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "TransportadoraVersão: 1.000 Descrição: API para a entidade Transportadora Disponível em:RM+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-109",
    "title": "Evento Totalizador S-5503",
    "description": "Descrição: API do Evento Totalizador S-5503",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "RM",
      "Datasul",
      "Logix",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Evento Totalizador S-5503Versão: 1.000 Descrição: API do Evento Totalizador S-5503 Disponível em:Protheus+ 3Também disponível em:RMDatasulLogixAgrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-5",
    "title": "Centro de Custo",
    "description": "Descrição: API para cadastro de Centro de Custo produtos TOTVS.",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "RM",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Centro de CustoVersão: 1.000 Descrição: API para cadastro de Centro de Custo produtos TOTVS. Disponível em:Protheus+ 1Também disponível em:RMAgrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-11",
    "title": "Perfil de Aprovação",
    "description": "Descrição: API para cadastro de Perfil de Aprovação produtos TOTVS.",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Logix",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Perfil de AprovaçãoVersão: 1.000 Descrição: API para cadastro de Perfil de Aprovação produtos TOTVS. Disponível em:Protheus+ 1Também disponível em:LogixAgrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-13",
    "title": "Eventos",
    "description": "Descrição: API para retornar os eventos, para produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "EventosVersão: 1.000 Descrição: API para retornar os eventos, para produtos TOTVS Disponível em:Protheus+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-27",
    "title": "Painel de Impressão da CAT",
    "description": "Descrição: API do Painel de Impressão da CAT",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Painel de Impressão da CATVersão: 1.000 Descrição: API do Painel de Impressão da CAT Disponível em:Protheus+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-35",
    "title": "Suspects",
    "description": "Descrição: API para a entidade Suspects (Suspects) para produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Datasul",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "SuspectsVersão: 1.000 Descrição: API para a entidade Suspects (Suspects) para produtos TOTVS Disponível em:Protheus+ 1Também disponível em:DatasulAgrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-49",
    "title": "Classe de Valor",
    "description": "Descrição: API para Cadastro de Classe de Valor - Produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Classe de ValorVersão: 1.000 Descrição: API para Cadastro de Classe de Valor - Produtos TOTVS Disponível em:Protheus+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-63",
    "title": "Lista de eventos",
    "description": "Descrição: API para obter a lista de eventos do TAF",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "RM",
      "Datasul",
      "Logix",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Lista de eventosVersão: 1.000 Descrição: API para obter a lista de eventos do TAF Disponível em:Protheus+ 3Também disponível em:RMDatasulLogixAgrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-85",
    "title": "Grupo de Compras",
    "description": "Descrição: API para Cadastro de Grupo de Compras (purchaseGroups) TOTVS.",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Grupo de ComprasVersão: 1.000 Descrição: API para Cadastro de Grupo de Compras (purchaseGroups) TOTVS. Disponível em:Protheus+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-91",
    "title": "Unidade de Medida",
    "description": "Descrição: API para informações de Unidade de Medida para Unidade de Medida TOTVS",
    "version": "1.000",
    "availableIn": [
      "RM",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Unidade de MedidaVersão: 1.000 Descrição: API para informações de Unidade de Medida para Unidade de Medida TOTVS Disponível em:RM+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-95",
    "title": "Item Contábil",
    "description": "Descrição: API para a entidade Item Contábil para produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Item ContábilVersão: 1.000 Descrição: API para a entidade Item Contábil para produtos TOTVS Disponível em:Protheus+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-105",
    "title": "Transportadora",
    "description": "Descrição: API para a entidade Transportadora",
    "version": "1.000",
    "availableIn": [
      "RM",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "TransportadoraVersão: 1.000 Descrição: API para a entidade Transportadora Disponível em:RM+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-109",
    "title": "Evento Totalizador S-5503",
    "description": "Descrição: API do Evento Totalizador S-5503",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "RM",
      "Datasul",
      "Logix",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Evento Totalizador S-5503Versão: 1.000 Descrição: API do Evento Totalizador S-5503 Disponível em:Protheus+ 3Também disponível em:RMDatasulLogixAgrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-117",
    "title": "Marca",
    "description": "Descrição: API para informações de Marca para Marca de Produto TOTVS",
    "version": "1.000",
    "availableIn": [
      "RM",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "MarcaVersão: 1.000 Descrição: API para informações de Marca para Marca de Produto TOTVS Disponível em:RM+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-123",
    "title": "Vendedores",
    "description": "Descrição: API para realizar o gerenciamento de vendedores nos produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "RMS",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "VendedoresVersão: 1.000 Descrição: API para realizar o gerenciamento de vendedores nos produtos TOTVS Disponível em:RMS+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-151",
    "title": "Seller",
    "description": "Descrição: API para informações do Vendedor para Produtos TOTVS.",
    "version": "1.00",
    "availableIn": [
      "RM",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "SellerVersão: 1.00 Descrição: API para informações do Vendedor para Produtos TOTVS.  Disponível em:RM+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-153",
    "title": "Cambio",
    "description": "Descrição: API para a entidade Cambio (CurrencyQuote) para produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "CambioVersão: 1.000 Descrição: API para a entidade Cambio (CurrencyQuote) para produtos TOTVS Disponível em:Protheus+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-5",
    "title": "Centro de Custo",
    "description": "Descrição: API para cadastro de Centro de Custo produtos TOTVS.",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "RM",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Centro de CustoVersão: 1.000 Descrição: API para cadastro de Centro de Custo produtos TOTVS. Disponível em:Protheus+ 1Também disponível em:RMAgrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-11",
    "title": "Perfil de Aprovação",
    "description": "Descrição: API para cadastro de Perfil de Aprovação produtos TOTVS.",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Logix",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Perfil de AprovaçãoVersão: 1.000 Descrição: API para cadastro de Perfil de Aprovação produtos TOTVS. Disponível em:Protheus+ 1Também disponível em:LogixAgrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-13",
    "title": "Eventos",
    "description": "Descrição: API para retornar os eventos, para produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "EventosVersão: 1.000 Descrição: API para retornar os eventos, para produtos TOTVS Disponível em:Protheus+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-27",
    "title": "Painel de Impressão da CAT",
    "description": "Descrição: API do Painel de Impressão da CAT",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Painel de Impressão da CATVersão: 1.000 Descrição: API do Painel de Impressão da CAT Disponível em:Protheus+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-35",
    "title": "Suspects",
    "description": "Descrição: API para a entidade Suspects (Suspects) para produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Datasul",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "SuspectsVersão: 1.000 Descrição: API para a entidade Suspects (Suspects) para produtos TOTVS Disponível em:Protheus+ 1Também disponível em:DatasulAgrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-49",
    "title": "Classe de Valor",
    "description": "Descrição: API para Cadastro de Classe de Valor - Produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Classe de ValorVersão: 1.000 Descrição: API para Cadastro de Classe de Valor - Produtos TOTVS Disponível em:Protheus+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-63",
    "title": "Lista de eventos",
    "description": "Descrição: API para obter a lista de eventos do TAF",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "RM",
      "Datasul",
      "Logix",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Lista de eventosVersão: 1.000 Descrição: API para obter a lista de eventos do TAF Disponível em:Protheus+ 3Também disponível em:RMDatasulLogixAgrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-85",
    "title": "Grupo de Compras",
    "description": "Descrição: API para Cadastro de Grupo de Compras (purchaseGroups) TOTVS.",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Grupo de ComprasVersão: 1.000 Descrição: API para Cadastro de Grupo de Compras (purchaseGroups) TOTVS. Disponível em:Protheus+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-91",
    "title": "Unidade de Medida",
    "description": "Descrição: API para informações de Unidade de Medida para Unidade de Medida TOTVS",
    "version": "1.000",
    "availableIn": [
      "RM",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Unidade de MedidaVersão: 1.000 Descrição: API para informações de Unidade de Medida para Unidade de Medida TOTVS Disponível em:RM+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-95",
    "title": "Item Contábil",
    "description": "Descrição: API para a entidade Item Contábil para produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Item ContábilVersão: 1.000 Descrição: API para a entidade Item Contábil para produtos TOTVS Disponível em:Protheus+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-105",
    "title": "Transportadora",
    "description": "Descrição: API para a entidade Transportadora",
    "version": "1.000",
    "availableIn": [
      "RM",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "TransportadoraVersão: 1.000 Descrição: API para a entidade Transportadora Disponível em:RM+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-109",
    "title": "Evento Totalizador S-5503",
    "description": "Descrição: API do Evento Totalizador S-5503",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "RM",
      "Datasul",
      "Logix",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Evento Totalizador S-5503Versão: 1.000 Descrição: API do Evento Totalizador S-5503 Disponível em:Protheus+ 3Também disponível em:RMDatasulLogixAgrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-117",
    "title": "Marca",
    "description": "Descrição: API para informações de Marca para Marca de Produto TOTVS",
    "version": "1.000",
    "availableIn": [
      "RM",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "MarcaVersão: 1.000 Descrição: API para informações de Marca para Marca de Produto TOTVS Disponível em:RM+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-123",
    "title": "Vendedores",
    "description": "Descrição: API para realizar o gerenciamento de vendedores nos produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "RMS",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "VendedoresVersão: 1.000 Descrição: API para realizar o gerenciamento de vendedores nos produtos TOTVS Disponível em:RMS+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-151",
    "title": "Seller",
    "description": "Descrição: API para informações do Vendedor para Produtos TOTVS.",
    "version": "1.00",
    "availableIn": [
      "RM",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "SellerVersão: 1.00 Descrição: API para informações do Vendedor para Produtos TOTVS.  Disponível em:RM+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-153",
    "title": "Cambio",
    "description": "Descrição: API para a entidade Cambio (CurrencyQuote) para produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "CambioVersão: 1.000 Descrição: API para a entidade Cambio (CurrencyQuote) para produtos TOTVS Disponível em:Protheus+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-175",
    "title": "Filiais",
    "description": "Descrição: API para obter o código da empresa e código da filial no TAF",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "RM",
      "Datasul",
      "Logix",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "FiliaisVersão: 1.000 Descrição: API para obter o código da empresa e código da filial no TAF Disponível em:Protheus+ 3Também disponível em:RMDatasulLogixAgrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-177",
    "title": "Transportadora",
    "description": "Descrição: API para a entidade Transportadora (Carrier) para produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "TransportadoraVersão: 1.000 Descrição: API para a entidade Transportadora (Carrier) para produtos TOTVS Disponível em:Protheus+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-179",
    "title": "Contatos",
    "description": "Descrição: API para a entidade Contatos (Contact) para produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "ContatosVersão: 1.000 Descrição: API para a entidade Contatos (Contact) para produtos TOTVS Disponível em:Protheus+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-191",
    "title": "Aprovadores",
    "description": "Descrição: API para cadastro de Aprovadores (Approvers) dos produtos TOTVS.",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Datasul",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "AprovadoresVersão: 1.000 Descrição: API para cadastro de Aprovadores (Approvers) dos produtos TOTVS. Disponível em:Protheus+ 1Também disponível em:DatasulAgrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-5",
    "title": "Centro de Custo",
    "description": "Descrição: API para cadastro de Centro de Custo produtos TOTVS.",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "RM",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Centro de CustoVersão: 1.000 Descrição: API para cadastro de Centro de Custo produtos TOTVS. Disponível em:Protheus+ 1Também disponível em:RMAgrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-11",
    "title": "Perfil de Aprovação",
    "description": "Descrição: API para cadastro de Perfil de Aprovação produtos TOTVS.",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Logix",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Perfil de AprovaçãoVersão: 1.000 Descrição: API para cadastro de Perfil de Aprovação produtos TOTVS. Disponível em:Protheus+ 1Também disponível em:LogixAgrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-13",
    "title": "Eventos",
    "description": "Descrição: API para retornar os eventos, para produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "EventosVersão: 1.000 Descrição: API para retornar os eventos, para produtos TOTVS Disponível em:Protheus+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-27",
    "title": "Painel de Impressão da CAT",
    "description": "Descrição: API do Painel de Impressão da CAT",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Painel de Impressão da CATVersão: 1.000 Descrição: API do Painel de Impressão da CAT Disponível em:Protheus+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-35",
    "title": "Suspects",
    "description": "Descrição: API para a entidade Suspects (Suspects) para produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Datasul",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "SuspectsVersão: 1.000 Descrição: API para a entidade Suspects (Suspects) para produtos TOTVS Disponível em:Protheus+ 1Também disponível em:DatasulAgrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-49",
    "title": "Classe de Valor",
    "description": "Descrição: API para Cadastro de Classe de Valor - Produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Classe de ValorVersão: 1.000 Descrição: API para Cadastro de Classe de Valor - Produtos TOTVS Disponível em:Protheus+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-63",
    "title": "Lista de eventos",
    "description": "Descrição: API para obter a lista de eventos do TAF",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "RM",
      "Datasul",
      "Logix",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Lista de eventosVersão: 1.000 Descrição: API para obter a lista de eventos do TAF Disponível em:Protheus+ 3Também disponível em:RMDatasulLogixAgrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-85",
    "title": "Grupo de Compras",
    "description": "Descrição: API para Cadastro de Grupo de Compras (purchaseGroups) TOTVS.",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Grupo de ComprasVersão: 1.000 Descrição: API para Cadastro de Grupo de Compras (purchaseGroups) TOTVS. Disponível em:Protheus+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-91",
    "title": "Unidade de Medida",
    "description": "Descrição: API para informações de Unidade de Medida para Unidade de Medida TOTVS",
    "version": "1.000",
    "availableIn": [
      "RM",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Unidade de MedidaVersão: 1.000 Descrição: API para informações de Unidade de Medida para Unidade de Medida TOTVS Disponível em:RM+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-95",
    "title": "Item Contábil",
    "description": "Descrição: API para a entidade Item Contábil para produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Item ContábilVersão: 1.000 Descrição: API para a entidade Item Contábil para produtos TOTVS Disponível em:Protheus+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-105",
    "title": "Transportadora",
    "description": "Descrição: API para a entidade Transportadora",
    "version": "1.000",
    "availableIn": [
      "RM",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "TransportadoraVersão: 1.000 Descrição: API para a entidade Transportadora Disponível em:RM+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-109",
    "title": "Evento Totalizador S-5503",
    "description": "Descrição: API do Evento Totalizador S-5503",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "RM",
      "Datasul",
      "Logix",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Evento Totalizador S-5503Versão: 1.000 Descrição: API do Evento Totalizador S-5503 Disponível em:Protheus+ 3Também disponível em:RMDatasulLogixAgrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-117",
    "title": "Marca",
    "description": "Descrição: API para informações de Marca para Marca de Produto TOTVS",
    "version": "1.000",
    "availableIn": [
      "RM",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "MarcaVersão: 1.000 Descrição: API para informações de Marca para Marca de Produto TOTVS Disponível em:RM+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-123",
    "title": "Vendedores",
    "description": "Descrição: API para realizar o gerenciamento de vendedores nos produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "RMS",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "VendedoresVersão: 1.000 Descrição: API para realizar o gerenciamento de vendedores nos produtos TOTVS Disponível em:RMS+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-151",
    "title": "Seller",
    "description": "Descrição: API para informações do Vendedor para Produtos TOTVS.",
    "version": "1.00",
    "availableIn": [
      "RM",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "SellerVersão: 1.00 Descrição: API para informações do Vendedor para Produtos TOTVS.  Disponível em:RM+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-153",
    "title": "Cambio",
    "description": "Descrição: API para a entidade Cambio (CurrencyQuote) para produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "CambioVersão: 1.000 Descrição: API para a entidade Cambio (CurrencyQuote) para produtos TOTVS Disponível em:Protheus+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-175",
    "title": "Filiais",
    "description": "Descrição: API para obter o código da empresa e código da filial no TAF",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "RM",
      "Datasul",
      "Logix",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "FiliaisVersão: 1.000 Descrição: API para obter o código da empresa e código da filial no TAF Disponível em:Protheus+ 3Também disponível em:RMDatasulLogixAgrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-177",
    "title": "Transportadora",
    "description": "Descrição: API para a entidade Transportadora (Carrier) para produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "TransportadoraVersão: 1.000 Descrição: API para a entidade Transportadora (Carrier) para produtos TOTVS Disponível em:Protheus+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-179",
    "title": "Contatos",
    "description": "Descrição: API para a entidade Contatos (Contact) para produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "ContatosVersão: 1.000 Descrição: API para a entidade Contatos (Contact) para produtos TOTVS Disponível em:Protheus+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-191",
    "title": "Aprovadores",
    "description": "Descrição: API para cadastro de Aprovadores (Approvers) dos produtos TOTVS.",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Datasul",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "AprovadoresVersão: 1.000 Descrição: API para cadastro de Aprovadores (Approvers) dos produtos TOTVS. Disponível em:Protheus+ 1Também disponível em:DatasulAgrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-195",
    "title": "Locais de Estoque",
    "description": "Descrição: API para informações de Locais de Estoque para Produtos TOTVS",
    "version": "1.002",
    "availableIn": [
      "RM",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Locais de EstoqueVersão: 1.002 Descrição: API para informações de Locais de Estoque para Produtos TOTVS Disponível em:RM+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-197",
    "title": "Coletor",
    "description": "Descrição: API para obter informações do coletor",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "RM",
      "Datasul",
      "Logix",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "ColetorVersão: 1.000 Descrição: API para obter informações do coletor Disponível em:Protheus+ 3Também disponível em:RMDatasulLogixAgrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-227",
    "title": "Calendário Contábil",
    "description": "Descrição: API para Cadastro de Calendário Contábil - Produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Calendário ContábilVersão: 1.000 Descrição: API para Cadastro de Calendário Contábil - Produtos TOTVS Disponível em:Protheus+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-5",
    "title": "Centro de Custo",
    "description": "Descrição: API para cadastro de Centro de Custo produtos TOTVS.",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "RM",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Centro de CustoVersão: 1.000 Descrição: API para cadastro de Centro de Custo produtos TOTVS. Disponível em:Protheus+ 1Também disponível em:RMAgrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-11",
    "title": "Perfil de Aprovação",
    "description": "Descrição: API para cadastro de Perfil de Aprovação produtos TOTVS.",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Logix",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Perfil de AprovaçãoVersão: 1.000 Descrição: API para cadastro de Perfil de Aprovação produtos TOTVS. Disponível em:Protheus+ 1Também disponível em:LogixAgrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-13",
    "title": "Eventos",
    "description": "Descrição: API para retornar os eventos, para produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "EventosVersão: 1.000 Descrição: API para retornar os eventos, para produtos TOTVS Disponível em:Protheus+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-27",
    "title": "Painel de Impressão da CAT",
    "description": "Descrição: API do Painel de Impressão da CAT",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Painel de Impressão da CATVersão: 1.000 Descrição: API do Painel de Impressão da CAT Disponível em:Protheus+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-35",
    "title": "Suspects",
    "description": "Descrição: API para a entidade Suspects (Suspects) para produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Datasul",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "SuspectsVersão: 1.000 Descrição: API para a entidade Suspects (Suspects) para produtos TOTVS Disponível em:Protheus+ 1Também disponível em:DatasulAgrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-49",
    "title": "Classe de Valor",
    "description": "Descrição: API para Cadastro de Classe de Valor - Produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Classe de ValorVersão: 1.000 Descrição: API para Cadastro de Classe de Valor - Produtos TOTVS Disponível em:Protheus+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-63",
    "title": "Lista de eventos",
    "description": "Descrição: API para obter a lista de eventos do TAF",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "RM",
      "Datasul",
      "Logix",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Lista de eventosVersão: 1.000 Descrição: API para obter a lista de eventos do TAF Disponível em:Protheus+ 3Também disponível em:RMDatasulLogixAgrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-85",
    "title": "Grupo de Compras",
    "description": "Descrição: API para Cadastro de Grupo de Compras (purchaseGroups) TOTVS.",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Grupo de ComprasVersão: 1.000 Descrição: API para Cadastro de Grupo de Compras (purchaseGroups) TOTVS. Disponível em:Protheus+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-91",
    "title": "Unidade de Medida",
    "description": "Descrição: API para informações de Unidade de Medida para Unidade de Medida TOTVS",
    "version": "1.000",
    "availableIn": [
      "RM",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Unidade de MedidaVersão: 1.000 Descrição: API para informações de Unidade de Medida para Unidade de Medida TOTVS Disponível em:RM+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-95",
    "title": "Item Contábil",
    "description": "Descrição: API para a entidade Item Contábil para produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Item ContábilVersão: 1.000 Descrição: API para a entidade Item Contábil para produtos TOTVS Disponível em:Protheus+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-105",
    "title": "Transportadora",
    "description": "Descrição: API para a entidade Transportadora",
    "version": "1.000",
    "availableIn": [
      "RM",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "TransportadoraVersão: 1.000 Descrição: API para a entidade Transportadora Disponível em:RM+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-109",
    "title": "Evento Totalizador S-5503",
    "description": "Descrição: API do Evento Totalizador S-5503",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "RM",
      "Datasul",
      "Logix",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Evento Totalizador S-5503Versão: 1.000 Descrição: API do Evento Totalizador S-5503 Disponível em:Protheus+ 3Também disponível em:RMDatasulLogixAgrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-117",
    "title": "Marca",
    "description": "Descrição: API para informações de Marca para Marca de Produto TOTVS",
    "version": "1.000",
    "availableIn": [
      "RM",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "MarcaVersão: 1.000 Descrição: API para informações de Marca para Marca de Produto TOTVS Disponível em:RM+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-123",
    "title": "Vendedores",
    "description": "Descrição: API para realizar o gerenciamento de vendedores nos produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "RMS",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "VendedoresVersão: 1.000 Descrição: API para realizar o gerenciamento de vendedores nos produtos TOTVS Disponível em:RMS+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-151",
    "title": "Seller",
    "description": "Descrição: API para informações do Vendedor para Produtos TOTVS.",
    "version": "1.00",
    "availableIn": [
      "RM",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "SellerVersão: 1.00 Descrição: API para informações do Vendedor para Produtos TOTVS.  Disponível em:RM+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-153",
    "title": "Cambio",
    "description": "Descrição: API para a entidade Cambio (CurrencyQuote) para produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "CambioVersão: 1.000 Descrição: API para a entidade Cambio (CurrencyQuote) para produtos TOTVS Disponível em:Protheus+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-175",
    "title": "Filiais",
    "description": "Descrição: API para obter o código da empresa e código da filial no TAF",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "RM",
      "Datasul",
      "Logix",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "FiliaisVersão: 1.000 Descrição: API para obter o código da empresa e código da filial no TAF Disponível em:Protheus+ 3Também disponível em:RMDatasulLogixAgrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-177",
    "title": "Transportadora",
    "description": "Descrição: API para a entidade Transportadora (Carrier) para produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "TransportadoraVersão: 1.000 Descrição: API para a entidade Transportadora (Carrier) para produtos TOTVS Disponível em:Protheus+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-179",
    "title": "Contatos",
    "description": "Descrição: API para a entidade Contatos (Contact) para produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "ContatosVersão: 1.000 Descrição: API para a entidade Contatos (Contact) para produtos TOTVS Disponível em:Protheus+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-191",
    "title": "Aprovadores",
    "description": "Descrição: API para cadastro de Aprovadores (Approvers) dos produtos TOTVS.",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Datasul",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "AprovadoresVersão: 1.000 Descrição: API para cadastro de Aprovadores (Approvers) dos produtos TOTVS. Disponível em:Protheus+ 1Também disponível em:DatasulAgrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-195",
    "title": "Locais de Estoque",
    "description": "Descrição: API para informações de Locais de Estoque para Produtos TOTVS",
    "version": "1.002",
    "availableIn": [
      "RM",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Locais de EstoqueVersão: 1.002 Descrição: API para informações de Locais de Estoque para Produtos TOTVS Disponível em:RM+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-197",
    "title": "Coletor",
    "description": "Descrição: API para obter informações do coletor",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "RM",
      "Datasul",
      "Logix",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "ColetorVersão: 1.000 Descrição: API para obter informações do coletor Disponível em:Protheus+ 3Também disponível em:RMDatasulLogixAgrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-227",
    "title": "Calendário Contábil",
    "description": "Descrição: API para Cadastro de Calendário Contábil - Produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Calendário ContábilVersão: 1.000 Descrição: API para Cadastro de Calendário Contábil - Produtos TOTVS Disponível em:Protheus+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-239",
    "title": "Notas",
    "description": "Descrição: API para a entidade Notas (Notes) para produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "NotasVersão: 1.000 Descrição: API para a entidade Notas (Notes) para produtos TOTVS Disponível em:Protheus+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-241",
    "title": "Grupo de Produto",
    "description": "Descrição: API para informações de Grupo de Produto para Produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "RM",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Grupo de ProdutoVersão: 1.000 Descrição: API para informações de Grupo de Produto para Produtos TOTVS  Disponível em:RM+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-245",
    "title": "Comissão de Venda",
    "description": "Descrição: API para Comissão de Vendas (SalesCharge) para produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Comissão de VendaVersão: 1.000 Descrição: API para Comissão de Vendas (SalesCharge) para produtos TOTVS Disponível em:Protheus+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-249",
    "title": "Canal de Venda",
    "description": "Descrição: API para a entidade Canal de Venda (SalesChannel) para produtos TOTVS",
    "version": "2.000",
    "availableIn": [
      "Datasul",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Canal de VendaVersão: 2.000 Descrição: API para a entidade Canal de Venda (SalesChannel) para produtos TOTVS Disponível em:Datasul+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-5",
    "title": "Centro de Custo",
    "description": "Descrição: API para cadastro de Centro de Custo produtos TOTVS.",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "RM",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Centro de CustoVersão: 1.000 Descrição: API para cadastro de Centro de Custo produtos TOTVS. Disponível em:Protheus+ 1Também disponível em:RMAgrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-11",
    "title": "Perfil de Aprovação",
    "description": "Descrição: API para cadastro de Perfil de Aprovação produtos TOTVS.",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Logix",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Perfil de AprovaçãoVersão: 1.000 Descrição: API para cadastro de Perfil de Aprovação produtos TOTVS. Disponível em:Protheus+ 1Também disponível em:LogixAgrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-13",
    "title": "Eventos",
    "description": "Descrição: API para retornar os eventos, para produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "EventosVersão: 1.000 Descrição: API para retornar os eventos, para produtos TOTVS Disponível em:Protheus+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-27",
    "title": "Painel de Impressão da CAT",
    "description": "Descrição: API do Painel de Impressão da CAT",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Painel de Impressão da CATVersão: 1.000 Descrição: API do Painel de Impressão da CAT Disponível em:Protheus+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-35",
    "title": "Suspects",
    "description": "Descrição: API para a entidade Suspects (Suspects) para produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Datasul",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "SuspectsVersão: 1.000 Descrição: API para a entidade Suspects (Suspects) para produtos TOTVS Disponível em:Protheus+ 1Também disponível em:DatasulAgrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-49",
    "title": "Classe de Valor",
    "description": "Descrição: API para Cadastro de Classe de Valor - Produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Classe de ValorVersão: 1.000 Descrição: API para Cadastro de Classe de Valor - Produtos TOTVS Disponível em:Protheus+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-63",
    "title": "Lista de eventos",
    "description": "Descrição: API para obter a lista de eventos do TAF",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "RM",
      "Datasul",
      "Logix",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Lista de eventosVersão: 1.000 Descrição: API para obter a lista de eventos do TAF Disponível em:Protheus+ 3Também disponível em:RMDatasulLogixAgrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-85",
    "title": "Grupo de Compras",
    "description": "Descrição: API para Cadastro de Grupo de Compras (purchaseGroups) TOTVS.",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Grupo de ComprasVersão: 1.000 Descrição: API para Cadastro de Grupo de Compras (purchaseGroups) TOTVS. Disponível em:Protheus+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-91",
    "title": "Unidade de Medida",
    "description": "Descrição: API para informações de Unidade de Medida para Unidade de Medida TOTVS",
    "version": "1.000",
    "availableIn": [
      "RM",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Unidade de MedidaVersão: 1.000 Descrição: API para informações de Unidade de Medida para Unidade de Medida TOTVS Disponível em:RM+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-95",
    "title": "Item Contábil",
    "description": "Descrição: API para a entidade Item Contábil para produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Item ContábilVersão: 1.000 Descrição: API para a entidade Item Contábil para produtos TOTVS Disponível em:Protheus+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-105",
    "title": "Transportadora",
    "description": "Descrição: API para a entidade Transportadora",
    "version": "1.000",
    "availableIn": [
      "RM",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "TransportadoraVersão: 1.000 Descrição: API para a entidade Transportadora Disponível em:RM+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-109",
    "title": "Evento Totalizador S-5503",
    "description": "Descrição: API do Evento Totalizador S-5503",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "RM",
      "Datasul",
      "Logix",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Evento Totalizador S-5503Versão: 1.000 Descrição: API do Evento Totalizador S-5503 Disponível em:Protheus+ 3Também disponível em:RMDatasulLogixAgrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-117",
    "title": "Marca",
    "description": "Descrição: API para informações de Marca para Marca de Produto TOTVS",
    "version": "1.000",
    "availableIn": [
      "RM",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "MarcaVersão: 1.000 Descrição: API para informações de Marca para Marca de Produto TOTVS Disponível em:RM+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-123",
    "title": "Vendedores",
    "description": "Descrição: API para realizar o gerenciamento de vendedores nos produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "RMS",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "VendedoresVersão: 1.000 Descrição: API para realizar o gerenciamento de vendedores nos produtos TOTVS Disponível em:RMS+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-151",
    "title": "Seller",
    "description": "Descrição: API para informações do Vendedor para Produtos TOTVS.",
    "version": "1.00",
    "availableIn": [
      "RM",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "SellerVersão: 1.00 Descrição: API para informações do Vendedor para Produtos TOTVS.  Disponível em:RM+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-153",
    "title": "Cambio",
    "description": "Descrição: API para a entidade Cambio (CurrencyQuote) para produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "CambioVersão: 1.000 Descrição: API para a entidade Cambio (CurrencyQuote) para produtos TOTVS Disponível em:Protheus+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-175",
    "title": "Filiais",
    "description": "Descrição: API para obter o código da empresa e código da filial no TAF",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "RM",
      "Datasul",
      "Logix",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "FiliaisVersão: 1.000 Descrição: API para obter o código da empresa e código da filial no TAF Disponível em:Protheus+ 3Também disponível em:RMDatasulLogixAgrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-177",
    "title": "Transportadora",
    "description": "Descrição: API para a entidade Transportadora (Carrier) para produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "TransportadoraVersão: 1.000 Descrição: API para a entidade Transportadora (Carrier) para produtos TOTVS Disponível em:Protheus+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-179",
    "title": "Contatos",
    "description": "Descrição: API para a entidade Contatos (Contact) para produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "ContatosVersão: 1.000 Descrição: API para a entidade Contatos (Contact) para produtos TOTVS Disponível em:Protheus+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-191",
    "title": "Aprovadores",
    "description": "Descrição: API para cadastro de Aprovadores (Approvers) dos produtos TOTVS.",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Datasul",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "AprovadoresVersão: 1.000 Descrição: API para cadastro de Aprovadores (Approvers) dos produtos TOTVS. Disponível em:Protheus+ 1Também disponível em:DatasulAgrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-195",
    "title": "Locais de Estoque",
    "description": "Descrição: API para informações de Locais de Estoque para Produtos TOTVS",
    "version": "1.002",
    "availableIn": [
      "RM",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Locais de EstoqueVersão: 1.002 Descrição: API para informações de Locais de Estoque para Produtos TOTVS Disponível em:RM+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-197",
    "title": "Coletor",
    "description": "Descrição: API para obter informações do coletor",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "RM",
      "Datasul",
      "Logix",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "ColetorVersão: 1.000 Descrição: API para obter informações do coletor Disponível em:Protheus+ 3Também disponível em:RMDatasulLogixAgrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-227",
    "title": "Calendário Contábil",
    "description": "Descrição: API para Cadastro de Calendário Contábil - Produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Calendário ContábilVersão: 1.000 Descrição: API para Cadastro de Calendário Contábil - Produtos TOTVS Disponível em:Protheus+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-239",
    "title": "Notas",
    "description": "Descrição: API para a entidade Notas (Notes) para produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "NotasVersão: 1.000 Descrição: API para a entidade Notas (Notes) para produtos TOTVS Disponível em:Protheus+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-241",
    "title": "Grupo de Produto",
    "description": "Descrição: API para informações de Grupo de Produto para Produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "RM",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Grupo de ProdutoVersão: 1.000 Descrição: API para informações de Grupo de Produto para Produtos TOTVS  Disponível em:RM+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-245",
    "title": "Comissão de Venda",
    "description": "Descrição: API para Comissão de Vendas (SalesCharge) para produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Comissão de VendaVersão: 1.000 Descrição: API para Comissão de Vendas (SalesCharge) para produtos TOTVS Disponível em:Protheus+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-249",
    "title": "Canal de Venda",
    "description": "Descrição: API para a entidade Canal de Venda (SalesChannel) para produtos TOTVS",
    "version": "2.000",
    "availableIn": [
      "Datasul",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Canal de VendaVersão: 2.000 Descrição: API para a entidade Canal de Venda (SalesChannel) para produtos TOTVS Disponível em:Datasul+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-263",
    "title": "Endereços",
    "description": "Descrição: API para informações de Endereços para Produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "EndereçosVersão: 1.000 Descrição: API para informações de Endereços para Produtos TOTVS  Disponível em:Protheus+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-271",
    "title": "Prospects",
    "description": "Descrição: API para a entidade Prospects (Prospects) para produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Datasul",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "ProspectsVersão: 1.000 Descrição: API para a entidade Prospects (Prospects) para produtos TOTVS Disponível em:Protheus+ 1Também disponível em:DatasulAgrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-5",
    "title": "Centro de Custo",
    "description": "Descrição: API para cadastro de Centro de Custo produtos TOTVS.",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "RM",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Centro de CustoVersão: 1.000 Descrição: API para cadastro de Centro de Custo produtos TOTVS. Disponível em:Protheus+ 1Também disponível em:RMAgrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-11",
    "title": "Perfil de Aprovação",
    "description": "Descrição: API para cadastro de Perfil de Aprovação produtos TOTVS.",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Logix",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Perfil de AprovaçãoVersão: 1.000 Descrição: API para cadastro de Perfil de Aprovação produtos TOTVS. Disponível em:Protheus+ 1Também disponível em:LogixAgrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-13",
    "title": "Eventos",
    "description": "Descrição: API para retornar os eventos, para produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "EventosVersão: 1.000 Descrição: API para retornar os eventos, para produtos TOTVS Disponível em:Protheus+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-27",
    "title": "Painel de Impressão da CAT",
    "description": "Descrição: API do Painel de Impressão da CAT",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Painel de Impressão da CATVersão: 1.000 Descrição: API do Painel de Impressão da CAT Disponível em:Protheus+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-35",
    "title": "Suspects",
    "description": "Descrição: API para a entidade Suspects (Suspects) para produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Datasul",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "SuspectsVersão: 1.000 Descrição: API para a entidade Suspects (Suspects) para produtos TOTVS Disponível em:Protheus+ 1Também disponível em:DatasulAgrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-49",
    "title": "Classe de Valor",
    "description": "Descrição: API para Cadastro de Classe de Valor - Produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Classe de ValorVersão: 1.000 Descrição: API para Cadastro de Classe de Valor - Produtos TOTVS Disponível em:Protheus+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-63",
    "title": "Lista de eventos",
    "description": "Descrição: API para obter a lista de eventos do TAF",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "RM",
      "Datasul",
      "Logix",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Lista de eventosVersão: 1.000 Descrição: API para obter a lista de eventos do TAF Disponível em:Protheus+ 3Também disponível em:RMDatasulLogixAgrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-85",
    "title": "Grupo de Compras",
    "description": "Descrição: API para Cadastro de Grupo de Compras (purchaseGroups) TOTVS.",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Grupo de ComprasVersão: 1.000 Descrição: API para Cadastro de Grupo de Compras (purchaseGroups) TOTVS. Disponível em:Protheus+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-91",
    "title": "Unidade de Medida",
    "description": "Descrição: API para informações de Unidade de Medida para Unidade de Medida TOTVS",
    "version": "1.000",
    "availableIn": [
      "RM",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Unidade de MedidaVersão: 1.000 Descrição: API para informações de Unidade de Medida para Unidade de Medida TOTVS Disponível em:RM+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-95",
    "title": "Item Contábil",
    "description": "Descrição: API para a entidade Item Contábil para produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Item ContábilVersão: 1.000 Descrição: API para a entidade Item Contábil para produtos TOTVS Disponível em:Protheus+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-105",
    "title": "Transportadora",
    "description": "Descrição: API para a entidade Transportadora",
    "version": "1.000",
    "availableIn": [
      "RM",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "TransportadoraVersão: 1.000 Descrição: API para a entidade Transportadora Disponível em:RM+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-109",
    "title": "Evento Totalizador S-5503",
    "description": "Descrição: API do Evento Totalizador S-5503",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "RM",
      "Datasul",
      "Logix",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Evento Totalizador S-5503Versão: 1.000 Descrição: API do Evento Totalizador S-5503 Disponível em:Protheus+ 3Também disponível em:RMDatasulLogixAgrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-117",
    "title": "Marca",
    "description": "Descrição: API para informações de Marca para Marca de Produto TOTVS",
    "version": "1.000",
    "availableIn": [
      "RM",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "MarcaVersão: 1.000 Descrição: API para informações de Marca para Marca de Produto TOTVS Disponível em:RM+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-123",
    "title": "Vendedores",
    "description": "Descrição: API para realizar o gerenciamento de vendedores nos produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "RMS",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "VendedoresVersão: 1.000 Descrição: API para realizar o gerenciamento de vendedores nos produtos TOTVS Disponível em:RMS+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-151",
    "title": "Seller",
    "description": "Descrição: API para informações do Vendedor para Produtos TOTVS.",
    "version": "1.00",
    "availableIn": [
      "RM",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "SellerVersão: 1.00 Descrição: API para informações do Vendedor para Produtos TOTVS.  Disponível em:RM+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-153",
    "title": "Cambio",
    "description": "Descrição: API para a entidade Cambio (CurrencyQuote) para produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "CambioVersão: 1.000 Descrição: API para a entidade Cambio (CurrencyQuote) para produtos TOTVS Disponível em:Protheus+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-175",
    "title": "Filiais",
    "description": "Descrição: API para obter o código da empresa e código da filial no TAF",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "RM",
      "Datasul",
      "Logix",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "FiliaisVersão: 1.000 Descrição: API para obter o código da empresa e código da filial no TAF Disponível em:Protheus+ 3Também disponível em:RMDatasulLogixAgrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-177",
    "title": "Transportadora",
    "description": "Descrição: API para a entidade Transportadora (Carrier) para produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "TransportadoraVersão: 1.000 Descrição: API para a entidade Transportadora (Carrier) para produtos TOTVS Disponível em:Protheus+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-179",
    "title": "Contatos",
    "description": "Descrição: API para a entidade Contatos (Contact) para produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "ContatosVersão: 1.000 Descrição: API para a entidade Contatos (Contact) para produtos TOTVS Disponível em:Protheus+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-191",
    "title": "Aprovadores",
    "description": "Descrição: API para cadastro de Aprovadores (Approvers) dos produtos TOTVS.",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Datasul",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "AprovadoresVersão: 1.000 Descrição: API para cadastro de Aprovadores (Approvers) dos produtos TOTVS. Disponível em:Protheus+ 1Também disponível em:DatasulAgrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-195",
    "title": "Locais de Estoque",
    "description": "Descrição: API para informações de Locais de Estoque para Produtos TOTVS",
    "version": "1.002",
    "availableIn": [
      "RM",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Locais de EstoqueVersão: 1.002 Descrição: API para informações de Locais de Estoque para Produtos TOTVS Disponível em:RM+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-197",
    "title": "Coletor",
    "description": "Descrição: API para obter informações do coletor",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "RM",
      "Datasul",
      "Logix",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "ColetorVersão: 1.000 Descrição: API para obter informações do coletor Disponível em:Protheus+ 3Também disponível em:RMDatasulLogixAgrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-227",
    "title": "Calendário Contábil",
    "description": "Descrição: API para Cadastro de Calendário Contábil - Produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Calendário ContábilVersão: 1.000 Descrição: API para Cadastro de Calendário Contábil - Produtos TOTVS Disponível em:Protheus+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-239",
    "title": "Notas",
    "description": "Descrição: API para a entidade Notas (Notes) para produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "NotasVersão: 1.000 Descrição: API para a entidade Notas (Notes) para produtos TOTVS Disponível em:Protheus+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-241",
    "title": "Grupo de Produto",
    "description": "Descrição: API para informações de Grupo de Produto para Produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "RM",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Grupo de ProdutoVersão: 1.000 Descrição: API para informações de Grupo de Produto para Produtos TOTVS  Disponível em:RM+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-245",
    "title": "Comissão de Venda",
    "description": "Descrição: API para Comissão de Vendas (SalesCharge) para produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Comissão de VendaVersão: 1.000 Descrição: API para Comissão de Vendas (SalesCharge) para produtos TOTVS Disponível em:Protheus+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-249",
    "title": "Canal de Venda",
    "description": "Descrição: API para a entidade Canal de Venda (SalesChannel) para produtos TOTVS",
    "version": "2.000",
    "availableIn": [
      "Datasul",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Canal de VendaVersão: 2.000 Descrição: API para a entidade Canal de Venda (SalesChannel) para produtos TOTVS Disponível em:Datasul+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-263",
    "title": "Endereços",
    "description": "Descrição: API para informações de Endereços para Produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "EndereçosVersão: 1.000 Descrição: API para informações de Endereços para Produtos TOTVS  Disponível em:Protheus+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-271",
    "title": "Prospects",
    "description": "Descrição: API para a entidade Prospects (Prospects) para produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Datasul",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "ProspectsVersão: 1.000 Descrição: API para a entidade Prospects (Prospects) para produtos TOTVS Disponível em:Protheus+ 1Também disponível em:DatasulAgrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-5",
    "title": "Centro de Custo",
    "description": "Descrição: API para cadastro de Centro de Custo produtos TOTVS.",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "RM",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Centro de CustoVersão: 1.000 Descrição: API para cadastro de Centro de Custo produtos TOTVS. Disponível em:Protheus+ 1Também disponível em:RMAgrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-11",
    "title": "Perfil de Aprovação",
    "description": "Descrição: API para cadastro de Perfil de Aprovação produtos TOTVS.",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Logix",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Perfil de AprovaçãoVersão: 1.000 Descrição: API para cadastro de Perfil de Aprovação produtos TOTVS. Disponível em:Protheus+ 1Também disponível em:LogixAgrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-13",
    "title": "Eventos",
    "description": "Descrição: API para retornar os eventos, para produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "EventosVersão: 1.000 Descrição: API para retornar os eventos, para produtos TOTVS Disponível em:Protheus+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-27",
    "title": "Painel de Impressão da CAT",
    "description": "Descrição: API do Painel de Impressão da CAT",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Painel de Impressão da CATVersão: 1.000 Descrição: API do Painel de Impressão da CAT Disponível em:Protheus+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-35",
    "title": "Suspects",
    "description": "Descrição: API para a entidade Suspects (Suspects) para produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Datasul",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "SuspectsVersão: 1.000 Descrição: API para a entidade Suspects (Suspects) para produtos TOTVS Disponível em:Protheus+ 1Também disponível em:DatasulAgrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-49",
    "title": "Classe de Valor",
    "description": "Descrição: API para Cadastro de Classe de Valor - Produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Classe de ValorVersão: 1.000 Descrição: API para Cadastro de Classe de Valor - Produtos TOTVS Disponível em:Protheus+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-63",
    "title": "Lista de eventos",
    "description": "Descrição: API para obter a lista de eventos do TAF",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "RM",
      "Datasul",
      "Logix",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Lista de eventosVersão: 1.000 Descrição: API para obter a lista de eventos do TAF Disponível em:Protheus+ 3Também disponível em:RMDatasulLogixAgrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-85",
    "title": "Grupo de Compras",
    "description": "Descrição: API para Cadastro de Grupo de Compras (purchaseGroups) TOTVS.",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Grupo de ComprasVersão: 1.000 Descrição: API para Cadastro de Grupo de Compras (purchaseGroups) TOTVS. Disponível em:Protheus+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-91",
    "title": "Unidade de Medida",
    "description": "Descrição: API para informações de Unidade de Medida para Unidade de Medida TOTVS",
    "version": "1.000",
    "availableIn": [
      "RM",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Unidade de MedidaVersão: 1.000 Descrição: API para informações de Unidade de Medida para Unidade de Medida TOTVS Disponível em:RM+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-95",
    "title": "Item Contábil",
    "description": "Descrição: API para a entidade Item Contábil para produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Item ContábilVersão: 1.000 Descrição: API para a entidade Item Contábil para produtos TOTVS Disponível em:Protheus+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-105",
    "title": "Transportadora",
    "description": "Descrição: API para a entidade Transportadora",
    "version": "1.000",
    "availableIn": [
      "RM",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "TransportadoraVersão: 1.000 Descrição: API para a entidade Transportadora Disponível em:RM+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-109",
    "title": "Evento Totalizador S-5503",
    "description": "Descrição: API do Evento Totalizador S-5503",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "RM",
      "Datasul",
      "Logix",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Evento Totalizador S-5503Versão: 1.000 Descrição: API do Evento Totalizador S-5503 Disponível em:Protheus+ 3Também disponível em:RMDatasulLogixAgrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-117",
    "title": "Marca",
    "description": "Descrição: API para informações de Marca para Marca de Produto TOTVS",
    "version": "1.000",
    "availableIn": [
      "RM",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "MarcaVersão: 1.000 Descrição: API para informações de Marca para Marca de Produto TOTVS Disponível em:RM+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-123",
    "title": "Vendedores",
    "description": "Descrição: API para realizar o gerenciamento de vendedores nos produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "RMS",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "VendedoresVersão: 1.000 Descrição: API para realizar o gerenciamento de vendedores nos produtos TOTVS Disponível em:RMS+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-151",
    "title": "Seller",
    "description": "Descrição: API para informações do Vendedor para Produtos TOTVS.",
    "version": "1.00",
    "availableIn": [
      "RM",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "SellerVersão: 1.00 Descrição: API para informações do Vendedor para Produtos TOTVS.  Disponível em:RM+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-153",
    "title": "Cambio",
    "description": "Descrição: API para a entidade Cambio (CurrencyQuote) para produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "CambioVersão: 1.000 Descrição: API para a entidade Cambio (CurrencyQuote) para produtos TOTVS Disponível em:Protheus+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-175",
    "title": "Filiais",
    "description": "Descrição: API para obter o código da empresa e código da filial no TAF",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "RM",
      "Datasul",
      "Logix",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "FiliaisVersão: 1.000 Descrição: API para obter o código da empresa e código da filial no TAF Disponível em:Protheus+ 3Também disponível em:RMDatasulLogixAgrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-177",
    "title": "Transportadora",
    "description": "Descrição: API para a entidade Transportadora (Carrier) para produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "TransportadoraVersão: 1.000 Descrição: API para a entidade Transportadora (Carrier) para produtos TOTVS Disponível em:Protheus+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-179",
    "title": "Contatos",
    "description": "Descrição: API para a entidade Contatos (Contact) para produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "ContatosVersão: 1.000 Descrição: API para a entidade Contatos (Contact) para produtos TOTVS Disponível em:Protheus+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-191",
    "title": "Aprovadores",
    "description": "Descrição: API para cadastro de Aprovadores (Approvers) dos produtos TOTVS.",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Datasul",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "AprovadoresVersão: 1.000 Descrição: API para cadastro de Aprovadores (Approvers) dos produtos TOTVS. Disponível em:Protheus+ 1Também disponível em:DatasulAgrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-195",
    "title": "Locais de Estoque",
    "description": "Descrição: API para informações de Locais de Estoque para Produtos TOTVS",
    "version": "1.002",
    "availableIn": [
      "RM",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Locais de EstoqueVersão: 1.002 Descrição: API para informações de Locais de Estoque para Produtos TOTVS Disponível em:RM+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-197",
    "title": "Coletor",
    "description": "Descrição: API para obter informações do coletor",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "RM",
      "Datasul",
      "Logix",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "ColetorVersão: 1.000 Descrição: API para obter informações do coletor Disponível em:Protheus+ 3Também disponível em:RMDatasulLogixAgrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-227",
    "title": "Calendário Contábil",
    "description": "Descrição: API para Cadastro de Calendário Contábil - Produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Calendário ContábilVersão: 1.000 Descrição: API para Cadastro de Calendário Contábil - Produtos TOTVS Disponível em:Protheus+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-239",
    "title": "Notas",
    "description": "Descrição: API para a entidade Notas (Notes) para produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "NotasVersão: 1.000 Descrição: API para a entidade Notas (Notes) para produtos TOTVS Disponível em:Protheus+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-241",
    "title": "Grupo de Produto",
    "description": "Descrição: API para informações de Grupo de Produto para Produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "RM",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Grupo de ProdutoVersão: 1.000 Descrição: API para informações de Grupo de Produto para Produtos TOTVS  Disponível em:RM+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-245",
    "title": "Comissão de Venda",
    "description": "Descrição: API para Comissão de Vendas (SalesCharge) para produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Comissão de VendaVersão: 1.000 Descrição: API para Comissão de Vendas (SalesCharge) para produtos TOTVS Disponível em:Protheus+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-249",
    "title": "Canal de Venda",
    "description": "Descrição: API para a entidade Canal de Venda (SalesChannel) para produtos TOTVS",
    "version": "2.000",
    "availableIn": [
      "Datasul",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Canal de VendaVersão: 2.000 Descrição: API para a entidade Canal de Venda (SalesChannel) para produtos TOTVS Disponível em:Datasul+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-263",
    "title": "Endereços",
    "description": "Descrição: API para informações de Endereços para Produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "EndereçosVersão: 1.000 Descrição: API para informações de Endereços para Produtos TOTVS  Disponível em:Protheus+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-271",
    "title": "Prospects",
    "description": "Descrição: API para a entidade Prospects (Prospects) para produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Datasul",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "ProspectsVersão: 1.000 Descrição: API para a entidade Prospects (Prospects) para produtos TOTVS Disponível em:Protheus+ 1Também disponível em:DatasulAgrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-5",
    "title": "Centro de Custo",
    "description": "Descrição: API para cadastro de Centro de Custo produtos TOTVS.",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "RM",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Centro de CustoVersão: 1.000 Descrição: API para cadastro de Centro de Custo produtos TOTVS. Disponível em:Protheus+ 1Também disponível em:RMAgrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-11",
    "title": "Perfil de Aprovação",
    "description": "Descrição: API para cadastro de Perfil de Aprovação produtos TOTVS.",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Logix",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Perfil de AprovaçãoVersão: 1.000 Descrição: API para cadastro de Perfil de Aprovação produtos TOTVS. Disponível em:Protheus+ 1Também disponível em:LogixAgrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-13",
    "title": "Eventos",
    "description": "Descrição: API para retornar os eventos, para produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "EventosVersão: 1.000 Descrição: API para retornar os eventos, para produtos TOTVS Disponível em:Protheus+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-27",
    "title": "Painel de Impressão da CAT",
    "description": "Descrição: API do Painel de Impressão da CAT",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Painel de Impressão da CATVersão: 1.000 Descrição: API do Painel de Impressão da CAT Disponível em:Protheus+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-35",
    "title": "Suspects",
    "description": "Descrição: API para a entidade Suspects (Suspects) para produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Datasul",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "SuspectsVersão: 1.000 Descrição: API para a entidade Suspects (Suspects) para produtos TOTVS Disponível em:Protheus+ 1Também disponível em:DatasulAgrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-49",
    "title": "Classe de Valor",
    "description": "Descrição: API para Cadastro de Classe de Valor - Produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Classe de ValorVersão: 1.000 Descrição: API para Cadastro de Classe de Valor - Produtos TOTVS Disponível em:Protheus+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-63",
    "title": "Lista de eventos",
    "description": "Descrição: API para obter a lista de eventos do TAF",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "RM",
      "Datasul",
      "Logix",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Lista de eventosVersão: 1.000 Descrição: API para obter a lista de eventos do TAF Disponível em:Protheus+ 3Também disponível em:RMDatasulLogixAgrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-85",
    "title": "Grupo de Compras",
    "description": "Descrição: API para Cadastro de Grupo de Compras (purchaseGroups) TOTVS.",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Grupo de ComprasVersão: 1.000 Descrição: API para Cadastro de Grupo de Compras (purchaseGroups) TOTVS. Disponível em:Protheus+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-91",
    "title": "Unidade de Medida",
    "description": "Descrição: API para informações de Unidade de Medida para Unidade de Medida TOTVS",
    "version": "1.000",
    "availableIn": [
      "RM",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Unidade de MedidaVersão: 1.000 Descrição: API para informações de Unidade de Medida para Unidade de Medida TOTVS Disponível em:RM+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-95",
    "title": "Item Contábil",
    "description": "Descrição: API para a entidade Item Contábil para produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Item ContábilVersão: 1.000 Descrição: API para a entidade Item Contábil para produtos TOTVS Disponível em:Protheus+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-105",
    "title": "Transportadora",
    "description": "Descrição: API para a entidade Transportadora",
    "version": "1.000",
    "availableIn": [
      "RM",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "TransportadoraVersão: 1.000 Descrição: API para a entidade Transportadora Disponível em:RM+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-109",
    "title": "Evento Totalizador S-5503",
    "description": "Descrição: API do Evento Totalizador S-5503",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "RM",
      "Datasul",
      "Logix",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Evento Totalizador S-5503Versão: 1.000 Descrição: API do Evento Totalizador S-5503 Disponível em:Protheus+ 3Também disponível em:RMDatasulLogixAgrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-117",
    "title": "Marca",
    "description": "Descrição: API para informações de Marca para Marca de Produto TOTVS",
    "version": "1.000",
    "availableIn": [
      "RM",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "MarcaVersão: 1.000 Descrição: API para informações de Marca para Marca de Produto TOTVS Disponível em:RM+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-123",
    "title": "Vendedores",
    "description": "Descrição: API para realizar o gerenciamento de vendedores nos produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "RMS",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "VendedoresVersão: 1.000 Descrição: API para realizar o gerenciamento de vendedores nos produtos TOTVS Disponível em:RMS+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-151",
    "title": "Seller",
    "description": "Descrição: API para informações do Vendedor para Produtos TOTVS.",
    "version": "1.00",
    "availableIn": [
      "RM",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "SellerVersão: 1.00 Descrição: API para informações do Vendedor para Produtos TOTVS.  Disponível em:RM+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-153",
    "title": "Cambio",
    "description": "Descrição: API para a entidade Cambio (CurrencyQuote) para produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "CambioVersão: 1.000 Descrição: API para a entidade Cambio (CurrencyQuote) para produtos TOTVS Disponível em:Protheus+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-175",
    "title": "Filiais",
    "description": "Descrição: API para obter o código da empresa e código da filial no TAF",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "RM",
      "Datasul",
      "Logix",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "FiliaisVersão: 1.000 Descrição: API para obter o código da empresa e código da filial no TAF Disponível em:Protheus+ 3Também disponível em:RMDatasulLogixAgrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-177",
    "title": "Transportadora",
    "description": "Descrição: API para a entidade Transportadora (Carrier) para produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "TransportadoraVersão: 1.000 Descrição: API para a entidade Transportadora (Carrier) para produtos TOTVS Disponível em:Protheus+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-179",
    "title": "Contatos",
    "description": "Descrição: API para a entidade Contatos (Contact) para produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "ContatosVersão: 1.000 Descrição: API para a entidade Contatos (Contact) para produtos TOTVS Disponível em:Protheus+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-191",
    "title": "Aprovadores",
    "description": "Descrição: API para cadastro de Aprovadores (Approvers) dos produtos TOTVS.",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Datasul",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "AprovadoresVersão: 1.000 Descrição: API para cadastro de Aprovadores (Approvers) dos produtos TOTVS. Disponível em:Protheus+ 1Também disponível em:DatasulAgrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-195",
    "title": "Locais de Estoque",
    "description": "Descrição: API para informações de Locais de Estoque para Produtos TOTVS",
    "version": "1.002",
    "availableIn": [
      "RM",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Locais de EstoqueVersão: 1.002 Descrição: API para informações de Locais de Estoque para Produtos TOTVS Disponível em:RM+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-197",
    "title": "Coletor",
    "description": "Descrição: API para obter informações do coletor",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "RM",
      "Datasul",
      "Logix",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "ColetorVersão: 1.000 Descrição: API para obter informações do coletor Disponível em:Protheus+ 3Também disponível em:RMDatasulLogixAgrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-227",
    "title": "Calendário Contábil",
    "description": "Descrição: API para Cadastro de Calendário Contábil - Produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Calendário ContábilVersão: 1.000 Descrição: API para Cadastro de Calendário Contábil - Produtos TOTVS Disponível em:Protheus+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-239",
    "title": "Notas",
    "description": "Descrição: API para a entidade Notas (Notes) para produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "NotasVersão: 1.000 Descrição: API para a entidade Notas (Notes) para produtos TOTVS Disponível em:Protheus+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-241",
    "title": "Grupo de Produto",
    "description": "Descrição: API para informações de Grupo de Produto para Produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "RM",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Grupo de ProdutoVersão: 1.000 Descrição: API para informações de Grupo de Produto para Produtos TOTVS  Disponível em:RM+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-245",
    "title": "Comissão de Venda",
    "description": "Descrição: API para Comissão de Vendas (SalesCharge) para produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Comissão de VendaVersão: 1.000 Descrição: API para Comissão de Vendas (SalesCharge) para produtos TOTVS Disponível em:Protheus+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-249",
    "title": "Canal de Venda",
    "description": "Descrição: API para a entidade Canal de Venda (SalesChannel) para produtos TOTVS",
    "version": "2.000",
    "availableIn": [
      "Datasul",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "Canal de VendaVersão: 2.000 Descrição: API para a entidade Canal de Venda (SalesChannel) para produtos TOTVS Disponível em:Datasul+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-263",
    "title": "Endereços",
    "description": "Descrição: API para informações de Endereços para Produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "EndereçosVersão: 1.000 Descrição: API para informações de Endereços para Produtos TOTVS  Disponível em:Protheus+ 0Também disponível em:Agrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  },
  {
    "id": "pagination-load-more-271",
    "title": "Prospects",
    "description": "Descrição: API para a entidade Prospects (Prospects) para produtos TOTVS",
    "version": "1.000",
    "availableIn": [
      "Protheus",
      "Datasul",
      "Serviços"
    ],
    "groups": [
      "Serviços"
    ],
    "context": "load-more",
    "contextType": "pagination",
    "fullText": "ProspectsVersão: 1.000 Descrição: API para a entidade Prospects (Prospects) para produtos TOTVS Disponível em:Protheus+ 1Também disponível em:DatasulAgrupadores:Serviços+ 0Também disponível em:",
    "details": {}
  }
]
    }
  }
};

// TOTVS Educacional MCP Tools
// Generated from TOTVS API Reference: https://api.totvs.com.br/referencelist

export const educacionalTools = [
  {
    name: 'processosseletivosvendaonlinedecursos',
    description: 'API para a entidade de processos seletivos (venda online de cursos)',
    parameters: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for Processos seletivos (venda online de cursos)',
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
    name: 'getProcessosseletivosvendaonlinedecursosById',
    description: 'Get Processos seletivos (venda online de cursos) by ID',
    parameters: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'Processos seletivos (venda online de cursos) ID'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'createProcessosseletivosvendaonlinedecursos',
    description: 'Create new Processos seletivos (venda online de cursos)',
    parameters: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Processos seletivos (venda online de cursos) data to create'
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateProcessosseletivosvendaonlinedecursos',
    description: 'Update Processos seletivos (venda online de cursos)',
    parameters: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'Processos seletivos (venda online de cursos) ID'
        },
        data: {
          type: 'object',
          description: 'Updated Processos seletivos (venda online de cursos) data'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteProcessosseletivosvendaonlinedecursos',
    description: 'Delete Processos seletivos (venda online de cursos)',
    parameters: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'Processos seletivos (venda online de cursos) ID'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'processosseletivosvendaonlinedecursos',
    description: 'API para a entidade de processos seletivos (venda online de cursos)',
    parameters: {
      type: 'object',
      properties: {
        params: {
          type: 'object',
          description: 'Query parameters for Processos seletivos (venda online de cursos)',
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
    name: 'getProcessosseletivosvendaonlinedecursosById',
    description: 'Get Processos seletivos (venda online de cursos) by ID',
    parameters: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'Processos seletivos (venda online de cursos) ID'
        }
      },
      required: ['id']
    }
  },
  {
    name: 'createProcessosseletivosvendaonlinedecursos',
    description: 'Create new Processos seletivos (venda online de cursos)',
    parameters: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          description: 'Processos seletivos (venda online de cursos) data to create'
        }
      },
      required: ['data']
    }
  },
  {
    name: 'updateProcessosseletivosvendaonlinedecursos',
    description: 'Update Processos seletivos (venda online de cursos)',
    parameters: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'Processos seletivos (venda online de cursos) ID'
        },
        data: {
          type: 'object',
          description: 'Updated Processos seletivos (venda online de cursos) data'
        }
      },
      required: ['id', 'data']
    }
  },
  {
    name: 'deleteProcessosseletivosvendaonlinedecursos',
    description: 'Delete Processos seletivos (venda online de cursos)',
    parameters: {
      type: 'object',
      properties: {
        id: {
          type: 'string',
          description: 'Processos seletivos (venda online de cursos) ID'
        }
      },
      required: ['id']
    }
  }
];
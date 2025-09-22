export class TOTVSEducacionalClient {
  constructor(apiClient) {
    this.apiClient = apiClient;
  }

  // ========================================
  // TOTVS EDUCACIONAL APIs
  // Based on TOTVS API Reference: https://api.totvs.com.br/referencelist
  // Category: Educacional
  // ========================================

  /**
   * Processos seletivos (venda online de cursos)
   * API para a entidade de processos seletivos (venda online de cursos)
   * Version: 1.000
   * Available in: RM, Educacional
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async processosseletivosvendaonlinedecursos(params = {}) {
    return await this.apiClient.get('/api/processos-seletivos-venda-online-de-cursos', params);
  }

  /**
   * Get Processos seletivos (venda online de cursos) by ID
   * @param {string} id - Processos seletivos (venda online de cursos) ID
   * @returns {Promise} API response
   */
  async getProcessosseletivosvendaonlinedecursosById(id) {
    return await this.apiClient.get(`/api/processos-seletivos-venda-online-de-cursos/${id}`);
  }

  /**
   * Create new Processos seletivos (venda online de cursos)
   * @param {Object} data - Processos seletivos (venda online de cursos) data
   * @returns {Promise} API response
   */
  async createProcessosseletivosvendaonlinedecursos(data) {
    return await this.apiClient.post('/api/processos-seletivos-venda-online-de-cursos', data);
  }

  /**
   * Update Processos seletivos (venda online de cursos)
   * @param {string} id - Processos seletivos (venda online de cursos) ID
   * @param {Object} data - Updated Processos seletivos (venda online de cursos) data
   * @returns {Promise} API response
   */
  async updateProcessosseletivosvendaonlinedecursos(id, data) {
    return await this.apiClient.put(`/api/processos-seletivos-venda-online-de-cursos/${id}`, data);
  }

  /**
   * Delete Processos seletivos (venda online de cursos)
   * @param {string} id - Processos seletivos (venda online de cursos) ID
   * @returns {Promise} API response
   */
  async deleteProcessosseletivosvendaonlinedecursos(id) {
    return await this.apiClient.delete(`/api/processos-seletivos-venda-online-de-cursos/${id}`);
  }

  /**
   * Processos seletivos (venda online de cursos)
   * API para a entidade de processos seletivos (venda online de cursos)
   * Version: 1.000
   * Available in: RM, Educacional
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async processosseletivosvendaonlinedecursos(params = {}) {
    return await this.apiClient.get('/api/processos-seletivos-venda-online-de-cursos', params);
  }

  /**
   * Get Processos seletivos (venda online de cursos) by ID
   * @param {string} id - Processos seletivos (venda online de cursos) ID
   * @returns {Promise} API response
   */
  async getProcessosseletivosvendaonlinedecursosById(id) {
    return await this.apiClient.get(`/api/processos-seletivos-venda-online-de-cursos/${id}`);
  }

  /**
   * Create new Processos seletivos (venda online de cursos)
   * @param {Object} data - Processos seletivos (venda online de cursos) data
   * @returns {Promise} API response
   */
  async createProcessosseletivosvendaonlinedecursos(data) {
    return await this.apiClient.post('/api/processos-seletivos-venda-online-de-cursos', data);
  }

  /**
   * Update Processos seletivos (venda online de cursos)
   * @param {string} id - Processos seletivos (venda online de cursos) ID
   * @param {Object} data - Updated Processos seletivos (venda online de cursos) data
   * @returns {Promise} API response
   */
  async updateProcessosseletivosvendaonlinedecursos(id, data) {
    return await this.apiClient.put(`/api/processos-seletivos-venda-online-de-cursos/${id}`, data);
  }

  /**
   * Delete Processos seletivos (venda online de cursos)
   * @param {string} id - Processos seletivos (venda online de cursos) ID
   * @returns {Promise} API response
   */
  async deleteProcessosseletivosvendaonlinedecursos(id) {
    return await this.apiClient.delete(`/api/processos-seletivos-venda-online-de-cursos/${id}`);
  }

}
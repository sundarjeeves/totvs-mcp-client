export class TOTVSSadeClient {
  constructor(apiClient) {
    this.apiClient = apiClient;
  }

  // ========================================
  // TOTVS SAÚDE APIs
  // Based on TOTVS API Reference: https://api.totvs.com.br/referencelist
  // Category: Saúde
  // ========================================

  /**
   * Conta Corrente Cooperado
   * API para cadastro da entidade Conta Corrente Cooperado
   * Version: 1.100
   * Available in: Central de Obrigacoes - DIOPS, Saúde
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async contacorrentecooperado(params = {}) {
    return await this.apiClient.get('/api/conta-corrente-cooperado', params);
  }

  /**
   * Get Conta Corrente Cooperado by ID
   * @param {string} id - Conta Corrente Cooperado ID
   * @returns {Promise} API response
   */
  async getContacorrentecooperadoById(id) {
    return await this.apiClient.get(`/api/conta-corrente-cooperado/${id}`);
  }

  /**
   * Create new Conta Corrente Cooperado
   * @param {Object} data - Conta Corrente Cooperado data
   * @returns {Promise} API response
   */
  async createContacorrentecooperado(data) {
    return await this.apiClient.post('/api/conta-corrente-cooperado', data);
  }

  /**
   * Update Conta Corrente Cooperado
   * @param {string} id - Conta Corrente Cooperado ID
   * @param {Object} data - Updated Conta Corrente Cooperado data
   * @returns {Promise} API response
   */
  async updateContacorrentecooperado(id, data) {
    return await this.apiClient.put(`/api/conta-corrente-cooperado/${id}`, data);
  }

  /**
   * Delete Conta Corrente Cooperado
   * @param {string} id - Conta Corrente Cooperado ID
   * @returns {Promise} API response
   */
  async deleteContacorrentecooperado(id) {
    return await this.apiClient.delete(`/api/conta-corrente-cooperado/${id}`);
  }

  /**
   * Conta Corrente Cooperado
   * API para cadastro da entidade Conta Corrente Cooperado
   * Version: 1.100
   * Available in: Central de Obrigacoes - DIOPS, Saúde
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async contacorrentecooperado(params = {}) {
    return await this.apiClient.get('/api/conta-corrente-cooperado', params);
  }

  /**
   * Get Conta Corrente Cooperado by ID
   * @param {string} id - Conta Corrente Cooperado ID
   * @returns {Promise} API response
   */
  async getContacorrentecooperadoById(id) {
    return await this.apiClient.get(`/api/conta-corrente-cooperado/${id}`);
  }

  /**
   * Create new Conta Corrente Cooperado
   * @param {Object} data - Conta Corrente Cooperado data
   * @returns {Promise} API response
   */
  async createContacorrentecooperado(data) {
    return await this.apiClient.post('/api/conta-corrente-cooperado', data);
  }

  /**
   * Update Conta Corrente Cooperado
   * @param {string} id - Conta Corrente Cooperado ID
   * @param {Object} data - Updated Conta Corrente Cooperado data
   * @returns {Promise} API response
   */
  async updateContacorrentecooperado(id, data) {
    return await this.apiClient.put(`/api/conta-corrente-cooperado/${id}`, data);
  }

  /**
   * Delete Conta Corrente Cooperado
   * @param {string} id - Conta Corrente Cooperado ID
   * @returns {Promise} API response
   */
  async deleteContacorrentecooperado(id) {
    return await this.apiClient.delete(`/api/conta-corrente-cooperado/${id}`);
  }

  /**
   * CoverageModuleGroup
   * API para a entidade CoverageModuleGroup para produtos TOTVS
   * Version: 1.000
   * Available in: GPS, Saúde
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async coveragemodulegroup(params = {}) {
    return await this.apiClient.get('/api/coveragemodulegroup', params);
  }

  /**
   * Get CoverageModuleGroup by ID
   * @param {string} id - CoverageModuleGroup ID
   * @returns {Promise} API response
   */
  async getCoveragemodulegroupById(id) {
    return await this.apiClient.get(`/api/coveragemodulegroup/${id}`);
  }

  /**
   * Create new CoverageModuleGroup
   * @param {Object} data - CoverageModuleGroup data
   * @returns {Promise} API response
   */
  async createCoveragemodulegroup(data) {
    return await this.apiClient.post('/api/coveragemodulegroup', data);
  }

  /**
   * Update CoverageModuleGroup
   * @param {string} id - CoverageModuleGroup ID
   * @param {Object} data - Updated CoverageModuleGroup data
   * @returns {Promise} API response
   */
  async updateCoveragemodulegroup(id, data) {
    return await this.apiClient.put(`/api/coveragemodulegroup/${id}`, data);
  }

  /**
   * Delete CoverageModuleGroup
   * @param {string} id - CoverageModuleGroup ID
   * @returns {Promise} API response
   */
  async deleteCoveragemodulegroup(id) {
    return await this.apiClient.delete(`/api/coveragemodulegroup/${id}`);
  }

  /**
   * CoverageModuleGroup
   * API para a entidade CoverageModuleGroup para produtos TOTVS
   * Version: 1.000
   * Available in: GPS, Saúde
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async coveragemodulegroup(params = {}) {
    return await this.apiClient.get('/api/coveragemodulegroup', params);
  }

  /**
   * Get CoverageModuleGroup by ID
   * @param {string} id - CoverageModuleGroup ID
   * @returns {Promise} API response
   */
  async getCoveragemodulegroupById(id) {
    return await this.apiClient.get(`/api/coveragemodulegroup/${id}`);
  }

  /**
   * Create new CoverageModuleGroup
   * @param {Object} data - CoverageModuleGroup data
   * @returns {Promise} API response
   */
  async createCoveragemodulegroup(data) {
    return await this.apiClient.post('/api/coveragemodulegroup', data);
  }

  /**
   * Update CoverageModuleGroup
   * @param {string} id - CoverageModuleGroup ID
   * @param {Object} data - Updated CoverageModuleGroup data
   * @returns {Promise} API response
   */
  async updateCoveragemodulegroup(id, data) {
    return await this.apiClient.put(`/api/coveragemodulegroup/${id}`, data);
  }

  /**
   * Delete CoverageModuleGroup
   * @param {string} id - CoverageModuleGroup ID
   * @returns {Promise} API response
   */
  async deleteCoveragemodulegroup(id) {
    return await this.apiClient.delete(`/api/coveragemodulegroup/${id}`);
  }

}
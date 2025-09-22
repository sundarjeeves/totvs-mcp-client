export class TOTVSConstruoeprojetosClient {
  constructor(apiClient) {
    this.apiClient = apiClient;
  }

  // ========================================
  // TOTVS CONSTRUÇÃO E PROJETOS APIs
  // Based on TOTVS API Reference: https://api.totvs.com.br/referencelist
  // Category: Construção e Projetos
  // ========================================

  /**
   * Insumos para Projetos
   * API de insumos para projetos
   * Version: 1.000
   * Available in: RM, Construção e Projetos
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async insumosparaprojetos(params = {}) {
    return await this.apiClient.get('/api/insumos-para-projetos', params);
  }

  /**
   * Get Insumos para Projetos by ID
   * @param {string} id - Insumos para Projetos ID
   * @returns {Promise} API response
   */
  async getInsumosparaprojetosById(id) {
    return await this.apiClient.get(`/api/insumos-para-projetos/${id}`);
  }

  /**
   * Create new Insumos para Projetos
   * @param {Object} data - Insumos para Projetos data
   * @returns {Promise} API response
   */
  async createInsumosparaprojetos(data) {
    return await this.apiClient.post('/api/insumos-para-projetos', data);
  }

  /**
   * Update Insumos para Projetos
   * @param {string} id - Insumos para Projetos ID
   * @param {Object} data - Updated Insumos para Projetos data
   * @returns {Promise} API response
   */
  async updateInsumosparaprojetos(id, data) {
    return await this.apiClient.put(`/api/insumos-para-projetos/${id}`, data);
  }

  /**
   * Delete Insumos para Projetos
   * @param {string} id - Insumos para Projetos ID
   * @returns {Promise} API response
   */
  async deleteInsumosparaprojetos(id) {
    return await this.apiClient.delete(`/api/insumos-para-projetos/${id}`);
  }

  /**
   * Insumos para Projetos
   * API de insumos para projetos
   * Version: 1.000
   * Available in: RM, Construção e Projetos
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async insumosparaprojetos(params = {}) {
    return await this.apiClient.get('/api/insumos-para-projetos', params);
  }

  /**
   * Get Insumos para Projetos by ID
   * @param {string} id - Insumos para Projetos ID
   * @returns {Promise} API response
   */
  async getInsumosparaprojetosById(id) {
    return await this.apiClient.get(`/api/insumos-para-projetos/${id}`);
  }

  /**
   * Create new Insumos para Projetos
   * @param {Object} data - Insumos para Projetos data
   * @returns {Promise} API response
   */
  async createInsumosparaprojetos(data) {
    return await this.apiClient.post('/api/insumos-para-projetos', data);
  }

  /**
   * Update Insumos para Projetos
   * @param {string} id - Insumos para Projetos ID
   * @param {Object} data - Updated Insumos para Projetos data
   * @returns {Promise} API response
   */
  async updateInsumosparaprojetos(id, data) {
    return await this.apiClient.put(`/api/insumos-para-projetos/${id}`, data);
  }

  /**
   * Delete Insumos para Projetos
   * @param {string} id - Insumos para Projetos ID
   * @returns {Promise} API response
   */
  async deleteInsumosparaprojetos(id) {
    return await this.apiClient.delete(`/api/insumos-para-projetos/${id}`);
  }

}
export class TOTVSServiosClient {
  constructor(apiClient) {
    this.apiClient = apiClient;
  }

  // ========================================
  // TOTVS SERVIÇOS APIs
  // Based on TOTVS API Reference: https://api.totvs.com.br/referencelist
  // Category: Serviços
  // ========================================

  /**
   * Apontamento de Visita
   * API para a entidade Apontamento de Visita (annotation) para produtos TOTVS
   * Version: 1.000
   * Available in: Protheus, Serviços
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async apontamentodevisita(params = {}) {
    return await this.apiClient.get('/api/apontamento-de-visita', params);
  }

  /**
   * Get Apontamento de Visita by ID
   * @param {string} id - Apontamento de Visita ID
   * @returns {Promise} API response
   */
  async getApontamentodevisitaById(id) {
    return await this.apiClient.get(`/api/apontamento-de-visita/${id}`);
  }

  /**
   * Create new Apontamento de Visita
   * @param {Object} data - Apontamento de Visita data
   * @returns {Promise} API response
   */
  async createApontamentodevisita(data) {
    return await this.apiClient.post('/api/apontamento-de-visita', data);
  }

  /**
   * Update Apontamento de Visita
   * @param {string} id - Apontamento de Visita ID
   * @param {Object} data - Updated Apontamento de Visita data
   * @returns {Promise} API response
   */
  async updateApontamentodevisita(id, data) {
    return await this.apiClient.put(`/api/apontamento-de-visita/${id}`, data);
  }

  /**
   * Delete Apontamento de Visita
   * @param {string} id - Apontamento de Visita ID
   * @returns {Promise} API response
   */
  async deleteApontamentodevisita(id) {
    return await this.apiClient.delete(`/api/apontamento-de-visita/${id}`);
  }

  /**
   * Apontamento de Visita
   * API para a entidade Apontamento de Visita (annotation) para produtos TOTVS
   * Version: 1.000
   * Available in: Protheus, Serviços
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async apontamentodevisita(params = {}) {
    return await this.apiClient.get('/api/apontamento-de-visita', params);
  }

  /**
   * Get Apontamento de Visita by ID
   * @param {string} id - Apontamento de Visita ID
   * @returns {Promise} API response
   */
  async getApontamentodevisitaById(id) {
    return await this.apiClient.get(`/api/apontamento-de-visita/${id}`);
  }

  /**
   * Create new Apontamento de Visita
   * @param {Object} data - Apontamento de Visita data
   * @returns {Promise} API response
   */
  async createApontamentodevisita(data) {
    return await this.apiClient.post('/api/apontamento-de-visita', data);
  }

  /**
   * Update Apontamento de Visita
   * @param {string} id - Apontamento de Visita ID
   * @param {Object} data - Updated Apontamento de Visita data
   * @returns {Promise} API response
   */
  async updateApontamentodevisita(id, data) {
    return await this.apiClient.put(`/api/apontamento-de-visita/${id}`, data);
  }

  /**
   * Delete Apontamento de Visita
   * @param {string} id - Apontamento de Visita ID
   * @returns {Promise} API response
   */
  async deleteApontamentodevisita(id) {
    return await this.apiClient.delete(`/api/apontamento-de-visita/${id}`);
  }

}
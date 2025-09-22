export class TOTVSSupplychainClient {
  constructor(apiClient) {
    this.apiClient = apiClient;
  }

  // ========================================
  // TOTVS SUPPLY CHAIN APIs
  // Based on TOTVS API Reference: https://api.totvs.com.br/referencelist
  // Category: Supply Chain
  // ========================================

  /**
   * Cotação de Compra
   * API para manutenção do cadastro de cotação de compra.
   * Version: 1.000
   * Available in: Logix, Supply Chain
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async cotaodecompra(params = {}) {
    return await this.apiClient.get('/api/cota-o-de-compra', params);
  }

  /**
   * Get Cotação de Compra by ID
   * @param {string} id - Cotação de Compra ID
   * @returns {Promise} API response
   */
  async getCotaodecompraById(id) {
    return await this.apiClient.get(`/api/cota-o-de-compra/${id}`);
  }

  /**
   * Create new Cotação de Compra
   * @param {Object} data - Cotação de Compra data
   * @returns {Promise} API response
   */
  async createCotaodecompra(data) {
    return await this.apiClient.post('/api/cota-o-de-compra', data);
  }

  /**
   * Update Cotação de Compra
   * @param {string} id - Cotação de Compra ID
   * @param {Object} data - Updated Cotação de Compra data
   * @returns {Promise} API response
   */
  async updateCotaodecompra(id, data) {
    return await this.apiClient.put(`/api/cota-o-de-compra/${id}`, data);
  }

  /**
   * Delete Cotação de Compra
   * @param {string} id - Cotação de Compra ID
   * @returns {Promise} API response
   */
  async deleteCotaodecompra(id) {
    return await this.apiClient.delete(`/api/cota-o-de-compra/${id}`);
  }

  /**
   * Cotação de Compra
   * API para manutenção do cadastro de cotação de compra.
   * Version: 1.000
   * Available in: Logix, Supply Chain
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async cotaodecompra(params = {}) {
    return await this.apiClient.get('/api/cota-o-de-compra', params);
  }

  /**
   * Get Cotação de Compra by ID
   * @param {string} id - Cotação de Compra ID
   * @returns {Promise} API response
   */
  async getCotaodecompraById(id) {
    return await this.apiClient.get(`/api/cota-o-de-compra/${id}`);
  }

  /**
   * Create new Cotação de Compra
   * @param {Object} data - Cotação de Compra data
   * @returns {Promise} API response
   */
  async createCotaodecompra(data) {
    return await this.apiClient.post('/api/cota-o-de-compra', data);
  }

  /**
   * Update Cotação de Compra
   * @param {string} id - Cotação de Compra ID
   * @param {Object} data - Updated Cotação de Compra data
   * @returns {Promise} API response
   */
  async updateCotaodecompra(id, data) {
    return await this.apiClient.put(`/api/cota-o-de-compra/${id}`, data);
  }

  /**
   * Delete Cotação de Compra
   * @param {string} id - Cotação de Compra ID
   * @returns {Promise} API response
   */
  async deleteCotaodecompra(id) {
    return await this.apiClient.delete(`/api/cota-o-de-compra/${id}`);
  }

}
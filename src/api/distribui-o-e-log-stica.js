export class TOTVSDistribuioelogsticaClient {
  constructor(apiClient) {
    this.apiClient = apiClient;
  }

  // ========================================
  // TOTVS DISTRIBUIÇÃO E LOGÍSTICA APIs
  // Based on TOTVS API Reference: https://api.totvs.com.br/referencelist
  // Category: Distribuição e Logística
  // ========================================

  /**
   * Pedidos
   * API de Pedidos de Venda TOTVS
   * Version: 1.000
   * Available in: Winthor, Distribuição e Logística
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async pedidos(params = {}) {
    return await this.apiClient.get('/api/pedidos', params);
  }

  /**
   * Get Pedidos by ID
   * @param {string} id - Pedidos ID
   * @returns {Promise} API response
   */
  async getPedidosById(id) {
    return await this.apiClient.get(`/api/pedidos/${id}`);
  }

  /**
   * Create new Pedidos
   * @param {Object} data - Pedidos data
   * @returns {Promise} API response
   */
  async createPedidos(data) {
    return await this.apiClient.post('/api/pedidos', data);
  }

  /**
   * Update Pedidos
   * @param {string} id - Pedidos ID
   * @param {Object} data - Updated Pedidos data
   * @returns {Promise} API response
   */
  async updatePedidos(id, data) {
    return await this.apiClient.put(`/api/pedidos/${id}`, data);
  }

  /**
   * Delete Pedidos
   * @param {string} id - Pedidos ID
   * @returns {Promise} API response
   */
  async deletePedidos(id) {
    return await this.apiClient.delete(`/api/pedidos/${id}`);
  }

  /**
   * Pedidos
   * API de Pedidos de Venda TOTVS
   * Version: 1.000
   * Available in: Winthor, Distribuição e Logística
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async pedidos(params = {}) {
    return await this.apiClient.get('/api/pedidos', params);
  }

  /**
   * Get Pedidos by ID
   * @param {string} id - Pedidos ID
   * @returns {Promise} API response
   */
  async getPedidosById(id) {
    return await this.apiClient.get(`/api/pedidos/${id}`);
  }

  /**
   * Create new Pedidos
   * @param {Object} data - Pedidos data
   * @returns {Promise} API response
   */
  async createPedidos(data) {
    return await this.apiClient.post('/api/pedidos', data);
  }

  /**
   * Update Pedidos
   * @param {string} id - Pedidos ID
   * @param {Object} data - Updated Pedidos data
   * @returns {Promise} API response
   */
  async updatePedidos(id, data) {
    return await this.apiClient.put(`/api/pedidos/${id}`, data);
  }

  /**
   * Delete Pedidos
   * @param {string} id - Pedidos ID
   * @returns {Promise} API response
   */
  async deletePedidos(id) {
    return await this.apiClient.delete(`/api/pedidos/${id}`);
  }

  /**
   * Prazo permanência
   * API para Consulta RFB - 2.2.9 - Prazo Permanência
   * Version: 2.000
   * Available in: Sara, Distribuição e Logística
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async prazopermanncia(params = {}) {
    return await this.apiClient.get('/api/prazo-perman-ncia', params);
  }

  /**
   * Get Prazo permanência by ID
   * @param {string} id - Prazo permanência ID
   * @returns {Promise} API response
   */
  async getPrazopermannciaById(id) {
    return await this.apiClient.get(`/api/prazo-perman-ncia/${id}`);
  }

  /**
   * Create new Prazo permanência
   * @param {Object} data - Prazo permanência data
   * @returns {Promise} API response
   */
  async createPrazopermanncia(data) {
    return await this.apiClient.post('/api/prazo-perman-ncia', data);
  }

  /**
   * Update Prazo permanência
   * @param {string} id - Prazo permanência ID
   * @param {Object} data - Updated Prazo permanência data
   * @returns {Promise} API response
   */
  async updatePrazopermanncia(id, data) {
    return await this.apiClient.put(`/api/prazo-perman-ncia/${id}`, data);
  }

  /**
   * Delete Prazo permanência
   * @param {string} id - Prazo permanência ID
   * @returns {Promise} API response
   */
  async deletePrazopermanncia(id) {
    return await this.apiClient.delete(`/api/prazo-perman-ncia/${id}`);
  }

  /**
   * Prazo permanência
   * API para Consulta RFB - 2.2.9 - Prazo Permanência
   * Version: 2.000
   * Available in: Sara, Distribuição e Logística
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async prazopermanncia(params = {}) {
    return await this.apiClient.get('/api/prazo-perman-ncia', params);
  }

  /**
   * Get Prazo permanência by ID
   * @param {string} id - Prazo permanência ID
   * @returns {Promise} API response
   */
  async getPrazopermannciaById(id) {
    return await this.apiClient.get(`/api/prazo-perman-ncia/${id}`);
  }

  /**
   * Create new Prazo permanência
   * @param {Object} data - Prazo permanência data
   * @returns {Promise} API response
   */
  async createPrazopermanncia(data) {
    return await this.apiClient.post('/api/prazo-perman-ncia', data);
  }

  /**
   * Update Prazo permanência
   * @param {string} id - Prazo permanência ID
   * @param {Object} data - Updated Prazo permanência data
   * @returns {Promise} API response
   */
  async updatePrazopermanncia(id, data) {
    return await this.apiClient.put(`/api/prazo-perman-ncia/${id}`, data);
  }

  /**
   * Delete Prazo permanência
   * @param {string} id - Prazo permanência ID
   * @returns {Promise} API response
   */
  async deletePrazopermanncia(id) {
    return await this.apiClient.delete(`/api/prazo-perman-ncia/${id}`);
  }

}
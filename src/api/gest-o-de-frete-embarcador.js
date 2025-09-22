export class TOTVSGestodefreteembarcadorClient {
  constructor(apiClient) {
    this.apiClient = apiClient;
  }

  // ========================================
  // TOTVS GESTÃO DE FRETE EMBARCADOR APIs
  // Based on TOTVS API Reference: https://api.totvs.com.br/referencelist
  // Category: Gestão de Frete Embarcador
  // ========================================

  /**
   * FreightInvoices
   * API para o cadastro de fatura de frete no SIGAGFE - TOTVS
   * Version: 1.000
   * Available in: Protheus, Gestão de Frete Embarcador
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async freightinvoices(params = {}) {
    return await this.apiClient.get('/api/freightinvoices', params);
  }

  /**
   * Get FreightInvoices by ID
   * @param {string} id - FreightInvoices ID
   * @returns {Promise} API response
   */
  async getFreightinvoicesById(id) {
    return await this.apiClient.get(`/api/freightinvoices/${id}`);
  }

  /**
   * Create new FreightInvoices
   * @param {Object} data - FreightInvoices data
   * @returns {Promise} API response
   */
  async createFreightinvoices(data) {
    return await this.apiClient.post('/api/freightinvoices', data);
  }

  /**
   * Update FreightInvoices
   * @param {string} id - FreightInvoices ID
   * @param {Object} data - Updated FreightInvoices data
   * @returns {Promise} API response
   */
  async updateFreightinvoices(id, data) {
    return await this.apiClient.put(`/api/freightinvoices/${id}`, data);
  }

  /**
   * Delete FreightInvoices
   * @param {string} id - FreightInvoices ID
   * @returns {Promise} API response
   */
  async deleteFreightinvoices(id) {
    return await this.apiClient.delete(`/api/freightinvoices/${id}`);
  }

  /**
   * FreightInvoices
   * API para o cadastro de fatura de frete no SIGAGFE - TOTVS
   * Version: 1.000
   * Available in: Protheus, Gestão de Frete Embarcador
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async freightinvoices(params = {}) {
    return await this.apiClient.get('/api/freightinvoices', params);
  }

  /**
   * Get FreightInvoices by ID
   * @param {string} id - FreightInvoices ID
   * @returns {Promise} API response
   */
  async getFreightinvoicesById(id) {
    return await this.apiClient.get(`/api/freightinvoices/${id}`);
  }

  /**
   * Create new FreightInvoices
   * @param {Object} data - FreightInvoices data
   * @returns {Promise} API response
   */
  async createFreightinvoices(data) {
    return await this.apiClient.post('/api/freightinvoices', data);
  }

  /**
   * Update FreightInvoices
   * @param {string} id - FreightInvoices ID
   * @param {Object} data - Updated FreightInvoices data
   * @returns {Promise} API response
   */
  async updateFreightinvoices(id, data) {
    return await this.apiClient.put(`/api/freightinvoices/${id}`, data);
  }

  /**
   * Delete FreightInvoices
   * @param {string} id - FreightInvoices ID
   * @returns {Promise} API response
   */
  async deleteFreightinvoices(id) {
    return await this.apiClient.delete(`/api/freightinvoices/${id}`);
  }

}
export class TOTVSAgroindstriaClient {
  constructor(apiClient) {
    this.apiClient = apiClient;
  }

  // ========================================
  // TOTVS AGROINDÚSTRIA APIs
  // Based on TOTVS API Reference: https://api.totvs.com.br/referencelist
  // Category: Agroindústria
  // ========================================

  /**
   * Equipment Resource Type API
   * The TOTVS Agriculture API (aka T-Agri API) is a RESTFul API that provides entities and resources based on the agriculture context for TOTVS' solutions.

Below is a list of available REST API call for business agriculture resources.
   * Version: 1.000
   * Available in: AgriAPI, Agroindústria
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async equipmentresourcetypeapi(params = {}) {
    return await this.apiClient.get('/api/equipment-resource-type-api', params);
  }

  /**
   * Get Equipment Resource Type API by ID
   * @param {string} id - Equipment Resource Type API ID
   * @returns {Promise} API response
   */
  async getEquipmentresourcetypeapiById(id) {
    return await this.apiClient.get(`/api/equipment-resource-type-api/${id}`);
  }

  /**
   * Create new Equipment Resource Type API
   * @param {Object} data - Equipment Resource Type API data
   * @returns {Promise} API response
   */
  async createEquipmentresourcetypeapi(data) {
    return await this.apiClient.post('/api/equipment-resource-type-api', data);
  }

  /**
   * Update Equipment Resource Type API
   * @param {string} id - Equipment Resource Type API ID
   * @param {Object} data - Updated Equipment Resource Type API data
   * @returns {Promise} API response
   */
  async updateEquipmentresourcetypeapi(id, data) {
    return await this.apiClient.put(`/api/equipment-resource-type-api/${id}`, data);
  }

  /**
   * Delete Equipment Resource Type API
   * @param {string} id - Equipment Resource Type API ID
   * @returns {Promise} API response
   */
  async deleteEquipmentresourcetypeapi(id) {
    return await this.apiClient.delete(`/api/equipment-resource-type-api/${id}`);
  }

  /**
   * Equipment Resource Type API
   * The TOTVS Agriculture API (aka T-Agri API) is a RESTFul API that provides entities and resources based on the agriculture context for TOTVS' solutions.

Below is a list of available REST API call for business agriculture resources.
   * Version: 1.000
   * Available in: AgriAPI, Agroindústria
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async equipmentresourcetypeapi(params = {}) {
    return await this.apiClient.get('/api/equipment-resource-type-api', params);
  }

  /**
   * Get Equipment Resource Type API by ID
   * @param {string} id - Equipment Resource Type API ID
   * @returns {Promise} API response
   */
  async getEquipmentresourcetypeapiById(id) {
    return await this.apiClient.get(`/api/equipment-resource-type-api/${id}`);
  }

  /**
   * Create new Equipment Resource Type API
   * @param {Object} data - Equipment Resource Type API data
   * @returns {Promise} API response
   */
  async createEquipmentresourcetypeapi(data) {
    return await this.apiClient.post('/api/equipment-resource-type-api', data);
  }

  /**
   * Update Equipment Resource Type API
   * @param {string} id - Equipment Resource Type API ID
   * @param {Object} data - Updated Equipment Resource Type API data
   * @returns {Promise} API response
   */
  async updateEquipmentresourcetypeapi(id, data) {
    return await this.apiClient.put(`/api/equipment-resource-type-api/${id}`, data);
  }

  /**
   * Delete Equipment Resource Type API
   * @param {string} id - Equipment Resource Type API ID
   * @returns {Promise} API response
   */
  async deleteEquipmentresourcetypeapi(id) {
    return await this.apiClient.delete(`/api/equipment-resource-type-api/${id}`);
  }

}
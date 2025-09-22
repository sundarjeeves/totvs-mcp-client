/**
 * TOTVS Servicos API Client
 * 
 * This client provides access to 223 TOTVS APIs in the Servicos category.
 * Generated from official TOTVS API Reference: https://api.totvs.com.br/referencelist
 * 
 * @class TOTVSServicosClient
 */

export class TOTVSServicosClient {
  constructor(apiClient) {
    this.apiClient = apiClient;
  }

  // ========================================
  // TOTVS SERVICOS APIs
  // Based on TOTVS API Reference: https://api.totvs.com.br/referencelist
  // Category: Servicos
  // Total APIs: 223
  // ========================================

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  /**
   * ${api.title}
   * ${api.description || 'API endpoint for ' + api.title}
   * Version: ${api.version}
   * Available in: ${api.availableIn.join(', ') || 'Multiple TOTVS products'}
   * Groups: ${api.groups.join(', ') || 'General'}
   * @param {Object} params - Query parameters
   * @returns {Promise} API response
   */
  async ${methodName}(params = {}) {
    return await this.apiClient.get('${endpoint}', params);
  }

  /**
   * Create new ${api.title}
   * @param {Object} data - Data for the new ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(data) {
    return await this.apiClient.post('${endpoint}', data);
  }

  /**
   * Update ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @param {Object} data - Updated data
   * @returns {Promise} API response
   */
  async update${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id, data) {
    return await this.apiClient.put('${endpoint}/${id}', data);
  }

  /**
   * Delete ${api.title}
   * @param {string|number} id - ID of the ${api.title.toLowerCase()}
   * @returns {Promise} API response
   */
  async delete${methodName.charAt(0).toUpperCase() + methodName.slice(1)}(id) {
    return await this.apiClient.delete('${endpoint}/${id}');
  }

  // ========================================
  // UTILITY METHODS
  // ========================================

  /**
   * Get all available APIs in this category
   * @returns {Array} List of available APIs
   */
  getAvailableAPIs() {
    return [
      { title: 'Centro de Custo', version: '1.000', availableIn: ['Protheus', 'RM', 'Serviços'] },
      { title: 'Perfil de Aprovação', version: '1.000', availableIn: ['Protheus', 'Logix', 'Serviços'] },
      { title: 'Eventos', version: '1.000', availableIn: ['Protheus', 'Serviços'] },
      { title: 'Centro de Custo', version: '1.000', availableIn: ['Protheus', 'RM', 'Serviços'] },
      { title: 'Perfil de Aprovação', version: '1.000', availableIn: ['Protheus', 'Logix', 'Serviços'] },
      { title: 'Eventos', version: '1.000', availableIn: ['Protheus', 'Serviços'] },
      { title: 'Painel de Impressão da CAT', version: '1.000', availableIn: ['Protheus', 'Serviços'] },
      { title: 'Suspects', version: '1.000', availableIn: ['Protheus', 'Datasul', 'Serviços'] },
      { title: 'Classe de Valor', version: '1.000', availableIn: ['Protheus', 'Serviços'] },
      { title: 'Centro de Custo', version: '1.000', availableIn: ['Protheus', 'RM', 'Serviços'] },
      { title: 'Perfil de Aprovação', version: '1.000', availableIn: ['Protheus', 'Logix', 'Serviços'] },
      { title: 'Eventos', version: '1.000', availableIn: ['Protheus', 'Serviços'] },
      { title: 'Painel de Impressão da CAT', version: '1.000', availableIn: ['Protheus', 'Serviços'] },
      { title: 'Suspects', version: '1.000', availableIn: ['Protheus', 'Datasul', 'Serviços'] },
      { title: 'Classe de Valor', version: '1.000', availableIn: ['Protheus', 'Serviços'] },
      { title: 'Lista de eventos', version: '1.000', availableIn: ['Protheus', 'RM', 'Datasul', 'Logix', 'Serviços'] },
      { title: 'Grupo de Compras', version: '1.000', availableIn: ['Protheus', 'Serviços'] },
      { title: 'Unidade de Medida', version: '1.000', availableIn: ['RM', 'Serviços'] },
      { title: 'Item Contábil', version: '1.000', availableIn: ['Protheus', 'Serviços'] },
      { title: 'Transportadora', version: '1.000', availableIn: ['RM', 'Serviços'] },
      { title: 'Evento Totalizador S-5503', version: '1.000', availableIn: ['Protheus', 'RM', 'Datasul', 'Logix', 'Serviços'] },
      { title: 'Centro de Custo', version: '1.000', availableIn: ['Protheus', 'RM', 'Serviços'] },
      { title: 'Perfil de Aprovação', version: '1.000', availableIn: ['Protheus', 'Logix', 'Serviços'] },
      { title: 'Eventos', version: '1.000', availableIn: ['Protheus', 'Serviços'] },
      { title: 'Painel de Impressão da CAT', version: '1.000', availableIn: ['Protheus', 'Serviços'] },
      { title: 'Suspects', version: '1.000', availableIn: ['Protheus', 'Datasul', 'Serviços'] },
      { title: 'Classe de Valor', version: '1.000', availableIn: ['Protheus', 'Serviços'] },
      { title: 'Lista de eventos', version: '1.000', availableIn: ['Protheus', 'RM', 'Datasul', 'Logix', 'Serviços'] },
      { title: 'Grupo de Compras', version: '1.000', availableIn: ['Protheus', 'Serviços'] },
      { title: 'Unidade de Medida', version: '1.000', availableIn: ['RM', 'Serviços'] },
      { title: 'Item Contábil', version: '1.000', availableIn: ['Protheus', 'Serviços'] },
      { title: 'Transportadora', version: '1.000', availableIn: ['RM', 'Serviços'] },
      { title: 'Evento Totalizador S-5503', version: '1.000', availableIn: ['Protheus', 'RM', 'Datasul', 'Logix', 'Serviços'] },
      { title: 'Marca', version: '1.000', availableIn: ['RM', 'Serviços'] },
      { title: 'Vendedores', version: '1.000', availableIn: ['RMS', 'Serviços'] },
      { title: 'Seller', version: '1.00', availableIn: ['RM', 'Serviços'] },
      { title: 'Cambio', version: '1.000', availableIn: ['Protheus', 'Serviços'] },
      { title: 'Centro de Custo', version: '1.000', availableIn: ['Protheus', 'RM', 'Serviços'] },
      { title: 'Perfil de Aprovação', version: '1.000', availableIn: ['Protheus', 'Logix', 'Serviços'] },
      { title: 'Eventos', version: '1.000', availableIn: ['Protheus', 'Serviços'] },
      { title: 'Painel de Impressão da CAT', version: '1.000', availableIn: ['Protheus', 'Serviços'] },
      { title: 'Suspects', version: '1.000', availableIn: ['Protheus', 'Datasul', 'Serviços'] },
      { title: 'Classe de Valor', version: '1.000', availableIn: ['Protheus', 'Serviços'] },
      { title: 'Lista de eventos', version: '1.000', availableIn: ['Protheus', 'RM', 'Datasul', 'Logix', 'Serviços'] },
      { title: 'Grupo de Compras', version: '1.000', availableIn: ['Protheus', 'Serviços'] },
      { title: 'Unidade de Medida', version: '1.000', availableIn: ['RM', 'Serviços'] },
      { title: 'Item Contábil', version: '1.000', availableIn: ['Protheus', 'Serviços'] },
      { title: 'Transportadora', version: '1.000', availableIn: ['RM', 'Serviços'] },
      { title: 'Evento Totalizador S-5503', version: '1.000', availableIn: ['Protheus', 'RM', 'Datasul', 'Logix', 'Serviços'] },
      { title: 'Marca', version: '1.000', availableIn: ['RM', 'Serviços'] },
      { title: 'Vendedores', version: '1.000', availableIn: ['RMS', 'Serviços'] },
      { title: 'Seller', version: '1.00', availableIn: ['RM', 'Serviços'] },
      { title: 'Cambio', version: '1.000', availableIn: ['Protheus', 'Serviços'] },
      { title: 'Filiais', version: '1.000', availableIn: ['Protheus', 'RM', 'Datasul', 'Logix', 'Serviços'] },
      { title: 'Transportadora', version: '1.000', availableIn: ['Protheus', 'Serviços'] },
      { title: 'Contatos', version: '1.000', availableIn: ['Protheus', 'Serviços'] },
      { title: 'Aprovadores', version: '1.000', availableIn: ['Protheus', 'Datasul', 'Serviços'] },
      { title: 'Centro de Custo', version: '1.000', availableIn: ['Protheus', 'RM', 'Serviços'] },
      { title: 'Perfil de Aprovação', version: '1.000', availableIn: ['Protheus', 'Logix', 'Serviços'] },
      { title: 'Eventos', version: '1.000', availableIn: ['Protheus', 'Serviços'] },
      { title: 'Painel de Impressão da CAT', version: '1.000', availableIn: ['Protheus', 'Serviços'] },
      { title: 'Suspects', version: '1.000', availableIn: ['Protheus', 'Datasul', 'Serviços'] },
      { title: 'Classe de Valor', version: '1.000', availableIn: ['Protheus', 'Serviços'] },
      { title: 'Lista de eventos', version: '1.000', availableIn: ['Protheus', 'RM', 'Datasul', 'Logix', 'Serviços'] },
      { title: 'Grupo de Compras', version: '1.000', availableIn: ['Protheus', 'Serviços'] },
      { title: 'Unidade de Medida', version: '1.000', availableIn: ['RM', 'Serviços'] },
      { title: 'Item Contábil', version: '1.000', availableIn: ['Protheus', 'Serviços'] },
      { title: 'Transportadora', version: '1.000', availableIn: ['RM', 'Serviços'] },
      { title: 'Evento Totalizador S-5503', version: '1.000', availableIn: ['Protheus', 'RM', 'Datasul', 'Logix', 'Serviços'] },
      { title: 'Marca', version: '1.000', availableIn: ['RM', 'Serviços'] },
      { title: 'Vendedores', version: '1.000', availableIn: ['RMS', 'Serviços'] },
      { title: 'Seller', version: '1.00', availableIn: ['RM', 'Serviços'] },
      { title: 'Cambio', version: '1.000', availableIn: ['Protheus', 'Serviços'] },
      { title: 'Filiais', version: '1.000', availableIn: ['Protheus', 'RM', 'Datasul', 'Logix', 'Serviços'] },
      { title: 'Transportadora', version: '1.000', availableIn: ['Protheus', 'Serviços'] },
      { title: 'Contatos', version: '1.000', availableIn: ['Protheus', 'Serviços'] },
      { title: 'Aprovadores', version: '1.000', availableIn: ['Protheus', 'Datasul', 'Serviços'] },
      { title: 'Locais de Estoque', version: '1.002', availableIn: ['RM', 'Serviços'] },
      { title: 'Coletor', version: '1.000', availableIn: ['Protheus', 'RM', 'Datasul', 'Logix', 'Serviços'] },
      { title: 'Calendário Contábil', version: '1.000', availableIn: ['Protheus', 'Serviços'] },
      { title: 'Centro de Custo', version: '1.000', availableIn: ['Protheus', 'RM', 'Serviços'] },
      { title: 'Perfil de Aprovação', version: '1.000', availableIn: ['Protheus', 'Logix', 'Serviços'] },
      { title: 'Eventos', version: '1.000', availableIn: ['Protheus', 'Serviços'] },
      { title: 'Painel de Impressão da CAT', version: '1.000', availableIn: ['Protheus', 'Serviços'] },
      { title: 'Suspects', version: '1.000', availableIn: ['Protheus', 'Datasul', 'Serviços'] },
      { title: 'Classe de Valor', version: '1.000', availableIn: ['Protheus', 'Serviços'] },
      { title: 'Lista de eventos', version: '1.000', availableIn: ['Protheus', 'RM', 'Datasul', 'Logix', 'Serviços'] },
      { title: 'Grupo de Compras', version: '1.000', availableIn: ['Protheus', 'Serviços'] },
      { title: 'Unidade de Medida', version: '1.000', availableIn: ['RM', 'Serviços'] },
      { title: 'Item Contábil', version: '1.000', availableIn: ['Protheus', 'Serviços'] },
      { title: 'Transportadora', version: '1.000', availableIn: ['RM', 'Serviços'] },
      { title: 'Evento Totalizador S-5503', version: '1.000', availableIn: ['Protheus', 'RM', 'Datasul', 'Logix', 'Serviços'] },
      { title: 'Marca', version: '1.000', availableIn: ['RM', 'Serviços'] },
      { title: 'Vendedores', version: '1.000', availableIn: ['RMS', 'Serviços'] },
      { title: 'Seller', version: '1.00', availableIn: ['RM', 'Serviços'] },
      { title: 'Cambio', version: '1.000', availableIn: ['Protheus', 'Serviços'] },
      { title: 'Filiais', version: '1.000', availableIn: ['Protheus', 'RM', 'Datasul', 'Logix', 'Serviços'] },
      { title: 'Transportadora', version: '1.000', availableIn: ['Protheus', 'Serviços'] },
      { title: 'Contatos', version: '1.000', availableIn: ['Protheus', 'Serviços'] },
      { title: 'Aprovadores', version: '1.000', availableIn: ['Protheus', 'Datasul', 'Serviços'] },
      { title: 'Locais de Estoque', version: '1.002', availableIn: ['RM', 'Serviços'] },
      { title: 'Coletor', version: '1.000', availableIn: ['Protheus', 'RM', 'Datasul', 'Logix', 'Serviços'] },
      { title: 'Calendário Contábil', version: '1.000', availableIn: ['Protheus', 'Serviços'] },
      { title: 'Notas', version: '1.000', availableIn: ['Protheus', 'Serviços'] },
      { title: 'Grupo de Produto', version: '1.000', availableIn: ['RM', 'Serviços'] },
      { title: 'Comissão de Venda', version: '1.000', availableIn: ['Protheus', 'Serviços'] },
      { title: 'Canal de Venda', version: '2.000', availableIn: ['Datasul', 'Serviços'] },
      { title: 'Centro de Custo', version: '1.000', availableIn: ['Protheus', 'RM', 'Serviços'] },
      { title: 'Perfil de Aprovação', version: '1.000', availableIn: ['Protheus', 'Logix', 'Serviços'] },
      { title: 'Eventos', version: '1.000', availableIn: ['Protheus', 'Serviços'] },
      { title: 'Painel de Impressão da CAT', version: '1.000', availableIn: ['Protheus', 'Serviços'] },
      { title: 'Suspects', version: '1.000', availableIn: ['Protheus', 'Datasul', 'Serviços'] },
      { title: 'Classe de Valor', version: '1.000', availableIn: ['Protheus', 'Serviços'] },
      { title: 'Lista de eventos', version: '1.000', availableIn: ['Protheus', 'RM', 'Datasul', 'Logix', 'Serviços'] },
      { title: 'Grupo de Compras', version: '1.000', availableIn: ['Protheus', 'Serviços'] },
      { title: 'Unidade de Medida', version: '1.000', availableIn: ['RM', 'Serviços'] },
      { title: 'Item Contábil', version: '1.000', availableIn: ['Protheus', 'Serviços'] },
      { title: 'Transportadora', version: '1.000', availableIn: ['RM', 'Serviços'] },
      { title: 'Evento Totalizador S-5503', version: '1.000', availableIn: ['Protheus', 'RM', 'Datasul', 'Logix', 'Serviços'] },
      { title: 'Marca', version: '1.000', availableIn: ['RM', 'Serviços'] },
      { title: 'Vendedores', version: '1.000', availableIn: ['RMS', 'Serviços'] },
      { title: 'Seller', version: '1.00', availableIn: ['RM', 'Serviços'] },
      { title: 'Cambio', version: '1.000', availableIn: ['Protheus', 'Serviços'] },
      { title: 'Filiais', version: '1.000', availableIn: ['Protheus', 'RM', 'Datasul', 'Logix', 'Serviços'] },
      { title: 'Transportadora', version: '1.000', availableIn: ['Protheus', 'Serviços'] },
      { title: 'Contatos', version: '1.000', availableIn: ['Protheus', 'Serviços'] },
      { title: 'Aprovadores', version: '1.000', availableIn: ['Protheus', 'Datasul', 'Serviços'] },
      { title: 'Locais de Estoque', version: '1.002', availableIn: ['RM', 'Serviços'] },
      { title: 'Coletor', version: '1.000', availableIn: ['Protheus', 'RM', 'Datasul', 'Logix', 'Serviços'] },
      { title: 'Calendário Contábil', version: '1.000', availableIn: ['Protheus', 'Serviços'] },
      { title: 'Notas', version: '1.000', availableIn: ['Protheus', 'Serviços'] },
      { title: 'Grupo de Produto', version: '1.000', availableIn: ['RM', 'Serviços'] },
      { title: 'Comissão de Venda', version: '1.000', availableIn: ['Protheus', 'Serviços'] },
      { title: 'Canal de Venda', version: '2.000', availableIn: ['Datasul', 'Serviços'] },
      { title: 'Endereços', version: '1.000', availableIn: ['Protheus', 'Serviços'] },
      { title: 'Prospects', version: '1.000', availableIn: ['Protheus', 'Datasul', 'Serviços'] },
      { title: 'Centro de Custo', version: '1.000', availableIn: ['Protheus', 'RM', 'Serviços'] },
      { title: 'Perfil de Aprovação', version: '1.000', availableIn: ['Protheus', 'Logix', 'Serviços'] },
      { title: 'Eventos', version: '1.000', availableIn: ['Protheus', 'Serviços'] },
      { title: 'Painel de Impressão da CAT', version: '1.000', availableIn: ['Protheus', 'Serviços'] },
      { title: 'Suspects', version: '1.000', availableIn: ['Protheus', 'Datasul', 'Serviços'] },
      { title: 'Classe de Valor', version: '1.000', availableIn: ['Protheus', 'Serviços'] },
      { title: 'Lista de eventos', version: '1.000', availableIn: ['Protheus', 'RM', 'Datasul', 'Logix', 'Serviços'] },
      { title: 'Grupo de Compras', version: '1.000', availableIn: ['Protheus', 'Serviços'] },
      { title: 'Unidade de Medida', version: '1.000', availableIn: ['RM', 'Serviços'] },
      { title: 'Item Contábil', version: '1.000', availableIn: ['Protheus', 'Serviços'] },
      { title: 'Transportadora', version: '1.000', availableIn: ['RM', 'Serviços'] },
      { title: 'Evento Totalizador S-5503', version: '1.000', availableIn: ['Protheus', 'RM', 'Datasul', 'Logix', 'Serviços'] },
      { title: 'Marca', version: '1.000', availableIn: ['RM', 'Serviços'] },
      { title: 'Vendedores', version: '1.000', availableIn: ['RMS', 'Serviços'] },
      { title: 'Seller', version: '1.00', availableIn: ['RM', 'Serviços'] },
      { title: 'Cambio', version: '1.000', availableIn: ['Protheus', 'Serviços'] },
      { title: 'Filiais', version: '1.000', availableIn: ['Protheus', 'RM', 'Datasul', 'Logix', 'Serviços'] },
      { title: 'Transportadora', version: '1.000', availableIn: ['Protheus', 'Serviços'] },
      { title: 'Contatos', version: '1.000', availableIn: ['Protheus', 'Serviços'] },
      { title: 'Aprovadores', version: '1.000', availableIn: ['Protheus', 'Datasul', 'Serviços'] },
      { title: 'Locais de Estoque', version: '1.002', availableIn: ['RM', 'Serviços'] },
      { title: 'Coletor', version: '1.000', availableIn: ['Protheus', 'RM', 'Datasul', 'Logix', 'Serviços'] },
      { title: 'Calendário Contábil', version: '1.000', availableIn: ['Protheus', 'Serviços'] },
      { title: 'Notas', version: '1.000', availableIn: ['Protheus', 'Serviços'] },
      { title: 'Grupo de Produto', version: '1.000', availableIn: ['RM', 'Serviços'] },
      { title: 'Comissão de Venda', version: '1.000', availableIn: ['Protheus', 'Serviços'] },
      { title: 'Canal de Venda', version: '2.000', availableIn: ['Datasul', 'Serviços'] },
      { title: 'Endereços', version: '1.000', availableIn: ['Protheus', 'Serviços'] },
      { title: 'Prospects', version: '1.000', availableIn: ['Protheus', 'Datasul', 'Serviços'] },
      { title: 'Centro de Custo', version: '1.000', availableIn: ['Protheus', 'RM', 'Serviços'] },
      { title: 'Perfil de Aprovação', version: '1.000', availableIn: ['Protheus', 'Logix', 'Serviços'] },
      { title: 'Eventos', version: '1.000', availableIn: ['Protheus', 'Serviços'] },
      { title: 'Painel de Impressão da CAT', version: '1.000', availableIn: ['Protheus', 'Serviços'] },
      { title: 'Suspects', version: '1.000', availableIn: ['Protheus', 'Datasul', 'Serviços'] },
      { title: 'Classe de Valor', version: '1.000', availableIn: ['Protheus', 'Serviços'] },
      { title: 'Lista de eventos', version: '1.000', availableIn: ['Protheus', 'RM', 'Datasul', 'Logix', 'Serviços'] },
      { title: 'Grupo de Compras', version: '1.000', availableIn: ['Protheus', 'Serviços'] },
      { title: 'Unidade de Medida', version: '1.000', availableIn: ['RM', 'Serviços'] },
      { title: 'Item Contábil', version: '1.000', availableIn: ['Protheus', 'Serviços'] },
      { title: 'Transportadora', version: '1.000', availableIn: ['RM', 'Serviços'] },
      { title: 'Evento Totalizador S-5503', version: '1.000', availableIn: ['Protheus', 'RM', 'Datasul', 'Logix', 'Serviços'] },
      { title: 'Marca', version: '1.000', availableIn: ['RM', 'Serviços'] },
      { title: 'Vendedores', version: '1.000', availableIn: ['RMS', 'Serviços'] },
      { title: 'Seller', version: '1.00', availableIn: ['RM', 'Serviços'] },
      { title: 'Cambio', version: '1.000', availableIn: ['Protheus', 'Serviços'] },
      { title: 'Filiais', version: '1.000', availableIn: ['Protheus', 'RM', 'Datasul', 'Logix', 'Serviços'] },
      { title: 'Transportadora', version: '1.000', availableIn: ['Protheus', 'Serviços'] },
      { title: 'Contatos', version: '1.000', availableIn: ['Protheus', 'Serviços'] },
      { title: 'Aprovadores', version: '1.000', availableIn: ['Protheus', 'Datasul', 'Serviços'] },
      { title: 'Locais de Estoque', version: '1.002', availableIn: ['RM', 'Serviços'] },
      { title: 'Coletor', version: '1.000', availableIn: ['Protheus', 'RM', 'Datasul', 'Logix', 'Serviços'] },
      { title: 'Calendário Contábil', version: '1.000', availableIn: ['Protheus', 'Serviços'] },
      { title: 'Notas', version: '1.000', availableIn: ['Protheus', 'Serviços'] },
      { title: 'Grupo de Produto', version: '1.000', availableIn: ['RM', 'Serviços'] },
      { title: 'Comissão de Venda', version: '1.000', availableIn: ['Protheus', 'Serviços'] },
      { title: 'Canal de Venda', version: '2.000', availableIn: ['Datasul', 'Serviços'] },
      { title: 'Endereços', version: '1.000', availableIn: ['Protheus', 'Serviços'] },
      { title: 'Prospects', version: '1.000', availableIn: ['Protheus', 'Datasul', 'Serviços'] },
      { title: 'Centro de Custo', version: '1.000', availableIn: ['Protheus', 'RM', 'Serviços'] },
      { title: 'Perfil de Aprovação', version: '1.000', availableIn: ['Protheus', 'Logix', 'Serviços'] },
      { title: 'Eventos', version: '1.000', availableIn: ['Protheus', 'Serviços'] },
      { title: 'Painel de Impressão da CAT', version: '1.000', availableIn: ['Protheus', 'Serviços'] },
      { title: 'Suspects', version: '1.000', availableIn: ['Protheus', 'Datasul', 'Serviços'] },
      { title: 'Classe de Valor', version: '1.000', availableIn: ['Protheus', 'Serviços'] },
      { title: 'Lista de eventos', version: '1.000', availableIn: ['Protheus', 'RM', 'Datasul', 'Logix', 'Serviços'] },
      { title: 'Grupo de Compras', version: '1.000', availableIn: ['Protheus', 'Serviços'] },
      { title: 'Unidade de Medida', version: '1.000', availableIn: ['RM', 'Serviços'] },
      { title: 'Item Contábil', version: '1.000', availableIn: ['Protheus', 'Serviços'] },
      { title: 'Transportadora', version: '1.000', availableIn: ['RM', 'Serviços'] },
      { title: 'Evento Totalizador S-5503', version: '1.000', availableIn: ['Protheus', 'RM', 'Datasul', 'Logix', 'Serviços'] },
      { title: 'Marca', version: '1.000', availableIn: ['RM', 'Serviços'] },
      { title: 'Vendedores', version: '1.000', availableIn: ['RMS', 'Serviços'] },
      { title: 'Seller', version: '1.00', availableIn: ['RM', 'Serviços'] },
      { title: 'Cambio', version: '1.000', availableIn: ['Protheus', 'Serviços'] },
      { title: 'Filiais', version: '1.000', availableIn: ['Protheus', 'RM', 'Datasul', 'Logix', 'Serviços'] },
      { title: 'Transportadora', version: '1.000', availableIn: ['Protheus', 'Serviços'] },
      { title: 'Contatos', version: '1.000', availableIn: ['Protheus', 'Serviços'] },
      { title: 'Aprovadores', version: '1.000', availableIn: ['Protheus', 'Datasul', 'Serviços'] },
      { title: 'Locais de Estoque', version: '1.002', availableIn: ['RM', 'Serviços'] },
      { title: 'Coletor', version: '1.000', availableIn: ['Protheus', 'RM', 'Datasul', 'Logix', 'Serviços'] },
      { title: 'Calendário Contábil', version: '1.000', availableIn: ['Protheus', 'Serviços'] },
      { title: 'Notas', version: '1.000', availableIn: ['Protheus', 'Serviços'] },
      { title: 'Grupo de Produto', version: '1.000', availableIn: ['RM', 'Serviços'] },
      { title: 'Comissão de Venda', version: '1.000', availableIn: ['Protheus', 'Serviços'] },
      { title: 'Canal de Venda', version: '2.000', availableIn: ['Datasul', 'Serviços'] },
      { title: 'Endereços', version: '1.000', availableIn: ['Protheus', 'Serviços'] },
      { title: 'Prospects', version: '1.000', availableIn: ['Protheus', 'Datasul', 'Serviços'] }
    ];
  }

  /**
   * Get API information by title
   * @param {string} title - API title
   * @returns {Object|null} API information
   */
  getAPIInfo(title) {
    return this.getAvailableAPIs().find(api => api.title === title) || null;
  }
}

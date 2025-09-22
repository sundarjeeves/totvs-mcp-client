/**
 * TOTVS Saude API Client
 * 
 * This client provides access to 502 TOTVS APIs in the Saude category.
 * Generated from official TOTVS API Reference: https://api.totvs.com.br/referencelist
 * 
 * @class TOTVSSaudeClient
 */

export class TOTVSSaudeClient {
  constructor(apiClient) {
    this.apiClient = apiClient;
  }

  // ========================================
  // TOTVS SAUDE APIs
  // Based on TOTVS API Reference: https://api.totvs.com.br/referencelist
  // Category: Saude
  // Total APIs: 502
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
      { title: 'Appointment', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Unrelated Health Provider', version: '1.000', availableIn: ['ProSaude', 'Saúde'] },
      { title: 'APAC', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Fingerprints', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'MedicineBranch', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'Appointment', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Unrelated Health Provider', version: '1.000', availableIn: ['ProSaude', 'Saúde'] },
      { title: 'APAC', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Fingerprints', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'MedicineBranch', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'Schedule', version: '2.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Health Provider Specialties', version: '1.100', availableIn: ['HAT', 'Saúde'] },
      { title: 'Períodos de Bloqueio da Agenda', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'PractitionerOnDuty', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Fluxo De Caixa', version: '1.100', availableIn: ['Central de Obrigacoes - DIOPS', 'Saúde'] },
      { title: 'InsuranceCompany', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'AppointmentAvailable', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Health Provider Status', version: '1.100', availableIn: ['HAT', 'Saúde'] },
      { title: 'LaboratoryExamResult', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'MedicalSpecialty', version: '1.000', availableIn: ['GPS', 'RM', 'Saúde'] },
      { title: 'HealthCondition', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'Refunds', version: '1.000', availableIn: ['ProSaude', 'Saúde'] },
      { title: 'Representantes', version: '1.100', availableIn: ['Central de Obrigacoes - DIOPS', 'Saúde'] },
      { title: 'Appointment', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Unrelated Health Provider', version: '1.000', availableIn: ['ProSaude', 'Saúde'] },
      { title: 'APAC', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Fingerprints', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'MedicineBranch', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'Schedule', version: '2.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Health Provider Specialties', version: '1.100', availableIn: ['HAT', 'Saúde'] },
      { title: 'Períodos de Bloqueio da Agenda', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'PractitionerOnDuty', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Fluxo De Caixa', version: '1.100', availableIn: ['Central de Obrigacoes - DIOPS', 'Saúde'] },
      { title: 'InsuranceCompany', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'AppointmentAvailable', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Health Provider Status', version: '1.100', availableIn: ['HAT', 'Saúde'] },
      { title: 'LaboratoryExamResult', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'MedicalSpecialty', version: '1.000', availableIn: ['GPS', 'RM', 'Saúde'] },
      { title: 'HealthCondition', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'Refunds', version: '1.000', availableIn: ['ProSaude', 'Saúde'] },
      { title: 'Representantes', version: '1.100', availableIn: ['Central de Obrigacoes - DIOPS', 'Saúde'] },
      { title: 'Prov EvSinLiqPesl', version: '1.100', availableIn: ['Central de Obrigacoes - DIOPS', 'Saúde'] },
      { title: 'AccommodationType', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'Authorization', version: '1.100', availableIn: ['HAT', 'Saúde'] },
      { title: 'Health Provider', version: '1.100', availableIn: ['HAT', 'Saúde'] },
      { title: 'HealthInsurance', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'CreditStatus', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'Etnia Indígena', version: '2.000', availableIn: ['RM', 'Saúde'] },
      { title: 'CoverageModuleGroup', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'Health Insurer', version: '1.100', availableIn: ['HAT', 'Saúde'] },
      { title: 'SchedulePeriod', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'ScheduleSpecialty', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'ContractStatus', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'Appointment', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Unrelated Health Provider', version: '1.000', availableIn: ['ProSaude', 'Saúde'] },
      { title: 'APAC', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Fingerprints', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'MedicineBranch', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'Schedule', version: '2.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Health Provider Specialties', version: '1.100', availableIn: ['HAT', 'Saúde'] },
      { title: 'Períodos de Bloqueio da Agenda', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'PractitionerOnDuty', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Fluxo De Caixa', version: '1.100', availableIn: ['Central de Obrigacoes - DIOPS', 'Saúde'] },
      { title: 'InsuranceCompany', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'AppointmentAvailable', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Health Provider Status', version: '1.100', availableIn: ['HAT', 'Saúde'] },
      { title: 'LaboratoryExamResult', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'MedicalSpecialty', version: '1.000', availableIn: ['GPS', 'RM', 'Saúde'] },
      { title: 'HealthCondition', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'Refunds', version: '1.000', availableIn: ['ProSaude', 'Saúde'] },
      { title: 'Representantes', version: '1.100', availableIn: ['Central de Obrigacoes - DIOPS', 'Saúde'] },
      { title: 'Prov EvSinLiqPesl', version: '1.100', availableIn: ['Central de Obrigacoes - DIOPS', 'Saúde'] },
      { title: 'AccommodationType', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'Authorization', version: '1.100', availableIn: ['HAT', 'Saúde'] },
      { title: 'Health Provider', version: '1.100', availableIn: ['HAT', 'Saúde'] },
      { title: 'HealthInsurance', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'CreditStatus', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'Etnia Indígena', version: '2.000', availableIn: ['RM', 'Saúde'] },
      { title: 'CoverageModuleGroup', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'Health Insurer', version: '1.100', availableIn: ['HAT', 'Saúde'] },
      { title: 'SchedulePeriod', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'ScheduleSpecialty', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'ContractStatus', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'Patient', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Fundos Comuns', version: '1.100', availableIn: ['Central de Obrigacoes - DIOPS', 'Saúde'] },
      { title: 'Registro de Atendimento', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Compromissos', version: '1.100', availableIn: ['Central de Obrigacoes - DIOPS', 'Saúde'] },
      { title: 'ProposalType', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'Plano Contas Ans', version: '1.100', availableIn: ['Central de Obrigacoes - DIOPS', 'Saúde'] },
      { title: 'Schedule', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'IndexIncreaseType', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'AttachmentType', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'BeneficiaryStatus', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'Dependencias', version: '1.100', availableIn: ['Central de Obrigacoes - DIOPS', 'Saúde'] },
      { title: 'Appointment', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Unrelated Health Provider', version: '1.000', availableIn: ['ProSaude', 'Saúde'] },
      { title: 'APAC', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Fingerprints', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'MedicineBranch', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'Schedule', version: '2.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Health Provider Specialties', version: '1.100', availableIn: ['HAT', 'Saúde'] },
      { title: 'Períodos de Bloqueio da Agenda', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'PractitionerOnDuty', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Fluxo De Caixa', version: '1.100', availableIn: ['Central de Obrigacoes - DIOPS', 'Saúde'] },
      { title: 'InsuranceCompany', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'AppointmentAvailable', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Health Provider Status', version: '1.100', availableIn: ['HAT', 'Saúde'] },
      { title: 'LaboratoryExamResult', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'MedicalSpecialty', version: '1.000', availableIn: ['GPS', 'RM', 'Saúde'] },
      { title: 'HealthCondition', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'Refunds', version: '1.000', availableIn: ['ProSaude', 'Saúde'] },
      { title: 'Representantes', version: '1.100', availableIn: ['Central de Obrigacoes - DIOPS', 'Saúde'] },
      { title: 'Prov EvSinLiqPesl', version: '1.100', availableIn: ['Central de Obrigacoes - DIOPS', 'Saúde'] },
      { title: 'AccommodationType', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'Authorization', version: '1.100', availableIn: ['HAT', 'Saúde'] },
      { title: 'Health Provider', version: '1.100', availableIn: ['HAT', 'Saúde'] },
      { title: 'HealthInsurance', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'CreditStatus', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'Etnia Indígena', version: '2.000', availableIn: ['RM', 'Saúde'] },
      { title: 'CoverageModuleGroup', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'Health Insurer', version: '1.100', availableIn: ['HAT', 'Saúde'] },
      { title: 'SchedulePeriod', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'ScheduleSpecialty', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'ContractStatus', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'Patient', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Fundos Comuns', version: '1.100', availableIn: ['Central de Obrigacoes - DIOPS', 'Saúde'] },
      { title: 'Registro de Atendimento', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Compromissos', version: '1.100', availableIn: ['Central de Obrigacoes - DIOPS', 'Saúde'] },
      { title: 'ProposalType', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'Plano Contas Ans', version: '1.100', availableIn: ['Central de Obrigacoes - DIOPS', 'Saúde'] },
      { title: 'Schedule', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'IndexIncreaseType', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'AttachmentType', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'BeneficiaryStatus', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'Dependencias', version: '1.100', availableIn: ['Central de Obrigacoes - DIOPS', 'Saúde'] },
      { title: 'SecondCopyReason', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'LME - Laudo de medicamento especializado', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Procedure Class', version: '1.000', availableIn: ['ProSaude', 'Saúde'] },
      { title: 'AppointmentAvailable', version: '2.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Practitioner', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'ProposalStatus', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'Appointment', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Unrelated Health Provider', version: '1.000', availableIn: ['ProSaude', 'Saúde'] },
      { title: 'APAC', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Fingerprints', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'MedicineBranch', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'Schedule', version: '2.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Health Provider Specialties', version: '1.100', availableIn: ['HAT', 'Saúde'] },
      { title: 'Períodos de Bloqueio da Agenda', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'PractitionerOnDuty', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Fluxo De Caixa', version: '1.100', availableIn: ['Central de Obrigacoes - DIOPS', 'Saúde'] },
      { title: 'InsuranceCompany', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'AppointmentAvailable', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Health Provider Status', version: '1.100', availableIn: ['HAT', 'Saúde'] },
      { title: 'LaboratoryExamResult', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'MedicalSpecialty', version: '1.000', availableIn: ['GPS', 'RM', 'Saúde'] },
      { title: 'HealthCondition', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'Refunds', version: '1.000', availableIn: ['ProSaude', 'Saúde'] },
      { title: 'Representantes', version: '1.100', availableIn: ['Central de Obrigacoes - DIOPS', 'Saúde'] },
      { title: 'Prov EvSinLiqPesl', version: '1.100', availableIn: ['Central de Obrigacoes - DIOPS', 'Saúde'] },
      { title: 'AccommodationType', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'Authorization', version: '1.100', availableIn: ['HAT', 'Saúde'] },
      { title: 'Health Provider', version: '1.100', availableIn: ['HAT', 'Saúde'] },
      { title: 'HealthInsurance', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'CreditStatus', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'Etnia Indígena', version: '2.000', availableIn: ['RM', 'Saúde'] },
      { title: 'CoverageModuleGroup', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'Health Insurer', version: '1.100', availableIn: ['HAT', 'Saúde'] },
      { title: 'SchedulePeriod', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'ScheduleSpecialty', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'ContractStatus', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'Patient', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Fundos Comuns', version: '1.100', availableIn: ['Central de Obrigacoes - DIOPS', 'Saúde'] },
      { title: 'Registro de Atendimento', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Compromissos', version: '1.100', availableIn: ['Central de Obrigacoes - DIOPS', 'Saúde'] },
      { title: 'ProposalType', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'Plano Contas Ans', version: '1.100', availableIn: ['Central de Obrigacoes - DIOPS', 'Saúde'] },
      { title: 'Schedule', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'IndexIncreaseType', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'AttachmentType', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'BeneficiaryStatus', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'Dependencias', version: '1.100', availableIn: ['Central de Obrigacoes - DIOPS', 'Saúde'] },
      { title: 'SecondCopyReason', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'LME - Laudo de medicamento especializado', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Procedure Class', version: '1.000', availableIn: ['ProSaude', 'Saúde'] },
      { title: 'AppointmentAvailable', version: '2.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Practitioner', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'ProposalStatus', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'Icd10', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'Obrigacoes', version: '1.100', availableIn: ['Central de Obrigacoes - DIOPS', 'Saúde'] },
      { title: 'Resultados de Exames', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'APAC Nephrologies Fistulas', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Appointment', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Unrelated Health Provider', version: '1.000', availableIn: ['ProSaude', 'Saúde'] },
      { title: 'APAC', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Fingerprints', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'MedicineBranch', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'Schedule', version: '2.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Health Provider Specialties', version: '1.100', availableIn: ['HAT', 'Saúde'] },
      { title: 'Períodos de Bloqueio da Agenda', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'PractitionerOnDuty', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Fluxo De Caixa', version: '1.100', availableIn: ['Central de Obrigacoes - DIOPS', 'Saúde'] },
      { title: 'InsuranceCompany', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'AppointmentAvailable', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Health Provider Status', version: '1.100', availableIn: ['HAT', 'Saúde'] },
      { title: 'LaboratoryExamResult', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'MedicalSpecialty', version: '1.000', availableIn: ['GPS', 'RM', 'Saúde'] },
      { title: 'HealthCondition', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'Refunds', version: '1.000', availableIn: ['ProSaude', 'Saúde'] },
      { title: 'Representantes', version: '1.100', availableIn: ['Central de Obrigacoes - DIOPS', 'Saúde'] },
      { title: 'Prov EvSinLiqPesl', version: '1.100', availableIn: ['Central de Obrigacoes - DIOPS', 'Saúde'] },
      { title: 'AccommodationType', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'Authorization', version: '1.100', availableIn: ['HAT', 'Saúde'] },
      { title: 'Health Provider', version: '1.100', availableIn: ['HAT', 'Saúde'] },
      { title: 'HealthInsurance', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'CreditStatus', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'Etnia Indígena', version: '2.000', availableIn: ['RM', 'Saúde'] },
      { title: 'CoverageModuleGroup', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'Health Insurer', version: '1.100', availableIn: ['HAT', 'Saúde'] },
      { title: 'SchedulePeriod', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'ScheduleSpecialty', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'ContractStatus', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'Patient', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Fundos Comuns', version: '1.100', availableIn: ['Central de Obrigacoes - DIOPS', 'Saúde'] },
      { title: 'Registro de Atendimento', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Compromissos', version: '1.100', availableIn: ['Central de Obrigacoes - DIOPS', 'Saúde'] },
      { title: 'ProposalType', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'Plano Contas Ans', version: '1.100', availableIn: ['Central de Obrigacoes - DIOPS', 'Saúde'] },
      { title: 'Schedule', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'IndexIncreaseType', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'AttachmentType', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'BeneficiaryStatus', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'Dependencias', version: '1.100', availableIn: ['Central de Obrigacoes - DIOPS', 'Saúde'] },
      { title: 'SecondCopyReason', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'LME - Laudo de medicamento especializado', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Procedure Class', version: '1.000', availableIn: ['ProSaude', 'Saúde'] },
      { title: 'AppointmentAvailable', version: '2.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Practitioner', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'ProposalStatus', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'Icd10', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'Obrigacoes', version: '1.100', availableIn: ['Central de Obrigacoes - DIOPS', 'Saúde'] },
      { title: 'Resultados de Exames', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'APAC Nephrologies Fistulas', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Quadros', version: '1.100', availableIn: ['Central de Obrigacoes - DIOPS', 'Saúde'] },
      { title: 'Procedimentos da APAC', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'APAC Nephrologies DRC', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'ScheduleActivity', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Auditing', version: '1.100', availableIn: ['HAT', 'Saúde'] },
      { title: 'APAC Nephrologies', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Specialty', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Appointment', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Unrelated Health Provider', version: '1.000', availableIn: ['ProSaude', 'Saúde'] },
      { title: 'APAC', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Fingerprints', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'MedicineBranch', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'Schedule', version: '2.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Health Provider Specialties', version: '1.100', availableIn: ['HAT', 'Saúde'] },
      { title: 'Períodos de Bloqueio da Agenda', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'PractitionerOnDuty', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Fluxo De Caixa', version: '1.100', availableIn: ['Central de Obrigacoes - DIOPS', 'Saúde'] },
      { title: 'InsuranceCompany', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'AppointmentAvailable', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Health Provider Status', version: '1.100', availableIn: ['HAT', 'Saúde'] },
      { title: 'LaboratoryExamResult', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'MedicalSpecialty', version: '1.000', availableIn: ['GPS', 'RM', 'Saúde'] },
      { title: 'HealthCondition', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'Refunds', version: '1.000', availableIn: ['ProSaude', 'Saúde'] },
      { title: 'Representantes', version: '1.100', availableIn: ['Central de Obrigacoes - DIOPS', 'Saúde'] },
      { title: 'Prov EvSinLiqPesl', version: '1.100', availableIn: ['Central de Obrigacoes - DIOPS', 'Saúde'] },
      { title: 'AccommodationType', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'Authorization', version: '1.100', availableIn: ['HAT', 'Saúde'] },
      { title: 'Health Provider', version: '1.100', availableIn: ['HAT', 'Saúde'] },
      { title: 'HealthInsurance', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'CreditStatus', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'Etnia Indígena', version: '2.000', availableIn: ['RM', 'Saúde'] },
      { title: 'CoverageModuleGroup', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'Health Insurer', version: '1.100', availableIn: ['HAT', 'Saúde'] },
      { title: 'SchedulePeriod', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'ScheduleSpecialty', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'ContractStatus', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'Patient', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Fundos Comuns', version: '1.100', availableIn: ['Central de Obrigacoes - DIOPS', 'Saúde'] },
      { title: 'Registro de Atendimento', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Compromissos', version: '1.100', availableIn: ['Central de Obrigacoes - DIOPS', 'Saúde'] },
      { title: 'ProposalType', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'Plano Contas Ans', version: '1.100', availableIn: ['Central de Obrigacoes - DIOPS', 'Saúde'] },
      { title: 'Schedule', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'IndexIncreaseType', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'AttachmentType', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'BeneficiaryStatus', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'Dependencias', version: '1.100', availableIn: ['Central de Obrigacoes - DIOPS', 'Saúde'] },
      { title: 'SecondCopyReason', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'LME - Laudo de medicamento especializado', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Procedure Class', version: '1.000', availableIn: ['ProSaude', 'Saúde'] },
      { title: 'AppointmentAvailable', version: '2.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Practitioner', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'ProposalStatus', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'Icd10', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'Obrigacoes', version: '1.100', availableIn: ['Central de Obrigacoes - DIOPS', 'Saúde'] },
      { title: 'Resultados de Exames', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'APAC Nephrologies Fistulas', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Quadros', version: '1.100', availableIn: ['Central de Obrigacoes - DIOPS', 'Saúde'] },
      { title: 'Procedimentos da APAC', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'APAC Nephrologies DRC', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'ScheduleActivity', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Auditing', version: '1.100', availableIn: ['HAT', 'Saúde'] },
      { title: 'APAC Nephrologies', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Specialty', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'RegisterStatus', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'HealthProviderGroup', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'Procedure', version: '1.100', availableIn: ['HAT', 'Saúde'] },
      { title: 'Raça / Cor dos pacientes', version: '2.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Agendamento', version: '2.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Appointment', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Unrelated Health Provider', version: '1.000', availableIn: ['ProSaude', 'Saúde'] },
      { title: 'APAC', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Fingerprints', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'MedicineBranch', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'Schedule', version: '2.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Health Provider Specialties', version: '1.100', availableIn: ['HAT', 'Saúde'] },
      { title: 'Períodos de Bloqueio da Agenda', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'PractitionerOnDuty', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Fluxo De Caixa', version: '1.100', availableIn: ['Central de Obrigacoes - DIOPS', 'Saúde'] },
      { title: 'InsuranceCompany', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'AppointmentAvailable', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Health Provider Status', version: '1.100', availableIn: ['HAT', 'Saúde'] },
      { title: 'LaboratoryExamResult', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'MedicalSpecialty', version: '1.000', availableIn: ['GPS', 'RM', 'Saúde'] },
      { title: 'HealthCondition', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'Refunds', version: '1.000', availableIn: ['ProSaude', 'Saúde'] },
      { title: 'Representantes', version: '1.100', availableIn: ['Central de Obrigacoes - DIOPS', 'Saúde'] },
      { title: 'Prov EvSinLiqPesl', version: '1.100', availableIn: ['Central de Obrigacoes - DIOPS', 'Saúde'] },
      { title: 'AccommodationType', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'Authorization', version: '1.100', availableIn: ['HAT', 'Saúde'] },
      { title: 'Health Provider', version: '1.100', availableIn: ['HAT', 'Saúde'] },
      { title: 'HealthInsurance', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'CreditStatus', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'Etnia Indígena', version: '2.000', availableIn: ['RM', 'Saúde'] },
      { title: 'CoverageModuleGroup', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'Health Insurer', version: '1.100', availableIn: ['HAT', 'Saúde'] },
      { title: 'SchedulePeriod', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'ScheduleSpecialty', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'ContractStatus', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'Patient', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Fundos Comuns', version: '1.100', availableIn: ['Central de Obrigacoes - DIOPS', 'Saúde'] },
      { title: 'Registro de Atendimento', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Compromissos', version: '1.100', availableIn: ['Central de Obrigacoes - DIOPS', 'Saúde'] },
      { title: 'ProposalType', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'Plano Contas Ans', version: '1.100', availableIn: ['Central de Obrigacoes - DIOPS', 'Saúde'] },
      { title: 'Schedule', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'IndexIncreaseType', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'AttachmentType', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'BeneficiaryStatus', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'Dependencias', version: '1.100', availableIn: ['Central de Obrigacoes - DIOPS', 'Saúde'] },
      { title: 'SecondCopyReason', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'LME - Laudo de medicamento especializado', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Procedure Class', version: '1.000', availableIn: ['ProSaude', 'Saúde'] },
      { title: 'AppointmentAvailable', version: '2.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Practitioner', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'ProposalStatus', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'Icd10', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'Obrigacoes', version: '1.100', availableIn: ['Central de Obrigacoes - DIOPS', 'Saúde'] },
      { title: 'Resultados de Exames', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'APAC Nephrologies Fistulas', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Quadros', version: '1.100', availableIn: ['Central de Obrigacoes - DIOPS', 'Saúde'] },
      { title: 'Procedimentos da APAC', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'APAC Nephrologies DRC', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'ScheduleActivity', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Auditing', version: '1.100', availableIn: ['HAT', 'Saúde'] },
      { title: 'APAC Nephrologies', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Specialty', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'RegisterStatus', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'HealthProviderGroup', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'Procedure', version: '1.100', availableIn: ['HAT', 'Saúde'] },
      { title: 'Raça / Cor dos pacientes', version: '2.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Agendamento', version: '2.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Appointment', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Unrelated Health Provider', version: '1.000', availableIn: ['ProSaude', 'Saúde'] },
      { title: 'APAC', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Fingerprints', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'MedicineBranch', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'Schedule', version: '2.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Health Provider Specialties', version: '1.100', availableIn: ['HAT', 'Saúde'] },
      { title: 'Períodos de Bloqueio da Agenda', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'PractitionerOnDuty', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Fluxo De Caixa', version: '1.100', availableIn: ['Central de Obrigacoes - DIOPS', 'Saúde'] },
      { title: 'InsuranceCompany', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'AppointmentAvailable', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Health Provider Status', version: '1.100', availableIn: ['HAT', 'Saúde'] },
      { title: 'LaboratoryExamResult', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'MedicalSpecialty', version: '1.000', availableIn: ['GPS', 'RM', 'Saúde'] },
      { title: 'HealthCondition', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'Refunds', version: '1.000', availableIn: ['ProSaude', 'Saúde'] },
      { title: 'Representantes', version: '1.100', availableIn: ['Central de Obrigacoes - DIOPS', 'Saúde'] },
      { title: 'Prov EvSinLiqPesl', version: '1.100', availableIn: ['Central de Obrigacoes - DIOPS', 'Saúde'] },
      { title: 'AccommodationType', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'Authorization', version: '1.100', availableIn: ['HAT', 'Saúde'] },
      { title: 'Health Provider', version: '1.100', availableIn: ['HAT', 'Saúde'] },
      { title: 'HealthInsurance', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'CreditStatus', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'Etnia Indígena', version: '2.000', availableIn: ['RM', 'Saúde'] },
      { title: 'CoverageModuleGroup', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'Health Insurer', version: '1.100', availableIn: ['HAT', 'Saúde'] },
      { title: 'SchedulePeriod', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'ScheduleSpecialty', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'ContractStatus', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'Patient', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Fundos Comuns', version: '1.100', availableIn: ['Central de Obrigacoes - DIOPS', 'Saúde'] },
      { title: 'Registro de Atendimento', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Compromissos', version: '1.100', availableIn: ['Central de Obrigacoes - DIOPS', 'Saúde'] },
      { title: 'ProposalType', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'Plano Contas Ans', version: '1.100', availableIn: ['Central de Obrigacoes - DIOPS', 'Saúde'] },
      { title: 'Schedule', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'IndexIncreaseType', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'AttachmentType', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'BeneficiaryStatus', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'Dependencias', version: '1.100', availableIn: ['Central de Obrigacoes - DIOPS', 'Saúde'] },
      { title: 'SecondCopyReason', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'LME - Laudo de medicamento especializado', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Procedure Class', version: '1.000', availableIn: ['ProSaude', 'Saúde'] },
      { title: 'AppointmentAvailable', version: '2.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Practitioner', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'ProposalStatus', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'Icd10', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'Obrigacoes', version: '1.100', availableIn: ['Central de Obrigacoes - DIOPS', 'Saúde'] },
      { title: 'Resultados de Exames', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'APAC Nephrologies Fistulas', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Quadros', version: '1.100', availableIn: ['Central de Obrigacoes - DIOPS', 'Saúde'] },
      { title: 'Procedimentos da APAC', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'APAC Nephrologies DRC', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'ScheduleActivity', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Auditing', version: '1.100', availableIn: ['HAT', 'Saúde'] },
      { title: 'APAC Nephrologies', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Specialty', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'RegisterStatus', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'HealthProviderGroup', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'Procedure', version: '1.100', availableIn: ['HAT', 'Saúde'] },
      { title: 'Raça / Cor dos pacientes', version: '2.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Agendamento', version: '2.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Appointment', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Unrelated Health Provider', version: '1.000', availableIn: ['ProSaude', 'Saúde'] },
      { title: 'APAC', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Fingerprints', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'MedicineBranch', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'Schedule', version: '2.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Health Provider Specialties', version: '1.100', availableIn: ['HAT', 'Saúde'] },
      { title: 'Períodos de Bloqueio da Agenda', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'PractitionerOnDuty', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Fluxo De Caixa', version: '1.100', availableIn: ['Central de Obrigacoes - DIOPS', 'Saúde'] },
      { title: 'InsuranceCompany', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'AppointmentAvailable', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Health Provider Status', version: '1.100', availableIn: ['HAT', 'Saúde'] },
      { title: 'LaboratoryExamResult', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'MedicalSpecialty', version: '1.000', availableIn: ['GPS', 'RM', 'Saúde'] },
      { title: 'HealthCondition', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'Refunds', version: '1.000', availableIn: ['ProSaude', 'Saúde'] },
      { title: 'Representantes', version: '1.100', availableIn: ['Central de Obrigacoes - DIOPS', 'Saúde'] },
      { title: 'Prov EvSinLiqPesl', version: '1.100', availableIn: ['Central de Obrigacoes - DIOPS', 'Saúde'] },
      { title: 'AccommodationType', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'Authorization', version: '1.100', availableIn: ['HAT', 'Saúde'] },
      { title: 'Health Provider', version: '1.100', availableIn: ['HAT', 'Saúde'] },
      { title: 'HealthInsurance', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'CreditStatus', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'Etnia Indígena', version: '2.000', availableIn: ['RM', 'Saúde'] },
      { title: 'CoverageModuleGroup', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'Health Insurer', version: '1.100', availableIn: ['HAT', 'Saúde'] },
      { title: 'SchedulePeriod', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'ScheduleSpecialty', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'ContractStatus', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'Patient', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Fundos Comuns', version: '1.100', availableIn: ['Central de Obrigacoes - DIOPS', 'Saúde'] },
      { title: 'Registro de Atendimento', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Compromissos', version: '1.100', availableIn: ['Central de Obrigacoes - DIOPS', 'Saúde'] },
      { title: 'ProposalType', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'Plano Contas Ans', version: '1.100', availableIn: ['Central de Obrigacoes - DIOPS', 'Saúde'] },
      { title: 'Schedule', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'IndexIncreaseType', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'AttachmentType', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'BeneficiaryStatus', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'Dependencias', version: '1.100', availableIn: ['Central de Obrigacoes - DIOPS', 'Saúde'] },
      { title: 'SecondCopyReason', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'LME - Laudo de medicamento especializado', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Procedure Class', version: '1.000', availableIn: ['ProSaude', 'Saúde'] },
      { title: 'AppointmentAvailable', version: '2.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Practitioner', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'ProposalStatus', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'Icd10', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'Obrigacoes', version: '1.100', availableIn: ['Central de Obrigacoes - DIOPS', 'Saúde'] },
      { title: 'Resultados de Exames', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'APAC Nephrologies Fistulas', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Quadros', version: '1.100', availableIn: ['Central de Obrigacoes - DIOPS', 'Saúde'] },
      { title: 'Procedimentos da APAC', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'APAC Nephrologies DRC', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'ScheduleActivity', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Auditing', version: '1.100', availableIn: ['HAT', 'Saúde'] },
      { title: 'APAC Nephrologies', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Specialty', version: '1.000', availableIn: ['RM', 'Saúde'] },
      { title: 'RegisterStatus', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'HealthProviderGroup', version: '1.000', availableIn: ['GPS', 'Saúde'] },
      { title: 'Procedure', version: '1.100', availableIn: ['HAT', 'Saúde'] },
      { title: 'Raça / Cor dos pacientes', version: '2.000', availableIn: ['RM', 'Saúde'] },
      { title: 'Agendamento', version: '2.000', availableIn: ['RM', 'Saúde'] }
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

/**
 * TOTVS API Clients Index
 * 
 * This file exports all TOTVS API clients generated from the official API reference.
 * Source: https://api.totvs.com.br/referencelist
 * 
 * Generated: 2025-09-22T15:17:14.781Z
 * Total Categories: 3
 * Total APIs: 1806
 */

import { TOTVSGeralClient } from './geral.js';
import { TOTVSSaudeClient } from './saude.js';
import { TOTVSServicosClient } from './servicos.js';

// ========================================
// API CLIENT EXPORTS
// ========================================

export { TOTVSGeralClient } from './geral.js';
export { TOTVSSaudeClient } from './saude.js';
export { TOTVSServicosClient } from './servicos.js';

// ========================================
// MAIN API MANAGER
// ========================================

export class TOTVSAPIManager {
  constructor(apiClient) {
    this.apiClient = apiClient;
    
    this.geralClient = new TOTVSGeralClient(apiClient);
    this.saudeClient = new TOTVSSaudeClient(apiClient);
    this.servicosClient = new TOTVSServicosClient(apiClient);
  }
  
  // ========================================
  // CATEGORY ACCESS METHODS
  // ========================================
  
  /**
   * Get Geral API client
   * @returns {TOTVSGeralClient} Geral client instance
   */
  getGeralClient() {
    return this.geralClient;
  }
  
  /**
   * Get Saude API client
   * @returns {TOTVSSaudeClient} Saude client instance
   */
  getSaudeClient() {
    return this.saudeClient;
  }
  
  /**
   * Get Servicos API client
   * @returns {TOTVSServicosClient} Servicos client instance
   */
  getServicosClient() {
    return this.servicosClient;
  }
  
  // ========================================
  // UTILITY METHODS
  // ========================================
  
  /**
   * Get all available categories
   * @returns {Array} List of category names
   */
  getAvailableCategories() {
    return ['Geral', 'Saude', 'Servicos'];
  }
  
  /**
   * Get total API count
   * @returns {number} Total number of APIs
   */
  getTotalAPICount() {
    return 1806;
  }
  
  /**
   * Get API count by category
   * @returns {Object} API counts by category
   */
  getAPICountsByCategory() {
    return {
      'Geral': 1081,
      'Saude': 502,
      'Servicos': 223,
    };
  }
}

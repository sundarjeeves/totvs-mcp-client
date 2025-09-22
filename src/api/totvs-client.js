import axios from 'axios';
import { TOTVSAPIManager } from './index.js';

/**
 * TOTVS API Client
 * 
 * This is the main client for interacting with TOTVS APIs.
 * It provides authentication, HTTP client functionality, and access to all TOTVS API categories.
 * 
 * @class TOTVSAPIClient
 */
export class TOTVSAPIClient {
  constructor(config) {
    this.config = config;
    this.baseURL = config.baseURL || 'https://api.totvs.com.br';
    this.clientId = config.clientId;
    this.clientSecret = config.clientSecret;
    this.accessToken = null;
    this.refreshToken = null;
    
    // Initialize the comprehensive API manager
    this.apiManager = new TOTVSAPIManager(this);
    
    // Initialize axios instance
    this.axios = axios.create({
      baseURL: this.baseURL,
      timeout: config.timeout || 30000,
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      }
    });
    
    // Add request interceptor for authentication
    this.axios.interceptors.request.use(
      async (config) => {
        if (this.accessToken) {
          config.headers.Authorization = `Bearer ${this.accessToken}`;
        }
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );
    
    // Add response interceptor for token refresh
    this.axios.interceptors.response.use(
      (response) => response,
      async (error) => {
        if (error.response?.status === 401 && this.refreshToken) {
          try {
            await this.refreshAccessToken();
            // Retry the original request
            const originalRequest = error.config;
            originalRequest.headers.Authorization = `Bearer ${this.accessToken}`;
            return this.axios(originalRequest);
          } catch (refreshError) {
            return Promise.reject(refreshError);
          }
        }
        return Promise.reject(error);
      }
    );
  }

  // ========================================
  // AUTHENTICATION METHODS
  // ========================================

  /**
   * Authenticate with TOTVS API
   * @param {string} username - Username
   * @param {string} password - Password
   * @returns {Promise<Object>} Authentication response
   */
  async authenticate(username, password) {
    try {
      const response = await this.axios.post('/auth/login', {
        username,
        password,
        clientId: this.clientId,
        clientSecret: this.clientSecret
      });
      
      this.accessToken = response.data.accessToken;
      this.refreshToken = response.data.refreshToken;
      
      return response.data;
    } catch (error) {
      throw new Error(`Authentication failed: ${error.response?.data?.message || error.message}`);
    }
  }

  /**
   * Refresh access token
   * @returns {Promise<Object>} Token refresh response
   */
  async refreshAccessToken() {
    try {
      const response = await this.axios.post('/auth/refresh', {
        refreshToken: this.refreshToken,
        clientId: this.clientId,
        clientSecret: this.clientSecret
      });
      
      this.accessToken = response.data.accessToken;
      this.refreshToken = response.data.refreshToken;
      
      return response.data;
    } catch (error) {
      throw new Error(`Token refresh failed: ${error.response?.data?.message || error.message}`);
    }
  }

  /**
   * Logout from TOTVS API
   * @returns {Promise<Object>} Logout response
   */
  async logout() {
    try {
      const response = await this.axios.post('/auth/logout', {
        refreshToken: this.refreshToken
      });
      
      this.accessToken = null;
      this.refreshToken = null;
      
      return response.data;
    } catch (error) {
      throw new Error(`Logout failed: ${error.response?.data?.message || error.message}`);
    }
  }

  // ========================================
  // HTTP CLIENT METHODS
  // ========================================

  /**
   * Make a GET request
   * @param {string} endpoint - API endpoint
   * @param {Object} params - Query parameters
   * @returns {Promise<Object>} API response
   */
  async get(endpoint, params = {}) {
    try {
      const response = await this.axios.get(endpoint, { params });
      return response.data;
    } catch (error) {
      throw new Error(`GET request failed: ${error.response?.data?.message || error.message}`);
    }
  }

  /**
   * Make a POST request
   * @param {string} endpoint - API endpoint
   * @param {Object} data - Request data
   * @returns {Promise<Object>} API response
   */
  async post(endpoint, data) {
    try {
      const response = await this.axios.post(endpoint, data);
      return response.data;
    } catch (error) {
      throw new Error(`POST request failed: ${error.response?.data?.message || error.message}`);
    }
  }

  /**
   * Make a PUT request
   * @param {string} endpoint - API endpoint
   * @param {Object} data - Request data
   * @returns {Promise<Object>} API response
   */
  async put(endpoint, data) {
    try {
      const response = await this.axios.put(endpoint, data);
      return response.data;
    } catch (error) {
      throw new Error(`PUT request failed: ${error.response?.data?.message || error.message}`);
    }
  }

  /**
   * Make a DELETE request
   * @param {string} endpoint - API endpoint
   * @returns {Promise<Object>} API response
   */
  async delete(endpoint) {
    try {
      const response = await this.axios.delete(endpoint);
      return response.data;
    } catch (error) {
      throw new Error(`DELETE request failed: ${error.response?.data?.message || error.message}`);
    }
  }

  // ========================================
  // API CATEGORY ACCESS METHODS
  // ========================================

  /**
   * Get the comprehensive API manager
   * @returns {TOTVSAPIManager} API manager instance
   */
  getAPIManager() {
    return this.apiManager;
  }

  /**
   * Get Health APIs client
   * @returns {TOTVSSaudeClient} Health APIs client
   */
  getHealthClient() {
    return this.apiManager.getSaudeClient();
  }

  /**
   * Get Services APIs client
   * @returns {TOTVSServicosClient} Services APIs client
   */
  getServicesClient() {
    return this.apiManager.getServicosClient();
  }

  /**
   * Get General APIs client
   * @returns {TOTVSGeralClient} General APIs client
   */
  getGeneralClient() {
    return this.apiManager.getGeralClient();
  }

  // ========================================
  // UTILITY METHODS
  // ========================================

  /**
   * Check if client is authenticated
   * @returns {boolean} Authentication status
   */
  isAuthenticated() {
    return !!this.accessToken;
  }

  /**
   * Get current access token
   * @returns {string|null} Access token
   */
  getAccessToken() {
    return this.accessToken;
  }

  /**
   * Get API information
   * @returns {Object} API information
   */
  getAPIInfo() {
    return {
      baseURL: this.baseURL,
      isAuthenticated: this.isAuthenticated(),
      totalAPIs: this.apiManager.getTotalAPICount(),
      categories: this.apiManager.getAvailableCategories(),
      apiCounts: this.apiManager.getAPICountsByCategory()
    };
  }
}
import axios from 'axios';
import { TOTVSHealthClient } from './health.js';
import { TOTVSServicesClient } from './services.js';
import { TOTVSCustomersClient } from './customers.js';
import { TOTVSProductsClient } from './products.js';
import { TOTVSFinancialClient } from './financial.js';
import { TOTVSAgribusinessClient } from './agribusiness.js';
import { TOTVSHumanResourcesClient } from './human-resources.js';
import { TOTVSManufacturingClient } from './manufacturing.js';
import { TOTVSEducationalClient } from './educational.js';
import { TOTVSDistributionLogisticsClient } from './distribution-logistics.js';

export class TOTVSAPIClient {
  constructor(config) {
    this.config = config;
    this.baseURL = config.baseURL || 'https://api.totvs.com.br';
    this.clientId = config.clientId;
    this.clientSecret = config.clientSecret;
    this.accessToken = null;
    this.refreshToken = null;
    this.tokenExpiry = null;
    
    // Initialize specialized clients
    this.health = new TOTVSHealthClient(this);
    this.services = new TOTVSServicesClient(this);
    this.customers = new TOTVSCustomersClient(this);
    this.products = new TOTVSProductsClient(this);
    this.financial = new TOTVSFinancialClient(this);
    this.agribusiness = new TOTVSAgribusinessClient(this);
    this.humanResources = new TOTVSHumanResourcesClient(this);
    this.manufacturing = new TOTVSManufacturingClient(this);
    this.educational = new TOTVSEducationalClient(this);
    this.distributionLogistics = new TOTVSDistributionLogisticsClient(this);
    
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
  
  async authenticate() {
    try {
      const response = await this.axios.post('/oauth/token', {
        grant_type: 'client_credentials',
        client_id: this.clientId,
        client_secret: this.clientSecret
      });
      
      this.accessToken = response.data.access_token;
      this.refreshToken = response.data.refresh_token;
      this.tokenExpiry = Date.now() + (response.data.expires_in * 1000);
      
      return response.data;
    } catch (error) {
      throw new Error(`Authentication failed: ${error.message}`);
    }
  }
  
  async refreshAccessToken() {
    if (!this.refreshToken) {
      throw new Error('No refresh token available');
    }
    
    try {
      const response = await this.axios.post('/oauth/token', {
        grant_type: 'refresh_token',
        refresh_token: this.refreshToken
      });
      
      this.accessToken = response.data.access_token;
      this.refreshToken = response.data.refresh_token;
      this.tokenExpiry = Date.now() + (response.data.expires_in * 1000);
      
      return response.data;
    } catch (error) {
      throw new Error(`Token refresh failed: ${error.message}`);
    }
  }
  
  isTokenExpired() {
    return !this.tokenExpiry || Date.now() >= this.tokenExpiry;
  }

  // ========================================
  // BASE HTTP METHODS
  // ========================================
  
  async get(endpoint, params = {}) {
    try {
      if (this.isTokenExpired()) {
        await this.authenticate();
      }
      
      const response = await this.axios.get(endpoint, { params });
      return response.data;
    } catch (error) {
      throw new Error(`GET request failed: ${error.message}`);
    }
  }
  
  async post(endpoint, data = {}) {
    try {
      if (this.isTokenExpired()) {
        await this.authenticate();
      }
      
      const response = await this.axios.post(endpoint, data);
      return response.data;
    } catch (error) {
      throw new Error(`POST request failed: ${error.message}`);
    }
  }
  
  async put(endpoint, data = {}) {
    try {
      if (this.isTokenExpired()) {
        await this.authenticate();
      }
      
      const response = await this.axios.put(endpoint, data);
      return response.data;
    } catch (error) {
      throw new Error(`PUT request failed: ${error.message}`);
    }
  }
  
  async patch(endpoint, data = {}) {
    try {
      if (this.isTokenExpired()) {
        await this.authenticate();
      }
      
      const response = await this.axios.patch(endpoint, data);
      return response.data;
    } catch (error) {
      throw new Error(`PATCH request failed: ${error.message}`);
    }
  }
  
  async delete(endpoint) {
    try {
      if (this.isTokenExpired()) {
        await this.authenticate();
      }
      
      const response = await this.axios.delete(endpoint);
      return response.data;
    } catch (error) {
      throw new Error(`DELETE request failed: ${error.message}`);
    }
  }

  // ========================================
  // LEGACY METHODS (for backward compatibility)
  // These methods are now delegated to specialized clients
  // ========================================
  
  // Health endpoints (delegated to health client)
  async getHealthStatus() {
    return this.health.getHealthStatus();
  }
  
  async getHealthDetailed() {
    return this.health.getHealthDetailed();
  }
  
  async getHealthMetrics() {
    return this.health.getHealthMetrics();
  }
  
  // Services endpoints (delegated to services client)
  async getServices() {
    return this.services.getServices();
  }
  
  async getServiceStatus(serviceName) {
    return this.services.getServiceStatus(serviceName);
  }
  
  async getServiceHealth(serviceName) {
    return this.services.getServiceHealth(serviceName);
  }
  
  async getServiceMetrics(serviceName) {
    return this.services.getServiceMetrics(serviceName);
  }
  
  async getServiceLogs(serviceName, params = {}) {
    return this.services.getServiceLogs(serviceName, params);
  }
  
  // Customer endpoints (delegated to customers client)
  async getCustomers(params = {}) {
    return this.customers.getCustomers(params);
  }
  
  async getCustomer(id) {
    return this.customers.getCustomer(id);
  }
  
  async createCustomer(customerData) {
    return this.customers.createCustomer(customerData);
  }
  
  async updateCustomer(id, customerData) {
    return this.customers.updateCustomer(id, customerData);
  }
  
  async deleteCustomer(id) {
    return this.customers.deleteCustomer(id);
  }
  
  async patchCustomer(id, customerData) {
    return this.customers.patchCustomer(id, customerData);
  }
  
  // Product endpoints (delegated to products client)
  async getProducts(params = {}) {
    return this.products.getProducts(params);
  }
  
  async getProduct(id) {
    return this.products.getProduct(id);
  }
  
  async createProduct(productData) {
    return this.products.createProduct(productData);
  }
  
  async updateProduct(id, productData) {
    return this.products.updateProduct(id, productData);
  }
  
  async deleteProduct(id) {
    return this.products.deleteProduct(id);
  }
  
  async patchProduct(id, productData) {
    return this.products.patchProduct(id, productData);
  }
  
  // Financial endpoints (delegated to financial client)
  async getChartOfAccounts(params = {}) {
    return this.financial.getChartOfAccounts(params);
  }
  
  async getGeneralLedger(params = {}) {
    return this.financial.getGeneralLedger(params);
  }
  
  async getJournalEntries(params = {}) {
    return this.financial.getJournalEntries(params);
  }
  
  // Agribusiness endpoints (delegated to agribusiness client)
  async getFarms(params = {}) {
    return this.agribusiness.getFarms(params);
  }
  
  async getCrops(params = {}) {
    return this.agribusiness.getCrops(params);
  }
  
  async getLivestock(params = {}) {
    return this.agribusiness.getLivestock(params);
  }
  
  // Human Resources endpoints (delegated to human resources client)
  async getEmployees(params = {}) {
    return this.humanResources.getEmployees(params);
  }
  
  async getEmployee(id) {
    return this.humanResources.getEmployee(id);
  }
  
  async createEmployee(employeeData) {
    return this.humanResources.createEmployee(employeeData);
  }
  
  async updateEmployee(id, employeeData) {
    return this.humanResources.updateEmployee(id, employeeData);
  }
  
  async deleteEmployee(id) {
    return this.humanResources.deleteEmployee(id);
  }
  
  // Manufacturing endpoints (delegated to manufacturing client)
  async getProductionPlans(params = {}) {
    return this.manufacturing.getProductionPlans(params);
  }
  
  async getWorkOrders(params = {}) {
    return this.manufacturing.getWorkOrders(params);
  }
  
  async getBillsOfMaterials(params = {}) {
    return this.manufacturing.getBillsOfMaterials(params);
  }
  
  async getQualityInspections(params = {}) {
    return this.manufacturing.getQualityInspections(params);
  }
  
  async getEquipment(params = {}) {
    return this.manufacturing.getEquipment(params);
  }
  
  // Educational endpoints (delegated to educational client)
  async getStudents(params = {}) {
    return this.educational.getStudents(params);
  }
  
  async getCourses(params = {}) {
    return this.educational.getCourses(params);
  }
  
  async getClasses(params = {}) {
    return this.educational.getClasses(params);
  }
  
  async getFaculty(params = {}) {
    return this.educational.getFaculty(params);
  }
  
  async getEnrollments(params = {}) {
    return this.educational.getEnrollments(params);
  }
  
  // Distribution & Logistics endpoints (delegated to distribution logistics client)
  async getWarehouses(params = {}) {
    return this.distributionLogistics.getWarehouses(params);
  }
  
  async getVehicles(params = {}) {
    return this.distributionLogistics.getVehicles(params);
  }
  
  async getRoutes(params = {}) {
    return this.distributionLogistics.getRoutes(params);
  }
  
  async getShipments(params = {}) {
    return this.distributionLogistics.getShipments(params);
  }
  
  async getSupplyChains(params = {}) {
    return this.distributionLogistics.getSupplyChains(params);
  }
} 
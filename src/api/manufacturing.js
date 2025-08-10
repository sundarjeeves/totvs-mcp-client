export class TOTVSManufacturingClient {
  constructor(apiClient) {
    this.apiClient = apiClient;
  }

  // ========================================
  // PRODUCTION PLANNING
  // ========================================
  
  async getProductionPlans(params = {}) {
    return await this.apiClient.get('/manufacturing/production-plans', params);
  }
  
  async getProductionPlan(id) {
    return await this.apiClient.get(`/manufacturing/production-plans/${id}`);
  }
  
  async createProductionPlan(planData) {
    return await this.apiClient.post('/manufacturing/production-plans', planData);
  }
  
  async updateProductionPlan(id, planData) {
    return await this.apiClient.put(`/manufacturing/production-plans/${id}`, planData);
  }
  
  async deleteProductionPlan(id) {
    return await this.apiClient.delete(`/manufacturing/production-plans/${id}`);
  }
  
  async getProductionSchedule(params = {}) {
    return await this.apiClient.get('/manufacturing/production-schedule', params);
  }
  
  async updateProductionSchedule(scheduleData) {
    return await this.apiClient.put('/manufacturing/production-schedule', scheduleData);
  }

  // ========================================
  // WORK ORDERS
  // ========================================
  
  async getWorkOrders(params = {}) {
    return await this.apiClient.get('/manufacturing/work-orders', params);
  }
  
  async getWorkOrder(id) {
    return await this.apiClient.get(`/manufacturing/work-orders/${id}`);
  }
  
  async createWorkOrder(orderData) {
    return await this.apiClient.post('/manufacturing/work-orders', orderData);
  }
  
  async updateWorkOrder(id, orderData) {
    return await this.apiClient.put(`/manufacturing/work-orders/${id}`, orderData);
  }
  
  async deleteWorkOrder(id) {
    return await this.apiClient.delete(`/manufacturing/work-orders/${id}`);
  }
  
  async startWorkOrder(id) {
    return await this.apiClient.post(`/manufacturing/work-orders/${id}/start`);
  }
  
  async pauseWorkOrder(id) {
    return await this.apiClient.post(`/manufacturing/work-orders/${id}/pause`);
  }
  
  async completeWorkOrder(id) {
    return await this.apiClient.post(`/manufacturing/work-orders/${id}/complete`);
  }
  
  async getWorkOrderProgress(id) {
    return await this.apiClient.get(`/manufacturing/work-orders/${id}/progress`);
  }

  // ========================================
  // BILL OF MATERIALS (BOM)
  // ========================================
  
  async getBillsOfMaterials(params = {}) {
    return await this.apiClient.get('/manufacturing/bills-of-materials', params);
  }
  
  async getBillOfMaterials(id) {
    return await this.apiClient.get(`/manufacturing/bills-of-materials/${id}`);
  }
  
  async createBillOfMaterials(bomData) {
    return await this.apiClient.post('/manufacturing/bills-of-materials', bomData);
  }
  
  async updateBillOfMaterials(id, bomData) {
    return await this.apiClient.put(`/manufacturing/bills-of-materials/${id}`, bomData);
  }
  
  async deleteBillOfMaterials(id) {
    return await this.apiClient.delete(`/manufacturing/bills-of-materials/${id}`);
  }
  
  async getBOMComponents(bomId) {
    return await this.apiClient.get(`/manufacturing/bills-of-materials/${bomId}/components`);
  }
  
  async addBOMComponent(bomId, componentData) {
    return await this.apiClient.post(`/manufacturing/bills-of-materials/${bomId}/components`, componentData);
  }

  // ========================================
  // QUALITY CONTROL
  // ========================================
  
  async getQualityInspections(params = {}) {
    return await this.apiClient.get('/manufacturing/quality-inspections', params);
  }
  
  async getQualityInspection(id) {
    return await this.apiClient.get(`/manufacturing/quality-inspections/${id}`);
  }
  
  async createQualityInspection(inspectionData) {
    return await this.apiClient.post('/manufacturing/quality-inspections', inspectionData);
  }
  
  async updateQualityInspection(id, inspectionData) {
    return await this.apiClient.put(`/manufacturing/quality-inspections/${id}`, inspectionData);
  }
  
  async approveQualityInspection(id) {
    return await this.apiClient.post(`/manufacturing/quality-inspections/${id}/approve`);
  }
  
  async rejectQualityInspection(id, reason) {
    return await this.apiClient.post(`/manufacturing/quality-inspections/${id}/reject`, { reason });
  }
  
  async getQualityStandards(params = {}) {
    return await this.apiClient.get('/manufacturing/quality-standards', params);
  }
  
  async getQualityMetrics(params = {}) {
    return await this.apiClient.get('/manufacturing/quality-metrics', params);
  }

  // ========================================
  // EQUIPMENT & MAINTENANCE
  // ========================================
  
  async getEquipment(params = {}) {
    return await this.apiClient.get('/manufacturing/equipment', params);
  }
  
  async getEquipmentItem(id) {
    return await this.apiClient.get(`/manufacturing/equipment/${id}`);
  }
  
  async createEquipment(equipmentData) {
    return await this.apiClient.post('/manufacturing/equipment', equipmentData);
  }
  
  async updateEquipment(id, equipmentData) {
    return await this.apiClient.put(`/manufacturing/equipment/${id}`, equipmentData);
  }
  
  async deleteEquipment(id) {
    return await this.apiClient.delete(`/manufacturing/equipment/${id}`);
  }
  
  async getMaintenanceSchedules(params = {}) {
    return await this.apiClient.get('/manufacturing/maintenance-schedules', params);
  }
  
  async scheduleMaintenance(equipmentId, maintenanceData) {
    return await this.apiClient.post(`/manufacturing/equipment/${equipmentId}/maintenance`, maintenanceData);
  }
  
  async getEquipmentStatus(equipmentId) {
    return await this.apiClient.get(`/manufacturing/equipment/${equipmentId}/status`);
  }

  // ========================================
  // INVENTORY & MATERIALS
  // ========================================
  
  async getRawMaterials(params = {}) {
    return await this.apiClient.get('/manufacturing/raw-materials', params);
  }
  
  async getRawMaterial(id) {
    return await this.apiClient.get(`/manufacturing/raw-materials/${id}`);
  }
  
  async updateRawMaterialStock(id, stockData) {
    return await this.apiClient.put(`/manufacturing/raw-materials/${id}/stock`, stockData);
  }
  
  async getMaterialRequirements(params = {}) {
    return await this.apiClient.get('/manufacturing/material-requirements', params);
  }
  
  async createMaterialRequest(requestData) {
    return await this.apiClient.post('/manufacturing/material-requests', requestData);
  }

  // ========================================
  // PRODUCTION REPORTS
  // ========================================
  
  async getProductionReports(params = {}) {
    return await this.apiClient.get('/manufacturing/production-reports', params);
  }
  
  async getProductionEfficiency(params = {}) {
    return await this.apiClient.get('/manufacturing/production-efficiency', params);
  }
  
  async getOEEReport(params = {}) {
    return await this.apiClient.get('/manufacturing/oee-report', params);
  }
  
  async getProductionCosts(params = {}) {
    return await this.apiClient.get('/manufacturing/production-costs', params);
  }
  
  async getScrapReport(params = {}) {
    return await this.apiClient.get('/manufacturing/scrap-report', params);
  }

  // ========================================
  // WORK CENTERS
  // ========================================
  
  async getWorkCenters(params = {}) {
    return await this.apiClient.get('/manufacturing/work-centers', params);
  }
  
  async getWorkCenter(id) {
    return await this.apiClient.get(`/manufacturing/work-centers/${id}`);
  }
  
  async createWorkCenter(centerData) {
    return await this.apiClient.post('/manufacturing/work-centers', centerData);
  }
  
  async updateWorkCenter(id, centerData) {
    return await this.apiClient.put(`/manufacturing/work-centers/${id}`, centerData);
  }
  
  async deleteWorkCenter(id) {
    return await this.apiClient.delete(`/manufacturing/work-centers/${id}`);
  }
  
  async getWorkCenterCapacity(id, params = {}) {
    return await this.apiClient.get(`/manufacturing/work-centers/${id}/capacity`, params);
  }
} 
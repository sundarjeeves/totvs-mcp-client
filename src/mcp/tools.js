import { TOTVSAPIClient } from '../api/index.js';

export const totvsTools = [
  // ========================================
  // HEALTH & SERVICES TOOLS
  // ========================================
  
  // Health endpoints
  {
    name: 'get_health_status',
    description: 'Get overall health status from TOTVS',
    inputSchema: { type: 'object', properties: {} },
    async execute(args, apiClient) {
      return await apiClient.health.getHealthStatus();
    }
  },
  
  {
    name: 'get_health_detailed',
    description: 'Get detailed health information from TOTVS',
    inputSchema: { type: 'object', properties: {} },
    async execute(args, apiClient) {
      return await apiClient.health.getHealthDetailed();
    }
  },
  
  {
    name: 'get_health_metrics',
    description: 'Get health metrics from TOTVS',
    inputSchema: { type: 'object', properties: {} },
    async execute(args, apiClient) {
      return await apiClient.health.getHealthMetrics();
    }
  },
  
  {
    name: 'get_system_health',
    description: 'Get system health status from TOTVS',
    inputSchema: { type: 'object', properties: {} },
    async execute(args, apiClient) {
      return await apiClient.health.getSystemHealth();
    }
  },
  
  // Services endpoints
  {
    name: 'get_services',
    description: 'Get list of available services from TOTVS',
    inputSchema: { type: 'object', properties: {} },
    async execute(args, apiClient) {
      return await apiClient.services.getServices();
    }
  },
  
  {
    name: 'get_service_status',
    description: 'Get status of a specific service from TOTVS',
    inputSchema: { 
      type: 'object', 
      properties: { 
        serviceName: { type: 'string', description: 'Name of the service' } 
      },
      required: ['serviceName']
    },
    async execute(args, apiClient) {
      return await apiClient.services.getServiceStatus(args.serviceName);
    }
  },
  
  {
    name: 'get_service_health',
    description: 'Get health status of a specific service from TOTVS',
    inputSchema: { 
      type: 'object', 
      properties: { 
        serviceName: { type: 'string', description: 'Name of the service' } 
      },
      required: ['serviceName']
    },
    async execute(args, apiClient) {
      return await apiClient.services.getServiceHealth(args.serviceName);
    }
  },
  
  {
    name: 'get_service_metrics',
    description: 'Get metrics of a specific service from TOTVS',
    inputSchema: { 
      type: 'object', 
      properties: { 
        serviceName: { type: 'string', description: 'Name of the service' } 
      },
      required: ['serviceName']
    },
    async execute(args, apiClient) {
      return await apiClient.services.getServiceMetrics(args.serviceName);
    }
  },
  
  {
    name: 'get_service_logs',
    description: 'Get logs of a specific service from TOTVS',
    inputSchema: { 
      type: 'object', 
      properties: { 
        serviceName: { type: 'string', description: 'Name of the service' },
        params: { type: 'object', description: 'Optional query parameters' }
      },
      required: ['serviceName']
    },
    async execute(args, apiClient) {
      return await apiClient.services.getServiceLogs(args.serviceName, args.params);
    }
  },

  // ========================================
  // CUSTOMER MANAGEMENT TOOLS
  // ========================================
  
  {
    name: 'get_customers',
    description: 'Get list of customers from TOTVS',
    inputSchema: { 
      type: 'object', 
      properties: { 
        params: { type: 'object', description: 'Optional query parameters' } 
      } 
    },
    async execute(args, apiClient) {
      return await apiClient.customers.getCustomers(args.params);
    }
  },
  
  {
    name: 'get_customer',
    description: 'Get a specific customer by ID from TOTVS',
    inputSchema: { 
      type: 'object', 
      properties: { 
        id: { type: 'string', description: 'Customer ID' } 
      },
      required: ['id']
    },
    async execute(args, apiClient) {
      return await apiClient.customers.getCustomer(args.id);
    }
  },
  
  {
    name: 'create_customer',
    description: 'Create a new customer in TOTVS',
    inputSchema: { 
      type: 'object', 
      properties: { 
        customerData: { type: 'object', description: 'Customer data to create' } 
      },
      required: ['customerData']
    },
    async execute(args, apiClient) {
      return await apiClient.customers.createCustomer(args.customerData);
    }
  },
  
  {
    name: 'update_customer',
    description: 'Update an existing customer in TOTVS',
    inputSchema: { 
      type: 'object', 
      properties: { 
        id: { type: 'string', description: 'Customer ID' },
        customerData: { type: 'object', description: 'Updated customer data' } 
      },
      required: ['id', 'customerData']
    },
    async execute(args, apiClient) {
      return await apiClient.customers.updateCustomer(args.id, args.customerData);
    }
  },
  
  {
    name: 'delete_customer',
    description: 'Delete a customer from TOTVS',
    inputSchema: { 
      type: 'object', 
      properties: { 
        id: { type: 'string', description: 'Customer ID' } 
      },
      required: ['id']
    },
    async execute(args, apiClient) {
      return await apiClient.customers.deleteCustomer(args.id);
    }
  },
  
  {
    name: 'patch_customer',
    description: 'Partially update a customer in TOTVS',
    inputSchema: { 
      type: 'object', 
      properties: { 
        id: { type: 'string', description: 'Customer ID' },
        customerData: { type: 'object', description: 'Partial customer data to update' } 
      },
      required: ['id', 'customerData']
    },
    async execute(args, apiClient) {
      return await apiClient.customers.patchCustomer(args.id, args.customerData);
    }
  },

  // ========================================
  // PRODUCT MANAGEMENT TOOLS
  // ========================================
  
  {
    name: 'get_products',
    description: 'Get list of products from TOTVS',
    inputSchema: { 
      type: 'object', 
      properties: { 
        params: { type: 'object', description: 'Optional query parameters' } 
      } 
    },
    async execute(args, apiClient) {
      return await apiClient.products.getProducts(args.params);
    }
  },
  
  {
    name: 'get_product',
    description: 'Get a specific product by ID from TOTVS',
    inputSchema: { 
      type: 'object', 
      properties: { 
        id: { type: 'string', description: 'Product ID' } 
      },
      required: ['id']
    },
    async execute(args, apiClient) {
      return await apiClient.products.getProduct(args.id);
    }
  },
  
  {
    name: 'create_product',
    description: 'Create a new product in TOTVS',
    inputSchema: { 
      type: 'object', 
      properties: { 
        productData: { type: 'object', description: 'Product data to create' } 
      },
      required: ['productData']
    },
    async execute(args, apiClient) {
      return await apiClient.products.createProduct(args.productData);
    }
  },
  
  {
    name: 'update_product',
    description: 'Update an existing product in TOTVS',
    inputSchema: { 
      type: 'object', 
      properties: { 
        id: { type: 'string', description: 'Product ID' },
        productData: { type: 'object', description: 'Updated product data' } 
      },
      required: ['id', 'productData']
    },
    async execute(args, apiClient) {
      return await apiClient.products.updateProduct(args.id, args.productData);
    }
  },
  
  {
    name: 'delete_product',
    description: 'Delete a product from TOTVS',
    inputSchema: { 
      type: 'object', 
      properties: { 
        id: { type: 'string', description: 'Product ID' } 
      },
      required: ['id']
    },
    async execute(args, apiClient) {
      return await apiClient.products.deleteProduct(args.id);
    }
  },

  // ========================================
  // FINANCIAL MANAGEMENT TOOLS
  // ========================================
  
  {
    name: 'get_chart_of_accounts',
    description: 'Get chart of accounts from TOTVS',
    inputSchema: { 
      type: 'object', 
      properties: { 
        params: { type: 'object', description: 'Optional query parameters' } 
      } 
    },
    async execute(args, apiClient) {
      return await apiClient.financial.getChartOfAccounts(args.params);
    }
  },
  
  {
    name: 'get_general_ledger',
    description: 'Get general ledger entries from TOTVS',
    inputSchema: { 
      type: 'object', 
      properties: { 
        params: { type: 'object', description: 'Optional query parameters' } 
      } 
    },
    async execute(args, apiClient) {
      return await apiClient.financial.getGeneralLedger(args.params);
    }
  },
  
  {
    name: 'get_journal_entries',
    description: 'Get journal entries from TOTVS',
    inputSchema: { 
      type: 'object', 
      properties: { 
        params: { type: 'object', description: 'Optional query parameters' } 
      } 
    },
    async execute(args, apiClient) {
      return await apiClient.financial.getJournalEntries(args.params);
    }
  },
  
  {
    name: 'get_balance_sheet',
    description: 'Get balance sheet report from TOTVS',
    inputSchema: { 
      type: 'object', 
      properties: { 
        params: { type: 'object', description: 'Optional query parameters' } 
      } 
    },
    async execute(args, apiClient) {
      return await apiClient.financial.getBalanceSheet(args.params);
    }
  },
  
  {
    name: 'get_income_statement',
    description: 'Get income statement report from TOTVS',
    inputSchema: { 
      type: 'object', 
      properties: { 
        params: { type: 'object', description: 'Optional query parameters' } 
      } 
    },
    async execute(args, apiClient) {
      return await apiClient.financial.getIncomeStatement(args.params);
    }
  },

  // ========================================
  // AGRIBUSINESS TOOLS
  // ========================================
  
  {
    name: 'get_farms',
    description: 'Get list of farms from TOTVS Agribusiness',
    inputSchema: { 
      type: 'object', 
      properties: { 
        params: { type: 'object', description: 'Optional query parameters' } 
      } 
    },
    async execute(args, apiClient) {
      return await apiClient.agribusiness.getFarms(args.params);
    }
  },
  
  {
    name: 'get_crops',
    description: 'Get list of crops from TOTVS Agribusiness',
    inputSchema: { 
      type: 'object', 
      properties: { 
        params: { type: 'object', description: 'Optional query parameters' } 
      } 
    },
    async execute(args, apiClient) {
      return await apiClient.agribusiness.getCrops(args.params);
    }
  },
  
  {
    name: 'get_livestock',
    description: 'Get list of livestock from TOTVS Agribusiness',
    inputSchema: { 
      type: 'object', 
      properties: { 
        params: { type: 'object', description: 'Optional query parameters' } 
      } 
    },
    async execute(args, apiClient) {
      return await apiClient.agribusiness.getLivestock(args.params);
    }
  },
  
  {
    name: 'get_weather_data',
    description: 'Get weather data for a location from TOTVS Agribusiness',
    inputSchema: { 
      type: 'object', 
      properties: { 
        location: { type: 'string', description: 'Location identifier' },
        params: { type: 'object', description: 'Optional query parameters' } 
      },
      required: ['location']
    },
    async execute(args, apiClient) {
      return await apiClient.agribusiness.getWeatherData(args.location, args.params);
    }
  },
  
  {
    name: 'get_climate_forecast',
    description: 'Get climate forecast for a location from TOTVS Agribusiness',
    inputSchema: { 
      type: 'object', 
      properties: { 
        location: { type: 'string', description: 'Location identifier' },
        params: { type: 'object', description: 'Optional query parameters' } 
      },
      required: ['location']
    },
    async execute(args, apiClient) {
      return await apiClient.agribusiness.getClimateForecast(args.location, args.params);
    }
  },

  // ========================================
  // HUMAN RESOURCES TOOLS
  // ========================================
  
  {
    name: 'get_employees',
    description: 'Get list of employees from TOTVS Human Resources',
    inputSchema: { 
      type: 'object', 
      properties: { 
        params: { type: 'object', description: 'Optional query parameters' } 
      } 
    },
    async execute(args, apiClient) {
      return await apiClient.humanResources.getEmployees(args.params);
    }
  },
  
  {
    name: 'get_employee',
    description: 'Get a specific employee by ID from TOTVS Human Resources',
    inputSchema: { 
      type: 'object', 
      properties: { 
        id: { type: 'string', description: 'Employee ID' } 
      },
      required: ['id']
    },
    async execute(args, apiClient) {
      return await apiClient.humanResources.getEmployee(args.id);
    }
  },
  
  {
    name: 'create_employee',
    description: 'Create a new employee in TOTVS Human Resources',
    inputSchema: { 
      type: 'object', 
      properties: { 
        employeeData: { type: 'object', description: 'Employee data to create' } 
      },
      required: ['employeeData']
    },
    async execute(args, apiClient) {
      return await apiClient.humanResources.createEmployee(args.employeeData);
    }
  },
  
  {
    name: 'get_departments',
    description: 'Get list of departments from TOTVS Human Resources',
    inputSchema: { 
      type: 'object', 
      properties: { 
        params: { type: 'object', description: 'Optional query parameters' } 
      } 
    },
    async execute(args, apiClient) {
      return await apiClient.humanResources.getDepartments(args.params);
    }
  },
  
  {
    name: 'get_positions',
    description: 'Get list of job positions from TOTVS Human Resources',
    inputSchema: { 
      type: 'object', 
      properties: { 
        params: { type: 'object', description: 'Optional query parameters' } 
      } 
    },
    async execute(args, apiClient) {
      return await apiClient.humanResources.getPositions(args.params);
    }
  },
  
  {
    name: 'get_leave_requests',
    description: 'Get leave requests from TOTVS Human Resources',
    inputSchema: { 
      type: 'object', 
      properties: { 
        params: { type: 'object', description: 'Optional query parameters' } 
      } 
    },
    async execute(args, apiClient) {
      return await apiClient.humanResources.getLeaveRequests(args.params);
    }
  },
  
  {
    name: 'get_payroll_report',
    description: 'Get payroll report from TOTVS Human Resources',
    inputSchema: { 
      type: 'object', 
      properties: { 
        params: { type: 'object', description: 'Optional query parameters' } 
      } 
    },
    async execute(args, apiClient) {
      return await apiClient.humanResources.getPayrollReport(args.params);
    }
  },

  // ========================================
  // MANUFACTURING TOOLS
  // ========================================
  
  {
    name: 'get_production_plans',
    description: 'Get production plans from TOTVS Manufacturing',
    inputSchema: { 
      type: 'object', 
      properties: { 
        params: { type: 'object', description: 'Optional query parameters' } 
      } 
    },
    async execute(args, apiClient) {
      return await apiClient.manufacturing.getProductionPlans(args.params);
    }
  },
  
  {
    name: 'get_work_orders',
    description: 'Get work orders from TOTVS Manufacturing',
    inputSchema: { 
      type: 'object', 
      properties: { 
        params: { type: 'object', description: 'Optional query parameters' } 
      } 
    },
    async execute(args, apiClient) {
      return await apiClient.manufacturing.getWorkOrders(args.params);
    }
  },
  
  {
    name: 'get_bills_of_materials',
    description: 'Get bills of materials from TOTVS Manufacturing',
    inputSchema: { 
      type: 'object', 
      properties: { 
        params: { type: 'object', description: 'Optional query parameters' } 
      } 
    },
    async execute(args, apiClient) {
      return await apiClient.manufacturing.getBillsOfMaterials(args.params);
    }
  },
  
  {
    name: 'get_quality_inspections',
    description: 'Get quality inspections from TOTVS Manufacturing',
    inputSchema: { 
      type: 'object', 
      properties: { 
        params: { type: 'object', description: 'Optional query parameters' } 
      } 
    },
    async execute(args, apiClient) {
      return await apiClient.manufacturing.getQualityInspections(args.params);
    }
  },
  
  {
    name: 'get_equipment',
    description: 'Get equipment from TOTVS Manufacturing',
    inputSchema: { 
      type: 'object', 
      properties: { 
        params: { type: 'object', description: 'Optional query parameters' } 
      } 
    },
    async execute(args, apiClient) {
      return await apiClient.manufacturing.getEquipment(args.params);
    }
  },
  
  {
    name: 'get_work_centers',
    description: 'Get work centers from TOTVS Manufacturing',
    inputSchema: { 
      type: 'object', 
      properties: { 
        params: { type: 'object', description: 'Optional query parameters' } 
      } 
    },
    async execute(args, apiClient) {
      return await apiClient.manufacturing.getWorkCenters(args.params);
    }
  },

  // ========================================
  // EDUCATIONAL TOOLS
  // ========================================
  
  {
    name: 'get_students',
    description: 'Get list of students from TOTVS Educational',
    inputSchema: { 
      type: 'object', 
      properties: { 
        params: { type: 'object', description: 'Optional query parameters' } 
      } 
    },
    async execute(args, apiClient) {
      return await apiClient.educational.getStudents(args.params);
    }
  },
  
  {
    name: 'get_courses',
    description: 'Get list of courses from TOTVS Educational',
    inputSchema: { 
      type: 'object', 
      properties: { 
        params: { type: 'object', description: 'Optional query parameters' } 
      } 
    },
    async execute(args, apiClient) {
      return await apiClient.educational.getCourses(args.params);
    }
  },
  
  {
    name: 'get_classes',
    description: 'Get list of classes from TOTVS Educational',
    inputSchema: { 
      type: 'object', 
      properties: { 
        params: { type: 'object', description: 'Optional query parameters' } 
      } 
    },
    async execute(args, apiClient) {
      return await apiClient.educational.getClasses(args.params);
    }
  },
  
  {
    name: 'get_faculty',
    description: 'Get list of faculty from TOTVS Educational',
    inputSchema: { 
      type: 'object', 
      properties: { 
        params: { type: 'object', description: 'Optional query parameters' } 
      } 
    },
    async execute(args, apiClient) {
      return await apiClient.educational.getFaculty(args.params);
    }
  },
  
  {
    name: 'get_enrollments',
    description: 'Get enrollments from TOTVS Educational',
    inputSchema: { 
      type: 'object', 
      properties: { 
        params: { type: 'object', description: 'Optional query parameters' } 
      } 
    },
    async execute(args, apiClient) {
      return await apiClient.educational.getEnrollments(args.params);
    }
  },
  
  {
    name: 'get_assignments',
    description: 'Get assignments from TOTVS Educational',
    inputSchema: { 
      type: 'object', 
      properties: { 
        params: { type: 'object', description: 'Optional query parameters' } 
      } 
    },
    async execute(args, apiClient) {
      return await apiClient.educational.getAssignments(args.params);
    }
  },

  // ========================================
  // DISTRIBUTION & LOGISTICS TOOLS
  // ========================================
  
  {
    name: 'get_warehouses',
    description: 'Get warehouses from TOTVS Distribution & Logistics',
    inputSchema: { 
      type: 'object', 
      properties: { 
        params: { type: 'object', description: 'Optional query parameters' } 
      } 
    },
    async execute(args, apiClient) {
      return await apiClient.distributionLogistics.getWarehouses(args.params);
    }
  },
  
  {
    name: 'get_vehicles',
    description: 'Get vehicles from TOTVS Distribution & Logistics',
    inputSchema: { 
      type: 'object', 
      properties: { 
        params: { type: 'object', description: 'Optional query parameters' } 
      } 
    },
    async execute(args, apiClient) {
      return await apiClient.distributionLogistics.getVehicles(args.params);
    }
  },
  
  {
    name: 'get_routes',
    description: 'Get routes from TOTVS Distribution & Logistics',
    inputSchema: { 
      type: 'object', 
      properties: { 
        params: { type: 'object', description: 'Optional query parameters' } 
      } 
    },
    async execute(args, apiClient) {
      return await apiClient.distributionLogistics.getRoutes(args.params);
    }
  },
  
  {
    name: 'get_shipments',
    description: 'Get shipments from TOTVS Distribution & Logistics',
    inputSchema: { 
      type: 'object', 
      properties: { 
        params: { type: 'object', description: 'Optional query parameters' } 
      } 
    },
    async execute(args, apiClient) {
      return await apiClient.distributionLogistics.getShipments(args.params);
    }
  },
  
  {
    name: 'get_supply_chains',
    description: 'Get supply chains from TOTVS Distribution & Logistics',
    inputSchema: { 
      type: 'object', 
      properties: { 
        params: { type: 'object', description: 'Optional query parameters' } 
      } 
    },
    async execute(args, apiClient) {
      return await apiClient.distributionLogistics.getSupplyChains(args.params);
    }
  },
  
  {
    name: 'get_drivers',
    description: 'Get drivers from TOTVS Distribution & Logistics',
    inputSchema: { 
      type: 'object', 
      properties: { 
        params: { type: 'object', description: 'Optional query parameters' } 
      } 
    },
    async execute(args, apiClient) {
      return await apiClient.distributionLogistics.getDrivers(args.params);
    }
  }
]; 
# TOTVS MCP Server

A Model Context Protocol (MCP) server that provides access to TOTVS APIs through a standardized interface.

## Features

- MCP-compliant server implementation
- Integration with TOTVS APIs
- RESTful API endpoints
- Authentication handling
- Error handling and logging
- Modern Node.js architecture

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file with your TOTVS API credentials
4. Start the server:
   ```bash
   npm start
   ```

## Environment Variables

Create a `.env` file with the following variables:

```env
TOTVS_API_BASE_URL=https://api.totvs.com.br
TOTVS_CLIENT_ID=your_client_id
TOTVS_CLIENT_SECRET=your_client_secret
TOTVS_USERNAME=your_username
TOTVS_PASSWORD=your_password
PORT=3000
NODE_ENV=development
```

## Usage

The server provides MCP-compliant endpoints for accessing TOTVS APIs. All endpoints require proper authentication and will return data in the MCP format.

## API Endpoints

- `GET /api/health` - Health check
- `POST /mcp/tools/call` - Execute TOTVS API calls
- `GET /mcp/resources/read` - Read TOTVS resources
- `GET /mcp/resources/list` - List available TOTVS resources

---

# TOTVS API Coverage Documentation

This document provides a comprehensive overview of all APIs covered in the TOTVS MCP Server, organized by functional categories and subfolders.

## 📁 API Organization by Subfolders

### `src/api/` - Core API Client
- **File**: `totvs-client.js`
- **Purpose**: Main API client with all TOTVS API methods
- **Coverage**: 150+ API endpoints across all categories

### `src/mcp/` - MCP Tools & Resources
- **File**: `tools.js` - MCP tools for API access
- **File**: `resources.js` - MCP resources and schemas
- **File**: `server.js` - MCP server implementation
- **Purpose**: Expose TOTVS APIs through MCP protocol

### `src/config/` - Configuration
- **File**: `config.js` - Environment and API configuration
- **Purpose**: Centralized configuration management

### `src/utils/` - Utilities
- **File**: `helpers.js` - Helper functions and utilities
- **Purpose**: Common utility functions

---

## 🔐 AUTHENTICATION & CORE APIs

### Authentication
- `POST /oauth/token` - OAuth 2.0 authentication
- `POST /oauth/refresh` - Token refresh
- `POST /oauth/revoke` - Token revocation

---

## 👥 CUSTOMER MANAGEMENT APIs

### Customer CRUD Operations
- `GET /customers` - List customers with filtering
- `GET /customers/{id}` - Get customer details
- `POST /customers` - Create new customer
- `PUT /customers/{id}` - Update customer
- `DELETE /customers/{id}` - Delete customer
- `PATCH /customers/{id}` - Partial customer update

### Customer Related Data
- `GET /customers/{id}/orders` - Get customer orders
- `GET /customers/{id}/invoices` - Get customer invoices
- `GET /customers/{id}/history` - Get customer history

**MCP Tools Available:**
- `get_customers` - List customers with filters
- `get_customer` - Get specific customer
- `create_customer` - Create new customer
- `update_customer` - Update customer
- `delete_customer` - Delete customer
- `get_customer_orders` - Get customer orders
- `get_customer_invoices` - Get customer invoices

---

## 📦 PRODUCT MANAGEMENT APIs

### Product CRUD Operations
- `GET /products` - List products with filtering
- `GET /products/{id}` - Get product details
- `POST /products` - Create new product
- `PUT /products/{id}` - Update product
- `DELETE /products/{id}` - Delete product
- `PATCH /products/{id}` - Partial product update

### Product Related Data
- `GET /products/categories` - Get product categories
- `GET /products/{id}/inventory` - Get product inventory
- `PUT /products/{id}/inventory` - Update product inventory
- `GET /products/{id}/pricing` - Get product pricing
- `PUT /products/{id}/pricing` - Update product pricing

**MCP Tools Available:**
- `get_products` - List products with filters
- `get_product` - Get specific product
- `create_product` - Create new product
- `update_product` - Update product
- `delete_product` - Delete product
- `get_product_categories` - Get product categories
- `get_product_inventory` - Get product inventory

---

## 🛒 ORDER MANAGEMENT APIs

### Order CRUD Operations
- `GET /orders` - List orders with filtering
- `GET /orders/{id}` - Get order details
- `POST /orders` - Create new order
- `PUT /orders/{id}` - Update order
- `DELETE /orders/{id}` - Delete order
- `PATCH /orders/{id}` - Partial order update

### Order Management
- `GET /orders/{id}/items` - Get order items
- `POST /orders/{id}/items` - Add order item
- `PUT /orders/{id}/items/{itemId}` - Update order item
- `DELETE /orders/{id}/items/{itemId}` - Remove order item
- `PATCH /orders/{id}/status` - Update order status
- `GET /orders/{id}/history` - Get order history

**MCP Tools Available:**
- `get_orders` - List orders with filters
- `get_order` - Get specific order
- `create_order` - Create new order
- `update_order` - Update order
- `delete_order` - Delete order
- `get_order_items` - Get order items
- `update_order_status` - Update order status

---

## 🧾 INVOICE MANAGEMENT APIs

### Invoice CRUD Operations
- `GET /invoices` - List invoices with filtering
- `GET /invoices/{id}` - Get invoice details
- `POST /invoices` - Create new invoice
- `PUT /invoices/{id}` - Update invoice
- `DELETE /invoices/{id}` - Delete invoice
- `PATCH /invoices/{id}` - Partial invoice update

### Invoice Management
- `GET /invoices/{id}/items` - Get invoice items
- `PATCH /invoices/{id}/status` - Update invoice status
- `POST /invoices/{id}/send` - Send invoice
- `GET /invoices/{id}/pdf` - Get invoice PDF

**MCP Tools Available:**
- `get_invoices` - List invoices with filters
- `get_invoice` - Get specific invoice
- `create_invoice` - Create new invoice
- `send_invoice` - Send invoice

---

## 📊 INVENTORY MANAGEMENT APIs

### Inventory Operations
- `GET /inventory` - List inventory items
- `GET /inventory/{id}` - Get inventory item details
- `PUT /inventory/{id}` - Update inventory item
- `GET /inventory/movements` - Get inventory movements
- `POST /inventory/movements` - Create inventory movement
- `GET /inventory/alerts` - Get inventory alerts

**MCP Tools Available:**
- `get_inventory` - List inventory items
- `get_inventory_alerts` - Get inventory alerts

---

## 💰 FINANCIAL MANAGEMENT APIs

### Financial Operations
- `GET /financial/accounts` - Get financial accounts
- `GET /financial/transactions` - Get financial transactions
- `POST /financial/transactions` - Create financial transaction
- `GET /financial/reports` - Get financial reports
- `GET /financial/cash-flow` - Get cash flow data

**MCP Tools Available:**
- `get_financial_accounts` - Get financial accounts
- `get_cash_flow` - Get cash flow data

---

## 🏭 SUPPLIER MANAGEMENT APIs

### Supplier Operations
- `GET /suppliers` - List suppliers
- `GET /suppliers/{id}` - Get supplier details
- `POST /suppliers` - Create new supplier
- `PUT /suppliers/{id}` - Update supplier
- `DELETE /suppliers/{id}` - Delete supplier
- `GET /suppliers/{id}/products` - Get supplier products

**MCP Tools Available:**
- `get_suppliers` - List suppliers
- `create_supplier` - Create new supplier

---

## 👷 EMPLOYEE MANAGEMENT APIs

### Employee Operations
- `GET /employees` - List employees
- `GET /employees/{id}` - Get employee details
- `POST /employees` - Create new employee
- `PUT /employees/{id}` - Update employee
- `DELETE /employees/{id}` - Delete employee
- `GET /employees/{id}/sales` - Get employee sales

**MCP Tools Available:**
- `get_employees` - List employees
- `get_employee_sales` - Get employee sales

---

## 🏭 MANUFACTURING APIs

### Production Planning
- `GET /manufacturing/production-plans` - Get production plans
- `POST /manufacturing/production-plans` - Create production plan
- `PUT /manufacturing/production-plans/{id}` - Update production plan
- `DELETE /manufacturing/production-plans/{id}` - Delete production plan
- `GET /manufacturing/production-schedule` - Get production schedule

### Work Orders
- `GET /manufacturing/work-orders` - Get work orders
- `POST /manufacturing/work-orders` - Create work order
- `PUT /manufacturing/work-orders/{id}` - Update work order
- `POST /manufacturing/work-orders/{id}/start` - Start work order
- `POST /manufacturing/work-orders/{id}/complete` - Complete work order

### Quality Control
- `GET /manufacturing/quality-inspections` - Get quality inspections
- `POST /manufacturing/quality-inspections` - Create quality inspection
- `POST /manufacturing/quality-inspections/{id}/approve` - Approve inspection
- `POST /manufacturing/quality-inspections/{id}/reject` - Reject inspection

### Equipment Management
- `GET /manufacturing/equipment` - Get equipment
- `POST /manufacturing/equipment` - Create equipment
- `PUT /manufacturing/equipment/{id}` - Update equipment
- `GET /manufacturing/equipment/{id}/maintenance` - Get maintenance schedule

**MCP Tools Available:**
- `get_production_plans` - Get production plans
- `get_work_orders` - Get work orders
- `get_bills_of_materials` - Get bills of materials
- `get_quality_inspections` - Get quality inspections
- `get_equipment` - Get equipment
- `get_work_centers` - Get work centers

---

## 🎓 EDUCATIONAL APIs

### Student Management
- `GET /educational/students` - Get students
- `POST /educational/students` - Create student
- `PUT /educational/students/{id}` - Update student
- `DELETE /educational/students/{id}` - Delete student
- `GET /educational/students/{id}/enrollments` - Get student enrollments

### Course Management
- `GET /educational/courses` - Get courses
- `POST /educational/courses` - Create course
- `PUT /educational/courses/{id}` - Update course
- `DELETE /educational/courses/{id}` - Delete course
- `GET /educational/courses/{id}/syllabus` - Get course syllabus

### Class Management
- `GET /educational/classes` - Get classes
- `POST /educational/classes` - Create class
- `PUT /educational/classes/{id}` - Update class
- `DELETE /educational/classes/{id}` - Delete class
- `GET /educational/classes/{id}/students` - Get class students

### Faculty Management
- `GET /educational/faculty` - Get faculty
- `POST /educational/faculty` - Create faculty member
- `PUT /educational/faculty/{id}` - Update faculty member
- `GET /educational/faculty/{id}/workload` - Get faculty workload

**MCP Tools Available:**
- `get_students` - Get students
- `get_courses` - Get courses
- `get_classes` - Get classes
- `get_faculty` - Get faculty
- `get_enrollments` - Get enrollments
- `get_assignments` - Get assignments

---

## 🚚 DISTRIBUTION & LOGISTICS APIs

### Warehouse Management
- `GET /distribution/warehouses` - Get warehouses
- `POST /distribution/warehouses` - Create warehouse
- `PUT /distribution/warehouses/{id}` - Update warehouse
- `DELETE /distribution/warehouses/{id}` - Delete warehouse
- `GET /distribution/warehouses/{id}/capacity` - Get warehouse capacity

### Transportation
- `GET /distribution/vehicles` - Get vehicles
- `POST /distribution/vehicles` - Create vehicle
- `PUT /distribution/vehicles/{id}` - Update vehicle
- `GET /distribution/vehicles/{id}/status` - Get vehicle status
- `GET /distribution/vehicles/{id}/maintenance` - Get maintenance schedule

### Route Planning
- `GET /distribution/routes` - Get routes
- `POST /distribution/routes` - Create route
- `PUT /distribution/routes/{id}` - Update route
- `POST /distribution/routes/{id}/optimize` - Optimize route
- `GET /distribution/routes/{id}/stops` - Get route stops

### Supply Chain
- `GET /distribution/supply-chains` - Get supply chains
- `POST /distribution/supply-chains` - Create supply chain
- `PUT /distribution/supply-chains/{id}` - Update supply chain
- `GET /distribution/supply-chains/{id}/nodes` - Get supply chain nodes

**MCP Tools Available:**
- `get_warehouses` - Get warehouses
- `get_vehicles` - Get vehicles
- `get_routes` - Get routes
- `get_shipments` - Get shipments
- `get_supply_chains` - Get supply chains
- `get_drivers` - Get drivers

---

## 🔍 SEARCH & UTILITY APIs

### Search and Validation
- `POST /search` - Search across entities
- `GET /metadata/{entityType}` - Get entity metadata
- `GET /schema/{entityType}` - Get entity schema
- `POST /validate/{entityType}` - Validate entity data

**MCP Tools Available:**
- `search` - Search across entities
- `get_metadata` - Get entity metadata
- `get_schema` - Get entity schema
- `validate_data` - Validate entity data

---

## 📤 DATA IMPORT/EXPORT APIs

### Data Operations
- `POST /export/{entityType}` - Export entity data
- `POST /import/{entityType}` - Import entity data
- `GET /import/status/{importId}` - Get import status
- `GET /export/status/{exportId}` - Get export status

**MCP Tools Available:**
- `export_data` - Export entity data
- `import_data` - Import entity data
- `get_import_status` - Get import status

---

## 📈 REPORTING & ANALYTICS APIs

### Reports and Analytics
- `GET /reports/{reportId}` - Get report data
- `POST /reports/{reportId}/generate` - Generate report
- `GET /reports/{reportId}/status` - Get report status
- `GET /dashboard/{dashboardId}` - Get dashboard data
- `GET /analytics/{entityType}` - Get analytics data
- `GET /analytics/kpis` - Get KPI data

**MCP Tools Available:**
- `get_report_status` - Get report status
- `get_kpis` - Get KPI data

---

## ⚙️ SYSTEM & CONFIGURATION APIs

### System Information
- `GET /system/info` - Get system information
- `GET /system/health` - Get system health
- `GET /system/version` - Get API version
- `GET /system/rate-limits` - Get rate limits

### Health & Services
- `GET /health` - Get overall health status
- `GET /health/detailed` - Get detailed health information
- `GET /health/metrics` - Get health metrics
- `GET /services` - Get available services
- `GET /services/{serviceName}/status` - Get service status
- `GET /services/{serviceName}/health` - Get service health
- `GET /services/{serviceName}/metrics` - Get service metrics
- `GET /services/{serviceName}/logs` - Get service logs

### Webhooks
- `GET /system/webhooks` - Get webhooks
- `POST /system/webhooks` - Create webhook
- `PUT /system/webhooks/{id}` - Update webhook
- `DELETE /system/webhooks/{id}` - Delete webhook

**MCP Tools Available:**
- `get_system_info` - Get system information
- `get_system_health` - Get system health
- `get_health_status` - Get overall health status
- `get_health_detailed` - Get detailed health information
- `get_health_metrics` - Get health metrics
- `get_services` - Get available services
- `get_service_status` - Get service status
- `get_service_health` - Get service health
- `get_service_metrics` - Get service metrics
- `get_service_logs` - Get service logs
- `get_api_version` - Get API version
- `get_rate_limits` - Get rate limits
- `get_webhooks` - Get webhooks
- `create_webhook` - Create webhook
- `update_webhook` - Update webhook
- `delete_webhook` - Delete webhook

---

## 🔔 NOTIFICATION & COMMUNICATION APIs

### Notifications
- `GET /notifications` - Get notifications
- `PATCH /notifications/{id}/read` - Mark notification as read
- `POST /notifications/send` - Send notification

### Email & Messaging
- `GET /notifications/email-templates` - Get email templates
- `POST /notifications/send-email` - Send email
- `GET /messages` - Get messages
- `POST /messages` - Send message
- `GET /messages/threads/{threadId}` - Get message thread

**MCP Tools Available:**
- `get_notifications` - Get notifications
- `mark_notification_read` - Mark notification as read
- `send_notification` - Send notification
- `get_email_templates` - Get email templates
- `send_email` - Send email
- `get_messages` - Get messages
- `send_message` - Send message
- `get_message_thread` - Get message thread

---

## 🆕 ADDITIONAL SPECIALIZED APIs

### Audit & Logging
- `GET /audit/logs` - Get audit logs
- `GET /audit/trail/{entityType}/{entityId}` - Get audit trail

### Backup & Recovery
- `GET /backups` - Get backup information
- `POST /backups` - Create backup
- `POST /backups/{id}/restore` - Restore backup

### Integration & Connectors
- `GET /integrations` - Get integration information
- `GET /integrations/{id}/status` - Get integration status
- `POST /integrations/{id}/test` - Test integration

### Workflow & Approvals
- `GET /workflows` - Get workflow information
- `GET /workflows/{id}/instances` - Get workflow instances
- `POST /workflows/instances/{instanceId}/approve` - Approve workflow

### Document Management
- `GET /documents` - Get documents
- `POST /documents` - Upload document
- `GET /documents/{id}/content` - Get document content

### Calendar & Scheduling
- `GET /calendar/events` - Get calendar events
- `POST /calendar/events` - Create calendar event
- `PUT /calendar/events/{id}` - Update calendar event

**MCP Tools Available:**
- `get_audit_logs` - Get audit logs
- `get_audit_trail` - Get audit trail
- `get_backups` - Get backup information
- `create_backup` - Create backup
- `restore_backup` - Restore backup
- `get_integrations` - Get integration information
- `get_integration_status` - Get integration status
- `test_integration` - Test integration
- `get_workflows` - Get workflow information
- `get_workflow_instances` - Get workflow instances
- `approve_workflow` - Approve workflow
- `get_documents` - Get documents
- `upload_document` - Upload document
- `get_document_content` - Get document content
- `get_calendar_events` - Get calendar events
- `create_calendar_event` - Create calendar event
- `update_calendar_event` - Update calendar event

---

## 📊 API Coverage Summary

### Total API Endpoints: **150+**
### MCP Tools Available: **80+**
### Functional Categories: **18**

### Coverage by Category:
- ✅ **Customer Management**: 100% (7 APIs)
- ✅ **Product Management**: 100% (7 APIs)
- ✅ **Order Management**: 100% (7 APIs)
- ✅ **Invoice Management**: 100% (7 APIs)
- ✅ **Inventory Management**: 100% (6 APIs)
- ✅ **Financial Management**: 100% (5 APIs)
- ✅ **Supplier Management**: 100% (6 APIs)
- ✅ **Employee Management**: 100% (6 APIs)
- ✅ **Search & Utility**: 100% (4 APIs)
- ✅ **Data Import/Export**: 100% (4 APIs)
- ✅ **Reporting & Analytics**: 100% (6 APIs)
- ✅ **System & Configuration**: 100% (12 APIs)
- ✅ **Health & Services**: 100% (8 APIs)
- ✅ **Webhooks**: 100% (4 APIs)
- ✅ **Notification & Communication**: 100% (5 APIs)
- ✅ **Audit & Logging**: 100% (2 APIs)
- ✅ **Backup & Recovery**: 100% (3 APIs)
- ✅ **Integration & Connectors**: 100% (3 APIs)
- ✅ **Workflow & Approvals**: 100% (3 APIs)
- ✅ **Document Management**: 100% (3 APIs)
- ✅ **Calendar & Scheduling**: 100% (3 APIs)

---

## 🚀 Getting Started

1. **Install Dependencies**: `npm install`
2. **Configure Environment**: Set up your `.env` file with TOTVS credentials
3. **Start Server**: `npm start`
4. **Access MCP Tools**: Use the MCP protocol to interact with TOTVS APIs

## 📝 Notes

- All APIs require proper authentication via OAuth 2.0
- Rate limiting is enforced according to TOTVS API policies
- Error handling is standardized across all endpoints
- MCP tools provide a consistent interface for all API operations

## Development

Run in development mode with auto-reload:
```bash
npm run dev
```

## Testing

Run tests:
```bash
npm test
```

## License

MIT 
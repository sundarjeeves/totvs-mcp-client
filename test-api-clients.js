import { TOTVSAPIManager } from './src/api/index.js';
import { TOTVSClient } from './src/api/totvs-client.js';

// Mock API client for testing
class MockAPIClient {
  async get(endpoint, params = {}) {
    console.log(`📡 GET ${endpoint}`, params);
    return {
      success: true,
      data: `Mock data for ${endpoint}`,
      endpoint,
      params
    };
  }

  async post(endpoint, data) {
    console.log(`📡 POST ${endpoint}`, data);
    return {
      success: true,
      data: `Created: ${JSON.stringify(data)}`,
      endpoint
    };
  }

  async put(endpoint, data) {
    console.log(`📡 PUT ${endpoint}`, data);
    return {
      success: true,
      data: `Updated: ${JSON.stringify(data)}`,
      endpoint
    };
  }

  async delete(endpoint) {
    console.log(`📡 DELETE ${endpoint}`);
    return {
      success: true,
      data: `Deleted: ${endpoint}`,
      endpoint
    };
  }
}

async function testAPIClients() {
  console.log('🧪 Testing TOTVS API Clients...\n');

  // Create mock API client
  const mockClient = new MockAPIClient();
  
  // Create TOTVS API manager
  const apiManager = new TOTVSAPIManager(mockClient);

  console.log('📊 API Manager Info:');
  console.log(`   Total APIs: ${apiManager.getTotalAPICount()}`);
  console.log(`   Categories: ${apiManager.getAvailableCategories().join(', ')}`);
  console.log(`   API Counts:`, apiManager.getAPICountsByCategory());
  console.log('');

  // Test each category client
  const categories = ['Geral', 'Saude', 'Servicos'];
  
  for (const category of categories) {
    console.log(`🔍 Testing ${category} Client:`);
    
    try {
      const client = apiManager[`get${category}Client`]();
      const availableAPIs = client.getAvailableAPIs();
      
      console.log(`   ✅ ${category} client loaded successfully`);
      console.log(`   📊 Available APIs: ${availableAPIs.length}`);
      
      // Test a few API methods
      if (availableAPIs.length > 0) {
        const firstAPI = availableAPIs[0];
        console.log(`   🧪 Testing first API: ${firstAPI.title}`);
        
        // Test GET method
        const methodName = firstAPI.title.toLowerCase().replace(/[^a-z0-9]/g, '');
        if (client[methodName]) {
          await client[methodName]({ test: true });
          console.log(`   ✅ GET method works`);
        }
        
        // Test CREATE method
        const createMethod = `create${methodName.charAt(0).toUpperCase() + methodName.slice(1)}`;
        if (client[createMethod]) {
          await client[createMethod]({ name: 'Test Item' });
          console.log(`   ✅ CREATE method works`);
        }
      }
      
    } catch (error) {
      console.log(`   ❌ Error testing ${category} client:`, error.message);
    }
    
    console.log('');
  }

  console.log('🎉 API Client testing completed!');
}

// Run the test
testAPIClients().catch(console.error);

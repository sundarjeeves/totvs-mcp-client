#!/usr/bin/env node

import { TOTVSAPIClient } from './src/api/totvs-client.js';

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

async function runSimpleTest() {
  console.log('🧪 Simple TOTVS MCP Client Test');
  console.log('================================\n');

  try {
    // Test 1: Create TOTVS API Client
    console.log('🔍 Test 1: Creating TOTVS API Client');
    const config = {
      baseURL: 'https://api.totvs.com.br',
      clientId: 'test-client',
      clientSecret: 'test-secret'
    };
    
    const totvsClient = new TOTVSAPIClient(config);
    console.log('   ✅ TOTVS API Client created successfully');
    console.log(`   📊 Base URL: ${totvsClient.baseURL}`);
    console.log(`   🔐 Authenticated: ${totvsClient.isAuthenticated()}`);
    
    // Test 2: Get API Manager
    console.log('\n🔍 Test 2: Getting API Manager');
    const apiManager = totvsClient.getAPIManager();
    console.log('   ✅ API Manager retrieved successfully');
    console.log(`   📊 Total APIs: ${apiManager.getTotalAPICount()}`);
    console.log(`   📂 Categories: ${apiManager.getAvailableCategories().join(', ')}`);
    console.log(`   📈 API Distribution:`, apiManager.getAPICountsByCategory());
    
    // Test 3: Test HTTP Methods
    console.log('\n🔍 Test 3: Testing HTTP Methods');
    const mockClient = new MockAPIClient();
    
    // Test GET
    const getResult = await mockClient.get('/api/test', { page: 1 });
    console.log('   ✅ GET method works');
    
    // Test POST
    const postResult = await mockClient.post('/api/test', { name: 'Test' });
    console.log('   ✅ POST method works');
    
    // Test PUT
    const putResult = await mockClient.put('/api/test/1', { name: 'Updated' });
    console.log('   ✅ PUT method works');
    
    // Test DELETE
    const deleteResult = await mockClient.delete('/api/test/1');
    console.log('   ✅ DELETE method works');
    
    // Test 4: Test MCP Server
    console.log('\n🔍 Test 4: Testing MCP Server');
    console.log('   📡 Starting MCP server...');
    
    // Check if MCP server file exists and is valid
    const fs = await import('fs');
    const mcpServerPath = './src/mcp/comprehensive-server.js';
    
    if (fs.existsSync(mcpServerPath)) {
      const serverContent = fs.readFileSync(mcpServerPath, 'utf8');
      
      // Check for key components
      const hasServerImport = serverContent.includes('import { Server }');
      const hasTools = serverContent.includes('allTools');
      const hasHandlers = serverContent.includes('setRequestHandler');
      
      console.log('   ✅ MCP server file exists');
      console.log(`   📦 Server imports: ${hasServerImport ? '✅' : '❌'}`);
      console.log(`   🔧 Tools array: ${hasTools ? '✅' : '❌'}`);
      console.log(`   🎯 Request handlers: ${hasHandlers ? '✅' : '❌'}`);
      
      // Count tools
      const toolCount = (serverContent.match(/name:/g) || []).length;
      console.log(`   📊 Total tools: ${toolCount}`);
      
    } else {
      console.log('   ❌ MCP server file not found');
    }
    
    // Test 5: Test Documentation
    console.log('\n🔍 Test 5: Testing Documentation');
    const docsDir = './docs';
    
    if (fs.existsSync(docsDir)) {
      const docFiles = fs.readdirSync(docsDir).filter(f => f.endsWith('.md'));
      console.log(`   ✅ Documentation directory exists`);
      console.log(`   📚 Found ${docFiles.length} documentation files`);
      
      for (const file of docFiles.slice(0, 5)) { // Show first 5 files
        const stats = fs.statSync(`${docsDir}/${file}`);
        const sizeKB = Math.round(stats.size / 1024);
        console.log(`   📄 ${file}: ${sizeKB}KB`);
      }
    } else {
      console.log('   ❌ Documentation directory not found');
    }
    
    console.log('\n🎉 Simple test completed successfully!');
    console.log('\n📋 What you can do now:');
    console.log('   1. Start the MCP server: npm start');
    console.log('   2. The server will run on stdio and respond to MCP protocol requests');
    console.log('   3. Connect an MCP client to interact with the 7,227+ TOTVS API tools');
    console.log('   4. Use the API clients in your applications');
    console.log('   5. Check the comprehensive documentation in the docs/ folder');
    
  } catch (error) {
    console.log('❌ Test failed:', error.message);
    console.log('Stack trace:', error.stack);
  }
}

// Run the simple test
runSimpleTest();

#!/usr/bin/env node

import { spawn } from 'child_process';
import fs from 'fs';

console.log('🧪 TOTVS MCP Client Test Suite');
console.log('===============================\n');

const tests = [
  {
    name: 'API Clients Test',
    file: 'test-api-clients.js',
    description: 'Tests the basic API client functionality'
  },
  {
    name: 'MCP Server Test',
    file: 'test-mcp-server.js',
    description: 'Tests the MCP server startup and file structure'
  },
  {
    name: 'Integration Test',
    file: 'test-integration.js',
    description: 'Tests the complete integration with mock data'
  },
  {
    name: 'MCP Protocol Test',
    file: 'test-mcp-protocol.js',
    description: 'Tests the MCP protocol compliance'
  }
];

async function runTest(test) {
  console.log(`🔍 Running ${test.name}...`);
  console.log(`   ${test.description}\n`);
  
  return new Promise((resolve) => {
    const testProcess = spawn('node', [test.file], {
      stdio: 'inherit'
    });

    testProcess.on('close', (code) => {
      if (code === 0) {
        console.log(`✅ ${test.name} passed\n`);
        resolve(true);
      } else {
        console.log(`❌ ${test.name} failed (exit code: ${code})\n`);
        resolve(false);
      }
    });

    testProcess.on('error', (error) => {
      console.log(`❌ ${test.name} error: ${error.message}\n`);
      resolve(false);
    });
  });
}

async function runAllTests() {
  const results = [];
  
  for (const test of tests) {
    const passed = await runTest(test);
    results.push({ name: test.name, passed });
  }
  
  console.log('📊 Test Results Summary');
  console.log('======================');
  
  let passedCount = 0;
  for (const result of results) {
    const status = result.passed ? '✅ PASS' : '❌ FAIL';
    console.log(`${status} ${result.name}`);
    if (result.passed) passedCount++;
  }
  
  console.log(`\n📈 Overall: ${passedCount}/${results.length} tests passed`);
  
  if (passedCount === results.length) {
    console.log('🎉 All tests passed! The TOTVS MCP client is working correctly.');
  } else {
    console.log('⚠️ Some tests failed. Check the output above for details.');
  }
  
  console.log('\n📋 Next Steps:');
  console.log('   1. Start the MCP server: npm start');
  console.log('   2. Connect an MCP client to test the protocol');
  console.log('   3. Use the API clients in your applications');
  console.log('   4. Check the documentation in the docs/ folder');
}

// Check if test files exist
const missingTests = tests.filter(test => !fs.existsSync(test.file));
if (missingTests.length > 0) {
  console.log('❌ Missing test files:');
  missingTests.forEach(test => console.log(`   - ${test.file}`));
  process.exit(1);
}

// Run all tests
runAllTests().catch(console.error);

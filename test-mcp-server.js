import { spawn } from 'child_process';
import fs from 'fs';

async function testMCPServer() {
  console.log('🧪 Testing TOTVS MCP Server...\n');

  // Test 1: Check if server starts without errors
  console.log('🔍 Test 1: Server Startup');
  try {
    const serverProcess = spawn('node', ['src/mcp/comprehensive-server.js'], {
      stdio: ['pipe', 'pipe', 'pipe']
    });

    let serverOutput = '';
    let serverError = '';

    serverProcess.stdout.on('data', (data) => {
      serverOutput += data.toString();
    });

    serverProcess.stderr.on('data', (data) => {
      serverError += data.toString();
    });

    // Wait a bit for server to start
    await new Promise(resolve => setTimeout(resolve, 2000));

    if (serverOutput.includes('TOTVS Comprehensive MCP Server running')) {
      console.log('   ✅ Server started successfully');
    } else {
      console.log('   ❌ Server failed to start properly');
      console.log('   Error:', serverError);
    }

    // Kill the server
    serverProcess.kill();
    
  } catch (error) {
    console.log('   ❌ Error starting server:', error.message);
  }

  console.log('');

  // Test 2: Check MCP tools files
  console.log('🔍 Test 2: MCP Tools Files');
  const mcpDir = './src/mcp';
  const toolFiles = fs.readdirSync(mcpDir).filter(f => f.endsWith('-tools.js'));
  
  console.log(`   📁 Found ${toolFiles.length} MCP tool files:`);
  for (const file of toolFiles) {
    try {
      const content = fs.readFileSync(`${mcpDir}/${file}`, 'utf8');
      const toolCount = (content.match(/name:/g) || []).length;
      console.log(`   ✅ ${file}: ${toolCount} tools`);
    } catch (error) {
      console.log(`   ❌ ${file}: Error reading file`);
    }
  }

  console.log('');

  // Test 3: Check API client files
  console.log('🔍 Test 3: API Client Files');
  const apiDir = './src/api';
  const clientFiles = fs.readdirSync(apiDir).filter(f => f.endsWith('.js') && f !== 'index.js' && f !== 'totvs-client.js');
  
  console.log(`   📁 Found ${clientFiles.length} API client files:`);
  for (const file of clientFiles) {
    try {
      const content = fs.readFileSync(`${apiDir}/${file}`, 'utf8');
      const methodCount = (content.match(/async \w+\(/g) || []).length;
      console.log(`   ✅ ${file}: ${methodCount} methods`);
    } catch (error) {
      console.log(`   ❌ ${file}: Error reading file`);
    }
  }

  console.log('');

  // Test 4: Check documentation files
  console.log('🔍 Test 4: Documentation Files');
  const docsDir = './docs';
  if (fs.existsSync(docsDir)) {
    const docFiles = fs.readdirSync(docsDir).filter(f => f.endsWith('.md'));
    console.log(`   📁 Found ${docFiles.length} documentation files:`);
    for (const file of docFiles) {
      const stats = fs.statSync(`${docsDir}/${file}`);
      const sizeKB = Math.round(stats.size / 1024);
      console.log(`   ✅ ${file}: ${sizeKB}KB`);
    }
  } else {
    console.log('   ❌ Documentation directory not found');
  }

  console.log('\n🎉 MCP Server testing completed!');
}

// Run the test
testMCPServer().catch(console.error);

import { spawn } from 'child_process';
import fs from 'fs';

async function testMCPProtocol() {
  console.log('🧪 Testing TOTVS MCP Protocol...\n');

  // Test 1: Check MCP server can handle JSON-RPC requests
  console.log('🔍 Test 1: MCP JSON-RPC Protocol');
  
  const testRequest = {
    jsonrpc: '2.0',
    id: 1,
    method: 'tools/list',
    params: {}
  };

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

    // Wait for server to start
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Send test request
    serverProcess.stdin.write(JSON.stringify(testRequest) + '\n');
    
    // Wait for response
    await new Promise(resolve => setTimeout(resolve, 2000));

    if (serverOutput.includes('"tools"') || serverOutput.includes('"result"')) {
      console.log('   ✅ MCP server responds to JSON-RPC requests');
      console.log('   📄 Response preview:', serverOutput.substring(0, 200) + '...');
    } else {
      console.log('   ❌ MCP server not responding to JSON-RPC');
      console.log('   Error:', serverError);
    }

    serverProcess.kill();
    
  } catch (error) {
    console.log('   ❌ MCP protocol test failed:', error.message);
  }

  console.log('');

  // Test 2: Check MCP tools structure
  console.log('🔍 Test 2: MCP Tools Structure');
  
  const mcpFiles = [
    'src/mcp/geral-tools.js',
    'src/mcp/saude-tools.js',
    'src/mcp/servicos-tools.js'
  ];

  for (const file of mcpFiles) {
    try {
      const content = fs.readFileSync(file, 'utf8');
      
      // Check for required MCP tool structure
      const hasTools = content.includes('export const') && content.includes('Tools');
      const hasPrompts = content.includes('export const') && content.includes('Prompts');
      const hasName = content.includes('name:');
      const hasDescription = content.includes('description:');
      const hasInputSchema = content.includes('inputSchema:');
      
      console.log(`   📁 ${file}:`);
      console.log(`      Tools: ${hasTools ? '✅' : '❌'}`);
      console.log(`      Prompts: ${hasPrompts ? '✅' : '❌'}`);
      console.log(`      Name: ${hasName ? '✅' : '❌'}`);
      console.log(`      Description: ${hasDescription ? '✅' : '❌'}`);
      console.log(`      Input Schema: ${hasInputSchema ? '✅' : '❌'}`);
      
    } catch (error) {
      console.log(`   ❌ ${file}: Error reading file`);
    }
  }

  console.log('');

  // Test 3: Check comprehensive server imports
  console.log('🔍 Test 3: Comprehensive Server Structure');
  
  try {
    const serverContent = fs.readFileSync('src/mcp/comprehensive-server.js', 'utf8');
    
    const hasServerImport = serverContent.includes('import { Server }');
    const hasTransportImport = serverContent.includes('import { StdioServerTransport }');
    const hasSchemaImports = serverContent.includes('import { CallToolRequestSchema');
    const hasToolImports = serverContent.includes('import { geralTools');
    const hasAllTools = serverContent.includes('const allTools = [');
    const hasRequestHandlers = serverContent.includes('setRequestHandler');
    
    console.log('   📁 comprehensive-server.js:');
    console.log(`      Server Import: ${hasServerImport ? '✅' : '❌'}`);
    console.log(`      Transport Import: ${hasTransportImport ? '✅' : '❌'}`);
    console.log(`      Schema Imports: ${hasSchemaImports ? '✅' : '❌'}`);
    console.log(`      Tool Imports: ${hasToolImports ? '✅' : '❌'}`);
    console.log(`      All Tools Array: ${hasAllTools ? '✅' : '❌'}`);
    console.log(`      Request Handlers: ${hasRequestHandlers ? '✅' : '❌'}`);
    
  } catch (error) {
    console.log('   ❌ Error reading comprehensive server file');
  }

  console.log('');

  // Test 4: Count total tools
  console.log('🔍 Test 4: Tool Count Analysis');
  
  let totalTools = 0;
  const toolFiles = ['geral-tools.js', 'saude-tools.js', 'servicos-tools.js'];
  
  for (const file of toolFiles) {
    try {
      const content = fs.readFileSync(`src/mcp/${file}`, 'utf8');
      const toolCount = (content.match(/name:/g) || []).length;
      totalTools += toolCount;
      console.log(`   📊 ${file}: ${toolCount} tools`);
    } catch (error) {
      console.log(`   ❌ ${file}: Error counting tools`);
    }
  }
  
  console.log(`   📊 Total MCP Tools: ${totalTools}`);

  console.log('\n🎉 MCP Protocol testing completed!');
}

// Run the MCP protocol tests
testMCPProtocol().catch(console.error);

# TOTVS Comprehensive MCP Client

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js Version](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen)](https://nodejs.org/)
[![MCP Protocol](https://img.shields.io/badge/MCP-Protocol-blue)](https://modelcontextprotocol.io/)

A comprehensive Model Context Protocol (MCP) client for all TOTVS APIs, automatically generated from the official TOTVS API Reference. This project provides access to **1,806 APIs** across **11 categories** through **7,327 MCP tools**.

## 🚀 Features

- **Complete API Coverage**: All 1,806 APIs from [TOTVS API Reference](https://api.totvs.com.br/referencelist)
- **MCP Protocol Support**: Full Model Context Protocol compliance
- **7,327 MCP Tools**: Comprehensive tool set for AI model integration
- **11 API Categories**: Organized by business function
- **Auto-Generated**: Crawled and generated from official TOTVS documentation
- **Production Ready**: Tested and validated MCP server
- **Comprehensive Documentation**: 687KB of detailed API documentation

## 📊 API Categories

| Category | APIs | Description |
|----------|------|-------------|
| **Geral** | 1,081 | General business APIs |
| **Saúde** | 502 | Health and medical APIs |
| **Serviços** | 223 | Service management APIs |
| **Agroindústria** | 10 | Agriculture and agribusiness |
| **Construção e Projetos** | 10 | Construction and projects |
| **Distribuição e Logística** | 20 | Distribution and logistics |
| **Educacional** | 10 | Educational management |
| **Gestão de Frete Embarcador** | 10 | Freight management |
| **Supply Chain** | 10 | Supply chain management |
| **Saúde (Legacy)** | 20 | Legacy health APIs |
| **Serviços (Legacy)** | 10 | Legacy service APIs |

## 🛠️ Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/totvs-mcp-client.git
cd totvs-mcp-client

# Install dependencies
npm install

# Start the MCP server
npm start
```

## 🚀 Quick Start

### 1. Start the MCP Server

```bash
npm start
```

The server will run on stdio and respond to MCP protocol requests.

### 2. Test the System

```bash
# Run comprehensive tests
npm test

# Test specific components
npm run test:api
npm run test:mcp
npm run test:integration
npm run test:protocol
```

### 3. Use with MCP Clients

The server provides access to 7,327 MCP tools that can be used by any MCP-compatible client:

```json
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "tools/list",
  "params": {}
}
```

## 📚 Documentation

- **[Main Documentation](docs/README.md)** - Overview and usage guide
- **[API Documentation](docs/)** - Detailed API documentation by category
- **[MCP Tools](src/mcp/)** - MCP tool definitions and prompts

## 🔧 Development

### Regenerate APIs

```bash
# Crawl latest APIs from TOTVS reference
npm run crawl-apis

# Generate MCP clients and tools
npm run generate-clients

# Generate documentation
npm run generate-docs

# Generate everything
npm run generate-all
```

### Project Structure

```
totvs-mcp-client/
├── src/
│   ├── api/                 # API client classes
│   │   ├── index.js        # Main API manager
│   │   ├── totvs-client.js # Base TOTVS client
│   │   └── *.js           # Category-specific clients
│   └── mcp/                # MCP tools and server
│       ├── comprehensive-server.js
│       ├── *-tools.js     # MCP tool definitions
│       └── *-prompts.js   # MCP prompts and resources
├── docs/                   # Generated documentation
├── crawled-data/          # Raw API data from crawling
├── test-*.js              # Test scripts
└── *.js                   # Generation and utility scripts
```

## 🧪 Testing

The project includes comprehensive test suites:

- **API Client Tests**: Test individual API client functionality
- **MCP Server Tests**: Test MCP server startup and structure
- **Integration Tests**: Test complete system integration
- **Protocol Tests**: Test MCP protocol compliance

```bash
# Run all tests
npm test

# Run specific test suites
npm run test:api
npm run test:mcp
npm run test:integration
npm run test:protocol
```

## 📈 Usage Examples

### Using the API Manager

```javascript
import { TOTVSAPIManager } from './src/api/index.js';

const apiManager = new TOTVSAPIManager(apiClient);

// Access specific category clients
const saudeClient = apiManager.getSaudeClient();
const servicosClient = apiManager.getServicosClient();
const geralClient = apiManager.getGeralClient();

// Use the APIs
const appointments = await saudeClient.getAppointment();
const costCenters = await servicosClient.getCentroDeCusto();
```

### Using MCP Tools

The MCP server provides access to thousands of tools:

```javascript
// List all available tools
const tools = await mcpClient.listTools();

// Call a specific tool
const result = await mcpClient.callTool('getAppointment', {
  params: { page: 1, limit: 10 }
});
```

## 🔍 API Discovery

The system provides comprehensive API discovery:

```javascript
// Get all available APIs
const allAPIs = apiManager.getTotalAPICount(); // 1,806

// Get categories
const categories = apiManager.getAvailableCategories();

// Get API counts by category
const counts = apiManager.getAPICountsByCategory();
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **TOTVS** for providing the comprehensive API reference
- **Model Context Protocol** for the MCP specification
- **Puppeteer** for web scraping capabilities
- **Node.js** community for excellent tooling

## 📞 Support

- **Documentation**: [docs/README.md](docs/README.md)
- **Issues**: [GitHub Issues](https://github.com/yourusername/totvs-mcp-client/issues)
- **Discussions**: [GitHub Discussions](https://github.com/yourusername/totvs-mcp-client/discussions)

## 🔗 Links

- [TOTVS API Reference](https://api.totvs.com.br/referencelist)
- [Model Context Protocol](https://modelcontextprotocol.io/)
- [TOTVS Official Website](https://www.totvs.com/)

---

**Made with ❤️ for the TOTVS and MCP communities**
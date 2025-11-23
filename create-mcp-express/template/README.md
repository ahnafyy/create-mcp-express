# {{PROJECT_NAME}}

A Model Context Protocol (MCP) server built with Express.js and TypeScript.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Run tests
npm test

# Build for production
npm run build

# Start production server
npm start

# Start with MCP Inspector (debugging)
npm run inspect
```

## 📁 Project Structure

```
src/
├── server/          # HTTP and MCP server implementations
├── tools/           # MCP tools (extensible)
├── resources/       # MCP resources (extensible)
├── registry/        # Central registry for tools/resources
├── utils/           # Utility functions
└── __tests__/       # Test files
```

## 🛠️ Adding New Tools

1. Create a new directory in `src/tools/your-tool/`
2. Create `your-tool.tools.ts` implementing the MCP tool specification
3. Register it in `src/registry/index.ts`

Example:
```typescript
// src/tools/greeting/greeting.tools.ts
export const greetingTool = {
  name: 'greet',
  description: 'Greets a user',
  inputSchema: {
    type: 'object',
    properties: {
      name: { type: 'string', description: 'Name to greet' }
    },
    required: ['name']
  },
  handler: async (args: { name: string }) => {
    return {
      content: [
        {
          type: 'text',
          text: `Hello, ${args.name}!`
        }
      ]
    };
  }
};
```

## 📦 Adding New Resources

1. Create a new directory in `src/resources/your-resource/`
2. Create `your-resource.resources.ts` implementing the MCP resource specification
3. Register it in `src/registry/index.ts`

## 🧪 Testing

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Generate coverage report
npm run test:coverage
```

## 🔍 Debugging with MCP Inspector

The MCP Inspector is a powerful tool for debugging your MCP server:

```bash
npm run inspect
```

This will start your server and open the MCP Inspector in your browser.

## 📡 API Endpoints

- `GET /health` - Health check endpoint
- `POST /mcp` - MCP protocol endpoint

## 🌐 MCP Protocol

This server implements the Model Context Protocol, allowing AI assistants to:
- Call tools (functions) you define
- Access resources (data) you provide
- Use prompts (templates) you create

## 📚 Learn More

- [Model Context Protocol Documentation](https://modelcontextprotocol.io)
- [MCP TypeScript SDK](https://github.com/modelcontextprotocol/typescript-sdk)

## 📝 License

MIT

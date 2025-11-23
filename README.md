# MCP Express Server Template

> A production-ready template for building Model Context Protocol (MCP) servers with Express.js and TypeScript.

## 🎯 Two Ways to Use This Repository

### 1️⃣ Use the Scaffolding Tool (Recommended)

Quickly create a new MCP server project:

```bash
npx create-mcp-express my-mcp-server
```

This will:
- ✅ Create a new project with all template files
- ✅ Set up TypeScript, Jest, and all dependencies
- ✅ Configure your project with interactive prompts
- ✅ Install dependencies automatically

### 2️⃣ Clone as a Template

Use this repository directly as a starting point:

```bash
git clone https://github.com/ahnafyy/mcp-poc.git my-mcp-server
cd my-mcp-server
rm -rf .git
git init
npm install
```

## 🏗️ Architecture
```
src/
├── config/          # Configuration management
├── constants/       # Application constants
├── registry/        # Tool & resource registration (Strategy Pattern)
├── resources/       # Resource handlers (functional)
├── server/          # Server creation and HTTP setup
├── tools/           # Tool handlers (functional)
├── types/           # TypeScript type definitions
├── utils/           # Utility functions (logger, etc.)
└── index.ts         # Application entry point
└── __tests__        # Tests for the app
```

## 🚀 Getting Started

### Installation

```bash
npm install
```

### Development

```bash
# Run in development mode
npm run dev

# Run with MCP inspector
npm run inspect

# Run both concurrently
npm run dev:inspect
```

### Production

```bash
# Build
npm run build

# Start
npm start
```

## 🧪 Testing

Comprehensive test suite with unit and integration tests.

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run with coverage report
npm run test:coverage

# Run with verbose output
npm run test:verbose
```

**Test Coverage:**
- Unit tests for tools, resources, registry, and utilities
- Integration tests for HTTP and MCP servers
- Target coverage: 70% (statements, branches, functions, lines)

See [TESTING.md](./TESTING.md) for detailed testing strategy.

## 🔍 Inspector

Look up on  `http://localhost:6274/` to interact with the MCP server


## 📝 Configuration

Configure via environment variables:

```bash
SERVER_NAME=my-mcp-server
SERVER_VERSION=1.0.0
PORT=3000
NODE_ENV=development
LOG_LEVEL=info
LOG_COLORS=true
MCP_JSON_RESPONSE=true
```

## 🛠️ Adding New Tools

Tools use a functional approach with clear type definitions:

```typescript
// src/tools/my-custom.tools.ts
import { z } from 'zod';
import { Tool } from '../types/index.js';
import { logger } from '../utils/logger.js';

interface MyInput {
  value: string;
}

interface MyOutput {
  result: string;
}

const myHandler = async (input: MyInput) => {
  logger.debug('Executing my tool', { input });
  const result = { result: input.value.toUpperCase() };
  
  return {
    content: [{ type: 'text' as const, text: JSON.stringify(result) }],
    structuredContent: result,
  };
};

export const myTool: Tool<MyInput, MyOutput> = {
  name: 'my-tool',
  definition: {
    title: 'My Custom Tool',
    description: 'Does something useful',
    inputSchema: {
      value: z.string().describe('Input value'),
    },
  },
  handler: myHandler,
};

export const myTools = [myTool];
```

Then add to `src/tools/index.ts`:

```typescript
export * from './my-custom.tools.js';

import { mathTools } from './math/math.tools.js';
import { myTools } from './my-custom.tools.js';

export const allTools = [...mathTools, ...myTools];
```

## 🗂️ Adding New Resources

Resources follow the same functional pattern:

```typescript
// src/resources/my-custom.resources.ts
import { Resource } from '../types/index.js';
import { logger } from '../utils/logger.js';

const myHandler = async (uri: URL, variables?: any) => {
  logger.debug('Fetching resource', { uri: uri.href });
  
  return {
    contents: [{
      uri: uri.href,
      mimeType: 'text/plain',
      text: 'My resource content',
    }],
  };
};

export const myResource: Resource = {
  name: 'my-resource',
  uri: 'custom://my-resource',
  definition: {
    title: 'My Custom Resource',
    description: 'Provides custom data',
  },
  handler: myHandler,
  isTemplate: false,
};

export const myResources = [myResource];
```

Then add to `src/resources/index.ts`:

```typescript
export * from './my-custom.resources.js';

import { greetingResources } from './greeting/greeting.resources.js';
import { testResources } from './test/test.resources.js';
import { myResources } from './my-custom.resources.js';

export const allResources = [...testResources, ...greetingResources, ...myResources];
```
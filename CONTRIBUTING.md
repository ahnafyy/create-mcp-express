# How to Add New Features

This guide demonstrates how easy it is to extend the MCP server with new tools and resources 

## Adding a New Tool

### 1. Create Your Tool File

Create a new file in `src/tools/` (e.g., `src/tools/string.tools.ts`):

```typescript
import { z } from 'zod';
import { Tool } from '../types/index.js';
import { logger } from '../utils/logger.js';

// Define input/output types
interface UppercaseInput {
  text: string;
}

interface UppercaseOutput {
  result: string;
}

// Create the handler function
const uppercaseHandler = async (input: UppercaseInput) => {
  logger.debug('Converting to uppercase', { input });
  const result = { result: input.text.toUpperCase() };
  
  return {
    content: [{ type: 'text' as const, text: JSON.stringify(result) }],
    structuredContent: result,
  };
};

// Define the tool
export const uppercaseTool: Tool<UppercaseInput, UppercaseOutput> = {
  name: 'uppercase',
  definition: {
    title: 'Uppercase Tool',
    description: 'Convert text to uppercase',
    inputSchema: {
      text: z.string().describe('Text to convert'),
    },
  },
  handler: uppercaseHandler,
};

// Export as array for easy composition
export const stringTools = [uppercaseTool];
```

### 2. Register the Tool

Update `src/server/mcp.server.ts`:

```typescript
import { stringTools } from '../tools/string.tools.js';

// Add to allTools array
const allTools = [
  ...mathTools, 
  ...stringTools  // ← Add your new tools here
];
```

That's it! Your tool is now available.

## Adding a New Resource

### 1. Create Your Resource File

Create a new file in `src/resources/` (e.g., `src/resources/status.resources.ts`):

```typescript
import { Resource } from '../types/index.js';
import { MIME_TYPES } from '../constants/index.js';
import { logger } from '../utils/logger.js';

// Create the handler function
const statusHandler = async (uri: URL) => {
  logger.debug('Fetching status', { uri: uri.href });
  
  const status = {
    uptime: process.uptime(),
    memory: process.memoryUsage(),
    timestamp: new Date().toISOString(),
  };
  
  return {
    contents: [{
      uri: uri.href,
      mimeType: MIME_TYPES.APPLICATION_JSON,
      text: JSON.stringify(status, null, 2),
    }],
  };
};

// Define the resource
export const statusResource: Resource = {
  name: 'status',
  uri: 'internal://status',
  definition: {
    title: 'Server Status',
    description: 'Current server status and metrics',
    mimeType: MIME_TYPES.APPLICATION_JSON,
  },
  handler: statusHandler,
  isTemplate: false,
};

export const statusResources = [statusResource];
```

### 2. Register the Resource

Update `src/server/mcp.server.ts`:

```typescript
import { statusResources } from '../resources/status.resources.js';

// Add to allResources array
const allResources = [
  ...testResources, 
  ...greetingResources,
  ...statusResources  // ← Add your new resources here
];
```

## Adding Dynamic (Template) Resources

For resources with URL parameters:

```typescript
import { ResourceTemplate } from '@modelcontextprotocol/sdk/server/mcp.js';

const userProfileHandler = async (uri: URL, variables?: any) => {
  const userId = variables?.userId || 'unknown';
  logger.debug('Fetching user profile', { userId });
  
  // Fetch user data...
  const userData = { id: userId, name: 'John Doe' };
  
  return {
    contents: [{
      uri: uri.href,
      mimeType: MIME_TYPES.APPLICATION_JSON,
      text: JSON.stringify(userData),
    }],
  };
};

export const userProfileResource: Resource = {
  name: 'user-profile',
  uri: new ResourceTemplate('user://{userId}', { list: undefined }),
  definition: {
    title: 'User Profile',
    description: 'Fetch user profile by ID',
  },
  handler: userProfileHandler,
  isTemplate: true,  // ← Mark as template
};
```

## Key Principles

### ✅ DO's

- **Pure Functions**: Keep handlers pure and predictable
- **Type Safety**: Always define input/output types
- **Logging**: Use logger for debugging
- **Composition**: Export as arrays for easy composition
- **Arrow Functions**: Use arrow functions for handlers

### ❌ DON'Ts

- **No Side Effects**: Avoid global state mutations
- **No Complex Logic in Definitions**: Keep tool/resource definitions simple
- **No Tight Coupling**: Each module should be independent

## Example: Complete Feature Addition

Let's add a complete JSON validation tool:

```typescript
// src/tools/validation.tools.ts
import { z } from 'zod';
import { Tool } from '../types/index.js';
import { logger } from '../utils/logger.js';

interface JsonValidateInput {
  json: string;
  strict?: boolean;
}

interface JsonValidateOutput {
  valid: boolean;
  error?: string;
  parsed?: any;
}

const jsonValidateHandler = async (input: JsonValidateInput) => {
  logger.debug('Validating JSON', { inputLength: input.json.length });
  
  try {
    const parsed = JSON.parse(input.json);
    const result = { valid: true, parsed };
    
    return {
      content: [{ type: 'text' as const, text: JSON.stringify(result) }],
      structuredContent: result,
    };
  } catch (error) {
    const result = { 
      valid: false, 
      error: error instanceof Error ? error.message : 'Unknown error' 
    };
    
    return {
      content: [{ type: 'text' as const, text: JSON.stringify(result) }],
      structuredContent: result,
    };
  }
};

export const jsonValidateTool: Tool<JsonValidateInput, JsonValidateOutput> = {
  name: 'validate-json',
  definition: {
    title: 'JSON Validator',
    description: 'Validate and parse JSON strings',
    inputSchema: {
      json: z.string().describe('JSON string to validate'),
      strict: z.boolean().optional().describe('Use strict parsing'),
    },
  },
  handler: jsonValidateHandler,
};

export const validationTools = [jsonValidateTool];
```

Register in `src/server/mcp.server.ts`:

```typescript
import { validationTools } from '../tools/validation.tools.js';

const allTools = [
  ...mathTools,
  ...validationTools,
];
```

Done! 🎉

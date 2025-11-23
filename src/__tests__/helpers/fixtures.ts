/**
 * Test Fixtures - Test Data
 */

// Tool Input Fixtures
export const validAdditionInput = {
  a: 5,
  b: 3,
};

export const validMultiplicationInput = {
  a: 4,
  b: 7,
};

export const invalidToolInput = {
  a: 'not a number' as any,
  b: 3,
};

export const edgeCaseInputs = {
  zero: { a: 0, b: 0 },
  negative: { a: -5, b: -3 },
  large: { a: 1000000, b: 2000000 },
  decimal: { a: 1.5, b: 2.5 },
};

// Resource Fixtures
export const greetingUriFixtures = {
  basic: 'greeting://World',
  custom: 'greeting://Alice',
  special: 'greeting://Bob%20Smith',
};

// MCP JSON-RPC Request Fixtures
export const mcpRequestFixtures = {
  toolCall: {
    jsonrpc: '2.0',
    id: 1,
    method: 'tools/call',
    params: {
      name: 'add',
      arguments: validAdditionInput,
    },
  },
  toolsList: {
    jsonrpc: '2.0',
    id: 2,
    method: 'tools/list',
  },
  resourcesList: {
    jsonrpc: '2.0',
    id: 3,
    method: 'resources/list',
  },
};

// Server Config Fixtures
export const testServerConfig = {
  server: {
    name: 'test-mcp-server',
    version: '1.0.0',
    port: 3001,
    environment: 'test' as const,
  },
  logging: {
    level: 'error' as const,
    enableColors: false,
  },
  mcp: {
    enableJsonResponse: true,
  },
};

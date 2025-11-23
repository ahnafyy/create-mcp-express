export const ENDPOINTS = {
  MCP: '/mcp',
  HEALTH: '/health',
} as const;

export const MIME_TYPES = {
  TEXT_PLAIN: 'text/plain',
  APPLICATION_JSON: 'application/json',
  TEXT_HTML: 'text/html',
} as const;

export const URI_SCHEMES = {
  TEST: 'test://',
  GREETING: 'greeting://',
} as const;

export const ERROR_MESSAGES = {
  SERVER_START_FAILED: 'Failed to start server',
  TOOL_REGISTRATION_FAILED: 'Failed to register tool',
  RESOURCE_REGISTRATION_FAILED: 'Failed to register resource',
  INVALID_INPUT: 'Invalid input provided',
} as const;

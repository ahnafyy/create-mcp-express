/**
 * Test Helpers - Mock Factories
 */

import { jest } from '@jest/globals';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';

// Mock MCP Server
export const createMockMcpServer = (): jest.Mocked<McpServer> => {
  return {
    registerTool: jest.fn(),
    registerResource: jest.fn(),
    connect: jest.fn(),
    close: jest.fn(),
  } as any;
};

// Mock Request
export const createMockRequest = (overrides = {}) => ({
  method: 'GET',
  path: '/',
  body: {},
  query: {},
  params: {},
  headers: {},
  ...overrides,
});

// Mock Response
export const createMockResponse = () => {
  const res: any = {
    status: jest.fn().mockReturnThis(),
    json: jest.fn().mockReturnThis(),
    send: jest.fn().mockReturnThis(),
    on: jest.fn().mockReturnThis(),
    headersSent: false,
  };
  return res;
};

// Mock Next Function
export const createMockNext = () => jest.fn();

// Mock Logger
export const createMockLogger = () => ({
  debug: jest.fn(),
  info: jest.fn(),
  warn: jest.fn(),
  error: jest.fn(),
});

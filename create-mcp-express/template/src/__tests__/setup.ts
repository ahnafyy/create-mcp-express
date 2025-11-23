/**
 * Test setup file
 * Global configuration for all tests
 */

import { jest } from '@jest/globals';

// Set test environment variables
process.env.NODE_ENV = 'test';
process.env.PORT = '3001';
process.env.LOG_LEVEL = 'error';
process.env.SERVER_NAME = 'test-mcp-server';

// Global test timeout
jest.setTimeout(10000);

// Mock console methods to reduce noise during tests (note: global.console assignment may not work in ESM)
const originalConsole = console;
global.console = {
  ...originalConsole,
  log: jest.fn() as any,
  debug: jest.fn() as any,
  info: jest.fn() as any,
  warn: jest.fn() as any,
  // Keep error for debugging
  error: originalConsole.error,
};

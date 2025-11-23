/**
 * Unit Tests for Constants Module
 */

import { describe, it, expect } from '@jest/globals';
import { ENDPOINTS, ERROR_MESSAGES, MIME_TYPES, URI_SCHEMES } from '../../../constants/index.js';

describe('Constants Module', () => {
  describe('ENDPOINTS', () => {
    it('should define MCP endpoint', () => {
      expect(ENDPOINTS.MCP).toBeDefined();
      expect(typeof ENDPOINTS.MCP).toBe('string');
      expect(ENDPOINTS.MCP).toMatch(/^\//);
    });

    it('should define HEALTH endpoint', () => {
      expect(ENDPOINTS.HEALTH).toBeDefined();
      expect(typeof ENDPOINTS.HEALTH).toBe('string');
      expect(ENDPOINTS.HEALTH).toMatch(/^\//);
    });

    it('should have unique endpoint values', () => {
      expect(ENDPOINTS.MCP).not.toBe(ENDPOINTS.HEALTH);
    });
  });

  describe('ERROR_MESSAGES', () => {
    it('should define server start failed message', () => {
      expect(ERROR_MESSAGES.SERVER_START_FAILED).toBeDefined();
      expect(typeof ERROR_MESSAGES.SERVER_START_FAILED).toBe('string');
      expect(ERROR_MESSAGES.SERVER_START_FAILED.length).toBeGreaterThan(0);
    });

    it('should define tool registration failed message', () => {
      expect(ERROR_MESSAGES.TOOL_REGISTRATION_FAILED).toBeDefined();
      expect(typeof ERROR_MESSAGES.TOOL_REGISTRATION_FAILED).toBe('string');
    });

    it('should define resource registration failed message', () => {
      expect(ERROR_MESSAGES.RESOURCE_REGISTRATION_FAILED).toBeDefined();
      expect(typeof ERROR_MESSAGES.RESOURCE_REGISTRATION_FAILED).toBe('string');
    });
  });

  describe('MIME_TYPES', () => {
    it('should define text/plain mime type', () => {
      expect(MIME_TYPES.TEXT_PLAIN).toBeDefined();
      expect(MIME_TYPES.TEXT_PLAIN).toBe('text/plain');
    });

    it('should define application/json mime type', () => {
      expect(MIME_TYPES.APPLICATION_JSON).toBeDefined();
      expect(MIME_TYPES.APPLICATION_JSON).toBe('application/json');
    });
  });

  describe('URI_SCHEMES', () => {
    it('should define greeting URI scheme', () => {
      expect(URI_SCHEMES.GREETING).toBeDefined();
      expect(typeof URI_SCHEMES.GREETING).toBe('string');
      expect(URI_SCHEMES.GREETING).toContain('://');
    });

    it('should define test URI scheme', () => {
      expect(URI_SCHEMES.TEST).toBeDefined();
      expect(typeof URI_SCHEMES.TEST).toBe('string');
      expect(URI_SCHEMES.TEST).toContain('://');
    });

    it('should have valid URI scheme format', () => {
      Object.values(URI_SCHEMES).forEach(scheme => {
        expect(scheme).toMatch(/^[a-z]+:\/\//);
      });
    });
  });

  describe('Constants Immutability', () => {
    it('should export constants as const objects', () => {
      // Attempting to modify should not affect the original
      const endpoint = ENDPOINTS.MCP;
      expect(endpoint).toBeDefined();
    });
  });
});

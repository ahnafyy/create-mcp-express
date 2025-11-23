/**
 * Unit Tests for Config Module
 */

import { describe, it, expect, beforeEach, afterEach } from '@jest/globals';
import { config } from '../../../config/index.js';

describe('Config Module', () => {
  const originalEnv = process.env;

  beforeEach(() => {
    // Reset environment to test defaults
    process.env = { ...originalEnv };
  });

  afterEach(() => {
    process.env = originalEnv;
  });

  describe('Server Configuration', () => {
    it('should have server configuration', () => {
      expect(config.server).toBeDefined();
      expect(config.server).toHaveProperty('name');
      expect(config.server).toHaveProperty('version');
      expect(config.server).toHaveProperty('port');
      expect(config.server).toHaveProperty('environment');
    });

    it('should have default server name', () => {
      expect(config.server.name).toBeDefined();
      expect(typeof config.server.name).toBe('string');
    });

    it('should have default server version', () => {
      expect(config.server.version).toBeDefined();
      expect(typeof config.server.version).toBe('string');
    });

    it('should have valid port number', () => {
      expect(config.server.port).toBeDefined();
      expect(typeof config.server.port).toBe('number');
      expect(config.server.port).toBeGreaterThan(0);
      expect(config.server.port).toBeLessThanOrEqual(65535);
    });

    it('should have valid environment', () => {
      expect(config.server.environment).toBeDefined();
      expect(['development', 'production', 'test']).toContain(config.server.environment);
    });
  });

  describe('Logging Configuration', () => {
    it('should have logging configuration', () => {
      expect(config.logging).toBeDefined();
      expect(config.logging).toHaveProperty('level');
      expect(config.logging).toHaveProperty('enableColors');
    });

    it('should have valid log level', () => {
      expect(config.logging.level).toBeDefined();
      expect(['debug', 'info', 'warn', 'error']).toContain(config.logging.level);
    });

    it('should have boolean enableColors', () => {
      expect(typeof config.logging.enableColors).toBe('boolean');
    });
  });

  describe('MCP Configuration', () => {
    it('should have MCP configuration', () => {
      expect(config.mcp).toBeDefined();
      expect(config.mcp).toHaveProperty('enableJsonResponse');
    });

    it('should have boolean enableJsonResponse', () => {
      expect(typeof config.mcp.enableJsonResponse).toBe('boolean');
    });
  });

  describe('Configuration Types', () => {
    it('should match AppConfig type structure', () => {
      expect(config).toHaveProperty('server');
      expect(config).toHaveProperty('logging');
      expect(config).toHaveProperty('mcp');
    });
  });
});

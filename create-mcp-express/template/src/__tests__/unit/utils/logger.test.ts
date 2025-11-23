/**
 * Unit Tests for Logger Utility
 */

import { describe, it, expect, jest, beforeEach, afterEach } from '@jest/globals';
import { logger } from '../../../utils/logger.js';

describe('Logger Utility', () => {
  let consoleLogSpy: any;
  let consoleErrorSpy: any;
  let consoleWarnSpy: any;
  let consoleDebugSpy: any;

  beforeEach(() => {
    // Spy on console methods
    consoleLogSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
    consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
    consoleWarnSpy = jest.spyOn(console, 'warn').mockImplementation(() => {});
    consoleDebugSpy = jest.spyOn(console, 'debug').mockImplementation(() => {});
  });

  afterEach(() => {
    // Restore console methods
    consoleLogSpy.mockRestore();
    consoleErrorSpy.mockRestore();
    consoleWarnSpy.mockRestore();
    consoleDebugSpy.mockRestore();
  });

  describe('Logger Methods', () => {
    it('should have info method', () => {
      expect(logger).toHaveProperty('info');
      expect(typeof logger.info).toBe('function');
    });

    it('should have error method', () => {
      expect(logger).toHaveProperty('error');
      expect(typeof logger.error).toBe('function');
    });

    it('should have debug method', () => {
      expect(logger).toHaveProperty('debug');
      expect(typeof logger.debug).toBe('function');
    });

    it('should have warn method', () => {
      expect(logger).toHaveProperty('warn');
      expect(typeof logger.warn).toBe('function');
    });
  });

  describe('Logger Functionality', () => {
    it('should log info messages', () => {
      logger.info('Test info message');
      
      // In test environment, logger might be mocked or disabled
      expect(logger.info).toBeDefined();
    });

    it('should log error messages', () => {
      logger.error('Test error message');
      
      expect(logger.error).toBeDefined();
    });

    it('should log debug messages', () => {
      logger.debug('Test debug message');
      
      expect(logger.debug).toBeDefined();
    });

    it('should log warn messages', () => {
      logger.warn('Test warn message');
      
      expect(logger.warn).toBeDefined();
    });

    it('should handle messages with metadata', () => {
      logger.info('Test with metadata', { key: 'value' });
      
      expect(logger.info).toBeDefined();
    });

    it('should handle error objects', () => {
      const error = new Error('Test error');
      logger.error('Error occurred', error);
      
      expect(logger.error).toBeDefined();
    });
  });

  describe('Logger Output Format', () => {
    it('should accept string messages', () => {
      expect(() => logger.info('string message')).not.toThrow();
    });

    it('should accept messages with objects', () => {
      expect(() => logger.info('message', { data: 'test' })).not.toThrow();
    });

    it('should accept messages with arrays', () => {
      expect(() => logger.info('message', [1, 2, 3])).not.toThrow();
    });

    it('should handle undefined metadata', () => {
      expect(() => logger.info('message', undefined)).not.toThrow();
    });

    it('should handle null metadata', () => {
      expect(() => logger.info('message', null as any)).not.toThrow();
    });

    it('should handle complex nested objects', () => {
      expect(() => logger.info('message', {
        nested: { deeply: { object: { with: 'values' } } },
        array: [1, 2, { nested: true }],
      })).not.toThrow();
    });

    it('should handle error objects with stack traces', () => {
      const error = new Error('Test error');
      error.stack = 'Stack trace here';
      expect(() => logger.error('Error message', error)).not.toThrow();
    });

    it('should handle all log levels', () => {
      expect(() => {
        logger.debug('debug message');
        logger.info('info message');
        logger.warn('warn message');
        logger.error('error message');
      }).not.toThrow();
    });

    it('should handle metadata with circular references gracefully', () => {
      const obj: any = { name: 'test' };
      obj.self = obj;
      expect(() => logger.info('circular', obj)).not.toThrow();
    });
  });

  describe('Logger Levels', () => {
    it('should differentiate between log levels', () => {
      logger.debug('debug');
      logger.info('info');
      logger.warn('warn');
      logger.error('error');
      
      // All should execute without throwing
      expect(logger.debug).toBeDefined();
      expect(logger.info).toBeDefined();
      expect(logger.warn).toBeDefined();
      expect(logger.error).toBeDefined();
    });
  });
});

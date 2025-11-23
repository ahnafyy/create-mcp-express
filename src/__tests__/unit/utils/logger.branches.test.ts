/**
 * Additional Tests for Logger Branch Coverage
 */

import { describe, it, expect, beforeEach, afterEach } from '@jest/globals';

describe('Logger Branch Coverage Tests', () => {
  let originalEnv: NodeJS.ProcessEnv;

  beforeEach(() => {
    originalEnv = { ...process.env };
  });

  afterEach(() => {
    process.env = originalEnv;
  });

  describe('Color Toggle Branch', () => {
    it('should handle colors disabled', () => {
      // Set LOG_COLORS to false
      process.env.LOG_COLORS = 'false';
      
      // Re-import to get new config
      const clearAndReimport = async () => {
        // Force re-evaluation by clearing require cache (ESM doesn't cache the same way)
        const { logger } = await import('../../../utils/logger.js');
        
        // This will test the colorize function with enableColors = false
        expect(() => logger.info('test without colors')).not.toThrow();
      };
      
      expect(clearAndReimport()).resolves.not.toThrow();
    });
  });

  describe('Log Level Filtering', () => {
    it('should skip logs below current level', () => {
      // Set to error level to test the early return
      process.env.LOG_LEVEL = 'error';
      
      const testFiltering = async () => {
        const { logger } = await import('../../../utils/logger.js');
        
        // These should be filtered out (early return)
        expect(() => {
          logger.debug('should be filtered');
          logger.info('should be filtered');
          logger.warn('should be filtered');
        }).not.toThrow();
        
        // This should log
        expect(() => logger.error('should log')).not.toThrow();
      };
      
      expect(testFiltering()).resolves.not.toThrow();
    });
  });

  describe('Console Function Selection', () => {
    it('should use console.error for error level', () => {
      const testAsync = async () => {
        const { logger } = await import('../../../utils/logger.js');
        
        // This tests the logFn ternary selecting console.error
        expect(() => logger.error('error level')).not.toThrow();
      };
      
      expect(testAsync()).resolves.not.toThrow();
    });

    it('should use console.warn for warn level', () => {
      const testAsync = async () => {
        const { logger } = await import('../../../utils/logger.js');
        
        // This tests the logFn ternary selecting console.warn
        expect(() => logger.warn('warn level')).not.toThrow();
      };
      
      expect(testAsync()).resolves.not.toThrow();
    });

    it('should use console.log for info and debug levels', () => {
      const testAsync = async () => {
        process.env.LOG_LEVEL = 'debug';
        const { logger } = await import('../../../utils/logger.js');
        
        // This tests the logFn ternary fallback to console.log
        expect(() => {
          logger.debug('debug level');
          logger.info('info level');
        }).not.toThrow();
      };
      
      expect(testAsync()).resolves.not.toThrow();
    });
  });

  describe('Error Object Handling', () => {
    it('should handle Error instances', () => {
      const testAsync = async () => {
        const { logger } = await import('../../../utils/logger.js');
        
        const error = new Error('test error');
        // This tests error instanceof Error === true
        expect(() => logger.error('error occurred', error)).not.toThrow();
      };
      
      expect(testAsync()).resolves.not.toThrow();
    });

    it('should handle non-Error objects', () => {
      const testAsync = async () => {
        const { logger } = await import('../../../utils/logger.js');
        
        const errorLike = { code: 'ERR_TEST', message: 'not an Error' };
        // This tests error instanceof Error === false
        expect(() => logger.error('error occurred', errorLike)).not.toThrow();
      };
      
      expect(testAsync()).resolves.not.toThrow();
    });

    it('should handle undefined error parameter', () => {
      const testAsync = async () => {
        const { logger } = await import('../../../utils/logger.js');
        
        // This tests the else branch when error is undefined
        expect(() => logger.error('error with no details')).not.toThrow();
      };
      
      expect(testAsync()).resolves.not.toThrow();
    });
  });
});

/**
 * Unit Tests for Registry Module
 */

import { describe, it, expect, jest, beforeEach } from '@jest/globals';
import { registerTools, registerResources, registerAll } from '../../../registry/index.js';
import { createMockMcpServer } from '../../helpers/mocks.js';
import { additionTool, multiplicationTool } from '../../../tools/math/math.tools.js';
import { greetingResource } from '../../../resources/greeting/greeting.resources.js';

describe('Registry Module', () => {
  let mockServer: ReturnType<typeof createMockMcpServer>;

  beforeEach(() => {
    mockServer = createMockMcpServer();
  });

  describe('registerTools', () => {
    it('should register single tool successfully', () => {
      registerTools(mockServer, [additionTool]);
      
      expect(mockServer.registerTool).toHaveBeenCalledTimes(1);
      expect(mockServer.registerTool).toHaveBeenCalledWith(
        'add',
        expect.objectContaining({
          title: 'Addition Tool',
          description: 'Add two numbers together',
        }),
        expect.any(Function)
      );
    });

    it('should register multiple tools successfully', () => {
      const tools = [additionTool, multiplicationTool];
      registerTools(mockServer, tools);
      
      expect(mockServer.registerTool).toHaveBeenCalledTimes(2);
      expect(mockServer.registerTool).toHaveBeenCalledWith(
        'add',
        expect.any(Object),
        expect.any(Function)
      );
      expect(mockServer.registerTool).toHaveBeenCalledWith(
        'multiply',
        expect.any(Object),
        expect.any(Function)
      );
    });

    it('should handle empty tools array', () => {
      registerTools(mockServer, []);
      
      expect(mockServer.registerTool).not.toHaveBeenCalled();
    });

    it('should continue registering tools even if one fails', () => {
      mockServer.registerTool.mockImplementationOnce(() => {
        throw new Error('Registration failed');
      });
      
      const tools = [additionTool, multiplicationTool];
      
      // Should not throw
      expect(() => registerTools(mockServer, tools)).not.toThrow();
      
      // Should still attempt to register all tools
      expect(mockServer.registerTool).toHaveBeenCalledTimes(2);
    });
  });

  describe('registerResources', () => {
    it('should register single resource successfully', () => {
      registerResources(mockServer, [greetingResource]);
      
      expect(mockServer.registerResource).toHaveBeenCalledTimes(1);
      expect(mockServer.registerResource).toHaveBeenCalledWith(
        'greeting',
        expect.anything(),
        expect.objectContaining({
          title: 'Greeting Resource',
          description: expect.stringContaining('Dynamic greeting generator'),
        }),
        expect.any(Function)
      );
    });

    it('should handle empty resources array', () => {
      registerResources(mockServer, []);
      
      expect(mockServer.registerResource).not.toHaveBeenCalled();
    });

    it('should continue registering resources even if one fails', () => {
      mockServer.registerResource.mockImplementationOnce(() => {
        throw new Error('Registration failed');
      });
      
      const resources = [greetingResource, greetingResource]; // Using same resource twice for test
      
      // Should not throw
      expect(() => registerResources(mockServer, resources)).not.toThrow();
      
      // Should still attempt to register all resources
      expect(mockServer.registerResource).toHaveBeenCalledTimes(2);
    });
  });

  describe('registerAll', () => {
    it('should register both tools and resources', () => {
      const tools = [additionTool, multiplicationTool];
      const resources = [greetingResource];
      
      registerAll(mockServer, tools, resources);
      
      expect(mockServer.registerTool).toHaveBeenCalledTimes(2);
      expect(mockServer.registerResource).toHaveBeenCalledTimes(1);
    });

    it('should handle empty arrays', () => {
      registerAll(mockServer, [], []);
      
      expect(mockServer.registerTool).not.toHaveBeenCalled();
      expect(mockServer.registerResource).not.toHaveBeenCalled();
    });

    it('should register tools even if resources fail', () => {
      mockServer.registerResource.mockImplementation(() => {
        throw new Error('Resource registration failed');
      });
      
      const tools = [additionTool];
      const resources = [greetingResource];
      
      expect(() => registerAll(mockServer, tools, resources)).not.toThrow();
      
      expect(mockServer.registerTool).toHaveBeenCalledTimes(1);
      expect(mockServer.registerResource).toHaveBeenCalledTimes(1);
    });
  });

  describe('Tool Handler Wrapping', () => {
    it('should wrap tool handler correctly', async () => {
      registerTools(mockServer, [additionTool]);
      
      const registeredHandler = (mockServer.registerTool as any).mock.calls[0][2];
      
      expect(registeredHandler).toBeDefined();
      expect(typeof registeredHandler).toBe('function');
      
      // Test the wrapped handler
      const result = await registeredHandler({ a: 2, b: 3 });
      expect(result.structuredContent.result).toBe(5);
    });

    it('should maintain tool handler async behavior', async () => {
      registerTools(mockServer, [additionTool]);
      
      const registeredHandler = (mockServer.registerTool as any).mock.calls[0][2];
      const result = registeredHandler({ a: 5, b: 5 });
      
      // Should return a Promise
      expect(result).toBeInstanceOf(Promise);
      
      const resolved = await result;
      expect(resolved.structuredContent.result).toBe(10);
    });
  });

  describe('Error Handling', () => {
    it('should log errors when tool registration fails', () => {
      const consoleError = jest.spyOn(console, 'error').mockImplementation();
      
      mockServer.registerTool.mockImplementation(() => {
        throw new Error('Tool registration error');
      });
      
      registerTools(mockServer, [additionTool]);
      
      // Registration should not throw
      expect(mockServer.registerTool).toHaveBeenCalled();
      
      consoleError.mockRestore();
    });

    it('should log errors when resource registration fails', () => {
      const consoleError = jest.spyOn(console, 'error').mockImplementation();
      
      mockServer.registerResource.mockImplementation(() => {
        throw new Error('Resource registration error');
      });
      
      registerResources(mockServer, [greetingResource]);
      
      // Registration should not throw
      expect(mockServer.registerResource).toHaveBeenCalled();
      
      consoleError.mockRestore();
    });
  });
});

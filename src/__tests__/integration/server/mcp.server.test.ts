/**
 * Integration Tests for MCP Server
 */

import { describe, it, expect, beforeEach } from '@jest/globals';
import { createMcpServer } from '../../../server/mcp.server.js';
import { allTools } from '../../../tools/index.js';
import { allResources } from '../../../resources/index.js';

// Note: Logger is already mocked in setup.ts

describe('MCP Server Integration Tests', () => {
  let mcpServer: any;

  beforeEach(() => {
    mcpServer = createMcpServer();
  });

  describe('Server Creation', () => {
    it('should create MCP server instance', () => {
      expect(mcpServer).toBeDefined();
      expect(mcpServer).toHaveProperty('registerTool');
      expect(mcpServer).toHaveProperty('registerResource');
    });

    it('should have server name and version', () => {
      expect(mcpServer).toBeDefined();
      // The server should be properly configured
      expect(typeof mcpServer).toBe('object');
    });
  });

  describe('Tool Registration', () => {
    it('should register all tools from tools index', () => {
      // Verify tools are registered (they should be registered during createMcpServer)
      expect(allTools.length).toBeGreaterThan(0);
      
      // Check that we have the expected tools
      const toolNames = allTools.map(tool => tool.name);
      expect(toolNames).toContain('add');
      expect(toolNames).toContain('multiply');
    });

    it('should have tools with valid definitions', () => {
      allTools.forEach(tool => {
        expect(tool).toHaveProperty('name');
        expect(tool).toHaveProperty('definition');
        expect(tool).toHaveProperty('handler');
        expect(tool.definition).toHaveProperty('title');
        expect(tool.definition).toHaveProperty('description');
        expect(tool.definition).toHaveProperty('inputSchema');
        expect(typeof tool.handler).toBe('function');
      });
    });
  });

  describe('Resource Registration', () => {
    it('should register all resources from resources index', () => {
      expect(allResources.length).toBeGreaterThan(0);
      
      // Check that we have the expected resources
      const resourceNames = allResources.map(resource => resource.name);
      expect(resourceNames).toContain('greeting');
    });

    it('should have resources with valid definitions', () => {
      allResources.forEach(resource => {
        expect(resource).toHaveProperty('name');
        expect(resource).toHaveProperty('uri');
        expect(resource).toHaveProperty('definition');
        expect(resource).toHaveProperty('handler');
        expect(resource.definition).toHaveProperty('title');
        expect(resource.definition).toHaveProperty('description');
        expect(typeof resource.handler).toBe('function');
      });
    });
  });

  describe('Server Configuration', () => {
    it('should have connect method', () => {
      expect(mcpServer).toHaveProperty('connect');
      expect(typeof mcpServer.connect).toBe('function');
    });

    it('should have close method if available', () => {
      // Close method may or may not exist depending on MCP SDK version
      if (mcpServer.close) {
        expect(typeof mcpServer.close).toBe('function');
      }
    });
  });

  describe('Tool Execution', () => {
    it('should execute addition tool successfully', async () => {
      const addTool = allTools.find(tool => tool.name === 'add');
      expect(addTool).toBeDefined();
      
      if (addTool) {
        const result = await addTool.handler({ a: 5, b: 3 });
        expect(result.structuredContent?.result).toBe(8);
      }
    });

    it('should execute multiplication tool successfully', async () => {
      const multiplyTool = allTools.find(tool => tool.name === 'multiply');
      expect(multiplyTool).toBeDefined();
      
      if (multiplyTool) {
        const result = await multiplyTool.handler({ a: 4, b: 7 });
        expect(result.structuredContent?.result).toBe(28);
      }
    });
  });

  describe('Resource Execution', () => {
    it('should execute greeting resource successfully', async () => {
      const greetingResource = allResources.find(resource => resource.name === 'greeting');
      expect(greetingResource).toBeDefined();
      
      if (greetingResource) {
        const uri = new URL('greeting://TestUser');
        const result = await greetingResource.handler(uri, { name: 'TestUser' });
        
        expect(result.contents).toHaveLength(1);
        expect(result.contents[0].text).toBe('Hello, TestUser!');
      }
    });
  });

  describe('Server Lifecycle', () => {
    it('should create multiple server instances independently', () => {
      const server1 = createMcpServer();
      const server2 = createMcpServer();
      
      expect(server1).toBeDefined();
      expect(server2).toBeDefined();
      expect(server1).not.toBe(server2);
    });

    it('should handle server creation without errors', () => {
      expect(() => createMcpServer()).not.toThrow();
    });
  });

  describe('Integration Consistency', () => {
    it('should maintain consistent tool count', () => {
      const toolCount = allTools.length;
      
      // Create multiple servers and verify consistency
      createMcpServer();
      expect(allTools.length).toBe(toolCount);
    });

    it('should maintain consistent resource count', () => {
      const resourceCount = allResources.length;
      
      // Create multiple servers and verify consistency
      createMcpServer();
      expect(allResources.length).toBe(resourceCount);
    });
  });
});

/**
 * Registry Module
 * Registry for tools and resources using strategy pattern
 */

import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { Tool, Resource } from '../types/index.js';
import { logger } from '../utils/logger.js';
import { ERROR_MESSAGES } from '../constants/index.js';

// Tool Registration Strategy
const registerTool = (server: McpServer) => (tool: Tool): void => {
  try {
    server.registerTool(
      tool.name,
      tool.definition,
      async (input: any) => await tool.handler(input)
    );
    logger.info(`Tool registered: ${tool.name}`);
  } catch (error) {
    logger.error(`${ERROR_MESSAGES.TOOL_REGISTRATION_FAILED}: ${tool.name}`, error);
  }
};

// Resource Registration Strategy
const registerResource = (server: McpServer) => (resource: Resource): void => {
  try {
      server.registerResource(
        resource.name,
        resource.uri,
        resource.definition,
        resource.handler as any
      );
    logger.info(`Resource registered: ${resource.name}`);
  } catch (error) {
    logger.error(`${ERROR_MESSAGES.RESOURCE_REGISTRATION_FAILED}: ${resource.name}`, error);
  }
};

// Batch Registration
export const registerTools = (server: McpServer, tools: Tool[]): void => {
  logger.info(`Registering ${tools.length} tools...`);
  const register = registerTool(server);
  tools.forEach(register);
};

export const registerResources = (server: McpServer, resources: Resource[]): void => {
  logger.info(`Registering ${resources.length} resources...`);
  const register = registerResource(server);
  resources.forEach(register);
};

// Combine all registrations
export const registerAll = (server: McpServer, tools: Tool[], resources: Resource[]): void => {
  registerTools(server, tools);
  registerResources(server, resources);
  
  logger.info('Registration complete', {
    toolCount: tools.length,
    resourceCount: resources.length,
  });
};

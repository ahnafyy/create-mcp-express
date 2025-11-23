/**
 * MCP Server Factory
 * Functional approach to creating and configuring MCP server
 */

import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { config } from '../config/index.js';
import { logger } from '../utils/logger.js';
import { registerAll } from '../registry/index.js';
import { allTools } from '../tools/index.js';
import { allResources } from '../resources/index.js';

// Create MCP Server
export const createMcpServer = (): McpServer => {
  logger.info('Creating MCP Server', {
    name: config.server.name,
    version: config.server.version,
    environment: config.server.environment,
  });

  const server = new McpServer({
    name: config.server.name,
    version: config.server.version,
  });

  // Register all tools and resources
  registerAll(server, allTools, allResources);

  logger.info('MCP Server created successfully');
  return server;
};

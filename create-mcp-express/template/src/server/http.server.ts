/**
 * HTTP Server
 * Functional approach to Express server with MCP transport
 */

import express, { Express, Request, Response, NextFunction } from 'express';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/streamableHttp.js';
import { config } from '../config/index.js';
import { logger } from '../utils/logger.js';
import { ENDPOINTS, ERROR_MESSAGES } from '../constants/index.js';

// Middleware: Request Logger
const requestLogger = (req: Request, res: Response, next: NextFunction): void => {
  logger.debug(`${req.method} ${req.path}`, {
    body: req.body,
    query: req.query,
  });
  next();
};

// Route: Health Check
const healthCheckHandler = (req: Request, res: Response): void => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    server: config.server,
  });
};

// Route: MCP Handler (POST for JSON-RPC, GET for SSE)
const createMcpHandler = (mcpServer: McpServer) => async (req: Request, res: Response): Promise<void> => {
  try {
    // Create MCP Transport
    // Each request gets its own transport instance
    const transport = new StreamableHTTPServerTransport({
      sessionIdGenerator: undefined,
      enableJsonResponse: config.mcp.enableJsonResponse,
    });

    res.on('close', () => transport.close());

    await mcpServer.connect(transport);
    await transport.handleRequest(req, res, req.body);
  } catch (error) {
    logger.error('MCP request handling failed', error);
    if (!res.headersSent) {
      res.status(500).json({
        error: 'Internal Server Error',
        message: error instanceof Error ? error.message : 'Unknown error',
      });
    }
  }
};

// Route: 404 Handler
const notFoundHandler = (req: Request, res: Response): void => {
  res.status(404).json({
    error: 'Not Found',
    path: req.path,
  });
};

// Setup Express App
export const setupApp = (mcpServer: McpServer): Express => {
  const app = express();
  
  // Middleware
  app.use(express.json());
  app.use(requestLogger);
  
  // Routes
  app.get(ENDPOINTS.HEALTH, healthCheckHandler);
  app.get(ENDPOINTS.MCP, createMcpHandler(mcpServer)); // SSE stream
  app.post(ENDPOINTS.MCP, createMcpHandler(mcpServer)); // JSON-RPC
  app.use(notFoundHandler);
  
  return app;
};

// Start Server
export const startHttpServer = (mcpServer: McpServer): Promise<void> => {
  const app = setupApp(mcpServer);
  const port = config.server.port;

  return new Promise((resolve, reject) => {
    app.listen(port, () => {
      logger.info('🚀 MCP Server started successfully', {
        name: config.server.name,
        version: config.server.version,
        environment: config.server.environment,
        port,
        endpoints: {
          mcp: `http://localhost:${port}${ENDPOINTS.MCP}`,
          health: `http://localhost:${port}${ENDPOINTS.HEALTH}`,
        },
      });
      resolve();
    }).on('error', (error: Error) => {
      logger.error(ERROR_MESSAGES.SERVER_START_FAILED, error);
      reject(error);
    });
  });
};

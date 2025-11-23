import { createMcpServer } from './server/mcp.server.js';
import { startHttpServer } from './server/http.server.js';
import { logger } from './utils/logger.js';
import { config } from './config/index.js';

// Graceful Shutdown Handler
const setupGracefulShutdown = (): void => {
  const shutdown = (signal: string) => () => {
    logger.info(`Received ${signal}, shutting down gracefully...`);
    process.exit(0);
  };

  process.on('SIGINT', shutdown('SIGINT'));
  process.on('SIGTERM', shutdown('SIGTERM'));
};

// Bootstrap Application
const bootstrap = async (): Promise<void> => {
  try {
    logger.info('Starting MCP Server...', {
      environment: config.server.environment,
    });

    const mcpServer = createMcpServer();
    await startHttpServer(mcpServer);
    
    setupGracefulShutdown();
  } catch (error) {
    logger.error('Failed to start application', error);
    process.exit(1);
  }
};

// Start
bootstrap();

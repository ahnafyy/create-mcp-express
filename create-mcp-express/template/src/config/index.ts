export type Environment = 'development' | 'production' | 'test';
export type LogLevel = 'debug' | 'info' | 'warn' | 'error';

export interface AppConfig {
  server: {
    name: string;
    version: string;
    port: number;
    environment: Environment;
  };
  logging: {
    level: LogLevel;
    enableColors: boolean;
  };
  mcp: {
    enableJsonResponse: boolean;
  };
}

const loadConfig = (): AppConfig => ({
  server: {
    name: process.env.SERVER_NAME || 'mcp-server',
    version: process.env.SERVER_VERSION || '1.0.0',
    port: parseInt(process.env.PORT || '3000', 10),
    environment: (process.env.NODE_ENV as Environment) || 'development',
  },
  logging: {
    level: (process.env.LOG_LEVEL as LogLevel) || 'info',
    enableColors: process.env.LOG_COLORS !== 'false',
  },
  mcp: {
    enableJsonResponse: process.env.MCP_JSON_RESPONSE !== 'false',
  },
});

export const config = loadConfig();

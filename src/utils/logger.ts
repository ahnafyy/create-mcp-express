/**
 * Logger Utility
 * Functional logging with levels and formatting
 */

import { config } from '../config/index.js';

const LOG_LEVELS = {
  debug: 0,
  info: 1,
  warn: 2,
  error: 3,
} as const;

const COLORS = {
  debug: 36,  // cyan
  info: 32,   // green
  warn: 33,   // yellow
  error: 31,  // red
} as const;

type LogLevel = keyof typeof LOG_LEVELS;

const currentLogLevel = LOG_LEVELS[config.logging.level];

const colorize = (text: string, colorCode: number): string =>
  config.logging.enableColors ? `\x1b[${colorCode}m${text}\x1b[0m` : text;

const formatMessage = (level: string, message: string, meta?: any): string => {
  const timestamp = new Date().toISOString();
  const metaStr = meta ? ` ${JSON.stringify(meta)}` : '';
  return `[${timestamp}] [${level}] ${message}${metaStr}`;
};

const log = (level: LogLevel, message: string, meta?: any): void => {
  if (LOG_LEVELS[level] < currentLogLevel) return;
  
  const formatted = formatMessage(level.toUpperCase(), message, meta);
  const colored = colorize(formatted, COLORS[level]);
  
  const logFn = level === 'error' ? console.error : level === 'warn' ? console.warn : console.log;
  logFn(colored);
};

export const logger = {
  debug: (message: string, meta?: any) => log('debug', message, meta),
  info: (message: string, meta?: any) => log('info', message, meta),
  warn: (message: string, meta?: any) => log('warn', message, meta),
  error: (message: string, error?: Error | any) => {
    const meta = error instanceof Error 
      ? { message: error.message, stack: error.stack } 
      : error;
    log('error', message, meta);
  },
};

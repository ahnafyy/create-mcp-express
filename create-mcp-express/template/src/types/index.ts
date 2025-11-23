/**
 * Type Definitions
 */

import { z } from 'zod';

// Tool Types
export interface ToolDefinition {
  title: string;
  description: string;
  inputSchema: Record<string, z.ZodType<any>>;
  outputSchema?: Record<string, z.ZodType<any>>;
}

export interface ToolHandler<TInput = any, TOutput = any> {
  (input: TInput): Promise<{
    content: Array<{ type: 'text'; text: string }>;
    structuredContent?: TOutput;
  }>;
}

export interface Tool<TInput = any, TOutput = any> {
  name: string;
  definition: ToolDefinition;
  handler: ToolHandler<TInput, TOutput>;
}

// Resource Types
export interface ResourceDefinition {
  title: string;
  description: string;
  mimeType?: string;
}

export interface ResourceHandler {
  (uri: URL, variables?: any): Promise<{
    contents: Array<{
      uri: string;
      mimeType: string;
      text?: string;
      blob?: string;
    }>;
  }>;
}

export interface Resource {
  name: string;
  uri: string | any; // string or ResourceTemplate
  definition: ResourceDefinition;
  handler: ResourceHandler;
  isTemplate: boolean;
}

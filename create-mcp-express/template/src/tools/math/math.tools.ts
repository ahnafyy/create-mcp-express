/**
 * Math Tools
 * Mathematical operation tools using functional patterns
 */

import { z } from 'zod';
import { Tool } from '../../types/index.js';
import { logger } from '../../utils/logger.js';

// Addition Tool
export interface AdditionInput {
  a: number;
  b: number;
}

export interface AdditionOutput {
  result: number;
}

const additionHandler = async (input: AdditionInput) => {
  logger.debug('Executing addition', { input });
  const result = { result: input.a + input.b };
  
  return {
    content: [{ type: 'text' as const, text: JSON.stringify(result) }],
    structuredContent: result,
  };
};

export const additionTool: Tool<AdditionInput, AdditionOutput> = {
  name: 'add',
  definition: {
    title: 'Addition Tool',
    description: 'Add two numbers together',
    inputSchema: {
      a: z.number().describe('First number'),
      b: z.number().describe('Second number'),
    },
    outputSchema: {
      result: z.number().describe('Sum of the two numbers'),
    },
  },
  handler: additionHandler,
};

// Multiplication Tool (example of adding more tools)
export interface MultiplicationInput {
  a: number;
  b: number;
}

export interface MultiplicationOutput {
  result: number;
}

const multiplicationHandler = async (input: MultiplicationInput) => {
  logger.debug('Executing multiplication', { input });
  const result = { result: input.a * input.b };
  
  return {
    content: [{ type: 'text' as const, text: JSON.stringify(result) }],
    structuredContent: result,
  };
};

export const multiplicationTool: Tool<MultiplicationInput, MultiplicationOutput> = {
  name: 'multiply',
  definition: {
    title: 'Multiplication Tool',
    description: 'Multiply two numbers',
    inputSchema: {
      a: z.number().describe('First number'),
      b: z.number().describe('Second number'),
    },
    outputSchema: {
      result: z.number().describe('Product of the two numbers'),
    },
  },
  handler: multiplicationHandler,
};

export const mathTools = [additionTool, multiplicationTool];

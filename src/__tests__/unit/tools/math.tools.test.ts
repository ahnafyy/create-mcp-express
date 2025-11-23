/**
 * Unit Tests for Math Tools
 */

import { describe, it, expect, beforeEach } from '@jest/globals';
import { additionTool, multiplicationTool } from '../../../tools/math/math.tools.js';
import {
  validAdditionInput,
  validMultiplicationInput,
  edgeCaseInputs,
} from '../../helpers/fixtures.js';

describe('Math Tools', () => {
  describe('additionTool', () => {
    it('should have correct metadata', () => {
      expect(additionTool.name).toBe('add');
      expect(additionTool.definition.title).toBe('Addition Tool');
      expect(additionTool.definition.description).toBe('Add two numbers together');
    });

    it('should add two positive numbers', async () => {
      const result = await additionTool.handler(validAdditionInput);
      
      expect(result.structuredContent?.result).toBe(8);
      expect(result.content).toHaveLength(1);
      expect(result.content[0].type).toBe('text');
      expect(JSON.parse(result.content[0].text)).toEqual({ result: 8 });
    });

    it('should handle zero values', async () => {
      const result = await additionTool.handler(edgeCaseInputs.zero);
      
      expect(result.structuredContent?.result).toBe(0);
    });

    it('should handle negative numbers', async () => {
      const result = await additionTool.handler(edgeCaseInputs.negative);
      
      expect(result.structuredContent?.result).toBe(-8);
    });

    it('should handle large numbers', async () => {
      const result = await additionTool.handler(edgeCaseInputs.large);
      
      expect(result.structuredContent?.result).toBe(3000000);
    });

    it('should handle decimal numbers', async () => {
      const result = await additionTool.handler(edgeCaseInputs.decimal);
      
      expect(result.structuredContent?.result).toBe(4);
    });

    it('should return properly formatted response', async () => {
      const result = await additionTool.handler({ a: 10, b: 20 });
      
      expect(result).toHaveProperty('content');
      expect(result).toHaveProperty('structuredContent');
      expect(Array.isArray(result.content)).toBe(true);
    });
  });

  describe('multiplicationTool', () => {
    it('should have correct metadata', () => {
      expect(multiplicationTool.name).toBe('multiply');
      expect(multiplicationTool.definition.title).toBe('Multiplication Tool');
      expect(multiplicationTool.definition.description).toBe('Multiply two numbers');
    });

    it('should multiply two positive numbers', async () => {
      const result = await multiplicationTool.handler(validMultiplicationInput);
      
      expect(result.structuredContent?.result).toBe(28);
      expect(result.content).toHaveLength(1);
      expect(result.content[0].type).toBe('text');
    });

    it('should handle zero multiplication', async () => {
      const result = await multiplicationTool.handler(edgeCaseInputs.zero);
      
      expect(result.structuredContent?.result).toBe(0);
    });

    it('should handle negative number multiplication', async () => {
      const result = await multiplicationTool.handler(edgeCaseInputs.negative);
      
      expect(result.structuredContent?.result).toBe(15);
    });

    it('should handle large number multiplication', async () => {
      const result = await multiplicationTool.handler(edgeCaseInputs.large);
      
      expect(result.structuredContent?.result).toBe(2000000000000);
    });

    it('should handle decimal multiplication', async () => {
      const result = await multiplicationTool.handler(edgeCaseInputs.decimal);
      
      expect(result.structuredContent?.result).toBe(3.75);
    });

    it('should return properly formatted response', async () => {
      const result = await multiplicationTool.handler({ a: 3, b: 4 });
      
      expect(result).toHaveProperty('content');
      expect(result).toHaveProperty('structuredContent');
      expect(Array.isArray(result.content)).toBe(true);
    });
  });

  describe('Tool Schema Validation', () => {
    it('additionTool should have valid input schema', () => {
      const schema = additionTool.definition.inputSchema;
      
      expect(schema).toHaveProperty('a');
      expect(schema).toHaveProperty('b');
    });

    it('multiplicationTool should have valid input schema', () => {
      const schema = multiplicationTool.definition.inputSchema;
      
      expect(schema).toHaveProperty('a');
      expect(schema).toHaveProperty('b');
    });

    it('additionTool should have valid output schema', () => {
      const schema = additionTool.definition.outputSchema;
      
      expect(schema).toHaveProperty('result');
    });

    it('multiplicationTool should have valid output schema', () => {
      const schema = multiplicationTool.definition.outputSchema;
      
      expect(schema).toHaveProperty('result');
    });
  });
});

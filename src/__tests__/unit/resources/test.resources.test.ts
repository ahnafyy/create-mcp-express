/**
 * Unit Tests for Test Resources
 */

import { describe, it, expect } from '@jest/globals';
import { staticTestResource } from '../../../resources/test/test.resources.js';

describe('Test Resources', () => {
  describe('staticTestResource', () => {
    it('should have correct metadata', () => {
      expect(staticTestResource.name).toBe('static-test');
      expect(staticTestResource.definition.title).toBe('Static Test Resource');
      expect(staticTestResource.definition.description).toContain('static resource');
      expect(staticTestResource.isTemplate).toBe(false);
    });

    it('should generate static test content', async () => {
      const uri = new URL('test://static');
      const result = await staticTestResource.handler(uri);
      
      expect(result.contents).toHaveLength(1);
      expect(result.contents[0].text).toBe('This is a static test resource!');
      expect(result.contents[0].uri).toBe('test://static');
      expect(result.contents[0].mimeType).toBe('text/plain');
    });

    it('should return proper resource structure', async () => {
      const uri = new URL('test://static');
      const result = await staticTestResource.handler(uri);
      
      expect(result).toHaveProperty('contents');
      expect(Array.isArray(result.contents)).toBe(true);
      expect(result.contents[0]).toHaveProperty('uri');
      expect(result.contents[0]).toHaveProperty('mimeType');
      expect(result.contents[0]).toHaveProperty('text');
    });

    it('should handle different URIs', async () => {
      const uri1 = new URL('test://static');
      const uri2 = new URL('test://static?param=value');
      
      const result1 = await staticTestResource.handler(uri1);
      const result2 = await staticTestResource.handler(uri2);
      
      expect(result1.contents[0].text).toBe('This is a static test resource!');
      expect(result2.contents[0].text).toBe('This is a static test resource!');
    });

    it('should have correct MIME type', () => {
      expect(staticTestResource.definition.mimeType).toBe('text/plain');
    });

    it('should not be a template resource', () => {
      expect(staticTestResource.isTemplate).toBe(false);
    });
  });
});

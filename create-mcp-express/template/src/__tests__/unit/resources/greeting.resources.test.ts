/**
 * Unit Tests for Greeting Resources
 */

import { describe, it, expect } from '@jest/globals';
import { greetingResource } from '../../../resources/greeting/greeting.resources.js';
import { greetingUriFixtures } from '../../helpers/fixtures.js';

describe('Greeting Resources', () => {
  describe('greetingResource', () => {
    it('should have correct metadata', () => {
      expect(greetingResource.name).toBe('greeting');
      expect(greetingResource.definition.title).toBe('Greeting Resource');
      expect(greetingResource.definition.description).toContain('Dynamic greeting generator');
      expect(greetingResource.isTemplate).toBe(true);
    });

    it('should generate greeting with default name', async () => {
      const uri = new URL(greetingUriFixtures.basic);
      const result = await greetingResource.handler(uri);
      
      expect(result.contents).toHaveLength(1);
      expect(result.contents[0].text).toBe('Hello, World!');
      expect(result.contents[0].uri).toBe(greetingUriFixtures.basic);
      expect(result.contents[0].mimeType).toBe('text/plain');
    });

    it('should generate greeting with custom name', async () => {
      const uri = new URL(greetingUriFixtures.custom);
      const result = await greetingResource.handler(uri, { name: 'Alice' });
      
      expect(result.contents).toHaveLength(1);
      expect(result.contents[0].text).toBe('Hello, Alice!');
    });

    it('should handle special characters in name', async () => {
      const uri = new URL(greetingUriFixtures.special);
      const result = await greetingResource.handler(uri, { name: 'Bob Smith' });
      
      expect(result.contents[0].text).toBe('Hello, Bob Smith!');
    });

    it('should handle empty name gracefully', async () => {
      const uri = new URL(greetingUriFixtures.basic);
      const result = await greetingResource.handler(uri, { name: '' });
      
      // Empty name should fall back to 'World'
      expect(result.contents[0].text).toBe('Hello, World!');
    });

    it('should handle undefined variables', async () => {
      const uri = new URL(greetingUriFixtures.basic);
      const result = await greetingResource.handler(uri, undefined);
      
      expect(result.contents[0].text).toBe('Hello, World!');
    });

    it('should return proper resource structure', async () => {
      const uri = new URL(greetingUriFixtures.basic);
      const result = await greetingResource.handler(uri);
      
      expect(result).toHaveProperty('contents');
      expect(Array.isArray(result.contents)).toBe(true);
      expect(result.contents[0]).toHaveProperty('uri');
      expect(result.contents[0]).toHaveProperty('mimeType');
      expect(result.contents[0]).toHaveProperty('text');
    });

    it('should have a resource template with list function', async () => {
      expect(greetingResource.uri).toBeDefined();
      expect(typeof greetingResource.uri).toBe('object');
      
      // Test the list function if it exists
      if (typeof greetingResource.uri === 'object' && 'list' in greetingResource.uri) {
        const listResult = await (greetingResource.uri as any).list();
        expect(listResult).toHaveProperty('resources');
        expect(Array.isArray(listResult.resources)).toBe(true);
        expect(listResult.resources.length).toBeGreaterThan(0);
      }
    });

    it('should list default greeting resource', async () => {
      if (typeof greetingResource.uri === 'object' && 'list' in greetingResource.uri) {
        const listResult = await (greetingResource.uri as any).list();
        const resource = listResult.resources[0];
        
        expect(resource.name).toBe('greeting');
        expect(resource.title).toBe('Greeting Resource');
        expect(resource.uri).toBe('greeting://World');
      }
    });
  });

  describe('Greeting Resource Edge Cases', () => {
    it('should handle very long names', async () => {
      const longName = 'A'.repeat(100);
      const uri = new URL(`greeting://${longName}`);
      const result = await greetingResource.handler(uri, { name: longName });
      
      expect(result.contents[0].text).toBe(`Hello, ${longName}!`);
    });

    it('should handle names with numbers', async () => {
      const uri = new URL('greeting://User123');
      const result = await greetingResource.handler(uri, { name: 'User123' });
      
      expect(result.contents[0].text).toBe('Hello, User123!');
    });

    it('should handle names with unicode characters', async () => {
      const uri = new URL('greeting://José');
      const result = await greetingResource.handler(uri, { name: 'José' });
      
      expect(result.contents[0].text).toBe('Hello, José!');
    });
  });
});

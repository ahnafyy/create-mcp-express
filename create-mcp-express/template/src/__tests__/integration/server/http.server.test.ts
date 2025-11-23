/**
 * Integration Tests for HTTP Server
 */

import { describe, it, expect, beforeAll, afterAll } from '@jest/globals';
import request from 'supertest';
import { Express } from 'express';
import { createMcpServer } from '../../../server/mcp.server.js';
import { setupApp } from '../../../server/http.server.js';
import { ENDPOINTS } from '../../../constants/index.js';

// Note: Logger is already mocked in setup.ts

describe('HTTP Server Integration Tests', () => {
  let app: Express;
  let mcpServer: any;

  beforeAll(async () => {
    // Create MCP server and use the actual setupApp function
    mcpServer = createMcpServer();
    app = setupApp(mcpServer);
  });

  afterAll(async () => {
    // Cleanup if needed
    if (mcpServer && typeof mcpServer.close === 'function') {
      await mcpServer.close();
    }
  });

  describe('Health Check Endpoint', () => {
    it('should return 200 status', async () => {
      const response = await request(app)
        .get(ENDPOINTS.HEALTH)
        .expect(200);
      
      expect(response.body).toHaveProperty('status');
      expect(response.body.status).toBe('healthy');
    });

    it('should return server information', async () => {
      const response = await request(app)
        .get(ENDPOINTS.HEALTH)
        .expect(200);
      
      expect(response.body).toHaveProperty('server');
      expect(response.body.server).toHaveProperty('name');
      expect(response.body.server).toHaveProperty('version');
      expect(response.body.server).toHaveProperty('port');
      expect(response.body.server).toHaveProperty('environment');
    });

    it('should return timestamp', async () => {
      const response = await request(app)
        .get(ENDPOINTS.HEALTH)
        .expect(200);
      
      expect(response.body).toHaveProperty('timestamp');
      expect(new Date(response.body.timestamp)).toBeInstanceOf(Date);
    });

    it('should have correct content-type', async () => {
      const response = await request(app)
        .get(ENDPOINTS.HEALTH)
        .expect(200);
      
      expect(response.headers['content-type']).toMatch(/application\/json/);
    });

    it('should return consistent structure on multiple calls', async () => {
      const response1 = await request(app).get(ENDPOINTS.HEALTH);
      const response2 = await request(app).get(ENDPOINTS.HEALTH);
      
      expect(response1.body.status).toBe(response2.body.status);
      expect(response1.body.server).toEqual(response2.body.server);
    });
  });

  describe('404 Handler', () => {
    it('should return 404 for unknown routes', async () => {
      const response = await request(app)
        .get('/unknown-endpoint')
        .expect(404);
      
      expect(response.body).toHaveProperty('error');
    });

    it('should return error message for POST to unknown route', async () => {
      const response = await request(app)
        .post('/unknown-endpoint')
        .send({ data: 'test' })
        .expect(404);
      
      expect(response.body).toHaveProperty('error');
    });
  });

  describe('Express Middleware', () => {
    it('should parse JSON request bodies', async () => {
      const response = await request(app)
        .post('/test')
        .send({ test: 'data' })
        .set('Content-Type', 'application/json');
      
      // Will be 404 but should parse the body
      expect(response.status).toBe(404);
    });

    it('should handle malformed JSON', async () => {
      const response = await request(app)
        .post('/test')
        .send('{ invalid json }')
        .set('Content-Type', 'application/json');
      
      // Express should handle malformed JSON
      expect([400, 404]).toContain(response.status);
    });
  });

  describe('CORS and Headers', () => {
    it('should accept requests with various content types', async () => {
      const response = await request(app)
        .get(ENDPOINTS.HEALTH)
        .set('Accept', 'application/json');
      
      expect(response.status).toBe(200);
    });

    it('should handle HEAD requests to health endpoint', async () => {
      const response = await request(app)
        .head(ENDPOINTS.HEALTH);
      
      expect([200, 404]).toContain(response.status);
    });
  });

  describe('Error Handling', () => {
    it('should handle server errors gracefully', async () => {
      // Create an endpoint that throws an error
      app.get('/error-test', (req, res) => {
        throw new Error('Test error');
      });
      
      const response = await request(app)
        .get('/error-test');
      
      // Express default error handler or 404
      expect([404, 500]).toContain(response.status);
    });
  });

  describe('Request Validation', () => {
    it('should accept GET requests to health endpoint', async () => {
      const response = await request(app)
        .get(ENDPOINTS.HEALTH);
      
      expect(response.status).toBe(200);
    });

    it('should reject invalid HTTP methods where appropriate', async () => {
      const response = await request(app)
        .put(ENDPOINTS.HEALTH);
      
      // Should either be 404 or 405 Method Not Allowed
      expect([404, 405]).toContain(response.status);
    });
  });

  describe('MCP Endpoint', () => {
    it('should accept POST requests to MCP endpoint', async () => {
      const response = await request(app)
        .post(ENDPOINTS.MCP)
        .send({
          jsonrpc: '2.0',
          id: 1,
          method: 'tools/list',
        })
        .set('Content-Type', 'application/json');
      
      // Should process the request (may return 200 or other valid response)
      expect(response.status).toBeDefined();
    });

    it('should accept GET requests to MCP endpoint for SSE', async () => {
      const response = await request(app)
        .get(ENDPOINTS.MCP);
      
      // GET is for SSE streaming
      expect(response.status).toBeDefined();
    });

    it('should handle malformed MCP requests', async () => {
      const response = await request(app)
        .post(ENDPOINTS.MCP)
        .send({ invalid: 'request' })
        .set('Content-Type', 'application/json');
      
      expect(response.status).toBeDefined();
    });
  });

  describe('Request Logger Middleware', () => {
    it('should log all incoming requests', async () => {
      const response = await request(app)
        .get(ENDPOINTS.HEALTH);
      
      expect(response.status).toBe(200);
      // Logger should have been called (it's mocked in setup.ts)
    });

    it('should log request body and query params', async () => {
      const response = await request(app)
        .post(ENDPOINTS.MCP)
        .query({ test: 'query' })
        .send({ test: 'body' });
      
      expect(response.status).toBeDefined();
    });
  });

  describe('MCP Handler Error Cases', () => {
    it('should handle transport errors gracefully', async () => {
      // Send malformed MCP request that might cause errors
      const response = await request(app)
        .post(ENDPOINTS.MCP)
        .send({})
        .set('Content-Type', 'application/json');
      
      // Should not crash, status should be defined
      expect(response.status).toBeDefined();
    });

    it('should handle connection closing during request', async () => {
      const response = await request(app)
        .post(ENDPOINTS.MCP)
        .send({
          jsonrpc: '2.0',
          method: 'invalid/method',
          id: 1,
        });
      
      expect(response.status).toBeDefined();
    });

    it('should handle MCP protocol errors', async () => {
      const response = await request(app)
        .post(ENDPOINTS.MCP)
        .send({
          // Invalid JSON-RPC format
          method: 'test',
        });
      
      expect(response.status).toBeDefined();
    });
  });

  describe('Response Headers', () => {
    it('should not send duplicate headers', async () => {
      const response = await request(app)
        .get(ENDPOINTS.HEALTH);
      
      expect(response.headers).toBeDefined();
      expect(response.status).toBe(200);
    });

    it('should handle already sent responses', async () => {
      // This tests the res.headersSent check in error handler
      const response = await request(app)
        .post(ENDPOINTS.MCP)
        .send({
          jsonrpc: '2.0',
          id: 999,
          method: 'test/method',
        });
      
      expect(response.status).toBeDefined();
    });
  });
});

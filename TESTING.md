# Testing Strategy

This document outlines the comprehensive testing strategy for the MCP (Model Context Protocol) Server project.

## Overview

Our testing approach follows industry best practices with a focus on:
- **Maintainability**: Clear, readable tests that serve as documentation
- **Coverage**: Comprehensive coverage of critical paths and edge cases
- **Speed**: Fast feedback loops for development
- **Reliability**: Deterministic tests that catch real bugs

## Testing Pyramid

```
        /\
       /  \        E2E Tests (Few)
      /    \       - Full integration scenarios
     /------\      
    /        \     Integration Tests (Some)
   /          \    - API endpoints, MCP transport
  /------------\   
 /              \  Unit Tests (Many)
/________________\ - Tools, Resources, Utils, Registry
```

## Test Types

### 1. Unit Tests
**Purpose**: Test individual functions, classes, and modules in isolation.

**Scope**:
- Tool handlers (math operations, data processing)
- Resource handlers (greeting, data generators)
- Registry functions (registration logic)
- Utility functions (logger, config)
- Type validators and schemas

**Best Practices**:
- Mock external dependencies
- Test one thing per test
- Use descriptive test names
- Cover happy path and edge cases
- Test error conditions

**Example**:
```typescript
describe('additionTool', () => {
  it('should add two positive numbers', async () => {
    const result = await additionTool.handler({ a: 2, b: 3 });
    expect(result.structuredContent.result).toBe(5);
  });
});
```

### 2. Integration Tests
**Purpose**: Test multiple components working together.

**Scope**:
- HTTP server endpoints (health, MCP)
- MCP transport layer
- Tool registration with server
- Resource registration with server
- Request/response flows

**Best Practices**:
- Use supertest for HTTP testing
- Mock external services only
- Test real component interactions
- Verify status codes and responses
- Test error handling paths

**Example**:
```typescript
describe('HTTP Server Integration', () => {
  it('should handle tool calls via MCP endpoint', async () => {
    const response = await request(app)
      .post('/mcp')
      .send({ jsonrpc: '2.0', method: 'tools/call', params: { name: 'add', arguments: { a: 5, b: 3 } } });
    expect(response.status).toBe(200);
  });
});
```

### 3. End-to-End Tests
**Purpose**: Test complete user workflows from start to finish.

**Scope**:
- Full server startup and shutdown
- Complete MCP protocol flows
- Multi-step tool interactions
- Resource fetching workflows

**Best Practices**:
- Run against real server instance
- Use minimal mocking
- Test critical user paths only
- Include teardown logic

## Test Organization

```
src/
  __tests__/
    setup.ts                    # Global test setup
    helpers/                    # Test utilities
      mocks.ts                  # Mock factories
      fixtures.ts               # Test data
    unit/
      tools/
        math.tools.test.ts      # Tool unit tests
      resources/
        greeting.resources.test.ts
      registry/
        index.test.ts
      utils/
        logger.test.ts
    integration/
      server/
        http.server.test.ts     # Server integration tests
        mcp.server.test.ts
```

## Coverage Goals

| Category | Target | Why |
|----------|--------|-----|
| **Overall** | 70% | Balance between coverage and practicality |
| **Critical Paths** | 90%+ | Tools, handlers, registration |
| **Utils/Helpers** | 85%+ | Reused across codebase |
| **Config/Types** | 60%+ | Less complex, type-safe |

## Running Tests

### Commands
```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run with coverage
npm run test:coverage

# Run specific test file
npm test -- math.tools.test

# Run integration tests only
npm test -- --testPathPattern=integration
```

## Resources

- [Jest Documentation](https://jestjs.io/docs/getting-started)
- [Testing Best Practices](https://testingjavascript.com/)
- [Supertest Documentation](https://github.com/visionmedia/supertest)
- [Testing TypeScript](https://www.typescriptlang.org/docs/handbook/testing.html)

## Contact


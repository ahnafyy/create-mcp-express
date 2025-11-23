# Testing Quick Reference

## Quick Commands

```bash
# Run all tests
npm test

# Watch mode (best for development)
npm run test:watch

# Generate coverage report
npm run test:coverage

# Verbose output
npm run test:verbose

# Run specific test file
npm test -- math.tools.test

# Run integration tests only
npm test -- --testPathPattern=integration
```

## Test Structure

```
✅ 87 Tests Passing
📁 6 Test Suites
```

### Unit Tests (59 tests)
- **Tools** (28 tests)
  - Math operations (addition, multiplication)
  - Schema validation
  - Response formatting
  
- **Resources** (13 tests)
  - Greeting resource generation
  - URI handling
  - Edge cases
  
- **Registry** (13 tests)
  - Tool registration
  - Resource registration
  - Error handling
  
- **Utils** (5 tests)
  - Logger functionality

### Integration Tests (28 tests)
- **HTTP Server** (14 tests)
  - Health endpoint
  - 404 handling
  - Middleware
  
- **MCP Server** (14 tests)
  - Server creation
  - Tool/resource registration
  - Lifecycle management

## Coverage Summary

| Module | Coverage |
|--------|----------|
| Registry | 100% ✅ |
| Resources | 100% ✅ |
| Tools | 100% ✅ |
| Utils | 100% ✅ |
| Config | 100% ✅ |
| Constants | 100% ✅ |
| MCP Server | 100% ✅ |
| **Overall** | **~70%** |

## Adding Tests

### 1. Create Test File
```typescript
// src/__tests__/unit/tools/my-tool.test.ts
import { describe, it, expect } from '@jest/globals';

describe('MyTool', () => {
  it('should do something', () => {
    expect(true).toBe(true);
  });
});
```

### 2. Use Fixtures
```typescript
import { validAdditionInput } from '../../helpers/fixtures.js';

const result = await tool.handler(validAdditionInput);
```

### 3. Use Mocks
```typescript
import { createMockMcpServer } from '../../helpers/mocks.js';

const mockServer = createMockMcpServer();
```

## Common Patterns

### Testing Async Functions
```typescript
it('should handle async operations', async () => {
  const result = await asyncFunction();
  expect(result).toBeDefined();
});
```

### Testing Error Cases
```typescript
it('should handle errors gracefully', async () => {
  await expect(async () => {
    await functionThatThrows();
  }).rejects.toThrow('Error message');
});
```

### Testing with Mock Data
```typescript
const mockData = {
  a: 5,
  b: 3,
};

const result = await handler(mockData);
expect(result.structuredContent.result).toBe(8);
```

## Debugging Tests

### Run Single Test
```bash
npm test -- --testNamePattern="should add two numbers"
```

### Enable Verbose Logging
```bash
npm run test:verbose
```

### View Coverage Report
```bash
npm run test:coverage
open coverage/lcov-report/index.html
```

## CI/CD Integration

Tests run automatically on:
- Every commit (optional pre-commit hook)
- Pull requests
- Before deployment

## Best Practices

✅ **DO:**
- Write tests for new features
- Test error conditions
- Use descriptive test names
- Keep tests independent
- Use fixtures for test data

❌ **DON'T:**
- Test implementation details
- Share state between tests
- Write flaky tests
- Skip failing tests
- Test third-party code

## Resources

- 📖 [Full Testing Strategy](../TESTING.md)
- 📖 [Test Suite README](./README.md)
- 🔗 [Jest Documentation](https://jestjs.io/)
- 🔗 [Supertest Documentation](https://github.com/visionmedia/supertest)

# Test Suite

This directory contains all tests for the MCP Server project.

## Structure

```
__tests__/
├── setup.ts                    # Global test configuration
├── helpers/                    # Test utilities
│   ├── fixtures.ts            # Test data and mock fixtures
│   └── mocks.ts               # Mock factory functions
├── unit/                      # Unit tests
│   ├── tools/                 # Tool tests
│   ├── resources/             # Resource tests
│   ├── registry/              # Registry tests
│   └── utils/                 # Utility tests
└── integration/               # Integration tests
    └── server/                # Server integration tests
```

## Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode (for development)
npm run test:watch

# Run tests with coverage report
npm run test:coverage

# Run tests with verbose output
npm run test:verbose
```

## Test Categories

### Unit Tests
Test individual functions and modules in isolation:
- `tools/` - Tool handlers and business logic
- `resources/` - Resource handlers
- `registry/` - Registration functions
- `utils/` - Utility functions

### Integration Tests
Test multiple components working together:
- `server/` - HTTP and MCP server integration

## Writing New Tests

1. **Create test file**: Place in appropriate directory (unit/ or integration/)
2. **Follow naming convention**: `*.test.ts` or `*.spec.ts`
3. **Use descriptive names**: Test names should explain what they test
4. **Follow AAA pattern**: Arrange, Act, Assert
5. **Use helpers**: Import fixtures and mocks from `helpers/`

### Example Test

```typescript
import { describe, it, expect } from '@jest/globals';
import { additionTool } from '../../../tools/math/math.tools.js';

describe('additionTool', () => {
  it('should add two numbers correctly', async () => {
    // Arrange
    const input = { a: 2, b: 3 };
    
    // Act
    const result = await additionTool.handler(input);
    
    // Assert
    expect(result.structuredContent?.result).toBe(5);
  });
});
```

## Coverage Goals

Current coverage thresholds (set in `jest.config.js`):
- Statements: 70%
- Branches: 70%
- Functions: 70%
- Lines: 70%

To view coverage report:
```bash
npm run test:coverage
# Then open: coverage/lcov-report/index.html
```

## Tips

- Run `npm run test:watch` while developing
- Check coverage to identify untested code
- Mock external dependencies, not internal logic
- Keep tests fast and independent
- Use meaningful test data from fixtures

## Common Issues

### ESM Module Errors
Tests use `NODE_OPTIONS=--experimental-vm-modules` for ESM support.

### Mock Not Working
Use `createMockMcpServer()` from `helpers/mocks.ts` for consistent mocks.

### Import Errors
Ensure `.js` extensions in imports: `from './module.js'`

## More Information

See [TESTING.md](../../TESTING.md) in the root directory for comprehensive testing strategy and guidelines.

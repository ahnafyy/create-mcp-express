# Repository Structure

This repository serves dual purposes:

1. **Template Repository**: A reference implementation of an MCP Express server
2. **Package Source**: Contains the `create-mcp-express` scaffolding tool

## Directory Layout

```
mcp-poc/
├── src/                          # Template source code (main MCP server)
│   ├── server/                   # HTTP and MCP server implementations
│   ├── tools/                    # MCP tool implementations
│   ├── resources/                # MCP resource implementations
│   ├── registry/                 # Central registry for tools/resources
│   ├── utils/                    # Utility functions
│   ├── types/                    # TypeScript type definitions
│   ├── config/                   # Configuration management
│   ├── constants/                # Application constants
│   └── __tests__/                # Test suite
│
├── create-mcp-express/           # NPM package for scaffolding
│   ├── src/                      # Package source code
│   │   ├── index.ts              # CLI entry point
│   │   └── createProject.ts      # Project scaffolding logic
│   ├── template/                 # Files copied to new projects
│   │   ├── src/                  # Copy of main src/ directory
│   │   ├── package.json          # Template package.json
│   │   ├── tsconfig.json         # Template TypeScript config
│   │   ├── jest.config.js        # Template Jest config
│   │   └── README.md             # Template README
│   ├── package.json              # Package metadata
│   ├── tsconfig.json             # Package TypeScript config
│   ├── README.md                 # Package documentation
│   └── PUBLISHING.md             # Publishing guide
│
├── coverage/                     # Test coverage reports
├── dist/                         # Compiled JavaScript (main project)
├── package.json                  # Main project dependencies
├── tsconfig.json                 # Main project TypeScript config
├── jest.config.js                # Main project Jest config
├── README.md                     # Main project documentation
├── TESTING.md                    # Testing strategy
├── STRUCTURE.md                  # This file
├── CONTRIBUTING.md               # Contribution guidelines
└── .gitignore                    # Git ignore rules
```

## How They Work Together

### Template Development (Main Project)

1. Develop features in the root `src/` directory
2. Write tests in `src/__tests__/`
3. Run `npm run dev` to test locally
4. Run `npm test` to ensure quality

### Syncing Changes to create-mcp-express

When you update the template:

```bash
# Copy source files
rsync -av --exclude 'node_modules' --exclude 'dist' --exclude 'coverage' \
  --exclude '.git' --exclude 'create-mcp-express' --exclude '*.log' \
  src/ create-mcp-express/template/src/

# Copy config files
cp package.json tsconfig.json jest.config.js create-mcp-express/template/
```

### Publishing Updates

1. **Update template**: Make changes in root `src/`
2. **Sync to package**: Copy changes to `create-mcp-express/template/`
3. **Update version**: Bump version in `create-mcp-express/package.json`
4. **Build**: `cd create-mcp-express && npm run build`
5. **Publish**: `npm publish`

## File Flow Diagram

```
┌─────────────────────────────────────────────────────────────┐
│  Repository: mcp-poc (GitHub)                               │
│                                                              │
│  ┌────────────────┐         ┌─────────────────────────┐    │
│  │   src/         │─────────▶ Template Development     │    │
│  │   (Main Code)  │         │ - Add features          │    │
│  │                │         │ - Write tests           │    │
│  └────────────────┘         │ - Run locally           │    │
│         │                   └─────────────────────────┘    │
│         │ rsync/cp                                          │
│         ▼                                                   │
│  ┌────────────────────────────────────┐                    │
│  │  create-mcp-express/               │                    │
│  │  ├── src/         (CLI code)       │                    │
│  │  └── template/    (Copy of src/)   │                    │
│  └────────────────────────────────────┘                    │
│         │                                                   │
│         │ npm publish                                       │
│         ▼                                                   │
└─────────────────────────────────────────────────────────────┘
         │
         │
         ▼
┌─────────────────────────────────────────────────────────────┐
│  NPM Registry                                               │
│  📦 create-mcp-express@1.0.0                                │
└─────────────────────────────────────────────────────────────┘
         │
         │ npx create-mcp-express my-project
         ▼
┌─────────────────────────────────────────────────────────────┐
│  User's New Project: my-project/                            │
│  (Created from template/ directory)                         │
└─────────────────────────────────────────────────────────────┘
```

## Key Design Decisions

### Why Separate Directories?

- **Root `src/`**: Active development and testing of the template
- **`create-mcp-express/template/`**: Frozen snapshot for distribution
- **`create-mcp-express/src/`**: CLI tool logic (scaffolding, prompts, etc.)

### Why Manual Sync?

- Keeps template and package decoupled
- Allows template-specific README/docs
- Enables testing changes before distribution
- Provides control over what gets published

### Alternative Approaches

1. **Monorepo with workspaces**: More complex, but automated
2. **Submodule**: Git complexity
3. **Template-only repo**: Loses reference implementation

## Maintenance Workflow

### Weekly/Regular Updates

1. Develop features in root project
2. Test thoroughly
3. Update documentation
4. Sync to create-mcp-express/template/
5. Bump package version (patch)
6. Publish

### Major Changes

1. Create feature branch
2. Update root project
3. Update create-mcp-express CLI if needed
4. Sync template
5. Bump major/minor version
6. Publish with release notes

## Testing Strategy

### Template Testing (Root)
```bash
npm test              # Run all tests
npm run test:coverage # Check coverage
npm run dev           # Manual testing
```

### Package Testing (create-mcp-express)
```bash
cd create-mcp-express
npm run build         # Compile
npm link              # Test locally
create-mcp-express test-project
```

### Integration Testing
```bash
# Create project from package
npx create-mcp-express integration-test
cd integration-test
npm install
npm test
npm run dev
```

## Version Management

### Root Project (mcp-poc)
- Version managed in root `package.json`
- Used for template development
- Not published to NPM

### Package (create-mcp-express)
- Independent version in `create-mcp-express/package.json`
- Published to NPM
- Follows semantic versioning

## Best Practices

1. **Always test in root before syncing**
2. **Document breaking changes** in both READMEs
3. **Keep template minimal** - users can add more
4. **Update PUBLISHING.md** when process changes
5. **Tag releases** in Git for tracking

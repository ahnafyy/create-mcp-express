#!/bin/bash

# Sync Template Script
# This script syncs the main project files to the create-mcp-express template directory

set -e

echo "🔄 Syncing template files..."

# Get the script directory
SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"
ROOT_DIR="$SCRIPT_DIR"
TEMPLATE_DIR="$ROOT_DIR/create-mcp-express/template"

# Ensure template directory exists
mkdir -p "$TEMPLATE_DIR"

# Sync source files
echo "📁 Syncing source files..."
rsync -av --delete \
  --exclude 'node_modules' \
  --exclude 'dist' \
  --exclude 'coverage' \
  --exclude '.git' \
  --exclude 'create-mcp-express' \
  --exclude '*.log' \
  "$ROOT_DIR/src/" "$TEMPLATE_DIR/src/"

# Copy config files
echo "⚙️  Copying configuration files..."
cp "$ROOT_DIR/package.json" "$TEMPLATE_DIR/"
cp "$ROOT_DIR/tsconfig.json" "$TEMPLATE_DIR/"
cp "$ROOT_DIR/jest.config.js" "$TEMPLATE_DIR/"

# Ensure template-specific files exist
if [ ! -f "$TEMPLATE_DIR/.gitignore" ]; then
  echo "📝 Creating template .gitignore..."
  cat > "$TEMPLATE_DIR/.gitignore" << 'EOF'
node_modules/
dist/
coverage/
*.log
.DS_Store
.env
.env.local
EOF
fi

if [ ! -f "$TEMPLATE_DIR/README.md" ]; then
  echo "📝 Creating template README.md..."
  cat > "$TEMPLATE_DIR/README.md" << 'EOF'
# {{PROJECT_NAME}}

A Model Context Protocol (MCP) server built with Express.js and TypeScript.

## Quick Start

```bash
npm install
npm run dev
```

See the main documentation for more details.
EOF
fi

echo "✅ Template sync complete!"
echo ""
echo "Next steps:"
echo "  1. Review changes in create-mcp-express/template/"
echo "  2. Update version in create-mcp-express/package.json"
echo "  3. Build and test: cd create-mcp-express && npm run build"
echo "  4. Publish: cd create-mcp-express && npm publish"

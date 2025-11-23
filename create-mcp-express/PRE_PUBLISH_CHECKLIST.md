# Pre-Publishing Checklist

Use this checklist before publishing `create-mcp-express` to NPM.

## ☑️ Pre-Flight Checks

### 1. Package Structure
- [ ] `create-mcp-express/package.json` exists and is valid
- [ ] `create-mcp-express/src/index.ts` exists (CLI entry)
- [ ] `create-mcp-express/src/createProject.ts` exists (scaffolding logic)
- [ ] `create-mcp-express/tsconfig.json` exists
- [ ] `create-mcp-express/template/` directory exists with all files

### 2. Template Files
- [ ] `template/src/` contains all source code
- [ ] `template/package.json` exists
- [ ] `template/tsconfig.json` exists
- [ ] `template/jest.config.js` exists
- [ ] `template/.gitignore` exists
- [ ] `template/README.md` exists

### 3. Documentation
- [ ] `create-mcp-express/README.md` is complete
- [ ] `create-mcp-express/QUICKSTART.md` is complete
- [ ] `create-mcp-express/PUBLISHING.md` is complete
- [ ] Root `README.md` mentions both usage methods

### 4. Package Configuration
- [ ] `package.json` has correct name: `create-mcp-express`
- [ ] `package.json` has correct version
- [ ] `package.json` has correct bin entry
- [ ] `package.json` files field includes `["dist", "template"]`
- [ ] `package.json` has all required dependencies

### 5. Build & Test
```bash
cd create-mcp-express

# Install dependencies
npm install

# Build the package
npm run build

# Verify dist/ was created
ls -la dist/

# Check what will be published
npm pack --dry-run
```

Expected output should include:
- `dist/index.js`
- `dist/createProject.js`
- `template/` directory with all files

### 6. Local Testing
```bash
# Link the package
cd create-mcp-express
npm link

# Create a test project
cd /tmp
create-mcp-express test-project

# Expected: Interactive prompts appear
# Enter test values

# Verify project creation
cd test-project
ls -la

# Should see:
# - src/ directory with all files
# - package.json with your test values
# - tsconfig.json
# - jest.config.js
# - .gitignore
# - README.md

# Install and test
npm install
npm test
npm run dev

# Check health endpoint
curl http://localhost:3000/health

# If everything works, clean up
cd ..
rm -rf test-project
npm unlink create-mcp-express -g
```

### 7. NPM Account Setup
- [ ] NPM account exists at npmjs.com
- [ ] Logged in via `npm login`
- [ ] Verified with `npm whoami`

### 8. Version Check
- [ ] Version in `package.json` is correct
- [ ] Version follows semantic versioning
- [ ] Version doesn't conflict with existing published versions

Check existing versions:
```bash
npm view create-mcp-express versions
```

### 9. Final Verification
```bash
cd create-mcp-express

# Verify package contents
npm pack --dry-run | grep -E "(dist|template)"

# Should see:
# dist/index.js
# dist/createProject.js
# template/src/...
# template/package.json
# etc.

# Check file sizes
npm pack
ls -lh *.tgz
tar -tzf create-mcp-express-*.tgz | head -20
rm *.tgz
```

### 10. Security Check
- [ ] No secrets in code or template
- [ ] No hardcoded API keys
- [ ] No sensitive file paths
- [ ] `.gitignore` properly configured

## 🚀 Publishing Commands

Once all checks pass:

```bash
cd create-mcp-express

# Publish to NPM
npm publish

# If you want to publish as public (first time)
npm publish --access public
```

## ✅ Post-Publication Verification

After publishing:

```bash
# Check package on NPM
npm view create-mcp-express

# Test installation
npx create-mcp-express@latest verify-project
cd verify-project
npm install
npm test
npm run dev

# Clean up
cd ..
rm -rf verify-project
```

## 📋 Quick Checklist (Copy/Paste)

```
Pre-Publishing Checklist for create-mcp-express
────────────────────────────────────────────────

Structure:
☐ Package files exist
☐ Template files complete
☐ Documentation complete

Build:
☐ npm install successful
☐ npm run build successful
☐ dist/ created
☐ npm pack --dry-run looks good

Testing:
☐ npm link successful
☐ Test project creates
☐ Test project installs
☐ Test project tests pass
☐ Test project runs

NPM:
☐ Logged in (npm whoami)
☐ Version is correct
☐ No conflicts

Ready to publish!
```

## 🐛 Common Issues

### Issue: Build Fails
```bash
# Check TypeScript errors
cd create-mcp-express
npm run build
# Fix any errors shown
```

### Issue: Template Missing Files
```bash
# Re-sync from root
cd /Users/ahnafprio/appdev/Repos/mcp-poc
npm run sync-template
```

### Issue: npm link Not Working
```bash
# Completely unlink and relink
npm unlink -g create-mcp-express
cd create-mcp-express
npm link
```

### Issue: Wrong Files in Package
Check `package.json` files field:
```json
{
  "files": [
    "dist",
    "template"
  ]
}
```

### Issue: Permission Denied
```bash
# Make bin file executable
chmod +x dist/index.js
```

## 📞 Help

If you encounter issues:
1. Check the TypeScript compilation errors
2. Verify template directory is complete
3. Test locally with `npm link` first
4. Review `npm pack --dry-run` output
5. Check NPM documentation: https://docs.npmjs.com/

## 🎉 Success Indicators

You'll know it worked when:
1. `npm publish` completes without errors
2. Package appears on npmjs.com
3. `npx create-mcp-express test` works globally
4. Created projects install and run successfully
5. All features work as expected


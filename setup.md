# Development Setup

## Initial Setup (for new developers)

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Initialize Husky hooks:**
   ```bash
   npm run prepare
   ```

3. **Build the plugin:**
   ```bash
   npm run build
   ```

## How it works

- **Husky** manages Git hooks that sync with the repository
- **Pre-commit hook** automatically compiles TypeScript before each commit
- **main.js** is tracked in Git (auto-generated but committed)
- All developers get the same pre-commit behavior automatically

## Available Commands

- `npm run build` - Compile TypeScript to JavaScript
- `npm run build:watch` - Watch mode for development
- `npm run clean` - Remove compiled files
- `npm run prepare` - Set up Husky hooks (run once after `npm install`)

## Why this approach?

✅ **Team-wide**: All developers get the same pre-commit behavior  
✅ **Cross-platform**: Works on Windows, macOS, Linux  
✅ **Version controlled**: Hooks are stored in the repository  
✅ **Industry standard**: Husky is the most popular solution  
✅ **Automatic**: No manual setup needed after `npm install`

# Obsidian Language Text Formatter Plugin Makefile

# Variables
TS_SOURCE = main.ts
JS_OUTPUT = main.js
TSC = npx tsc

# Default target
all: build

# Build the plugin by compiling TypeScript to JavaScript
build: $(JS_OUTPUT)

$(JS_OUTPUT): $(TS_SOURCE)
	@echo "Compiling TypeScript to JavaScript..."
	$(TSC) --noEmitOnError false
	@echo "Build complete: $(JS_OUTPUT)"

# Clean build artifacts
clean:
	@echo "Cleaning build artifacts..."
	rm -f $(JS_OUTPUT)
	@echo "Clean complete"

# Install dependencies (if package.json exists)
install:
	@if [ -f package.json ]; then npm install; else echo "No package.json found"; fi

# Development build with watch mode
dev:
	@echo "Starting development build with watch mode..."
	$(TSC) --watch --noEmitOnError false

# Check if TypeScript compiler is available
check-deps:
	@which node > /dev/null || (echo "Node.js is required but not installed" && exit 1)
	@which npm > /dev/null || (echo "npm is required but not installed" && exit 1)
	@npx tsc --version > /dev/null || (echo "TypeScript compiler not found. Run 'npm install -g typescript' or add to package.json" && exit 1)

# Help target
help:
	@echo "Available targets:"
	@echo "  build     - Compile TypeScript to JavaScript (default)"
	@echo "  clean     - Remove build artifacts"
	@echo "  install   - Install dependencies from package.json"
	@echo "  dev       - Start development build with watch mode"
	@echo "  check-deps- Check if required dependencies are available"
	@echo "  help      - Show this help message"

.PHONY: all build clean install dev check-deps help

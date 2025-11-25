# @c4/cli Installation Guide

Professional command-line interface for installing C4 component variants.

## Prerequisites

Configure NPM to access the private @c4 registry:

```bash
# Configure private registry for @c4 scope
npm config set @c4:registry https://artifacts-local.i2cinc.com/repository/dd-npm-private/
npm config set //artifacts-local.i2cinc.com/repository/dd-npm-private/:_authToken NpmToken.945d27da-49a1-34da-99f2-ab9274372824
```

## Installation

### Global Installation (Recommended)
```bash
npm install -g @c4/cli
```

### Local Installation
```bash
npm install --save-dev @c4/cli
```

### Use without Installation
```bash
npx @c4/cli --help
```

## Quick Start

1. **Initialize in your project:**
   ```bash
   cd your-react-project
   c4 init
   ```

2. **Install core dependencies:**
   ```bash
   npm install @c4/reactui react react-dom clsx tailwind-merge
   ```

3. **Browse components:**
   ```bash
   c4 list
   ```

4. **Install components:**
   ```bash
   c4 add button-duplicate
   ```

## Commands

### `c4 init`
Initialize C4 configuration
- Creates `c4.json` configuration file
- Prompts for style preferences
- Sets up import aliases

### `c4 list`
Show all available components
- Categorized display
- Component descriptions
- Installation commands

### `c4 add <component>`
Install a component variant
- Downloads and transforms component code
- Validates dependencies
- Supports flags: `--yes`, `--overwrite`, `--dry-run`

### `c4 search <query>`
Search for components
- Searches names and descriptions
- Shows matching results with install commands

## Requirements

- Node.js 18+
- React project with TypeScript support
- Path aliases configured (`@/components`, `@/lib/utils`)

## More Information

See the complete [Installation Guide](./INSTALLATION_GUIDE.md) for detailed usage examples and troubleshooting.
# Design Tokens Integration in Storybook Manager

## Problem

Storybook has two separate contexts:
1. **Preview Frame** - Where stories are rendered (can easily import CSS/tokens)
2. **Manager Frame** - Sidebar, toolbar, navigation UI (runs in separate context)

The manager frame cannot directly import CSS files from npm packages or use standard CSS imports. This means design tokens from `@c4/design-tokens` were not accessible in the manager UI, forcing manual duplication of CSS variables.

## Solution

We've implemented an **automatic token sync system** that:
1. Copies design tokens from `@c4/design-tokens/dist/tokens.css`
2. Places them in Storybook's static directory as `manager-tokens.css`
3. Loads them via a `<link>` tag in `manager-head.html`
4. Ensures tokens stay in sync with every build

## Architecture

```
@c4/design-tokens
└── dist/tokens.css (source of truth)
          ↓
    [sync script]
          ↓
@c4/reactui/.storybook
├── static/manager-tokens.css (served by Storybook)
├── manager-tokens.css (backup reference)
└── manager-head.html (loads via <link>)
```

## Files Created

### 1. `scripts/sync-tokens-to-storybook.js`
Copies design tokens from the design-tokens package to Storybook's static directory.

**Usage:**
```bash
npm run storybook:sync-tokens
```

### 2. `scripts/watch-tokens-to-storybook.js`
Watches the design tokens file and automatically syncs changes during development.

**Usage:**
```bash
npm run storybook:watch-tokens
```

### 3. `.storybook/static/manager-tokens.css`
Auto-generated file containing all design tokens. **DO NOT EDIT MANUALLY**.
**DO NOT COMMIT TO GIT** - Added to .gitignore, regenerated on every build.

### 4. `.storybook/manager-tokens.css`
Backup copy for reference. **DO NOT EDIT MANUALLY**.
**DO NOT COMMIT TO GIT** - Added to .gitignore, regenerated on every build.

## Usage

### Development

The sync happens automatically when you start Storybook:

```bash
npm run storybook
```

For live token updates during development, run the watch script in a separate terminal:

```bash
npm run storybook:watch-tokens
```

### Build

The sync happens automatically during build:

```bash
npm run storybook:build
```

### Manual Sync

If you need to manually sync tokens:

```bash
npm run storybook:sync-tokens
```

## Manager-Specific Variables

Some variables are specific to the Storybook manager UI and don't exist in the design tokens package. These are defined directly in `manager-head.html`:

- `--sidebar` - Sidebar background color
- `--sidebar-foreground` - Sidebar text color
- `--sidebar-border` - Sidebar border color
- `--custom-background-input-30` - Input background with transparency
- `--custom-border-alt` - Alternative border color
- `--shadow-default-md` - Medium shadow
- `--shadow-default-lg` - Large shadow

These variables have light, dark, and high contrast dark theme variants.

## How It Works

### Token Loading in Manager

`manager-head.html` includes:

```html
<!-- Import design tokens (auto-synced from @c4/design-tokens) -->
<link rel="stylesheet" href="./manager-tokens.css">
```

This works because:
1. Files in `.storybook/static/` are served at the root of Storybook
2. `manager-head.html` can load static files via relative paths
3. The sync script runs before Storybook starts

### Preview Frame

The preview frame (where stories render) already has access to tokens via:

```typescript
// preview.ts
import '../src/index.css'; // Contains token imports
```

## Benefits

✅ **Single Source of Truth** - Tokens always come from `@c4/design-tokens`
✅ **Automatic Updates** - No manual copying of CSS variables
✅ **Type Safety** - Token changes automatically propagate
✅ **Development Workflow** - Watch mode for real-time updates
✅ **Build Integration** - Automatic sync on every build
✅ **Zero Maintenance** - Works seamlessly with token updates

## Updating Tokens

When design tokens are updated:

1. **Build the tokens package:**
   ```bash
   pnpm --filter @c4/design-tokens run build
   ```

2. **Sync to Storybook:**
   ```bash
   cd packages/reactui
   npm run storybook:sync-tokens
   ```

3. **Restart Storybook** (if running)

Or use the watch mode during development for automatic syncing.

## Troubleshooting

### Tokens not showing up

1. Ensure design-tokens is built:
   ```bash
   pnpm --filter @c4/design-tokens run build
   ```

2. Run the sync script:
   ```bash
   npm run storybook:sync-tokens
   ```

3. Check that `manager-tokens.css` exists in `.storybook/static/`

### Variables showing as undefined

1. Check browser DevTools console for CSS loading errors
2. Verify the file path in `manager-head.html` is correct
3. Ensure Storybook's static directory is properly configured in `main.ts`

### Tokens not updating

1. Run the sync script manually: `npm run storybook:sync-tokens`
2. Hard refresh Storybook (Ctrl+Shift+R / Cmd+Shift+R)
3. Clear browser cache

## Migration Notes

### Before
- CSS variables were hardcoded in `manager-head.html`
- Manual updates required when tokens changed
- Potential for drift between tokens and manager UI

### After
- CSS variables automatically synced from `@c4/design-tokens`
- Zero manual maintenance required
- Always in sync with design token updates

## Script Details

### sync-tokens-to-storybook.js

**Features:**
- Validates source file exists
- Adds generated file header with timestamp
- Copies to static directory for Storybook serving
- Creates backup copy for reference
- Reports sync statistics (size, variable count)

**Exit codes:**
- `0` - Success
- `1` - Source file not found or sync error

### watch-tokens-to-storybook.js

**Features:**
- Watches `design-tokens/dist/tokens.css` for changes
- Debounces rapid changes (300ms)
- Runs initial sync on start
- Provides real-time feedback

## Future Enhancements

Potential improvements:

1. **Incremental Sync** - Only sync if tokens actually changed
2. **HMR Integration** - Hot reload manager UI without full refresh
3. **Token Validation** - Verify required tokens exist
4. **Multi-theme Export** - Separate files per theme
5. **Build Cache** - Skip sync if tokens haven't changed

## Why .gitignore?

The generated `manager-tokens.css` files are added to `.gitignore` for good reasons:

### ✅ **It's a Build Artifact**
Like `dist/` or `node_modules/`, it's generated from source and shouldn't be committed.

### ✅ **Works in Production**
```bash
# Production build process:
1. Clone git repo (no manager-tokens.css)
2. Build design-tokens: pnpm --filter @c4/design-tokens run build
3. Build Storybook: pnpm --filter @c4/reactui run storybook:build
   └─ Sync script auto-generates manager-tokens.css ✅
4. Deploy storybook-static/ (includes manager-tokens.css) ✅
```

### ✅ **Always Fresh**
Every build generates tokens from the current design-tokens package, ensuring no stale data.

### ✅ **Single Source of Truth**
The real source is `@c4/design-tokens/dist/tokens.css`. Committing copies would create confusion.

### ✅ **Clean Git History**
Token updates won't create 800-line diffs on every change, keeping code reviews focused.

## Related Files

- `.storybook/manager-head.html` - Manager UI styles and token loading
- `.storybook/preview-head.html` - Preview frame styles
- `.storybook/main.ts` - Storybook configuration
- `src/index.css` - Main stylesheet with token imports

## Support

For issues or questions about the token sync system, contact the design system team or file an issue in the repository.

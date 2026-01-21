---
"demo": patch
"@c4/storybook": patch
"@c4/design-tokens": patch
"@c4/component-variants": patch
"@c4/internal": patch
"@c4/shad-icons": patch
---

Update React dependencies and standardize versions across monorepo

### apps/demo
- Update React from 19.0.0 to 19.2.1 for improved performance and bug fixes
- Update Next.js from 15.4.7 to 15.5.9 with latest features and improvements
- Optimize dependency versions across the monorepo for better compatibility

### apps/storybook
- Standardize React version to 19.2.1 across all packages
- Downgrade Next.js from 16.1.1 to 15.5.9 for better stability and compatibility with monorepo
- Align dependency versions for consistent behavior across development environments

### packages/design-tokens
- Update React dependencies from 19.2.0 to 19.2.1 for latest bug fixes and improvements
- Maintain consistency with monorepo-wide dependency versions

### packages/component-variants
- Update peer dependency requirements to React >=19.0.0 for better version flexibility
- Ensure compatibility with latest React 19.x releases
- Align with monorepo-wide dependency standardization

### packages/internal
- Update peer dependency requirements from "^18.0.0 || ^19.0.0" to ">=19.0.0"
- Simplify React version requirements while maintaining compatibility
- Standardize dependency management across the monorepo

### packages/shad-icons
- Update peer dependency requirements from ">=18" to ">=19.0.0" for React and React DOM
- Clarify minimum supported React version alignment with React 19
- Improve dependency version specification for better package management

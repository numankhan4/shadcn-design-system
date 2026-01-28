# @c4/internal

## 1.0.1

### Patch Changes

- b9a47fa: Update React dependencies and standardize versions across monorepo

  ### apps/demo

  - Update React from 19.0.0 to 19.2.1 for improved performance and bug fixes
  - Update Next.js from 15.4.7 to 15.5.9 with latest features and improvements
  - Optimize dependency versions across the monorepo for better compatibility
  - Security and performance fixes

  ### apps/storybook

  - Standardize React version to 19.2.1 across all packages
  - Downgrade Next.js from 16.1.1 to 15.5.9 for better stability and compatibility with monorepo
  - Align dependency versions for consistent behavior across development environments
  - Security and performance fixes

  ### packages/design-tokens

  - Update React dependencies from 19.2.0 to 19.2.1 for latest bug fixes and improvements
  - Maintain consistency with monorepo-wide dependency versions
  - Security and performance fixes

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
  - Security and performance fixes

## 1.0.0

### Patch Changes

- Updated dependencies [ef5ec16]
- Updated dependencies [13ab38e]
- Updated dependencies [642d1ab]
- Updated dependencies [5d7974b]
  - @c4/reactui@1.2.0
  - @c4/shad-icons@2.0.0
  - @c4/design-tokens@1.2.0

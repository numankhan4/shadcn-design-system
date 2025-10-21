# Icons Package — Architecture Update

This document outlines a proposed major architecture update for the `icons` package in the design system monorepo. It includes goals, high-level changes, migration strategies, and a rollout plan.

## Goals

- Standardize the icon component API across frameworks (React, Web components, etc.).
- Improve tree-shaking and bundle size by enabling better ESM entry points and per-icon imports.
- Introduce a versioned migration path for breaking API changes.
- Provide tooling to generate optimized React components and maintainability scripts.

## High-Level Changes

1. Move to a single source-of-truth SVG directory with metadata used to generate outputs.
2. Generate multiple targets from the single source: React components (TSX), ESM/ CJS packages, CSS sprite, and raw SVG assets.
3. Add a `react` entry that exports per-icon files for improved tree shaking, and a top-level `index` for convenience.
4. Introduce a new internal loader/util (`IconBase`) that manages size, color, accessibility attributes, and classNames.
5. Version the icon component API and maintain a `legacy/` folder for backwards-compatible components.

## Migration Plan

- Phase 1: Add architecture docs and scaffolding (this change).
- Phase 2: Implement code generation improvements and update build scripts (e.g., `scripts/generate-react-components.js`).
- Phase 3: Create `IconBase` component and refactor generated components to use it.
- Phase 4: Update exports in `package.json` to include ESM subpath exports and ensure bundlers pick optimal files.
- Phase 5: Publish alpha releases and coordinate with downstream packages (`reactui`) to adopt the new API gradually.

## Backward Compatibility

- Keep `custom-icons/` and `iconsax/` structures intact but update generators to read from them.
- Provide a `legacy` export mapping in `package.json` to point to old components for a transition period.

## Build & Tooling

- Update `scripts/generate-react-components.js` to emit named exports and use `IconBase`.
- Add tests to validate generated component shape and runtime behavior.
- Ensure storybook and icon explorer still work by adding compatibility layers.

## Migration Checklist

- [ ] Update generators to use single source svg + metadata.
- [ ] Implement `IconBase` and update generated components.
- [ ] Add package exports (ESM, CJS, types) with per-icon exports.
- [ ] Update dependent packages to use new API.
- [ ] Publish alpha and monitor downstream issues.

## Notes & Risks

- Major version bump may be required due to breaking API changes.
- Downstream consumers (especially those importing aggregated bundles) may need to update imports.
- Build and test automation must be updated to account for generation steps.

## Next Steps

- Discuss the `IconBase` API shape and finalize metadata for SVGs (size, viewBox, default width/height, props).
- Implement generator changes and run integration tests with `reactui`.

---
This file is an initial architecture note; further details will be added during implementation.
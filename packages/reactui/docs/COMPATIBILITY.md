# Compatibility Registry

This file lists all DSM components, their ShadCN UI base, and SSR compatibility status.

- Only SSR-compatible components are included by default.
- If a component is customized, ensure it remains SSR-friendly. See the check script in package.json.

| Component         | ShadCN Base     | SSR Compatible | Notes |
|-------------------|----------------|----------------|-------|
| Button            | button         | Yes            |       |
| ...               | ...            | ...            | ...   |

## How to check SSR compatibility

- Run `pnpm check:ssr` from the monorepo root.
- The script will analyze DSM components for SSR support.
- Update this file if you add or remove components.

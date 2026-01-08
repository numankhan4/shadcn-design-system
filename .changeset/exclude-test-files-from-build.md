---
"@c4/reactui": patch
"@c4/component-variants": patch
---

Build improvements: Exclude test files from package distribution

- Test files (*.test.ts, *.test.tsx, *.spec.ts, *.spec.tsx) are now excluded from the compiled output
- Reduces package size by removing development-only files
- No breaking changes or API modifications
- Consumers no longer receive unnecessary test files in node_modules

---
"@c4/shad-icons": patch
---

Fix module resolution error by removing invalid lucide-react/dynamic import

- Removed non-existent `lucide-react/dynamic` import that caused "Module not found" errors in published package
- Implemented proper dynamic icon loading using React.lazy() and standard lucide-react imports
- Added kebab-case to PascalCase conversion for icon names (e.g., "arrow-right" → "ArrowRight")
- Added fallback to CircleHelp icon when requested icon is not found
- Fixed ref forwarding in DynamicLazyIcon component
- Improved error handling with helpful console warnings for debugging

---
"@c4/shad-icons": major
---

Add 1511 new Lucide icons to shad-icons library

- Expanded icon library with 1511 additional Lucide icons
- Enhanced icon coverage for comprehensive design system support
- All new icons follow consistent naming conventions and export patterns

Add new ShadIconComponent for dynamic icon rendering

- Added `ShadIconComponent` that supports both custom SVG icons from JSON and fallback to lucide-react DynamicIcon
- Component checks `lucide-icons-data.json` first for custom icon paths
- Falls back to lucide-react's DynamicIcon when icon not found in JSON
- Supports all LucideProps including size, color, strokeWidth, and absoluteStrokeWidth
- Properly typed with TypeScript and uses forwardRef for ref support

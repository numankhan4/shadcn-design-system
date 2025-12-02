---
"@c4/reactui": minor
---

feat(rating): introduce accessible Rating component (star & sentiment modes)

Adds new `Rating` and `RatingItem` components providing:
- Star (cumulative, fractional display) & Sentiment (single-select) modes
- Full keyboard support: Arrow keys, Home/End, Space/Enter (select), Delete/Backspace (clear in star mode)
- Hover preview (fractional display when hovering in star mode)
- Custom shapes via `shape` prop or child `RatingItem shape={Icon}`
- Tooltip integration example (wrapping items with `TooltipTrigger asChild`)
- Enhanced sentiment mode with `isShapedItem`, `selectedClassName`, and `itemPadding` props for visual feedback
- Comprehensive Storybook: playground, sizes, editable, custom shape, controlled, accessibility, sentiment icons, sentiment icons with tooltips

No breaking changes; existing exports unaffected.

**New Props:**
- `isShapedItem`: Boolean to enable padding and selected state visual feedback for sentiment items
- `selectedClassName`: Custom className for selected sentiment item (defaults to "bg-accent rounded-lg")
- `itemPadding`: Custom padding class for rating items (defaults to "p-2")
- `shapeClassEmpty`: Custom className for empty/unselected shape icons
- `shapeClassFilled`: Custom className for filled/selected shape icons

Keyboard: Arrows/Home/End navigate; Space/Enter select; Delete clears (star mode). Uses radiogroup semantics when editable.

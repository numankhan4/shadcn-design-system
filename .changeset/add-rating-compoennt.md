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

### Minimal Usage
```tsx
// Star mode
<Rating value={3.5} editable onChange={setValue} label="Rating" showValue />

// Sentiment mode
<Rating value={mood} editable mode="sentiment" onChange={setMood} label="Sentiment">
    <RatingItem shape={Annoyed} />
    <RatingItem shape={Meh} />
    <RatingItem shape={Frown} />
    <RatingItem shape={Laugh} />
    <RatingItem shape={Smile} />
</Rating>

// Sentiment mode with enhanced visual feedback
<Rating 
  value={mood} 
  editable 
  mode="sentiment" 
  onChange={setMood}
  isShapedItem // Enables padding and selected state styling
  selectedClassName="bg-accent rounded-lg" // Custom selected item style (optional)
  itemPadding="p-2" // Custom padding for items (optional, defaults to p-2)
>
    <RatingItem shape={Angry} />
    <RatingItem shape={Frown} />
    <RatingItem shape={Meh} />
    <RatingItem shape={Smile} />
</Rating>
```

**New Props:**
- `isShapedItem`: Boolean to enable padding and selected state visual feedback for sentiment items
- `selectedClassName`: Custom className for selected sentiment item (defaults to "bg-accent rounded-lg")
- `itemPadding`: Custom padding class for rating items (defaults to "p-2")
- `shapeClassEmpty`: Custom className for empty/unselected shape icons
- `shapeClassFilled`: Custom className for filled/selected shape icons

Keyboard: Arrows/Home/End navigate; Space/Enter select; Delete clears (star mode). Uses radiogroup semantics when editable.

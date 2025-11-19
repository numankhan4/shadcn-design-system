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
```

Keyboard: Arrows/Home/End navigate; Space/Enter select; Delete clears (star mode). Uses radiogroup semantics when editable.

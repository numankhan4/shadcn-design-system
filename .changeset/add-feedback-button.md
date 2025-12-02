---
"@c4/reactui": minor
---

Add FeedbackButton component story with enhanced sentiment rating

- Added FeedbackButton story demonstrating feedback collection with sentiment emoji ratings
- Utilizes Rating component in sentiment mode with custom emoji shapes (Angry, Frown, Meh, Smile)
- Implemented popover-based feedback widget combining textarea and rating interaction
- Features `isShapedItem` prop for enhanced visual feedback with padding and selected state styling
- Supports `selectedClassName` and `itemPadding` props for customizing selected item appearance
- Includes customizable color classes via `shapeClassFilled` and `shapeClassEmpty`

**New Props:**
- `isShapedItem`: Boolean to enable padding and selected state visual feedback for sentiment items
- `selectedClassName`: Custom className for selected sentiment item (defaults to "bg-accent rounded-lg")
- `itemPadding`: Custom padding class for rating items (defaults to "p-2")

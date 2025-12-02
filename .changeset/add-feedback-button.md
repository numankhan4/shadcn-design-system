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

Example usage:

```tsx
import { Button, Textarea, Rating, RatingItem, Popover, PopoverContent, PopoverTrigger } from "@c4/reactui";
import { Smile, Frown, Meh, Angry } from "@c4/shad-icons";

function FeedbackWidget() {
  const [isOpen, setIsOpen] = React.useState(false);
  const [rating, setRating] = React.useState<number | null>(null);
  const [feedback, setFeedback] = React.useState("");

  const handleSubmit = () => {
    console.log("Feedback submitted:", { rating, feedback });
    setIsOpen(false);
  };

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <Button variant="outline">Feedback</Button>
      </PopoverTrigger>
      <PopoverContent className="min-w-[352px] p-0 rounded-lg">
        <div className="flex flex-col items-start">
          <div className="p-4 w-full">
            <Textarea 
              onChange={(e) => setFeedback(e.target.value)} 
              className="w-full h-32" 
              placeholder="Your feedback..." 
            />
          </div>
          <div className="flex justify-between rounded-b-lg w-full items-center border-t px-4 py-3 bg-muted">
            <Rating
              className="flex gap-5"
              value={rating ?? 0}
              editable
              mode="sentiment"
              shapeClassFilled="text-muted-foreground/30 fill-muted-foreground/30"
              shapeClassEmpty="text-muted-foreground"
              onChange={(value) => setRating(value)}
              isShapedItem // Enables padding and selected state styling
              selectedClassName="bg-accent rounded-lg" // Custom selected item style (optional)
              itemPadding="p-2" // Custom padding for items (optional, defaults to p-2)
            >
              <RatingItem shape={Angry} />
              <RatingItem shape={Frown} />
              <RatingItem shape={Meh} />
              <RatingItem shape={Smile} />
            </Rating>
            <Button size="sm" onClick={handleSubmit}>Send</Button>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}
```

**New Props:**
- `isShapedItem`: Boolean to enable padding and selected state visual feedback for sentiment items
- `selectedClassName`: Custom className for selected sentiment item (defaults to "bg-accent rounded-lg")
- `itemPadding`: Custom padding class for rating items (defaults to "p-2")

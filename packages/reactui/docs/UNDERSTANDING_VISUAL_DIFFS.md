# Understanding Visual Test Differences

## 🎯 What You're Seeing

When a visual test fails, you see **blurred areas** and **colored highlights**. This is correct!

---

## 📊 The 3 Output Images

When a test fails, you get 3 images:

### 1. **Diff Image** (With Highlights)
```
__snapshots__/__diff_output__/story-name-diff.png
```

**What it shows:**
- 🟡 **Yellow/Red areas** = Changed pixels (the differences!)
- 😶‍🌫️ **Blurred/Faded areas** = Unchanged parts (ignored for clarity)
- ➕ **Yellow lines/boxes** = Added content
- ➖ **Red lines/boxes** = Removed content

**Example of what you might see:**
- Yellow highlight around button = Padding increased
- Red text = Font changed
- Yellow border = Border width changed

### 2. **New Image** (Current State)
```
__snapshots__/__diff_output__/story-name-new.png
```

**What it shows:**
- The **current render** of your component
- How it looks **right now** with your changes
- Crystal clear (not blurred)

### 3. **Baseline Image** (Expected State)
```
__snapshots__/story-name.png
```

**What it shows:**
- The **original snapshot** (what you committed)
- What the component **should** look like
- The "source of truth"

---

## 🔍 How to Analyze Differences

### Method 1: Manual Side-by-Side (Best for Details)

**Open both images in VS Code:**

1. **Baseline** (expected):
   ```
   __snapshots__/stories-components-basic-button--default.png
   ```

2. **New version** (current):
   ```
   __snapshots__/__diff_output__/stories-components-basic-button--default-new.png
   ```

3. **Toggle between tabs** to see differences clearly

**What to look for:**
- ✅ Font rendering differences
- ✅ Spacing/padding changes
- ✅ Color variations
- ✅ Border changes
- ✅ Shadow differences
- ✅ Size changes

---

### Method 2: Use Diff Viewer

**VS Code Extensions:**

1. **Image Preview** (by Kiss Tamás)
   - Right-click image → "Image Preview: Show"
   - Zoom, pan, measure pixels

2. **Image Diff** (by vivaxy)
   - Right-click baseline → "Compare with..."
   - Select new image
   - See slider comparison

**Install:**
```bash
code --install-extension kisstkondoros.vscode-gutter-preview
code --install-extension vivaxy.vscode-image-diff
```

---

### Method 3: Online Image Diff Tool

1. Go to: **https://www.diffchecker.com/image-diff/**
2. Upload **baseline image** (left side)
3. Upload **new image** (right side)
4. View:
   - Side-by-side comparison
   - Slider overlay
   - Pixel-by-pixel differences

---

## 🎨 Improved Diff Configuration

I just updated `.storybook/test-runner.ts` with better settings:

```typescript
{
  diffDirection: 'horizontal',      // Side-by-side layout
  blur: 0.5,                        // Less blur on unchanged areas
  comparisonMethod: 'pixelmatch',   // More precise comparison
}
```

**Next time you run tests**, diffs will be clearer!

---

## 💡 What Different Changes Look Like

### Padding Changed
```
🟡 Yellow box around element
   = Element got bigger (more padding)

🔴 Red box inside element
   = Element got smaller (less padding)
```

### Text Changed
```
🔴 Red text overlay
   = Old text

🟡 Yellow text overlay
   = New text
```

### Color Changed
```
🟡 Yellow highlight on entire area
   = Color shifted slightly
```

### Position Changed
```
🔴 Red ghost image in old position
🟡 Yellow ghost image in new position
```

---

## 📋 Example: Analyzing Your Button Diff

**What you saw:**
- Blurred text ✅ (unchanged parts de-emphasized)
- Yellow line ✅ (padding increased)

**How to verify the exact change:**

### Step 1: Open the new image
```bash
start __snapshots__/__diff_output__/stories-components-basic-button--default-new.png
```

### Step 2: Open the baseline
```bash
start __snapshots__/stories-components-basic-button--default.png
```

### Step 3: Compare them side-by-side

**Look for:**
- Button size (width x height)
- Text position
- Border thickness
- Shadow size

### Step 4: Measure if needed

Use browser DevTools or image editor:
```
Old: padding: 8px 16px
New: padding: 12px 20px
     ↑ 4px   ↑ 4px  increase
```

---

## 🔧 Tips for Better Diff Analysis

### 1. **Zoom In**
- Right-click image in VS Code
- Select "Image Preview"
- Zoom to 200-400% to see pixel differences

### 2. **Check Console Output**
The test output tells you the percentage difference:

```
Expected image to match snapshot.
Mismatch: 2.34% (of 921,600 pixels)
          ↑ This tells you how much changed
```

- **< 1%** = Minor change (single border, small spacing)
- **1-5%** = Moderate change (padding, font size)
- **> 5%** = Major change (layout, colors, structure)

### 3. **Use Git Diff on Snapshots**
```bash
git diff __snapshots__/*.png
```

Shows which snapshots changed in your commit.

### 4. **Test Individual Components**
```bash
# Test only Button stories
pnpm test:visual -- --testNamePattern="Button"
```

Faster iteration when debugging specific issues.

---

## 🎯 Decision Workflow

After seeing the diff:

```
1. Open diff image
   ↓
2. Is the yellow/red highlight expected?
   ↓
   ├─ YES → Intentional change
   │   ↓
   │   Run: pnpm test:visual:update
   │   ↓
   │   Commit new baselines
   │
   └─ NO → Bug/unexpected change
       ↓
       Fix the component
       ↓
       Run: pnpm test:visual again
       ↓
       Should pass now ✅
```

---

## 📊 What Each Diff Type Means

### Visual Diff (Overlay)
- **Pros:** Quick visual of changed areas
- **Cons:** Can be hard to see details
- **Best for:** Quick scanning

### Side-by-Side
- **Pros:** See exact before/after
- **Cons:** Need to toggle between images
- **Best for:** Detailed analysis

### Slider Comparison
- **Pros:** Interactive comparison
- **Cons:** Need online tool
- **Best for:** Presentations, team review

---

## 🚀 Recommended Workflow

### For Quick Changes
1. Look at diff image (yellow = changes)
2. If expected → Update baseline
3. If unexpected → Fix component

### For Detailed Analysis
1. Open baseline + new image side-by-side
2. Compare pixel-by-pixel
3. Measure changes if needed
4. Document what changed

### For Team Review
1. Upload to diffchecker.com
2. Share link with team
3. Use slider to show differences
4. Get approval before updating baseline

---

## 🎨 Visual Diff Legend

| Color | Meaning |
|-------|---------|
| 🟡 **Yellow** | Added pixels / New content / Increased size |
| 🔴 **Red** | Removed pixels / Old content / Decreased size |
| 😶‍🌫️ **Blurred** | Unchanged areas (de-emphasized) |
| ⚪ **Clear/Sharp** | Changed areas (highlighted) |

---

## 🐛 Common Diff Patterns

### Pattern: Yellow Rectangle Around Element
**Means:** Element grew larger (padding/margin increased)

### Pattern: Red Inside Element
**Means:** Element shrunk (padding/margin decreased)

### Pattern: Yellow + Red Text
**Means:** Text content or font changed

### Pattern: Slight Yellow Tint Everywhere
**Means:** Color shift (e.g., #333 → #444)

### Pattern: Yellow Edges Only
**Means:** Border or outline changed

---

## ✅ Summary

**What you're seeing is correct!**

- Blurred areas = Unchanged (good)
- Yellow highlights = Changed areas (review these)

**To see exact changes:**
1. Open `__diff_output__/story-name-new.png` (current)
2. Open `__snapshots__/story-name.png` (baseline)
3. Compare side-by-side

**Better visualization:**
```bash
# Install VS Code image diff extension
code --install-extension vivaxy.vscode-image-diff

# Then right-click baseline → Compare with → new image
```

---

**Questions about a specific diff?** Share the image and I can help analyze it!

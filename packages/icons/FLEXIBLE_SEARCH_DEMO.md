# Flexible Search Feature Demo

The icon explorer now supports flexible search that allows users to find icons using various naming conventions and formats.

## Supported Search Formats

The search function automatically normalizes and matches different naming conventions:

### Example: Searching for "video horizontal" icon

All of these search terms will find the same icon:

1. **Lowercase with spaces**: `video horizontal`
2. **Hyphenated**: `video-horizontal` 
3. **Underscore separated**: `video_horizontal`
4. **PascalCase**: `VideoHorizontal`
5. **camelCase**: `videoHorizontal`
6. **Mixed case with hyphens**: `Video-Horizontal`
7. **Mixed case with spaces**: `Video Horizontal`
8. **All lowercase no separators**: `videohorizontal`

### How it works

The search function:
1. **Normalizes input**: Removes separators and converts to lowercase
2. **Creates variations**: Generates multiple format variations of each icon name
3. **Flexible matching**: Matches against all variations using contains/includes logic
4. **Tag support**: Also searches through icon tags with the same flexibility
5. **Original name support**: Searches original Iconsax names if different from display names

### Implementation Details

```javascript
// Flexible search function that normalizes text
function normalizeSearchText(text) {
  return text
    .toLowerCase()
    .replace(/[-_\s]+/g, '') // Remove spaces, hyphens, underscores
    .replace(/([a-z])([A-Z])/g, '$1$2'); // Handle camelCase
}

// Creates multiple search variations for each icon
function createSearchVariations(iconName) {
  // Returns: original, normalized, spaced, hyphenated, 
  // underscored, PascalCase, camelCase variations
}
```

### Testing the Feature

1. Open the icon explorer: `pnpm run serve`
2. Try searching for any icon using different formats
3. Notice how all formats return the same results

#### Common Test Cases:

- **Arrow icons**: `arrow up`, `arrow-up`, `ArrowUp`, `arrowUp`
- **User icons**: `user add`, `user-add`, `UserAdd`, `userAdd`
- **Archive icons**: `archive minus`, `archive_minus`, `ArchiveMinus`

### Benefits

1. **User-friendly**: Users can search using their preferred naming convention
2. **IDE-friendly**: Works with auto-completion and IntelliSense suggestions
3. **Framework-agnostic**: Supports React (PascalCase), Vue (kebab-case), etc.
4. **Typo-tolerant**: Partial matches still work due to contains logic
5. **Consistent results**: Same icon found regardless of input format

### Performance

- All variations are pre-computed for efficient searching
- Uses Set data structure to avoid duplicate variations
- Optimized for real-time search with debouncing
- Memory-efficient variation caching

This enhancement makes the icon library much more accessible and user-friendly for developers using different coding conventions and frameworks.
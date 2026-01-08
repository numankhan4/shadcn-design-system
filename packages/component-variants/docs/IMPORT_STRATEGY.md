# Import Path Strategy for Component Variants

## Problem
When distributing component variants, we need different import paths for:
1. **Development** (Storybook demos)
2. **Distribution** (Published components)
3. **Installation** (Consumer projects)

## Solution Architecture

### 1. **Distribution Components** (packages/component-variants/components/)
```tsx
// Source components use standard aliases
import { Alert, AlertTitle, AlertDescription } from '@c4/reactui';
import { cn } from '@/lib/utils';
```

### 2. **CLI Transform Engine** (packages/cli/src/utils/transform.ts)
```typescript
export function transformImports(content: string, config: Config): string {
  let transformedContent = content;
  
  // Keep @c4/reactui as-is (peer dependency)
  
  // Transform @/lib/utils -> user's utils alias
  transformedContent = transformedContent.replace(
    /@\/lib\/utils/g,
    config.aliases.utils // e.g., '@/lib/utils'
  );
  
  return transformedContent;
}
```

### 3. **Consumer Installation Result**
When a user runs `npx @c4/cli add alert-with-avatar`, they get:

```tsx
// Installed component with transformed imports
import { Alert, AlertTitle, AlertDescription } from '@c4/reactui';
import { cn } from '@/lib/utils'; // ← Respects their project aliases
```

### 4. **Storybook Development** (packages/reactui/src/stories/Components/Variants/)
```tsx
// Local demo components use relative paths
import { Alert, AlertTitle, AlertDescription } from '../../../../../components/ui/alert';
import { cn } from '../../../../../utils/cn';
```

## Import Flow Examples

### Example 1: Standard Next.js Project
**User's aliases (components.json):**
```json
{
  "aliases": {
    "utils": "@/lib/utils"
  }
}
```

**Installed component:**
```tsx
import { Alert, AlertTitle, AlertDescription } from '@c4/reactui';
import { cn } from '@/lib/utils'; // ✅ Matches user's config
```

### Example 2: Custom Project Structure
**User's aliases:**
```json
{
  "aliases": {
    "utils": "@/utils/cn"
  }
}
```

**Installed component:**
```tsx
import { Alert, AlertTitle, AlertDescription } from '@c4/reactui';
import { cn } from '@/utils/cn'; // ✅ Matches user's config
```

## Benefits

✅ **Flexible**: Works with any project structure
✅ **Standard**: Uses shadcn/ui conventions  
✅ **Compatible**: Respects user's existing aliases
✅ **Maintainable**: Clear separation of concerns

## File Structure

```
packages/
├── component-variants/           # Distribution source
│   └── components/
│       └── alert/
│           └── alert-with-avatar.tsx  # @c4/reactui + @/lib/utils
├── cli/                         # Transform engine
│   └── src/utils/transform.ts   # Import rewriting logic
└── reactui/                     # Development demos
    └── src/stories/Components/Variants/
        └── alert/variants/
            └── alert-with-avatar.tsx  # ../../../../../ paths
```

This architecture ensures that:
- **Distribution components** use standard, transformable imports
- **Demo components** work in Storybook with relative paths
- **Installed components** respect the user's project configuration
- **CLI transforms** imports automatically during installation
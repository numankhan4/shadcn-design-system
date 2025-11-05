---
"@c4/reactui": minor
"@c4/design-tokens": minor
---

### 📱 Added Advanced PhoneNumberInput Component

Introduced a fully enhanced **PhoneNumberInput** built on top of `react-phone-number-input`, featuring:

- 🌍 **Custom Country Selector (Popover + Search)**
    - Uses `Command`, `Popover`, and `ScrollArea` for searchable country selection.
    - Supports both **SVG and Unicode flags**.
    - Dynamically matches width with parent container using `ResizeObserver`.
    - Debounced search with automatic scroll reset.

- 🎨 **Unified Input Design**
    - Integrated with `InputEX` for consistent visual styling.
    - Error and validation states styled via design tokens.

- ⚠️ **Validation & Error Handling**
    - Inline error display with icon and messages.
    - Detects invalid numbers using `isValidPhoneNumber`.

- ⚙️ **Performance Optimizations**
    - Memoized country list and handlers (`useMemo`, `useCallback`).
    - Cleanup for observers and timeouts to prevent memory leaks.
    - `React.memo` used for country options and flags.

- 🧩 **New Components**
    - `CountrySelect` — Custom searchable selector.
    - `CountrySelectOption` — Optimized country list item.
    - `Flag` — Renders Unicode or SVG flags.
    - `CustomPhoneInput` — Styled controlled input wrapper.

- ✅ **Developer Experience**
    - Strong TypeScript support (`E164Number`, `CountryCode`, `Labels`).
    - Explicit `displayName` on all subcomponents.
    - Compatible with form validation systems and UI design tokens.

**Result:** A modular, accessible, and highly performant phone input component ready for production use across `@c4/reactui` and design-tokens–linked packages.

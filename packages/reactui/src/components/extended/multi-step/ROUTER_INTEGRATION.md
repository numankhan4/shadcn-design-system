# MultiStep Router Integration Guide

## Overview

The `MultiStepRouter` component enables seamless integration between multi-step forms and routing libraries like Next.js App Router, Next.js Pages Router, or React Router.

## Features

✅ **URL Synchronization** - Each step corresponds to a unique route  
✅ **Browser Navigation** - Back/forward buttons work correctly  
✅ **Deep Linking** - Users can bookmark or share specific steps  
✅ **Framework Agnostic** - Works with Next.js, React Router, or custom routing  
✅ **Backward Navigation Fix** - Active state correctly resets when going back

---

## Installation

The component is already included in the multi-step package:

```tsx
import { MultiStepRouter } from "@c4/reactui"
```

---

## Usage Examples

### Next.js App Router (Recommended)

```tsx
// app/onboarding/layout.tsx
"use client"

import { useRouter, usePathname } from "next/navigation"
import {
  MultiStepRouter,
  MultiStepList,
  MultiStepItem,
  MultiStepPanels,
  MultiStepPanel,
  MultiStepFooter,
} from "@c4/reactui"

export default function OnboardingLayout({ children }) {
  const router = useRouter()
  const pathname = usePathname()

  return (
    <MultiStepRouter
      totalSteps={4}
      routes={["/account", "/profile", "/verification", "/complete"]}
      basePath="/onboarding"
      getCurrentRoute={() => pathname}
      navigateToRoute={(route) => router.push(route)}
    >
      <MultiStepList>
        <MultiStepItem step={0} label="Account" />
        <MultiStepItem step={1} label="Profile" />
        <MultiStepItem step={2} label="Verification" />
        <MultiStepItem step={3} label="Complete" />
      </MultiStepList>

      <MultiStepPanels>
        <MultiStepPanel step={0}>{children}</MultiStepPanel>
        <MultiStepPanel step={1}>{children}</MultiStepPanel>
        <MultiStepPanel step={2}>{children}</MultiStepPanel>
        <MultiStepPanel step={3}>{children}</MultiStepPanel>
      </MultiStepPanels>

      <MultiStepFooter />
    </MultiStepRouter>
  )
}
```

Create route files:
```
app/
  onboarding/
    layout.tsx          # Contains MultiStepRouter
    account/
      page.tsx          # Step 1 content
    profile/
      page.tsx          # Step 2 content
    verification/
      page.tsx          # Step 3 content
    complete/
      page.tsx          # Step 4 content
```

---

### Next.js Pages Router

```tsx
// pages/onboarding/[step].tsx
import { useRouter } from "next/router"
import { MultiStepRouter } from "@c4/reactui"

export default function OnboardingPage() {
  const router = useRouter()
  
  return (
    <MultiStepRouter
      totalSteps={3}
      routes={["/step-1", "/step-2", "/step-3"]}
      basePath="/onboarding"
      getCurrentRoute={() => router.asPath}
      navigateToRoute={(route) => router.push(route)}
    >
      {/* Your step content */}
    </MultiStepRouter>
  )
}
```

---

### React Router v6

```tsx
import { useNavigate, useLocation } from "react-router-dom"
import { MultiStepRouter } from "@c4/reactui"

function OnboardingFlow() {
  const navigate = useNavigate()
  const location = useLocation()

  return (
    <MultiStepRouter
      totalSteps={3}
      routes={["/account", "/profile", "/complete"]}
      basePath="/onboarding"
      getCurrentRoute={() => location.pathname}
      navigateToRoute={(route) => navigate(route)}
    >
      {/* Your step content */}
    </MultiStepRouter>
  )
}
```

---

## API Reference

### MultiStepRouter Props

| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `totalSteps` | `number` | ✅ | Total number of steps |
| `routes` | `string[]` | ✅ | Array of route paths (must match totalSteps) |
| `basePath` | `string` | ❌ | Base path prefix (default: `""`) |
| `getCurrentRoute` | `() => string` | ✅ | Function returning current route |
| `navigateToRoute` | `(route: string) => void` | ✅ | Function to navigate to a route |
| `onRouteChange` | `(route: string, step: number) => void` | ❌ | Callback when route changes |
| ...rest | `MultiStepRootProps` | ❌ | All other MultiStepRoot props |

---

## How It Works

1. **Route → Step Mapping**:
   - Component matches current route against `routes` array
   - Calculates active step based on route index
   - Example: `/profile` → Step 2 (index 1)

2. **Step → Route Navigation**:
   - When user clicks step or Next/Back buttons
   - Component calls `navigateToRoute(routes[step])`
   - Your routing library handles the navigation

3. **URL Structure**:
   - Without `basePath`: `/account`, `/profile`, `/complete`
   - With `basePath="/onboarding"`: `/onboarding/account`, `/onboarding/profile`

---

## Backward Navigation Fix

### Problem (Before)
When navigating back to a completed step, it showed as "completed" instead of "active":
- Step 1: ✅ Completed (should be 🔵 Active)
- Step 2: 🔵 Active
- Step 3: ⚪ Incomplete

### Solution (After)
The active step now correctly takes priority:
- Step 1: 🔵 Active ← Shows as active when you go back
- Step 2: ✅ Completed
- Step 3: ⚪ Incomplete

**Code Changes:**
```tsx
// multi-step-root.tsx
const getStepState = (step: number): StepState => {
  if (stepConfig?.error) return "error"
  if (step === activeStep) return "active" // ✅ Active takes priority
  if (completedSteps.has(step)) return "complete"
  return "incomplete"
}

// multi-step-item.tsx
const isCompleted = completedSteps.has(step) && !isActive // ✅ Not completed if active
```

---

## Advanced Examples

### With Validation

```tsx
<MultiStepRouter
  totalSteps={3}
  routes={["/account", "/profile", "/complete"]}
  getCurrentRoute={() => pathname}
  navigateToRoute={(route) => {
    // Validate before allowing navigation
    if (isFormValid()) {
      router.push(route)
    } else {
      alert("Please complete all required fields")
    }
  }}
  onRouteChange={(route, step) => {
    // Track analytics
    analytics.track("step_viewed", { step, route })
  }}
>
  {/* ... */}
</MultiStepRouter>
```

### With Query Parameters

```tsx
const searchParams = useSearchParams()

<MultiStepRouter
  totalSteps={3}
  routes={["/account", "/profile", "/complete"]}
  getCurrentRoute={() => pathname + "?" + searchParams.toString()}
  navigateToRoute={(route) => {
    // Preserve query params
    router.push(route + "?" + searchParams.toString())
  }}
>
  {/* ... */}
</MultiStepRouter>
```

### Programmatic Navigation

```tsx
function MyComponent() {
  const { setActiveStep } = useMultiStepContext()

  const handleSkipToEnd = () => {
    setActiveStep(3) // Will navigate to routes[3]
  }

  return <button onClick={handleSkipToEnd}>Skip to End</button>
}
```

---

## Best Practices

1. **Routes Array Length**: Must match `totalSteps`
   ```tsx
   // ✅ Correct
   totalSteps={3}
   routes={["/step1", "/step2", "/step3"]}

   // ❌ Wrong
   totalSteps={3}
   routes={["/step1", "/step2"]} // Will show console warning
   ```

2. **Base Path**: Use for nested routes
   ```tsx
   // Without basePath
   routes={["/onboarding/account", "/onboarding/profile"]}
   
   // Better with basePath
   basePath="/onboarding"
   routes={["/account", "/profile"]}
   ```

3. **Route Matching**: Routes should be unique
   ```tsx
   // ✅ Good
   routes={["/account", "/profile", "/complete"]}
   
   // ❌ Avoid similar routes
   routes={["/step", "/step/2", "/step/3"]} // May cause matching issues
   ```

4. **Loading States**: Handle async navigation
   ```tsx
   navigateToRoute={async (route) => {
     setIsLoading(true)
     await router.push(route)
     setIsLoading(false)
   }}
   ```

---

## Migration from MultiStepRoot

Existing code using `MultiStepRoot`:
```tsx
<MultiStepRoot totalSteps={3} activeStep={step} onStepChange={setStep}>
  {/* ... */}
</MultiStepRoot>
```

Updated with router:
```tsx
<MultiStepRouter
  totalSteps={3}
  routes={["/step1", "/step2", "/step3"]}
  getCurrentRoute={() => pathname}
  navigateToRoute={(route) => router.push(route)}
>
  {/* Same children - no changes needed */}
</MultiStepRouter>
```

---

## Troubleshooting

### Issue: Steps don't navigate
**Solution**: Ensure `getCurrentRoute` and `navigateToRoute` are properly implemented

### Issue: Wrong step shows as active
**Solution**: Check that `basePath` matches your route structure

### Issue: Browser back button doesn't work
**Solution**: Router integration should handle this automatically. Ensure you're using proper routing library hooks.

### Issue: Completed step shows when going back
**Solution**: This is now fixed in v2.0. Update to latest version.

---

## Testing

Test your router integration:

```tsx
import { render, screen } from "@testing-library/react"
import { MultiStepRouter } from "@c4/reactui"

test("navigates between steps", () => {
  const mockNavigate = jest.fn()
  let currentRoute = "/step1"

  render(
    <MultiStepRouter
      totalSteps={2}
      routes={["/step1", "/step2"]}
      getCurrentRoute={() => currentRoute}
      navigateToRoute={mockNavigate}
    >
      {/* ... */}
    </MultiStepRouter>
  )

  // Click next button
  screen.getByText("Next").click()
  
  expect(mockNavigate).toHaveBeenCalledWith("/step2")
})
```

---

## Support

For issues or questions:
- Check the Storybook examples: `BackwardNavigation` and `RouterIntegration` stories
- Review the source code in `multi-step-router.tsx`
- Open an issue in the repository

# Multi-Step Component Usage Guide

## Installation

Place all components in `components/ui/multi-step/` directory with the following structure:

```
components/ui/multi-step/
├── index.ts
├── multi-step-root.tsx
├── multi-step-context.ts
├── multi-step-list.tsx
├── multi-step-item.tsx
├── multi-step-panels.tsx
├── multi-step-footer.tsx
└── mobile-stepper.tsx
```

## Basic Usage Examples

### 1. Horizontal Linear Stepper (Default)

```tsx
import {
  MultiStepRoot,
  MultiStepList,
  MultiStepItem,
  MultiStepPanels,
  MultiStepPanel,
  MultiStepFooter,
} from "@/components/ui/multi-step"

export function BasicStepper() {
  const [activeStep, setActiveStep] = useState(0)

  return (
    <MultiStepRoot
      totalSteps={3}
      activeStep={activeStep}
      onStepChange={setActiveStep}
      linear={true}
    >
      <MultiStepList>
        <MultiStepItem step={0} label="Account Setup" />
        <MultiStepItem step={1} label="Personal Info" />
        <MultiStepItem step={2} label="Confirmation" />
      </MultiStepList>

      <MultiStepPanels>
        <MultiStepPanel step={0}>
          <h2>Step 1: Account Setup</h2>
          <p>Create your account credentials</p>
        </MultiStepPanel>
        
        <MultiStepPanel step={1}>
          <h2>Step 2: Personal Info</h2>
          <p>Tell us about yourself</p>
        </MultiStepPanel>
        
        <MultiStepPanel step={2}>
          <h2>Step 3: Confirmation</h2>
          <p>Review and confirm</p>
        </MultiStepPanel>
      </MultiStepPanels>

      <MultiStepFooter />
    </MultiStepRoot>
  )
}
```

### 2. Non-Linear Stepper (Clickable Steps)

```tsx
export function NonLinearStepper() {
  return (
    <MultiStepRoot
      totalSteps={4}
      linear={false} // Allow clicking any step
      color="primary"
    >
      <MultiStepList>
        <MultiStepItem 
          step={0} 
          label="Select campaign" 
          description="Choose your campaign type"
        />
        <MultiStepItem 
          step={1} 
          label="Create ad" 
          optional // Mark as optional
        />
        <MultiStepItem step={2} label="Set budget" />
        <MultiStepItem step={3} label="Review" />
      </MultiStepList>

      {/* Panels here */}
      
      <MultiStepFooter showSkip />
    </MultiStepRoot>
  )
}
```

### 3. Alternative Label (Labels Below Icons)

```tsx
export function AlternativeLabelStepper() {
  return (
    <MultiStepRoot
      totalSteps={3}
      variant="alternative-label"
      size="lg"
    >
      <MultiStepList>
        <MultiStepItem 
          step={0} 
          label="Shipping Address" 
          icon={<User />}
        />
        <MultiStepItem 
          step={1} 
          label="Payment Details" 
          icon={<CreditCard />}
        />
        <MultiStepItem 
          step={2} 
          label="Order Review" 
          icon={<Check />}
        />
      </MultiStepList>

      <MultiStepPanels>
        {/* Your panels */}
      </MultiStepPanels>

      <MultiStepFooter />
    </MultiStepRoot>
  )
}
```

### 4. Vertical Stepper

```tsx
export function VerticalStepper() {
  return (
    <MultiStepRoot
      totalSteps={3}
      orientation="vertical"
    >
      <MultiStepList>
        <MultiStepItem step={0} label="Select settings">
          <MultiStepContent step={0}>
            <p>Configure your campaign settings here.</p>
            <input type="text" placeholder="Campaign name" />
          </MultiStepContent>
        </MultiStepItem>

        <MultiStepItem step={1} label="Create ad group">
          <MultiStepContent step={1}>
            <p>Set up your ad group details.</p>
            <input type="text" placeholder="Ad group name" />
          </MultiStepContent>
        </MultiStepItem>

        <MultiStepItem step={2} label="Review">
          <MultiStepContent step={2}>
            <p>Review your settings before launching.</p>
          </MultiStepContent>
        </MultiStepItem>
      </MultiStepList>
    </MultiStepRoot>
  )
}
```

### 5. Mobile Stepper - Dots Variant

```tsx
import { MobileStepper } from "@/components/ui/multi-step"

export function MobileStepperDots() {
  const [activeStep, setActiveStep] = useState(0)

  return (
    <div className="max-w-md mx-auto">
      {/* Your content */}
      <div className="p-6 min-h-[400px]">
        <h2>Step {activeStep + 1}</h2>
        <p>Mobile-friendly content here</p>
      </div>

      <MobileStepper
        steps={4}
        activeStep={activeStep}
        variant="dots"
        position="bottom"
        onBack={() => setActiveStep(prev => prev - 1)}
        onNext={() => setActiveStep(prev => prev + 1)}
      />
    </div>
  )
}
```

### 6. Mobile Stepper - Progress Variant

```tsx
export function MobileStepperProgress() {
  const [activeStep, setActiveStep] = useState(0)

  return (
    <div className="max-w-md mx-auto">
      <div className="p-6">
        {/* Content */}
      </div>

      <MobileStepper
        steps={5}
        activeStep={activeStep}
        variant="progress"
        onBack={() => setActiveStep(prev => prev - 1)}
        onNext={() => setActiveStep(prev => prev + 1)}
      />
    </div>
  )
}
```

### 7. With Error States

```tsx
export function StepperWithErrors() {
  const [errors, setErrors] = useState({ 1: true })

  return (
    <MultiStepRoot totalSteps={3}>
      <MultiStepList>
        <MultiStepItem step={0} label="Personal Info" />
        <MultiStepItem 
          step={1} 
          label="Payment" 
          error={errors[1]} // Show error state
        />
        <MultiStepItem step={2} label="Confirmation" />
      </MultiStepList>

      <MultiStepPanels>
        <MultiStepPanel step={1}>
          <p className="text-red-600">Please fix the payment errors</p>
        </MultiStepPanel>
      </MultiStepPanels>

      <MultiStepFooter />
    </MultiStepRoot>
  )
}
```

### 8. Custom Footer with Form Validation

```tsx
export function StepperWithValidation() {
  const [canProceed, setCanProceed] = useState(false)

  return (
    <MultiStepRoot totalSteps={3}>
      <MultiStepList>
        <MultiStepItem step={0} label="Step 1" />
        <MultiStepItem step={1} label="Step 2" />
        <MultiStepItem step={2} label="Step 3" />
      </MultiStepList>

      <MultiStepPanels>
        <MultiStepPanel step={0}>
          <input 
            type="email" 
            onChange={(e) => setCanProceed(e.target.value.includes('@'))}
          />
        </MultiStepPanel>
      </MultiStepPanels>

      <MultiStepFooter 
        nextDisabled={!canProceed}
        onFinish={() => console.log('Form submitted!')}
      />
    </MultiStepRoot>
  )
}
```

### 9. Using Context Hook

```tsx
import { useMultiStepContext } from "@/components/ui/multi-step"

function CustomStepContent() {
  const { activeStep, goToNext, completeStep } = useMultiStepContext()

  const handleSubmit = () => {
    // Do validation
    completeStep(activeStep)
    goToNext()
  }

  return (
    <div>
      <p>Current step: {activeStep}</p>
      <button onClick={handleSubmit}>Save & Continue</button>
    </div>
  )
}
```

### 10. Controlled with State Management

```tsx
export function ControlledStepper() {
  const [formData, setFormData] = useState({})
  const [currentStep, setCurrentStep] = useState(0)

  const handleStepChange = (step: number) => {
    // Perform side effects, validation, etc.
    console.log('Navigating to step:', step)
    setCurrentStep(step)
  }

  return (
    <MultiStepRoot
      totalSteps={3}
      activeStep={currentStep}
      onStepChange={handleStepChange}
    >
      {/* Your content */}
    </MultiStepRoot>
  )
}
```

## Props Reference

### MultiStepRoot

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| totalSteps | number | required | Total number of steps |
| activeStep | number | - | Controlled active step (0-indexed) |
| defaultActiveStep | number | 0 | Default active step for uncontrolled |
| onStepChange | (step: number) => void | - | Callback when step changes |
| orientation | "horizontal" \| "vertical" | "horizontal" | Stepper orientation |
| variant | "default" \| "alternative-label" | "default" | Label positioning |
| linear | boolean | true | Allow only sequential navigation |
| color | "default" \| "primary" \| "secondary" \| "success" \| "destructive" | "primary" | Theme color |
| size | "sm" \| "md" \| "lg" | "md" | Size variant |

### MultiStepItem

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| step | number | required | Step number (0-indexed) |
| label | string | - | Step label text |
| description | string | - | Step description |
| optional | boolean | false | Mark step as optional |
| icon | ReactNode | - | Custom icon |
| completed | boolean | - | Override completed state |
| error | boolean | false | Show error state |
| disabled | boolean | - | Disable step interaction |
| onClick | (step: number) => void | - | Custom click handler |

### MobileStepper

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| steps | number | required | Total steps |
| activeStep | number | required | Current active step |
| variant | "text" \| "dots" \| "progress" | "dots" | Display variant |
| position | "top" \| "bottom" \| "static" | "bottom" | Positioning |
| onBack | () => void | - | Back button handler |
| onNext | () => void | - | Next button handler |

## Best Practices

1. **Use Linear Mode for Sequential Processes**: Forms, onboarding, checkouts
2. **Use Non-Linear Mode for Editable Content**: Settings, dashboards, reviews
3. **Mark Optional Steps**: Use the `optional` prop for non-critical steps
4. **Handle Validation**: Use `nextDisabled` prop on footer for form validation
5. **Persist State**: Consider using localStorage or state management for complex flows
6. **Mobile Optimization**: Use `MobileStepper` for mobile-first experiences
7. **Accessibility**: All components include proper ARIA attributes by default

## Styling Customization

All components accept `className` prop for custom styling:

```tsx
<MultiStepRoot className="bg-gray-50 p-6 rounded-lg">
  <MultiStepItem 
    step={0} 
    className="hover:bg-gray-100" 
  />
</MultiStepRoot>
```
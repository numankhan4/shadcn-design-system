# Signature Component API Documentation

A production-ready, customizable signature component built with React and TypeScript. Features both drawing and file upload modes with full event handling, history management, and form integration capabilities.

---

## Table of Contents

- [Overview](#overview)
- [Installation](#installation)
- [Quick Start](#quick-start)
- [Component Architecture](#component-architecture)
- [API Reference](#api-reference)
  - [SignatureRoot](#signatureroot)
  - [SignatureTabs](#signaturetabs)
  - [SignatureCanvas](#signaturecanvas)
  - [SignatureUpload](#signatureupload)
  - [SignatureToolbar](#signaturetoolbar)
- [Advanced Usage](#advanced-usage)
- [TypeScript Types](#typescript-types)
- [Best Practices](#best-practices)
- [Examples](#examples)

---

## Overview

The Signature component uses a **composable Lego-block architecture**, allowing you to build exactly what you need by combining smaller, focused components. This approach provides maximum flexibility while maintaining ease of use.

### Key Features

✅ **Dual Modes**: Draw signatures or upload images  
✅ **History Management**: Undo/Redo with keyboard shortcuts (Ctrl+Z, Ctrl+Y)  
✅ **Event System**: 10+ callbacks for complete control  
✅ **Form Integration**: Accept button for explicit confirmation  
✅ **Performance Optimized**: RAF-based drawing, multi-touch protection  
✅ **Fully Customizable**: Colors, stroke widths, toolbar visibility  
✅ **TypeScript**: Full type safety with comprehensive interfaces  
✅ **Accessible**: ARIA labels and keyboard navigation  
✅ **Imperative API**: Ref methods for programmatic control  

---

## Installation

```bash
# The component is part of @c4/reactui package
npm install @c4/reactui
# or
pnpm add @c4/reactui
```

---

## Quick Start

### Basic Usage

```tsx
import {
  SignatureRoot,
  SignatureTabs,
  SignatureCanvas,
  SignatureUpload,
  SignatureToolbar,
} from "@c4/reactui/variants/signature-pro"

function MyComponent() {
  return (
    <SignatureRoot>
      <SignatureTabs />
      <SignatureCanvas />
      <SignatureUpload />
      <SignatureToolbar />
    </SignatureRoot>
  )
}
```

### With State Management

```tsx
function ControlledSignature() {
  const [signature, setSignature] = useState<string | File | null>(null)

  return (
    <SignatureRoot value={signature} onChange={setSignature}>
      <SignatureTabs />
      <SignatureCanvas />
      <SignatureUpload />
      <SignatureToolbar />
    </SignatureRoot>
  )
}
```

---

## Component Architecture

The component follows a **Root + Composable Children** pattern:

```
SignatureRoot (Provider)
├── SignatureTabs (Mode switcher)
├── SignatureCanvas (Drawing area)
├── SignatureUpload (File upload)
└── SignatureToolbar (Actions)
```

**Why this approach?**

- ✅ **Flexibility**: Include only what you need
- ✅ **Customization**: Easy to style and arrange
- ✅ **Maintainability**: Each component has a single responsibility
- ✅ **Testability**: Test components in isolation

---

## API Reference

## SignatureRoot

The root component that provides context and state management for all child components.

### Props

#### Mode Management

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `defaultMode` | `"draw" \| "upload"` | `"draw"` | **Uncontrolled mode**: Initial mode on mount |
| `mode` | `"draw" \| "upload"` | `undefined` | **Controlled mode**: External mode state |
| `onModeChange` | `(mode: SignatureMode) => void` | `undefined` | Callback when mode changes |
| `showTabs` | `boolean` | `true` | Show/hide mode switcher tabs |

**When to use:**
- Use `defaultMode` for simple cases where the component manages its own mode
- Use `mode` + `onModeChange` when parent needs to control or react to mode changes
- Set `showTabs={false}` to lock component into a single mode

**Example:**
```tsx
// Uncontrolled (component manages mode internally)
<SignatureRoot defaultMode="draw">
  {/* ... */}
</SignatureRoot>

// Controlled (parent manages mode)
const [mode, setMode] = useState<"draw" | "upload">("draw")
<SignatureRoot mode={mode} onModeChange={setMode}>
  {/* ... */}
</SignatureRoot>

// Locked to draw mode only
<SignatureRoot defaultMode="draw" showTabs={false}>
  <SignatureCanvas />
  <SignatureToolbar />
</SignatureRoot>
```

---

#### Value Management

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `defaultValue` | `string \| File \| null` | `null` | **Uncontrolled value**: Initial signature value |
| `value` | `string \| File \| null` | `undefined` | **Controlled value**: External signature state |
| `onChange` | `(value: SignatureValue) => void` | `undefined` | Callback when signature changes |

**When to use:**
- Use `defaultValue` for simple forms where component manages value
- Use `value` + `onChange` for form libraries (React Hook Form, Formik)
- Value is `null` when empty, `string` (data URL) when drawn, or `File` when uploaded

**Example:**
```tsx
// Uncontrolled
<SignatureRoot defaultValue={null}>
  {/* ... */}
</SignatureRoot>

// Controlled - Form integration
const [formData, setFormData] = useState({ signature: null })
<SignatureRoot 
  value={formData.signature}
  onChange={(value) => setFormData({ ...formData, signature: value })}
>
  {/* ... */}
</SignatureRoot>

// With React Hook Form
const { setValue, watch } = useForm()
<SignatureRoot 
  value={watch("signature")}
  onChange={(value) => setValue("signature", value)}
>
  {/* ... */}
</SignatureRoot>
```

---

#### Upload Configuration

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `maxFiles` | `number` | `10` | Maximum number of files allowed |
| `maxFileSize` | `number` | `5242880` (5MB) | Maximum file size in bytes |
| `acceptedFormats` | `string[]` | `["image/png", "image/jpeg", "image/gif"]` | Accepted MIME types |

**When to use:**
- Restrict file types for security/compatibility
- Limit file sizes to prevent memory issues
- Control number of files for specific use cases

**Example:**
```tsx
// Strict restrictions (legal documents)
<SignatureRoot 
  maxFiles={1}
  maxFileSize={1024 * 1024} // 1MB
  acceptedFormats={["image/png"]}
>
  {/* ... */}
</SignatureRoot>

// Lenient restrictions (general use)
<SignatureRoot 
  maxFiles={5}
  maxFileSize={10 * 1024 * 1024} // 10MB
  acceptedFormats={["image/png", "image/jpeg", "image/gif", "image/webp"]}
>
  {/* ... */}
</SignatureRoot>
```

---

#### Drawing Configuration

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `defaultStrokeColor` | `string` | `"#1F2937"` | Initial pen color (CSS color) |
| `defaultStrokeWidth` | `number` | `2` | Initial pen width (pixels) |

**When to use:**
- Set brand-specific default colors
- Adjust for different screen sizes (thicker strokes on mobile)

**Example:**
```tsx
// Brand-specific defaults
<SignatureRoot 
  defaultStrokeColor="#EF4444" // Red
  defaultStrokeWidth={4}
>
  {/* ... */}
</SignatureRoot>

// Mobile-optimized
<SignatureRoot 
  defaultStrokeColor="#000000"
  defaultStrokeWidth={isMobile ? 4 : 2}
>
  {/* ... */}
</SignatureRoot>
```

---

#### Accept Button Configuration

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `showAcceptButton` | `boolean` | `false` | Show "Accept" button in toolbar |
| `acceptButtonLabel` | `string` | `"Accept Signature"` | Text for accept button |
| `onAccept` | `(dataUrl: string) => void` | `undefined` | Callback when signature is accepted |

**When to use:**
- Forms requiring explicit user confirmation
- Legal/compliance documents
- Multi-step signature workflows
- When you need to know signature is "final"

**Why Accept vs Download?**
- **Accept**: Confirms signature for form submission (internal action)
- **Download**: Saves signature to user's device (external action)
- Accept button calls `save()` internally and fires `onAccept` callback

**Example:**
```tsx
// Legal document form
<SignatureRoot 
  showAcceptButton={true}
  acceptButtonLabel="I Agree to Terms"
  onAccept={(dataUrl) => {
    // Signature is confirmed, enable submit button
    setFormData({ ...formData, signature: dataUrl })
    setCanSubmit(true)
  }}
>
  {/* ... */}
</SignatureRoot>

// Multi-step workflow
const signatureRef = useRef<SignatureRootRef>(null)
<SignatureRoot 
  ref={signatureRef}
  showAcceptButton={true}
  onAccept={async (dataUrl) => {
    await submitToAPI(dataUrl)
    signatureRef.current?.clear() // Clear for next signature
  }}
>
  {/* ... */}
</SignatureRoot>
```

---

#### Event Callbacks

| Event | Parameters | When Fired | Return Value |
|-------|-----------|------------|--------------|
| `onDrawStart` | `()` | User starts drawing a stroke | - |
| `onDrawEnd` | `()` | User finishes drawing a stroke | - |
| `onBeforeClear` | `()` | Before clearing canvas/uploads | `boolean` (false to cancel) |
| `onClear` | `()` | After clearing canvas/uploads | - |
| `onBeforeSave` | `()` | Before saving signature | `boolean` (false to cancel) |
| `onSave` | `(dataUrl: string)` | After saving signature | - |
| `onUndo` | `()` | After undo action | - |
| `onRedo` | `()` | After redo action | - |
| `onEmpty` | `()` | When signature becomes empty | - |
| `onNotEmpty` | `()` | When signature has content | - |

**When to use each callback:**

**`onDrawStart` / `onDrawEnd`**
- Track drawing activity for analytics
- Show loading states during drawing
- Measure time spent drawing

```tsx
<SignatureRoot 
  onDrawStart={() => console.log("User started drawing")}
  onDrawEnd={() => console.log("User finished stroke")}
>
  {/* ... */}
</SignatureRoot>
```

**`onBeforeClear`**
- Confirm before clearing (prevent accidental loss)
- Save auto-draft before clearing
- Return `false` to cancel clear action

```tsx
<SignatureRoot 
  onBeforeClear={() => {
    return window.confirm("Are you sure you want to clear?")
  }}
>
  {/* ... */}
</SignatureRoot>
```

**`onClear`**
- Track clear actions
- Reset form validation
- Update UI state

```tsx
<SignatureRoot 
  onClear={() => {
    setIsValid(false)
    setErrorMessage("")
  }}
>
  {/* ... */}
</SignatureRoot>
```

**`onBeforeSave`**
- Validate signature before saving
- Show confirmation dialog
- Return `false` to cancel save

```tsx
<SignatureRoot 
  onBeforeSave={() => {
    if (signatureTooSmall()) {
      alert("Signature too small")
      return false
    }
    return true
  }}
>
  {/* ... */}
</SignatureRoot>
```

**`onSave`**
- Upload signature to server
- Store in local storage
- Update form state

```tsx
<SignatureRoot 
  onSave={(dataUrl) => {
    localStorage.setItem("signature", dataUrl)
    uploadToServer(dataUrl)
  }}
>
  {/* ... */}
</SignatureRoot>
```

**`onUndo` / `onRedo`**
- Track user corrections
- Update undo/redo button states
- Analytics for drawing behavior

```tsx
<SignatureRoot 
  onUndo={() => analytics.track("signature_undo")}
  onRedo={() => analytics.track("signature_redo")}
>
  {/* ... */}
</SignatureRoot>
```

**`onEmpty` / `onNotEmpty`**
- Toggle form validation
- Show/hide helper text
- Enable/disable submit button

```tsx
<SignatureRoot 
  onEmpty={() => setHasSignature(false)}
  onNotEmpty={() => setHasSignature(true)}
>
  {/* ... */}
</SignatureRoot>
```

---

#### Other Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `disabled` | `boolean` | `false` | Disable entire component |
| `className` | `string` | `undefined` | Additional CSS classes |
| `children` | `ReactNode` | - | Child components (Canvas, Toolbar, etc.) |

---

### Ref Methods (Imperative API)

Use a ref to call methods programmatically:

```tsx
const signatureRef = useRef<SignatureRootRef>(null)

<SignatureRoot ref={signatureRef}>
  {/* ... */}
</SignatureRoot>
```

| Method | Returns | Description |
|--------|---------|-------------|
| `clear()` | `void` | Clear signature (canvas or uploads) |
| `save()` | `Promise<string \| null>` | Save and return signature data URL |
| `accept()` | `Promise<string \| null>` | Accept signature (saves + marks accepted) |
| `isEmpty()` | `boolean` | Check if signature is empty |
| `undo()` | `void` | Undo last action (draw mode only) |
| `redo()` | `void` | Redo last action (draw mode only) |

**When to use:**

**`clear()`**
```tsx
// Clear after form submission
const handleSubmit = async () => {
  await submitForm()
  signatureRef.current?.clear()
}

// Clear on dialog close
<Dialog onClose={() => signatureRef.current?.clear()}>
```

**`save()`**
```tsx
// Manual save without toolbar button
const handleCustomSave = async () => {
  const dataUrl = await signatureRef.current?.save()
  if (dataUrl) {
    await uploadToServer(dataUrl)
  }
}
```

**`accept()`**
```tsx
// Accept signature programmatically
const handleQuickAccept = async () => {
  const dataUrl = await signatureRef.current?.accept()
  console.log("Accepted:", dataUrl)
}
```

**`isEmpty()`**
```tsx
// Validate before submission
const handleSubmit = () => {
  if (signatureRef.current?.isEmpty()) {
    alert("Please provide a signature")
    return
  }
  submitForm()
}
```

**`undo()` / `redo()`**
```tsx
// Custom undo/redo buttons
<button onClick={() => signatureRef.current?.undo()}>
  Undo
</button>
<button onClick={() => signatureRef.current?.redo()}>
  Redo
</button>
```

---

## SignatureTabs

Tab switcher for toggling between draw and upload modes.

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `labels` | `{ draw?: string, upload?: string }` | `{ draw: "Draw", upload: "Upload" }` | Custom tab labels |
| `className` | `string` | `undefined` | Additional CSS classes |

### When to use

- Include when you want both draw and upload modes
- Omit when component is locked to single mode (`showTabs={false}`)
- Customize labels for internationalization or branding

### Examples

```tsx
// Default labels
<SignatureTabs />

// Custom labels
<SignatureTabs labels={{ draw: "Sign Here", upload: "Upload Signature" }} />

// Internationalized
<SignatureTabs labels={{ 
  draw: t("signature.draw"), 
  upload: t("signature.upload") 
}} />

// Without tabs (single mode)
<SignatureRoot showTabs={false}>
  {/* Don't include SignatureTabs */}
  <SignatureCanvas />
</SignatureRoot>
```

---

## SignatureCanvas

Drawing canvas for freehand signatures.

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `width` | `number` | `600` | Canvas width in pixels |
| `height` | `number` | `300` | Canvas height in pixels |
| `backgroundColor` | `string` | `"transparent"` | Canvas background color |
| `className` | `string` | `undefined` | Additional CSS classes |

### Features

- ✅ **Touch Support**: Works on mobile and tablets
- ✅ **Velocity-based Strokes**: Natural-looking line width variation
- ✅ **60fps Drawing**: RequestAnimationFrame for smooth performance
- ✅ **Multi-touch Protection**: Prevents accidental multi-finger input
- ✅ **History Management**: Automatic undo/redo support
- ✅ **Keyboard Shortcuts**: Ctrl+Z (undo), Ctrl+Y (redo)

### When to use

- Include in draw mode (automatically hidden in upload mode)
- Adjust size based on viewport (responsive design)
- Set background color for non-transparent signatures

### Examples

```tsx
// Default size
<SignatureCanvas />

// Custom size for mobile
<SignatureCanvas width={400} height={200} />

// With background color (for PNG export)
<SignatureCanvas 
  width={800} 
  height={400} 
  backgroundColor="#FFFFFF" 
/>

// Responsive sizing
<SignatureCanvas 
  width={isMobile ? 400 : 800}
  height={isMobile ? 200 : 400}
/>
```

### Performance Notes

- Canvas uses ImageData for undo/redo (memory efficient)
- History limited to 50 states to prevent memory leaks
- RAF-based drawing ensures 60fps performance
- Multi-touch protection prevents simultaneous touch inputs

---

## SignatureUpload

Drag-and-drop file upload area for signature images.

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `className` | `string` | `undefined` | Additional CSS classes |

### Features

- ✅ **Drag and Drop**: Drag files onto component
- ✅ **Click to Browse**: Opens file picker
- ✅ **File Validation**: Checks type and size
- ✅ **Image Preview**: Shows uploaded image
- ✅ **Error Handling**: Clear error messages

### When to use

- Include when you want upload mode available
- Users can upload existing signatures (scanned, photographed)
- Good for users who prefer not to draw

### Configuration

Upload behavior is configured via SignatureRoot props:

```tsx
<SignatureRoot 
  maxFiles={1}
  maxFileSize={2 * 1024 * 1024} // 2MB
  acceptedFormats={["image/png", "image/jpeg"]}
>
  <SignatureUpload />
</SignatureRoot>
```

### Examples

```tsx
// Basic upload
<SignatureUpload />

// Upload only mode (no tabs)
<SignatureRoot defaultMode="upload" showTabs={false}>
  <SignatureUpload />
  <SignatureToolbar />
</SignatureRoot>

// Strict file restrictions
<SignatureRoot 
  maxFiles={1}
  maxFileSize={1024 * 1024}
  acceptedFormats={["image/png"]}
>
  <SignatureUpload />
</SignatureRoot>
```

---

## SignatureToolbar

Action toolbar with configurable buttons.

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `showColorPicker` | `boolean` | `true` | Show color picker (draw mode only) |
| `showStrokeWidth` | `boolean` | `true` | Show stroke width selector (draw mode only) |
| `showUndo` | `boolean` | `true` | Show undo button (draw mode only) |
| `showRedo` | `boolean` | `true` | Show redo button (draw mode only) |
| `showClear` | `boolean` | `true` | Show clear button |
| `showDownload` | `boolean` | `true` | Show download button |
| `colors` | `string[]` | `["#000000", "#1F2937", "#3B82F6", ...]` | Available colors |
| `strokeWidths` | `number[]` | `[1, 2, 3, 4, 5, 6]` | Available stroke widths |
| `className` | `string` | `undefined` | Additional CSS classes |

### Toolbar Behavior by Mode

**Draw Mode:**
- Shows: Color picker, stroke width, undo, redo, clear, download
- User can customize drawing appearance

**Upload Mode:**
- Shows: Accept button only (if `showAcceptButton={true}`)
- Clear and download are hidden in upload mode

### When to use each button

**Color Picker** (`showColorPicker`)
- Let users choose signature color
- Set `colors` prop to limit color choices
- Hide for single-color requirements

**Stroke Width** (`showStrokeWidth`)
- Let users adjust pen thickness
- Set `strokeWidths` prop to limit choices
- Hide for fixed-width requirements

**Undo/Redo** (`showUndo`, `showRedo`)
- Let users correct mistakes
- Hide for "final signature only" scenarios
- Works in draw mode only

**Clear** (`showClear`)
- Let users start over
- Use `onBeforeClear` to confirm
- Available in both modes

**Download** (`showDownload`)
- Let users save signature locally
- Offers PNG, JPG, SVG formats
- Use `onSave` to track downloads

### Examples

```tsx
// Full toolbar (default)
<SignatureToolbar />

// Minimal toolbar (clear + download only)
<SignatureToolbar 
  showColorPicker={false}
  showStrokeWidth={false}
  showUndo={false}
  showRedo={false}
/>

// Read-only mode (download only)
<SignatureToolbar 
  showColorPicker={false}
  showStrokeWidth={false}
  showUndo={false}
  showRedo={false}
  showClear={false}
/>

// Custom colors and widths
<SignatureToolbar 
  colors={["#000000", "#EF4444", "#3B82F6"]}
  strokeWidths={[2, 4, 6]}
/>

// Brand-specific colors
<SignatureToolbar 
  colors={["#FF5733", "#C70039", "#900C3F"]}
  strokeWidths={[3, 5, 7]}
/>
```

### Download Formats

**PNG** (Recommended)
- Supports transparency
- Good for overlaying on documents
- Larger file size

**JPG**
- No transparency (white background)
- Smaller file size
- Good for storage/transmission

**SVG**
- Vector format (infinitely scalable)
- Smallest file size
- May not preserve exact appearance

---

## Advanced Usage

### Form Integration with Accept Button

The Accept button provides explicit user confirmation before form submission.

```tsx
function SignatureForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    signature: null as string | null,
  })
  const [isSignatureAccepted, setIsSignatureAccepted] = useState(false)

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    
    if (!formData.signature) {
      alert("Please provide a signature")
      return
    }

    // Submit form with signature
    await submitToAPI({
      name: formData.name,
      email: formData.email,
      signatureDataUrl: formData.signature,
    })
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={formData.name}
        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        required
      />

      <SignatureRoot
        value={formData.signature}
        onChange={(value) => {
          setFormData({ ...formData, signature: value })
          setIsSignatureAccepted(false) // Reset on change
        }}
        showAcceptButton={true}
        onAccept={(dataUrl) => {
          setFormData({ ...formData, signature: dataUrl })
          setIsSignatureAccepted(true)
        }}
      >
        <SignatureTabs />
        <SignatureCanvas />
        <SignatureUpload />
        <SignatureToolbar />
      </SignatureRoot>

      <button type="submit" disabled={!isSignatureAccepted}>
        Submit Form
      </button>
    </form>
  )
}
```

---

### Programmatic Control with Ref

Use ref methods to control component externally.

```tsx
function MultiSignatureWorkflow() {
  const signatureRef = useRef<SignatureRootRef>(null)
  const [signatures, setSignatures] = useState<string[]>([])

  const handleAccept = async (dataUrl: string) => {
    // Save signature
    setSignatures(prev => [...prev, dataUrl])
    
    // Upload to server
    await uploadToAPI(dataUrl)
    
    // Clear for next signature
    signatureRef.current?.clear()
  }

  return (
    <div>
      <SignatureRoot
        ref={signatureRef}
        showAcceptButton={true}
        onAccept={handleAccept}
      >
        <SignatureTabs />
        <SignatureCanvas />
        <SignatureUpload />
        <SignatureToolbar />
      </SignatureRoot>

      <button onClick={() => signatureRef.current?.clear()}>
        Clear Manually
      </button>

      <div>
        <h3>Submitted Signatures: {signatures.length}</h3>
        {signatures.map((sig, i) => (
          <img key={i} src={sig} alt={`Signature ${i + 1}`} />
        ))}
      </div>
    </div>
  )
}
```

---

### React Hook Form Integration

```tsx
import { useForm, Controller } from "react-hook-form"

function SignatureFormWithHookForm() {
  const { control, handleSubmit, formState: { errors } } = useForm({
    defaultValues: {
      signature: null,
    },
  })

  const onSubmit = (data) => {
    console.log("Form data:", data)
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Controller
        name="signature"
        control={control}
        rules={{ required: "Signature is required" }}
        render={({ field }) => (
          <SignatureRoot
            value={field.value}
            onChange={field.onChange}
            showAcceptButton={true}
            onAccept={(dataUrl) => field.onChange(dataUrl)}
          >
            <SignatureTabs />
            <SignatureCanvas />
            <SignatureUpload />
            <SignatureToolbar />
          </SignatureRoot>
        )}
      />
      {errors.signature && <p>{errors.signature.message}</p>}

      <button type="submit">Submit</button>
    </form>
  )
}
```

---

### Custom Styling

```tsx
function CustomStyledSignature() {
  return (
    <SignatureRoot 
      className="shadow-xl rounded-2xl"
      defaultStrokeColor="#EF4444"
      defaultStrokeWidth={4}
    >
      <SignatureTabs 
        labels={{ draw: "✍️ Draw", upload: "📤 Upload" }}
        className="bg-gradient-to-r from-blue-500 to-purple-500"
      />
      <SignatureCanvas 
        width={800} 
        height={400}
        backgroundColor="#F9FAFB"
        className="border-4 border-dashed border-gray-300"
      />
      <SignatureUpload className="bg-blue-50" />
      <SignatureToolbar 
        colors={["#EF4444", "#3B82F6", "#10B981"]}
        strokeWidths={[2, 4, 6, 8]}
        className="bg-gray-100"
      />
    </SignatureRoot>
  )
}
```

---

### Event Tracking & Analytics

```tsx
function SignatureWithAnalytics() {
  const trackEvent = (event: string, data?: any) => {
    analytics.track(event, data)
  }

  return (
    <SignatureRoot
      onDrawStart={() => trackEvent("signature_draw_start")}
      onDrawEnd={() => trackEvent("signature_draw_end")}
      onClear={() => trackEvent("signature_cleared")}
      onSave={(dataUrl) => trackEvent("signature_saved", { 
        size: dataUrl.length 
      })}
      onUndo={() => trackEvent("signature_undo")}
      onRedo={() => trackEvent("signature_redo")}
      onAccept={(dataUrl) => trackEvent("signature_accepted", { 
        size: dataUrl.length 
      })}
    >
      <SignatureTabs />
      <SignatureCanvas />
      <SignatureUpload />
      <SignatureToolbar />
    </SignatureRoot>
  )
}
```

---

## TypeScript Types

### Core Types

```typescript
// Signature mode
type SignatureMode = "draw" | "upload"

// Signature value
type SignatureValue = string | File | null

// Uploaded file
interface SignatureFile {
  file: File
  preview: string
  size: number
}

// Ref methods
interface SignatureRootRef {
  clear: () => void
  save: () => Promise<string | null>
  accept: () => Promise<string | null>
  isEmpty: () => boolean
  undo: () => void
  redo: () => void
}
```

### Component Props

```typescript
interface SignatureRootProps {
  // Mode
  defaultMode?: SignatureMode
  mode?: SignatureMode
  onModeChange?: (mode: SignatureMode) => void
  showTabs?: boolean
  
  // Value
  value?: SignatureValue
  defaultValue?: SignatureValue
  onChange?: (value: SignatureValue) => void
  
  // Upload config
  maxFiles?: number
  maxFileSize?: number
  acceptedFormats?: string[]
  
  // Drawing config
  defaultStrokeColor?: string
  defaultStrokeWidth?: number
  
  // Accept button
  showAcceptButton?: boolean
  acceptButtonLabel?: string
  onAccept?: (dataUrl: string) => void
  
  // Events
  onDrawStart?: () => void
  onDrawEnd?: () => void
  onBeforeClear?: () => boolean
  onClear?: () => void
  onBeforeSave?: () => boolean
  onSave?: (dataUrl: string) => void
  onUndo?: () => void
  onRedo?: () => void
  onEmpty?: () => void
  onNotEmpty?: () => void
  
  // Other
  disabled?: boolean
  className?: string
  children?: ReactNode
}

interface SignatureTabsProps {
  labels?: {
    draw?: string
    upload?: string
  }
  className?: string
}

interface SignatureCanvasProps {
  width?: number
  height?: number
  backgroundColor?: string
  className?: string
}

interface SignatureUploadProps {
  className?: string
}

interface SignatureToolbarProps {
  showColorPicker?: boolean
  showStrokeWidth?: boolean
  showUndo?: boolean
  showRedo?: boolean
  showClear?: boolean
  showDownload?: boolean
  colors?: string[]
  strokeWidths?: number[]
  className?: string
}
```

---

## Best Practices

### ✅ Do's

1. **Use Accept Button for Forms**
   - Provides explicit user confirmation
   - Better UX for legal/compliance documents
   - Enables form validation

2. **Handle Empty State**
   - Use `onEmpty`/`onNotEmpty` to toggle UI
   - Disable submit button when empty
   - Show helper text

3. **Provide Undo/Redo**
   - Users make mistakes while drawing
   - Improves overall experience
   - Keyboard shortcuts (Ctrl+Z/Y) are intuitive

4. **Validate File Uploads**
   - Set appropriate `maxFileSize`
   - Restrict `acceptedFormats` for security
   - Show clear error messages

5. **Use Refs for Programmatic Control**
   - Clear after submission
   - Validate before save
   - Build custom workflows

6. **Track Events for Analytics**
   - Understand user behavior
   - Identify pain points
   - Optimize UX

### ❌ Don'ts

1. **Don't Skip Error Handling**
   - Always handle upload errors
   - Validate signature before submission
   - Show user-friendly error messages

2. **Don't Ignore Mobile Users**
   - Adjust canvas size for small screens
   - Test touch interactions
   - Consider thicker default stroke on mobile

3. **Don't Overload Toolbar**
   - Hide unnecessary buttons
   - Use `showColorPicker={false}` for fixed-color scenarios
   - Keep it simple for better UX

4. **Don't Forget Accessibility**
   - Component has ARIA labels built-in
   - Ensure sufficient color contrast
   - Test keyboard navigation

5. **Don't Store Large Data URLs in State**
   - Use refs for temporary storage
   - Upload to server immediately after accept
   - Clear local state after submission

---

## Examples

### Example 1: Basic Form

```tsx
function BasicSignatureForm() {
  const [signature, setSignature] = useState<string | null>(null)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!signature) {
      alert("Please provide a signature")
      return
    }
    console.log("Submitting:", signature)
  }

  return (
    <form onSubmit={handleSubmit}>
      <SignatureRoot value={signature} onChange={setSignature}>
        <SignatureTabs />
        <SignatureCanvas />
        <SignatureUpload />
        <SignatureToolbar />
      </SignatureRoot>
      <button type="submit" disabled={!signature}>Submit</button>
    </form>
  )
}
```

---

### Example 2: Draw Mode Only

```tsx
function DrawOnlySignature() {
  return (
    <SignatureRoot defaultMode="draw" showTabs={false}>
      <SignatureCanvas width={600} height={300} />
      <SignatureToolbar />
    </SignatureRoot>
  )
}
```

---

### Example 3: Upload Mode Only

```tsx
function UploadOnlySignature() {
  return (
    <SignatureRoot 
      defaultMode="upload" 
      showTabs={false}
      maxFiles={1}
      maxFileSize={2 * 1024 * 1024}
    >
      <SignatureUpload />
      <SignatureToolbar />
    </SignatureRoot>
  )
}
```

---

### Example 4: With Accept Button

```tsx
function SignatureWithAccept() {
  const [status, setStatus] = useState("Please sign below")

  return (
    <div>
      <SignatureRoot
        showAcceptButton={true}
        acceptButtonLabel="Confirm Signature"
        onAccept={(dataUrl) => {
          setStatus("✅ Signature confirmed!")
          console.log("Accepted:", dataUrl)
        }}
      >
        <SignatureTabs />
        <SignatureCanvas />
        <SignatureUpload />
        <SignatureToolbar />
      </SignatureRoot>
      <p>{status}</p>
    </div>
  )
}
```

---

### Example 5: Controlled with External State

```tsx
function ControlledSignature() {
  const [mode, setMode] = useState<"draw" | "upload">("draw")
  const [signature, setSignature] = useState<string | null>(null)

  return (
    <div>
      <button onClick={() => setMode("draw")}>Draw</button>
      <button onClick={() => setMode("upload")}>Upload</button>
      <button onClick={() => setSignature(null)}>Clear</button>

      <SignatureRoot
        mode={mode}
        onModeChange={setMode}
        value={signature}
        onChange={setSignature}
      >
        <SignatureTabs />
        <SignatureCanvas />
        <SignatureUpload />
        <SignatureToolbar />
      </SignatureRoot>

      <div>
        <p>Mode: {mode}</p>
        <p>Has Signature: {signature ? "Yes" : "No"}</p>
      </div>
    </div>
  )
}
```

---

### Example 6: Multi-Signature Workflow

```tsx
function MultiSignatureWorkflow() {
  const signatureRef = useRef<SignatureRootRef>(null)
  const [signatures, setSignatures] = useState<string[]>([])

  const handleAccept = async (dataUrl: string) => {
    // Save to list
    setSignatures(prev => [...prev, dataUrl])
    
    // Upload to server
    await uploadToServer(dataUrl)
    
    // Clear for next signature
    signatureRef.current?.clear()
  }

  return (
    <div>
      <SignatureRoot
        ref={signatureRef}
        showAcceptButton={true}
        onAccept={handleAccept}
      >
        <SignatureTabs />
        <SignatureCanvas />
        <SignatureUpload />
        <SignatureToolbar />
      </SignatureRoot>

      <h3>Collected Signatures: {signatures.length}</h3>
      <div className="grid grid-cols-3 gap-4">
        {signatures.map((sig, i) => (
          <img key={i} src={sig} alt={`Signature ${i + 1}`} />
        ))}
      </div>
    </div>
  )
}
```

---

### Example 7: Custom Styling & Branding

```tsx
function BrandedSignature() {
  return (
    <SignatureRoot
      defaultStrokeColor="#FF5733"
      defaultStrokeWidth={4}
      className="shadow-2xl rounded-xl"
    >
      <SignatureTabs
        labels={{ draw: "✍️ Sign Here", upload: "📸 Upload" }}
        className="bg-gradient-to-r from-orange-400 to-red-500 text-white"
      />
      <SignatureCanvas
        width={800}
        height={400}
        backgroundColor="#FFF5F5"
        className="border-4 border-dashed border-orange-300"
      />
      <SignatureUpload className="bg-orange-50" />
      <SignatureToolbar
        colors={["#FF5733", "#C70039", "#900C3F", "#581845"]}
        strokeWidths={[3, 5, 7]}
        className="bg-gradient-to-r from-orange-100 to-red-100"
      />
    </SignatureRoot>
  )
}
```

---

### Example 8: Minimal Read-Only

```tsx
function ReadOnlySignature({ signatureUrl }: { signatureUrl: string }) {
  return (
    <SignatureRoot 
      defaultValue={signatureUrl}
      disabled={true}
      showTabs={false}
    >
      <SignatureCanvas />
      <SignatureToolbar 
        showColorPicker={false}
        showStrokeWidth={false}
        showUndo={false}
        showRedo={false}
        showClear={false}
        showDownload={true}
      />
    </SignatureRoot>
  )
}
```

---

## Comparison with Other Libraries

| Feature | Our Component | react-signature-canvas | react-signature-pad-wrapper |
|---------|--------------|------------------------|----------------------------|
| Draw Mode | ✅ | ✅ | ✅ |
| Upload Mode | ✅ | ❌ | ❌ |
| Undo/Redo | ✅ (50 levels) | ❌ | ❌ |
| Keyboard Shortcuts | ✅ | ❌ | ❌ |
| Touch Support | ✅ | ✅ | ✅ |
| Velocity Strokes | ✅ | ❌ | ✅ |
| Event Callbacks | ✅ (10+) | ❌ (2-3) | ❌ (1-2) |
| Accept Button | ✅ | ❌ | ❌ |
| Form Integration | ✅ | ⚠️ Manual | ⚠️ Manual |
| TypeScript | ✅ Full | ⚠️ Partial | ❌ |
| Customizable Toolbar | ✅ Granular | ❌ | ❌ |
| Composable API | ✅ | ❌ | ❌ |
| File Size | ~15KB | ~8KB | ~12KB |

---

## FAQ

**Q: Can I use this component without Tailwind CSS?**  
A: Yes, but you'll need to provide equivalent styles. The component uses design tokens that map to Tailwind classes.

**Q: How do I handle signature in API submission?**  
A: Use `onAccept` callback to get the base64 data URL, then include it in your API payload:
```tsx
onAccept={(dataUrl) => {
  fetch("/api/submit", {
    method: "POST",
    body: JSON.stringify({ signature: dataUrl }),
  })
}}
```

**Q: Can I convert the signature to a File object?**  
A: Yes:
```tsx
function dataURLtoFile(dataUrl: string, filename: string): File {
  const arr = dataUrl.split(',')
  const mime = arr[0].match(/:(.*?);/)?.[1]
  const bstr = atob(arr[1])
  let n = bstr.length
  const u8arr = new Uint8Array(n)
  while (n--) {
    u8arr[n] = bstr.charCodeAt(n)
  }
  return new File([u8arr], filename, { type: mime })
}
```

**Q: How do I pre-fill a signature?**  
A: Use `defaultValue` or `value` prop with a data URL:
```tsx
<SignatureRoot defaultValue="data:image/png;base64,..." />
```

**Q: Can I disable specific toolbar buttons?**  
A: Yes, use the `show*` props:
```tsx
<SignatureToolbar 
  showColorPicker={false}
  showStrokeWidth={false}
/>
```

**Q: How do I make the canvas responsive?**  
A: Use viewport-based dimensions:
```tsx
<SignatureCanvas 
  width={window.innerWidth > 768 ? 800 : 400}
  height={window.innerWidth > 768 ? 400 : 200}
/>
```

**Q: Can I add custom buttons to the toolbar?**  
A: The toolbar is a closed component, but you can add custom buttons outside:
```tsx
<SignatureRoot>
  <SignatureCanvas />
  <SignatureToolbar />
  <button onClick={customAction}>Custom Action</button>
</SignatureRoot>
```

---

## Support

For issues, questions, or feature requests:
- GitHub: [github.com/your-repo/c4-design-system](https://github.com/your-repo/c4-design-system)
- Documentation: [docs.c4-design-system.com](https://docs.c4-design-system.com)

---

## License

MIT License - See LICENSE file for details.

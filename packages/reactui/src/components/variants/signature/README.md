# SignaturePro Component

A streamlined signature canvas component for drawing signatures with undo/redo support and responsive design.

## Features

- ✅ **Drawing Canvas**: Smooth, velocity-based drawing with RAF optimization
- ✅ **Undo/Redo**: Full history management with keyboard shortcuts (Ctrl+Z, Ctrl+Y)
- ✅ **Responsive**: Auto-scales on mobile devices
- ✅ **Customizable**: Stroke color, width, and canvas dimensions
- ✅ **Imperative API**: Ref methods for programmatic control
- ✅ **Keyboard Shortcuts**: Built-in undo/redo shortcuts
- ✅ **Performance**: Throttled drawing with requestAnimationFrame

## Usage

### Basic Example

```tsx
import { SignaturePro, type SignatureProRef } from "@c4/component-variants/signature"
import { Button } from "@c4/reactui"

function MyComponent() {
  const signatureRef = React.useRef<SignatureProRef>(null)

  const handleClear = () => {
    signatureRef.current?.clear()
  }

  const handleSave = async () => {
    const dataUrl = await signatureRef.current?.save()
    console.log(dataUrl)
  }

  return (
    <div>
      <SignaturePro 
        ref={signatureRef}
        width={480}
        height={300}
        strokeColor="#000000"
        strokeWidth={2}
      />
      <div className="flex gap-2 mt-4">
        <Button onClick={handleClear}>Clear</Button>
        <Button onClick={handleSave}>Save</Button>
      </div>
    </div>
  )
}
```

### With Tabs (Using shadcn Tabs)

```tsx
import { SignaturePro, type SignatureProRef } from "@c4/component-variants/signature"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@c4/reactui"
import { FileUpload } from "@c4/reactui"

function SignatureWithTabs() {
  const signatureRef = React.useRef<SignatureProRef>(null)

  return (
    <Tabs defaultValue="draw">
      <TabsList>
        <TabsTrigger value="draw">Draw</TabsTrigger>
        <TabsTrigger value="upload">Upload</TabsTrigger>
      </TabsList>
      
      <TabsContent value="draw">
        <SignaturePro ref={signatureRef} />
      </TabsContent>
      
      <TabsContent value="upload">
        <FileUpload accept="image/*" />
      </TabsContent>
    </Tabs>
  )
}
```

### With Toolbar Controls

```tsx
import { SignaturePro, type SignatureProRef } from "@c4/component-variants/signature"
import { Button, Popover, PopoverTrigger, PopoverContent, Input } from "@c4/reactui"
import { Trash2, Undo2, Redo2, Download, Palette } from "@c4/shad-icons"

function SignatureWithToolbar() {
  const signatureRef = React.useRef<SignatureProRef>(null)
  const [color, setColor] = React.useState("#000000")
  const [width, setWidth] = React.useState(2)

  const handleDownload = async () => {
    const dataUrl = await signatureRef.current?.save()
    if (dataUrl) {
      const link = document.createElement('a')
      link.href = dataUrl
      link.download = `signature-${Date.now()}.png`
      link.click()
    }
  }

  return (
    <div>
      <SignaturePro 
        ref={signatureRef}
        strokeColor={color}
        strokeWidth={width}
      />
      
      <div className="flex gap-2 mt-4">
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline" size="icon">
              <Palette className="h-4 w-4" />
            </Button>
          </PopoverTrigger>
          <PopoverContent>
            <Input 
              type="color" 
              value={color} 
              onChange={(e) => setColor(e.target.value)} 
            />
          </PopoverContent>
        </Popover>
        
        <Button 
          variant="outline" 
          size="icon"
          onClick={() => signatureRef.current?.undo()}
        >
          <Undo2 className="h-4 w-4" />
        </Button>
        
        <Button 
          variant="outline" 
          size="icon"
          onClick={() => signatureRef.current?.redo()}
        >
          <Redo2 className="h-4 w-4" />
        </Button>
        
        <Button 
          variant="outline" 
          size="icon"
          onClick={() => signatureRef.current?.clear()}
        >
          <Trash2 className="h-4 w-4" />
        </Button>
        
        <Button 
          variant="outline" 
          size="icon"
          onClick={handleDownload}
        >
          <Download className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}
```

## API Reference

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `width` | `number` | `480` | Canvas width in pixels |
| `height` | `number` | `302` | Canvas height in pixels |
| `strokeColor` | `string` | `"#1F2937"` | Drawing stroke color |
| `strokeWidth` | `number` | `2` | Drawing stroke width |
| `backgroundColor` | `string` | `"transparent"` | Canvas background color |
| `disabled` | `boolean` | `false` | Disable drawing |
| `responsive` | `boolean` | `true` | Enable responsive scaling |
| `maintainAspectRatio` | `boolean` | `true` | Maintain aspect ratio when responsive |
| `velocityBased` | `boolean` | `true` | Enable velocity-based stroke width |
| `minVelocity` | `number` | `0.5` | Minimum velocity multiplier |
| `maxVelocity` | `number` | `1.5` | Maximum velocity multiplier |
| `onDrawStart` | `() => void` | - | Callback when drawing starts |
| `onDrawEnd` | `() => void` | - | Callback when drawing ends |
| `onBeforeClear` | `() => boolean` | - | Callback before clear (return false to cancel) |
| `onClear` | `() => void` | - | Callback after clear |
| `onEmpty` | `() => void` | - | Callback when canvas becomes empty |
| `onNotEmpty` | `() => void` | - | Callback when canvas has content |

### Ref Methods

| Method | Returns | Description |
|--------|---------|-------------|
| `clear()` | `void` | Clear the signature |
| `save()` | `Promise<string \| null>` | Save and get data URL |
| `isEmpty()` | `boolean` | Check if canvas is empty |
| `undo()` | `void` | Undo last stroke |
| `redo()` | `void` | Redo last stroke |
| `canUndo()` | `boolean` | Check if can undo |
| `canRedo()` | `boolean` | Check if can redo |
| `getCanvas()` | `HTMLCanvasElement \| null` | Get canvas element |
| `setStrokeColor(color)` | `void` | Set stroke color |
| `setStrokeWidth(width)` | `void` | Set stroke width |

## Keyboard Shortcuts

- **Ctrl+Z / Cmd+Z**: Undo
- **Ctrl+Y / Cmd+Y / Ctrl+Shift+Z**: Redo

## Design Decisions

This component is streamlined to focus on core signature functionality:

- **No built-in Tabs**: Use shadcn's `Tabs` component for mode switching
- **No built-in Toolbar**: Build custom toolbars using ref methods and shadcn components
- **No built-in Upload**: Use shadcn's file upload or custom implementation
- **Lightweight**: ~500 lines vs 1500+ lines of the original multi-component version

This approach provides maximum flexibility while keeping the component simple and maintainable.

import type { Meta, StoryObj } from "@storybook/react"
import React from "react"
import {
  SignatureRoot,
  SignatureTabs,
  SignatureCanvas,
  SignatureUpload,
  SignatureToolbar,
} from "../../../components/custom/signature"

const meta: Meta<typeof SignatureRoot> = {
  title: "Components/Custom/Signature",
  component: SignatureRoot,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: "A flexible signature component supporting both drawing and file upload modes. Built with composable Lego-block architecture for maximum flexibility.",
      },
    },
  },
  argTypes: {
    disabled: {
      control: "boolean",
      description: "Disable the entire component",
    },
    // Hide these from controls
    defaultMode: { table: { disable: true } },
    mode: { table: { disable: true } },
    maxFiles: { table: { disable: true } },
    maxFileSize: { table: { disable: true } },
    acceptedFormats: { table: { disable: true } },
    showTabs: { table: { disable: true } },
    defaultStrokeColor: { table: { disable: true } },
    defaultStrokeWidth: { table: { disable: true } },
    value: { table: { disable: true } },
    defaultValue: { table: { disable: true } },

  },
}

export default meta
type Story = StoryObj<typeof meta>

/**
 * Interactive playground to test all signature configurations
 */
export const Playground: Story = {
  render: (args) => {
    return (
      <div className="w-full max-w-2xl">
        <SignatureRoot {...args}>
          <SignatureTabs />
          <SignatureCanvas />
          <SignatureUpload />
          <SignatureToolbar />
        </SignatureRoot>
      </div>
    )
  },
  args: {
    defaultMode: "draw",
    maxFiles: 10,
    maxFileSize: 5 * 1024 * 1024,
    disabled: false,
    showTabs: true,
  },
}

/**
 * Complete signature component with tabs (Draw/Upload modes)
 */
export const WithTabs: Story = {
  render: () => {
    return (
      <div className="w-full max-w-2xl">
        <SignatureRoot defaultMode="draw">
          <SignatureTabs />
          <SignatureCanvas />
          <SignatureUpload />
          <SignatureToolbar />
        </SignatureRoot>
      </div>
    )
  },
}

/**
 * Draw mode only - no tabs, just canvas and toolbar
 */
export const DrawModeOnly: Story = {
  render: () => {
    return (
      <div className="w-full max-w-2xl">
        <SignatureRoot defaultMode="draw" showTabs={false}>
          <SignatureCanvas width={600} height={300} />
          <SignatureToolbar />
        </SignatureRoot>
      </div>
    )
  },
}

/**
 * Upload mode only - no tabs, just upload area
 */
export const UploadModeOnly: Story = {
  render: () => {
    return (
      <div className="w-full max-w-2xl">
        <SignatureRoot defaultMode="upload" showTabs={false}>
          <SignatureUpload />
          <SignatureToolbar showColorPicker={false} showStrokeWidth={false} />
        </SignatureRoot>
      </div>
    )
  },
}

/**
 * Controlled component with external state management
 */
export const Controlled: Story = {
  render: () => {
    const [mode, setMode] = React.useState<"draw" | "upload">("draw")
    const [signature, setSignature] = React.useState<string | File | null>(null)

    return (
      <div className="space-y-4">
        <div className="flex gap-2">
          <button
            onClick={() => setMode("draw")}
            className="px-4 py-2 rounded bg-blue-600 text-white"
          >
            Switch to Draw
          </button>
          <button
            onClick={() => setMode("upload")}
            className="px-4 py-2 rounded bg-blue-600 text-white"
          >
            Switch to Upload
          </button>
          <button
            onClick={() => setSignature(null)}
            className="px-4 py-2 rounded bg-gray-600 text-white"
          >
            Clear
          </button>
        </div>

        <div className="w-full max-w-2xl">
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
        </div>

        <div className="text-sm text-gray-600">
          <strong>Current Mode:</strong> {mode}
          <br />
          <strong>Has Signature:</strong> {signature ? "Yes" : "No"}
        </div>
      </div>
    )
  },
}

/**
 * Custom canvas size and colors
 */
export const CustomStyling: Story = {
  render: () => {
    return (
      <div className="w-full max-w-3xl">
        <SignatureRoot defaultMode="draw" defaultStrokeColor="#EF4444" defaultStrokeWidth={4}>
          <SignatureTabs labels={{ draw: "Draw Signature", upload: "Upload Image" }} />
          <SignatureCanvas width={800} height={400} backgroundColor="#F9FAFB" />
          <SignatureUpload />
          <SignatureToolbar
            colors={["#000000", "#EF4444", "#3B82F6", "#10B981", "#F59E0B"]}
            strokeWidths={[2, 4, 6, 8, 10]}
          />
        </SignatureRoot>
      </div>
    )
  },
}

/**
 * Disabled state - no interaction allowed
 */
export const Disabled: Story = {
  render: () => {
    return (
      <div className="w-full max-w-2xl">
        <SignatureRoot disabled={true}>
          <SignatureTabs />
          <SignatureCanvas />
          <SignatureUpload />
          <SignatureToolbar />
        </SignatureRoot>
      </div>
    )
  },
}

/**
 * Minimal toolbar with limited options
 */
/**
 * Minimal toolbar - only essential actions
 */
export const MinimalToolbar: Story = {
  render: () => {
    return (
      <div className="w-full max-w-2xl">
        <SignatureRoot defaultMode="draw">
          <SignatureCanvas />
          <SignatureToolbar 
            showColorPicker={false} 
            showStrokeWidth={false}
            showUndo={false}
            showRedo={false}
          />
        </SignatureRoot>
      </div>
    )
  },
}

/**
 * Custom toolbar - showing granular control over toolbar actions
 */
export const CustomizableToolbar: Story = {
  render: () => {
    return (
      <div className="space-y-8">
        <div>
          <h3 className="text-sm font-semibold mb-2">Only Clear & Download</h3>
          <div className="w-full max-w-2xl">
            <SignatureRoot defaultMode="draw">
              <SignatureCanvas />
              <SignatureToolbar 
                showColorPicker={false}
                showStrokeWidth={false}
                showUndo={false}
                showRedo={false}
                showClear={true}
                showDownload={true}
              />
            </SignatureRoot>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold mb-2">Drawing Tools Only (No Undo/Redo)</h3>
          <div className="w-full max-w-2xl">
            <SignatureRoot defaultMode="draw">
              <SignatureCanvas />
              <SignatureToolbar 
                showColorPicker={true}
                showStrokeWidth={true}
                showUndo={false}
                showRedo={false}
                showClear={true}
                showDownload={true}
              />
            </SignatureRoot>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold mb-2">Read-only Mode (Download Only)</h3>
          <div className="w-full max-w-2xl">
            <SignatureRoot defaultMode="draw">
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
          </div>
        </div>
      </div>
    )
  },
}

/**
 * Upload with file restrictions
 */
export const RestrictedUpload: Story = {
  render: () => {
    return (
      <div className="w-full max-w-2xl">
        <SignatureRoot
          defaultMode="upload"
          maxFiles={1}
          maxFileSize={1 * 1024 * 1024} // 1MB
          acceptedFormats={["image/png", "image/jpeg"]}
        >
          <SignatureUpload />
          <SignatureToolbar showColorPicker={false} showStrokeWidth={false} />
        </SignatureRoot>
      </div>
    )
  },
}

/**
 * Form integration example
 */
export const FormIntegration: Story = {
  render: () => {
    const [formData, setFormData] = React.useState({
      name: "",
      email: "",
      signature: null as string | File | null,
    })

    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault()
      console.log("Form submitted:", formData)
      alert("Check console for form data")
    }

    return (
      <form onSubmit={handleSubmit} className="space-y-6 w-full max-w-2xl">
        <div>
          <label className="block text-sm font-medium mb-2">Name</label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full px-3 py-2 border rounded-md"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Email</label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full px-3 py-2 border rounded-md"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Signature *</label>
          <SignatureRoot
            value={formData.signature}
            onChange={(value) => setFormData({ ...formData, signature: value })}
          >
            <SignatureTabs />
            <SignatureCanvas />
            <SignatureUpload />
            <SignatureToolbar />
          </SignatureRoot>
        </div>

        <button
          type="submit"
          className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
        >
          Submit Form
        </button>
      </form>
    )
  },
}

/**
 * Compact size for mobile or small spaces
 */
export const CompactSize: Story = {
  render: () => {
    return (
      <div className="w-full max-w-md">
        <SignatureRoot defaultMode="draw">
          <SignatureTabs />
          <SignatureCanvas width={400} height={200} />
          <SignatureToolbar strokeWidths={[1, 2, 3]} />
        </SignatureRoot>
      </div>
    )
  },
}
/**
 * With event callbacks for tracking user interactions
 */
export const WithCallbacks: Story = {
  render: () => {
    const [events, setEvents] = React.useState<string[]>([])

    const addEvent = (event: string) => {
      setEvents((prev) => [...prev, `${new Date().toLocaleTimeString()}: ${event}`].slice(-10))
    }

    return (
      <div className="space-y-4">
        <div className="w-full max-w-2xl">
          <SignatureRoot
            onDrawStart={() => addEvent("✏️ Drawing started")}
            onDrawEnd={() => addEvent("✅ Drawing ended")}
            onBeforeClear={() => {
              const confirmed = window.confirm("Are you sure you want to clear?")
              if (!confirmed) {
                addEvent("❌ Clear cancelled")
              }
              return confirmed
            }}
            onClear={() => addEvent("🗑️ Canvas cleared")}
            onUndo={() => addEvent("↩️ Undo performed")}
            onRedo={() => addEvent("↪️ Redo performed")}
            onSave={(dataUrl) => addEvent(`💾 Saved (${dataUrl.length} bytes)`)}
            onEmpty={() => addEvent("⚪ Canvas is empty")}
            onNotEmpty={() => addEvent("🎨 Canvas has content")}
          >
            <SignatureTabs />
            <SignatureCanvas />
            <SignatureUpload />
            <SignatureToolbar />
          </SignatureRoot>
        </div>

        <div className="w-full max-w-2xl">
          <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-lg">
            <h3 className="text-sm font-semibold mb-2">Event Log:</h3>
            <div className="space-y-1 text-xs font-mono max-h-40 overflow-y-auto">
              {events.length === 0 ? (
                <p className="text-gray-500">No events yet. Start drawing!</p>
              ) : (
                events.map((event, index) => (
                  <div key={index} className="text-gray-700 dark:text-gray-300">
                    {event}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    )
  },
}

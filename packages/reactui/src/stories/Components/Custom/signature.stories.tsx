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
 * Form integration example with Accept button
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
      alert(`Form submitted successfully!\n\nName: ${formData.name}\nEmail: ${formData.email}\nSignature: ${formData.signature ? 'Provided' : 'Missing'}`)
    }

    return (
      <form onSubmit={handleSubmit} className="space-y-6 w-full max-w-2xl">
        <div>
          <label htmlFor="form-name" className="block text-sm font-medium mb-2">
            Name
          </label>
          <input
            id="form-name"
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full px-3 py-2 border rounded-md"
            required
            aria-required="true"
          />
        </div>

        <div>
          <label htmlFor="form-email" className="block text-sm font-medium mb-2">
            Email
          </label>
          <input
            id="form-email"
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full px-3 py-2 border rounded-md"
            required
            aria-required="true"
          />
        </div>

        <div>
          <label htmlFor="form-signature" className="block text-sm font-medium mb-2">
            Signature *
          </label>
          <div id="form-signature" role="group" aria-label="Signature input">
            <SignatureRoot
              value={formData.signature}
              onChange={(value) => setFormData({ ...formData, signature: value })}
              showAcceptButton={true}
              acceptButtonLabel="Accept"
              onAccept={(dataUrl) => {
                console.log("Signature accepted:", dataUrl.substring(0, 50) + "...")
                setFormData({ ...formData, signature: dataUrl })
              }}
            >
              <SignatureTabs />
              <SignatureCanvas />
              <SignatureUpload />
              <SignatureToolbar />
            </SignatureRoot>
          </div>
          <p className="text-xs text-gray-500 mt-2">
            Draw your signature and click "Accept" to confirm before submitting
          </p>
        </div>

        <button
          type="submit"
          disabled={!formData.signature}
          className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
          aria-disabled={!formData.signature}
        >
          Submit Form
        </button>
      </form>
    )
  },
}

/**
 * With Accept Button - for explicit signature confirmation
 */
export const WithAcceptButton: Story = {
  render: () => {
    const [status, setStatus] = React.useState<string>("Draw or upload your signature")

    return (
      <div className="space-y-4">
        <div className="w-full max-w-2xl">
          <SignatureRoot
            showAcceptButton={true}
            acceptButtonLabel="Accept Signature"
            onAccept={(dataUrl) => {
              setStatus(`✅ Signature accepted! Data URL length: ${dataUrl.length} characters`)
              console.log("Signature accepted:", dataUrl)
            }}
            onChange={(value) => {
              if (!value) {
                setStatus("Draw or upload your signature")
              }
            }}
          >
            <SignatureTabs />
            <SignatureCanvas />
            <SignatureUpload />
            <SignatureToolbar />
          </SignatureRoot>
        </div>

        <div className="w-full max-w-2xl p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
          <p className="text-sm">
            <strong>Status:</strong> {status}
          </p>
          <p className="text-xs text-gray-600 dark:text-gray-400 mt-2">
            The "Accept" button explicitly saves and confirms the signature. 
            Use this for forms where users must consciously confirm their signature.
          </p>
        </div>
      </div>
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
          <SignatureUpload />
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

/**
 * Upload Mode with Ref - Clear files programmatically after accepting
 */
export const UploadWithRefControl: Story = {
  render: () => {
    const signatureRef = React.useRef<any>(null)
    const [status, setStatus] = React.useState<string>("Upload a signature image")
    const [submittedSignatures, setSubmittedSignatures] = React.useState<string[]>([])

    const handleAccept = async (dataUrl: string) => {
      setStatus("✅ Signature accepted! Processing...")
      
      // Simulate API submission
      setTimeout(() => {
        setSubmittedSignatures(prev => [...prev, dataUrl])
        setStatus("✅ Signature submitted successfully! Upload another if needed.")
        
        // Clear the component for next signature
        if (signatureRef.current) {
          signatureRef.current.clear()
        }
      }, 1000)
    }

    return (
      <div className="space-y-4">
        <div className="w-full max-w-2xl">
          <SignatureRoot
            ref={signatureRef}
            defaultMode="upload"
            showAcceptButton={true}
            acceptButtonLabel="Accept & Submit"
            onAccept={handleAccept}
            onChange={(value) => {
              if (!value) {
                setStatus("Upload a signature image")
              } else {
                setStatus("Ready to accept signature")
              }
            }}
          >
            <SignatureTabs />
            <SignatureCanvas />
            <SignatureUpload />
            <SignatureToolbar />
          </SignatureRoot>
        </div>

        <div className="w-full max-w-2xl p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
          <p className="text-sm">
            <strong>Status:</strong> {status}
          </p>
          <p className="text-xs text-gray-600 dark:text-gray-400 mt-2">
            This example uses <code className="bg-white dark:bg-gray-800 px-1 rounded">ref.current.clear()</code> to 
            automatically clear uploaded files after accepting, allowing multiple sequential submissions.
          </p>
        </div>

        {submittedSignatures.length > 0 && (
          <div className="w-full max-w-2xl p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
            <h3 className="text-sm font-semibold mb-2">Submitted Signatures ({submittedSignatures.length}):</h3>
            <div className="grid grid-cols-3 gap-2">
              {submittedSignatures.map((sig, index) => (
                <div key={index} className="border rounded p-2 bg-white dark:bg-gray-800">
                  <img src={sig} alt={`Signature ${index + 1}`} className="w-full h-auto" />
                  <p className="text-xs text-center mt-1">#{index + 1}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    )
  },
}


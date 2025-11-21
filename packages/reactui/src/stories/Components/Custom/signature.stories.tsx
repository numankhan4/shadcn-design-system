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
      <div className="">
        <SignatureRoot {...args}>
          <SignatureTabs />
          <SignatureCanvas />
          <SignatureUpload />
          <SignatureToolbar />
        </SignatureRoot>
      </div>
    )
  },
    parameters: {
    docs: {
      description: {
        story: 'Play around with the props below to test different configurations of the Signature component.',
      },
      source: {
        code: `import * as React from "react";
      export default function Basic() {
        return (
          <SignatureRoot>
            <SignatureTabs />
            <SignatureCanvas />
            <SignatureUpload />
            <SignatureToolbar />
          </SignatureRoot>
        );
      }`,
      },
    },
  },
}

/**
 * Complete signature component with tabs (Draw/Upload modes)
 */
export const WithTabs: Story = {
  render: () => {
    return (
      <div className="">
        <SignatureRoot defaultMode="draw">
          <SignatureTabs />
          <SignatureCanvas />
          <SignatureUpload />
          <SignatureToolbar />
        </SignatureRoot>
      </div>
    )
  },
  parameters: {
    docs: {
      description: {
        story: 'Complete signature component with tabs for switching between Draw and Upload modes.',
      },
      source: {
        code: `import * as React from "react";
import {
  SignatureRoot,
  SignatureTabs,
  SignatureCanvas,
  SignatureUpload,
  SignatureToolbar,
} from "@c4/reactui";

export default function WithTabs() {
  return (
    <SignatureRoot defaultMode="draw">
      <SignatureTabs />
      <SignatureCanvas />
      <SignatureUpload />
      <SignatureToolbar />
    </SignatureRoot>
  );
}`,
      },
    },
  },
}

/**
 * Draw mode only - no tabs, just canvas and toolbar
 */
export const DrawModeOnly: Story = {
  render: () => {
    return (
      <div className="">
        <SignatureRoot defaultMode="draw" showTabs={false}>
          <SignatureCanvas width={600} height={300} />
          <SignatureToolbar />
        </SignatureRoot>
      </div>
    )
  },
  parameters: {
    docs: {
      description: {
        story: 'Draw mode only without tabs - perfect for simple signature capture.',
      },
      source: {
        code: `import * as React from "react";
import {
  SignatureRoot,
  SignatureCanvas,
  SignatureToolbar,
} from "@c4/reactui";

export default function DrawModeOnly() {
  return (
    <SignatureRoot defaultMode="draw" showTabs={false}>
      <SignatureCanvas width={600} height={300} />
      <SignatureToolbar />
    </SignatureRoot>
  );
}`,
      },
    },
  },
}

/**
 * Custom styling - Complete showcase of all styling possibilities
 */
export const CustomStyling: Story = {
  render: () => {
    return (
      <div className="w-full max-w-4xl space-y-8">
        <div className="space-y-2">
          <h2 className="text-2xl font-bold">Complete Styling Showcase</h2>
          <p className="text-sm text-muted-foreground">
            Demonstrates all available styling props for tabs, canvas, toolbar, and upload areas
          </p>
        </div>

        <SignatureRoot 
          defaultMode="draw" 
          defaultStrokeColor="#8B5CF6" 
          defaultStrokeWidth={5}
        >
          {/* Styled Tabs Container - Custom Underline Colors */}
          <SignatureTabs 
            labels={{ draw: "✍️ Draw Signature", upload: "📤 Upload Image" }}
            containerClassName="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-950/30 dark:to-pink-950/30"
            tabClassName="text-base font-semibold data-[state=active]:border-purple-500 data-[state=active]:text-purple-700 dark:data-[state=active]:border-purple-400 dark:data-[state=active]:text-purple-300"
          />

          {/* Styled Canvas Container */}
          <SignatureCanvas 
            width={800} 
            height={450} 
            backgroundColor="#FEFCE8"
            containerClassName="bg-gradient-to-b from-blue-50 to-indigo-50 dark:from-blue-950/20 dark:to-indigo-950/20 p-8"
            borderClassName="border-4 border-dashed border-purple-300 dark:border-purple-700 rounded-2xl  hover:border-purple-400 transition-colors duration-200"
          />

          {/* Styled Upload Area */}
          <SignatureUpload 
            width={900}
            height={450}
            containerClassName="bg-gradient-to-b from-blue-50 to-indigo-50 dark:from-blue-950/20 dark:to-indigo-950/20 p-8"
            dropzoneClassName="border-4 border-dashed border-blue-400 dark:border-blue-600 rounded-2xl hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all duration-200 shadow-xl"
            dropzoneText="Drop your signature image here or click the button below"
            uploadButtonVariant="default"
            uploadButtonClassName="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold px-8 py-3 rounded-xl shadow-lg transform hover:scale-105 transition-all duration-200"
          />

          {/* Styled Toolbar */}
          <SignatureToolbar
            colors={["#000000", "#8B5CF6", "#EC4899", "#10B981", "#F59E0B", "#EF4444", "#3B82F6"]}
            strokeWidths={[2, 3, 4, 5, 6, 8, 10, 12]}
            containerClassName="bg-purple-50 dark:bg-purple-900/20 border-t border-purple-200 rounded-b-lg py-3 px-4  flex justify-center gap-4 shadow-inner"
            buttonVariant="outline"
            buttonSize="default"
            buttonClassName=""
            acceptButtonVariant="default"
            acceptButtonClassName=""
            iconClassName="text-red-500 dark:text-ring-400"
          />
        </SignatureRoot>
      </div>
    )
  },
  parameters: {
    docs: {
      description: {
        story: 'Demonstrates all available styling props for complete customization.',
      },
      source: {
        code: `import * as React from "react";
import {
  SignatureRoot,
  SignatureTabs,
  SignatureCanvas,
  SignatureUpload,
  SignatureToolbar,
} from "@c4/reactui";

export default function CustomStyling() {
  return (
    <SignatureRoot 
      defaultMode="draw" 
      defaultStrokeColor="#8B5CF6" 
      defaultStrokeWidth={5}
    >
      <SignatureTabs 
        labels={{ draw: "✍️ Draw Signature", upload: "📤 Upload Image" }}
        containerClassName="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-950/30 dark:to-pink-950/30"
        tabClassName="text-base font-semibold data-[state=active]:border-purple-500 data-[state=active]:text-purple-700"
      />

      <SignatureCanvas 
        width={800} 
        height={450} 
        backgroundColor="#FEFCE8"
        containerClassName="bg-gradient-to-b from-blue-50 to-indigo-50 p-8"
        borderClassName="border-4 border-dashed border-purple-300 rounded-2xl hover:border-purple-400 transition-colors"
      />

      <SignatureUpload 
        width={900}
        height={450}
        containerClassName="bg-gradient-to-b from-blue-50 to-indigo-50 p-8"
        dropzoneClassName="border-4 border-dashed border-blue-400 rounded-2xl hover:bg-blue-50 transition-all shadow-xl"
        dropzoneText="Drop your signature image here or click the button below"
        uploadButtonClassName="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold px-8 py-3 rounded-xl shadow-lg"
      />

      <SignatureToolbar
        colors={["#000000", "#8B5CF6", "#EC4899", "#10B981", "#F59E0B", "#EF4444", "#3B82F6"]}
        strokeWidths={[2, 3, 4, 5, 6, 8, 10, 12]}
        containerClassName="bg-purple-50 dark:bg-purple-900/20 border-t border-purple-200 rounded-b-lg py-3 px-4"
      />
    </SignatureRoot>
  );
}`,
      },
    },
  },
}

/**
 * Disabled state - no interaction allowed
 */
export const Disabled: Story = {
  render: () => {
    return (
      <div className="">
        <SignatureRoot disabled={true}>
          <SignatureTabs />
          <SignatureCanvas />
          <SignatureUpload />
          <SignatureToolbar />
        </SignatureRoot>
      </div>
    )
  },
  parameters: {
    docs: {
      description: {
        story: 'Disabled state prevents all user interactions.',
      },
      source: {
        code: `import * as React from "react";
import {
  SignatureRoot,
  SignatureTabs,
  SignatureCanvas,
  SignatureUpload,
  SignatureToolbar,
} from "@c4/reactui";

export default function Disabled() {
  return (
    <SignatureRoot disabled={true}>
      <SignatureTabs />
      <SignatureCanvas />
      <SignatureUpload />
      <SignatureToolbar />
    </SignatureRoot>
  );
}`,
      },
    },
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
          <div className="">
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
          <div className="">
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
          <div className="">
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
  parameters: {
    docs: {
      description: {
        story: 'Control which toolbar buttons are visible for different use cases.',
      },
      source: {
        code: `import * as React from "react";
import {
  SignatureRoot,
  SignatureCanvas,
  SignatureToolbar,
} from "@c4/reactui";

// Only Clear & Download
export function MinimalToolbar() {
  return (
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
  );
}

// Drawing Tools Only (No Undo/Redo)
export function DrawingToolsOnly() {
  return (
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
  );
}

// Read-only Mode (Download Only)
export function ReadOnlyMode() {
  return (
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
  );
}`,
      },
    },
  },
}

/**
 * Upload with file restrictions
 */
export const RestrictedUpload: Story = {
  render: () => {
    return (
      <div className="">
        <SignatureRoot
          defaultMode="upload"
          maxFiles={1}
          maxFileSize={1 * 1024 * 1024} // 1MB
          acceptedFormats={["image/png", "image/jpeg"]}
        >
          <SignatureTabs />
          <SignatureCanvas />
          <SignatureUpload />
          <SignatureToolbar showColorPicker={false} showStrokeWidth={false} />
        </SignatureRoot>
      </div>
    )
  },
  parameters: {
    docs: {
      description: {
        story: 'Restrict file uploads with size and format limitations.',
      },
      source: {
        code: `import * as React from "react";
import {
  SignatureRoot,
  SignatureTabs,
  SignatureCanvas,
  SignatureUpload,
  SignatureToolbar,
} from "@c4/reactui";

export default function RestrictedUpload() {
  return (
    <SignatureRoot
      defaultMode="upload"
      maxFiles={1}
      maxFileSize={1 * 1024 * 1024} // 1MB
      acceptedFormats={["image/png", "image/jpeg"]}
    >
      <SignatureTabs />
      <SignatureCanvas />
      <SignatureUpload />
      <SignatureToolbar showColorPicker={false} showStrokeWidth={false} />
    </SignatureRoot>
  );
}`,
      },
    },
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
      <form onSubmit={handleSubmit} className="space-y-6 ">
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
  parameters: {
    docs: {
      description: {
        story: 'Integrate signature component into a form with controlled state.',
      },
      source: {
        code: `import * as React from "react";
import {
  SignatureRoot,
  SignatureTabs,
  SignatureCanvas,
  SignatureUpload,
  SignatureToolbar,
} from "@c4/reactui";

export default function FormIntegration() {
  const [formData, setFormData] = React.useState({
    name: "",
    email: "",
    signature: null,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert(\`Form submitted! Name: \${formData.name}, Email: \${formData.email}\`);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="name" className="block text-sm font-medium mb-2">
          Name
        </label>
        <input
          id="name"
          type="text"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className="w-full px-3 py-2 border rounded-md"
          required
        />
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-medium mb-2">
          Email
        </label>
        <input
          id="email"
          type="email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          className="w-full px-3 py-2 border rounded-md"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">
          Signature *
        </label>
        <SignatureRoot
          value={formData.signature}
          onChange={(value) => setFormData({ ...formData, signature: value })}
          showAcceptButton={true}
          acceptButtonLabel="Accept"
          onAccept={(dataUrl) => {
            setFormData({ ...formData, signature: dataUrl });
          }}
        >
          <SignatureTabs />
          <SignatureCanvas />
          <SignatureUpload />
          <SignatureToolbar />
        </SignatureRoot>
      </div>

      <button
        type="submit"
        disabled={!formData.signature}
        className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-gray-400"
      >
        Submit Form
      </button>
    </form>
  );
}`,
      },
    },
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
  parameters: {
    docs: {
      description: {
        story: 'Compact version optimized for mobile or small spaces.',
      },
      source: {
        code: `import * as React from "react";
import {
  SignatureRoot,
  SignatureTabs,
  SignatureCanvas,
  SignatureUpload,
  SignatureToolbar,
} from "@c4/reactui";

export default function CompactSize() {
  return (
    <SignatureRoot defaultMode="draw">
      <SignatureTabs />
      <SignatureCanvas width={400} height={200} />
      <SignatureUpload />
      <SignatureToolbar strokeWidths={[1, 2, 3]} />
    </SignatureRoot>
  );
}`,
      },
    },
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
        <div className="">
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

        <div className="">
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
  parameters: {
    docs: {
      description: {
        story: 'Track user interactions with event callbacks.',
      },
      source: {
        code: `import * as React from "react";
import {
  SignatureRoot,
  SignatureTabs,
  SignatureCanvas,
  SignatureUpload,
  SignatureToolbar,
} from "@c4/reactui";

export default function WithCallbacks() {
  const [events, setEvents] = React.useState([]);

  const addEvent = (event) => {
    setEvents((prev) => [...prev, \`\${new Date().toLocaleTimeString()}: \${event}\`].slice(-10));
  };

  return (
    <div className="space-y-4">
      <SignatureRoot
        onDrawStart={() => addEvent("✏️ Drawing started")}
        onDrawEnd={() => addEvent("✅ Drawing ended")}
        onBeforeClear={() => {
          const confirmed = window.confirm("Are you sure you want to clear?");
          if (!confirmed) addEvent("❌ Clear cancelled");
          return confirmed;
        }}
        onClear={() => addEvent("🗑️ Canvas cleared")}
        onUndo={() => addEvent("↩️ Undo performed")}
        onRedo={() => addEvent("↪️ Redo performed")}
        onSave={(dataUrl) => addEvent(\`💾 Saved (\${dataUrl.length} bytes)\`)}
        onEmpty={() => addEvent("⚪ Canvas is empty")}
        onNotEmpty={() => addEvent("🎨 Canvas has content")}
      >
        <SignatureTabs />
        <SignatureCanvas />
        <SignatureUpload />
        <SignatureToolbar />
      </SignatureRoot>

      <div className="p-4 bg-gray-50 rounded-lg">
        <h3 className="text-sm font-semibold mb-2">Event Log:</h3>
        <div className="space-y-1 text-xs font-mono max-h-40 overflow-y-auto">
          {events.length === 0 ? (
            <p className="text-gray-500">No events yet. Start drawing!</p>
          ) : (
            events.map((event, index) => (
              <div key={index}>{event}</div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}`,
      },
    },
  },
}




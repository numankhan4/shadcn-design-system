import type { Meta, StoryObj } from "@storybook/react"
import React, { useRef, useState } from "react"
import { SignaturePro, type SignatureProRef } from "../../../../components/variants/signature/signature-pro"
import { Button } from "../../../../components/ui/Button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../../../components/ui/card"

const meta: Meta<typeof SignaturePro> = {
  title: 'Variants/SignaturePro',
  component: SignaturePro,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Complete signature component with built-in tabs (Draw/Upload), toolbar controls, and card-based UI. Features velocity-based stroke width, undo/redo, responsive canvas, color picker, and stroke width selector. Matches Figma design with tabs at top and toolbar at bottom.",
      },
    },
  },
  argTypes: {
    width: {
      control: "number",
      description: "Canvas width in pixels",
      table: { defaultValue: { summary: "480" } },
    },
    height: {
      control: "number",
      description: "Canvas height in pixels",
      table: { defaultValue: { summary: "302" } },
    },
    defaultStrokeColor: {
      control: "color",
      description: "Default drawing stroke color",
      table: { defaultValue: { summary: "#000000" } },
    },
    defaultStrokeWidth: {
      control: { type: "range", min: 1, max: 10, step: 1 },
      description: "Default drawing stroke width",
      table: { defaultValue: { summary: "2" } },
    },
    backgroundColor: {
      control: "color",
      description: "Canvas background color",
      table: { defaultValue: { summary: "transparent" } },
    },
    disabled: {
      control: "boolean",
      description: "Disable drawing",
      table: { defaultValue: { summary: "false" } },
    },
    responsive: {
      control: "boolean",
      description: "Enable responsive mode",
      table: { defaultValue: { summary: "true" } },
    },
    maintainAspectRatio: {
      control: "boolean",
      description: "Maintain aspect ratio when responsive",
      table: { defaultValue: { summary: "true" } },
    },
    velocityBased: {
      control: "boolean",
      description: "Enable velocity-based stroke width",
      table: { defaultValue: { summary: "true" } },
    },
    showTabs: {
      control: "boolean",
      description: "Show Draw/Upload tabs",
      table: { defaultValue: { summary: "true" } },
    },
    showColorPicker: {
      control: "boolean",
      description: "Show color picker in toolbar",
      table: { defaultValue: { summary: "true" } },
    },
    showStrokeWidth: {
      control: "boolean",
      description: "Show stroke width selector in toolbar",
      table: { defaultValue: { summary: "true" } },
    },
    showUndo: {
      control: "boolean",
      description: "Show undo button",
      table: { defaultValue: { summary: "true" } },
    },
    showRedo: {
      control: "boolean",
      description: "Show redo button",
      table: { defaultValue: { summary: "true" } },
    },
    showClear: {
      control: "boolean",
      description: "Show clear button",
      table: { defaultValue: { summary: "true" } },
    },
    showDownload: {
      control: "boolean",
      description: "Show download button",
      table: { defaultValue: { summary: "true" } },
    },
    defaultMode: {
      control: "select",
      options: ["draw", "upload"],
      description: "Default mode (draw or upload)",
      table: { defaultValue: { summary: "draw" } },
    },
  },
}

export default meta
type Story = StoryObj<typeof meta>

/**
 * Interactive playground to test all SignaturePro configurations
 */
export const Default: Story = {
  args: {
    width: 480,
    height: 302,
    defaultStrokeColor: "#000000",
    defaultStrokeWidth: 2,
    backgroundColor: "transparent",
    disabled: false,
    responsive: true,
    maintainAspectRatio: true,
    velocityBased: true,
    showTabs: true,
    showColorPicker: true,
    showStrokeWidth: true,
    showUndo: true,
    showRedo: true,
    showClear: true,
    showDownload: true,
  },
  render: (args) => {
    return (
      <div className="w-full max-w-2xl">
        <SignaturePro {...args} />
      </div>
    )
  },
}

/**
 * Basic usage - component with all built-in features
 */
export const Basic: Story = {
  render: () => {
    return <SignaturePro />
  },
}

/**
 * External control via ref - programmatic access to signature methods
 */
export const WithExternalControls: Story = {
  render: () => {
    const signatureRef = useRef<SignatureProRef>(null)

    return (
      <div className="space-y-4">
        <SignaturePro ref={signatureRef} />
        <Card className="max-w-2xl">
          <CardHeader>
            <CardTitle>External Controls</CardTitle>
            <CardDescription>Control the signature programmatically via ref</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            <Button 
              variant="outline" 
              onClick={() => signatureRef.current?.clear()}
            >
              Clear (External)
            </Button>
            <Button 
              variant="outline" 
              onClick={() => signatureRef.current?.undo()}
            >
              Undo (External)
            </Button>
            <Button 
              variant="outline" 
              onClick={() => signatureRef.current?.redo()}
            >
              Redo (External)
            </Button>
            <Button 
              onClick={async () => {
                const dataUrl = await signatureRef.current?.save()
                if (dataUrl) {
                  console.log("Signature saved:", dataUrl)
                  alert("Check console for signature data URL")
                }
              }}
            >
              Save (External)
            </Button>
            <Button 
              variant="secondary"
              onClick={() => {
                signatureRef.current?.setStrokeColor("#3B82F6")
              }}
            >
              Set Blue Color
            </Button>
            <Button 
              variant="secondary"
              onClick={() => {
                signatureRef.current?.setStrokeWidth(5)
              }}
            >
              Set Width 5px
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  },
}

/**
 * Without tabs - draw mode only with toolbar
 */
export const WithoutTabs: Story = {
  render: () => {
    return (
      <SignaturePro showTabs={false} />
    )
  },
}

/**
 * Minimal toolbar - only essential buttons
 */
export const MinimalToolbar: Story = {
  render: () => {
    return (
      <SignaturePro 
        showColorPicker={false}
        showStrokeWidth={false}
        showUndo={false}
        showRedo={false}
      />
    )
  },
}

/**
 * Custom colors and stroke widths
 */
export const CustomOptions: Story = {
  render: () => {
    return (
      <SignaturePro 
        defaultStrokeColor="#8B5CF6"
        defaultStrokeWidth={4}
        colors={["#000000", "#3B82F6", "#8B5CF6", "#EC4899", "#F59E0B"]}
        strokeWidths={[2, 4, 6, 8, 10]}
      />
    )
  },
}

/**
 * Start in upload mode
 */
export const UploadMode: Story = {
  render: () => {
    return <SignaturePro defaultMode="upload" />
  },
}

/**
 * Responsive canvas that adapts to mobile screens
 */
export const Responsive: Story = {
  render: () => {
    return (
      <div className="w-full">
        <SignaturePro 
          responsive
          maintainAspectRatio
        />
      </div>
    )
  },
}

/**
 * Disabled state - no drawing allowed
 */
export const Disabled: Story = {
  render: () => {
    return <SignaturePro disabled />
  },
}

/**
 * With custom background color
 */
export const CustomBackground: Story = {
  render: () => {
    return (
      <SignaturePro 
        backgroundColor="#F3F4F6"
        defaultStrokeColor="#000000"
      />
    )
  },
}

/**
 * Velocity-based stroke width - faster strokes are thinner
 */
export const VelocityBased: Story = {
  render: () => {
    const [velocityBased, setVelocityBased] = React.useState(true)

    return (
      <div className="space-y-4">
        <SignaturePro 
          velocityBased={velocityBased}
          defaultStrokeColor="#000000"
          defaultStrokeWidth={2}
        />
        <Card className="max-w-2xl">
          <CardContent className="pt-6">
            <div className="flex gap-2">
              <Button 
                variant={velocityBased ? "default" : "outline"}
                onClick={() => setVelocityBased(true)}
              >
                Velocity-Based On
              </Button>
              <Button 
                variant={!velocityBased ? "default" : "outline"}
                onClick={() => setVelocityBased(false)}
              >
                Velocity-Based Off
              </Button>
            </div>
            <p className="text-sm text-muted-foreground mt-4">
              {velocityBased 
                ? "Draw slowly for thicker lines, quickly for thinner lines" 
                : "Uniform stroke width regardless of speed"}
            </p>
          </CardContent>
        </Card>
      </div>
    )
  },
}

/**
 * With callbacks
 */
export const WithCallbacks: Story = {
  render: () => {
    return (
      <SignaturePro 
        onDrawStart={() => console.log("Drawing started")}
        onDrawEnd={() => console.log("Drawing ended")}
        onModeChange={(mode) => console.log("Mode changed to:", mode)}
        onEmpty={() => console.log("Canvas is empty")}
        onNotEmpty={() => console.log("Canvas has content")}
        onFileUpload={(file) => console.log("File uploaded:", file.name)}
      />
    )
  },
}

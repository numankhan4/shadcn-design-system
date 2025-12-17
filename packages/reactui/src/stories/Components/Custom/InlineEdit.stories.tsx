import type { Meta, StoryObj } from "@storybook/react"
import * as React from "react"
import { InlineEdit } from "../../../components/custom/inline-edit/inline-edit"
import { Input } from "../../../components/ui/Input"
import { Textarea } from "../../../components/ui/textarea"
import { cn } from "../../../utils/cn"

// Helper component for InlineEditableTextfield (without action buttons)
const InlineEditableTextfield = ({
  testId,
  ...props
}: React.ComponentProps<typeof InlineEdit> & { testId?: string }) => {
  return <InlineEdit hideActionButtons {...props} />
}

const meta: Meta<typeof InlineEdit> = {
  title: "Components/Custom/InlineEdit",
  component: InlineEdit,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component: `A versatile inline edit component that allows users to edit text directly in place with a seamless user experience. Supports multiple interaction modes, validation, and comprehensive customization options.

## Features
- 🎨 Custom render props for read and edit views
- 📏 Flexible layout with full container width support
- 🎯 Multiple input types: text field, text area, select, and more
- ⌨️ Keyboard navigation (Enter to save, Escape to cancel)
- ✅ Built-in validation and required field support
- 🔒 Disabled and loading states
- ♿ Full accessibility support
- 🎭 Controlled and uncontrolled modes

## Usage

\`\`\`tsx
import { InlineEdit } from "@c4/reactui"

// Text field with custom views
<InlineEdit
  defaultValue="Team name"
  label="Team name"
  editButtonLabel="Team name"
  editView={({ errorMessage, ...fieldProps }) => (
    <Input {...fieldProps} autoFocus />
  )}
  readView={() => <div>Team name</div>}
  onConfirm={(value) => console.log("Saved:", value)}
/>

// Text area
<InlineEdit
  defaultValue="Description"
  editView={({ errorMessage, ...fieldProps }, ref) => (
    <Textarea {...fieldProps} ref={ref} />
  )}
  readView={() => <div>Description</div>}
  onConfirm={(value) => console.log("Saved:", value)}
  keepEditViewOpenOnBlur
  readViewFitContainerWidth
/>

// Without action buttons
<InlineEdit
  defaultValue="Quick edit"
  hideActionButtons
  onConfirm={(value) => console.log("Saved:", value)}
/>
\`\`\`

## Keyboard Shortcuts
- **Enter**: Save changes
- **Escape**: Cancel editing
- **Space/Enter** (when not editing): Start editing
`,
      },
    },
  },
  argTypes: {
    size: {
      control: "select",
      options: ["xs", "sm", "base", "lg", "xl"],
      description: "Size variant for the component",
      table: {
        defaultValue: { summary: "base" },
      },
    },
    iconMode: {
      control: "boolean",
      description: "Use icon-only action buttons (✓/✕) instead of text buttons",
      table: {
        defaultValue: { summary: "false" },
      },
    },
    hideActionButtons: {
      control: "boolean",
      description: "Hide action buttons - auto-saves on blur or Enter",
      table: {
        defaultValue: { summary: "false" },
      },
    },
    disabled: {
      control: "boolean",
      description: "Disable the inline edit component",
      table: {
        defaultValue: { summary: "false" },
      },
    },
    readViewFitContainerWidth: {
      control: "boolean",
      description: "Make read view span full container width",
      table: {
        defaultValue: { summary: "false" },
      },
    },
    keepEditViewOpenOnBlur: {
      control: "boolean",
      description: "Prevent closing edit view on blur (useful for textareas)",
      table: {
        defaultValue: { summary: "false" },
      },
    },
    required: {
      control: "boolean",
      description: "Mark field as required with validation",
      table: {
        defaultValue: { summary: "false" },
      },
    },
    autoFocusOnEdit: {
      control: "boolean",
      description: "Auto-focus input when entering edit mode",
      table: {
        defaultValue: { summary: "true" },
      },
    },
  },
  args: {
    size: "base",
    iconMode: false,
    hideActionButtons: false,
    disabled: false,
    readViewFitContainerWidth: false,
    keepEditViewOpenOnBlur: false,
    required: false,
    autoFocusOnEdit: true,
  },
}

export default meta
type Story = StoryObj<typeof meta>

/**
 * Interactive playground to test all inline edit configurations and behaviors
 */
export const Playground: Story = {
  render: (args) => {
    const initialValue = "Edit me!"
    const [editValue, setEditValue] = React.useState(initialValue)

    return (
      <div className="space-y-4 max-w-md p-3 rounded-md bg-background">
        <div>
          <label className="text-sm font-medium mb-2 block">Editable Field</label>
          <InlineEdit
            {...args}
            value={editValue}
            onChange={setEditValue}
            label="Editable Field"
            editButtonLabel={editValue || initialValue}
            className="bg-background"
            editView={({ errorMessage, ...fieldProps }) => (
              <Input {...fieldProps} autoFocus className="w-full rounded-none rounded-t-md rounded-bl-md focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:border-[var(--input)]" />
            )}
            readView={() => (
              <div className="px-3 py-2 min-h-9 flex items-center">
                {editValue || initialValue}
              </div>
            )}
            onConfirm={(value) => setEditValue(value)}
            validate={args.required ? (value) => {
              if (!value || value.trim() === "") {
                return "This field is required"
              }
              return true
            } : undefined}
          />
        </div>
        <div className="text-sm text-muted-foreground">
          Current value: <strong>{editValue}</strong>
        </div>
        <div className="text-xs text-muted-foreground mt-4 p-3 bg-muted rounded-md">
          <p className="font-medium mb-2">Try the controls above to:</p>
          <ul className="list-disc list-inside space-y-1">
            <li>Change size variants (xs, sm, base, lg, xl)</li>
            <li>Toggle icon mode for compact buttons</li>
            <li>Hide action buttons for auto-save behavior</li>
            <li>Enable/disable the component</li>
            <li>Test required field validation</li>
          </ul>
        </div>
      </div>
    )
  },
}

/**
 * Basic text field inline edit - the default and most common use case.
 * Uses custom editView and readView for complete control over rendering.
 */
export const TextField: Story = {
  render: () => {
    const initialValue = "Team name"
    const [editValue, setEditValue] = React.useState(initialValue)

    return (
      <div className="space-y-4 max-w-md p-3 rounded-md bg-background">
        <div>
          <label className="text-sm font-medium mb-2 block">Team name</label>
          <InlineEdit
            value={editValue}
            onChange={setEditValue}
            label="Team name"
            editButtonLabel={editValue || initialValue}
            className="bg-background"
            editView={({ errorMessage, ...fieldProps }) => (
              <Input {...fieldProps} autoFocus className="w-full rounded-none rounded-t-md rounded-bl-md focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:border-[var(--input)]" />
            )}
            readView={() => (
              <div className="px-3 py-2 min-h-9 flex items-center">
                {editValue || initialValue}
              </div>
            )}
            onConfirm={(value) => setEditValue(value)}
          />
        </div>
        <div className="text-sm text-muted-foreground">
          Current value: <strong>{editValue}</strong>
        </div>
      </div>
    )
  },
}

/**
 * Icon-only action buttons - compact variant with tick/cross icons instead of text buttons.
 * Perfect for tight spaces or minimalist designs. Uses iconMode prop.
 */
export const TextFieldIconMode: Story = {
  render: () => {
    const initialValue = "Team name"
    const [editValue, setEditValue] = React.useState(initialValue)

    return (
      <div className="space-y-4 max-w-sm p-3 rounded-md bg-background">
        <div>
          <label className="text-sm font-medium mb-2 block">Team name (icon buttons)</label>
          <InlineEdit
            value={editValue}
            onChange={setEditValue}
            label="Team name"
            editButtonLabel={editValue || initialValue}
            iconMode
            className="bg-background"
            editView={({ errorMessage, ...fieldProps }) => (
              <Input {...fieldProps} autoFocus className="w-full rounded-none rounded-t-md rounded-bl-md focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:border-[var(--input)]" />
            )}
            readView={() => (
              <div className="px-3 py-2 min-h-9 flex items-center">
                {editValue || initialValue}
              </div>
            )}
            onConfirm={(value) => setEditValue(value)}
          />
        </div>
        <div className="text-sm text-muted-foreground">
          Compact icon-only buttons (✓ and ✕)
        </div>
      </div>
    )
  },
}

/**
 * All available sizes - demonstrates xs, sm, base (default), lg, and xl sizes.
 * Each size adjusts font size, spacing, and input height proportionally.
 */
export const SizesShowcase: Story = {
  render: () => {
    const [values, setValues] = React.useState({
      xs: "Extra small",
      sm: "Small",
      base: "Base (default)",
      lg: "Large",
      xl: "Extra large",
    })

    const updateValue = (size: keyof typeof values, newValue: string) => {
      setValues((prev) => ({ ...prev, [size]: newValue }))
    }

    return (
      <div className="space-y-6 max-w-2xl p-3 rounded-md bg-background">
        <h3 className="text-lg font-semibold">Size Variants</h3>
        
        {/* XS Size */}
        <div>
          <label className="text-xs font-medium mb-1 block">Extra Small (xs)</label>
          <InlineEdit
            size="xs"
            value={values.xs}
            onChange={(val) => updateValue("xs", val)}
            label="Extra small field"
            editButtonLabel={values.xs}
            className="bg-background"
            editView={({ errorMessage, ...fieldProps }) => (
              <Input {...fieldProps} autoFocus className="w-full rounded-none rounded-t-md rounded-bl-md focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:border-[var(--input)]" />
            )}
            readView={() => (
              <div className="px-2 py-1 min-h-6 flex items-center text-xs">
                {values.xs}
              </div>
            )}
            onConfirm={(value) => updateValue("xs", value)}
          />
        </div>

        {/* SM Size */}
        <div>
          <label className="text-sm font-medium mb-1 block">Small (sm)</label>
          <InlineEdit
            size="sm"
            value={values.sm}
            onChange={(val) => updateValue("sm", val)}
            label="Small field"
            editButtonLabel={values.sm}
            className="bg-background"
            editView={({ errorMessage, ...fieldProps }) => (
              <Input {...fieldProps} autoFocus className="w-full rounded-none rounded-t-md rounded-bl-md focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:border-[var(--input)]" />
            )}
            readView={() => (
              <div className="px-2.5 py-1 min-h-8 flex items-center text-sm">
                {values.sm}
              </div>
            )}
            onConfirm={(value) => updateValue("sm", value)}
          />
        </div>

        {/* Base Size (default) */}
        <div>
          <label className="text-base font-medium mb-2 block">Base / Default (base)</label>
          <InlineEdit
            size="base"
            value={values.base}
            onChange={(val) => updateValue("base", val)}
            label="Base field"
            editButtonLabel={values.base}
            className="bg-background"
            editView={({ errorMessage, ...fieldProps }) => (
              <Input {...fieldProps} autoFocus className="w-full rounded-none rounded-t-md rounded-bl-md focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:border-[var(--input)]" />
            )}
            readView={() => (
              <div className="px-3 py-2 min-h-9 flex items-center text-base">
                {values.base}
              </div>
            )}
            onConfirm={(value) => updateValue("base", value)}
          />
        </div>

        {/* LG Size */}
        <div>
          <label className="text-lg font-medium mb-2 block">Large (lg)</label>
          <InlineEdit
            size="lg"
            value={values.lg}
            onChange={(val) => updateValue("lg", val)}
            label="Large field"
            editButtonLabel={values.lg}
            className="bg-background"
            editView={({ errorMessage, ...fieldProps }) => (
              <Input {...fieldProps} autoFocus className="w-full rounded-none rounded-t-md rounded-bl-md focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:border-[var(--input)]" />
            )}
            readView={() => (
              <div className="px-3.5 py-2 min-h-10 flex items-center text-lg">
                {values.lg}
              </div>
            )}
            onConfirm={(value) => updateValue("lg", value)}
          />
        </div>

        {/* XL Size */}
        <div>
          <label className="text-xl font-medium mb-2 block">Extra Large (xl)</label>
          <InlineEdit
            size="xl"
            value={values.xl}
            onChange={(val) => updateValue("xl", val)}
            label="Extra large field"
            editButtonLabel={values.xl}
            className="bg-background"
            editView={({ errorMessage, ...fieldProps }) => (
              <Input {...fieldProps} autoFocus className="w-full rounded-none rounded-t-md rounded-bl-md focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:border-[var(--input)]" />
            )}
            readView={() => (
              <div className="px-4 py-2.5 min-h-12 flex items-center text-xl">
                {values.xl}
              </div>
            )}
            onConfirm={(value) => updateValue("xl", value)}
          />
        </div>

        <div className="pt-4 border-t">
          <p className="text-sm text-muted-foreground">
            All sizes maintain consistent spacing ratios and visual hierarchy.
          </p>
        </div>
      </div>
    )
  },
}

/**
 * Text area for multi-line input. Uses keepEditViewOpenOnBlur to prevent
 * accidental closure when clicking inside the textarea.
 */
export const TextArea: Story = {
  render: () => {
    const initialValue = "Enter your feedback here..."
    const [editValue, setEditValue] = React.useState(initialValue)

    return (
      <div className="space-y-4 max-w-2xl p-3 rounded-md bg-background">
        <div>
          <label className="text-sm font-medium mb-2 block">Send feedback</label>
          <InlineEdit
            value={editValue}
            onChange={setEditValue}
            label="Send feedback"
            editButtonLabel={editValue || initialValue}
            className="bg-background"
            editView={({ errorMessage, ...fieldProps }, ref) => (
              <Textarea
                {...fieldProps}
                ref={ref as React.Ref<HTMLTextAreaElement>}
                className="min-h-32 rounded-none rounded-t-md rounded-bl-md focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:border-[var(--input)]"
              />
            )}
            readView={() => (
              <div className="px-3 py-2 min-h-32 whitespace-pre-wrap">
                {editValue || initialValue}
              </div>
            )}
            onConfirm={setEditValue}
            keepEditViewOpenOnBlur
            readViewFitContainerWidth
            alignItems="start"
          />
        </div>
        <div className="text-sm text-muted-foreground">
          Click inside the textarea - it won't close on blur
        </div>
      </div>
    )
  },
}


/**
 * Custom styled text field with enhanced visual design.
 * Demonstrates using custom CSS and styling in editView.
 */
// export const Customization: Story = {
//   render: () => {
//     const initialValue = "Custom styled text"
//     const [editValue, setEditValue] = React.useState(initialValue)

//     return (
//       <div className="space-y-4 max-w-md p-3 rounded-md bg-background">
//         <div>
//           <label className="text-sm font-medium mb-2 block">Custom Text</label>
//           <InlineEdit
//             value={editValue}
//             onChange={setEditValue}
//             editButtonLabel={editValue || initialValue}
//             saveButtonLabel={"Apply"}
//             cancelButtonLabel={"Discard"}
//             saveButtonClassName="bg-emerald-600 hover:bg-emerald-700 text-white rounded-md shadow-sm"
//             cancelButtonClassName="border border-muted bg-destructive text-white hover:bg-muted rounded-md"
//             saveButtonProps={{ title: 'Apply changes' }}
//             cancelButtonProps={{ title: 'Discard changes' }}
//             saveButtonSize="lg"
//             cancelButtonSize="lg"
//             className="bg-background"
//             editView={({ errorMessage, ...fieldProps }) => (
//               <Input
//                 {...fieldProps}
//                 autoFocus
//                 className={cn(
//                   "w-full font-semibold text-lg rounded-none rounded-t-md rounded-bl-md",
//                   "border-2 border-primary/50 focus-visible:border-primary focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:border-[var(--input)]",
//                   "bg-card"
//                 )}
//               />
//             )}
//             readView={() => (
//               <div
//                 data-testid="read-view"
//                 className="px-3 py-2 font-semibold text-lg text-primary"
//               >
//                 {editValue || initialValue}
//               </div>
//             )}
//             onConfirm={(value) => {
//               setEditValue(value)
//             }}
//           />
//         </div>
//         <div className="max-w-md mt-6 space-y-3">
//         <h4 className="text-sm font-medium">Notes</h4>
//         <ul className="text-xs list-disc pl-4 space-y-1 text-muted-foreground">
//           <li>Action buttons now support independent sizes (saveButtonSize / cancelButtonSize).</li>
//           <li>Use class overrides to adjust colors, radius, spacing beyond provided size presets.</li>
//           <li>Text styling of the input remains fully customizable via editView render prop.</li>
//         </ul>
//         </div>
//       </div>
//     )
//   },
// }

/**
 * Without action buttons - auto-saves on Enter or blur.
 * Perfect for quick inline editing without confirmation.
 */
export const NoActionButtons: Story = {
  render: () => {
    const placeholderLabel = "Enter postcode"
    const [editValue, setEditValue] = React.useState("")

    return (
      <div className="space-y-4 max-w-md p-3 rounded-md bg-background">
        <h3 className="text-lg font-semibold mb-2">No Action Buttons (Auto-save)</h3>
        <InlineEditableTextfield
          testId="editable-text-field"
          value={editValue}
          onChange={setEditValue}
          label="Postcode"
          editButtonLabel={editValue || placeholderLabel}
          onConfirm={(value) => setEditValue(value)}
          placeholder={placeholderLabel}
          hideActionButtons
          className="bg-background"
          editView={({ errorMessage, ...fieldProps }) => (
            <Input {...fieldProps} autoFocus className="w-full focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:border-[var(--input)]" />
          )}
          readView={() => (
            <div className="px-3 py-2 min-h-9 text-muted-foreground">
              {editValue || placeholderLabel}
            </div>
          )}
        />
      </div>
    )
  },
}

/**
 * With validation - validates email format before saving.
 * Shows error message for invalid input.
 */
export const Validation: Story = {
  render: () => {
    const placeholderLabel = "Enter email"
    const [editValue, setEditValue] = React.useState("user@example.com")

    return (
      <div className="space-y-4 max-w-md p-3 rounded-md bg-background">
        <h3 className="text-lg font-semibold mb-2">Email Validation</h3>
        <InlineEdit
          value={editValue}
          onChange={setEditValue}
          label="Email"
          editButtonLabel={editValue || placeholderLabel}
          className="bg-background"
            editView={({ errorMessage, ...fieldProps }) => (
            <div className="w-full">
              <Input
                {...fieldProps}
                autoFocus
                className={cn(
                  "w-full rounded-none rounded-t-md rounded-b-md focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:border-[var(--input)]",
                  fieldProps.isInvalid && "border-destructive"
                )}
              />
              {fieldProps.isInvalid && (
                <p className="text-xs text-destructive mt-1">
                  {errorMessage}
                </p>
              )}
            </div>
          )}
          readView={() => (
            <div className="px-3 py-2 min-h-9 flex items-center">
              {editValue || placeholderLabel}
            </div>
          )}
          onConfirm={(value) => setEditValue(value)}
          validate={(value) => {
            if (!value.includes("@")) {
              return "Please enter a valid email address"
            }
            return true
          }}
          placeholder={placeholderLabel}
        />
      </div>
    )
  },
}

/**
 * Required field with validation - shows error if field is empty.
 * Demonstrates required prop with custom error display and inline error popup.
 */
export const RequiredField: Story = {
  render: () => {
    const initialValue = "Required description"
    const [editValue, setEditValue] = React.useState(initialValue)

    const validate = (value: string) => {
      if (!value || value.trim() === "") {
        return "This field is required"
      }
      return true
    }

    return (
      <div className="space-y-4 max-w-md p-3 rounded-md bg-background">
        <h3 className="text-lg font-semibold mb-2">Required Field</h3>
        <InlineEdit
          value={editValue}
          onChange={setEditValue}
          label="Description"
          editButtonLabel={editValue || initialValue}
          className="bg-background"
          editView={({ errorMessage, ...fieldProps }) => (
            <div className="relative w-full">
              <Input
                {...fieldProps}
                data-testid="edit-view"
                autoFocus
                className={cn(
                  "w-full rounded-none rounded-t-md rounded-bl-md focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:border-[var(--input)]",
                  fieldProps.isInvalid && "border-destructive pr-10"
                )}
              />
              {fieldProps.isInvalid && (
                <div className="absolute right-3 top-1/2 -translate-y-1/2">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    className="text-destructive"
                    aria-label="error"
                  >
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M8 14A6 6 0 108 2a6 6 0 000 12zm0-1.5A4.5 4.5 0 118 3.5a4.5 4.5 0 010 9zM8 4.75a.75.75 0 01.75.75v3a.75.75 0 01-1.5 0v-3A.75.75 0 018 4.75zM8 11a.75.75 0 100-1.5.75.75 0 000 1.5z"
                      fill="currentColor"
                    />
                  </svg>
                </div>
              )}
              {fieldProps.isInvalid && errorMessage && (
                <div
                  id="error-message"
                  className="absolute top-full left-0 mt-1 p-2 bg-destructive border border-destructive/20 rounded-md text-xs text-destructive z-10 min-w-[200px]"
                >
                  {errorMessage}
                </div>
              )}
            </div>
          )}
          readView={() => (
            <div data-testid="read-view" className="px-3 py-2 min-h-9">
              {editValue}
            </div>
          )}
          onConfirm={(value) => setEditValue(value)}
          validate={validate}
          required
        />
        <div className="text-sm text-muted-foreground">
          Try clearing the field to see validation error
        </div>
      </div>
    )
  },
}

/**
 * Complete example showing all variations together in a form context
 */
export const CompleteExample: Story = {
  render: () => {
    const [formData, setFormData] = React.useState({
      teamName: "Engineering Team",
      description: "A team focused on building great products",
      email: "team@example.com",
      postcode: "12345",
    })

    return (
      <div className="max-w-2xl space-y-6 p-6 border rounded-lg bg-background">
        <h2 className="text-xl font-bold">Project Details</h2>

        {/* Text Field */}
        <div>
          <label className="text-sm font-medium mb-2 block">Team Name</label>
          <InlineEdit
            value={formData.teamName}
            onChange={(value) => setFormData({ ...formData, teamName: value })}
            label="Team name"
            editButtonLabel={formData.teamName}
            className="bg-background"
            editView={({ errorMessage, ...fieldProps }) => (
              <Input {...fieldProps} autoFocus className="w-full rounded-none rounded-t-md rounded-bl-md focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:border-[var(--input)]" />
            )}
            readView={() => (
              <div className="px-3 py-2 min-h-9">{formData.teamName}</div>
            )}
            onConfirm={(value) =>
              setFormData({ ...formData, teamName: value })
            }
          />
        </div>

        {/* Text Area */}
        <div>
          <label className="text-sm font-medium mb-2 block">Description</label>
          <InlineEdit
            value={formData.description}
            onChange={(value) => setFormData({ ...formData, description: value })}
            label="Description"
            editButtonLabel={formData.description}
            className="bg-background"
            editView={({ errorMessage, ...fieldProps }, ref) => (
              <Textarea
                {...fieldProps}
                ref={ref as React.Ref<HTMLTextAreaElement>}
                className="min-h-24 rounded-none rounded-t-md rounded-bl-md focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:border-[var(--input)]"
              />
            )}
            readView={() => (
              <div className="px-3 py-2 min-h-24 whitespace-pre-wrap">
                {formData.description}
              </div>
            )}
            onConfirm={(value) =>
              setFormData({ ...formData, description: value })
            }
            keepEditViewOpenOnBlur
            readViewFitContainerWidth
            alignItems="start"
          />
        </div>

        {/* Email with Validation */}
        <div>
          <label className="text-sm font-medium mb-2 block">Email</label>
          <InlineEdit
            value={formData.email}
            onChange={(value) => setFormData({ ...formData, email: value })}
            label="Email"
            editButtonLabel={formData.email}
            className="bg-background"
            editView={({ errorMessage, ...fieldProps }) => (
              <div className="w-full">
                <Input
                  {...fieldProps}
                  autoFocus
                  className={cn(
                    "w-full rounded-none rounded-t-md rounded-bl-md focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:border-[var(--input)]",
                    fieldProps.isInvalid && "border-destructive"
                  )}
                />
                {fieldProps.isInvalid && (
                  <p className="text-xs text-destructive mt-1">
                    {errorMessage}
                  </p>
                )}
              </div>
            )}
            readView={() => (
              <div className="px-3 py-2 min-h-9">{formData.email}</div>
            )}
            onConfirm={(value) => setFormData({ ...formData, email: value })}
            validate={(value) => {
              if (!value.includes("@")) return "Invalid email address"
              return true
            }}
          />
        </div>

        {/* No Action Buttons */}
        <div>
          <label className="text-sm font-medium mb-2 block">Postcode</label>
          <InlineEdit
            value={formData.postcode}
            onChange={(value) => setFormData({ ...formData, postcode: value })}
            label="Postcode"
            editButtonLabel={formData.postcode}
            hideActionButtons
            className="bg-background"
            editView={({ errorMessage, ...fieldProps }) => (
              <Input {...fieldProps} autoFocus className="w-full focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:border-[var(--input)]" />
            )}
            readView={() => (
              <div className="px-3 py-2 min-h-9">{formData.postcode}</div>
            )}
            onConfirm={(value) =>
              setFormData({ ...formData, postcode: value })
            }
          />
        </div>

        <div className="pt-4 border-t">
          <h3 className="text-sm font-medium mb-2">Form Data</h3>
          <pre className="text-xs bg-muted p-4 rounded-md overflow-auto">
            {JSON.stringify(formData, null, 2)}
          </pre>
        </div>
      </div>
    )
  },
}





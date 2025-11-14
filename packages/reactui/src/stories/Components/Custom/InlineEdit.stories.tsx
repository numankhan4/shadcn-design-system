import type { Meta, StoryObj } from "@storybook/react"
import * as React from "react"
import { InlineEdit } from "../../../components/custom/inline-edit/inline-edit"
import { Input } from "../../../components/ui/Input"
import { Textarea } from "../../../components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../../components/ui/select"
import { Badge } from "../../../components/ui/badge"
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
}

export default meta
type Story = StoryObj<typeof meta>

/**
 * Basic text field inline edit - the default and most common use case.
 * Uses custom editView and readView for complete control over rendering.
 */
export const TextField: Story = {
  render: () => {
    const initialValue = "Team name"
    const [editValue, setEditValue] = React.useState(initialValue)

    return (
      <div className="space-y-4 max-w-md">
        <div>
          <label className="text-sm font-medium mb-2 block">Team name</label>
          <InlineEdit
            defaultValue={editValue}
            label="Team name"
            editButtonLabel={editValue || initialValue}
            editView={({ errorMessage, ...fieldProps }) => (
              <Input {...fieldProps} autoFocus className="w-full" />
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
 * Text area for multi-line input. Uses keepEditViewOpenOnBlur to prevent
 * accidental closure when clicking inside the textarea.
 */
export const TextArea: Story = {
  render: () => {
    const initialValue = "Enter your feedback here..."
    const [editValue, setEditValue] = React.useState(initialValue)

    return (
      <div className="space-y-4 max-w-2xl">
        <div>
          <label className="text-sm font-medium mb-2 block">Send feedback</label>
          <InlineEdit
            defaultValue={editValue}
            label="Send feedback"
            editButtonLabel={editValue || initialValue}
            editView={({ errorMessage, ...fieldProps }, ref) => (
              <Textarea
                {...fieldProps}
                ref={ref as React.Ref<HTMLTextAreaElement>}
                className="min-h-32"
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
 * Select dropdown with multiple selection. Shows how to use custom components
 * in editView and display selected values as badges in readView.
 */
export const SelectDropdown: Story = {
  render: () => {
    const selectOptions = ["JavaScript", "TypeScript", "Python", "Rust", "Go"]
    const [editValue, setEditValue] = React.useState<string[]>(["TypeScript"])

    const inlineEditLabel = `${editValue.length} skill${editValue.length !== 1 ? 's' : ''} selected`
    const selectLabel = "Select skills"

    const onConfirm = (value: string) => {
      // Toggle selection
      if (editValue.includes(value)) {
        setEditValue(editValue.filter(v => v !== value))
      } else {
        setEditValue([...editValue, value])
      }
    }

    return (
      <div className="space-y-4 max-w-md">
        <div>
          <label className="text-sm font-medium mb-2 block">Skills</label>
          <InlineEdit
            defaultValue={editValue.join(",")}
            label={inlineEditLabel}
            editButtonLabel={editValue.length > 0 ? inlineEditLabel : selectLabel}
            editView={(fieldProps) => (
              <div className="w-full">
                <Select
                  value={fieldProps.value}
                  onValueChange={(value) => {
                    onConfirm(value)
                  }}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder={selectLabel} />
                  </SelectTrigger>
                  <SelectContent>
                    {selectOptions.map((option) => (
                      <SelectItem key={option} value={option}>
                        {option}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}
            readView={() =>
              editValue && editValue.length === 0 ? (
                <div className="px-3 py-2 text-muted-foreground">{selectLabel}</div>
              ) : (
                <div className="flex flex-wrap gap-2 px-3 py-2">
                  {editValue &&
                    editValue.map((skill) => (
                      <Badge key={skill} variant="secondary">
                        {skill}
                      </Badge>
                    ))}
                </div>
              )
            }
            onConfirm={(value) => {
              // This is called when clicking outside
              // Selection is already handled in the Select component
            }}
            keepEditViewOpenOnBlur
          />
        </div>
        <div className="text-sm text-muted-foreground">
          Selected skills: <strong>{editValue.join(", ") || "None"}</strong>
        </div>
      </div>
    )
  },
}

/**
 * Custom styled text field with enhanced visual design.
 * Demonstrates using custom CSS and styling in editView.
 */
export const CustomText: Story = {
  render: () => {
    const initialValue = "Custom styled text"
    const [editValue, setEditValue] = React.useState(initialValue)

    return (
      <div className="space-y-4 max-w-md">
        <div>
          <label className="text-sm font-medium mb-2 block">Custom Text</label>
          <InlineEdit
            defaultValue={editValue}
            editButtonLabel={editValue || initialValue}
            editView={({ errorMessage, ...fieldProps }) => (
              <Input
                {...fieldProps}
                autoFocus
                className={cn(
                  "w-full font-semibold text-lg",
                  "border-2 border-primary/50 focus-visible:border-primary"
                )}
              />
            )}
            readView={() => (
              <div
                data-testid="read-view"
                className="px-3 py-2 font-semibold text-lg text-primary"
              >
                {editValue || initialValue}
              </div>
            )}
            onConfirm={(value) => {
              setEditValue(value)
            }}
          />
        </div>
      </div>
    )
  },
}

/**
 * Without action buttons - auto-saves on Enter or blur.
 * Perfect for quick inline editing without confirmation.
 */
export const NoActionButtons: Story = {
  render: () => {
    const placeholderLabel = "Enter postcode"
    const [editValue, setEditValue] = React.useState("")

    return (
      <div className="space-y-4 max-w-md">
        <div>
          <label className="text-sm font-medium mb-2 block">Postcode</label>
          <InlineEditableTextfield
            testId="editable-text-field"
            defaultValue={editValue}
            label="Postcode"
            editButtonLabel={editValue || placeholderLabel}
            onConfirm={(value) => setEditValue(value)}
            placeholder={placeholderLabel}
            hideActionButtons
            editView={({ errorMessage, ...fieldProps }) => (
              <Input {...fieldProps} autoFocus className="w-full" />
            )}
            readView={() => (
              <div className="px-3 py-2 min-h-9 text-muted-foreground">
                {editValue || placeholderLabel}
              </div>
            )}
          />
        </div>
        <div className="text-sm text-muted-foreground">
          Press Enter or click outside to save automatically
        </div>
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
      <div className="space-y-4 max-w-md">
        <div>
          <label className="text-sm font-medium mb-2 block">Email</label>
          <InlineEdit
            defaultValue={editValue}
            label="Email"
            editButtonLabel={editValue || placeholderLabel}
            editView={({ errorMessage, ...fieldProps }) => (
              <div className="w-full">
                <Input
                  {...fieldProps}
                  autoFocus
                  className={cn(
                    "w-full",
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
      </div>
    )
  },
}

/**
 * Opens with edit view by default - useful for forms or new entries.
 * Uses startWithEditViewOpen prop.
 */
export const StartWithEditView: Story = {
  render: () => {
    const placeholderLabel = "Enter team name"
    const [editValue, setEditValue] = React.useState("")

    return (
      <div className="space-y-4 max-w-md">
        <div>
          <label className="text-sm font-medium mb-2 block">Team name</label>
          <InlineEditableTextfield
            testId="editable-text-field"
            defaultValue={editValue}
            label="Team name"
            editButtonLabel={editValue || placeholderLabel}
            onConfirm={(value) => setEditValue(value)}
            placeholder={placeholderLabel}
            startWithEditViewOpen
            editView={({ errorMessage, ...fieldProps }) => (
              <Input {...fieldProps} autoFocus className="w-full" />
            )}
            readView={() => (
              <div className="px-3 py-2 min-h-9">
                {editValue || placeholderLabel}
              </div>
            )}
          />
        </div>
        <div className="text-sm text-muted-foreground">
          This field starts in edit mode
        </div>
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
      <div className="space-y-4 max-w-md">
        <div>
          <label className="text-sm font-medium mb-2 block">
            Description <span className="text-destructive">*</span>
          </label>
          <InlineEdit
            defaultValue={editValue}
            label="Description"
            editButtonLabel={editValue || initialValue}
            editView={({ errorMessage, ...fieldProps }) => (
              <div className="relative w-full">
                <Input
                  {...fieldProps}
                  data-testid="edit-view"
                  autoFocus
                  className={cn(
                    "w-full",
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
                    className="absolute top-full left-0 mt-1 p-2 bg-destructive/10 border border-destructive/20 rounded-md text-xs text-destructive z-10 min-w-[200px]"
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
        </div>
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
      skills: ["TypeScript", "React"],
    })

    return (
      <div className="max-w-2xl space-y-6 p-6 border rounded-lg">
        <h2 className="text-2xl font-bold mb-6">Team Profile</h2>

        {/* Text Field */}
        <div>
          <label className="text-sm font-medium mb-2 block">Team Name</label>
          <InlineEdit
            defaultValue={formData.teamName}
            label="Team name"
            editButtonLabel={formData.teamName}
            editView={({ errorMessage, ...fieldProps }) => (
              <Input {...fieldProps} autoFocus className="w-full" />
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
            defaultValue={formData.description}
            label="Description"
            editButtonLabel={formData.description}
            editView={({ errorMessage, ...fieldProps }, ref) => (
              <Textarea
                {...fieldProps}
                ref={ref as React.Ref<HTMLTextAreaElement>}
                className="min-h-24"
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
          />
        </div>

        {/* Email with Validation */}
        <div>
          <label className="text-sm font-medium mb-2 block">Email</label>
          <InlineEdit
            defaultValue={formData.email}
            label="Email"
            editButtonLabel={formData.email}
            editView={({ errorMessage, ...fieldProps }) => (
              <div className="w-full">
                <Input
                  {...fieldProps}
                  autoFocus
                  className={cn(
                    "w-full",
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
            defaultValue={formData.postcode}
            label="Postcode"
            editButtonLabel={formData.postcode}
            hideActionButtons
            editView={({ errorMessage, ...fieldProps }) => (
              <Input {...fieldProps} autoFocus className="w-full" />
            )}
            readView={() => (
              <div className="px-3 py-2 min-h-9">{formData.postcode}</div>
            )}
            onConfirm={(value) =>
              setFormData({ ...formData, postcode: value })
            }
          />
        </div>

        {/* Skills Display (Read-only for demo) */}
        <div>
          <label className="text-sm font-medium mb-2 block">Skills</label>
          <div className="flex flex-wrap gap-2 px-3 py-2 border rounded-lg">
            {formData.skills.map((skill) => (
              <Badge key={skill} variant="secondary">
                {skill}
              </Badge>
            ))}
          </div>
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

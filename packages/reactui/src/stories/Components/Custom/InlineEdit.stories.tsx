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
            value={editValue}
            onChange={setEditValue}
            label="Team name"
            editButtonLabel={editValue || initialValue}
            editView={({ errorMessage, ...fieldProps }) => (
              <Input {...fieldProps} autoFocus className="w-full rounded-none rounded-t-lg rounded-bl-lg" />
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
      <div className="space-y-4 max-w-md">
        <div>
          <label className="text-sm font-medium mb-2 block">Team name (icon buttons)</label>
          <InlineEdit
            value={editValue}
            onChange={setEditValue}
            label="Team name"
            editButtonLabel={editValue || initialValue}
            iconMode
            editView={({ errorMessage, ...fieldProps }) => (
              <Input {...fieldProps} autoFocus className="w-full rounded-none rounded-t-lg rounded-bl-lg" />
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
      <div className="space-y-6 max-w-2xl">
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
            editView={({ errorMessage, ...fieldProps }) => (
              <Input {...fieldProps} autoFocus className="w-full rounded-none rounded-t-lg rounded-bl-lg" />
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
            editView={({ errorMessage, ...fieldProps }) => (
              <Input {...fieldProps} autoFocus className="w-full rounded-none rounded-t-lg rounded-bl-lg" />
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
            editView={({ errorMessage, ...fieldProps }) => (
              <Input {...fieldProps} autoFocus className="w-full rounded-none rounded-t-lg rounded-bl-lg" />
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
            editView={({ errorMessage, ...fieldProps }) => (
              <Input {...fieldProps} autoFocus className="w-full rounded-none rounded-t-lg rounded-bl-lg" />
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
            editView={({ errorMessage, ...fieldProps }) => (
              <Input {...fieldProps} autoFocus className="w-full rounded-none rounded-t-lg rounded-bl-lg" />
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
      <div className="space-y-4 max-w-2xl">
        <div>
          <label className="text-sm font-medium mb-2 block">Send feedback</label>
          <InlineEdit
            value={editValue}
            onChange={setEditValue}
            label="Send feedback"
            editButtonLabel={editValue || initialValue}
            editView={({ errorMessage, ...fieldProps }, ref) => (
              <Textarea
                {...fieldProps}
                ref={ref as React.Ref<HTMLTextAreaElement>}
                className="min-h-32 rounded-none rounded-t-lg rounded-bl-lg"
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
    // Committed skills list (read view value)
    const [skills, setSkills] = React.useState<string[]>(["TypeScript"])
    // Temporary editing selection (only applied on Save)
    const [tempSkills, setTempSkills] = React.useState<string[]>(skills)
    const [filterText, setFilterText] = React.useState("")
    const selectOptions = ["JavaScript", "TypeScript", "Python", "Rust", "Go"]

    const labelBase = "Select skills"
    const committedLabel = skills.length
      ? `${skills.length} skill${skills.length !== 1 ? "s" : ""} selected`
      : labelBase
    const editingLabel = tempSkills.length
      ? `${tempSkills.length} selected (editing)`
      : `${labelBase} (editing)`

    // Toggle a skill in the temp editing selection
    const toggleTempSkill = (skill: string) => {
      setTempSkills((prev) =>
        prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
      )
    }

    return (
      <div className="space-y-4 max-w-md">
        <div>
          <label className="text-sm font-medium mb-2 block">Skills</label>
          <InlineEdit
            value={tempSkills.join(",")}
            onChange={() => { /* changes happen via toggleTempSkill */ }}
            label={committedLabel}
            editButtonLabel={committedLabel}
            onEditStart={() => {
              // Initialize temp state from committed selection when entering edit mode
              setTempSkills(skills)
            }}
            editView={() => (
              <div className="w-full p-3 border rounded-lg bg-background">
                {/* Filter input */}
                <div className="mb-3">
                  <Input
                    value={filterText}
                    onChange={(e) => setFilterText(e.target.value)}
                    placeholder="Type to filter skills"
                    autoFocus
                    className="w-full"
                  />
                </div>
                <div className="flex flex-wrap gap-2 mb-3 min-h-8">
                  {tempSkills.length ? (
                    tempSkills.map((skill) => (
                      <Badge key={skill} variant="secondary">
                        {skill}
                      </Badge>
                    ))
                  ) : (
                    <span className="text-muted-foreground text-sm">
                      No skills selected
                    </span>
                  )}
                </div>
                <div className="grid gap-1">
                  {selectOptions
                    .filter((opt) =>
                      opt.toLowerCase().includes(filterText.toLowerCase())
                    )
                    .map((option) => {
                    const isActive = tempSkills.includes(option)
                    return (
                      <button
                        type="button"
                        key={option}
                        onClick={() => toggleTempSkill(option)}
                        className={cn(
                          "flex items-center justify-between px-3 py-2 rounded-md text-sm border transition-colors",
                          isActive
                            ? "bg-primary text-primary-foreground border-primary"
                            : "bg-background hover:bg-accent hover:text-accent-foreground"
                        )}
                        aria-pressed={isActive}
                      >
                        <span>{option}</span>
                        {isActive && <span className="text-xs font-medium">Selected</span>}
                      </button>
                    )
                  })}
                </div>
                <p className="mt-3 text-xs text-muted-foreground">{editingLabel}</p>
              </div>
            )}
            readView={() => (
              skills.length === 0 ? (
                <div className="px-3 py-2 text-muted-foreground">{labelBase}</div>
              ) : (
                <div className="flex flex-wrap gap-2 px-3 py-2">
                  {skills.map((skill) => (
                    <Badge key={skill} variant="secondary">
                      {skill}
                    </Badge>
                  ))}
                </div>
              )
            )}
            onConfirm={() => {
              // Commit edited selection
              setSkills(tempSkills)
              setFilterText("")
            }}
            onCancel={() => {
              // Revert temp selection
              setTempSkills(skills)
              setFilterText("")
            }}
            keepEditViewOpenOnBlur
          />
        </div>
        <div className="text-sm text-muted-foreground">
          Selected skills: <strong>{skills.join(", ") || "None"}</strong>
        </div>
      </div>
    )
  },
}

/**
 * Single select dropdown variant with type-to-filter capability.
 * Selecting an option updates the temporary value; Save commits; Cancel reverts.
 */
export const SelectDropdownSingle: Story = {
  render: () => {
    const selectOptions = ["JavaScript", "TypeScript", "Python", "Rust", "Go"]
    const [selected, setSelected] = React.useState<string>("TypeScript")
    const [tempSelected, setTempSelected] = React.useState<string>(selected)
    const [filterText, setFilterText] = React.useState("")

    const committedLabel = selected ? selected : "Select a skill"
    const editingLabel = tempSelected ? `Editing: ${tempSelected}` : "Select a skill (editing)"

    return (
      <div className="space-y-4 max-w-md">
        <div>
          <label className="text-sm font-medium mb-2 block">Primary Skill</label>
          <InlineEdit
            value={tempSelected}
            label={committedLabel}
            editButtonLabel={committedLabel}
            onEditStart={() => {
              setTempSelected(selected)
              setFilterText("")
            }}
            editView={() => (
              <div className="w-full p-3 border rounded-lg bg-background">
                <div className="mb-3">
                  <Input
                    value={filterText}
                    onChange={(e) => setFilterText(e.target.value)}
                    placeholder="Type to filter"
                    autoFocus
                    className="w-full"
                  />
                </div>
                <div className="grid gap-1">
                  {selectOptions
                    .filter((opt) => opt.toLowerCase().includes(filterText.toLowerCase()))
                    .map((option) => {
                      const isActive = tempSelected === option
                      return (
                        <button
                          type="button"
                          key={option}
                          onClick={() => {
                            setTempSelected(option)
                            setFilterText("")
                          }}
                          className={cn(
                            "flex items-center justify-between px-3 py-2 rounded-md text-sm border transition-colors",
                            isActive
                              ? "bg-primary text-primary-foreground border-primary"
                              : "bg-background hover:bg-accent hover:text-accent-foreground"
                          )}
                          aria-pressed={isActive}
                        >
                          <span>{option}</span>
                          {isActive && <span className="text-xs font-medium">Selected</span>}
                        </button>
                      )
                    })}
                </div>
                <p className="mt-3 text-xs text-muted-foreground">{editingLabel}</p>
              </div>
            )}
            readView={() => (
              <div className="px-3 py-2 min-h-9 flex items-center">
                {selected || "Select a skill"}
              </div>
            )}
            onConfirm={() => {
              setSelected(tempSelected)
              setFilterText("")
            }}
            onCancel={() => {
              setTempSelected(selected)
              setFilterText("")
            }}
            keepEditViewOpenOnBlur
          />
        </div>
        <div className="text-sm text-muted-foreground">
          Selected skill: <strong>{selected || "None"}</strong>
        </div>
      </div>
    )
  },
}

/**
 * Custom styled text field with enhanced visual design.
 * Demonstrates using custom CSS and styling in editView.
 */
export const Customization: Story = {
  render: () => {
    const initialValue = "Custom styled text"
    const [editValue, setEditValue] = React.useState(initialValue)

    return (
      <div className="space-y-4 max-w-md">
        <div>
          <label className="text-sm font-medium mb-2 block">Custom Text</label>
          <InlineEdit
            value={editValue}
            onChange={setEditValue}
            editButtonLabel={editValue || initialValue}
            saveButtonLabel={"Apply"}
            cancelButtonLabel={"Discard"}
            saveButtonClassName="bg-emerald-600 hover:bg-emerald-700 text-white rounded-md shadow-sm"
            cancelButtonClassName="border border-muted bg-destructive text-white hover:bg-muted rounded-md"
            saveButtonProps={{ title: 'Apply changes' }}
            cancelButtonProps={{ title: 'Discard changes' }}
            saveButtonSize="lg"
            cancelButtonSize="lg"
            editView={({ errorMessage, ...fieldProps }) => (
              <Input
                {...fieldProps}
                autoFocus
                className={cn(
                  "w-full font-semibold text-lg rounded-none rounded-t-lg rounded-bl-lg",
                  "border-2 border-primary/50 focus-visible:border-primary",
                  "bg-background/95"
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
        <div className="max-w-md mt-6 space-y-3">
        <h4 className="text-sm font-medium">Notes</h4>
        <ul className="text-xs list-disc pl-4 space-y-1 text-muted-foreground">
          <li>Action buttons now support independent sizes (saveButtonSize / cancelButtonSize).</li>
          <li>Use class overrides to adjust colors, radius, spacing beyond provided size presets.</li>
          <li>Text styling of the input remains fully customizable via editView render prop.</li>
        </ul>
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
            value={editValue}
            onChange={setEditValue}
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
            value={editValue}
            onChange={setEditValue}
            label="Email"
            editButtonLabel={editValue || placeholderLabel}
            editView={({ errorMessage, ...fieldProps }) => (
              <div className="w-full">
                <Input
                  {...fieldProps}
                  autoFocus
                  className={cn(
                    "w-full rounded-none rounded-t-lg rounded-bl-lg",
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
            value={editValue}
            onChange={setEditValue}
            label="Team name"
            editButtonLabel={editValue || placeholderLabel}
            onConfirm={(value) => setEditValue(value)}
            placeholder={placeholderLabel}
            startWithEditViewOpen
            autoFocusOnEdit={false}
            editView={({ errorMessage, ...fieldProps }) => (
              <Input {...fieldProps} className="w-full" />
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
            value={editValue}
            onChange={setEditValue}
            label="Description"
            editButtonLabel={editValue || initialValue}
            editView={({ errorMessage, ...fieldProps }) => (
              <div className="relative w-full">
                <Input
                  {...fieldProps}
                  data-testid="edit-view"
                  autoFocus
                  className={cn(
                    "w-full rounded-none rounded-t-lg rounded-bl-lg",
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

    // Multi-select dropdown state
    const [tempSkills, setTempSkills] = React.useState<string[]>(formData.skills)
    const [filterText, setFilterText] = React.useState("")
    const selectOptions = ["JavaScript", "TypeScript", "Python", "Rust", "Go", "React", "Node.js"]

    const labelBase = "Select skills"
    const committedLabel = formData.skills.length
      ? `${formData.skills.length} skill${formData.skills.length !== 1 ? "s" : ""} selected`
      : labelBase
    const editingLabel = tempSkills.length
      ? `${tempSkills.length} selected (editing)`
      : `${labelBase} (editing)`

    // Toggle a skill in the temp editing selection
    const toggleTempSkill = (skill: string) => {
      setTempSkills((prev) =>
        prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
      )
    }

    return (
      <div className="max-w-2xl space-y-6 p-6 border rounded-lg">
        <h2 className="text-2xl font-bold mb-6">Team Profile</h2>

        {/* Text Field */}
        <div>
          <label className="text-sm font-medium mb-2 block">Team Name</label>
          <InlineEdit
            value={formData.teamName}
            onChange={(value) => setFormData({ ...formData, teamName: value })}
            label="Team name"
            editButtonLabel={formData.teamName}
            editView={({ errorMessage, ...fieldProps }) => (
              <Input {...fieldProps} autoFocus className="w-full rounded-none rounded-t-lg rounded-bl-lg" />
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
            editView={({ errorMessage, ...fieldProps }, ref) => (
              <Textarea
                {...fieldProps}
                ref={ref as React.Ref<HTMLTextAreaElement>}
                className="min-h-24 rounded-none rounded-t-lg rounded-bl-lg"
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
            value={formData.email}
            onChange={(value) => setFormData({ ...formData, email: value })}
            label="Email"
            editButtonLabel={formData.email}
            editView={({ errorMessage, ...fieldProps }) => (
              <div className="w-full">
                <Input
                  {...fieldProps}
                  autoFocus
                  className={cn(
                    "w-full rounded-none rounded-t-lg rounded-bl-lg",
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

        {/* Multi-select Skills Dropdown */}
        <div>
          <label className="text-sm font-medium mb-2 block">Skills</label>
          <InlineEdit
            value={tempSkills.join(",")}
            onChange={() => { /* changes happen via toggleTempSkill */ }}
            label={committedLabel}
            editButtonLabel={committedLabel}
            onEditStart={() => {
              // Initialize temp state from committed selection when entering edit mode
              setTempSkills(formData.skills)
              setFilterText("")
            }}
            editView={() => (
              <div className="w-full p-3 border rounded-lg bg-background">
                {/* Filter input */}
                <Input
                  value={filterText}
                  onChange={(e) => setFilterText(e.target.value)}
                  placeholder="Type to filter skills"
                  autoFocus
                  className="mb-3"
                />

                {/* Selected skills badges display */}
                <div className="flex flex-wrap gap-2 mb-3 min-h-8">
                  {tempSkills.length > 0 ? (
                    tempSkills.map((skill) => (
                      <Badge key={skill} variant="secondary">
                        {skill}
                      </Badge>
                    ))
                  ) : (
                    <span className="text-muted-foreground text-sm">No skills selected</span>
                  )}
                </div>

                {/* Skill options list */}
                <div className="grid gap-1 max-h-48 overflow-auto">
                  {selectOptions
                    .filter((option) =>
                      option.toLowerCase().includes(filterText.toLowerCase())
                    )
                    .map((option) => {
                      const isSelected = tempSkills.includes(option)
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => {
                            toggleTempSkill(option)
                            // Reset filter after selection for better UX
                            setFilterText("")
                          }}
                          className={cn(
                            "flex items-center justify-between px-3 py-2 rounded-md text-sm border transition-colors",
                            isSelected
                              ? "bg-primary text-primary-foreground border-primary"
                              : "bg-background hover:bg-accent hover:text-accent-foreground"
                          )}
                          aria-pressed={isSelected}
                        >
                          <span>{option}</span>
                          {isSelected && (
                            <span className="text-xs font-medium">Selected</span>
                          )}
                        </button>
                      )
                    })}
                </div>

                <p className="mt-3 text-xs text-muted-foreground">{editingLabel}</p>
              </div>
            )}
            readView={() =>
              formData.skills.length === 0 ? (
                <div className="px-3 py-2 text-muted-foreground">{labelBase}</div>
              ) : (
                <div className="flex flex-wrap gap-2 px-3 py-2">
                  {formData.skills.map((skill) => (
                    <Badge key={skill} variant="secondary">
                      {skill}
                    </Badge>
                  ))}
                </div>
              )
            }
            onConfirm={() => {
              // Commit edited selection
              setFormData({ ...formData, skills: tempSkills })
              setFilterText("")
            }}
            onCancel={() => {
              // Revert temp selection
              setTempSkills(formData.skills)
              setFilterText("")
            }}
            keepEditViewOpenOnBlur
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

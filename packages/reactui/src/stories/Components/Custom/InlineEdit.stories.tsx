import type { Meta, StoryObj } from "@storybook/react"
import * as React from "react"
import { InlineEdit } from "../../../components/custom/inline-edit/inline-edit"
import { User, Mail, Phone, MapPin } from "lucide-react"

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
- 🎨 Multiple variants (primary, secondary, destructive, outline, ghost)
- 📏 Five size options (xs, sm, base, lg, xl)
- 🎯 Two edit modes: Button labels (Cancel/Save) or Icon buttons (✕/✓)
- ⌨️ Keyboard navigation (Enter to save, Escape to cancel)
- ✅ Built-in validation and required field support
- 🔒 Disabled and loading states
- ♿ Full accessibility support
- 🎭 Controlled and uncontrolled modes

## Usage

\`\`\`tsx
import { InlineEdit } from "@c4/reactui"

// Basic usage (uncontrolled)
<InlineEdit 
  defaultValue="Team Member"
  placeholder="Enter team member name"
/>

// Controlled usage
const [value, setValue] = React.useState("Team Member")
<InlineEdit 
  value={value}
  onChange={setValue}
  onSave={(newValue) => console.log("Saved:", newValue)}
/>

// With validation
<InlineEdit
  required
  validate={(value) => {
    if (value.length < 3) return "Must be at least 3 characters"
    return true
  }}
/>

// Icon mode
<InlineEdit
  iconMode
  defaultValue="Quick edit"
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
    value: {
      control: "text",
      description: "Controlled value",
      table: {
        type: { summary: "string" },
      },
    },
    defaultValue: {
      control: "text",
      description: "Initial value for uncontrolled component",
      table: {
        type: { summary: "string" },
        defaultValue: { summary: '""' },
      },
    },
    placeholder: {
      control: "text",
      description: "Placeholder text when value is empty",
      table: {
        type: { summary: "string" },
        defaultValue: { summary: '"Click to edit"' },
      },
    },
    size: {
      control: "select",
      options: ["xs", "sm", "base", "lg", "xl"],
      description: "Size of the component",
      table: {
        type: { summary: "xs | sm | base | lg | xl" },
        defaultValue: { summary: "base" },
      },
    },
    variant: {
      control: "select",
      options: ["primary", "secondary", "destructive", "outline", "ghost"],
      description: "Visual style variant",
      table: {
        type: { summary: "primary | secondary | destructive | outline | ghost" },
        defaultValue: { summary: "primary" },
      },
    },
    disabled: {
      control: "boolean",
      description: "Whether the component is disabled",
      table: {
        type: { summary: "boolean" },
        defaultValue: { summary: "false" },
      },
    },
    loading: {
      control: "boolean",
      description: "Whether the component is in loading state",
      table: {
        type: { summary: "boolean" },
        defaultValue: { summary: "false" },
      },
    },
    iconMode: {
      control: "boolean",
      description: "Use icon buttons (✕/✓) instead of text buttons",
      table: {
        type: { summary: "boolean" },
        defaultValue: { summary: "false" },
      },
    },
    required: {
      control: "boolean",
      description: "Whether the field is required",
      table: {
        type: { summary: "boolean" },
        defaultValue: { summary: "false" },
      },
    },
    maxLength: {
      control: "number",
      description: "Maximum character length",
      table: {
        type: { summary: "number" },
      },
    },
    onChange: {
      action: "changed",
      description: "Callback when value changes",
      table: {
        type: { summary: "(value: string) => void" },
      },
    },
    onSave: {
      action: "saved",
      description: "Callback when value is saved",
      table: {
        type: { summary: "(value: string) => void" },
      },
    },
    onCancel: {
      action: "cancelled",
      description: "Callback when edit is cancelled",
      table: {
        type: { summary: "() => void" },
      },
    },
    onEditStart: {
      action: "edit-started",
      description: "Callback when edit mode is activated",
      table: {
        type: { summary: "() => void" },
      },
    },
  },
  args: {
    defaultValue: "Team Member",
    placeholder: "Click to edit",
    size: "base",
    variant: "primary",
    disabled: false,
    loading: false,
    iconMode: false,
    required: false,
  },
}

export default meta
type Story = StoryObj<typeof meta>

/**
 * Interactive playground to test all inline edit configurations
 */
export const Playground: Story = {
  render: (args) => {
    const [value, setValue] = React.useState(args.defaultValue || "Team Member")

    return (
      <div className="w-full max-w-md">
        <InlineEdit
          {...args}
          value={value}
          onChange={setValue}
        />
      </div>
    )
  },
}

/**
 * Basic inline edit with default settings - the most common use case
 */
export const Default: Story = {
  render: () => {
    const [value, setValue] = React.useState("Team Member")

    return (
      <div className="space-y-4">
        <div>
          <label className="text-sm font-medium mb-2 block">Edit Team Member Name</label>
          <InlineEdit
            value={value}
            onChange={setValue}
            onSave={(newValue) => console.log("Saved:", newValue)}
            placeholder="Enter name"
          />
        </div>
        <div className="text-sm text-muted-foreground">
          Current value: <strong>{value}</strong>
        </div>
      </div>
    )
  },
}

/**
 * Icon mode uses check and cross icons instead of Cancel/Save buttons
 */
export const IconMode: Story = {
  render: () => {
    const [value, setValue] = React.useState("Team Member")

    return (
      <div className="space-y-4">
        <div>
          <label className="text-sm font-medium mb-2 block">Icon Mode</label>
          <InlineEdit
            value={value}
            onChange={setValue}
            iconMode
            placeholder="Click to edit"
          />
        </div>
        <div className="text-sm text-muted-foreground">
          Hover over the text and click to see icon-based editing
        </div>
      </div>
    )
  },
}

/**
 * All available size variants from extra small to extra large
 */
export const Sizes: Story = {
  render: () => {
    return (
      <div className="space-y-6">
        <div>
          <label className="text-xs font-medium mb-2 block">Extra Small (xs)</label>
          <InlineEdit
            defaultValue="Team Member"
            size="xs"
          />
        </div>
        <div>
          <label className="text-sm font-medium mb-2 block">Small (sm)</label>
          <InlineEdit
            defaultValue="Team Member"
            size="sm"
          />
        </div>
        <div>
          <label className="text-base font-medium mb-2 block">Base (default)</label>
          <InlineEdit
            defaultValue="Team Member"
            size="base"
          />
        </div>
        <div>
          <label className="text-lg font-medium mb-2 block">Large (lg)</label>
          <InlineEdit
            defaultValue="Team Member"
            size="lg"
          />
        </div>
        <div>
          <label className="text-xl font-medium mb-2 block">Extra Large (xl)</label>
          <InlineEdit
            defaultValue="Team Member"
            size="xl"
          />
        </div>
      </div>
    )
  },
}

/**
 * Different visual style variants for various contexts
 */
export const Variants: Story = {
  render: () => {
    return (
      <div className="space-y-6">
        <div>
          <label className="text-sm font-medium mb-2 block">Primary (default)</label>
          <InlineEdit
            defaultValue="Team Member"
            variant="primary"
          />
        </div>
        <div>
          <label className="text-sm font-medium mb-2 block">Secondary</label>
          <InlineEdit
            defaultValue="Team Member"
            variant="secondary"
          />
        </div>
        <div>
          <label className="text-sm font-medium mb-2 block">Destructive</label>
          <InlineEdit
            defaultValue="Delete this item"
            variant="destructive"
          />
        </div>
        <div>
          <label className="text-sm font-medium mb-2 block">Outline</label>
          <InlineEdit
            defaultValue="Team Member"
            variant="outline"
          />
        </div>
        <div>
          <label className="text-sm font-medium mb-2 block">Ghost</label>
          <InlineEdit
            defaultValue="Team Member"
            variant="ghost"
          />
        </div>
      </div>
    )
  },
}

/**
 * Validation examples including required fields and custom validation
 */
export const WithValidation: Story = {
  render: () => {
    const [email, setEmail] = React.useState("user@example.com")
    const [username, setUsername] = React.useState("johndoe")

    return (
      <div className="space-y-6">
        <div>
          <label className="text-sm font-medium mb-2 block">Required Field</label>
          <InlineEdit
            value={username}
            onChange={setUsername}
            required
            placeholder="Username is required"
          />
          <p className="text-xs text-muted-foreground mt-1">
            This field cannot be empty
          </p>
        </div>

        <div>
          <label className="text-sm font-medium mb-2 block">Email Validation</label>
          <InlineEdit
            value={email}
            onChange={setEmail}
            validate={(value) => {
              if (!value.includes("@")) return "Please enter a valid email"
              return true
            }}
            placeholder="Enter email"
          />
          <p className="text-xs text-muted-foreground mt-1">
            Must contain @ symbol
          </p>
        </div>

        <div>
          <label className="text-sm font-medium mb-2 block">Min Length Validation</label>
          <InlineEdit
            defaultValue="Hi"
            validate={(value) => {
              if (value.length < 3) return "Must be at least 3 characters"
              return true
            }}
            placeholder="Min 3 characters"
          />
          <p className="text-xs text-muted-foreground mt-1">
            Minimum 3 characters required
          </p>
        </div>
      </div>
    )
  },
}

/**
 * Maximum character length with counter display
 */
export const WithMaxLength: Story = {
  render: () => {
    const [value, setValue] = React.useState("Team Member")

    return (
      <div className="space-y-4">
        <div>
          <label className="text-sm font-medium mb-2 block">Bio (max 50 characters)</label>
          <InlineEdit
            value={value}
            onChange={setValue}
            maxLength={50}
            placeholder="Enter your bio"
          />
        </div>
        <p className="text-xs text-muted-foreground">
          Character counter appears when editing
        </p>
      </div>
    )
  },
}

/**
 * Disabled state prevents any interaction
 */
export const Disabled: Story = {
  render: () => {
    return (
      <div className="space-y-4">
        <div>
          <label className="text-sm font-medium mb-2 block">Disabled State</label>
          <InlineEdit
            defaultValue="Cannot edit this"
            disabled
          />
        </div>
        <p className="text-xs text-muted-foreground">
          Hover and click interactions are disabled
        </p>
      </div>
    )
  },
}

/**
 * Loading state for async operations
 */
export const Loading: Story = {
  render: () => {
    const [value, setValue] = React.useState("Team Member")
    const [loading, setLoading] = React.useState(false)

    const handleSave = async (newValue: string) => {
      setLoading(true)
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000))
      setValue(newValue)
      setLoading(false)
    }

    return (
      <div className="space-y-4">
        <div>
          <label className="text-sm font-medium mb-2 block">Async Save</label>
          <InlineEdit
            value={value}
            onChange={setValue}
            onSave={handleSave}
            loading={loading}
          />
        </div>
        <p className="text-xs text-muted-foreground">
          {loading ? "Saving..." : "Try editing and saving to see loading state"}
        </p>
      </div>
    )
  },
}

/**
 * Empty state with placeholder text
 */
export const EmptyState: Story = {
  render: () => {
    return (
      <div className="space-y-4">
        <div>
          <label className="text-sm font-medium mb-2 block">Empty Field</label>
          <InlineEdit
            defaultValue=""
            placeholder="Click to add a name"
          />
        </div>
        <p className="text-xs text-muted-foreground">
          Placeholder is shown when value is empty
        </p>
      </div>
    )
  },
}

/**
 * Profile form demonstrating multiple inline edit fields
 */
export const ProfileForm: Story = {
  render: () => {
    const [profile, setProfile] = React.useState({
      name: "John Doe",
      email: "john.doe@example.com",
      phone: "+1 234 567 8900",
      location: "San Francisco, CA",
      bio: "Product designer passionate about creating delightful user experiences.",
    })

    return (
      <div className="max-w-2xl space-y-6 p-6 border rounded-lg">
        <h2 className="text-2xl font-bold mb-6">User Profile</h2>

        <div className="space-y-4">
          <div className="flex items-start gap-4">
            <User className="size-5 text-muted-foreground mt-1" />
            <div className="flex-1">
              <label className="text-sm font-medium mb-2 block">Full Name</label>
              <InlineEdit
                value={profile.name}
                onChange={(value) => setProfile({ ...profile, name: value })}
                required
                placeholder="Enter your name"
              />
            </div>
          </div>

          <div className="flex items-start gap-4">
            <Mail className="size-5 text-muted-foreground mt-1" />
            <div className="flex-1">
              <label className="text-sm font-medium mb-2 block">Email</label>
              <InlineEdit
                value={profile.email}
                onChange={(value) => setProfile({ ...profile, email: value })}
                validate={(value) => {
                  if (!value.includes("@")) return "Invalid email address"
                  return true
                }}
                placeholder="Enter your email"
              />
            </div>
          </div>

          <div className="flex items-start gap-4">
            <Phone className="size-5 text-muted-foreground mt-1" />
            <div className="flex-1">
              <label className="text-sm font-medium mb-2 block">Phone</label>
              <InlineEdit
                value={profile.phone}
                onChange={(value) => setProfile({ ...profile, phone: value })}
                iconMode
                placeholder="Enter your phone"
              />
            </div>
          </div>

          <div className="flex items-start gap-4">
            <MapPin className="size-5 text-muted-foreground mt-1" />
            <div className="flex-1">
              <label className="text-sm font-medium mb-2 block">Location</label>
              <InlineEdit
                value={profile.location}
                onChange={(value) => setProfile({ ...profile, location: value })}
                iconMode
                placeholder="Enter your location"
              />
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="size-5" />
            <div className="flex-1">
              <label className="text-sm font-medium mb-2 block">Bio</label>
              <InlineEdit
                value={profile.bio}
                onChange={(value) => setProfile({ ...profile, bio: value })}
                maxLength={200}
                placeholder="Tell us about yourself"
              />
            </div>
          </div>
        </div>

        <div className="pt-4 border-t">
          <h3 className="text-sm font-medium mb-2">Profile Data</h3>
          <pre className="text-xs bg-muted p-4 rounded-md overflow-auto">
            {JSON.stringify(profile, null, 2)}
          </pre>
        </div>
      </div>
    )
  },
}

/**
 * Task list with inline editing capabilities
 */
export const TaskList: Story = {
  render: () => {
    const [tasks, setTasks] = React.useState([
      { id: 1, title: "Design new landing page", completed: false },
      { id: 2, title: "Update documentation", completed: true },
      { id: 3, title: "Review pull requests", completed: false },
    ])

    const updateTask = (id: number, title: string) => {
      setTasks(tasks.map(task => 
        task.id === id ? { ...task, title } : task
      ))
    }

    return (
      <div className="max-w-2xl space-y-4 p-6 border rounded-lg">
        <h2 className="text-xl font-bold mb-4">Task List</h2>
        <div className="space-y-3">
          {tasks.map((task) => (
            <div
              key={task.id}
              className="flex items-center gap-3 p-3 rounded-lg border"
            >
              <input
                type="checkbox"
                checked={task.completed}
                onChange={(e) => {
                  setTasks(tasks.map(t => 
                    t.id === task.id ? { ...t, completed: e.target.checked } : t
                  ))
                }}
                className="size-4"
              />
              <div className="flex-1">
                <InlineEdit
                  value={task.title}
                  onChange={(value) => updateTask(task.id, value)}
                  iconMode
                  size="sm"
                  required
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  },
}

/**
 * Table with inline editable cells
 */
export const EditableTable: Story = {
  render: () => {
    const [users, setUsers] = React.useState([
      { id: 1, name: "Alice Johnson", role: "Designer", email: "alice@example.com" },
      { id: 2, name: "Bob Smith", role: "Developer", email: "bob@example.com" },
      { id: 3, name: "Carol White", role: "Manager", email: "carol@example.com" },
    ])

    const updateUser = (id: number, field: keyof typeof users[0], value: string) => {
      setUsers(users.map(user => 
        user.id === id ? { ...user, [field]: value } : user
      ))
    }

    return (
      <div className="w-full overflow-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b">
              <th className="text-left p-4 font-medium">Name</th>
              <th className="text-left p-4 font-medium">Role</th>
              <th className="text-left p-4 font-medium">Email</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id} className="border-b hover:bg-muted/50">
                <td className="p-4">
                  <InlineEdit
                    value={user.name}
                    onChange={(value) => updateUser(user.id, "name", value)}
                    size="sm"
                    iconMode
                  />
                </td>
                <td className="p-4">
                  <InlineEdit
                    value={user.role}
                    onChange={(value) => updateUser(user.id, "role", value)}
                    size="sm"
                    iconMode
                  />
                </td>
                <td className="p-4">
                  <InlineEdit
                    value={user.email}
                    onChange={(value) => updateUser(user.id, "email", value)}
                    size="sm"
                    iconMode
                    validate={(value) => {
                      if (!value.includes("@")) return "Invalid email"
                      return true
                    }}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )
  },
}

/**
 * Demonstrates all callback events
 */
export const WithCallbacks: Story = {
  render: () => {
    const [value, setValue] = React.useState("Team Member")
    const [logs, setLogs] = React.useState<string[]>([])

    const addLog = (message: string) => {
      setLogs(prev => [...prev, `${new Date().toLocaleTimeString()}: ${message}`])
    }

    return (
      <div className="space-y-4">
        <div>
          <label className="text-sm font-medium mb-2 block">Interactive Example</label>
          <InlineEdit
            value={value}
            onChange={(newValue) => {
              setValue(newValue)
              addLog(`Changed to: "${newValue}"`)
            }}
            onEditStart={() => addLog("Edit started")}
            onSave={(newValue) => addLog(`Saved: "${newValue}"`)}
            onCancel={() => addLog("Edit cancelled")}
          />
        </div>

        <div className="p-4 bg-muted rounded-lg">
          <h3 className="text-sm font-medium mb-2">Event Log</h3>
          <div className="text-xs space-y-1 max-h-40 overflow-auto font-mono">
            {logs.length === 0 ? (
              <p className="text-muted-foreground">No events yet...</p>
            ) : (
              logs.map((log, i) => (
                <div key={i}>{log}</div>
              ))
            )}
          </div>
        </div>
      </div>
    )
  },
}

/**
 * Uncontrolled component usage
 */
export const Uncontrolled: Story = {
  render: () => {
    return (
      <div className="space-y-4">
        <div>
          <label className="text-sm font-medium mb-2 block">Uncontrolled Component</label>
          <InlineEdit
            defaultValue="Initial Value"
            onSave={(value) => console.log("Saved:", value)}
          />
        </div>
        <p className="text-xs text-muted-foreground">
          This component manages its own state. Check the console for save events.
        </p>
      </div>
    )
  },
}

/**
 * Accessibility demonstration with ARIA labels
 */
export const Accessibility: Story = {
  render: () => {
    return (
      <div className="space-y-6">
        <div className="p-4 bg-blue-50 dark:bg-blue-950 rounded-lg">
          <h3 className="text-sm font-medium mb-2">♿ Accessibility Features</h3>
          <ul className="text-sm space-y-1 list-disc list-inside text-muted-foreground">
            <li>Full keyboard navigation support</li>
            <li>ARIA labels for screen readers</li>
            <li>Focus management</li>
            <li>Error announcements with role="alert"</li>
            <li>Proper button labels</li>
          </ul>
        </div>

        <div>
          <label className="text-sm font-medium mb-2 block">Try Keyboard Navigation</label>
          <InlineEdit
            defaultValue="Use Tab, Enter, Escape keys"
            aria-label="User name field"
          />
          <p className="text-xs text-muted-foreground mt-2">
            Press <kbd className="px-1 py-0.5 bg-muted rounded">Tab</kbd> to focus,{" "}
            <kbd className="px-1 py-0.5 bg-muted rounded">Enter</kbd> to edit,{" "}
            <kbd className="px-1 py-0.5 bg-muted rounded">Escape</kbd> to cancel
          </p>
        </div>
      </div>
    )
  },
}

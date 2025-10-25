import type { Meta, StoryObj } from "@storybook/react";
import { RequiredInput } from "../../../components/extended/RequiredInput";
import { useState } from "react";
import { Button } from "../../../components/ui/Button";

const meta = {
  title: "Components/Extended/RequiredInput",
  component: RequiredInput,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "A comprehensive input component that combines Field, FieldLabel, and Input with built-in support for required indicators, descriptions, and error states. Based on shadcn studio patterns.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    label: {
      control: "text",
      description: "Label text for the input",
    },
    required: {
      control: "boolean",
      description: "Shows red asterisk when true",
      table: {
        defaultValue: { summary: "false" },
      },
    },
    description: {
      control: "text",
      description: "Helper text below the input",
    },
    error: {
      control: "text",
      description: "Error message to display",
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
      description: "Size variant of the input",
      table: {
        defaultValue: { summary: "md" },
      },
    },
    orientation: {
      control: "select",
      options: ["vertical", "horizontal", "responsive"],
      description: "Layout orientation",
      table: {
        defaultValue: { summary: "vertical" },
      },
    },
    type: {
      control: "select",
      options: ["text", "email", "password", "number", "tel", "url", "search"],
      description: "HTML input type",
      table: {
        defaultValue: { summary: "text" },
      },
    },
    placeholder: {
      control: "text",
      description: "Placeholder text",
    },
    disabled: {
      control: "boolean",
      description: "Disabled state",
      table: {
        defaultValue: { summary: "false" },
      },
    },
  },
} satisfies Meta<typeof RequiredInput>;

export default meta;
type Story = StoryObj<typeof meta>;

// ============================================================================
// Stories
// ============================================================================

/**
 * Interactive playground to test all RequiredInput props and variants.
 */
export const Playground: Story = {
  args: {
    label: "Email",
    required: true,
    type: "email",
    placeholder: "Enter your email",
    description: "We'll never share your email with anyone else.",
  },
  render: (args) => {
    const [value, setValue] = useState("");
    
    return (
      <div className="w-[400px]">
        <RequiredInput
          {...args}
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
        
        <div className="mt-4 p-3 rounded-md bg-muted/50 text-sm">
          <div><strong>Current Value:</strong> {value || "(empty)"}</div>
        </div>
      </div>
    );
  },
};

/**
 * Default input with label only.
 */
export const Default: Story = {
  args: {
    label: "Username",
    placeholder: "Enter username",
  },
  render: (args) => (
    <div className="w-[400px]">
      <RequiredInput {...args} />
    </div>
  ),
};

/**
 * Required input with red asterisk indicator.
 */
export const Required: Story = {
  args: {
    label: "Email",
    required: true,
    type: "email",
    placeholder: "example@domain.com",
  },
  render: (args) => (
    <div className="w-[400px]">
      <RequiredInput {...args} />
    </div>
  ),
};

/**
 * Input with helper text description.
 */
export const WithDescription: Story = {
  args: {
    label: "Username",
    required: true,
    placeholder: "johndoe",
    description: "Choose a unique username for your account.",
  },
  render: (args) => (
    <div className="w-[400px]">
      <RequiredInput {...args} />
    </div>
  ),
};

/**
 * Input with error state and message.
 */
export const WithError: Story = {
  args: {
    label: "Email",
    required: true,
    type: "email",
    value: "invalid@email",
    error: "This email is invalid.",
  },
  render: (args) => (
    <div className="w-[400px]">
      <RequiredInput {...args} />
    </div>
  ),
};

/**
 * Disabled input state.
 */
export const Disabled: Story = {
  args: {
    label: "Username",
    placeholder: "johndoe",
    disabled: true,
    value: "johndoe",
  },
  render: (args) => (
    <div className="w-[400px]">
      <RequiredInput {...args} />
    </div>
  ),
};

/**
 * Disabled required input.
 */
export const DisabledRequired: Story = {
  args: {
    label: "Email",
    required: true,
    placeholder: "example@domain.com",
    disabled: true,
    value: "user@example.com",
  },
  render: (args) => (
    <div className="w-[400px]">
      <RequiredInput {...args} />
    </div>
  ),
};

/**
 * Small size variant.
 */
export const SizeSmall: Story = {
  args: {
    label: "Username",
    required: true,
    size: "sm",
    placeholder: "Small input",
  },
  render: (args) => (
    <div className="w-[400px]">
      <RequiredInput {...args} />
    </div>
  ),
};

/**
 * Medium size variant (default).
 */
export const SizeMedium: Story = {
  args: {
    label: "Username",
    required: true,
    size: "md",
    placeholder: "Medium input",
  },
  render: (args) => (
    <div className="w-[400px]">
      <RequiredInput {...args} />
    </div>
  ),
};

/**
 * Large size variant.
 */
export const SizeLarge: Story = {
  args: {
    label: "Username",
    required: true,
    size: "lg",
    placeholder: "Large input",
  },
  render: (args) => (
    <div className="w-[400px]">
      <RequiredInput {...args} />
    </div>
  ),
};

/**
 * All size variants comparison.
 */
export const AllSizes: Story = {
  render: () => (
    <div className="w-[400px] space-y-6">
      <RequiredInput
        label="Small Size"
        required
        size="sm"
        placeholder="Small input"
      />
      <RequiredInput
        label="Medium Size"
        required
        size="md"
        placeholder="Medium input (default)"
      />
      <RequiredInput
        label="Large Size"
        required
        size="lg"
        placeholder="Large input"
      />
    </div>
  ),
};

/**
 * Different input types.
 */
export const InputTypes: Story = {
  render: () => (
    <div className="w-[400px] space-y-6">
      <RequiredInput
        label="Email"
        required
        type="email"
        placeholder="example@domain.com"
      />
      <RequiredInput
        label="Password"
        required
        type="password"
        placeholder="Enter password"
      />
      <RequiredInput
        label="Phone Number"
        required
        type="tel"
        placeholder="+1 (555) 000-0000"
      />
      <RequiredInput
        label="Website"
        type="url"
        placeholder="https://example.com"
      />
      <RequiredInput
        label="Search"
        type="search"
        placeholder="Search..."
      />
    </div>
  ),
};

/**
 * Horizontal orientation layout.
 */
export const OrientationHorizontal: Story = {
  args: {
    label: "Username",
    required: true,
    orientation: "horizontal",
    placeholder: "johndoe",
  },
  render: (args) => (
    <div className="w-[600px]">
      <RequiredInput {...args} />
    </div>
  ),
};

/**
 * Responsive orientation layout.
 */
export const OrientationResponsive: Story = {
  args: {
    label: "Username",
    required: true,
    orientation: "responsive",
    placeholder: "johndoe",
    description: "Responsive layout changes at medium breakpoint",
  },
  render: (args) => (
    <div className="w-full max-w-4xl">
      <RequiredInput {...args} />
    </div>
  ),
};

/**
 * Complete contact form example.
 */
export const ContactForm: Story = {
  render: () => {
    const [formData, setFormData] = useState({
      name: "",
      email: "",
      phone: "",
      subject: "",
    });
    const [errors, setErrors] = useState<Record<string, string>>({});

    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      const newErrors: Record<string, string> = {};

      if (!formData.name) newErrors.name = "Name is required";
      if (!formData.email) {
        newErrors.email = "Email is required";
      } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
        newErrors.email = "Email is invalid";
      }
      if (!formData.phone) newErrors.phone = "Phone is required";

      setErrors(newErrors);

      if (Object.keys(newErrors).length === 0) {
        alert("Form submitted successfully!");
        console.log("Form data:", formData);
      }
    };

    return (
      <form onSubmit={handleSubmit} className="w-[500px] space-y-6">
        <h2 className="text-2xl font-bold">Contact Us</h2>
        
        <RequiredInput
          label="Full Name"
          required
          placeholder="John Doe"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          error={errors.name}
        />

        <RequiredInput
          label="Email Address"
          required
          type="email"
          placeholder="john@example.com"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          error={errors.email}
          description="We'll never share your email with anyone else."
        />

        <RequiredInput
          label="Phone Number"
          required
          type="tel"
          placeholder="+1 (555) 000-0000"
          value={formData.phone}
          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          error={errors.phone}
        />

        <RequiredInput
          label="Subject"
          placeholder="How can we help?"
          value={formData.subject}
          onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
          description="Optional field"
        />

        <Button type="submit" className="w-full">
          Submit
        </Button>
      </form>
    );
  },
};

/**
 * Email validation example.
 */
export const EmailValidation: Story = {
  render: () => {
    const [email, setEmail] = useState("");
    const [error, setError] = useState("");

    const validateEmail = (value: string) => {
      if (!value) {
        setError("Email is required");
      } else if (!/\S+@\S+\.\S+/.test(value)) {
        setError("Please enter a valid email address");
      } else {
        setError("");
      }
    };

    return (
      <div className="w-[400px]">
        <RequiredInput
          label="Email Address"
          required
          type="email"
          placeholder="example@domain.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onBlur={(e) => validateEmail(e.target.value)}
          error={error}
          description="Enter a valid email address"
        />
      </div>
    );
  },
};

/**
 * Multiple required fields in a form.
 */
export const MultipleFields: Story = {
  render: () => (
    <div className="w-[500px] space-y-6">
      <h3 className="text-xl font-semibold">Sign Up Form</h3>
      
      <RequiredInput
        label="Full Name"
        required
        placeholder="John Doe"
      />

      <RequiredInput
        label="Email"
        required
        type="email"
        placeholder="john@example.com"
        description="We'll send a verification link to this email"
      />

      <RequiredInput
        label="Password"
        required
        type="password"
        placeholder="Enter password"
        description="Must be at least 8 characters"
      />

      <RequiredInput
        label="Confirm Password"
        required
        type="password"
        placeholder="Confirm password"
      />

      <RequiredInput
        label="Phone Number"
        type="tel"
        placeholder="+1 (555) 000-0000"
        description="Optional field"
      />

      <Button className="w-full">Create Account</Button>
    </div>
  ),
};

/**
 * Input without label (label-less).
 */
export const WithoutLabel: Story = {
  args: {
    placeholder: "Enter text...",
    description: "This input has no label",
  },
  render: (args) => (
    <div className="w-[400px]">
      <RequiredInput {...args} />
    </div>
  ),
};

/**
 * Custom styling example.
 */
export const CustomStyling: Story = {
  render: () => (
    <div className="w-[400px] space-y-6">
      <RequiredInput
        label="Custom Border"
        required
        placeholder="Custom styling"
        className="border-blue-500 focus-visible:border-blue-600 focus-visible:ring-blue-500/50"
        description="Custom blue border and ring"
      />

      <RequiredInput
        label="Custom Label"
        required
        placeholder="Custom label styling"
        labelClassName="text-purple-600 font-bold"
        description="Custom label color and weight"
      />
    </div>
  ),
};

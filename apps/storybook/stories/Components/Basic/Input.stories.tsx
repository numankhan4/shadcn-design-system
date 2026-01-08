import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Input } from "@c4/reactui/components/ui/Input";
import { Button } from "@c4/reactui/components/ui/Button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@c4/reactui/components/ui/card";
import { Label } from "@c4/reactui/components/ui/label";
import { Badge } from "@c4/reactui/components/ui/badge";
import {
  CheckIcon,
  XIcon,
  SearchIcon,
  MailIcon,
  CalendarIcon,
} from "@c4/shad-icons";
import { Calendar } from "@c4/reactui/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@c4/reactui/components/ui/popover";

interface InputPlaygroundProps {
  type:
  | "text"
  | "email"
  | "password"
  | "number"
  | "tel"
  | "url"
  | "search"
  | "date"
  | "time"
  | "file"
  | "color";
  placeholder: string;
  disabled: boolean;
  required: boolean;
  readOnly: boolean;
  filled: boolean;
  pill: boolean;
  withLabel: boolean;
  labelText: string;
  value: string;
  maxLength: number;
  minLength: number;
  autoComplete: string;
  autoFocus: boolean;
}

const meta: Meta<InputPlaygroundProps> = {
  title: "Components/Basic/Input",
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Displays a form input field or a component that looks like an input field. Built with native HTML input element with enhanced styling and accessibility features.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    type: {
      control: { type: "select" },
      options: [
        "text",
        "email",
        "password",
        "number",
        "tel",
        "url",
        "search",
        "date",
        "time",
        "file",
        "color",
      ],
      description: "Input type - determines input behavior and validation",
      name: "Type",
    },
    placeholder: {
      control: "text",
      description: "Placeholder text shown when input is empty",
      name: "Placeholder",
    },
    disabled: {
      control: "boolean",
      description: "Disable the input field",
      name: "Disabled",
    },
    required: {
      control: "boolean",
      description: "Mark input as required for forms",
      name: "Required",
    },
    readOnly: {
      control: "boolean",
      description: "Make input read-only (not editable)",
      name: "Read Only",
    },
    filled: {
      control: "boolean",
      description: "Use filled background style",
      name: "Filled Background",
    },
    pill: {
      control: "boolean",
      description: "Use rounded pill shape",
      name: "Pill Shape",
    },
    withLabel: {
      control: "boolean",
      description: "Show label with input",
      name: "With Label",
    },
    labelText: {
      control: "text",
      description: "Label text content",
      name: "Label Text",
    },
    value: {
      control: "text",
      description: "Input value (controlled)",
      name: "Value",
    },
    maxLength: {
      control: { type: "number", min: 0, max: 500 },
      description: "Maximum number of characters",
      name: "Max Length",
    },
    minLength: {
      control: { type: "number", min: 0, max: 100 },
      description: "Minimum number of characters",
      name: "Min Length",
    },
    autoComplete: {
      control: { type: "select" },
      options: [
        "off",
        "on",
        "name",
        "email",
        "username",
        "current-password",
        "new-password",
        "tel",
        "url",
      ],
      description: "Browser autocomplete behavior",
      name: "Auto Complete",
    },
    autoFocus: {
      control: "boolean",
      description: "Automatically focus input on mount",
      name: "Auto Focus",
    },
  },
  args: {
    type: "text",
    placeholder: "Enter text...",
    disabled: false,
    required: false,
    readOnly: false,
    filled: false,
    pill: false,
    withLabel: false,
    labelText: "Label",
    value: "",
    maxLength: 100,
    minLength: 0,
    autoComplete: "off",
    autoFocus: false,
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: (args) => {
    const [value, setValue] = React.useState(args.value);

    React.useEffect(() => {
      setValue(args.value);
    }, [args.value]);

    const inputProps = {
      type: args.type,
      placeholder: args.placeholder,
      disabled: args.disabled,
      required: args.required,
      readOnly: args.readOnly,
      value: value,
      onChange: (e: React.ChangeEvent<HTMLInputElement>) =>
        setValue(e.target.value),
      maxLength: args.maxLength || undefined,
      minLength: args.minLength || undefined,
      autoComplete: args.autoComplete,
      autoFocus: args.autoFocus,
      className: `${args.pill ? "rounded-full" : ""}`,
    };

    return (
      <div className="w-full max-w-96 space-y-4">
        <div className="text-sm text-muted-foreground space-y-1 p-4">
          <p>Type: {args.type}</p>
          <p>
            States:{" "}
            {[
              args.disabled && "disabled",
              args.required && "required",
              args.readOnly && "readonly",
              args.autoFocus && "autofocus",
              args.pill && "pill",
              args.filled && "filled",
            ]
              .filter(Boolean)
              .join(", ") || "normal"}
          </p>
        </div>

        <div className="space-y-2 px-4">
          {args.withLabel && (
            <Label htmlFor="playground-input" className="text-sm font-medium">
              {args.required ? (
                <span className="flex items-start gap-0.5">
                  <span>{args.labelText}</span>
                  <span
                    className="text-destructive"
                    style={{ lineHeight: "0.5" }}
                  >
                    •
                  </span>
                </span>
              ) : (
                args.labelText
              )}
            </Label>
          )}

          <Input
            key={args.autoFocus ? "autofocus" : "no-autofocus"}
            id="playground-input"
            {...inputProps}
          />
        </div>

        {value && (
          <div className="text-xs text-muted-foreground px-4">
            Value: "{value}" ({value.length} characters)
          </div>
        )}
      </div>
    );
  },
};

// DateInputField component
function DateInputField() {
  function formatDate(date: Date | undefined) {
    if (!date) return "";
    return date.toLocaleDateString("en-US", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  }

  function isValidDate(date: Date | undefined) {
    if (!date) return false;
    return !isNaN(date.getTime());
  }

  const [open, setOpen] = React.useState(false);
  const [date, setDate] = React.useState<Date | undefined>();
  const [month, setMonth] = React.useState<Date | undefined>(date);
  const [value, setValue] = React.useState(formatDate(date));

  return (
    <div className="space-y-2">
      <Label htmlFor="date-input" className="text-sm">
        Date
      </Label>
      <div className="relative flex gap-2">
        <Input
          id="date-input"
          value={value}
          placeholder="Select date..."
          className="bg-background pr-10"
          onChange={(e) => {
            const newDate = new Date(e.target.value);
            setValue(e.target.value);
            if (isValidDate(newDate)) {
              setDate(newDate);
              setMonth(newDate);
            }
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              setOpen(true);
            }
          }}
        />
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger asChild>
            <Button
              id="date-picker-trigger"
              variant="ghost"
              className="absolute top-1/2 right-2 size-6 -translate-y-1/2"
            >
              <CalendarIcon className="size-3.5" />
              <span className="sr-only">Select date</span>
            </Button>
          </PopoverTrigger>
          <PopoverContent
            className="w-auto overflow-hidden p-0"
            align="end"
            alignOffset={-8}
            sideOffset={10}
          >
            <Calendar
              mode="single"
              selected={date}
              captionLayout="dropdown"
              month={month}
              onMonthChange={setMonth}
              onSelect={(date) => {
                setDate(date);
                setValue(formatDate(date));
                setOpen(false);
              }}
            />
          </PopoverContent>
        </Popover>
      </div>
    </div>
  );
}

export const Default: Story = {
  render: () => (
    <div className="w-full max-w-96 space-y-4">
      <div className="px-4">
        <Input placeholder="Enter text..." />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "The default input field with basic styling and placeholder text.",
      },
    },
  },
};

export const Sizes: Story = {
  render: () => (
    <div className="w-full max-w-96 space-y-4">
      <div className="space-y-4 px-4">
        <div className="space-y-2">
          <Label className="text-xs font-medium mb-1">Extra Small (xs)</Label>
          <Input
            className="h-7 px-2.5 py-1 !text-xs"
            placeholder="Extra small input..."
            aria-label="Extra small input"
          />
          <p className="text-xs text-muted-foreground">
            Height: 28px • Padding: 8px • Font: 12px
          </p>
        </div>

        <div className="space-y-2">
          <Label className="text-sm font-medium mb-1">Small (sm)</Label>
          <Input
            className="h-8 px-3 py-1.5 text-sm"
            placeholder="Small input..."
            aria-label="Small input"
          />
          <p className="text-xs text-muted-foreground">
            Height: 32px • Padding: 12px • Font: 14px
          </p>
        </div>

        <div className="space-y-2">
          <Label className="text-sm font-medium mb-1">Medium (md) - Default</Label>
          <Input
            className="h-9 px-3 py-2 text-sm"
            placeholder="Medium input..."
            aria-label="Medium input"
          />
          <p className="text-xs text-muted-foreground">
            Height: 36px • Padding: 12px • Font: 14px
          </p>
        </div>

        <div className="space-y-2">
          <Label className="text-sm font-medium mb-1">Large (lg)</Label>
          <Input
            className="h-10 px-3.5 py-2 text-sm"
            placeholder="Large input..."
            aria-label="Large input"
          />
          <p className="text-xs text-muted-foreground">
            Height: 40px • Padding: 16px • Font: 16px
          </p>
        </div>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Input component in four different sizes: xs (28px), sm (32px), md (36px - default), and lg (40px). Each size maintains proper text alignment and accessibility. Use the `className` prop with Tailwind utilities to control the input size. All sizes are fully responsive and maintain consistent padding ratios.",
      },
      source: {
        code: `import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function InputSizes() {
  return (
    <div className="w-full max-w-96 space-y-4">
      <div className="space-y-2">
        <Label className="text-sm font-medium">Extra Small (xs)</Label>
        <Input 
          className="h-7 px-2 py-1 text-xs"
          placeholder="Extra small input..." 
          aria-label="Extra small input"
        />
        <p className="text-xs text-muted-foreground">
          Height: 28px • Padding: 8px • Font: 12px
        </p>
      </div>

      <div className="space-y-2">
        <Label className="text-sm font-medium">Small (sm)</Label>
        <Input 
          className="h-8 px-3 py-1.5 text-sm"
          placeholder="Small input..." 
          aria-label="Small input"
        />
        <p className="text-xs text-muted-foreground">
          Height: 32px • Padding: 12px • Font: 14px
        </p>
      </div>

      <div className="space-y-2">
        <Label className="text-sm font-medium">Medium (md) - Default</Label>
        <Input 
          placeholder="Medium input..." 
          aria-label="Medium input"
        />
        <p className="text-xs text-muted-foreground">
          Height: 36px • Padding: 12px • Font: 14px (responsive 16px mobile)
        </p>
      </div>

      <div className="space-y-2">
        <Label className="text-sm font-medium">Large (lg)</Label>
        <Input 
          className="h-10 px-4 py-2 text-base"
          placeholder="Large input..." 
          aria-label="Large input"
        />
        <p className="text-xs text-muted-foreground">
          Height: 40px • Padding: 16px • Font: 16px
        </p>
      </div>
    </div>
  );
}`
      },
    },
  },
};

export const InputTypes: Story = {
  render: () => (
    <div className="w-full max-w-96 space-y-4">
      <div className="space-y-4 px-4">
        <div className="space-y-2">
          <Label className="text-sm">Text</Label>
          <Input type="text" placeholder="Enter text..." />
        </div>

        <div className="space-y-2">
          <Label className="text-sm">Email</Label>
          <Input type="email" placeholder="Enter email..." />
        </div>

        <div className="space-y-2">
          <Label className="text-sm">Password</Label>
          <Input type="password" placeholder="Enter password..." />
        </div>

        <div className="space-y-2">
          <Label className="text-sm">Number</Label>
          <Input type="number" placeholder="Enter number..." />
        </div>

        <div className="space-y-2">
          <Label className="text-sm">Tel</Label>
          <Input
            type="tel"
            placeholder="Enter phone..."
            onInput={(e) => {
              const target = e.target as HTMLInputElement;
              target.value = target.value.replace(/[^0-9()\-. ]/g, "");
            }}
            inputMode="numeric"
          />
        </div>

        <div className="space-y-2">
          <Label className="text-sm">Search</Label>
          <Input type="search" placeholder="Search..." />
        </div>

        <DateInputField />

        <div className="space-y-2">
          <Label htmlFor="file-input-type" className="text-sm">File</Label>
          <Input id="file-input-type" type="file" />
        </div>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Different input types with appropriate behaviors and validation.",
      },
    },
  },
};

export const States: Story = {
  render: () => (
    <div className="w-full max-w-96 space-y-4">
      <div className="space-y-4 px-4">
        <div className="space-y-2">
          <Label className="text-sm">Normal</Label>
          <Input placeholder="Normal state..." />
        </div>

        <div className="space-y-2">
          <Label className="text-sm">Disabled</Label>
          <Input placeholder="Disabled state..." disabled />
        </div>

        <div className="space-y-2">
          <Label htmlFor="require" className="text-sm">Read Only</Label>
          <Input id="require" value="Read only value" readOnly />
        </div>

        <div className="space-y-2">
          <Label
            htmlFor="required"
            className="text-sm flex items-start gap-0.5"
          >
            <span>Required</span>
            <span className="text-destructive" style={{ lineHeight: "0.5" }}>
              •
            </span>
          </Label>
          <Input id="required" placeholder="Required field..." required />
        </div>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Input fields in different states: normal, disabled, read-only, and required.",
      },
    },
  },
};

export const Variants: Story = {
  render: () => (
    <div className="w-full max-w-96 space-y-4">
      <div className="space-y-4 px-4">
        <div className="space-y-2">
          <Label className="text-sm">Default</Label>
          <Input placeholder="Default style..." />
        </div>

        <div className="space-y-2">
          <Label className="text-sm">Pill Shape</Label>
          <Input placeholder="Pill shape..." className="rounded-full" />
        </div>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: "Input style variants: default and pill shape (fully rounded).",
      },
    },
  },
};

export const WithLabels: Story = {
  render: () => (
    <div className="w-full max-w-96 space-y-4">
      <div className="space-y-4 px-4">
        <div className="space-y-2">
          <Label htmlFor="name" className="text-sm">
            Name
          </Label>
          <Input id="name" placeholder="Enter your name..." />
        </div>

        <div className="space-y-2">
          <Label htmlFor="email" className="text-sm flex items-start gap-0.5">
            <span>Email</span>
            <span className="text-destructive" style={{ lineHeight: "0.5" }}>
              •
            </span>
          </Label>
          <Input
            id="email"
            type="email"
            placeholder="Enter your email..."
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="bio" className="text-sm">
            Bio
          </Label>
          <Input id="bio" placeholder="Tell us about yourself..." />
          <p className="text-sm text-muted-foreground">
            This will be displayed on your public profile.
          </p>
        </div>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Input fields with labels positioned at top-left and top-right, required indicators, and helper text. Labels use flexbox for alignment with reduced spacing.",
      },
    },
  },
};

export const WithButtons: Story = {
  render: () => (
    <div className="w-full max-w-96 space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>Newsletter Subscription</CardTitle>
          <CardDescription>
            Subscribe to our newsletter for updates
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-2">
            <Input
              type="email"
              placeholder="Enter your email..."
              className="flex-1"
            />
            <Button type="submit" size="sm" className="sm:w-auto">
              Subscribe
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>File Upload</CardTitle>
          <CardDescription>Upload your documents</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row sm:items-center gap-2">
            <Input id="file-upload-input" type="file" className="flex-1" aria-label="Upload documents" />
            <Button variant="outline" size="sm" className="sm:w-auto">
              Upload
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Price Calculator</CardTitle>
          <CardDescription>Enter amount to calculate</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row sm:items-center gap-2">
            <Input
              type="number"
              placeholder="0.00"
              className="flex-1"
              step="0.01"
              min="0"
            />
            <Button variant="secondary" size="sm" className="sm:w-auto">
              Calculate
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Input fields combined with buttons for common interaction patterns.",
      },
    },
  },
};

export const FormValidation: Story = {
  render: () => {
    const [values, setValues] = React.useState({
      username: "",
      email: "",
      password: "",
      confirmPassword: "",
    });

    const [errors, setErrors] = React.useState<Record<string, string>>({});

    const validateField = (name: string, value: string) => {
      switch (name) {
        case "username":
          if (value.length < 3) return "Username must be at least 3 characters";
          if (!/^[a-zA-Z0-9_]+$/.test(value))
            return "Username can only contain letters, numbers, and underscores";
          break;
        case "email":
          if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
            return "Please enter a valid email address";
          break;
        case "password":
          if (value.length < 8) return "Password must be at least 8 characters";
          if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(value))
            return "Password must contain uppercase, lowercase, and number";
          break;
        case "confirmPassword":
          if (value !== values.password) return "Passwords do not match";
          break;
      }
      return "";
    };

    const handleChange = (name: string, value: string) => {
      setValues((prev) => ({ ...prev, [name]: value }));
      const error = validateField(name, value);
      setErrors((prev) => ({ ...prev, [name]: error }));
    };

    return (
      <div className="w-full max-w-96 space-y-4">
        <div className="space-y-4 px-4">
          <div className="space-y-2">
            <Label
              htmlFor="username"
              className="text-sm flex items-start gap-0.5"
            >
              <span>Username</span>
              <span className="text-destructive" style={{ lineHeight: "0.5" }}>
                •
              </span>
            </Label>
            <Input
              id="username"
              value={values.username}
              onChange={(e) => handleChange("username", e.target.value)}
              placeholder="Enter username..."
              minLength={3}
            />
            {errors.username && (
              <p className="text-xs text-destructive">{errors.username}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="email" className="text-sm flex items-start gap-0.5">
              <span>Email</span>
              <span className="text-destructive" style={{ lineHeight: "0.5" }}>
                •
              </span>
            </Label>
            <Input
              id="email"
              type="email"
              value={values.email}
              onChange={(e) => handleChange("email", e.target.value)}
              placeholder="Enter email..."
            />
            {errors.email && (
              <p className="text-xs text-destructive">{errors.email}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label
              htmlFor="password"
              className="text-sm flex items-start gap-0.5"
            >
              <span>Password</span>
              <span className="text-destructive" style={{ lineHeight: "0.5" }}>
                •
              </span>
            </Label>
            <Input
              id="password"
              type="password"
              value={values.password}
              onChange={(e) => handleChange("password", e.target.value)}
              placeholder="Enter password..."
              minLength={8}
            />
            {errors.password && (
              <p className="text-xs text-destructive">{errors.password}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label
              htmlFor="confirmPassword"
              className="text-sm flex items-start gap-0.5"
            >
              <span>Confirm Password</span>
              <span className="text-destructive" style={{ lineHeight: "0.5" }}>
                •
              </span>
            </Label>
            <Input
              id="confirmPassword"
              type="password"
              value={values.confirmPassword}
              onChange={(e) => handleChange("confirmPassword", e.target.value)}
              placeholder="Confirm password..."
            />
            {errors.confirmPassword && (
              <p className="text-xs text-destructive">
                {errors.confirmPassword}
              </p>
            )}
          </div>

          <div className="flex justify-between items-center pt-2">
            <Badge variant="outline" className="text-xs">
              {Object.keys(errors).filter((key) => !errors[key]).length}/4 valid
            </Badge>
            <Button
              disabled={
                Object.values(errors).some((error) => error) ||
                Object.values(values).some((value) => !value)
              }
              size="sm"
            >
              Create Account
            </Button>
          </div>
        </div>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "Input fields with real-time validation, error messages, form state management, and mandatory field indicators positioned at top-right. Spacing reduced to 2px between label and input.",
      },
    },
  },
};

export const FileInput: Story = {
  render: () => (
    <div className="w-full max-w-96 space-y-4">
      <div className="space-y-4 px-4">
        <div className="space-y-2">
          <Label htmlFor="file-input-single" className="text-sm">Single File</Label>
          <Input id="file-input-single" type="file" />
        </div>

        <div className="space-y-2">
          <Label htmlFor="file-input-multiple" className="text-sm">Multiple Files</Label>
          <Input id="file-input-multiple" type="file" multiple />
        </div>

        <div className="space-y-2">
          <Label htmlFor="file-input-images" className="text-sm">Image Files Only</Label>
          <Input id="file-input-images" type="file" accept="image/*" />
        </div>

        <div className="space-y-2">
          <Label htmlFor="file-input-documents" className="text-sm">Document Files</Label>
          <Input id="file-input-documents" type="file" accept=".pdf,.doc,.docx,.txt" />
        </div>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "File input variants with different accept types and multiple file selection. Spacing increases from 4 (16px) to 8 (32px) on larger screens for better visual separation.",
      },
    },
  },
};

export const FileInputWithBrowseButton: Story = {
  render: () => {
    const [fileName1, setFileName1] = React.useState("");
    const [fileName2, setFileName2] = React.useState("");
    const [fileName3, setFileName3] = React.useState("");
    const [fileName4, setFileName4] = React.useState("");
    const [fileName5, setFileName5] = React.useState("");

    const fileInputRef1 = React.useRef<HTMLInputElement>(null);
    const fileInputRef2 = React.useRef<HTMLInputElement>(null);
    const fileInputRef3 = React.useRef<HTMLInputElement>(null);
    const fileInputRef4 = React.useRef<HTMLInputElement>(null);
    const fileInputRef5 = React.useRef<HTMLInputElement>(null);

    const handleFileChange = (
      e: React.ChangeEvent<HTMLInputElement>,
      setFileName: React.Dispatch<React.SetStateAction<string>>
    ) => {
      const file = e.target.files?.[0];
      if (file) {
        setFileName(file.name);
      }
    };

    return (
      <div className="w-full max-w-96 space-y-4">
        <div className="space-y-4 px-4">
          <div className="space-y-2">
            <Label className="text-xs font-medium mb-1">Extra Small (xs)</Label>
            <div className="relative">
              <Input
                type="text"
                value={fileName1}
                placeholder="Select File"
                readOnly
                className="h-7 px-3 py-1 !text-xs pr-28 cursor-pointer"
                onClick={() => fileInputRef1.current?.click()}
              />
              <Button
                type="button"
                className="absolute right-1 top-1/2 -translate-y-1/2 px-2 text-xs font-medium rounded-md py-1.5 h-5"
                onClick={() => fileInputRef1.current?.click()}
                variant="secondary"
              >
                Browse File
              </Button>
              <Input
                ref={fileInputRef1}
                type="file"
                className="hidden"
                onChange={(e) => handleFileChange(e, setFileName1)}
                aria-label="Extra small file upload"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-sm font-medium mb-1">Small (sm)</Label>
            <div className="relative">
              <Input
                type="text"
                value={fileName2}
                placeholder="Select File"
                readOnly
                className="h-8 px-3 py-1.5 text-sm pr-32 cursor-pointer"
                onClick={() => fileInputRef2.current?.click()}
              />
              <Button
                type="button"
                className="absolute right-1 top-1/2 -translate-y-1/2 text-xs font-medium rounded-md py-1.5 px-2 h-6"
                onClick={() => fileInputRef2.current?.click()}
                variant="secondary"
              >
                Browse File
              </Button>
              <Input
                ref={fileInputRef2}
                type="file"
                className="hidden"
                onChange={(e) => handleFileChange(e, setFileName2)}
                aria-label="Small file upload"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-sm font-medium mb-1">Medium (md)</Label>
            <div className="relative">
              <Input
                type="text"
                value={fileName3}
                placeholder="Select File"
                readOnly
                className="h-9 px-3 py-2 text-sm pr-32 cursor-pointer"
                onClick={() => fileInputRef3.current?.click()}
              />
              <Button
                type="button"
                className="absolute right-1 top-1/2 -translate-y-1/2 text-xs font-medium rounded-md py-1.5 px-2 h-7"
                onClick={() => fileInputRef3.current?.click()}
                variant="secondary"
              >
                Browse File
              </Button>
              <Input
                ref={fileInputRef3}
                type="file"
                className="hidden"
                onChange={(e) => handleFileChange(e, setFileName3)}
                aria-label="Medium file upload"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-sm font-medium mb-1">Large (lg)</Label>
            <div className="relative">
              <Input
                type="text"
                value={fileName4}
                placeholder="Select File"
                readOnly
                className="h-10 px-3.5 py-2 text-sm pr-32 cursor-pointer"
                onClick={() => fileInputRef4.current?.click()}
              />
              <Button
                type="button"
                className="absolute right-1 top-1/2 -translate-y-1/2 text-xs font-medium rounded-md py-1.5 px-2 h-8"
                onClick={() => fileInputRef4.current?.click()}
                variant="secondary"
              >
                Browse File
              </Button>
              <Input
                ref={fileInputRef4}
                type="file"
                className="hidden"
                onChange={(e) => handleFileChange(e, setFileName4)}
                aria-label="Large file upload"
              />
            </div>
          </div>
           <div className="space-y-2">
            <Label className="text-sm font-medium mb-1">Disabled</Label>
            <div className="relative">
              <Input
                type="text"
                value={fileName5}
                placeholder="Select File"
                readOnly
                className="h-8 px-3 py-2 text-sm pr-32 cursor-pointer"
                onClick={() => fileInputRef5.current?.click()}
                disabled
              />
              <Button
                type="button"
                className="absolute right-1 top-1/2 -translate-y-1/2 text-xs font-medium rounded-md py-1.5 px-2 h-6"
                onClick={() => fileInputRef5.current?.click()}
                variant="secondary"
                disabled
              >
                Browse File
              </Button>
              <Input
                ref={fileInputRef5}
                type="file"
                className="hidden"
                onChange={(e) => handleFileChange(e, setFileName5)}
                aria-label="Disabled file upload"
              />
            </div>
          </div>
        </div>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "Custom file input with a 'Browse File' button integrated inside the input field, matching the Figma design. The button is positioned absolutely within the input container with proper spacing and adapts to all input sizes (XS, SM, MD, LG). The button uses subtle styling with hover effects and the input shows the selected file name. Both the input field and button are clickable to open the file browser. Supports single and multiple file selection.",
      },
    },
  },
};

export const AutoComplete: Story = {
  render: () => (
    <div className="w-full max-w-96 space-y-4">
      <div className="space-y-4 px-4">
        <div className="space-y-2">
          <Label className="text-sm">Name (autocomplete)</Label>
          <Input autoComplete="name" placeholder="Enter your name..." />
        </div>

        <div className="space-y-2">
          <Label className="text-sm">Email (autocomplete)</Label>
          <Input
            type="email"
            autoComplete="email"
            placeholder="Enter your email..."
          />
        </div>

        <div className="space-y-2">
          <Label className="text-sm">Current Password</Label>
          <Input
            type="password"
            autoComplete="current-password"
            placeholder="Enter current password..."
          />
        </div>

        <div className="space-y-2">
          <Label className="text-sm">New Password</Label>
          <Input
            type="password"
            autoComplete="new-password"
            placeholder="Enter new password..."
          />
        </div>

        <div className="space-y-2">
          <Label className="text-sm">Phone (autocomplete)</Label>
          <Input
            type="tel"
            autoComplete="tel"
            placeholder="Enter phone number..."
            onInput={(e) => {
              const target = e.target as HTMLInputElement;
              target.value = target.value.replace(/[^0-9()\-. ]/g, "");
            }}
            inputMode="numeric"
          />
        </div>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Input fields with autocomplete attributes for better browser integration.",
      },
    },
  },
};

export const DebouncedSearch: Story = {
  render: () => {
    const [searchValue, setSearchValue] = React.useState("");
    const [debouncedValue, setDebouncedValue] = React.useState("");
    const [isSearching, setIsSearching] = React.useState(false);

    React.useEffect(() => {
      setIsSearching(true);
      const timer = setTimeout(() => {
        setDebouncedValue(searchValue);
        setIsSearching(false);
      }, 500);

      return () => {
        clearTimeout(timer);
      };
    }, [searchValue]);

    return (
      <div className="w-full max-w-96 space-y-4">
        <Card>
          <CardHeader>
            <CardTitle>Search with Debounce</CardTitle>
            <CardDescription>
              Type to search - API calls are debounced by 500ms
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="search">Search Query</Label>
              <Input
                id="search"
                type="search"
                placeholder="Type to search..."
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
              />
            </div>

            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Current Value:</span>
                <span className="font-mono">{searchValue || "(empty)"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Debounced Value:</span>
                <span className="font-mono">{debouncedValue || "(empty)"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Status:</span>
                <Badge
                  variant={isSearching ? "default" : "outline"}
                  className="text-xs"
                >
                  {isSearching ? "Waiting..." : "Ready"}
                </Badge>
              </div>
            </div>

            {debouncedValue && (
              <div className="p-3 bg-muted rounded-md">
                <p className="text-sm text-muted-foreground">
                  API would be called with:{" "}
                  <span className="font-semibold text-foreground">
                    "{debouncedValue}"
                  </span>
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "Search input with debouncing to optimize performance and reduce API calls. The value is debounced by 500ms before triggering any actions.",
      },
    },
  },
};

export const PatternValidation: Story = {
  render: () => {
    const [values, setValues] = React.useState({
      zipCode: "",
      phone: "",
      creditCard: "",
      hexColor: "",
    });

    const patterns = {
      zipCode: /^\d{5}(-\d{4})?$/,
      phone: /^\(?([0-9]{3})\)?[-. ]?([0-9]{3})[-. ]?([0-9]{4})$/,
      creditCard: /^\d{4}[\s-]?\d{4}[\s-]?\d{4}[\s-]?\d{4}$/,
      hexColor: /^#?([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$/,
    };

    const validatePattern = (name: string, value: string) => {
      if (!value) return false;
      const pattern = patterns[name as keyof typeof patterns];
      return pattern.test(value);
    };

    const handleChange = (name: string, value: string) => {
      setValues((prev) => ({ ...prev, [name]: value }));
    };

    return (
      <div className="w-full max-w-96 space-y-4">
        <Card>
          <CardHeader>
            <CardTitle>Pattern Validation</CardTitle>
            <CardDescription>
              Input fields with regex pattern validation for specific formats
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <Label htmlFor="zipCode">ZIP Code</Label>
                {values.zipCode && (
                  <Badge
                    variant={
                      validatePattern("zipCode", values.zipCode)
                        ? "default"
                        : "destructive"
                    }
                    className="text-xs"
                  >
                    {validatePattern("zipCode", values.zipCode)
                      ? "✓ Valid"
                      : "✗ Invalid"}
                  </Badge>
                )}
              </div>
              <Input
                id="zipCode"
                placeholder="12345 or 12345-6789"
                value={values.zipCode}
                onChange={(e) => handleChange("zipCode", e.target.value)}
                pattern="^\d{5}(-\d{4})?$"
              />
              <p className="text-xs text-muted-foreground">
                Format: 12345 or 12345-6789
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <Label htmlFor="phone">Phone Number</Label>
                {values.phone && (
                  <Badge
                    variant={
                      validatePattern("phone", values.phone)
                        ? "default"
                        : "destructive"
                    }
                    className="text-xs"
                  >
                    {validatePattern("phone", values.phone)
                      ? "✓ Valid"
                      : "✗ Invalid"}
                  </Badge>
                )}
              </div>
              <Input
                id="phone"
                type="tel"
                placeholder="(123) 456-7890"
                value={values.phone}
                onChange={(e) => handleChange("phone", e.target.value)}
                onInput={(e) => {
                  const target = e.target as HTMLInputElement;
                  target.value = target.value.replace(/[^0-9()\-. ]/g, "");
                }}
                pattern="^\(?([0-9]{3})\)?[-. ]?([0-9]{3})[-. ]?([0-9]{4})$"
                inputMode="numeric"
              />
              <p className="text-xs text-muted-foreground">
                Format: (123) 456-7890
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <Label htmlFor="creditCard">Credit Card</Label>
                {values.creditCard && (
                  <Badge
                    variant={
                      validatePattern("creditCard", values.creditCard)
                        ? "default"
                        : "destructive"
                    }
                    className="text-xs"
                  >
                    {validatePattern("creditCard", values.creditCard)
                      ? "✓ Valid"
                      : "✗ Invalid"}
                  </Badge>
                )}
              </div>
              <Input
                id="creditCard"
                placeholder="1234 5678 9012 3456"
                value={values.creditCard}
                onChange={(e) => handleChange("creditCard", e.target.value)}
                pattern="^\d{4}[\s-]?\d{4}[\s-]?\d{4}[\s-]?\d{4}$"
                maxLength={19}
              />
              <p className="text-xs text-muted-foreground">
                Format: 1234 5678 9012 3456
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <Label htmlFor="hexColor">Hex Color</Label>
                {values.hexColor && (
                  <div className="flex items-center gap-2">
                    <Badge
                      variant={
                        validatePattern("hexColor", values.hexColor)
                          ? "default"
                          : "destructive"
                      }
                      className="text-xs"
                    >
                      {validatePattern("hexColor", values.hexColor)
                        ? "✓ Valid"
                        : "✗ Invalid"}
                    </Badge>
                    {validatePattern("hexColor", values.hexColor) && (
                      <div
                        className="w-6 h-6 rounded border border-border"
                        style={{
                          backgroundColor: values.hexColor.startsWith("#")
                            ? values.hexColor
                            : `#${values.hexColor}`,
                        }}
                      />
                    )}
                  </div>
                )}
              </div>
              <Input
                id="hexColor"
                placeholder="#FF5733 or FF5733"
                value={values.hexColor}
                onChange={(e) => handleChange("hexColor", e.target.value)}
                pattern="^#?([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$"
                maxLength={7}
              />
              <p className="text-xs text-muted-foreground">
                Format: #FF5733 or FF5733
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "Input fields with pattern validation for specific formats like ZIP codes, phone numbers, credit cards, and hex colors. Fully responsive on mobile devices.",
      },
    },
  },
};

export const InputWithIcons: Story = {
  render: () => {
    const [searchQuery, setSearchQuery] = React.useState("");
    const [amount, setAmount] = React.useState("");

    return (
      <div className="w-full max-w-96 space-y-4">
        <Card>
          <CardHeader>
            <CardTitle>Input with Icons</CardTitle>
            <CardDescription>
              Input fields enhanced with prefix and suffix icons for better UX
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="search-icon">Search with Icon</Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                  <SearchIcon className="w-4 h-4" strokeWidth={2} />
                </span>
                <Input
                  id="search-icon"
                  type="search"
                  placeholder="Search..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="amount-icon">Amount with Currency</Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground font-semibold">
                  $
                </span>
                <Input
                  id="amount-icon"
                  type="number"
                  placeholder="0.00"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="pl-8"
                  step="0.01"
                  min="0"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email-icon">Email with Icon</Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                  <MailIcon className="w-4 h-4" strokeWidth={2} />
                </span>
                <Input
                  id="email-icon"
                  type="email"
                  placeholder="you@example.com"
                  className="pl-10"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="url-icon">Website URL</Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">
                  https://
                </span>
                <Input
                  id="url-icon"
                  type="url"
                  placeholder="example.com"
                  className="pl-20"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="clearable">Clearable Input</Label>
              <div className="relative">
                <Input
                  id="clearable"
                  placeholder="Type something..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pr-10"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    <XIcon className="w-4 h-4" strokeWidth={2} />
                  </button>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "Input fields enhanced with linear stroke icons for prefix and suffix. Icons use strokeWidth={2} for consistency and are fully responsive on mobile.",
      },
    },
  },
};

export const InputPasswordStrengthDemoVariant: Story = {
  render: () => {
    const [password, setPassword] = React.useState("");
    const [isVisible, setIsVisible] = React.useState(false);

    const id = React.useId();

    const toggleVisibility = () => setIsVisible((prevState) => !prevState);

    const requirements = [
      { regex: /.{12,}/, text: "At least 12 characters" },
      { regex: /[a-z]/, text: "At least 1 lowercase letter" },
      { regex: /[A-Z]/, text: "At least 1 uppercase letter" },
      { regex: /[0-9]/, text: "At least 1 number" },
      {
        regex: /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>/?]/,
        text: "At least 1 special character",
      },
    ];

    const strength = requirements.map((req) => ({
      met: req.regex.test(password),
      text: req.text,
    }));

    const strengthScore = strength.filter((req) => req.met).length;

    const getColor = (score: number) => {
      if (score === 0) return "bg-[var(--border)]";
      if (score <= 1) return "bg-[var(--destructive)]";
      if (score <= 2) return "bg-orange-500";
      if (score <= 3) return "bg-amber-500";
      if (score === 4) return "bg-yellow-400";
      return "bg-green-500";
    };

    const getText = (score: number) => {
      if (score === 0) return "Enter a password";
      if (score <= 2) return "Weak password";
      if (score <= 3) return "Medium password";
      if (score === 4) return "Strong password";
      return "Very strong password";
    };

    return (
      <div className="w-full max-w-96 space-y-4">
        <label
          htmlFor={id}
          className="block text-sm font-medium text-[var(--foreground)]"
        >
          Input with password strength
        </label>

        <div className="relative mb-3">
          <input
            id={id}
            type={isVisible ? "text" : "password"}
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="
              w-full
              rounded-md
              border border-[var(--border)]
              bg-white
              dark:bg-gray-950
              text-[var(--foreground)]
              text-sm
              px-3
              py-2
              pr-10
              focus:outline-none
              focus:ring-2
              focus:ring-[var(--ring)]
              focus:border-transparent
            "
          />
          <button
            type="button"
            onClick={toggleVisibility}
            className="
              absolute
              inset-y-0
              right-0
              rounded-l-none
              hover:bg-transparent
              text-[var(--muted-foreground)]
              focus-visible:ring-[var(--ring)]/50
              px-3
              flex
              items-center
              justify-center
            "
          >
            {isVisible ? (
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                <line x1="1" y1="1" x2="23" y2="23" />
              </svg>
            ) : (
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            )}
            <span className="sr-only">
              {isVisible ? "Hide password" : "Show password"}
            </span>
          </button>
        </div>

        <div className="mb-4 flex h-1 w-full gap-1">
          {Array.from({ length: 5 }).map((_, index) => (
            <span
              key={index}
              className={`
                h-full flex-1 rounded-full transition-all duration-500 ease-out
                ${index < strengthScore
                  ? getColor(strengthScore)
                  : "bg-[var(--border)]"
                }
              `}
            />
          ))}
        </div>

        <p className="text-sm font-medium text-[var(--foreground)]">
          {getText(strengthScore)}. Must contain:
        </p>

        <ul className="mb-4 space-y-1.5">
          {strength.map((req, index) => (
            <li key={index} className="flex items-center gap-2">
              {req.met ? (
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="text-green-600 dark:text-green-400 flex-shrink-0"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              ) : (
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="text-[var(--muted-foreground)] flex-shrink-0"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              )}
              <span
                className={`text-xs ${req.met
                    ? "text-green-600 dark:text-green-400"
                    : "text-[var(--muted-foreground)]"
                  }`}
              >
                {req.text}
                <span className="sr-only">
                  {req.met ? " - Requirement met" : " - Requirement not met"}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "Password input with strength indicator showing real-time validation feedback.",
      },
    },
  },
};

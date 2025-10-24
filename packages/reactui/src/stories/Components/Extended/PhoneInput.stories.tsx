import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { PhoneInput } from "../../../components/extended/PhoneInput";
import { Label } from "../../../components/ui/label";
import { Button } from "../../../components/ui/Button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../../components/ui/card";
// @ts-ignore
import { formatPhoneNumber, formatPhoneNumberIntl, getCountryCallingCode, parsePhoneNumber } from "react-phone-number-input";

const meta: Meta<typeof PhoneInput> = {
  title: "Components/Extended/PhoneInput",
  component: PhoneInput,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "A phone number input component with country selection, built on top of react-phone-number-input. Provides international phone number formatting with country flags and dial codes.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    value: {
      control: "text",
      description: "The phone number value in E.164 format (e.g., +1234567890)",
      table: {
        type: { summary: "string" },
        defaultValue: { summary: "undefined" },
      },
    },
    defaultCountry: {
      control: "text",
      description: "The default country code (e.g., US, GB, TR)",
      table: {
        type: { summary: "string" },
        defaultValue: { summary: "undefined" },
      },
    },
    placeholder: {
      control: "text",
      description: "Placeholder text for the input",
      table: {
        type: { summary: "string" },
        defaultValue: { summary: "Enter a phone number" },
      },
    },
    disabled: {
      control: "boolean",
      description: "Disables the input and country selector",
      table: {
        type: { summary: "boolean" },
        defaultValue: { summary: "false" },
      },
    },
    international: {
      control: "boolean",
      description: "Force international format with + prefix",
      table: {
        type: { summary: "boolean" },
        defaultValue: { summary: "false" },
      },
    },
    countryCallingCodeEditable: {
      control: "boolean",
      description: "Allow editing the country calling code",
      table: {
        type: { summary: "boolean" },
        defaultValue: { summary: "true" },
      },
    },
    onChange: {
      action: "changed",
      description: "Callback fired when the value changes",
      table: {
        type: { summary: "(value: string) => void" },
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof PhoneInput>;

export const Playground: Story = {
  args: {
    defaultCountry: "US",
    placeholder: "Enter a phone number",
    disabled: false,
    international: false,
    countryCallingCodeEditable: true,
  },
  render: (args) => {
    const [value, setValue] = useState<string>("");
    const [country, setCountry] = useState<any>(args.defaultCountry || "US");

    console.log("Playground render - value:", value);
    console.log("Playground render - country:", country);

    // Get country calling code
    const countryCode = country ? getCountryCallingCode(country as any) : "";

    return (
      <div className="w-full max-w-md space-y-4">
        <div className="space-y-2">
          <Label htmlFor="phone">Phone Number</Label>
          <PhoneInput
            id="phone"
            value={value}
            defaultCountry={country}
            onChange={(val) => {
              console.log("onChange received:", val);
              console.log("Value type:", typeof val);
              console.log("Value is truthy:", !!val);
              setValue(val || "");
            }}
            onCountryChange={(newCountry: any) => {
              console.log("Country changed to:", newCountry);
              if (newCountry) setCountry(newCountry);
            }}
            placeholder="Enter phone number"
          />
        </div>
        <div className="space-y-2">
          <p className="text-sm">
            <span className="font-medium">National:</span>{" "}
            <span className="font-mono">{value ? formatPhoneNumber(value) : ""}</span>
          </p>
          <p className="text-sm">
            <span className="font-medium">International:</span>{" "}
            <span className="font-mono">{value ? formatPhoneNumberIntl(value) : ""}</span>
          </p>
          <p className="text-sm">
            <span className="font-medium">Country code:</span>{" "}
            <span className="font-mono">{countryCode || ""}</span>
          </p>
        </div>
      </div>
    );
  },
};

export const Default: Story = {
  render: () => {
    const [value, setValue] = useState<string>("");

    return (
      <div className="w-full max-w-md space-y-2">
        <Label htmlFor="phone-default">Phone Number</Label>
        <PhoneInput
          id="phone-default"
          value={value}
          onChange={setValue}
          placeholder="Enter a phone number"
        />
      </div>
    );
  },
};

export const WithDefaultCountry: Story = {
  render: () => {
    const [value, setValue] = useState<string>("");

    return (
      <div className="w-full max-w-md space-y-4">
        <div className="space-y-2">
          <Label htmlFor="phone-us">United States</Label>
          <PhoneInput
            id="phone-us"
            value={value}
            onChange={setValue}
            defaultCountry="US"
            placeholder="Enter a phone number"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="phone-gb">United Kingdom</Label>
          <PhoneInput
            id="phone-gb"
            defaultCountry="GB"
            placeholder="Enter a phone number"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="phone-tr">Turkey</Label>
          <PhoneInput
            id="phone-tr"
            defaultCountry="TR"
            placeholder="Enter a phone number"
          />
        </div>
      </div>
    );
  },
};

export const InternationalFormat: Story = {
  render: () => {
    const [value, setValue] = useState<string>("");

    return (
      <div className="w-full max-w-md space-y-2">
        <Label htmlFor="phone-intl">Phone Number (International Format)</Label>
        <PhoneInput
          id="phone-intl"
          value={value}
          onChange={setValue}
          international
          defaultCountry="US"
          placeholder="Enter a phone number"
        />
        <p className="text-sm text-muted-foreground">
          Forces international format with + prefix (e.g., +1 234 567 8900)
        </p>
      </div>
    );
  },
};

export const NationalFormat: Story = {
  render: () => {
    const [value, setValue] = useState<string>("");

    return (
      <div className="w-full max-w-md space-y-2">
        <Label htmlFor="phone-national">Phone Number (National Format)</Label>
        <PhoneInput
          id="phone-national"
          value={value}
          onChange={setValue}
          international={false}
          defaultCountry="US"
          placeholder="Enter a phone number"
        />
        <p className="text-sm text-muted-foreground">
          Uses national format without + prefix (e.g., (234) 567-8900)
        </p>
      </div>
    );
  },
};

export const WithCountryCallingCode: Story = {
  render: () => {
    const [value, setValue] = useState<string>("");

    return (
      <div className="w-full max-w-md space-y-2">
        <Label htmlFor="phone-with-code">Phone Number with Country Code</Label>
        <PhoneInput
          id="phone-with-code"
          value={value}
          onChange={setValue}
          international
          defaultCountry="TR"
          placeholder="Enter a phone number"
        />
        <p className="text-sm text-muted-foreground">
          Uses international format which includes the country calling code (e.g., +90 123 456 78 90)
        </p>
      </div>
    );
  },
};

export const States: Story = {
  render: () => {
    const [enabledValue, setEnabledValue] = useState<string>("");
    const [disabledValue] = useState<string>("+14155552671");

    return (
      <div className="w-full max-w-md space-y-4">
        <div className="space-y-2">
          <Label htmlFor="phone-enabled">Enabled</Label>
          <PhoneInput
            id="phone-enabled"
            value={enabledValue}
            onChange={setEnabledValue}
            defaultCountry="US"
            placeholder="Enter a phone number"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="phone-disabled">Disabled (Empty)</Label>
          <PhoneInput
            id="phone-disabled"
            disabled
            defaultCountry="US"
            placeholder="Enter a phone number"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="phone-disabled-value">Disabled (With Value)</Label>
          <PhoneInput
            id="phone-disabled-value"
            value={disabledValue}
            disabled
            defaultCountry="US"
          />
        </div>
      </div>
    );
  },
};

export const InForm: Story = {
  render: () => {
    const [phoneValue, setPhoneValue] = useState<string>("");
    const [submitted, setSubmitted] = useState<string>("");

    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      setSubmitted(phoneValue);
    };

    return (
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Contact Form</CardTitle>
          <CardDescription>Enter your phone number to continue</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="contact-phone">Phone Number *</Label>
              <PhoneInput
                id="contact-phone"
                value={phoneValue}
                onChange={setPhoneValue}
                defaultCountry="US"
                placeholder="Enter a phone number"
                required
              />
            </div>

            <Button type="submit" className="w-full">
              Submit
            </Button>

            {submitted && (
              <div className="rounded-lg border bg-muted p-4">
                <p className="text-sm font-medium">Submitted Value:</p>
                <p className="text-sm text-muted-foreground font-mono mt-1">
                  {submitted}
                </p>
              </div>
            )}
          </form>
        </CardContent>
      </Card>
    );
  },
};

export const FormValidation: Story = {
  render: () => {
    const [phoneValue, setPhoneValue] = useState<string>("");
    const [error, setError] = useState<string>("");
    const [submitted, setSubmitted] = useState<string>("");

    const validatePhone = (value: string): boolean => {
      if (!value) {
        setError("Phone number is required");
        return false;
      }
      // Basic E.164 format validation (starts with + and has 7-15 digits)
      if (!/^\+[1-9]\d{6,14}$/.test(value)) {
        setError("Please enter a valid phone number");
        return false;
      }
      setError("");
      return true;
    };

    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      if (validatePhone(phoneValue)) {
        setSubmitted(phoneValue);
      }
    };

    return (
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Validated Phone Input</CardTitle>
          <CardDescription>Phone number with validation</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="validated-phone">Phone Number *</Label>
              <PhoneInput
                id="validated-phone"
                value={phoneValue}
                onChange={(val) => {
                  setPhoneValue(val || "");
                  if (error) validatePhone(val || "");
                }}
                defaultCountry="US"
                placeholder="Enter a phone number"
                className={error ? "border-destructive" : ""}
              />
              {error && (
                <p className="text-xs text-destructive">{error}</p>
              )}
            </div>

            <Button type="submit" className="w-full">
              Validate & Submit
            </Button>

            {submitted && !error && (
              <div className="rounded-lg border bg-green-50 dark:bg-green-950 p-4">
                <p className="text-sm font-medium text-green-900 dark:text-green-100">
                  Valid Phone Number:
                </p>
                <p className="text-sm text-green-700 dark:text-green-300 font-mono mt-1">
                  {submitted}
                </p>
              </div>
            )}
          </form>
        </CardContent>
      </Card>
    );
  },
};

export const MultipleCountries: Story = {
  render: () => {
    const [usPhone, setUsPhone] = useState<string>("");
    const [ukPhone, setUkPhone] = useState<string>("");
    const [jpPhone, setJpPhone] = useState<string>("");
    const [dePhone, setDePhone] = useState<string>("");

    return (
      <div className="w-full max-w-md space-y-4">
        <div className="space-y-2">
          <Label htmlFor="phone-us-multi">United States</Label>
          <PhoneInput
            id="phone-us-multi"
            value={usPhone}
            onChange={setUsPhone}
            defaultCountry="US"
            placeholder="+1 (555) 123-4567"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="phone-uk-multi">United Kingdom</Label>
          <PhoneInput
            id="phone-uk-multi"
            value={ukPhone}
            onChange={setUkPhone}
            defaultCountry="GB"
            placeholder="+44 20 1234 5678"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="phone-jp-multi">Japan</Label>
          <PhoneInput
            id="phone-jp-multi"
            value={jpPhone}
            onChange={setJpPhone}
            defaultCountry="JP"
            placeholder="+81 3-1234-5678"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="phone-de-multi">Germany</Label>
          <PhoneInput
            id="phone-de-multi"
            value={dePhone}
            onChange={setDePhone}
            defaultCountry="DE"
            placeholder="+49 30 12345678"
          />
        </div>
      </div>
    );
  },
};

export const CountryCodeEditable: Story = {
  render: () => {
    const [editableValue, setEditableValue] = useState<string>("");
    const [nonEditableValue, setNonEditableValue] = useState<string>("");

    return (
      <div className="w-full max-w-md space-y-4">
        <div className="space-y-2">
          <Label htmlFor="phone-editable">Editable Country Code</Label>
          <PhoneInput
            id="phone-editable"
            value={editableValue}
            onChange={setEditableValue}
            countryCallingCodeEditable={true}
            defaultCountry="US"
            placeholder="Enter a phone number"
          />
          <p className="text-sm text-muted-foreground">
            You can type the country code directly in the input
          </p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="phone-non-editable">Non-Editable Country Code</Label>
          <PhoneInput
            id="phone-non-editable"
            value={nonEditableValue}
            onChange={setNonEditableValue}
            countryCallingCodeEditable={false}
            defaultCountry="US"
            placeholder="Enter a phone number"
          />
          <p className="text-sm text-muted-foreground">
            Country code can only be changed via the dropdown
          </p>
        </div>
      </div>
    );
  },
};

export const ContactFormExample: Story = {
  render: () => {
    const [formData, setFormData] = useState({
      name: "",
      email: "",
      phone: "",
      message: "",
    });
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      setSubmitted(true);
    };

    return (
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Contact Us</CardTitle>
          <CardDescription>
            Fill out the form below and we'll get back to you soon
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="contact-name">Name</Label>
              <input
                id="contact-name"
                type="text"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm"
                placeholder="John Doe"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="contact-email">Email</Label>
              <input
                id="contact-email"
                type="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm"
                placeholder="john@example.com"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="contact-phone-form">Phone Number</Label>
              <PhoneInput
                id="contact-phone-form"
                value={formData.phone}
                onChange={(val) =>
                  setFormData({ ...formData, phone: val || "" })
                }
                defaultCountry="US"
                placeholder="Enter a phone number"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="contact-message">Message</Label>
              <textarea
                id="contact-message"
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                className="flex min-h-[80px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-base shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm"
                placeholder="Your message here..."
                required
              />
            </div>

            <Button type="submit" className="w-full">
              Send Message
            </Button>

            {submitted && (
              <div className="rounded-lg border bg-muted p-4 space-y-2">
                <p className="text-sm font-medium">Form Submitted:</p>
                <div className="text-sm text-muted-foreground font-mono space-y-1">
                  <p>Name: {formData.name}</p>
                  <p>Email: {formData.email}</p>
                  <p>Phone: {formData.phone}</p>
                  <p>Message: {formData.message}</p>
                </div>
              </div>
            )}
          </form>
        </CardContent>
      </Card>
    );
  },
};

export const WithInitialValue: Story = {
  render: () => {
    const [value1] = useState<string>("+14155552671");
    const [value2] = useState<string>("+442071234567");
    const [value3] = useState<string>("+81312345678");

    return (
      <div className="w-full max-w-md space-y-4">
        <div className="space-y-2">
          <Label htmlFor="phone-initial-us">US Number</Label>
          <PhoneInput
            id="phone-initial-us"
            value={value1}
            defaultCountry="US"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="phone-initial-uk">UK Number</Label>
          <PhoneInput
            id="phone-initial-uk"
            value={value2}
            defaultCountry="GB"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="phone-initial-jp">Japan Number</Label>
          <PhoneInput
            id="phone-initial-jp"
            value={value3}
            defaultCountry="JP"
          />
        </div>
      </div>
    );
  },
};

export const CustomPlaceholders: Story = {
  render: () => {
    return (
      <div className="w-full max-w-md space-y-4">
        <div className="space-y-2">
          <Label htmlFor="phone-placeholder-1">Custom Placeholder 1</Label>
          <PhoneInput
            id="phone-placeholder-1"
            defaultCountry="US"
            placeholder="Your mobile number"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="phone-placeholder-2">Custom Placeholder 2</Label>
          <PhoneInput
            id="phone-placeholder-2"
            defaultCountry="GB"
            placeholder="Contact number"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="phone-placeholder-3">Custom Placeholder 3</Label>
          <PhoneInput
            id="phone-placeholder-3"
            defaultCountry="TR"
            placeholder="Telefon numaranız"
          />
        </div>
      </div>
    );
  },
};

export const FormattingValue: Story = {
  render: () => {
    const [value, setValue] = useState<string>("");

    return (
      <div className="w-full max-w-md space-y-4">
        <div className="space-y-2">
          <Label htmlFor="phone-formatting">Phone Number</Label>
          <PhoneInput
            id="phone-formatting"
            value={value}
            onChange={setValue}
            defaultCountry="FI"
            placeholder="Enter a phone number"
          />
        </div>
        
        {value && (
          <div className="space-y-2 text-sm">
            <p>
              <span className="font-medium">National:</span>{" "}
              <span className="font-mono">{formatPhoneNumber(value)}</span>
            </p>
            <p>
              <span className="font-medium">International:</span>{" "}
              <span className="font-mono">{formatPhoneNumberIntl(value)}</span>
            </p>
            <p>
              <span className="font-medium">Country code:</span>{" "}
              <span className="font-mono">{value.match(/^\+(\d+)/)?.[1]}</span>
            </p>
          </div>
        )}
      </div>
    );
  },
};

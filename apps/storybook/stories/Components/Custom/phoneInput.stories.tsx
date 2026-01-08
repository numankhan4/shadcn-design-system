import React, {useState} from "react";
import type {Meta, StoryObj} from "@storybook/react-vite";
import {Button} from '@c4/reactui/components/ui/Button';
import {
    Field,
    FieldDescription,
    FieldGroup,
    FieldLabel,
    FieldLegend,
    FieldSeparator,
    FieldSet,
} from '@c4/reactui/components/ui/field';
import {ReactPhoneNumberInput as PhoneNumberInput} from '@c4/reactui/components/custom/index';
import type {E164Number} from "libphonenumber-js";
import {
    formatPhoneNumber,
    formatPhoneNumberIntl,
    isPossiblePhoneNumber,
    isValidPhoneNumber,
} from "react-phone-number-input";
import ru from "react-phone-number-input/locale/ru";

const meta: Meta<typeof PhoneNumberInput> = {
    title: "Components/Custom/Phone Input",
    component: PhoneNumberInput,
    tags: ["autodocs"],
    parameters: {
        layout: "centered",
        docs: {
            description: {
                component: "A comprehensive phone number input component with country selection, validation, formatting, and customizable variants including size, filled, and pill styles.",
            },
        },
    },
    argTypes: {
        size: {
            control: "select",
            options: ["xs", "sm", "md", "lg"],
            description: "Size of the input field and country selector button",
            table: {
                defaultValue: {summary: "md"},
            },
        },
        filled: {
            control: "boolean",
            description: "Apply filled background styling to input and button",
            table: {
                defaultValue: {summary: "false"},
            },
        },
        pill: {
            control: "boolean",
            description: "Apply fully rounded (pill) styling",
            table: {
                defaultValue: {summary: "false"},
            },
        },
        disabled: {
            control: "boolean",
            description: "Disable the input field and country selector",
            table: {
                defaultValue: {summary: "false"},
            },
        },
        error: {
            control: "text",
            description: "Error message to display below the input",
        },
        label: {
            control: "text",
            description: "Label text displayed above the input",
        },
        required: {
            control: "boolean",
            description: "Show required asterisk in label",
            table: {
                defaultValue: {summary: "false"},
            },
        },
        placeholder: {
            control: "text",
            description: "Placeholder text for the input field",
        },
        defaultCountry: {
            control: "text",
            description: "Initial country code (e.g., 'US', 'PK', 'RU')",
        },
        international: {
            control: "boolean",
            description: "Show country calling code in format",
            table: {
                defaultValue: {summary: "true"},
            },
        },
        countryCallingCodeEditable: {
            control: "boolean",
            description: "Allow editing the country calling code",
            table: {
                defaultValue: {summary: "true"},
            },
        },
    },
    args: {
        size: "md",
        filled: false,
        pill: false,
        disabled: false,
        international: true,
        countryCallingCodeEditable: true,
    },
};

export default meta;
type Story = StoryObj<typeof PhoneNumberInput>;

/* -------------------------------------------------------------------------- */
/*                              Playground                                    */
/* -------------------------------------------------------------------------- */

/**
 * Interactive playground to test all phone input configurations and variants
 */
export const Playground: Story = {
    render: (args) => {
        const [value, setValue] = useState<E164Number | undefined>();
        return (
            <Field className="w-xs">
                <FieldLabel>Phone Number Input</FieldLabel>
                <PhoneNumberInput
                    {...args}
                    value={value}
                    onChange={setValue}
                    placeholder="Enter phone number"
                    defaultCountry={args.defaultCountry || "US"}
                />
                <FieldDescription>
                    {value ? (
                        <div className="mt-2 grid gap-1 text-sm">
                            <div>
                                <strong>Value:</strong> {value}
                            </div>
                            <div>
                                <strong>Formatted:</strong> {formatPhoneNumberIntl(value)}
                            </div>
                            <div>
                                <strong>Valid:</strong> {String(isValidPhoneNumber(value))}
                            </div>
                        </div>
                    ) : (
                        "Enter a phone number to see details"
                    )}
                </FieldDescription>
            </Field>
        );
    },
};

/* -------------------------------------------------------------------------- */
/*                              Size Variants                                 */
/* -------------------------------------------------------------------------- */

/**
 * Extra Small size variant - extra compact phone input
 */
export const SizeExtraSmall: Story = {
    render: () => {
        const [value, setValue] = useState<E164Number | undefined>();
        return (
            <Field className="gap-1">
                <FieldLabel className="text-xs font-medium">Extra Small (xs)</FieldLabel>
                <PhoneNumberInput
                    size="xs"
                    value={value}
                    onChange={setValue}
                    defaultCountry="US"
                    placeholder="Enter phone number"
                />
                <FieldDescription>Extra compact size variant (28px height)</FieldDescription>
            </Field>
        );
    },
};

/**
 * Small size variant - compact phone input
 */
export const SizeSmall: Story = {
    render: () => {
        const [value, setValue] = useState<E164Number | undefined>();
        return (
            <Field className="gap-1">
                <FieldLabel className="text-sm font-medium">Small Size</FieldLabel>
                <PhoneNumberInput
                    size="sm"
                    value={value}
                    onChange={setValue}
                    defaultCountry="US"
                    placeholder="Enter phone number"
                />
                <FieldDescription>Compact size variant</FieldDescription>
            </Field>
        );
    },
};

/**
 * Medium size variant (default) - standard phone input
 */
export const SizeMedium: Story = {
    render: () => {
        const [value, setValue] = useState<E164Number | undefined>();
        return (
            <Field className="gap-1">
                <FieldLabel className="text-sm font-medium">Medium Size (Default)</FieldLabel>
                <PhoneNumberInput
                    size="md"
                    value={value}
                    onChange={setValue}
                    defaultCountry="US"
                    placeholder="Enter phone number"
                />
                <FieldDescription>Standard size variant</FieldDescription>
            </Field>
        );
    },
};

/**
 * Large size variant - spacious phone input
 */
export const SizeLarge: Story = {
    render: () => {
        const [value, setValue] = useState<E164Number | undefined>();
        return (
            <Field className="gap-1">
                <FieldLabel className="text-sm font-medium">Large Size</FieldLabel>
                <PhoneNumberInput
                    size="lg"
                    value={value}
                    onChange={setValue}
                    defaultCountry="US"
                    placeholder="Enter phone number"
                />
                <FieldDescription>Spacious size variant (40px height)</FieldDescription>
            </Field>
        );
    },
};

/* -------------------------------------------------------------------------- */
/*                           Filled Variant                                   */
/* -------------------------------------------------------------------------- */

/**
 * Filled variant with background styling
 */
export const Filled: Story = {
    render: () => {
        const [value, setValue] = useState<E164Number | undefined>();
        return (
            <Field>
                <FieldLabel>Filled Style</FieldLabel>
                <PhoneNumberInput
                    filled
                    value={value}
                    onChange={setValue}
                    defaultCountry="US"
                    placeholder="Enter phone number"
                />
                <FieldDescription>Input with filled background</FieldDescription>
            </Field>
        );
    },
};

/**
 * Filled variant with large size
 */
export const FilledLarge: Story = {
    render: () => {
        const [value, setValue] = useState<E164Number | undefined>();
        return (
            <Field>
                <FieldLabel>Filled - Large</FieldLabel>
                <PhoneNumberInput
                    filled
                    size="lg"
                    value={value}
                    onChange={setValue}
                    defaultCountry="US"
                    placeholder="Enter phone number"
                />
                <FieldDescription>Filled background with large size</FieldDescription>
            </Field>
        );
    },
};

/* -------------------------------------------------------------------------- */
/*                            Pill Variant                                    */
/* -------------------------------------------------------------------------- */

/**
 * Pill variant with fully rounded corners
 */
export const Pill: Story = {
    render: () => {
        const [value, setValue] = useState<E164Number | undefined>();
        return (
            <Field>
                <FieldLabel>Pill Shape</FieldLabel>
                <PhoneNumberInput
                    pill
                    value={value}
                    onChange={setValue}
                    defaultCountry="US"
                    placeholder="Enter phone number"
                />
                <FieldDescription>Input with rounded pill shape</FieldDescription>
            </Field>
        );
    },
};

/**
 * Pill variant with filled background
 */
export const PillFilled: Story = {
    render: () => {
        const [value, setValue] = useState<E164Number | undefined>();
        return (
            <Field>
                <FieldLabel>Pill - Filled</FieldLabel>
                <PhoneNumberInput
                    pill
                    filled
                    value={value}
                    onChange={setValue}
                    defaultCountry="US"
                    placeholder="Enter phone number"
                />
                <FieldDescription>Pill shape with filled background</FieldDescription>
            </Field>
        );
    },
};

/**
 * Pill variant with large size and filled background
 */
export const PillFilledLarge: Story = {
    render: () => {
        const [value, setValue] = useState<E164Number | undefined>();
        return (
            <Field>
                <FieldLabel>Pill - Filled - Large</FieldLabel>
                <PhoneNumberInput
                    pill
                    filled
                    size="lg"
                    value={value}
                    onChange={setValue}
                    defaultCountry="US"
                    placeholder="Enter phone number"
                />
                <FieldDescription>All variants combined</FieldDescription>
            </Field>
        );
    },
};

/* -------------------------------------------------------------------------- */
/*                          State Variants                                    */
/* -------------------------------------------------------------------------- */

/**
 * Disabled state
 */
export const Disabled: Story = {
    render: () => {
        const [value, setValue] = useState<E164Number | undefined>("+12015550123" as E164Number);
        return (
            <Field>
                <FieldLabel>Disabled State</FieldLabel>
                <PhoneNumberInput
                    disabled
                    value={value}
                    onChange={setValue}
                    defaultCountry="US"
                    placeholder="Enter phone number"
                />
                <FieldDescription>Input is disabled</FieldDescription>
            </Field>
        );
    },
};

/* -------------------------------------------------------------------------- */
/*                          Basic Examples                                    */
/* -------------------------------------------------------------------------- */

export const Default: Story = {
    render: () => {
        const [value, setValue] = useState<E164Number | undefined>();
        return (
            <Field>
                <FieldLabel>Default Phone Input (US)</FieldLabel>
                <PhoneNumberInput
                    value={value}
                    onChange={setValue}
                    placeholder="Enter mobile number"
                    defaultCountry="US"
                />
                <FieldDescription>Basic phone input with default country (US)</FieldDescription>
            </Field>
        );
    },
};

export const PakistanDefault: Story = {
    render: () => {
        const [value, setValue] = useState<E164Number | undefined>();
        return (
            <Field>
                <FieldLabel>Phone Input (Pakistan)</FieldLabel>
                <PhoneNumberInput
                    value={value}
                    onChange={setValue}
                    defaultCountry="PK"
                    placeholder="Enter phone number"
                />
                <FieldDescription>Example with defaultCountry="PK"</FieldDescription>
            </Field>
        );
    },
};

export const RussianLabels: Story = {
    render: () => {
        const [value, setValue] = useState<E164Number | undefined>();
        return (
            <Field>
                <FieldLabel>ÐœÐµÐ¶Ð´ÑƒÐ½Ð°Ñ€Ð¾Ð´Ð½Ñ‹Ð¹ Ñ‚ÐµÐ»ÐµÑ„Ð¾Ð½ (Russian Labels)</FieldLabel>
                <PhoneNumberInput
                    value={value}
                    onChange={setValue}
                    defaultCountry="RU"
                    placeholder="Ð’Ð°Ñˆ Ñ‚ÐµÐ»ÐµÑ„Ð¾Ð½"
                    labels={ru}
                />
                <FieldDescription>Localized labels (Russian)</FieldDescription>
            </Field>
        );
    },
};

export const ForceInternational: Story = {
    render: () => {
        const [value, setValue] = useState<E164Number | undefined>();
        return (
            <Field>
                <FieldLabel>Force International Format (+7)</FieldLabel>
                <PhoneNumberInput
                    value={value}
                    onChange={setValue}
                    international
                    defaultCountry="RU"
                    placeholder="+7"
                />
                <FieldDescription>Always shows +7 prefix, cannot remove it</FieldDescription>
            </Field>
        );
    },
};

export const LockedCountryCode: Story = {
    render: () => {
        const [value, setValue] = useState<E164Number | undefined>();
        return (
            <Field>
                <FieldLabel>Locked Country Code</FieldLabel>
                <PhoneNumberInput
                    value={value}
                    onChange={setValue}
                    international
                    countryCallingCodeEditable={false}
                    defaultCountry="RU"
                    placeholder="+7"
                />
                <FieldDescription>Country code locked (non-editable)</FieldDescription>
            </Field>
        );
    },
};

export const NationalFormat: Story = {
    render: () => {
        const [value, setValue] = useState<E164Number | undefined>();
        return (
            <Field>
                <FieldLabel>National Format (Russia)</FieldLabel>
                <PhoneNumberInput
                    value={value}
                    onChange={setValue}
                    international={false}
                    defaultCountry="RU"
                    placeholder="8 905 123-45-67"
                />
                <FieldDescription>Shows national format without +7</FieldDescription>
            </Field>
        );
    },
};

export const InitialValues: Story = {
    render: () => {
        const [intlValue, setIntl] = useState<E164Number | undefined>("+78005553535" as E164Number);
        const [natValue, setNat] = useState<E164Number | undefined>("+78005553535" as E164Number);
        return (
            <FieldGroup className={'w-xs'}>
                <Field>
                    <FieldLabel>Initial International</FieldLabel>
                    <PhoneNumberInput
                        value={intlValue}
                        onChange={setIntl}
                        defaultCountry="RU"
                        placeholder="+7 800 555 35 35"
                    />
                </Field>
                <Field>
                    <FieldLabel>Initial National</FieldLabel>
                    <PhoneNumberInput
                        value={natValue}
                        onChange={setNat}
                        initialValueFormat="national"
                        defaultCountry="RU"
                        placeholder="8 (800) 555-35-35"
                    />
                </Field>
            </FieldGroup>
        );
    },
};

export const FormattingDemo: Story = {
    render: () => {
        const [value, setValue] = useState<E164Number | undefined>();
        return (
            <Field>
                <FieldLabel>Formatting Demo</FieldLabel>
                <PhoneNumberInput
                    value={value}
                    onChange={setValue}
                    placeholder="Enter phone number"
                    defaultCountry="US"
                />
                <FieldDescription>
                    <div className="mt-2 grid gap-1 text-sm">
                        <div>
                            <strong>Value:</strong> {value || "Not set"}
                        </div>
                        <div>
                            <strong>National:</strong> {value ? formatPhoneNumber(value) : "N/A"}
                        </div>
                        <div>
                            <strong>International:</strong> {value ? formatPhoneNumberIntl(value) : "N/A"}
                        </div>
                    </div>
                </FieldDescription>
            </Field>
        );
    },
};

export const ValidationDemo: Story = {
    render: () => {
        const [value, setValue] = useState<E164Number | undefined>();
        return (
            <Field>
                <FieldLabel>Validation Demo</FieldLabel>
                <PhoneNumberInput
                    value={value}
                    onChange={setValue}
                    placeholder="Enter phone number"
                    defaultCountry="US"
                    error={
                        value
                            ? isValidPhoneNumber(value)
                                ? undefined
                                : "Invalid phone number"
                            : "Phone number required"
                    }
                />
                <FieldDescription>
                    <div className="mt-2 grid gap-1 text-sm">
                        <div>
                            <strong>Is Possible:</strong>{" "}
                            {value ? String(isPossiblePhoneNumber(value)) : "N/A"}
                        </div>
                        <div>
                            <strong>Is Valid:</strong>{" "}
                            {value ? String(isValidPhoneNumber(value)) : "N/A"}
                        </div>
                    </div>
                </FieldDescription>
            </Field>
        );
    },
};

export const UnicodeFlags: Story = {
    render: () => {
        const [value, setValue] = useState<E164Number | undefined>();
        return (
            <Field>
                <FieldLabel>Unicode Flag Icons ðŸŒ</FieldLabel>
                <PhoneNumberInput
                    value={value}
                    onChange={setValue}
                    placeholder="Enter phone number"
                    countrySelectProps={{unicodeFlags: true}}
                    defaultCountry="AD"
                />
                <FieldDescription>
          <span className="space-y-2 text-xs">
            <p>
              To enable Unicode emoji flags, use{" "}
                <code>{value}</code>
            </p>
            <p>⚠️ Note: Windows 10 may show 2-letter codes instead of emojis.</p>
          </span>
                </FieldDescription>
            </Field>
        );
    },
};

/* -------------------------------------------------------------------------- */
/*                              Full Form Example                             */
/* -------------------------------------------------------------------------- */

export const FullFormDemo: Story = {
    render: () => {
        const [mobile, setMobile] = useState<E164Number | undefined>();
        const [alt, setAlt] = useState<E164Number | undefined>();
        const [error, setError] = useState("");

        const handleSubmit = (e: React.FormEvent) => {
            e.preventDefault();
            if (!mobile || !alt) {
                setError("Both fields are required");
            } else {
                setError("");
                alert(`Submitted:\nMobile: ${mobile}\nAlt: ${alt}`);
            }
        };

        return (
            <form onSubmit={handleSubmit} className="w-xs max-w-full">
                <FieldGroup>
                    <FieldSet>
                        <FieldLegend>Shipping Contact Details</FieldLegend>
                        <FieldDescription>All fields are required.</FieldDescription>
                        <Field>
                            <FieldLabel>Mobile</FieldLabel>
                            <PhoneNumberInput
                                value={mobile}
                                onChange={setMobile}
                                defaultCountry="US"
                                placeholder="Enter mobile"
                                error={!mobile && error ? "Required" : undefined}
                            />
                        </Field>
                        <Field>
                            <FieldLabel>Alternate Phone</FieldLabel>
                            <PhoneNumberInput
                                value={alt}
                                onChange={setAlt}
                                defaultCountry="PK"
                                placeholder="Enter phone"
                                error={!alt && error ? "Required" : undefined}
                            />
                        </Field>
                    </FieldSet>
                    <FieldSeparator/>
                    <Field orientation="horizontal">
                        <Button type="submit">Submit</Button>
                        <Button
                            variant="outline"
                            type="button"
                            onClick={() => {
                                setMobile(undefined);
                                setAlt(undefined);
                                setError("");
                            }}
                        >
                            Reset
                        </Button>
                    </Field>
                </FieldGroup>
            </form>
        );
    },
};



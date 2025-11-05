// phoneInput.stories.tsx
import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "../../../components/ui/Button";
import {
    Field,
    FieldDescription,
    FieldGroup,
    FieldLabel,
    FieldLegend,
    FieldSeparator,
    FieldSet,
} from "../../../components/ui/field";
import PhoneNumberInput from "../../../components/custom/phone-input/phone-input";
import type { E164Number } from "libphonenumber-js";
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
    parameters: {
        layout: "centered",
    },
};
export default meta;
type Story = StoryObj<typeof PhoneNumberInput>;

/* -------------------------------------------------------------------------- */
/*                               Basic Examples                               */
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
                    defaultCountry="US"
                    placeholder="Enter mobile number"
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
                <FieldLabel>Международный телефон (Russian Labels)</FieldLabel>
                <PhoneNumberInput
                    value={value}
                    onChange={setValue}
                    defaultCountry="RU"
                    placeholder="Ваш телефон"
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
                <FieldLabel>Unicode Flag Icons 🌍</FieldLabel>
                <PhoneNumberInput
                    value={value}
                    onChange={setValue}
                    placeholder="Enter phone number"
                    countrySelectProps={{ unicodeFlags: true }}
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
                    <FieldSeparator />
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

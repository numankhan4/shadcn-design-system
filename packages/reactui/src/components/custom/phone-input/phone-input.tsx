import React, {forwardRef, useMemo, useCallback, useRef, useState, useEffect} from "react";
import PhoneInput, {isValidPhoneNumber, Value} from "react-phone-number-input";
import "react-phone-number-input/style.css";
import {InputEX} from "../../extended/input/InputEX";
import {Popover, PopoverContent, PopoverTrigger} from "../../ui/popover";
import {Button} from "../../ui/Button";
import {cn} from "../../../utils/cn";
import {AlertTriangle, CheckIcon, ChevronsUpDown} from "lucide-react";
import {CountryCode, E164Number, getCountries, getCountryCallingCode} from "libphonenumber-js";
import en from "react-phone-number-input/locale/en";
import type {Labels} from "react-phone-number-input";
import {Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList} from "../../ui/command";
import {ScrollArea} from "../../ui/scroll-area";
import * as RPNInput from "react-phone-number-input";
import flags from "react-phone-number-input/flags";

export interface PhoneNumberInputProps {
    value?: Value;
    onChange?: (value?: E164Number | undefined) => void;
    onCountryChange?: (country?: CountryCode) => void;
    label?: React.ReactNode;
    placeholder?: string;
    defaultCountry?: CountryCode;
    countries?: CountryCode[];
    labels?: Labels;
    error?: string | boolean;
    required?: boolean;
    name?: string;
    id?: string;
    className?: string;
    disabled?: boolean;
    readOnly?: boolean;
    autoComplete?: string;
    inputProps?: Record<string, unknown>;
    international?: boolean;
    countryCallingCodeEditable?: boolean;
    initialValueFormat?: "national";
    limitMaxLength?: boolean;
    smartCaret?: boolean;
    addInternationalOption?: boolean;
    focusInputOnCountrySelection?: boolean;
    countrySelectProps?: {
        unicodeFlags?: boolean;
    };
}

interface CustomInputProps
    extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "onChange"> {
    value?: string | number | readonly string[];
    onChange?: (value: string) => void;
    placeholder?: string;
    showError?: boolean;
}

interface CountrySelectProps {
    disabled?: boolean;
    value?: CountryCode;
    onChange: (country: CountryCode) => void;
    labels?: Record<string, string>;
    unicodeFlags?: boolean;
}

export const CountrySelect: React.FC<CountrySelectProps> = ({
                                                                disabled,
                                                                value: selectedCountry,
                                                                onChange,
                                                                labels = en,
                                                                unicodeFlags = false,
                                                            }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [searchValue, setSearchValue] = useState("");
    const scrollAreaRef = useRef<HTMLDivElement>(null);
    const triggerRef = useRef<HTMLButtonElement>(null);
    const [popoverWidth, setPopoverWidth] = useState<number>(0);

    // 🔥 Memoize countries list - no need to call getCountries() on every render
    const countries = useMemo(() => getCountries(), []);

    // 🔥 Memoize filtered countries - performance optimization
    const filteredCountries = useMemo(() => {
        if (!searchValue) return countries;
        const lowerSearch = searchValue.toLowerCase();
        return countries.filter((c) => {
            const label = labels[c] || c;
            return label.toLowerCase().includes(lowerSearch);
        });
    }, [countries, searchValue, labels]);

    // 🔥 Cleanup setTimeout to prevent memory leak
    const handleSearch = useCallback((value: string) => {
        setSearchValue(value);
        const timeoutId = setTimeout(() => {
            const viewport = scrollAreaRef.current?.querySelector(
                "[data-radix-scroll-area-viewport]"
            );
            if (viewport) viewport.scrollTop = 0;
        }, 0);

        // Cleanup on unmount or re-run
        return () => clearTimeout(timeoutId);
    }, []);

    // 🔥 Use ResizeObserver for better width tracking (no DOM queries)
    useEffect(() => {
        if (!isOpen || !triggerRef.current) return;

        const updateWidth = () => {
            const parent = triggerRef.current?.closest(".PhoneInput");
            if (parent instanceof HTMLElement) {
                setPopoverWidth(parent.offsetWidth);
            }
        };

        updateWidth();

        const resizeObserver = new ResizeObserver(updateWidth);
        const parent = triggerRef.current.closest(".PhoneInput");
        if (parent) resizeObserver.observe(parent);

        // 🔥 Cleanup observer to prevent memory leak
        return () => resizeObserver.disconnect();
    }, [isOpen]);

    return (
        <Popover
            open={isOpen}
            modal
            onOpenChange={(open) => {
                setIsOpen(open);
                if (open) setSearchValue("");
            }}
        >
            <PopoverTrigger asChild>
                <Button
                    ref={triggerRef}
                    type="button"
                    variant="outline"
                    disabled={disabled}
                    className={cn(
                        "flex items-center gap-1 rounded-e-none rounded-s-md border-r-0 px-3 focus:z-10 ",
                        disabled && "opacity-70 cursor-not-allowed"
                    )}
                >
                    {selectedCountry ? (
                        <Flag country={selectedCountry} countryName={selectedCountry} unicodeFlags={unicodeFlags}/>
                    ) : (
                        <span
                            className="flex h-4 w-6 overflow-hidden rounded-sm bg-foreground/20 [&_svg:not([class*='size-'])]:size-full"/>
                    )}
                    <ChevronsUpDown
                        className={cn(
                            "-mr-1 size-3.5 otext-primary",
                            disabled ? "hidden" : "opacity-100"
                        )}
                    />
                </Button>
            </PopoverTrigger>

            {/* 🔹 PopoverContent width dynamically synced with .PhoneInput container */}
            <PopoverContent
                className="p-0"
                sideOffset={4}
                align="start"
                style={{
                    width: popoverWidth || 320,
                }}
            >
                <Command>
                    <CommandInput
                        value={searchValue}
                        onValueChange={handleSearch}
                        placeholder="Search country..."
                    />
                    <CommandList>
                        <ScrollArea ref={scrollAreaRef} className="h-72">
                            <CommandEmpty>No country found.</CommandEmpty>
                            <CommandGroup>
                                {filteredCountries.map((country) => (
                                    <CountrySelectOption
                                        key={country}
                                        country={country}
                                        countryName={labels[country] || country}
                                        selectedCountry={selectedCountry}
                                        onChange={onChange}
                                        onSelectComplete={() => setIsOpen(false)}
                                        unicodeFlags={unicodeFlags}
                                    />
                                ))}
                            </CommandGroup>
                        </ScrollArea>
                    </CommandList>
                </Command>
            </PopoverContent>
        </Popover>
    );
};


interface CountrySelectOptionProps {
    country: CountryCode;
    countryName: string;
    selectedCountry?: CountryCode;
    onChange: (country: CountryCode) => void;
    onSelectComplete: () => void;
    unicodeFlags?: boolean;
}

// 🔥 Memoized to prevent unnecessary re-renders
const CountrySelectOption = React.memo(({
                                            country,
                                            countryName,
                                            selectedCountry,
                                            onChange,
                                            onSelectComplete,
                                            unicodeFlags = false,
                                        }: CountrySelectOptionProps) => {
    const handleSelect = useCallback(() => {
        onChange(country);
        onSelectComplete();
    }, [country, onChange, onSelectComplete]);

    const callingCode = useMemo(() => getCountryCallingCode(country), [country]);

    return (
        <CommandItem className="gap-2" onSelect={handleSelect}>
            <Flag country={country} countryName={country} unicodeFlags={unicodeFlags}/>
            <span className="flex-1 text-sm">{countryName}</span>
            <span className="text-sm text-muted-foreground/70">
        +{callingCode}
      </span>
            <CheckIcon
                className={cn(
                    "ml-auto size-4",
                    country === selectedCountry ? "opacity-100" : "opacity-0"
                )}
            />
        </CommandItem>
    );
});

CountrySelectOption.displayName = "CountrySelectOption";


interface FlagProps extends RPNInput.FlagProps {
    unicodeFlags?: boolean;
}

export const Flag = React.memo(({country, countryName, unicodeFlags = false}: FlagProps) => {
    const unicodeFlag = useMemo(() => {
        if (!unicodeFlags || !country) return null;
        return country
            .toUpperCase()
            .split('')
            .map(char => String.fromCodePoint(127397 + char.charCodeAt(0)))
            .join('');
    }, [country, unicodeFlags]);

    if (unicodeFlags && unicodeFlag) {
        return (
            <span className="text-lg leading-none contents" title={countryName}>
                {unicodeFlag}
            </span>
        );
    }

    const FlagSvg = flags[country];
    return (
        <span className="flex h-4 w-6 overflow-hidden rounded-sm bg-foreground/20 [&_svg:not([class*='size-'])]:size-full">
            {FlagSvg && <FlagSvg title={countryName}/>}
        </span>
    );
});

Flag.displayName = "Flag";

/**
 * CustomPhoneInput is a controlled Input styled for react-phone-number-input
 */
const CustomPhoneInput = forwardRef<HTMLInputElement, CustomInputProps>(
    ({value, onChange, placeholder, showError, ...rest}, ref) => {
        return (
            <InputEX
                {...rest}
                ref={ref}
                value={value ?? ""}
                onChange={(e) => onChange?.(e.target.value)}
                placeholder={placeholder}
                className={cn("pr-10 rounded-l-none", showError && "border-destructive")}
            />
        );
    }
);

CustomPhoneInput.displayName = "CustomPhoneInput";

const PhoneNumberInput = forwardRef<HTMLInputElement, PhoneNumberInputProps>(
    (
        {
            value,
            onChange,
            onCountryChange,
            placeholder = "Enter phone number",
            defaultCountry,
            countries,
            labels,
            error,
            name,
            id,
            disabled,
            readOnly,
            autoComplete,
            international = true,
            countryCallingCodeEditable = true,
            initialValueFormat,
            limitMaxLength,
            smartCaret = true,
            addInternationalOption,
            focusInputOnCountrySelection = true,
            countrySelectProps,
            inputProps = {},
        },
        _ref
    ) => {
        const showError = Boolean(error);
        const errorMessage = typeof error === "string" ? error : "";

        // 🔥 Memoize validation - only check when needed
        const isInvalidNumber = useMemo(() => {
            return value && !showError && !isValidPhoneNumber(value);
        }, [value, showError]);

        return (
            <div className={cn("w-full relative flex flex-col gap-1")}>
                <div className="relative">
                    <PhoneInput
                        international={international}
                        countryCallingCodeEditable={countryCallingCodeEditable}
                        defaultCountry={defaultCountry as CountryCode}
                        countries={countries as CountryCode[]}
                        labels={labels}
                        value={value}
                        onChange={onChange as (value: E164Number | undefined) => void}
                        onCountryChange={onCountryChange}
                        initialValueFormat={initialValueFormat as "national" | undefined}
                        id={id}
                        name={name}
                        disabled={disabled}
                        readOnly={readOnly}
                        autoComplete={autoComplete}
                        placeholder={placeholder}
                        limitMaxLength={limitMaxLength}
                        smartCaret={smartCaret}
                        addInternationalOption={addInternationalOption}
                        focusInputOnCountrySelection={focusInputOnCountrySelection}
                        inputComponent={CustomPhoneInput}
                        countrySelectComponent={CountrySelect}
                        countrySelectProps={countrySelectProps}
                        numberInputProps={{showError}}
                        {...inputProps}
                    />

                    {showError && (
                        <div className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none">
                            <AlertTriangle className="h-4 w-4 text-destructive"/>
                        </div>
                    )}
                </div>

                {showError && errorMessage && (
                    <p className="text-sm text-destructive">{errorMessage}</p>
                )}

                {isInvalidNumber && (
                    <p className="mt-1 text-sm text-amber-600">
                        Looks like this number could be invalid.
                    </p>
                )}
            </div>
        );
    }
);

PhoneNumberInput.displayName = "PhoneNumberInput";

export default PhoneNumberInput;

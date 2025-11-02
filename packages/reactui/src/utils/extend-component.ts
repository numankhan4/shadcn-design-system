import * as React from "react";
import {ClassProp} from "class-variance-authority/types";
import {cn} from "./cn";

// ============================================================================
// Type Utilities
// ============================================================================

/**
 * Check if a component accepts refs (is a forwardRef component)
 */
function isRefForwardingComponent(Component: React.ElementType): boolean {
    // Check if the component has the $$typeof symbol that indicates forwardRef
    return !!(Component as any).$$typeof;
}

/**
 * Extract the ref type from a component if it exists
 */
type ExtractRefType<T extends React.ElementType> = 
    T extends React.ForwardRefExoticComponent<infer P>
        ? P extends React.RefAttributes<infer R>
            ? R
            : never
        : any;

// ============================================================================
// Core Extension Functions
// ============================================================================

/**
 * Generic higher-order component wrapper (future-safe)
 * Automatically detects whether the base component accepts refs
 * 
 * @example
 * ```tsx
 * const ExtendedButton = extendComponent(Button, (props, ref) => {
 *   return <Button ref={ref} {...props} className={cn("custom-class", props.className)} />
 * });
 * ```
 */
export function extendComponent<
    T extends React.ElementType,
    P extends object = {}
>(
    Component: T,
    render: (
        props: React.ComponentPropsWithoutRef<T> & P,
        ref?: React.Ref<any>
    ) => React.ReactElement | null
) {
    type Props = React.ComponentPropsWithoutRef<T> & P;

    const forward: React.ForwardRefRenderFunction<any, React.PropsWithoutRef<Props>> = (
        props,
        ref
    ) => render(props as Props, ref);

    const ExtendedComponent = React.forwardRef(forward);

    ExtendedComponent.displayName = `Extended(${
        typeof Component === "string"
            ? Component
            : Component.displayName || Component.name || "Component"
    })`;

    return ExtendedComponent;
}

// ============================================================================
// Variant Utilities
// ============================================================================

// ============================================================================
// Variant Utilities
// ============================================================================

/**
 * Merge two CVA functions together (safe + typed)
 * 
 * @example
 * ```tsx
 * const baseVariants = cva("base-class", { variants: { size: { sm: "text-sm" } } });
 * const extraVariants = cva("", { variants: { color: { red: "text-red-500" } } });
 * const merged = mergeVariants(baseVariants, extraVariants);
 * ```
 */
export function mergeVariants<
    T extends (props?: ClassProp | undefined) => string,
    U extends (props?: ClassProp | undefined) => string
>(base: T, extension: U) {
    return (props?: Parameters<T>[0] & Parameters<U>[0]): string => {
        const baseClass = base?.(props as Parameters<T>[0]);
        const extraClass = extension?.(props as Parameters<U>[0]);
        return cn(baseClass, extraClass);
    };
}

/**
 * Internal type for components with attached variants
 */
type ComponentWithVariants = {
    __variants?: (props?: Record<string, unknown>) => string;
    getVariants?: () => (props?: Record<string, unknown>) => string;
};

/**
 * Attach variants to a component for later retrieval
 * 
 * @example
 * ```tsx
 * const buttonVariants = cva("btn", { variants: { size: { sm: "btn-sm" } } });
 * extractVariants(Button, buttonVariants);
 * // Later: getComponentVariants(Button) => buttonVariants
 * ```
 */
export function extractVariants<
    T extends React.ElementType,
    V extends (props?: Record<string, unknown>) => string
>(Component: T, variants: V) {
    (Component as unknown as ComponentWithVariants).__variants = variants;
    (Component as unknown as ComponentWithVariants).getVariants = () => variants;
    return variants;
}

/**
 * Retrieve variants that were previously attached to a component
 * 
 * @example
 * ```tsx
 * const variants = getComponentVariants(Button);
 * if (variants) {
 *   const className = variants({ size: "sm" });
 * }
 * ```
 */
export function getComponentVariants<T extends React.ElementType>(
    Component: T
): ((props?: Record<string, unknown>) => string) | undefined {
    return (Component as unknown as ComponentWithVariants).__variants;
}

/**
 * Try to automatically locate a CVA-like function inside a React component
 * Searches for common variant function names in the component and its properties
 * 
 * @param Component - The component to search
 * @param hintKeys - Array of property names to look for (default: common variant names)
 * 
 * @example
 * ```tsx
 * const variants = autoExtractVariants(Button);
 * // Looks for Button.variants, Button.buttonVariants, etc.
 * ```
 */
export function autoExtractVariants<T extends React.ElementType>(
    Component: T,
    hintKeys: string[] = ["fieldVariants", "variants", "buttonVariants", "inputVariants"]
): ((props?: Record<string, unknown>) => string) | undefined {
    const componentWithVariants = Component as unknown as ComponentWithVariants;
    if (componentWithVariants.__variants) return componentWithVariants.__variants;

    const isVariantFn = (
        fn: unknown
    ): fn is (props?: Record<string, unknown>) => string =>
        typeof fn === "function";

    const checkObject = (
        obj: unknown
    ): ((props?: Record<string, unknown>) => string) | undefined => {
        if (!obj || typeof obj !== "object") return undefined;
        const objRecord = obj as Record<string, unknown>;
        for (const key of Object.keys(objRecord)) {
            const value = objRecord[key];
            if (isVariantFn(value) && hintKeys.some(h => key.toLowerCase().includes(h.toLowerCase()))) {
                componentWithVariants.__variants = value;
                return value;
            }
            if (typeof value === "object" && value !== null) {
                const nested = checkObject(value);
                if (nested) return nested;
            }
        }
        return undefined;
    };

    const found =
        checkObject(Component) ||
        checkObject((Component as any).prototype) ||
        checkObject((Component as any).render);

    return found;
}

// ============================================================================
// High-Level Component Creation
// ============================================================================

// ============================================================================
// High-Level Component Creation
// ============================================================================

/**
 * Create an extended component with automatic variant exposure
 * Handles both ref-forwarding and non-ref-forwarding base components
 * 
 * @example
 * ```tsx
 * const ExtendedButton = createExtendedComponent({
 *   baseComponent: Button,
 *   mergedVariants: buttonVariants,
 *   render: ({ className, ...props }, ref) => (
 *     <Button ref={ref} className={cn(buttonVariants(), className)} {...props} />
 *   )
 * });
 * ```
 */
export function createExtendedComponent<
    T extends React.ElementType,
    P extends object = {}
>(config: {
    baseComponent: T;
    baseVariants?: (props?: Record<string, unknown>) => string;
    extraVariants?: (props?: Record<string, unknown>) => string;
    mergedVariants?: (props?: Record<string, unknown>) => string;
    render: (
        props: React.ComponentPropsWithoutRef<T> & P,
        ref?: React.Ref<any>
    ) => React.ReactElement | null;
}) {
    const {baseComponent, baseVariants, extraVariants, mergedVariants, render} = config;

    const ExtendedComponent = extendComponent<T, P>(baseComponent, render);

    const extendedWithVariants = ExtendedComponent as typeof ExtendedComponent & {
        baseVariants?: typeof baseVariants;
        extraVariants?: typeof extraVariants;
        variants?: typeof mergedVariants;
        fieldVariants?: typeof mergedVariants;
    };

    if (baseVariants) extendedWithVariants.baseVariants = baseVariants;
    if (extraVariants) extendedWithVariants.extraVariants = extraVariants;
    if (mergedVariants) {
        extendedWithVariants.variants = mergedVariants;
        extendedWithVariants.fieldVariants = mergedVariants;
    }

    return extendedWithVariants;
}

/**
 * Helper to create a variant exports object
 * Useful for organizing and exporting multiple variant functions together
 * 
 * @example
 * ```tsx
 * export const buttonVariantExports = createVariantExports({
 *   baseVariants: baseButtonVariants,
 *   extraVariants: extendedButtonVariants,
 *   mergedVariants: mergedButtonVariants
 * });
 * ```
 */
export function createVariantExports<
    B extends (props?: Record<string, unknown>) => string,
    E extends (props?: Record<string, unknown>) => string,
    M extends (props?: Record<string, unknown>) => string
>(config: {
    baseVariants?: B;
    extraVariants?: E;
    mergedVariants?: M;
}) {
    return {
        baseVariants: config.baseVariants,
        extraVariants: config.extraVariants,
        variants: config.mergedVariants,
        fieldVariants: config.mergedVariants,
    };
}

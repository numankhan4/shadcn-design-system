import * as React from "react";
import {ClassProp} from "class-variance-authority/types";
import {cn} from "./cn";

/**
 * Generic higher-order component wrapper (future-safe)
 */
export function extendComponent<
    T extends React.ElementType,
    P extends object = {}
>(
    Component: T,
    render: (
        props: React.ComponentPropsWithoutRef<T> & P,
        ref: React.Ref<
            React.ComponentPropsWithRef<T> extends { ref?: React.Ref<infer R> }
                ? R
                : unknown
        >
    ) => React.ReactElement | null
) {
    type Props = React.ComponentPropsWithoutRef<T> & P;
    type RefType = React.ComponentPropsWithRef<T> extends { ref?: React.Ref<infer R> }
        ? R
        : unknown;

    const forward: React.ForwardRefRenderFunction<
        RefType,
        React.PropsWithoutRef<Props>
    > = (props, ref) => render(props as Props, ref);

    const ExtendedComponent = React.forwardRef(forward);

    ExtendedComponent.displayName = `Extended(${
        typeof Component === "string"
            ? Component
            : Component.displayName || Component.name || "Component"
    })`;

    return ExtendedComponent;
}

/**
 * Merge two CVA functions together (safe + typed)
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

type ComponentWithVariants = {
    __variants?: (props?: Record<string, unknown>) => string;
    getVariants?: () => (props?: Record<string, unknown>) => string;
};

export function extractVariants<
    T extends React.ElementType,
    V extends (props?: Record<string, unknown>) => string
>(Component: T, variants: V) {
    (Component as unknown as ComponentWithVariants).__variants = variants;
    (Component as unknown as ComponentWithVariants).getVariants = () => variants;
    return variants;
}

export function getComponentVariants<T extends React.ElementType>(
    Component: T
): ((props?: Record<string, unknown>) => string) | undefined {
    return (Component as unknown as ComponentWithVariants).__variants;
}

/**
 * Try to automatically locate a CVA-like function inside a React component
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

/**
 * Create an extended component with automatic variant exposure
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
        ref: React.Ref<
            React.ComponentPropsWithRef<T> extends { ref?: React.Ref<infer R> }
                ? R
                : unknown
        >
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

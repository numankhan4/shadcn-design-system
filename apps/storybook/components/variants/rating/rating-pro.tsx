"use client";

import * as React from "react";
import { Star } from "@c4/shad-icons";
import { Slot } from "@radix-ui/react-slot";

import { cn } from '@c4/reactui/lib/utils';
/* -------------------------------------------------------
   Types
------------------------------------------------------- */
type Size = "sm" | "md" | "lg";
type Mode = "star" | "sentiment";

type ShapeComponent =
    | React.ComponentType<React.SVGProps<SVGSVGElement>>
    | ((props: React.SVGProps<SVGSVGElement>) => React.ReactNode);

interface RatingItemProps extends React.HTMLAttributes<HTMLDivElement> {
    shape?: ShapeComponent;
    children?: React.ReactNode;
    __index?: number;
    strokeWidth?: number;
}

interface ReactElementWithChildren extends React.ReactElement {
    props: {
        children?: React.ReactNode;
        asChild?: boolean;
        [key: string]: unknown;
    };
}

type RatingContextType = {
    value: number;
    max: number;
    size: Size;
    editable: boolean;
    hovered: number | null;
    mode: Mode;
    shape?: ShapeComponent;
    shapeClassEmpty?: string;
    shapeClassFilled?: string;
    setHovered: (value: number | null) => void;
    onChange?: (value: number) => void;
    focusIndex: number; // current focusable item (1-based)
    setFocusIndex: (value: number) => void;
    focusItem: (index: number) => void;
    rootRef: React.RefObject<HTMLDivElement | null>;
    selectedIndex: number; // current focusable item (1-based)
    setSelectedIndex: (value: number) => void;
    isShapedItem: boolean;
    selectedClassName?: string;
    itemPadding: string;
    actualItemCount: number; // actual number of rendered items
};

const RatingProContext = React.createContext<RatingContextType | null>(null);
const useRatingPro = () => {
    const ctx = React.useContext(RatingProContext);
    if (!ctx) throw new Error("RatingPro components must be inside <RatingPro/>");
    return ctx;
};

/* -------------------------------------------------------
   Variants
------------------------------------------------------- */
const sizeMap: Record<Size, { star: string; gap: string; text: string }> = {
    sm: { star: "w-4 h-4", gap: "gap-2", text: "text-xs" },
    md: { star: "w-6 h-6", gap: "gap-2.5", text: "text-sm" },
    lg: { star: "w-9 h-9", gap: "gap-3", text: "text-base" },
};

/* -------------------------------------------------------
   RatingPro Wrapper
------------------------------------------------------- */
type RatingProProps = Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> & {
    value: number;
    max?: number;
    size?: Size;
    editable?: boolean;
    showValue?: boolean;
    shape?: ShapeComponent;
    mode?: Mode;
    shapeClassEmpty?: string;
    shapeClassFilled?: string;
    onChange?: (value: number) => void;
    label?: React.ReactNode;
    isShapedItem?: boolean;
    selectedClassName?: string;
    itemPadding?: string;
};

const RatingPro = React.forwardRef<HTMLDivElement, RatingProProps>(({
    value,
    max = 5,
    size = "md",
    editable = false,
    showValue = false,
    shape,
    mode = "star",
    shapeClassEmpty,
    shapeClassFilled,
    onChange,
    label,
    className,
    children,
    isShapedItem = false,
    selectedClassName,
    itemPadding = "p-2",
    ...props
}, ref) => {
    const [hovered, setHovered] = React.useState<number | null>(null);
    const displayValue = editable && hovered !== null ? hovered : value;
    const [focusIndex, setFocusIndex] = React.useState<number>(() => (
        value > 0 ? Math.min(Math.ceil(value), max) : 1
    ));
    const [selectedIndex, setSelectedIndex] = React.useState<number>(() => (
        value > 0 ? Math.min(Math.ceil(value), max) : 0
    ));
    const rootRef = React.useRef<HTMLDivElement | null>(null);

    const autoItems = !children;
    const actualItemCount = autoItems ? max : React.Children.count(children);

    const focusItem = React.useCallback(
        (idx: number) => {
            if (!editable) return;
            if (idx < 1) return;
            const root = rootRef.current;
            if (!root) return;
            const el = root.querySelector<HTMLElement>(`[data-rating-index='${idx}']`);
            if (el) {
                setFocusIndex(idx);
                requestAnimationFrame(() => el.focus());
            }
        },
        [editable]
    );

    React.useEffect(() => {
        if (!editable) return;
        const target = value > 0 ? Math.min(Math.ceil(value), max) : 1;
        setFocusIndex(target);
    }, [value, max, editable]);

    React.useEffect(() => {
        const target = value > 0 ? Math.min(Math.ceil(value), max) : 0;
        setSelectedIndex(target);
    }, [value, max]);


    return (
        <RatingProContext.Provider
            value={{
                value: displayValue,
                max,
                size,
                editable,
                hovered,
                mode,
                shape,
                shapeClassEmpty,
                shapeClassFilled,
                focusIndex,
                setHovered,
                onChange,
                setFocusIndex,
                focusItem,
                rootRef,
                selectedIndex,
                setSelectedIndex,
                isShapedItem,
                selectedClassName,
                itemPadding,
                actualItemCount
            }}
        >
            <div
                ref={ref}
                data-slot="rating"
                className={cn("flex items-center", sizeMap[size].gap, className)}
                {...props}
            >
                {label && (
                    <span data-slot="rating-label" className={cn("text-muted-foreground", sizeMap[size].text)}>
                        {label}
                    </span>
                )}
                <div
                    className="flex items-center"
                    role={editable ? "radiogroup" : undefined}
                    aria-label={editable ? `Rating (${max})` : undefined}
                    ref={rootRef}
                    onClick={(e) => {
                        if (!editable) return;
                        const target = e.target as HTMLElement;
                        const itemEl = target.closest('[data-rating-index]') as HTMLElement | null;
                        if (itemEl) {
                            const idxAttr = itemEl.getAttribute('data-rating-index');
                            const idx = idxAttr ? parseInt(idxAttr, 10) : NaN;
                            if (!isNaN(idx) && idx >= 1 && idx <= max) {
                                onChange?.(idx);
                                focusItem(idx);
                                setSelectedIndex(idx);
                            }
                        }
                    }}
                >
                    {autoItems
                        ? Array.from({ length: max }, (_, i) => (
                            <RatingItemPro key={i} __index={i} />
                        ))
                        : React.Children.map(children, (child, index) => {
                            if (!React.isValidElement(child)) return child;

                            const childProps = (child as ReactElementWithChildren).props;
                            if (
                                childProps?.children &&
                                Array.isArray(childProps.children)
                            ) {
                                const newChildren = React.Children.map(childProps.children, (tooltipChild) => {
                                    const tooltipProps = React.isValidElement(tooltipChild) ? (tooltipChild as ReactElementWithChildren).props : {};
                                    if (
                                        React.isValidElement(tooltipChild) &&
                                        tooltipProps?.asChild &&
                                        tooltipProps?.children
                                    ) {
                                        const inner = tooltipProps.children;

                                        if (React.isValidElement(inner)) {
                                            return React.cloneElement(tooltipChild, {
                                                children: React.cloneElement(inner, {
                                                    __index: index,
                                                } as Partial<RatingItemProps>),
                                            } as Partial<ReactElementWithChildren['props']>);
                                        }
                                    }
                                    return tooltipChild;
                                });

                                return React.cloneElement(child, {
                                    ...childProps,
                                    children: newChildren,
                                } as Partial<ReactElementWithChildren['props']>);
                            }

                            return React.cloneElement(child, { __index: index } as Partial<RatingItemProps>);
                        })}
                </div>
                {showValue && (
                    <span
                        data-slot="rating-value"
                        className={cn("text-muted-foreground", sizeMap[size].text)}
                    >
                        {displayValue.toFixed(1)}
                    </span>
                )}
            </div>
        </RatingProContext.Provider>
    );
});
RatingPro.displayName = "RatingPro";

/* -------------------------------------------------------
   Internal Icon
------------------------------------------------------- */
function RatingProIcon({
    filledPercent,
    shapeClassEmpty,
    shapeClassFilled,
    shape,
    size,
    strokeWidth
}: {
    filledPercent: number;
    shapeClassEmpty?: string;
    shapeClassFilled?: string;
    shape?: ShapeComponent;
    size: Size;
    strokeWidth: number;
}) {
    const Icon = shape || Star;

    return (
        <div className="relative">
            <Icon
                data-slot="rating-star-empty"
                className={cn(
                    "text-muted-foreground/30 ",
                    sizeMap[size].star,
                    shapeClassEmpty
                )}
                strokeWidth={strokeWidth}
            />
            <div
                className="absolute inset-0 overflow-hidden"
                style={{ width: `${filledPercent}%` }}
            >
                <Icon
                    data-slot="rating-star-filled"
                    className={cn(
                        "text-yellow-400 fill-yellow-400",
                        sizeMap[size].star,
                        shapeClassFilled
                    )}
                    strokeWidth={strokeWidth}
                />
            </div>
        </div>
    );
}

/* -------------------------------------------------------
   Rating Item Pro
------------------------------------------------------- */
interface RatingItemProProps extends React.HTMLAttributes<HTMLDivElement> {
    shape?: ShapeComponent;
    children?: React.ReactNode;
    __index?: number;
    strokeWidth?: number;
    asChild?: boolean;
}

const RatingItemPro = React.forwardRef<HTMLDivElement, RatingItemProProps>(({
    shape,
    __index,
    children,
    asChild,
    ...props
}, ref) => {
    const ctx = useRatingPro();
    const {
        value: current,
        editable,
        hovered,
        setHovered,
        onChange,
        shape: parentShape,
        shapeClassEmpty,
        shapeClassFilled,
        size,
        mode,
        focusIndex,
        setFocusIndex,
        focusItem,
        isShapedItem,
        selectedIndex,
        setSelectedIndex,
        selectedClassName,
        itemPadding,
        actualItemCount,
    } = ctx;

    const index = (__index ?? 0) + 1;

    /* -------------------------------------------------------
       MODE LOGIC
    ------------------------------------------------------- */
    const isSentiment = mode === "sentiment";
    const filled = isSentiment ? current === index : current >= index;
    const percent = isSentiment
        ? (filled ? 100 : 0)
        : filled
            ? 100
            : (current > index - 1 && current < index
                ? (current - (index - 1)) * 100
                : 0);

    const childShape =
        React.isValidElement(children) && typeof children.type === "function"
            ? (children.type as ShapeComponent)
            : undefined;

    const Comp = asChild ? Slot : "div";
    let classNames = "";
    if (isShapedItem && isSentiment && selectedIndex === index) {
        classNames = selectedClassName || "bg-accent rounded-lg";
    }


    return (
        <Comp
            ref={ref}
            data-slot="rating-item"
            className={cn("relative inline-flex",
                editable && "cursor-pointer",
                isShapedItem && itemPadding,
                (isShapedItem && isSentiment && hovered === index) && 'bg-accent rounded-lg',
                classNames)}
            data-rating-index={index}
            onMouseEnter={(e) => {
                props?.onMouseEnter?.(e);
                if (editable) setHovered(index);
            }}
            onMouseLeave={(e) => {
                props?.onMouseLeave?.(e);
                if (editable) setHovered(null);
            }}
            onClick={(e) => {
                props?.onClick?.(e);
                if (editable) {
                    onChange?.(index);
                    focusItem(index);
                    setSelectedIndex(index);
                }
            }}
            role={editable ? "radio" : undefined}
            aria-checked={editable ? filled : undefined}
            aria-label={
                editable ? `Set rating to ${index} of ${ctx.max}` : undefined
            }
            aria-posinset={editable ? index : undefined}
            aria-setsize={editable ? ctx.max : undefined}
            tabIndex={editable ? (focusIndex === index ? 0 : -1) : -1}
            onFocus={(e) => {
                props?.onFocus?.(e);
                if (editable) {
                    setFocusIndex(index);
                    setHovered(index);
                }
            }}
            onBlur={(e) => {
                props?.onBlur?.(e);
                if (editable) setHovered(null);
            }}
            onKeyDown={(e) => {
                props?.onKeyDown?.(e);
                if (!editable) return;

                const key = e.key;
                let next: number | null = null;

                if (mode === "sentiment") {
                    if (key === "ArrowRight" || key === "ArrowUp") next = Math.min(focusIndex + 1, actualItemCount);
                    else if (key === "ArrowLeft" || key === "ArrowDown") next = Math.max(focusIndex - 1, 1);
                    else if (key === "Tab") {
                        // Allow natural Tab navigation
                        if (e.shiftKey) {
                            next = focusIndex > 1 ? focusIndex - 1 : null;
                        } else {
                            next = focusIndex < actualItemCount ? focusIndex + 1 : null;
                        }
                        if (next !== null) e.preventDefault();
                    }
                    else if (key === "Home") next = 1;
                    else if (key === "End") next = actualItemCount;
                    else if (key === " " || key === "Enter") next = index;
                } else {
                    if (key === "ArrowRight" || key === "ArrowUp") next = Math.min(focusIndex + 1, actualItemCount);
                    else if (key === "ArrowLeft" || key === "ArrowDown") next = Math.max(focusIndex - 1, 1);
                    else if (key === "Tab") {
                        // Allow natural Tab navigation
                        if (e.shiftKey) {
                            next = focusIndex > 1 ? focusIndex - 1 : null;
                        } else {
                            next = focusIndex < actualItemCount ? focusIndex + 1 : null;
                        }
                        if (next !== null) e.preventDefault();
                    }
                    else if (key === "Home") next = 1;
                    else if (key === "End") next = actualItemCount;
                    else if (key === " " || key === "Enter") next = index;
                    else if (key === "Delete" || key === "Backspace") next = 0;
                }

                if (next !== null) {
                    if (key !== "Tab") e.preventDefault();
                    setFocusIndex(next);
                    setHovered(next);
                    setSelectedIndex(next);
                    if (key === " " || key === "Enter") {
                        onChange?.(next);
                        setSelectedIndex(next);
                    }
                    if (next > 0) focusItem(next);
                }
            }}
            {...props}
        >
            <RatingProIcon
                filledPercent={percent}
                size={size}
                shape={shape || childShape || parentShape}
                shapeClassEmpty={shapeClassEmpty}
                shapeClassFilled={shapeClassFilled}
                strokeWidth={props.strokeWidth || 1.5}
            />
        </Comp>
    );
});
RatingItemPro.displayName = "RatingItemPro";

export { RatingPro, RatingItemPro };


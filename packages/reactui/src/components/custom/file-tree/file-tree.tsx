/**
 * @file file-tree.tsx
 * @description Modular file tree component with Tree, Folder, and File sub-components
 * Inspired by Magic UI file tree but adapted for shadcn/ui principles and C4 design system
 */

"use client";

import * as React from "react";
import { cva } from "class-variance-authority";
import { ChevronRight, FileIcon, FolderIcon, FolderOpenIcon } from "@c4/shad-icons";
import { cn } from "../../../utils/cn";

// ============================================================================
// Types
// ============================================================================

export interface FileTreeElement {
  /** Unique identifier for the element */
  id: string;
  /** Display name of the element */
  name: string;
  /** Whether the element can be selected */
  isSelectable?: boolean;
  /** Child elements (for folders) */
  children?: FileTreeElement[];
}

export interface TreeProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Initial selected element ID */
  initialSelectedId?: string;
  /** Initial expanded element IDs */
  initialExpandedItems?: string[];
  /** Callback when selection changes */
  onSelectionChange?: (selectedId: string | null) => void;
  /** Callback when expansion changes */
  onExpansionChange?: (expandedIds: string[]) => void;
  /** Whether to show selection indicators */
  showSelection?: boolean;
  /** Custom icons for files and folders */
  fileIcon?: React.ComponentType<{ className?: string }>;
  folderIcon?: React.ComponentType<{ className?: string }>;
  folderOpenIcon?: React.ComponentType<{ className?: string }>;
}

export interface FolderProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Unique value for the folder */
  value: string;
  /** Display name/element for the folder */
  element: string;
  /** Whether the folder is initially expanded */
  defaultExpanded?: boolean;
  /** Whether the folder can be selected */
  isSelectable?: boolean;
  /** Custom folder icon */
  icon?: React.ComponentType<{ className?: string }>;
}

export interface FileProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Unique value for the file */
  value: string;
  /** Whether the file can be selected */
  isSelectable?: boolean;
  /** Custom file icon */
  icon?: React.ComponentType<{ className?: string }>;
}

// ============================================================================
// Context
// ============================================================================

interface FileTreeContextValue {
  selectedId: string | null;
  expandedItems: Set<string>;
  onSelect: (id: string) => void;
  onToggleExpand: (id: string) => void;
  showSelection: boolean;
  fileIcon?: React.ComponentType<{ className?: string }>;
  folderIcon?: React.ComponentType<{ className?: string }>;
  folderOpenIcon?: React.ComponentType<{ className?: string }>;
}

const FileTreeContext = React.createContext<FileTreeContextValue | null>(null);

function useFileTree() {
  const context = React.useContext(FileTreeContext);
  if (!context) {
    throw new Error("useFileTree must be used within a Tree component");
  }
  return context;
}

// ============================================================================
// Variants
// ============================================================================

const treeVariants = cva(
  "sb-unstyled flex flex-col gap-1 p-2 text-sm",
  {
    variants: {
      variant: {
        default: "",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

const itemVariants = cva(
  "sb-unstyled flex items-center gap-1 rounded-md px-2 py-1.5 text-sm transition-colors hover:bg-sidebar-accent hover:text-accent-foreground cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 w-fit",
  {
    variants: {
      selected: {
        true: "bg-sidebar-accent text-accent-foreground",
        false: "",
      },
      disabled: {
        true: "pointer-events-none opacity-50",
        false: "",
      },
    },
    defaultVariants: {
      selected: false,
      disabled: false,
    },
  }
);

// ============================================================================
// Main Tree Component
// ============================================================================

export const Tree = React.forwardRef<HTMLDivElement, TreeProps>(
  (
    {
      className,
      initialSelectedId,
      initialExpandedItems = [],
      onSelectionChange,
      onExpansionChange,
      showSelection = true,
      fileIcon: FileIconComponent = FileIcon,
      folderIcon: FolderIconComponent = FolderIcon,
      folderOpenIcon: FolderOpenIconComponent = FolderOpenIcon,
      children,
      ...props
    },
    ref
  ) => {
    const [selectedId, setSelectedId] = React.useState<string | null>(initialSelectedId || null);
    const [expandedItems, setExpandedItems] = React.useState<Set<string>>(
      new Set(initialExpandedItems)
    );

    const handleSelect = React.useCallback(
      (id: string) => {
        setSelectedId(id);
        onSelectionChange?.(id);
      },
      [onSelectionChange]
    );

    const handleToggleExpand = React.useCallback(
      (id: string) => {
        setExpandedItems((prev) => {
          const newSet = new Set(prev);
          if (newSet.has(id)) {
            newSet.delete(id);
          } else {
            newSet.add(id);
          }
          onExpansionChange?.(Array.from(newSet));
          return newSet;
        });
      },
      [onExpansionChange]
    );

    const contextValue: FileTreeContextValue = React.useMemo(
      () => ({
        selectedId,
        expandedItems,
        onSelect: handleSelect,
        onToggleExpand: handleToggleExpand,
        showSelection,
        fileIcon: FileIconComponent,
        folderIcon: FolderIconComponent,
        folderOpenIcon: FolderOpenIconComponent,
      }),
      [
        selectedId,
        expandedItems,
        handleSelect,
        handleToggleExpand,
        showSelection,
        FileIconComponent,
        FolderIconComponent,
        FolderOpenIconComponent,
      ]
    );

    return (
      <FileTreeContext.Provider value={contextValue}>
        <div
          ref={ref}
          className={cn(treeVariants(), className)}
          role="tree"
          aria-label="File tree"
          {...props}
        >
          {children}
        </div>
      </FileTreeContext.Provider>
    );
  }
);

Tree.displayName = "Tree";

// ============================================================================
// Folder Component
// ============================================================================

export const Folder = React.forwardRef<HTMLDivElement, FolderProps>(
  (
    {
      className,
      value,
      element,
      defaultExpanded = false,
      isSelectable = true,
      icon: IconComponent,
      children,
      onClick,
      ...props
    },
    ref
  ) => {
    const {
      selectedId,
      expandedItems,
      onSelect,
      onToggleExpand,
      showSelection,
      folderIcon,
      folderOpenIcon,
    } = useFileTree();

    const isExpanded = expandedItems.has(value);
    const isSelected = selectedId === value;

    // Initialize expansion state if not already set
    React.useEffect(() => {
      if (defaultExpanded && !expandedItems.has(value)) {
        onToggleExpand(value);
      }
    }, [defaultExpanded, value, expandedItems, onToggleExpand]);

    const handleClick = React.useCallback(
      (event: React.MouseEvent<HTMLDivElement>) => {
        if (isSelectable) {
          onSelect(value);
        }
        onToggleExpand(value);
        onClick?.(event);
      },
      [isSelectable, value, onSelect, onToggleExpand, onClick]
    );

    const handleKeyDown = React.useCallback(
      (event: React.KeyboardEvent<HTMLDivElement>) => {
        switch (event.key) {
          case "Enter":
          case " ":
            event.preventDefault();
            handleClick(event as any);
            break;
          case "ArrowRight":
            if (!isExpanded) {
              event.preventDefault();
              onToggleExpand(value);
            }
            break;
          case "ArrowLeft":
            if (isExpanded) {
              event.preventDefault();
              onToggleExpand(value);
            }
            break;
        }
      },
      [handleClick, isExpanded, onToggleExpand, value]
    );

    const FolderIconToUse = IconComponent || (isExpanded ? folderOpenIcon : folderIcon) || FolderIcon;

    return (
      <div ref={ref} {...props}>
        <div
          className={cn(
            itemVariants({
              selected: showSelection && isSelected,
              disabled: !isSelectable,
            }),
            className
          )}
          onClick={handleClick}
          onKeyDown={handleKeyDown}
          tabIndex={isSelectable ? 0 : -1}
          role="treeitem"
          aria-expanded={isExpanded}
          aria-selected={isSelected}
          aria-level={1} // This would need to be calculated based on nesting level
        >
          <ChevronRight
            className={cn(
              "h-4 w-4 shrink-0 transition-transform duration-200",
              isExpanded && "rotate-90"
            )}
          />
          <FolderIconToUse className="h-4 w-4 shrink-0" />
          <span className="truncate">{element}</span>
        </div>
        {isExpanded && children && (
          <fieldset
            className="ml-4 border-l border-border pl-2"
          >
            {children}
          </fieldset>
        )}
      </div>
    );
  }
);

Folder.displayName = "Folder";

// ============================================================================
// File Component
// ============================================================================

export const File = React.forwardRef<HTMLDivElement, FileProps>(
  (
    {
      className,
      value,
      isSelectable = true,
      icon: IconComponent,
      children,
      onClick,
      ...props
    },
    ref
  ) => {
    const { selectedId, onSelect, showSelection, fileIcon } = useFileTree();

    const isSelected = selectedId === value;

    const handleClick = React.useCallback(
      (event: React.MouseEvent<HTMLDivElement>) => {
        if (isSelectable) {
          onSelect(value);
        }
        onClick?.(event);
      },
      [isSelectable, value, onSelect, onClick]
    );

    const handleKeyDown = React.useCallback(
      (event: React.KeyboardEvent<HTMLDivElement>) => {
        if ((event.key === "Enter" || event.key === " ") && isSelectable) {
          event.preventDefault();
          onSelect(value);
        }
      },
      [isSelectable, value, onSelect]
    );

    const FileIconToUse = IconComponent || fileIcon || FileIcon;

    return (
      <div
        ref={ref}
        className={cn(
          itemVariants({
            selected: showSelection && isSelected,
            disabled: !isSelectable,
          }),
          className
        )}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        tabIndex={isSelectable ? 0 : -1}
        role="treeitem"
        aria-selected={isSelected}
        aria-level={2} // This would need to be calculated based on nesting level
        {...props}
      >
        <FileIconToUse className="h-4 w-4 shrink-0" />
        {children || <span className="truncate">{value}</span>}
      </div>
    );
  }
);

File.displayName = "File";
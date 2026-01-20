'use client';
import { useState, useRef, useEffect, createContext, useContext, ReactNode } from "react";
import { ChevronRightIcon, Home, User, SearchIcon, PinOffIcon, PinIcon } from "@c4/shad-icons";
import { Tooltip, TooltipContent, TooltipTrigger, Input,
   Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarHeader,
  SidebarFooter,
  useSidebar,
  Collapsible, 
  CollapsibleContent, 
  CollapsibleTrigger,
  Button
 } from '@c4/reactui'

const MOBILE_BREAKPOINT = 768;

function useIsMobile() {
  const [isMobile, setIsMobile] = useState<boolean | undefined>(undefined);

  useEffect(() => {
    const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`);
    const onChange = () => {
      setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
    };
    mql.addEventListener("change", onChange);
    setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
    return () => mql.removeEventListener("change", onChange);
  }, []);

  return !!isMobile;
}


function cn(...classes: (string | boolean | null | undefined)[]): string {
  return classes.filter(Boolean).join(' ');
}
// Types
export interface SidebarProMenuItemData {
  id: string;
  label: string;
  icon?: ReactNode;
  path: string[];
  hasChildren: boolean;
  nestedMode?: "columns" | "collapsible";
}

interface SidebarProContextType {
  activePath: string[];
  expandedItems: Set<string>;
  hoveredPath: string[];
  isHovering: boolean;
  interactionMode: "click" | "hover";
  nestedInteractionMode: "click" | "hover";
  effectiveLayout: "compact" | "expanded";
  nestedMode: "columns" | "collapsible";
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  currentLevel: number;
  handleItemClick: (item: SidebarProMenuItemData) => void;
  handleMouseEnter: (itemId: string, level: number, hasChildren?: boolean) => void;
  registerItem: (item: SidebarProMenuItemData) => void;
  registerNestedColumn: (path: string[], content: ReactNode, label: string, isHeading?: boolean) => void;
  unregisterNestedColumn: (path: string[]) => void;
  isActive: (path: string[]) => boolean;
  isExpanded: (path: string[]) => boolean;
  onItemClick?: (item: SidebarProMenuItemData) => void;
  matchesSearch: (label: string, itemLevel: number) => boolean;
  hasMatchingChildren: (path: string[]) => boolean;
  countMatchingChildren: (path: string[]) => number;
  getCurrentLevelTitle: () => { title: string; icon?: ReactNode };
  logoIcon?: ReactNode;
  logoTitle?: string;
  logoSubtitle?: string;
  isPinned: boolean;
  togglePin: () => void;
  setTemporarilyExpanded: (expanded: boolean) => void;
  temporarilyExpanded: boolean;
  isPinnedExplicitly: boolean;
  setIsPinnedExplicitly: (pinned: boolean) => void;
  setIsPinned: (pinned: boolean) => void;
  compactSidebarWidth: number;
  sizes: {
    [key: string]: string;
  };
  tooltipClassName?: string;
}

const SidebarProContext = createContext<SidebarProContextType | null>(null);

export const useSidebarPro = () => {
  const context = useContext(SidebarProContext);
  if (!context) {
    throw new Error("SidebarPro components must be used within SidebarPro");
  }
  return context;
};

const sizes = {
  'xs': "h-7 text-xs",
  'sm': "h-8 text-sm",
  'md': "h-9 text-md",
  'lg': "h-10 text-lg",
}

// Main SidebarPro Component
export interface SidebarProProps {
  children: ReactNode;
  layout?: "compact" | "expanded";
  interactionMode?: "click" | "hover";
  nestedInteractionMode?: "click" | "hover";
  nestedMode?: "columns" | "collapsible";
  position?: "fixed" | "absolute" | "static";
  onItemClick?: (item: SidebarProMenuItemData) => void;
  className?: string;
  logoIcon?: ReactNode;
  logoTitle?: string;
  logoSubtitle?: string;
  compactSidebarWidth?: number;
  tooltipClassName?: string;
}

export const SidebarPro = ({
  children,
  layout = "expanded",
  interactionMode,
  nestedInteractionMode,
  nestedMode = "columns",
  position = "static",
  onItemClick,
  className,
  logoIcon,
  logoTitle = "Company",
  logoSubtitle = "Enterprise",
  compactSidebarWidth = 52,
  tooltipClassName = ""
}: SidebarProProps) => {
  // Default nestedInteractionMode to "click" to prevent auto-hover on nested items
  const effectiveNestedInteractionMode = nestedInteractionMode || "click";
  const isMobile = useIsMobile();
  const { state } = useSidebar();
  const [temporarilyExpanded, setTemporarilyExpanded] = useState(false);
  const [isPinned, setIsPinned] = useState(false);
  const [isPinnedExplicitly, setIsPinnedExplicitly] = useState(false);
  const [baseLayout, setBaseLayout] = useState<"compact" | "expanded">(layout);

  // Sync baseLayout with both layout prop and Sidebar state
  useEffect(() => {
    // When sidebar is collapsed via trigger, switch to compact
    if (state === "collapsed") {
      setBaseLayout("compact");
    } else {
      // Otherwise use the layout prop
      setBaseLayout(layout);
    }
  }, [layout, state])

  // Effective layout includes temporary expansion on hover or when pinned
  const effectiveLayout = (temporarilyExpanded || isPinned) ? "expanded" : baseLayout;

  const [activePath, setActivePath] = useState<string[]>([]);
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());
  const [hoveredPath, setHoveredPath] = useState<string[]>([]);
  const [isHovering, setIsHovering] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [menuItemsMap, setMenuItemsMap] = useState<Map<string, SidebarProMenuItemData>>(new Map());
  const [nestedColumns, setNestedColumns] = useState<Map<string, { content: ReactNode; label: string; level: number; isHeading?: boolean }>>(new Map());
  const hoverTimeoutRef = useRef<NodeJS.Timeout | undefined>(undefined);
  const sidebarRef = useRef<HTMLDivElement>(null);

  // Calculate current deepest level based on expanded items
  const currentLevel = Array.from(expandedItems).reduce((maxLevel, itemKey) => {
    const level = itemKey.split('/').length;
    return Math.max(maxLevel, level);
  }, 0);

  // Handle click outside to close nested menus
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (sidebarRef.current && !sidebarRef.current.contains(event.target as Node)) {
        setExpandedItems(new Set());
        setHoveredPath([]);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleMouseEnter = (itemId: string, level: number, hasChildren: boolean = false) => {
    // Use nestedInteractionMode for nested items, interactionMode for sidebar expansion
    const shouldExpandNested = effectiveNestedInteractionMode === "hover";
    
    if (shouldExpandNested) {
      if (hoverTimeoutRef.current) {
        clearTimeout(hoverTimeoutRef.current);
      }
      const newPath = [...hoveredPath.slice(0, level), itemId];
      setHoveredPath(newPath);
      setIsHovering(true);
    }

    // Temporarily expand sidebar if in compact mode, hover mode, collapsible nested mode, and item has children
    if (interactionMode === "hover" && baseLayout === "compact" && nestedMode === "collapsible" && hasChildren) {
      if (hoverTimeoutRef.current) {
        clearTimeout(hoverTimeoutRef.current);
      }
      setTemporarilyExpanded(true);
    }
  };

  const handleSidebarMouseEnter = () => {
    if (interactionMode === "hover") {
      if (hoverTimeoutRef.current) {
        clearTimeout(hoverTimeoutRef.current);
      }
      setIsHovering(true);
      
      // Temporarily expand sidebar on hover if in compact mode and collapsible nested mode
      if (baseLayout === "compact" && nestedMode === "collapsible") {
        setTemporarilyExpanded(true);
      }
    }

    // Also clear timeout in click mode to prevent premature collapse
    if (interactionMode === "click" && hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
    }
  };

  const handleSidebarMouseLeave = () => {
    if (interactionMode === "hover") {
      hoverTimeoutRef.current = setTimeout(() => {
        setIsHovering(false);
        setHoveredPath([]);
        if (!isPinned) {
          setTemporarilyExpanded(false);
          // Clear search when collapsing in hover mode with collapsible nested mode
          if (nestedMode === "collapsible") {
            setSearchQuery("");
            setExpandedItems(new Set());
          }
        }
      }, 150);
    }

    // Also collapse in click mode when leaving sidebar (only if not pinned)
    if (interactionMode === "click" && baseLayout === "compact" && nestedMode === "collapsible" && !isPinned) {
      hoverTimeoutRef.current = setTimeout(() => {
        setTemporarilyExpanded(false);
        // Clear search and collapse all nested menus when temporary expansion ends
        setSearchQuery("");
        setExpandedItems(new Set());
      }, 150);
    }
  };

  const togglePin = () => {
    setIsPinned((prev) => !prev);
  };

  const handleItemClick = (item: SidebarProMenuItemData) => {
    setActivePath(item.path);
    onItemClick?.(item);

    // Temporarily expand in compact + collapsible mode when clicking any item
    if (baseLayout === "compact" && nestedMode === "collapsible" && !isPinned && item.hasChildren) {
      setTemporarilyExpanded(true);
    }

    // Use nestedInteractionMode for nested items expansion logic
    if (effectiveNestedInteractionMode === "click") {
      const itemKey = item.path.join("/");
      const hasChildren = item.hasChildren;

      setExpandedItems((prev) => {
        // Leaf nodes should not change expanded state
        if (!hasChildren) {
          return prev;
        }

        const isCurrentlyExpanded = prev.has(itemKey);

        // If clicking the same expanded item, collapse only this branch
        if (isCurrentlyExpanded) {
          const newSet = new Set(prev);

          for (const key of Array.from(newSet)) {
            if (key === itemKey || key.startsWith(itemKey + "/")) {
              newSet.delete(key);
            }
          }

          return newSet;
        }

        // If item has children and is not currently expanded, show only this branch
        const newSet = new Set<string>();
        for (let i = 1; i <= item.path.length; i++) {
          newSet.add(item.path.slice(0, i).join("/"));
        }

        return newSet;
      });
    }
  };

  const isActive = (path: string[]) => {
    return path.join("/") === activePath.join("/");
  };

  const isExpanded = (path: string[]) => {
    const itemKey = path.join("/");

    // In hover mode for nested items, check if item is in the hovered path
    if (effectiveNestedInteractionMode === "hover" && isHovering) {
      // Check if this path matches the hoveredPath up to its length
      for (let i = 0; i < path.length; i++) {
        if (path[i] !== hoveredPath[i]) {
          return false;
        }
      }
      return path.length <= hoveredPath.length;
    }

    // In click mode, check the expandedItems set
    return expandedItems.has(itemKey);
  };

  const registerItem = (item: SidebarProMenuItemData) => {
    setMenuItemsMap((prev) => {
      const newMap = new Map(prev);
      newMap.set(item.path.join('/'), item);
      return newMap;
    });
  };

  const registerNestedColumn = (path: string[], content: ReactNode, label: string, isHeading: boolean = false) => {
    const key = path.join('/');
    const level = path.length;
    setNestedColumns((prev) => {
      const newMap = new Map(prev);
      newMap.set(key, { content, label, level, isHeading });
      return newMap;
    });
  };

  const unregisterNestedColumn = (path: string[]) => {
    const key = path.join('/');
    setNestedColumns((prev) => {
      const newMap = new Map(prev);
      newMap.delete(key);
      return newMap;
    });
  };

  const handleSidebarClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      setExpandedItems(new Set());
      setHoveredPath([]);
    }
  };

  // Check if any descendant items match the search
  const hasMatchingChildren = (parentPath: string[]): boolean => {
    if (!searchQuery.trim()) return false;

    const parentKey = parentPath.join('/');
    for (const [key, item] of menuItemsMap.entries()) {
      // Check if this item is a descendant of the parent
      if (key.startsWith(parentKey + '/') && key !== parentKey) {
        if (item.label.toLowerCase().includes(searchQuery.toLowerCase())) {
          return true;
        }
      }
    }
    return false;
  };

  const countMatchingChildren = (parentPath: string[]): number => {
    if (!searchQuery.trim()) return 0;

    let count = 0;
    const parentKey = parentPath.join('/');
    for (const [key, item] of menuItemsMap.entries()) {
      if (key.startsWith(parentKey + '/') && key !== parentKey) {
        if (item.label.toLowerCase().includes(searchQuery.toLowerCase())) {
          count++;
        }
      }
    }
    return count;
  };

  const matchesSearch = (label: string, itemLevel: number) => {
    if (!searchQuery.trim()) return true;
    return label.toLowerCase().includes(searchQuery.toLowerCase());
  };

  // Auto-expand parents when searching and they have matching children
  useEffect(() => {
    if (!searchQuery.trim()) {
      return;
    }

    const newExpandedItems = new Set<string>();

    // Find all items that match the search
    for (const [key, item] of menuItemsMap.entries()) {
      if (item.label.toLowerCase().includes(searchQuery.toLowerCase())) {
        // Expand all parents of this item
        for (let i = 1; i < item.path.length; i++) {
          newExpandedItems.add(item.path.slice(0, i).join('/'));
        }
      }
    }

    if (newExpandedItems.size > 0) {
      setExpandedItems(newExpandedItems);
    }
  }, [searchQuery, menuItemsMap]);

  const getCurrentLevelTitle = () => {
    if (currentLevel === 0) {
      return { title: "Company", icon: <Home className="w-4 h-4 text-primary" /> };
    }

    // Find the item at the current level
    const expandedArray = Array.from(expandedItems);
    const currentLevelKey = expandedArray.find(key => key.split('/').length === currentLevel);

    if (currentLevelKey) {
      const item = menuItemsMap.get(currentLevelKey);
      if (item) {
        return { title: item.label, icon: item.icon };
      }
    }

    return { title: "Navigation" };
  };

  const contextValue: SidebarProContextType = {
    activePath,
    expandedItems,
    hoveredPath,
    isHovering,
    interactionMode,
    nestedInteractionMode: effectiveNestedInteractionMode,
    effectiveLayout,
    nestedMode,
    searchQuery,
    setSearchQuery,
    currentLevel,
    handleItemClick,
    handleMouseEnter,
    registerItem,
    registerNestedColumn,
    unregisterNestedColumn,
    isActive,
    isExpanded,
    onItemClick,
    matchesSearch,
    hasMatchingChildren,
    countMatchingChildren,
    getCurrentLevelTitle,
    logoIcon,
    logoTitle,
    logoSubtitle,
    isPinned,
    setIsPinned,
    togglePin,
    setTemporarilyExpanded,
    temporarilyExpanded,
    isPinnedExplicitly,
    setIsPinnedExplicitly,
    compactSidebarWidth,
    sizes,
    tooltipClassName,
  };

  const positionClasses = {
    fixed: "fixed top-0 left-0 h-screen",
    absolute: "absolute top-0 left-0 h-full",
    static: "relative h-full",
  };

  return (
    <SidebarProContext.Provider value={contextValue}>
      <div
        ref={sidebarRef}
        className={cn(positionClasses[position], "z-40 flex", className)}
        onMouseEnter={handleSidebarMouseEnter}
        onMouseLeave={handleSidebarMouseLeave}
        onClick={handleSidebarClick}
      >
        {children}
        {/* Render nested columns adjacent to root sidebar */}
        {nestedMode === "columns" && (() => {
          const sortedColumns = Array.from(nestedColumns.entries()).sort((a, b) => a[1].level - b[1].level);

          return sortedColumns.map(([key, { content, label, level, isHeading }], index) => {
            const path = key.split('/');
            const columnExpanded = isExpanded(path);
            if (!columnExpanded) return null;

            // Check if next column exists and has isHeading: false with level > 1
            const nextColumn = sortedColumns[index + 1];
            const shouldHideBorder = nextColumn && !nextColumn[1].isHeading && nextColumn[1].level > 1;

            return (
              <SidebarProColumn key={key} level={level}>
                {(effectiveLayout === "expanded") && (
                  <div className={cn(
                    "sticky top-0 z-10 h-17 bg-sidebar border-b border-sidebar-border border-r px-4 py-6",
                    shouldHideBorder && "border-r-0"
                  )}>
                    {
                      isHeading &&
                      <h3 className="text-sm font-semibold text-foreground truncate">
                        {label}
                      </h3>
                    }
                  </div>
                )

                }
                <div className={cn("flex-1 overflow-y-auto border-r border-sidebar-border")}>
                  <SidebarProGroup>
                    <SidebarProMenu>{content}</SidebarProMenu>
                  </SidebarProGroup>
                </div>
              </SidebarProColumn>
            );
          });
        })()}
      </div>
    </SidebarProContext.Provider>
  );
};

// SidebarProColumn - for nested columns
interface SidebarProColumnProps {
  children: ReactNode;
  level: number;
  className?: string;
}

export const SidebarProColumn = ({
  children,
  level,
  className,
}: SidebarProColumnProps) => {
  const { effectiveLayout, compactSidebarWidth } = useSidebarPro();
  const columnWidth = effectiveLayout === "compact" ? compactSidebarWidth : 266;

  if (level === 0) {
    // Root level uses Sidebar component - relative positioned transition-[width,min-width] duration-500 ease-in-out overflow-hidden
    return (
      <Sidebar
        collapsible="none"
        className={cn("border-r border-sidebar-border relative shrink-0", className)}
        style={{
          width: `${columnWidth}px`,
          minWidth: `${columnWidth}px`,
        }}
      >
        {children}
      </Sidebar>
    );
  }

  // Nested levels use adjacent columns with relative positioning
  // border-r removed for nested columns with level > 1 and isHeading: false
  return (
    <div
      className={cn(
        "flex flex-col h-full bg-sidebar shrink-0",
        "shadow-[2px_0_8px_rgba(0,0,0,0.08)] dark:shadow-[2px_0_8px_rgba(0,0,0,0.3)]",
        className
      )}
      style={{
        width: `${columnWidth}px`,
        minWidth: `${columnWidth}px`,
      }}
    >
      {children}
    </div>
  );
};

// SidebarProHeader
interface SidebarProHeaderProps {
  children: ReactNode;
  className?: string;
  showDivider?: boolean;
  enableTemporaryExpansion?: boolean;
}

export const SidebarProHeader = ({
  children,
  className,
  showDivider = false,
  enableTemporaryExpansion = true,
}: SidebarProHeaderProps) => {
  const { setTemporarilyExpanded, interactionMode, nestedMode, isPinned, effectiveLayout } = useSidebarPro();

  const handleHeaderClick = () => {
    if (enableTemporaryExpansion && interactionMode === "click" && nestedMode === "collapsible" && effectiveLayout === "compact" && !isPinned) {
      setTemporarilyExpanded(true);
    }
  };

  const handleHeaderMouseEnter = () => {
    if (enableTemporaryExpansion && interactionMode === "hover" && nestedMode === "collapsible" && effectiveLayout === "compact" && !isPinned) {
      setTemporarilyExpanded(true);
    }
  };

  return (
    <SidebarHeader
      className={cn("pl-1.5 py-2 pr-2.5 gap-0", effectiveLayout === "compact" && "py-3.5 px-1.5", showDivider && "border-b", className)}
      onClick={handleHeaderClick}
      onMouseEnter={handleHeaderMouseEnter}
    >
      {children}
    </SidebarHeader>
  );
};

// SidebarProContent
interface SidebarProContentProps {
  children: ReactNode;
  className?: string;
}

export const SidebarProContent = ({
  children,
  className,
}: SidebarProContentProps) => {
  const { effectiveLayout } = useSidebarPro();
  return <SidebarContent className={cn("px-2.5", effectiveLayout === "compact" && "", className)}>{children}</SidebarContent>;
};

// SidebarProFooter
interface SidebarProFooterProps {
  children: ReactNode;
  className?: string;
  enableTemporaryExpansion?: boolean;
}

export const SidebarProFooter = ({
  children,
  className,
  enableTemporaryExpansion = true,
}: SidebarProFooterProps) => {
  const { setTemporarilyExpanded, interactionMode, nestedMode, isPinned, effectiveLayout } = useSidebarPro();

  const handleFooterClick = () => {
    if (enableTemporaryExpansion && interactionMode === "click" && nestedMode === "collapsible" && effectiveLayout === "compact" && !isPinned) {
      setTemporarilyExpanded(true);
    }
  };

  const handleFooterMouseEnter = () => {
    if (enableTemporaryExpansion && interactionMode === "hover" && nestedMode === "collapsible" && effectiveLayout === "compact" && !isPinned) {
      setTemporarilyExpanded(true);
    }
  };
  return (
    <SidebarFooter
      onClick={handleFooterClick}
      onMouseEnter={handleFooterMouseEnter}
      className={cn("border-t border-sidebar-border sticky bottom-0 z-10", className)}>
      {children}
    </SidebarFooter>
  );
};

// SidebarProGroup
interface SidebarProGroupProps {
  children: ReactNode;
  className?: string;
}

export const SidebarProGroup = ({
  children,
  className,
}: SidebarProGroupProps) => {
  return (
    <SidebarGroup className={className}>
      <SidebarGroupContent>{children}</SidebarGroupContent>
    </SidebarGroup>
  );
};

// SidebarProGroupLabel
interface SidebarProGroupLabelProps {
  children: ReactNode;
  className?: string;
}

export const SidebarProGroupLabel = ({
  children,
  className,
}: SidebarProGroupLabelProps) => {
  const { effectiveLayout } = useSidebarPro();

  if (effectiveLayout === "compact") {
    return null;
  }

  return (
    <SidebarGroupLabel className={cn("px-2 text-xs font-medium text-muted-foreground tracking-wider", className)}>
      {children}
    </SidebarGroupLabel>
  );
};

// SidebarProMenu
interface SidebarProMenuProps {
  children: ReactNode;
  className?: string;
}

export const SidebarProMenu = ({
  children,
  className,
}: SidebarProMenuProps) => {
  return <SidebarMenu className={className}>{children}</SidebarMenu>;
};

// SidebarProMenuItem
interface SidebarProMenuItemProps {
  id: string;
  label: string;
  icon?: ReactNode;
  path: string[];
  children?: ReactNode;
  className?: string;
  showChevron?: boolean;
  nestedMode?: "columns" | "collapsible";
  isShowLabel?: boolean;
  indicatorClassname?: string;
  labelClassname?: string;
  isHeading?: boolean;
  buttonClassName?: string;
}

export const SidebarProMenuItem = ({
  id,
  label,
  icon,
  path,
  children,
  className,
  showChevron = true,
  nestedMode: itemNestedMode,
  isShowLabel = false,
  indicatorClassname,
  labelClassname,
  isHeading = false,
  buttonClassName,
}: SidebarProMenuItemProps) => {
  const {
    handleItemClick,
    handleMouseEnter,
    registerItem,
    registerNestedColumn,
    unregisterNestedColumn,
    isActive,
    isExpanded,
    effectiveLayout,
    hoveredPath,
    interactionMode,
    nestedMode,
    matchesSearch,
    hasMatchingChildren,
    countMatchingChildren,
    searchQuery,
    temporarilyExpanded,
    tooltipClassName
  } = useSidebarPro();

  const itemData: SidebarProMenuItemData = {
    id,
    label,
    icon,
    path,
    hasChildren: !!children,
    nestedMode: itemNestedMode,
  };
  const level = path.length - 1;
  const active = isActive(path);
  const expanded = isExpanded(path);
  const hovered = hoveredPath[level] === id;

  // Register item for tracking
  useEffect(() => {
    registerItem(itemData);
  }, [id, label]);

  // Use item-specific nestedMode if provided, otherwise fall back to global nestedMode
  const effectiveNestedMode = itemNestedMode || nestedMode;

  // Register/unregister nested column when in columns mode and has children
  useEffect(() => {
    if (effectiveNestedMode === "columns" && children && expanded) {
      registerNestedColumn(path, children, label, isHeading);
      return () => {
        unregisterNestedColumn(path);
      };
    }
  }, [effectiveNestedMode, children, expanded, path, label]);

  // Check if this item or any of its children match the search query
  const itemMatches = matchesSearch(label, level);
  const childrenMatch = hasMatchingChildren(path);
  const isVisible = itemMatches || childrenMatch;

  // If item doesn't match search and has no matching children, don't render it
  if (!isVisible) return null;

  // Render as collapsible if nestedMode is "collapsible"
  const shouldRenderCollapsible = effectiveNestedMode === "collapsible" && children;

  if (shouldRenderCollapsible) {
    const menuButton = (
      <SidebarMenuButton
        isActive={active}
        aria-label={label}
        className={cn(
          "gap-2 px-2 py-2",
          level > 0 && "h-7",
          hovered && !active && "bg-accent-alt",
          effectiveLayout === "compact" && "px-2 py-2",
          active && "bg-accent-alt",
          isShowLabel && !temporarilyExpanded && "px-0",
          buttonClassName
        )}
        onMouseEnter={() => handleMouseEnter(id, level, !!children)}
      >
        {icon && (
          <span className={cn("shrink-0", effectiveLayout === "compact" ? "text-xl" : "")}>
            {icon}
          </span>
        )}
        {effectiveLayout === "expanded" && (
          <span className={cn("flex-1 text-sm truncate text-left text-sidebar-foreground ", labelClassname)}>{label}</span>
        )}
        {effectiveLayout === "compact" && isShowLabel && (
          <span className={cn("text-xs px-2 font-medium truncate text-center w-full leading-tight mt-0.5", labelClassname)}>{label}</span>
        )}
        {effectiveLayout === "expanded" && (
          <ChevronRightIcon
            className={cn(
              "w-4 h-4 text-card-foreground transition-transform shrink-0 ml-auto",
              expanded && "rotate-90"
            )}
          />
        )}
      </SidebarMenuButton>
    );

    return (
      <SidebarMenuItem className={className}>
        <Collapsible open={expanded} onOpenChange={() => handleItemClick(itemData)}>
          <CollapsibleTrigger asChild>
            {effectiveLayout === "compact" && !isShowLabel ? (
              <Tooltip>
                <TooltipTrigger
                  onClick={(e: React.MouseEvent) => {
                    e.stopPropagation();
                    handleItemClick(itemData);
                  }}
                  asChild>
                  {menuButton}
                </TooltipTrigger>
                <TooltipContent className={cn("rounded-md bg-primary text-primary-foreground", tooltipClassName)}
                  arrowClassName="bg-primary fill-primary" side="right">
                  <p>{label}</p>
                </TooltipContent>
              </Tooltip>
            ) : (
              menuButton
            )}
          </CollapsibleTrigger>
          <CollapsibleContent>
            <div className={cn("ml-3.5 border-l border-border pl-2 mt-2", indicatorClassname)}>
              <SidebarMenu>
                {children}
              </SidebarMenu>
            </div>
          </CollapsibleContent>
        </Collapsible>
      </SidebarMenuItem>
    );
  }

  return (
    <>
      <SidebarMenuItem className={className}>
        {effectiveLayout === "compact" && !isShowLabel ? (
          <Tooltip>
            <TooltipTrigger asChild>
              <SidebarMenuButton
                isActive={active}
                aria-label={label}
                className={cn(
                  "gap-2 px-2 py-2",
                  level > 0 && "h-7",
                  hovered && !active && "bg-accent-alt",
                  "px-2 py-2",
                  active && "bg-accent-alt",
                  buttonClassName
                )}
                onMouseEnter={() => handleMouseEnter(id, level, !!children)}
                onClick={(e: React.MouseEvent) => {
                  e.stopPropagation();
                  handleItemClick(itemData);
                }}
              >
                {icon && (
                  <span className="shrink-0 text-xl">
                    {icon}
                  </span>
                )}
              </SidebarMenuButton>
            </TooltipTrigger>
            <TooltipContent className={cn("rounded-md bg-primary text-primary-foreground", tooltipClassName)}
              arrowClassName="bg-primary fill-primary" side="right">
              <p>{label}</p>
            </TooltipContent>
          </Tooltip>
        ) : (
          <SidebarMenuButton
            isActive={active}
            aria-label={label}
            className={cn(
              "gap-2 px-2 py-2",
              level > 0 && "h-7",
              hovered && !active && "bg-accent-alt",
              effectiveLayout === "compact" && "px-2 py-2",
              active && "bg-accent-alt",
              childrenMatch && searchQuery && !itemMatches && "bg-primary/10 border-l-2 border-primary",
              isShowLabel && !temporarilyExpanded && "px-0",
              buttonClassName
            )}
            onMouseEnter={() => handleMouseEnter(id, level, !!children)}
            onClick={(e: React.MouseEvent) => {
              e.stopPropagation();
              handleItemClick(itemData);
            }}
          >
            {icon && (
              <span className={cn("shrink-0", effectiveLayout === "compact" ? "text-xl" : "")}>
                {icon}
              </span>
            )}
            {effectiveLayout === "expanded" && (
              <span className={cn("flex-1 text-sm truncate text-left text-sidebar-foreground", labelClassname)}>{label}</span>
            )}
            {effectiveLayout === "compact" && isShowLabel && (
              <span className={cn("text-xs px-2 font-medium truncate text-center w-full leading-tight mt-0.5", labelClassname)}>{label}</span>
            )}
            {children && effectiveLayout === "expanded" && showChevron && (
              <ChevronRightIcon
                className={cn(
                  "w-4 h-4 text-card-foreground transition-transform shrink-0 ml-auto",
                  (expanded && nestedMode === "columns") && "rotate-180",
                )}
              />
            )}
            {childrenMatch && searchQuery && !itemMatches && effectiveLayout === "expanded" && (
              <span className="ml-auto px-1.5 py-0.5 text-[10px] font-medium bg-primary text-primary-foreground rounded shrink-0">
                {countMatchingChildren(path)}
              </span>
            )}
          </SidebarMenuButton>
        )}
      </SidebarMenuItem>
    </>
  );
};

// Default Header Component
export const DefaultSidebarProHeader = () => {
  const { effectiveLayout, searchQuery, setSearchQuery, logoIcon, logoTitle, logoSubtitle } = useSidebarPro();

  return (
    <SidebarProHeader showDivider className="bg-sidebar">
      {effectiveLayout === "expanded" ? (
        <div className="p-3 space-y-3">
          {/* Logo with Label and Description */}
          <div className="flex items-center gap-2">
            {logoIcon && (
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                {logoIcon}
              </div>
            )}
            <div className="flex-1 min-w-0">
              <h2 className="text-sm font-semibold text-foreground truncate">{logoTitle}</h2>
              <p className="text-xs text-muted-foreground truncate">{logoSubtitle}</p>
            </div>
          </div>

          {/* Search Input */}
          <div className="relative">
            <SearchIcon className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground pointer-events-none" />
            <Input
              type="search"
              placeholder="Search here"
              value={searchQuery}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchQuery(e.target.value)}
              className="h-9 pl-9 text-sm w-full"
            />
          </div>
        </div>
      ) : (
        <div className="p-2 space-y-2">
          {/* Logo Icon only */}
          <div className="flex items-center justify-center">
            {logoIcon ? (
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                {logoIcon}
              </div>
            ) : (
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Home className="w-4 h-4 text-primary" />
              </div>
            )}
          </div>

          {/* Search Icon Button - same height as expanded search */}
          {/* <button
            className="w-full h-9 rounded-md bg-sidebar-accent/50 hover:bg-sidebar-accent flex items-center justify-center transition-colors"
            aria-label="Search"
          >
            <Search className="w-4 h-4 text-muted-foreground" />
          </button> */}
        </div>
      )}
    </SidebarProHeader>
  );
};

// Composable Header Title Component
interface SidebarProHeaderTitleProps {
  title?: string;
  subtitle?: string;
  icon?: ReactNode;
  useDynamicTitle?: boolean;
  className?: string;
}

export const SidebarProHeaderTitle = ({
  title: propTitle,
  subtitle,
  icon: propIcon,
  useDynamicTitle = false,
  className,
}: SidebarProHeaderTitleProps) => {
  const { effectiveLayout, getCurrentLevelTitle } = useSidebarPro();

  const { title, icon } = useDynamicTitle ? getCurrentLevelTitle() : { title: propTitle || "Navigation", icon: propIcon };

  if (effectiveLayout === "compact" && !icon) return null;

  return (
    <div className={cn("flex items-center gap-2 min-w-0", className)}>
      {icon && (
        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
          {icon}
        </div>
      )}
      {effectiveLayout === "expanded" && (
        <div className="flex-1 min-w-0">
          <h2 className="text-sm font-semibold text-foreground truncate">{title}</h2>
          {subtitle && <p className="text-xs text-muted-foreground truncate">{subtitle}</p>}
        </div>
      )}
    </div>
  );
};

// Composable Header Search Component
interface SidebarProHeaderSearchProps {
  placeholder?: string;
  className?: string;
  isShowSearchText?: boolean;
  separatorClassName?: string;
  searchTextClassName?: string;
  inputClassName?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg';
}

export const SidebarProHeaderSearch = ({
  placeholder = "Search",
  className,
  isShowSearchText = false,
  separatorClassName = "w-full",
  searchTextClassName = "",
  inputClassName = "",
  size = 'sm'
}: SidebarProHeaderSearchProps) => {
  const { effectiveLayout, setTemporarilyExpanded, searchQuery, setSearchQuery, interactionMode, nestedMode, isPinned, sizes, tooltipClassName } = useSidebarPro();

  const handleSearchIconClick = () => {
    if (interactionMode === "click" && nestedMode === "collapsible") {
      setTemporarilyExpanded(true);
    }
  };

  const handleSearchIconMouseEnter = () => {
    if (interactionMode === "hover" && nestedMode === "collapsible") {
      setTemporarilyExpanded(true);
    }
  };

  const handleSearchBlur = () => {
    if (!searchQuery.trim() && !isPinned) {
      setTemporarilyExpanded(false);
    }
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    // Ensure sidebar stays expanded while searching in collapsible mode
    if (e.target.value.trim() && nestedMode === "collapsible") {
      setTemporarilyExpanded(true);
    }
  };

  const searchIcon = (
    <SearchIcon 
      strokeWidth={2} 
      className={cn(
        "w-4 h-4",
        effectiveLayout === "compact" ? "text-card-foreground" : "absolute text-card-foreground left-2 top-1/2 -translate-y-1/2 pointer-events-none"
      )} 
    />
  );

  const compactButton = (
    <button
      onClick={handleSearchIconClick}
      onMouseEnter={handleSearchIconMouseEnter}
      className={cn("p-2")}
      aria-label="Search"
    >
      {searchIcon}
    </button>
  );

  if (effectiveLayout === "compact") {
    return (
      <>
        <div className={cn(className)}>
          {!isShowSearchText ? (
            <Tooltip>
              <TooltipTrigger asChild>
                {compactButton}
              </TooltipTrigger>
              <TooltipContent
                className={cn("rounded-md bg-primary text-primary-foreground", tooltipClassName)}
                arrowClassName="bg-primary fill-primary"
                side="right"
              >
                <p>Search</p>
              </TooltipContent>
            </Tooltip>
          ) : (
            <div className="w-full flex flex-col items-center">
              {compactButton}
              <p className={cn("text-xs font-medium truncate text-center w-full leading-tight mt-2", searchTextClassName)}>Search</p>
            </div>
          )}
        </div>
        {isShowSearchText &&
          <div className={cn("w-8 mx-auto mt-4 border-t border-sidebar-border", separatorClassName)} />
        }
      </>
    );
  }

  return (
    <div className={cn("relative", className)}>
      {searchIcon}
      <Input
        type="search"
        placeholder={placeholder}
        value={searchQuery}
        onChange={handleSearchChange}
        onBlur={handleSearchBlur}
        className={cn("h-8 pl-8 w-full transition-all duration-300 ease-in-out", sizes[size], inputClassName)}
      />
    </div>
  );
};

// Default Footer Component
export const DefaultSidebarProFooter = ({
  isPinnedSidebar = true,
}: {
  isPinnedSidebar?: boolean;
}) => {
  const { effectiveLayout } = useSidebarPro();

  return (
    <SidebarProFooter className="p-2 space-y-2">
      {/* Pin Button at the top */}
      {isPinnedSidebar &&
        <div className="border-b pb-2">
          <SidebarProPinButton />
        </div>
      }

      {effectiveLayout === "expanded" && (
        <>
          <div className="pt-2 border-sidebar-border">
            <div className="flex items-center gap-2 px-2 py-2 cursor-pointer hover:bg-sidebar-accent rounded-md ">
              <div className="w-8 h-8 rounded-full bg-sidebar-accent flex items-center justify-center">
                <User className="w-4 h-4 text-sidebar-accent-foreground" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground truncate">Shadcn</p>
                <p className="text-xs text-muted-foreground truncate">m@example.com</p>
              </div>
            </div>
          </div>
        </>
      )}
      {effectiveLayout === "compact" && (
        <div className="flex flex-col items-center">
          <button 
            aria-label="User profile"
            className="w-8 h-8 rounded-full bg-sidebar-accent flex items-center justify-center cursor-pointer hover:bg-sidebar-accent/80">
            <User className="w-4 h-4 text-sidebar-accent-foreground" />
          </button>
        </div>
      )}
    </SidebarProFooter>
  );
};

// Composable Pin Button Component
interface SidebarProPinButtonProps {
  className?: string;
}

export const SidebarProPinButton = ({
  className,
}: SidebarProPinButtonProps) => {
  const { isPinned, togglePin, isPinnedExplicitly, setIsPinnedExplicitly } = useSidebarPro();

  return (
    <Button
      onClick={() => {
        togglePin();
        setIsPinnedExplicitly(!isPinnedExplicitly);
      }}
      variant={'ghost'}
      className={className}
      aria-label={isPinned ? "Unpin sidebar" : "Pin sidebar"}
    >
      {isPinned ? (
        <>
          <PinOffIcon strokeWidth={2.5} className="w-4 h-4" />
        </>
      ) : (
        <>
          <PinIcon strokeWidth={2.5} className="w-4 h-4" />
        </>
      )}
    </Button>
  );
};

// Re-export types for backward compatibility
export type HierarchicalMenuItemData = SidebarProMenuItemData;



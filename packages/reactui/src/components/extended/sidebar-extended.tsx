"use client"

import * as React from "react"
import { Search, ChevronDown, ChevronsUpDown, Sparkles, BadgeCheck, CreditCard, Bell, LogOut } from "lucide-react"
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarMenuSub,
    SidebarMenuSubButton,
    SidebarMenuSubItem,
} from "../ui/sidebar"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "../ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar"
import { Input } from "../ui/Input"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "../ui/collapsible"
import { cn } from "../../utils/cn"
import { useSidebar } from "../ui/sidebar"

// ============================================================================
// Types
// ============================================================================

export interface SidebarMenuItem {
    title: string
    url: string
    icon?: React.ComponentType<{ className?: string }>
    items?: SidebarMenuItem[]
}

export interface SidebarGroup {
    label: string
    items: SidebarMenuItem[]
}

export interface SidebarExtendedProps {
    /** Array of sidebar items */
    items: SidebarMenuItem[];

    /** Avatar image URL for footer */
    avatarImage?: string;

    /** Name for footer */
    name?: string;

    /** Info (email, version, etc) for footer */
    info?: string;

    /** Show/hide footer dropdown menu */
    showFooterDropdown?: boolean;

    /** Show/hide search input */
    showSearch?: boolean;

    /** Search input placeholder */
    searchPlaceholder?: string;

    /** Show shadcn header with avatar and name */
    showShadcnHeader?: boolean;

    /** Avatar image URL for shadcn header */
    shadcnHeaderAvatar?: string;

    /** Name for shadcn header */
    shadcnHeaderName?: string;
}

// ============================================================================
// Helper Functions
// ============================================================================

/**
 * Recursively searches through menu items
 */
const searchItems = (items: SidebarMenuItem[], query: string): SidebarMenuItem[] => {
    if (!query) return items

    const lowerQuery = query.toLowerCase()
    const results: SidebarMenuItem[] = []

    items.forEach((item) => {
        const titleMatches = item.title.toLowerCase().includes(lowerQuery)
        const childrenResults = item.items ? searchItems(item.items, query) : []

        if (titleMatches || childrenResults.length > 0) {
            results.push({
                ...item,
                items: childrenResults.length > 0 ? childrenResults : item.items,
            })
        }
    })

    return results
}

// ============================================================================
// MenuItem Component
// ============================================================================

interface MenuItemProps {
    item: SidebarMenuItem
    activeUrl?: string
    onItemClick?: (url: string) => void
    searchQuery: string
    isCollapsed?: boolean
}

const MenuItem = React.memo(({ item, activeUrl, onItemClick, searchQuery, isCollapsed }: MenuItemProps) => {
    const hasChildren = item.items && item.items.length > 0
    const isActive = activeUrl === item.url
    const Icon = item.icon
    const [isOpen, setIsOpen] = React.useState(false)

    // Auto-expand when searching
    React.useEffect(() => {
        if (searchQuery && hasChildren) {
            setIsOpen(true)
        }
    }, [searchQuery, hasChildren])

    const handleClick = (e: React.MouseEvent) => {
        e.preventDefault()
        if (hasChildren) {
            setIsOpen(!isOpen)
        }
        if (onItemClick && item.url) {
            onItemClick(item.url)
        }
    }

    if (!hasChildren) {
        return (
            <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={isActive} onClick={handleClick}>
                    <a href={item.url} className="flex items-center gap-2">
                        {Icon && <Icon className="h-4 w-4" />}
                        {!isCollapsed && <span>{item.title}</span>}
                    </a>
                </SidebarMenuButton>
            </SidebarMenuItem>
        )
    }

    return (
        <Collapsible open={isOpen} onOpenChange={setIsOpen} className="group/collapsible">
            <SidebarMenuItem>
                <CollapsibleTrigger asChild>
                    <SidebarMenuButton onClick={handleClick} className="flex items-center gap-2">
                        {Icon && <Icon className="h-4 w-4" />}
                        {!isCollapsed && <span>{item.title}</span>}
                        {!isCollapsed && <ChevronDown className="ml-auto h-4 w-4 transition-transform duration-200 group-data-[state=open]/collapsible:rotate-180" />}
                    </SidebarMenuButton>
                </CollapsibleTrigger>
                <CollapsibleContent>
                    <SidebarMenuSub>
                        {item.items?.map((subItem, index) => (
                            <SidebarMenuSubItem key={index}>
                                {subItem.items && subItem.items.length > 0 ? (
                                    <MenuItem
                                        item={subItem}
                                        activeUrl={activeUrl}
                                        onItemClick={onItemClick}
                                        searchQuery={searchQuery}
                                        isCollapsed={isCollapsed}
                                    />
                                ) : (
                                    <SidebarMenuSubButton
                                        asChild
                                        isActive={activeUrl === subItem.url}
                                        onClick={(e) => {
                                            e.preventDefault()
                                            if (onItemClick && subItem.url) {
                                                onItemClick(subItem.url)
                                            }
                                        }}
                                    >
                                        <a href={subItem.url} className="flex items-center gap-2">
                                            {subItem.icon && <subItem.icon className="h-4 w-4" />}
                                            {!isCollapsed && <span>{subItem.title}</span>}
                                        </a>
                                    </SidebarMenuSubButton>
                                )}
                            </SidebarMenuSubItem>
                        ))}
                    </SidebarMenuSub>
                </CollapsibleContent>
            </SidebarMenuItem>
        </Collapsible>
    )
})

MenuItem.displayName = "MenuItem"

// ============================================================================
// Main Component
// ============================================================================

export const SidebarExtended = ({
    items,
    avatarImage = "https://github.com/shadcn.png",
    name = "shadcn",
    info = "v1.0.0",
    showFooterDropdown = true,
    showSearch = true,
    searchPlaceholder = "Search...",
    showShadcnHeader = false,
    shadcnHeaderAvatar = "https://github.com/shadcn.png",
    shadcnHeaderName = "C4 Design System",
}: SidebarExtendedProps) => {
    const [searchQuery, setSearchQuery] = React.useState("");
    const { state: sidebarState } = useSidebar();

    // Determine collapse behavior: if there are icons in the items, collapse to icon rail;
    // otherwise use offcanvas (hide) when collapsed.
    const hasIcons = React.useMemo(() => {
        const check = (arr: SidebarMenuItem[] | undefined): boolean => {
            if (!arr) return false
            for (const it of arr) {
                if (it.icon) return true
                if (it.items && check(it.items)) return true
            }
            return false
        }
        return check(items)
    }, [items])

    // Filter items by search
    const filterItems = (items: SidebarMenuItem[], query: string): SidebarMenuItem[] => {
        if (!query) return items;
        const lowerQuery = query.toLowerCase();
        return items
            .map((item) => {
                const titleMatches = item.title.toLowerCase().includes(lowerQuery);
                const children = item.items ? filterItems(item.items, query) : undefined;
                if (titleMatches || (children && children.length > 0)) {
                    return { ...item, items: children };
                }
                return null;
            })
            .filter(Boolean) as SidebarMenuItem[];
    };

    const filteredItems = filterItems(items, searchQuery);

    // Collapsed state logic
    const isCollapsed = sidebarState === "collapsed";

    return (
        <Sidebar collapsible={hasIcons ? "icon" : "offcanvas"}>
            {showShadcnHeader && (
                <SidebarHeader >
                    <div className={`flex items-center gap-2 ${isCollapsed ? "px-0 py-3" : "px-0 py-3"} border-b`}>
                        <Avatar className="bg-sidebar-primary text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center rounded-lg">
                            <AvatarImage src={shadcnHeaderAvatar} alt={shadcnHeaderName} />
                            <AvatarFallback className="rounded-lg">
                                {shadcnHeaderName ? shadcnHeaderName.substring(0, 2).toUpperCase() : ""}
                            </AvatarFallback>
                        </Avatar>
                        <p className={`text-base font-semibold ${isCollapsed ? "hidden" : "block"}`}>{shadcnHeaderName}</p>
                    </div>
                </SidebarHeader>
            )}
            <SidebarContent>
                <SidebarGroup>
                    <SidebarGroupContent>
                        {showSearch && (
                            <div className="px-2 pb-2">
                                {!isCollapsed ? (
                                    <div className="relative">
                                        <Search className="absolute left-2 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                                        <Input
                                            type="search"
                                            placeholder={searchPlaceholder}
                                            value={searchQuery}
                                            onChange={(e) => setSearchQuery(e.target.value)}
                                            className="pl-8"
                                        />
                                    </div>
                                ) : (
                                    // When collapsed (icon rail) show a search icon as a menu button so it matches item icons
                                    <SidebarMenu>
                                        <SidebarMenuItem>
                                            <SidebarMenuButton asChild size="lg">
                                                <button onClick={(e) => e.preventDefault()} aria-label="Search">
                                                    <Search className="h-4 w-4" />
                                                </button>
                                            </SidebarMenuButton>
                                        </SidebarMenuItem>
                                    </SidebarMenu>
                                )}
                            </div>
                        )}
                        <SidebarGroupLabel>Menu</SidebarGroupLabel>
                        <SidebarMenu>
                            {filteredItems.length === 0 ? (
                                <SidebarMenuItem>
                                    <span className="px-3 py-2 text-sm text-muted-foreground">No results found</span>
                                </SidebarMenuItem>
                            ) : (
                                filteredItems.map((item, idx) => (
                                    <MenuItem
                                        key={idx}
                                        item={item}
                                        activeUrl={undefined}
                                        onItemClick={undefined}
                                        searchQuery={searchQuery}
                                        isCollapsed={isCollapsed}
                                    />
                                ))
                            )}
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>
            </SidebarContent>
            <SidebarFooter>
                {showFooterDropdown ? (
                    <SidebarMenu>
                        <SidebarMenuItem>
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <SidebarMenuButton size="lg">
                                        <Avatar className="h-8 w-8 rounded-lg">
                                            <AvatarImage src={avatarImage} alt={name} />
                                            <AvatarFallback className="rounded-lg">
                                                {name ? name.substring(0, 2).toUpperCase() : ""}
                                            </AvatarFallback>
                                        </Avatar>
                                        {!isCollapsed && (
                                            <div className="grid flex-1 text-left text-sm leading-tight">
                                                <span className="truncate font-semibold">{name}</span>
                                                <span className="truncate text-xs">{info}</span>
                                            </div>
                                        )}
                                        {!isCollapsed && <ChevronsUpDown className="ml-auto size-4" />}
                                    </SidebarMenuButton>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent
                                    className="w-[--radix-dropdown-menu-trigger-width] min-w-56 rounded-lg"
                                    side="bottom"
                                    align="end"
                                    sideOffset={4}
                                >
                                    <DropdownMenuLabel className="p-0 font-normal">
                                        <div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
                                            <Avatar className="h-8 w-8 rounded-lg">
                                                <AvatarImage src={avatarImage} alt={name} />
                                                <AvatarFallback className="rounded-lg">
                                                    {name ? name.substring(0, 2).toUpperCase() : ""}
                                                </AvatarFallback>
                                            </Avatar>
                                            {!isCollapsed && (
                                                <div className="grid flex-1 text-left text-sm leading-tight">
                                                    <span className="truncate font-semibold">{name}</span>
                                                    <span className="truncate text-xs">{info}</span>
                                                </div>
                                            )}
                                        </div>
                                    </DropdownMenuLabel>
                                    <DropdownMenuSeparator />
                                    <DropdownMenuGroup>
                                        <DropdownMenuItem>
                                            <Sparkles className="mr-2 h-4 w-4" />
                                            Upgrade to Pro
                                        </DropdownMenuItem>
                                    </DropdownMenuGroup>
                                    <DropdownMenuSeparator />
                                    <DropdownMenuGroup>
                                        <DropdownMenuItem>
                                            <BadgeCheck className="mr-2 h-4 w-4" />
                                            Account
                                        </DropdownMenuItem>
                                        <DropdownMenuItem>
                                            <CreditCard className="mr-2 h-4 w-4" />
                                            Billing
                                        </DropdownMenuItem>
                                        <DropdownMenuItem>
                                            <Bell className="mr-2 h-4 w-4" />
                                            Notifications
                                        </DropdownMenuItem>
                                    </DropdownMenuGroup>
                                    <DropdownMenuSeparator />
                                    <DropdownMenuItem>
                                        <LogOut className="mr-2 h-4 w-4" />
                                        Log out
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </SidebarMenuItem>
                    </SidebarMenu>
                ) : (
                    <SidebarMenu>
                        <SidebarMenuItem>
                            <SidebarMenuButton size="lg">
                                <Avatar className="h-8 w-8 rounded-lg">
                                    <AvatarImage src={avatarImage} alt={name} />
                                    <AvatarFallback className="rounded-lg">
                                        {name ? name.substring(0, 2).toUpperCase() : ""}
                                    </AvatarFallback>
                                </Avatar>
                                {!isCollapsed && (
                                    <div className="grid flex-1 text-left text-sm leading-tight">
                                        <span className="truncate font-semibold">{name}</span>
                                        <span className="truncate text-xs">{info}</span>
                                    </div>
                                )}
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                    </SidebarMenu>
                )}
            </SidebarFooter>
        </Sidebar>
    );
}

// Namespace exports
SidebarExtended.MenuItem = {} as SidebarMenuItem
SidebarExtended.Group = {} as SidebarGroup
SidebarExtended.Props = {} as SidebarExtendedProps

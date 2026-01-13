import { useEffect, useState } from "react";
import {
  SidebarProMenu,
  SidebarProMenuItem,
  SidebarProGroup,
  SidebarProPinButton,
  useSidebarPro
} from '../../../../components/variants/sidebar/sidebar-pro';
import { Logo } from './Logo';
import { 
  SidebarMenuItem, 
  SidebarMenuButton, 
  useSidebar,  
  Avatar, 
  AvatarFallback, 
  AvatarImage, 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuTrigger, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuGroup, 
  DropdownMenuSeparator  
} from '@c4/reactui';
import {
  ChevronsUpDownIcon, 
  Check,
  Sparkles, 
  LogOut, 
  Bell, 
  CreditCard, 
  BadgeCheck,
  FrameIcon,
  ChartPieIcon
} from "@c4/shad-icons";
import { cn } from '@c4/reactui/lib/utils';

// Common data
export const commonData = {
  versions: ["1.0.1", "1.1.0-alpha", "2.0.0-beta1"],
  navMain: [
    {
      title: "Getting Started",
      url: "#",
      items: [
        { title: "Installation", url: "#" },
        { title: "Project Structure", url: "#" },
      ],
    },
    {
      title: "Building Your Application",
      url: "#",
      items: [
        { title: "Routing", url: "#" },
        { title: "Data Fetching", url: "#", isActive: true },
        { title: "Rendering", url: "#" },
        { title: "Caching", url: "#" },
        { title: "Styling", url: "#" },
        { title: "Optimizing", url: "#" },
        { title: "Configuring", url: "#" },
        { title: "Testing", url: "#" },
        { title: "Authentication", url: "#" },
        { title: "Deploying", url: "#" },
        { title: "Upgrading", url: "#" },
        { title: "Examples", url: "#" },
      ],
    },
    {
      title: "API Reference",
      url: "#",
      items: [
        { title: "Components", url: "#" },
        { title: "File Conventions", url: "#" },
        { title: "Functions", url: "#" },
        { title: "next.config.js Options", url: "#" },
        { title: "CLI", url: "#" },
        { title: "Edge Runtime", url: "#" },
      ],
    },
    {
      title: "Architecture",
      url: "#",
      items: [
        { title: "Accessibility", url: "#" },
        { title: "Fast Refresh", url: "#" },
        { title: "Next.js Compiler", url: "#" },
        { title: "Supported Browsers", url: "#" },
        { title: "Turbopack", url: "#" },
      ],
    },
  ],
};

export const commonUserData = {
  user: {
    name: "Shadcn",
    email: "shadcn@email.com",
    avatar: "https://github.com/shadcn.png",
  },
};

// VersionSwitcher1 - for compact mode with temporary expansion
export function VersionSwitcher1({
  versions,
  defaultVersion,
  layout = "expanded",
}: {
  versions: string[];
  defaultVersion: string;
  layout?: "expanded" | "compact";
}) {
  const [selectedVersion, setSelectedVersion] = useState(defaultVersion);
  const [isDarkTheme, setIsDarkTheme] = useState(false);
  const { temporarilyExpanded, togglePin, setTemporarilyExpanded, isPinnedExplicitly, interactionMode, nestedMode, isPinned, effectiveLayout } = useSidebarPro()

  useEffect(() => {
    const checkTheme = () => {
      setIsDarkTheme(document.documentElement.classList.contains('dark'));
    };
    
    checkTheme();
    
    const observer = new MutationObserver(checkTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class']
    });
    
    return () => observer.disconnect();
  }, []);

  const handleOpenChange = () => {
    if (!isPinnedExplicitly) {
      togglePin();
    }
    if (interactionMode === "click" && nestedMode === "collapsible" && effectiveLayout === "compact" && !isPinned) {
      setTemporarilyExpanded(!temporarilyExpanded);
    }
  };

  const handleVersionSelect = (version: string) => {
    setSelectedVersion(version)
  };

  return (
    <SidebarProMenu className={cn("py-4", temporarilyExpanded && "py-3.5")}>
      <SidebarMenuItem>
        <div className="flex items-center justify-between w-full">
          <div className=" space-y-3 w-full">
            <div className={cn("flex items-center gap-2 justify-center")}>
              <div className="flex items-center">
                <div className="flex items-center gap-2">
                  <div className="w-9 h-8 rounded-lg flex items-center justify-center shrink-0">
                    <Logo isDark={isDarkTheme}  />
                  </div>
                  {temporarilyExpanded &&
                    <div className="flex-1 min-w-0">
                      <h2 className="text-sm font-semibold text-sidebar-foreground  truncate">i2c Inc</h2>
                      <p className="text-xs font-light text-sidebar-foreground truncate">Enterprise</p>
                    </div>
                  }
                </div>
              </div>
            </div>
          </div>
          <div className={cn("flex items-center justify-end items-center gap-1.5 w-full", !temporarilyExpanded && "w-0")}>
            {
              <DropdownMenu onOpenChange={handleOpenChange}>
                <DropdownMenuTrigger className="p-0 m-0 w-fit" asChild>
                  <SidebarMenuButton
                    size="sm"
                    className="hover:bg-transparent focus-visible:ring-0"
                    aria-label="Switch version"
                  >
                    <ChevronsUpDownIcon strokeWidth={2.5} className="mx-auto w-4 h-4" />
                  </SidebarMenuButton>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-[--radix-dropdown-menu-trigger-width]"
                  side={"bottom" }
                  align="end"
                  sideOffset={4}
                >
                  {versions.map((version) => (
                    <DropdownMenuItem key={version} onSelect={() => handleVersionSelect(version)}>
                      v{version} {version === selectedVersion && <Check className="ml-auto" />}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            }
            {
              temporarilyExpanded &&
              <SidebarProPinButton className="px-1.5 m-0 h-7 hover:bg-accent-alt" />
            }
          </div>
        </div>
      </SidebarMenuItem>
    </SidebarProMenu>
  );
}

// VersionSwitcher - standard version switcher
export function VersionSwitcher({
  versions,
  defaultVersion,
  layout = "expanded",
}: {
  versions: string[];
  defaultVersion: string;
  layout?: "expanded" | "compact";
}) {
  const [selectedVersion, setSelectedVersion] = useState(defaultVersion);
  const [isDarkTheme, setIsDarkTheme] = useState(false);
  const { temporarilyExpanded, togglePin, setTemporarilyExpanded, isPinnedExplicitly, interactionMode, nestedMode, isPinned, effectiveLayout } = useSidebarPro()

  useEffect(() => {
    const checkTheme = () => {
      setIsDarkTheme(document.documentElement.classList.contains('dark'));
    };
    
    checkTheme();
    
    const observer = new MutationObserver(checkTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class']
    });
    
    return () => observer.disconnect();
  }, []);

  const handleOpenChange = () => {
    if (!isPinnedExplicitly) {
      togglePin();
    }
    if (interactionMode === "click" && nestedMode === "collapsible" && effectiveLayout === "compact" && !isPinned) {
      setTemporarilyExpanded(!temporarilyExpanded);
    }
  };

  const handleVersionSelect = (version: string) => {
    setSelectedVersion(version)
  };

  return (
    <SidebarProMenu className={cn("py-4", (layout === "expanded" || temporarilyExpanded) && "py-3.5", layout === "compact" && !temporarilyExpanded && "py-.5")}>
      <SidebarMenuItem>
        <div className="flex items-center justify-between w-full">
          <div className=" space-y-3 w-full">
            <div className={cn("flex items-center justify-center")}>
              <div className="flex items-center">
                <div className="flex items-center gap-2">
                  <div className="w-9 h-8 rounded-lg flex items-center justify-center shrink-0">
                    <Logo isDark={isDarkTheme} />
                  </div>
                  {(layout === "expanded" || temporarilyExpanded) &&
                    <div className="flex-1 min-w-0">
                      <h2 className="text-sm font-semibold text-sidebar-foreground  truncate">i2c Inc</h2>
                      <p className="text-xs font-light text-sidebar-foreground truncate">Enterprise</p>
                    </div>
                  }
                </div>
              </div>
            </div>
          </div>
          <div className={cn("flex items-center justify-end items-center gap-1.5 w-full", (layout !== "expanded" && !temporarilyExpanded) && "w-0")}>
            {
              (layout === "expanded" || temporarilyExpanded) &&
              <DropdownMenu onOpenChange={handleOpenChange}>
                <DropdownMenuTrigger className="p-0 m-0 w-fit" asChild>
                  <SidebarMenuButton
                    size="sm"
                    className="hover:bg-transparent focus-visible:ring-0"
                    aria-label="Switch version"
                  >
                    <ChevronsUpDownIcon strokeWidth={2.5} className="mx-auto w-4 h-4" />
                  </SidebarMenuButton>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-[--radix-dropdown-menu-trigger-width]"
                  side={ "bottom"}
                  align="end"
                  sideOffset={4}
                >
                  {versions.map((version) => (
                    <DropdownMenuItem key={version} onSelect={() => handleVersionSelect(version)} className="hover:bg-accent-alt">
                      v{version} {version === selectedVersion && <Check className="ml-auto" />}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            }
            {
              (layout === "expanded" || temporarilyExpanded) &&
              <SidebarProPinButton className="px-0 m-0  h-7 w-7 hover:bg-accent-alt" />
            }
          </div>
        </div>
      </SidebarMenuItem>
    </SidebarProMenu>
  );
}

// NavBottom07 component
export function NavBottom07({ 
  isShowLabel = false, 
  layout = "expanded", 
  className = "p-2", 
  isMobile 
}: { 
  isShowLabel?: boolean, 
  layout?: "compact" | "expanded", 
  className?: string, 
  isMobile?: boolean 
}) {
  return (
    <SidebarProGroup className={className}>
      <SidebarProMenu>
        <SidebarProMenuItem
          id="settings-2"
          label="Settings"
          icon={<FrameIcon strokeWidth={2} className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
          path={["settings-2"]}
          labelClassname="text-md text-sidebar-foreground "
          isShowLabel={isShowLabel}
        />
        <SidebarProMenuItem
          id="get-help-2"
          label="Get Help"
          icon={<ChartPieIcon strokeWidth={2} className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
          isShowLabel={isShowLabel}
          path={["get-help-2"]}
          labelClassname="text-md text-sidebar-foreground"
        />
      </SidebarProMenu>
    </SidebarProGroup>
  );
}

// NavUser07 component
export function NavUser07({
  user,
  layout = "compact",
  avatarClassname = "h-8 w-8 rounded-lg",
  size = "lg"
}: {
  user: typeof commonUserData.user;
  layout?: "compact" | "expanded";
  avatarClassname?: string;
  size?: "sm" | "default" | "lg"
}) {
  const { temporarilyExpanded, togglePin, setTemporarilyExpanded, isPinnedExplicitly, interactionMode, nestedMode, isPinned, effectiveLayout } = useSidebarPro()
  const { isMobile } = useSidebar();

  const handleOpenChange = () => {
    if (!isPinnedExplicitly) {
      togglePin();
    }
    if (interactionMode === "click" && nestedMode === "collapsible" && effectiveLayout === "compact" && !isPinned) {
      setTemporarilyExpanded(!temporarilyExpanded);
    }
  };

  const handleMenuItemSelect = () => {
    // Toggle pin off when item is selected and was auto-pinned
  };

  return (
    <SidebarProMenu className={cn("py-2")}>
      <SidebarMenuItem >
        <DropdownMenu onOpenChange={handleOpenChange}>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton
              size={temporarilyExpanded ? "lg" : size}
              className={cn("data-[state=open]:bg-sidebar-accent  data-[state=open]:text-sidebar-accent-foreground justify-center px-2 py-2 gap-2",
                effectiveLayout === "compact" && "px-2 py-2 w-8 h-8 mx-auto"
              )}
            >
              <Avatar className={temporarilyExpanded ? "h-8 w-8 rounded-lg" : avatarClassname}>
                <AvatarImage src={user.avatar} alt={user.name} />
                <AvatarFallback className="rounded-lg">
                  {user.name.substring(0, 2).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              {(temporarilyExpanded || layout === "expanded") &&
                <>
                  <div className="grid flex-1 text-left text-sm leading-tight">
                    <span className="truncate text-sm font-medium">{user.name}</span>
                    <span className="truncate text-xs font-light">{user.email}</span>
                  </div>
                  <ChevronsUpDownIcon className="ml-auto size-4 text-card-foreground" />
                </>
              }
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className="w-[--radix-dropdown-menu-trigger-width] min-w-56 rounded-lg shadow-xl"
            side={isMobile ? "bottom" : "right"}
            align="end"
            sideOffset={4}
          >
            <DropdownMenuLabel className="p-0 font-normal">
              <div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
                <Avatar className="h-8 w-8 rounded-lg">
                  <AvatarImage src={user.avatar} alt={user.name} />
                  <AvatarFallback className="rounded-full">
                    {user.name.substring(0, 2).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate text-sm font-semibold text-popover-foreground">{user.name}</span>
                  <span className="truncate text-xs text-muted-foreground">{user.email}</span>
                </div>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator className="mx-1" />
            <DropdownMenuGroup>
              <DropdownMenuItem onSelect={handleMenuItemSelect}>
                <Sparkles />
                Upgrade to Pro
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuGroup>
              <DropdownMenuItem onSelect={handleMenuItemSelect}>
                <BadgeCheck />
                Account
              </DropdownMenuItem>
              <DropdownMenuSeparator className="mx-1" />
              <DropdownMenuItem onSelect={handleMenuItemSelect}>
                <CreditCard />
                Billing
              </DropdownMenuItem>
              <DropdownMenuItem onSelect={handleMenuItemSelect}>
                <Bell />
                Notifications
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuItem onSelect={handleMenuItemSelect}>
              <LogOut />
              Log out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarProMenu>
  );
}

import { useEffect, useState } from "react";
import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  SidebarPro,
  SidebarProColumn,
  SidebarProContent,
  SidebarProGroup,
  SidebarProGroupLabel,
  SidebarProMenu,
  SidebarProMenuItem,
  SidebarProHeader,
  SidebarProHeaderSearch,
  SidebarProMenuItemData,
  SidebarProPinButton,
  SidebarProFooter,
  useSidebarPro
} from '../../../../components/variants/sidebar/sidebar-pro';
import { Logo } from './Logo';
import { SidebarProvider, SidebarTrigger, SidebarMenuItem, SidebarMenuButton, useSidebar,  Avatar, AvatarFallback, AvatarImage, 
  DropdownMenu, DropdownMenuContent, DropdownMenuTrigger, DropdownMenuItem, DropdownMenuLabel, DropdownMenuGroup, DropdownMenuSeparator,useIsMobile  } from '@c4/reactui';
import {
  Home, FileText, Settings, Users, BarChart, FolderOpen, File, Cog, Database, ChevronsUpDownIcon, Check,
  Sparkles, LogOut, Bell, CreditCard, BadgeCheck, Search,
  CodeIcon,
  FrameIcon,
  ChartPieIcon
} from "@c4/shad-icons";
import { cn } from '@c4/reactui/lib/utils';
import {  } from '@c4/reactui';

const meta: Meta<typeof SidebarPro> = {
  title: 'Components/Variants/SidebarPro',
  component: SidebarPro,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: 'A fully composable and feature-rich sidebar navigation component with support for nested menus, multiple interaction modes, and flexible layouts. Supports expanded (280px) and compact (64px) modes, hover and click interactions, columns and collapsible nested display, and fixed, absolute, or static positioning.'
      }
    }
  },
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <SidebarProvider defaultOpen={true}>
        <Story />
      </SidebarProvider>
    ),
  ],
  argTypes: {
    layout: {
      control: 'radio',
      options: ['compact', 'expanded'],
      description: 'Controls the sidebar width',
      table: {
        type: { summary: '"compact" | "expanded"' },
        defaultValue: { summary: 'expanded' }
      }
    },
    interactionMode: {
      control: 'radio',
      options: ['hover', 'click'],
      description: 'How nested items are triggered',
      table: {
        type: { summary: '"hover" | "click"' },
        defaultValue: { summary: 'click' }
      }
    },
    nestedMode: {
      control: 'radio',
      options: ['columns', 'collapsible'],
      description: 'Display mode for nested items',
      table: {
        type: { summary: '"columns" | "collapsible"' },
        defaultValue: { summary: 'columns' }
      }
    },
    position: {
      control: 'radio',
      options: ['fixed', 'absolute', 'static'],
      description: 'CSS positioning strategy',
      table: {
        type: { summary: '"fixed" | "absolute" | "static"' },
        defaultValue: { summary: 'static' }
      }
    }
  }
};

export default meta;
type Story = StoryObj<typeof SidebarPro>;

const data = {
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
}

function VersionSwitcher1({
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
  // const { isMobile } = useSidebar();

  // Detect theme changes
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
    console.log("Selected version:", version, isPinnedExplicitly);
    setSelectedVersion(version)
  };

  return (
    <SidebarProMenu className={cn("py-4", temporarilyExpanded && "py-3.5")}>
      <SidebarMenuItem>
        <div className="flex items-center justify-between w-full">
          <div className=" space-y-3 w-full">
            {/* Logo with Label and Description */}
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

function VersionSwitcher({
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
  // const { isMobile } = useSidebar();

  // Detect theme changes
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
            {/* Logo with Label and Description */}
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

function NavBottom07({ isShowLabel = false, layout = "expanded", className = "p-2", isMobile }: { isShowLabel?: boolean, layout?: "compact" | "expanded", className?: string, isMobile?: boolean }) {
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

const dataSidebar07 = {
  user: {
    name: "Shadcn",
    email: "shadcn@email.com",
    avatar: "https://github.com/shadcn.png",
  },
}

function NavUser07({
  user,
  layout = "compact",
  avatarClassname = "h-8 w-8 rounded-lg",
  size = "lg"
}: {
  user: typeof dataSidebar07.user;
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

export const PinnedExpandedSidebar: Story = {
  parameters: {
    docs: {
      description: {
        story: 'Full-width sidebar that can be toggled between expanded (280px) and compact (64px) modes. Uses click interaction and columns mode for nested items. Includes pin functionality to maintain state. Best for main application navigation with space-saving capability.'
      }
    }
  },
  render: () => {
    const isMobile = useIsMobile();
    const [selectedVersion, setSelectedVersion] = useState(data.versions[0])

    const [selectedItem, setSelectedItem] = useState<SidebarProMenuItemData | null>(null);
    const [layout, setLayout] = useState<"compact" | "expanded">("expanded");
    const [interactionMode, setInteractionMode] = useState<"hover" | "click">("click");
    const [nestedMode, setNestedMode] = useState<"columns" | "collapsible">("columns");
    const [isShowLabel, setIsShowLabel] = useState(true);

    const handleItemClick = (item: SidebarProMenuItemData) => {
      setSelectedItem(item);
    };
    useEffect(() => {
      if (isMobile) {
        setLayout("compact")
        setInteractionMode("click")
        setNestedMode("collapsible")
        setIsShowLabel(false);
      } else {
        setLayout("expanded")
        setInteractionMode("click")
        setNestedMode("columns")
        setIsShowLabel(true);
      }
    }, [isMobile])

    return (
      <div className="flex h-screen w-full overflow-hidden">
        <SidebarPro
          layout={layout}
          interactionMode={interactionMode}
          nestedMode={nestedMode}
          position={"static"}
          onItemClick={handleItemClick}
          logoIcon={<Home className="w-5 h-5 text-primary" />}
          logoTitle="Company"
          logoSubtitle="Enterprise"
          compactSidebarWidth={isShowLabel ? 72 : 52}
        >
          <SidebarProColumn level={0}>
            <SidebarProHeader className={cn(isMobile && "p-2")}>
              <VersionSwitcher layout={layout} versions={data.versions} defaultVersion={selectedVersion} />
              <SidebarProHeaderSearch inputClassName="bg-[var(--custom-background-input-30)] border-border " isShowSearchText={isShowLabel && layout === "compact"} placeholder="Search here" />
            </SidebarProHeader>
            <SidebarProContent >
              <SidebarProGroup className="px-2 py-0 ">
                <SidebarProGroupLabel >Platform</SidebarProGroupLabel>
                <SidebarProMenu className="gap-1">
                  {/* Playground */}
                  <SidebarProMenuItem
                    id="playground"
                    label="Playground"
                    icon={<CodeIcon strokeWidth={2} className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                    path={["playground"]}
                    isShowLabel={isShowLabel && layout === "compact"}
                    labelClassname="text-md text-sidebar-foreground"
                    nestedMode="collapsible"
                  >
                    <SidebarProMenuItem
                      id="history"
                      label="History"
                      path={["playground", "history"]}
                      isShowLabel={isShowLabel && layout === "compact"}
                      labelClassname="text-md text-sidebar-foreground"
                    />
                    <SidebarProMenuItem
                      id="starred"
                      label="Starred"
                      path={["playground", "starred"]}
                      isShowLabel={isShowLabel && layout === "compact"}
                      labelClassname="text-md text-sidebar-foreground"
                    />
                    <SidebarProMenuItem
                      id="settings"
                      label="Settings"
                      path={["playground", "settings"]}
                      isShowLabel={isShowLabel && layout === "compact"}
                      labelClassname="text-md text-sidebar-foreground"
                      nestedMode="collapsible"
                    >
                      <SidebarProMenuItem
                        id="notifications"
                        label="Notifications"
                        path={["playground", "settings", "notifications"]}
                        isShowLabel={isShowLabel && layout === "compact"}
                        labelClassname="text-md text-sidebar-foreground"
                      />
                      <SidebarProMenuItem
                        id="profile"
                        label="Profile"
                        path={["playground", "settings", "profile"]}
                        isShowLabel={isShowLabel && layout === "compact"}
                        labelClassname="text-md text-sidebar-foreground"
                      />
                      <SidebarProMenuItem
                        id="app-settings"
                        label="App Settings"
                        path={["playground", "settings", "app-settings"]}
                        isShowLabel={isShowLabel && layout === "compact"}
                        labelClassname="text-md text-sidebar-foreground"
                      />
                    </SidebarProMenuItem>
                  </SidebarProMenuItem>

                  {/* Documents with nested items */}
                  <SidebarProMenuItem
                    id="documents"
                    label="Documents"
                    icon={<FileText className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                    path={["documents"]}
                    isShowLabel={isShowLabel && layout === "compact"}
                    isHeading
                  >
                    <SidebarProMenuItem
                      id="projects"
                      label="Projects"
                      icon={<FolderOpen className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                      path={["documents", "projects"]}

                    >
                      <SidebarProMenuItem
                        id="project-1"
                        label="Project Alpha"
                        icon={<File className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                        path={["documents", "projects", "project-1"]}
                      // isHeading
                      />
                      <SidebarProMenuItem
                        id="project-2"
                        label="Project Beta"
                        icon={<File className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                        path={["documents", "projects", "project-2"]}
                      // isHeading
                      />
                    </SidebarProMenuItem>

                    <SidebarProMenuItem
                      id="templates"
                      label="Templates"
                      icon={<File className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                      path={["documents", "templates"]}
                      nestedMode="collapsible"
                    >
                      <SidebarProMenuItem
                        id="template-1"
                        label="Report Template"
                        icon={<File className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                        path={["documents", "templates", "template-1"]}
                      />
                      <SidebarProMenuItem
                        id="template-2"
                        label="Invoice Template"
                        icon={<File className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                        path={["documents", "templates", "template-2"]}
                      />
                      <SidebarProMenuItem
                        id="template-3"
                        label="Proposal Template"
                        icon={<File className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                        path={["documents", "templates", "template-3"]}
                      />
                    </SidebarProMenuItem>

                    <SidebarProMenuItem
                      id="archive"
                      label="Archive"
                      icon={<Database className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                      path={["documents", "archive"]}
                    />
                  </SidebarProMenuItem>

                  {/* Users with collapsible mode */}
                  <SidebarProMenuItem
                    id="users"
                    label="Users"
                    icon={<Users className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                    path={["users"]}
                    nestedMode="collapsible"
                    isShowLabel={isShowLabel && layout === "compact"}
                  >
                    <SidebarProMenuItem
                      id="all-users"
                      label="All Users"
                      icon={<Users className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                      path={["users", "all-users"]}
                    />
                    <SidebarProMenuItem
                      id="roles"
                      label="Roles"
                      icon={<Cog className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                      path={["users", "roles"]}
                      nestedMode="collapsible"
                    >
                      <SidebarProMenuItem
                        id="admin-perms"
                        label="Admin"
                        icon={<Cog className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                        path={["users", "roles", "admin-perms"]}
                      />
                    </SidebarProMenuItem>
                  </SidebarProMenuItem>

                  {/* Analytics */}
                  <SidebarProMenuItem
                    id="analytics"
                    label="Analytics"
                    icon={<BarChart className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                    path={["analytics"]}
                    isShowLabel={isShowLabel && layout === "compact"}
                  />

                  {/* Settings with collapsible mode */}
                  <SidebarProMenuItem
                    id="settings"
                    label="Settings"
                    icon={<Settings className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                    path={["settings"]}
                    nestedMode="collapsible"
                    isShowLabel={isShowLabel && layout === "compact"}
                  >
                    <SidebarProMenuItem
                      id="general"
                      label="General"
                      icon={<Cog className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                      path={["settings", "general"]}
                    />
                    <SidebarProMenuItem
                      id="security"
                      label="Security"
                      icon={<Cog className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                      path={["settings", "security"]}
                    />
                  </SidebarProMenuItem>
                </SidebarProMenu>
              </SidebarProGroup>
            </SidebarProContent>
            <SidebarProFooter className={cn("border-0 pb-0.5", layout==='compact'&& "pb-2.5")}>
              <NavBottom07 className="p-0" isMobile={isMobile} layout={layout} isShowLabel={isShowLabel && layout === "compact"} />
              <NavUser07
                layout={layout}
                size={isMobile || layout === "compact" ? "sm" : "lg"}
                user={dataSidebar07.user}
                avatarClassname={isMobile || layout === "compact" ? "h-8 w-8 rounded-lg" : "h-8 w-8 rounded-lg"}
              />
            </SidebarProFooter>
          </SidebarProColumn>

        </SidebarPro>

        <main className="flex-1 px-6 py-5 bg-background overflow-auto">
          <SidebarTrigger className="hover:bg-accent-alt" onClick={(e) => {
            setLayout(layout === "compact" ? "expanded" : "compact")
            setInteractionMode(layout === "compact" ? "click" : "hover")
            setNestedMode(layout === "compact" ? "columns" : "collapsible")
          }} />

        </main>
      </div>
    )
  }
}

export const PinnedExpandedWithHeadings: Story = {
  parameters: {
    docs: {
      description: {
        story: 'Similar to expanded sidebar but with heading styles for nested parent items using the `isHeading` prop. Provides enhanced visual hierarchy for documentation or content-heavy applications. Parent items are styled differently to stand out as section headers.'
      }
    }
  },
  render: () => {
    const isMobile = useIsMobile();
    const [isShowLabel, setIsShowLabel] = useState(true);

    const [selectedVersion, setSelectedVersion] = useState(data.versions[0])

    const [selectedItem, setSelectedItem] = useState<SidebarProMenuItemData | null>(null);
    const [layout, setLayout] = useState<"compact" | "expanded">("expanded");
    const [interactionMode, setInteractionMode] = useState<"hover" | "click">("click");
    const [nestedMode, setNestedMode] = useState<"columns" | "collapsible">("columns");

    const handleItemClick = (item: SidebarProMenuItemData) => {
      setSelectedItem(item);
    };

    useEffect(() => {
      if (isMobile) {
        setLayout("compact")
        setInteractionMode("click")
        setNestedMode("collapsible")
        setIsShowLabel(false);
      } else {
        setLayout("expanded")
        setInteractionMode("click")
        setNestedMode("columns")
        setIsShowLabel(true);
      }
    }, [isMobile])


    return (
      <div className="flex h-screen w-full overflow-hidden">
        <SidebarPro
          layout={layout}
          interactionMode={interactionMode}
          nestedMode={nestedMode}
          position={"static"}
          onItemClick={handleItemClick}
          logoIcon={<Home className="w-5 h-5 text-primary" />}
          logoTitle="Company"
          logoSubtitle="Enterprise"
          compactSidebarWidth={72}
        >
          <SidebarProColumn level={0}>
            <SidebarProHeader className={cn(isMobile && "p-2")}>
              <VersionSwitcher layout={layout} versions={data.versions} defaultVersion={selectedVersion} />
              <SidebarProHeaderSearch inputClassName="bg-[var(--custom-background-input-30)] border-border " isShowSearchText={isShowLabel && layout === "compact"} placeholder="Search here" />
            </SidebarProHeader>
            <SidebarProContent >
              <SidebarProGroup className="px-2 py-0 ">
                <SidebarProGroupLabel >Platform</SidebarProGroupLabel>
                <SidebarProMenu className="gap-1">
                  {/* Playground */}
                  <SidebarProMenuItem
                    id="playground"
                    label="Playground"
                    icon={<CodeIcon strokeWidth={2} className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                    path={["playground"]}
                    isShowLabel={isShowLabel && layout === "compact"}
                    labelClassname="text-md text-sidebar-foreground"
                    nestedMode="collapsible"
                  >
                    <SidebarProMenuItem
                      id="history"
                      label="History"
                      path={["playground", "history"]}
                      isShowLabel={isShowLabel && layout === "compact"}
                      labelClassname="text-md text-sidebar-foreground"
                    />
                    <SidebarProMenuItem
                      id="starred"
                      label="Starred"
                      path={["playground", "starred"]}
                      isShowLabel={isShowLabel && layout === "compact"}
                      labelClassname="text-md text-sidebar-foreground"
                    />
                    <SidebarProMenuItem
                      id="settings"
                      label="Settings"
                      path={["playground", "settings"]}
                      isShowLabel={isShowLabel && layout === "compact"}
                      labelClassname="text-md text-sidebar-foreground"
                      nestedMode="collapsible"
                    >
                      <SidebarProMenuItem
                        id="notifications"
                        label="Notifications"
                        path={["playground", "settings", "notifications"]}
                        isShowLabel={isShowLabel && layout === "compact"}
                        labelClassname="text-md text-sidebar-foreground"
                      />
                      <SidebarProMenuItem
                        id="profile"
                        label="Profile"
                        path={["playground", "settings", "profile"]}
                        isShowLabel={isShowLabel && layout === "compact"}
                        labelClassname="text-md text-sidebar-foreground"
                      />
                      <SidebarProMenuItem
                        id="app-settings"
                        label="App Settings"
                        path={["playground", "settings", "app-settings"]}
                        isShowLabel={isShowLabel && layout === "compact"}
                        labelClassname="text-md text-sidebar-foreground"
                      />
                    </SidebarProMenuItem>
                  </SidebarProMenuItem>

                  {/* Documents with nested items */}
                  <SidebarProMenuItem
                    id="documents"
                    label="Documents"
                    icon={<FileText className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                    path={["documents"]}
                    isShowLabel={isShowLabel && layout === "compact"}
                    isHeading
                  >
                    <SidebarProMenuItem
                      id="projects"
                      label="Projects"
                      icon={<FolderOpen className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                      path={["documents", "projects"]}

                    >
                      <SidebarProMenuItem
                        id="project-1"
                        label="Project Alpha"
                        icon={<File className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                        path={["documents", "projects", "project-1"]}
                      // isHeading
                      />
                      <SidebarProMenuItem
                        id="project-2"
                        label="Project Beta"
                        icon={<File className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                        path={["documents", "projects", "project-2"]}
                      // isHeading
                      />
                    </SidebarProMenuItem>

                    <SidebarProMenuItem
                      id="templates"
                      label="Templates"
                      icon={<File className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                      path={["documents", "templates"]}
                      nestedMode="collapsible"
                    >
                      <SidebarProMenuItem
                        id="template-1"
                        label="Report Template"
                        icon={<File className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                        path={["documents", "templates", "template-1"]}
                      />
                      <SidebarProMenuItem
                        id="template-2"
                        label="Invoice Template"
                        icon={<File className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                        path={["documents", "templates", "template-2"]}
                      />
                      <SidebarProMenuItem
                        id="template-3"
                        label="Proposal Template"
                        icon={<File className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                        path={["documents", "templates", "template-3"]}
                      />
                    </SidebarProMenuItem>

                    <SidebarProMenuItem
                      id="archive"
                      label="Archive"
                      icon={<Database className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                      path={["documents", "archive"]}
                    />
                  </SidebarProMenuItem>

                  {/* Users with collapsible mode */}
                  <SidebarProMenuItem
                    id="users"
                    label="Users"
                    icon={<Users className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                    path={["users"]}
                    nestedMode="collapsible"
                    isShowLabel={isShowLabel && layout === "compact"}
                  >
                    <SidebarProMenuItem
                      id="all-users"
                      label="All Users"
                      icon={<Users className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                      path={["users", "all-users"]}
                    />
                    <SidebarProMenuItem
                      id="roles"
                      label="Roles"
                      icon={<Cog className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                      path={["users", "roles"]}
                      nestedMode="collapsible"
                    >
                      <SidebarProMenuItem
                        id="admin-perms"
                        label="Admin"
                        icon={<Cog className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                        path={["users", "roles", "admin-perms"]}
                      />
                    </SidebarProMenuItem>
                  </SidebarProMenuItem>

                  {/* Analytics */}
                  <SidebarProMenuItem
                    id="analytics"
                    label="Analytics"
                    icon={<BarChart className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                    path={["analytics"]}
                    isShowLabel={isShowLabel && layout === "compact"}
                  />

                  {/* Settings with collapsible mode */}
                  <SidebarProMenuItem
                    id="settings"
                    label="Settings"
                    icon={<Settings className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                    path={["settings"]}
                    nestedMode="collapsible"
                    isShowLabel={isShowLabel && layout === "compact"}
                  >
                    <SidebarProMenuItem
                      id="general"
                      label="General"
                      icon={<Cog className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                      path={["settings", "general"]}
                    />
                    <SidebarProMenuItem
                      id="security"
                      label="Security"
                      icon={<Cog className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                      path={["settings", "security"]}
                    />
                  </SidebarProMenuItem>
                </SidebarProMenu>
              </SidebarProGroup>
            </SidebarProContent>
            <SidebarProFooter className={cn("border-0 pb-0.5", layout==='compact'&& "pb-2.5")}>
              <NavBottom07 className="p-0" isMobile={isMobile} layout={layout} isShowLabel={isShowLabel && layout === "compact"} />
              <NavUser07
                layout={layout}
                size={isMobile || layout === "compact" ? "sm" : "lg"}
                user={dataSidebar07.user}
                avatarClassname={isMobile || layout === "compact" ? "h-8 w-8 rounded-lg" : "h-8 w-8 rounded-lg"}
              />
            </SidebarProFooter>
          </SidebarProColumn>

        </SidebarPro>

        <main className="flex-1 px-6 py-5 bg-background overflow-auto">
          <SidebarTrigger className="hover:bg-accent-alt" onClick={(e) => {
            setLayout(layout === "compact" ? "expanded" : "compact")
            setInteractionMode(layout === "compact" ? "click" : "hover")
            setNestedMode(layout === "compact" ? "columns" : "collapsible")
          }} />

        </main>
      </div>
    )
  }
}

export const WithoutLabel2Groups: Story = {
  parameters: {
    docs: {
      description: {
        story: 'Similar to expanded sidebar but with heading styles for nested parent items using the `isHeading` prop. Provides enhanced visual hierarchy for documentation or content-heavy applications. Parent items are styled differently to stand out as section headers.'
      }
    }
  },
  render: () => {
    const isMobile = useIsMobile();
    const [isShowLabel, setIsShowLabel] = useState(true);
    const [selectedVersion, setSelectedVersion] = useState(data.versions[0])
    const [selectedItem, setSelectedItem] = useState<SidebarProMenuItemData | null>(null);
    const [layout, setLayout] = useState<"compact" | "expanded">("expanded");
    const [interactionMode, setInteractionMode] = useState<"hover" | "click">("click");
    const [nestedMode, setNestedMode] = useState<"columns" | "collapsible">("columns");

    const handleItemClick = (item: SidebarProMenuItemData) => {
      setSelectedItem(item);
    };
    useEffect(() => {
      if (isMobile) {
        setLayout("compact")
        setInteractionMode("click")
        setNestedMode("collapsible")
        setIsShowLabel(false);
      } else {
        setLayout("expanded")
        setInteractionMode("click")
        setNestedMode("columns")
        setIsShowLabel(true);
      }
    }, [isMobile])
    return (
      <div className="flex h-screen w-full overflow-hidden">
        <SidebarPro
          layout={layout}
          interactionMode={interactionMode}
          nestedMode={nestedMode}
          position={"static"}
          onItemClick={handleItemClick}
          logoIcon={<Home className="w-5 h-5 text-primary" />}
          logoTitle="Company"
          logoSubtitle="Enterprise"
          compactSidebarWidth={isMobile ? 52 : 72}
        >
          <SidebarProColumn level={0}>
            <SidebarProHeader className={cn(isMobile && "p-2")}>
              <VersionSwitcher layout={layout} versions={data.versions} defaultVersion={selectedVersion} />
              <SidebarProHeaderSearch inputClassName="bg-[var(--custom-background-input-30)] border-border " isShowSearchText={isShowLabel && layout === "compact"} placeholder="Search here" />
            </SidebarProHeader>
            <SidebarProContent >
              <SidebarProGroup className="px-2 py-0 ">
                <SidebarProGroupLabel >Platform</SidebarProGroupLabel>
                <SidebarProMenu className="gap-1">
                  {/* Home */}
                  <SidebarProMenuItem
                    id="home"
                    label="Home"
                    icon={<Home className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                    path={["home"]}
                    labelClassname="text-md text-sidebar-foreground"
                    isShowLabel={isShowLabel && layout === "compact"}
                  />

                  {/* Documents with nested items */}
                  <SidebarProMenuItem
                    id="documents"
                    label="Documents"
                    icon={<FileText className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                    path={["documents"]}
                    isShowLabel={isShowLabel && layout === "compact"}
                    isHeading
                  >
                    <SidebarProMenuItem
                      id="projects"
                      label="Projects"
                      icon={<FolderOpen className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                      path={["documents", "projects"]}
                      isHeading
                    >
                      <SidebarProMenuItem
                        id="project-1"
                        label="Project Alpha"
                        icon={<File className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                        path={["documents", "projects", "project-1"]}
                      // isHeading
                      />
                      <SidebarProMenuItem
                        id="project-2"
                        label="Project Beta"
                        icon={<File className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                        path={["documents", "projects", "project-2"]}
                      // isHeading
                      />
                    </SidebarProMenuItem>

                    <SidebarProMenuItem
                      id="templates"
                      label="Templates"
                      icon={<File className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                      path={["documents", "templates"]}
                      nestedMode="collapsible"
                    >
                      <SidebarProMenuItem
                        id="template-1"
                        label="Report Template"
                        icon={<File className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                        path={["documents", "templates", "template-1"]}
                      />
                      <SidebarProMenuItem
                        id="template-2"
                        label="Invoice Template"
                        icon={<File className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                        path={["documents", "templates", "template-2"]}
                      />
                      <SidebarProMenuItem
                        id="template-3"
                        label="Proposal Template"
                        icon={<File className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                        path={["documents", "templates", "template-3"]}
                      />
                    </SidebarProMenuItem>

                    <SidebarProMenuItem
                      id="archive"
                      label="Archive"
                      icon={<Database className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                      path={["documents", "archive"]}
                    />
                  </SidebarProMenuItem>

                  {/* Users with collapsible mode */}
                  <SidebarProMenuItem
                    id="users"
                    label="Users"
                    icon={<Users className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                    path={["users"]}
                    nestedMode="collapsible"
                    isShowLabel={isShowLabel && layout === "compact"}

                  >
                    <SidebarProMenuItem
                      id="all-users"
                      label="All Users"
                      icon={<Users className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                      path={["users", "all-users"]}
                    />
                    <SidebarProMenuItem
                      id="roles"
                      label="Roles"
                      icon={<Cog className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                      path={["users", "roles"]}
                      nestedMode="collapsible"
                    >
                      <SidebarProMenuItem
                        id="admin-perms"
                        label="Admin"
                        icon={<Cog className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                        path={["users", "roles", "admin-perms"]}
                      />
                    </SidebarProMenuItem>
                  </SidebarProMenuItem>


                  {/* Settings with collapsible mode */}
                  <SidebarProMenuItem
                    id="settings"
                    label="Settings"
                    icon={<Settings className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                    path={["settings"]}
                    nestedMode="collapsible"
                    isShowLabel={isShowLabel && layout === "compact"}
                  >
                    <SidebarProMenuItem
                      id="general"
                      label="General"
                      icon={<Cog className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                      path={["settings", "general"]}
                    />
                    <SidebarProMenuItem
                      id="security"
                      label="Security"
                      icon={<Cog className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                      path={["settings", "security"]}
                    />
                  </SidebarProMenuItem>
                </SidebarProMenu>
              </SidebarProGroup>
              <SidebarProGroup className="px-2 py-0 ">
                <div className={cn("mx-auto my-2 border-t border-sidebar-border w-full")}></div>
                <SidebarProMenu className="gap-1" >
                  <SidebarProMenuItem
                    id="dashboard"
                    label="Dashboard"
                    icon={<Home className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                    path={["dashboard"]}
                    labelClassname="text-md text-sidebar-foreground"
                    isShowLabel={isShowLabel && layout === "compact"}
                  />

                  {/* Reports with nested items */}
                  <SidebarProMenuItem
                    id="reports"
                    label="Reports"
                    icon={<FileText className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                    path={["reports"]}
                    isHeading
                    isShowLabel={isShowLabel && layout === "compact"}
                  >
                    <SidebarProMenuItem
                      id="campaigns"
                      label="Campaigns"
                      icon={<FolderOpen className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                      path={["reports", "campaigns"]}
                      isHeading
                    >
                      <SidebarProMenuItem
                        id="campaign-q1"
                        label="Q1 Campaign"
                        icon={<File className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                        path={["reports", "campaigns", "campaign-q1"]}
                      />
                      <SidebarProMenuItem
                        id="campaign-q2"
                        label="Q2 Campaign"
                        icon={<File className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                        path={["reports", "campaigns", "campaign-q2"]}
                      />
                    </SidebarProMenuItem>

                    <SidebarProMenuItem
                      id="forms"
                      label="Forms"
                      icon={<File className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                      path={["reports", "forms"]}
                      nestedMode="collapsible"
                    >
                      <SidebarProMenuItem
                        id="feedback-form"
                        label="Feedback Form"
                        icon={<File className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                        path={["reports", "forms", "feedback-form"]}
                      />
                      <SidebarProMenuItem
                        id="survey-form"
                        label="Survey Form"
                        icon={<File className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                        path={["reports", "forms", "survey-form"]}
                      />
                      <SidebarProMenuItem
                        id="contact-form"
                        label="Contact Form"
                        icon={<File className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                        path={["reports", "forms", "contact-form"]}
                      />
                    </SidebarProMenuItem>

                    <SidebarProMenuItem
                      id="history"
                      label="History"
                      icon={<Database className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                      path={["reports", "history"]}
                    />
                  </SidebarProMenuItem>

                  {/* Team with collapsible mode */}
                  <SidebarProMenuItem
                    id="team"
                    label="Team"
                    icon={<Users className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                    path={["team"]}
                    nestedMode="collapsible"
                    isShowLabel={isShowLabel && layout === "compact"}
                  >
                    <SidebarProMenuItem
                      id="members"
                      label="Members"
                      icon={<Users className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                      path={["team", "members"]}
                    />
                    <SidebarProMenuItem
                      id="permissions"
                      label="Permissions"
                      icon={<Cog className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                      path={["team", "permissions"]}
                      nestedMode="collapsible"
                    >
                      <SidebarProMenuItem
                        id="admin-perms"
                        label="Admin"
                        icon={<Cog className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                        path={["team", "permissions", "admin-perms"]}
                      />
                    </SidebarProMenuItem>
                  </SidebarProMenuItem>
                </SidebarProMenu>
              </SidebarProGroup>

            </SidebarProContent>
            <SidebarProFooter className={cn("border-0 pb-0.5", layout==='compact'&& "pb-2.5")}>
              <NavUser07
                layout={layout}
                size={isMobile || layout === "compact" ? "sm" : "lg"}
                user={dataSidebar07.user}
                avatarClassname={isMobile || layout === "compact" ? "h-8 w-8 rounded-lg" : "h-8 w-8 rounded-lg"}
              />
            </SidebarProFooter>
          </SidebarProColumn>

        </SidebarPro>

        <main className="flex-1 px-6 py-5 bg-background overflow-auto">
          <SidebarTrigger className="hover:bg-accent-alt" onClick={(e) => {
            setLayout(layout === "compact" ? "expanded" : "compact")
            setInteractionMode(layout === "compact" ? "click" : "hover")
            setNestedMode(layout === "compact" ? "columns" : "collapsible")
          }} />

        </main>
      </div>
    )
  }
}

export const CompactWithLabelsAndHover: Story = {
  parameters: {
    docs: {
      description: {
        story: 'Narrow sidebar (64px) that expands on hover to show nested items. Uses collapsible nested mode for space efficiency. Ideal for space-constrained interfaces with quick access to nested navigation. Desktop-optimized with fast hover interactions.'
      }
    }
  },
  decorators: [
    (Story) => (
      <SidebarProvider defaultOpen={false}>
        <Story />
      </SidebarProvider>
    ),
  ],
  render: () => {
    const [selectedVersion, setSelectedVersion] = useState(data.versions[0])
    const { toggleSidebar, state, isMobile } = useSidebar()
    const [selectedItem, setSelectedItem] = useState<SidebarProMenuItemData | null>(null);
    const [interactionMode, setInteractionMode] = useState<"hover" | "click">("hover");

    // Derive layout from sidebar state
    const layout = state === "collapsed" ? "compact" : "expanded";

    const handleItemClick = (item: SidebarProMenuItemData) => {
      setSelectedItem(item);
    };
    return (
      <div className="flex h-screen w-full overflow-hidden">
        <SidebarPro
          layout={layout}
          interactionMode={interactionMode}
          nestedMode={"collapsible"}
          position={"fixed"}
          onItemClick={handleItemClick}
          logoIcon={<Home className="w-5 h-5 text-primary" />}
          logoTitle="Company"
          logoSubtitle="Enterprise"
          compactSidebarWidth={72}
        >
          <SidebarProColumn level={0}>
            <SidebarProHeader className={cn(isMobile && "p-2")}>
              <VersionSwitcher layout={layout} versions={data.versions} defaultVersion={selectedVersion} />
              <SidebarProHeaderSearch inputClassName="bg-[var(--custom-background-input-30)] border-border " isShowSearchText={layout === "compact"} placeholder="Search here" />
            </SidebarProHeader>
            <SidebarProContent >
              <SidebarProGroup className="px-2 py-0 ">
                <SidebarProGroupLabel >Platform</SidebarProGroupLabel>
                <SidebarProMenu className="gap-1">
                  {/* Playground */}
                  <SidebarProMenuItem
                    id="playground"
                    label="Playground"
                    icon={<CodeIcon strokeWidth={2} className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                    path={["playground"]}
                    isShowLabel={layout === "compact"}
                    labelClassname="text-md text-sidebar-foreground"
                    nestedMode="collapsible"
                  >
                    <SidebarProMenuItem
                      id="history"
                      label="History"
                      path={["playground", "history"]}
                      isShowLabel={layout === "compact"}
                      labelClassname="text-md text-sidebar-foreground"
                    />
                    <SidebarProMenuItem
                      id="starred"
                      label="Starred"
                      path={["playground", "starred"]}
                      isShowLabel={layout === "compact"}
                      labelClassname="text-md text-sidebar-foreground"
                    />
                    <SidebarProMenuItem
                      id="settings"
                      label="Settings"
                      path={["playground", "settings"]}
                      isShowLabel={layout === "compact"}
                      labelClassname="text-md text-sidebar-foreground"
                      nestedMode="collapsible"
                    >
                      <SidebarProMenuItem
                        id="notifications"
                        label="Notifications"
                        path={["playground", "settings", "notifications"]}
                        isShowLabel={layout === "compact"}
                        labelClassname="text-md text-sidebar-foreground"
                      />
                      <SidebarProMenuItem
                        id="profile"
                        label="Profile"
                        path={["playground", "settings", "profile"]}
                        isShowLabel={layout === "compact"}
                        labelClassname="text-md text-sidebar-foreground"
                      />
                      <SidebarProMenuItem
                        id="app-settings"
                        label="App Settings"
                        path={["playground", "settings", "app-settings"]}
                        isShowLabel={layout === "compact"}
                        labelClassname="text-md text-sidebar-foreground"
                      />
                    </SidebarProMenuItem>
                  </SidebarProMenuItem>

                  {/* Documents with nested items */}
                  <SidebarProMenuItem
                    id="documents"
                    label="Documents"
                    icon={<FileText className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                    path={["documents"]}
                    isShowLabel={layout === "compact"}
                    isHeading
                  >
                    <SidebarProMenuItem
                      id="projects"
                      label="Projects"
                      icon={<FolderOpen className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                      path={["documents", "projects"]}

                    >
                      <SidebarProMenuItem
                        id="project-1"
                        label="Project Alpha"
                        icon={<File className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                        path={["documents", "projects", "project-1"]}
                      // isHeading
                      />
                      <SidebarProMenuItem
                        id="project-2"
                        label="Project Beta"
                        icon={<File className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                        path={["documents", "projects", "project-2"]}
                      // isHeading
                      />
                    </SidebarProMenuItem>

                    <SidebarProMenuItem
                      id="templates"
                      label="Templates"
                      icon={<File className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                      path={["documents", "templates"]}
                      nestedMode="collapsible"
                    >
                      <SidebarProMenuItem
                        id="template-1"
                        label="Report Template"
                        icon={<File className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                        path={["documents", "templates", "template-1"]}
                      />
                      <SidebarProMenuItem
                        id="template-2"
                        label="Invoice Template"
                        icon={<File className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                        path={["documents", "templates", "template-2"]}
                      />
                      <SidebarProMenuItem
                        id="template-3"
                        label="Proposal Template"
                        icon={<File className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                        path={["documents", "templates", "template-3"]}
                      />
                    </SidebarProMenuItem>

                    <SidebarProMenuItem
                      id="archive"
                      label="Archive"
                      icon={<Database className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                      path={["documents", "archive"]}
                    />
                  </SidebarProMenuItem>

                  {/* Users with collapsible mode */}
                  <SidebarProMenuItem
                    id="users"
                    label="Users"
                    icon={<Users className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                    path={["users"]}
                    nestedMode="collapsible"
                    isShowLabel={layout === "compact"}
                  >
                    <SidebarProMenuItem
                      id="all-users"
                      label="All Users"
                      icon={<Users className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                      path={["users", "all-users"]}
                    />
                    <SidebarProMenuItem
                      id="roles"
                      label="Roles"
                      icon={<Cog className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                      path={["users", "roles"]}
                      nestedMode="collapsible"
                    >
                      <SidebarProMenuItem
                        id="admin-perms"
                        label="Admin"
                        icon={<Cog className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                        path={["users", "roles", "admin-perms"]}
                      />
                    </SidebarProMenuItem>
                  </SidebarProMenuItem>

                  {/* Analytics */}
                  <SidebarProMenuItem
                    id="analytics"
                    label="Analytics"
                    icon={<BarChart className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                    path={["analytics"]}
                    isShowLabel={layout === "compact"}
                  />

                  {/* Settings with collapsible mode */}
                  <SidebarProMenuItem
                    id="settings"
                    label="Settings"
                    icon={<Settings className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                    path={["settings"]}
                    nestedMode="collapsible"
                    isShowLabel={layout === "compact"}
                  >
                    <SidebarProMenuItem
                      id="general"
                      label="General"
                      icon={<Cog className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                      path={["settings", "general"]}
                    />
                    <SidebarProMenuItem
                      id="security"
                      label="Security"
                      icon={<Cog className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                      path={["settings", "security"]}
                    />
                  </SidebarProMenuItem>
                </SidebarProMenu>
              </SidebarProGroup>
            </SidebarProContent>
            <SidebarProFooter className={cn("border-0 pb-0.5", layout==='compact'&& "pb-2.5")}>
              <NavBottom07 className="p-0" isMobile={isMobile} layout={layout} isShowLabel={layout === "compact"} />
              <NavUser07
                layout={layout}
                size={layout === "compact" ? "sm" : "lg"}
                user={dataSidebar07.user}
                avatarClassname={layout === "compact" ? "h-8 w-8 rounded-lg" : "h-8 w-8 rounded-lg"}
              />
            </SidebarProFooter>
          </SidebarProColumn>

        </SidebarPro>

        <main className="flex-1 px-6 py-5 bg-background overflow-auto">


        </main>
      </div>
    )
  }
}

export const CompactWithClickMode: Story = {
  parameters: {
    docs: {
      description: {
        story: 'Narrow sidebar (64px) that expands on click to show nested items. Fixed positioning with pin button to keep sidebar expanded. Best for mobile or tablet interfaces where hover is not available. More deliberate interaction pattern.'
      }
    }
  },
  decorators: [
    (Story) => (
      <SidebarProvider defaultOpen={false}>
        <Story />
      </SidebarProvider>
    ),
  ],
  render: () => {
    const [selectedVersion, setSelectedVersion] = useState(data.versions[0])
    const { toggleSidebar, state } = useSidebar()
    const [selectedItem, setSelectedItem] = useState<SidebarProMenuItemData | null>(null);
    const [interactionMode, setInteractionMode] = useState<"hover" | "click">("click");

    // Derive layout from sidebar state
    const layout = state === "collapsed" ? "compact" : "expanded";

    const handleItemClick = (item: SidebarProMenuItemData) => {
      setSelectedItem(item);
    };
    return (
      <div className="flex h-screen w-full overflow-hidden">
        <SidebarPro
          layout={layout}
          interactionMode={interactionMode}
          nestedMode={"collapsible"}
          position={"fixed"}
          onItemClick={handleItemClick}
          logoIcon={<Home className="w-5 h-5 text-primary" />}
          logoTitle="Company"
          logoSubtitle="Enterprise"
          compactSidebarWidth={52}
        >
          <SidebarProColumn level={0}>
            <SidebarProHeader className="pb-0 gap-0">
              <VersionSwitcher1 layout={layout} versions={data.versions} defaultVersion={selectedVersion} />
              <SidebarProHeaderSearch inputClassName="bg-[var(--custom-background-input-30)] border-border " placeholder="Search here" />
            </SidebarProHeader>
            <SidebarProContent className="border-t-0 mt-3">
              <SidebarProGroup className="px-2 py-0">
                <SidebarProGroupLabel >Platform</SidebarProGroupLabel>
                <SidebarProMenu className="gap-1">
                  {/* Home */}
                  <SidebarProMenuItem
                    id="home"
                    label="Home"
                    icon={<Home strokeWidth={2.5} className="w-4 h-4" />}
                    path={["home"]}
                    labelClassname="text-md text-sidebar-foreground"
                  />

                  {/* Documents with nested items */}
                  <SidebarProMenuItem
                    id="documents"
                    label="Documents"
                    icon={<FileText strokeWidth={2.5} className="w-4 h-4" />}
                    path={["documents"]}

                    isHeading
                  >
                    <SidebarProMenuItem
                      id="projects"
                      label="Projects"
                      icon={<FolderOpen strokeWidth={2.5} className="w-4 h-4" />}
                      path={["documents", "projects"]}

                    >
                      <SidebarProMenuItem
                        id="project-1"
                        label="Project Alpha"
                        icon={<File strokeWidth={2.5} className="w-4 h-4" />}
                        path={["documents", "projects", "project-1"]}
                        isHeading
                      />
                      <SidebarProMenuItem
                        id="project-2"
                        label="Project Beta"
                        icon={<File strokeWidth={2.5} className="w-4 h-4" />}
                        path={["documents", "projects", "project-2"]}
                        isHeading
                      />
                    </SidebarProMenuItem>

                    <SidebarProMenuItem
                      id="templates"
                      label="Templates"
                      icon={<File strokeWidth={2.5} className="w-4 h-4" />}
                      path={["documents", "templates"]}
                      nestedMode="collapsible"
                    >
                      <SidebarProMenuItem
                        id="template-1"
                        label="Report Template"
                        icon={<File strokeWidth={2.5} className="w-4 h-4" />}
                        path={["documents", "templates", "template-1"]}
                      />
                      <SidebarProMenuItem
                        id="template-2"
                        label="Invoice Template"
                        icon={<File strokeWidth={2.5} className="w-4 h-4" />}
                        path={["documents", "templates", "template-2"]}
                      />
                      <SidebarProMenuItem
                        id="template-3"
                        label="Proposal Template"
                        icon={<File strokeWidth={2.5} className="w-4 h-4" />}
                        path={["documents", "templates", "template-3"]}
                      />
                    </SidebarProMenuItem>

                    <SidebarProMenuItem
                      id="archive"
                      label="Archive"
                      icon={<Database strokeWidth={2.5} className="w-4 h-4" />}
                      path={["documents", "archive"]}
                    />
                  </SidebarProMenuItem>

                  {/* Users with collapsible mode */}
                  <SidebarProMenuItem
                    id="users"
                    label="Users"
                    icon={<Users strokeWidth={2.5} className="w-4 h-4" />}
                    path={["users"]}
                    nestedMode="collapsible"

                  >
                    <SidebarProMenuItem
                      id="all-users"
                      label="All Users"
                      icon={<Users strokeWidth={2.5} className="w-4 h-4" />}
                      path={["users", "all-users"]}
                    />
                    <SidebarProMenuItem
                      id="roles"
                      label="Roles"
                      icon={<Cog strokeWidth={2.5} className="w-4 h-4" />}
                      path={["users", "roles"]}
                      nestedMode="collapsible"
                    >
                      <SidebarProMenuItem
                        id="roles1"
                        label="Roles1"
                        icon={<Cog strokeWidth={2.5} className="w-4 h-4" />}
                        path={["users", "roles", 'roles1']}
                      />
                    </SidebarProMenuItem>
                  </SidebarProMenuItem>

                  {/* Analytics */}
                  <SidebarProMenuItem
                    id="analytics"
                    label="Analytics"
                    icon={<BarChart strokeWidth={2.5} className="w-4 h-4" />}
                    path={["analytics"]}

                  />

                  {/* Settings with collapsible mode */}
                  <SidebarProMenuItem
                    id="settings"
                    label="Settings"
                    icon={<Settings strokeWidth={2.5} className="w-4 h-4" />}
                    path={["settings"]}
                    nestedMode="collapsible"

                  >
                    <SidebarProMenuItem
                      id="general"
                      label="General"
                      icon={<Cog strokeWidth={2.5} className="w-4 h-4" />}
                      path={["settings", "general"]}
                    />
                    <SidebarProMenuItem
                      id="security"
                      label="Security"
                      icon={<Cog strokeWidth={2.5} className="w-4 h-4" />}
                      path={["settings", "security"]}
                    />
                  </SidebarProMenuItem>
                </SidebarProMenu>
              </SidebarProGroup>
            </SidebarProContent>
            <NavBottom07   />
            <SidebarProFooter className={cn("border-0 pb-0.5", layout==='compact'&& "pb-2.5")}>
              <NavUser07 avatarClassname="h-8 w-8 rounded-lg" size="sm" user={dataSidebar07.user} />
            </SidebarProFooter>
          </SidebarProColumn>

        </SidebarPro>

        <main className="flex-1 px-6 py-5 bg-background overflow-auto">
          {/* <SidebarTrigger onClick={(e) => {
            setLayout(layout === "compact" ? "expanded" : "compact")
          }} /> */}

        </main>
      </div>
    )
  }
}

export const CompactWithLabelsAndClick: Story = {
  parameters: {
    docs: {
      description: {
        story: 'Compact sidebar showing both icons and labels with click interaction. Absolute positioning for flexible layout integration. Mobile-friendly compact navigation with full context. All items display labels for better usability on touch devices.'
      }
    }
  },
  decorators: [
    (Story) => (
      <SidebarProvider defaultOpen={false}>
        <Story />
      </SidebarProvider>
    ),
  ],
  render: () => {
    const [selectedVersion, setSelectedVersion] = useState(data.versions[0])
    const { toggleSidebar, state, isMobile } = useSidebar()
    const [selectedItem, setSelectedItem] = useState<SidebarProMenuItemData | null>(null);
    const [interactionMode, setInteractionMode] = useState<"hover" | "click">("click");

    // Derive layout from sidebar state
    const layout = state === "collapsed" ? "compact" : "expanded";

    const handleItemClick = (item: SidebarProMenuItemData) => {
      setSelectedItem(item);
    };
    return (
      <div className="flex h-screen w-full overflow-hidden">

        <SidebarPro
          layout={layout}
          interactionMode={interactionMode}
          nestedMode={"collapsible"}
          position={"absolute"}
          onItemClick={handleItemClick}
          logoIcon={<Home className="w-5 h-5 text-primary" />}
          logoTitle="Company"
          logoSubtitle="Enterprise"
          compactSidebarWidth={72}
        >
          <SidebarProColumn level={0}>
            <SidebarProHeader className={cn(isMobile && "p-2")}>
              <VersionSwitcher layout={layout} versions={data.versions} defaultVersion={selectedVersion} />
              <SidebarProHeaderSearch inputClassName="bg-[var(--custom-background-input-30)] border-border " isShowSearchText={layout === "compact"} placeholder="Search here" />
            </SidebarProHeader>
            <SidebarProContent >
              <SidebarProGroup className="px-2 py-0 ">
                <SidebarProGroupLabel >Platform</SidebarProGroupLabel>
                <SidebarProMenu className="gap-1">
                  {/* Playground */}
                  <SidebarProMenuItem
                    id="playground"
                    label="Playground"
                    icon={<CodeIcon strokeWidth={2} className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                    path={["playground"]}
                    isShowLabel={layout === "compact"}
                    labelClassname="text-md text-sidebar-foreground"
                    nestedMode="collapsible"
                  >
                    <SidebarProMenuItem
                      id="history"
                      label="History"
                      path={["playground", "history"]}
                      isShowLabel={layout === "compact"}
                      labelClassname="text-md text-sidebar-foreground"
                    />
                    <SidebarProMenuItem
                      id="starred"
                      label="Starred"
                      path={["playground", "starred"]}
                      isShowLabel={layout === "compact"}
                      labelClassname="text-md text-sidebar-foreground"
                    />
                    <SidebarProMenuItem
                      id="settings"
                      label="Settings"
                      path={["playground", "settings"]}
                      isShowLabel={layout === "compact"}
                      labelClassname="text-md text-sidebar-foreground"
                      nestedMode="collapsible"
                    >
                      <SidebarProMenuItem
                        id="notifications"
                        label="Notifications"
                        path={["playground", "settings", "notifications"]}
                        isShowLabel={layout === "compact"}
                        labelClassname="text-md text-sidebar-foreground"
                      />
                      <SidebarProMenuItem
                        id="profile"
                        label="Profile"
                        path={["playground", "settings", "profile"]}
                        isShowLabel={layout === "compact"}
                        labelClassname="text-md text-sidebar-foreground"
                      />
                      <SidebarProMenuItem
                        id="app-settings"
                        label="App Settings"
                        path={["playground", "settings", "app-settings"]}
                        isShowLabel={layout === "compact"}
                        labelClassname="text-md text-sidebar-foreground"
                      />
                    </SidebarProMenuItem>
                  </SidebarProMenuItem>

                  {/* Documents with nested items */}
                  <SidebarProMenuItem
                    id="documents"
                    label="Documents"
                    icon={<FileText className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                    path={["documents"]}
                    isShowLabel={layout === "compact"}
                    isHeading
                  >
                    <SidebarProMenuItem
                      id="projects"
                      label="Projects"
                      icon={<FolderOpen className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                      path={["documents", "projects"]}

                    >
                      <SidebarProMenuItem
                        id="project-1"
                        label="Project Alpha"
                        icon={<File className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                        path={["documents", "projects", "project-1"]}
                      // isHeading
                      />
                      <SidebarProMenuItem
                        id="project-2"
                        label="Project Beta"
                        icon={<File className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                        path={["documents", "projects", "project-2"]}
                      // isHeading
                      />
                    </SidebarProMenuItem>

                    <SidebarProMenuItem
                      id="templates"
                      label="Templates"
                      icon={<File className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                      path={["documents", "templates"]}
                      nestedMode="collapsible"
                    >
                      <SidebarProMenuItem
                        id="template-1"
                        label="Report Template"
                        icon={<File className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                        path={["documents", "templates", "template-1"]}
                      />
                      <SidebarProMenuItem
                        id="template-2"
                        label="Invoice Template"
                        icon={<File className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                        path={["documents", "templates", "template-2"]}
                      />
                      <SidebarProMenuItem
                        id="template-3"
                        label="Proposal Template"
                        icon={<File className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                        path={["documents", "templates", "template-3"]}
                      />
                    </SidebarProMenuItem>

                    <SidebarProMenuItem
                      id="archive"
                      label="Archive"
                      icon={<Database className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                      path={["documents", "archive"]}
                    />
                  </SidebarProMenuItem>

                  {/* Users with collapsible mode */}
                  <SidebarProMenuItem
                    id="users"
                    label="Users"
                    icon={<Users className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                    path={["users"]}
                    nestedMode="collapsible"
                    isShowLabel={layout === "compact"}
                  >
                    <SidebarProMenuItem
                      id="all-users"
                      label="All Users"
                      icon={<Users className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                      path={["users", "all-users"]}
                    />
                    <SidebarProMenuItem
                      id="roles"
                      label="Roles"
                      icon={<Cog className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                      path={["users", "roles"]}
                      nestedMode="collapsible"
                    >
                      <SidebarProMenuItem
                        id="admin-perms"
                        label="Admin"
                        icon={<Cog className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                        path={["users", "roles", "admin-perms"]}
                      />
                    </SidebarProMenuItem>
                  </SidebarProMenuItem>

                  {/* Analytics */}
                  <SidebarProMenuItem
                    id="analytics"
                    label="Analytics"
                    icon={<BarChart className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                    path={["analytics"]}
                    isShowLabel={layout === "compact"}
                  />

                  {/* Settings with collapsible mode */}
                  <SidebarProMenuItem
                    id="settings"
                    label="Settings"
                    icon={<Settings className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                    path={["settings"]}
                    nestedMode="collapsible"
                    isShowLabel={layout === "compact"}
                  >
                    <SidebarProMenuItem
                      id="general"
                      label="General"
                      icon={<Cog className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                      path={["settings", "general"]}
                    />
                    <SidebarProMenuItem
                      id="security"
                      label="Security"
                      icon={<Cog className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
                      path={["settings", "security"]}
                    />
                  </SidebarProMenuItem>
                </SidebarProMenu>
              </SidebarProGroup>
            </SidebarProContent>
            <SidebarProFooter className={cn("border-0 pb-0.5", layout==='compact'&& "pb-2.5")}>
              <NavBottom07 isMobile={isMobile} className="p-0" layout={layout} isShowLabel={layout === "compact"} />
              <NavUser07
                layout={layout}
                size={layout === "compact" ? "sm" : "lg"}
                user={dataSidebar07.user}
                avatarClassname={layout === "compact" ? "h-8 w-8 rounded-lg" : "h-8 w-8 rounded-lg"}
              />
            </SidebarProFooter>
          </SidebarProColumn>

        </SidebarPro>

        <main className="flex-1 px-6 py-5 bg-background overflow-auto">
          {/* <SidebarTrigger onClick={(e) => {
            setLayout(layout === "compact" ? "expanded" : "compact")
          }} /> */}

        </main>
      </div>
    )
  }
}

export const CompactWithHoverMode: Story = {
  parameters: {
    docs: {
      description: {
        story: 'Compact sidebar showing both icons and labels with hover interaction. All items have `isShowLabel={true}` for better discoverability while maintaining compact width. Fixed positioning for persistent navigation.'
      }
    }
  },
  decorators: [
    (Story) => (
      <SidebarProvider defaultOpen={false}>
        <Story />
      </SidebarProvider>
    ),
  ],
  render: () => {
    const [selectedVersion, setSelectedVersion] = useState(data.versions[0])
    const { toggleSidebar, state } = useSidebar()
    const [selectedItem, setSelectedItem] = useState<SidebarProMenuItemData | null>(null);
    const [interactionMode, setInteractionMode] = useState<"hover" | "click">("hover");

    // Derive layout from sidebar state
    const layout = state === "collapsed" ? "compact" : "expanded";

    const handleItemClick = (item: SidebarProMenuItemData) => {
      setSelectedItem(item);
    };
    return (
      <div className="flex h-screen w-full overflow-hidden">
        <SidebarPro
          layout={layout}
          interactionMode={interactionMode}
          nestedMode={"collapsible"}
          position={"fixed"}
          onItemClick={handleItemClick}
          logoIcon={<Home className="w-5 h-5 text-primary" />}
          logoTitle="Company"
          logoSubtitle="Enterprise"
          compactSidebarWidth={52}
        >
          <SidebarProColumn level={0}>
            <SidebarProHeader className="pb-0 gap-0">
              <VersionSwitcher1 layout={layout} versions={data.versions} defaultVersion={selectedVersion} />
              <SidebarProHeaderSearch inputClassName="bg-[var(--custom-background-input-30)] border-border " placeholder="Search here" />
            </SidebarProHeader>
            <SidebarProContent className="border-t-0 mt-3">
              <SidebarProGroup className="px-2 py-0">
                <SidebarProGroupLabel >Platform</SidebarProGroupLabel>
                <SidebarProMenu className="gap-1">
                  {/* Home */}
                  <SidebarProMenuItem
                    id="home"
                    label="Home"
                    icon={<Home strokeWidth={2.5} className="w-4 h-4" />}
                    path={["home"]}
                    labelClassname="text-md text-sidebar-foreground"
                  />

                  {/* Documents with nested items */}
                  <SidebarProMenuItem
                    id="documents"
                    label="Documents"
                    icon={<FileText strokeWidth={2.5} className="w-4 h-4" />}
                    path={["documents"]}

                    isHeading
                  >
                    <SidebarProMenuItem
                      id="projects"
                      label="Projects"
                      icon={<FolderOpen strokeWidth={2.5} className="w-4 h-4" />}
                      path={["documents", "projects"]}

                    >
                      <SidebarProMenuItem
                        id="project-1"
                        label="Project Alpha"
                        icon={<File strokeWidth={2.5} className="w-4 h-4" />}
                        path={["documents", "projects", "project-1"]}
                        isHeading
                      />
                      <SidebarProMenuItem
                        id="project-2"
                        label="Project Beta"
                        icon={<File strokeWidth={2.5} className="w-4 h-4" />}
                        path={["documents", "projects", "project-2"]}
                        isHeading
                      />
                    </SidebarProMenuItem>

                    <SidebarProMenuItem
                      id="templates"
                      label="Templates"
                      icon={<File strokeWidth={2.5} className="w-4 h-4" />}
                      path={["documents", "templates"]}
                      nestedMode="collapsible"
                    >
                      <SidebarProMenuItem
                        id="template-1"
                        label="Report Template"
                        icon={<File strokeWidth={2.5} className="w-4 h-4" />}
                        path={["documents", "templates", "template-1"]}
                      />
                      <SidebarProMenuItem
                        id="template-2"
                        label="Invoice Template"
                        icon={<File strokeWidth={2.5} className="w-4 h-4" />}
                        path={["documents", "templates", "template-2"]}
                      />
                      <SidebarProMenuItem
                        id="template-3"
                        label="Proposal Template"
                        icon={<File strokeWidth={2.5} className="w-4 h-4" />}
                        path={["documents", "templates", "template-3"]}
                      />
                    </SidebarProMenuItem>

                    <SidebarProMenuItem
                      id="archive"
                      label="Archive"
                      icon={<Database strokeWidth={2.5} className="w-4 h-4" />}
                      path={["documents", "archive"]}
                    />
                  </SidebarProMenuItem>

                  {/* Users with collapsible mode */}
                  <SidebarProMenuItem
                    id="users"
                    label="Users"
                    icon={<Users strokeWidth={2.5} className="w-4 h-4" />}
                    path={["users"]}
                    nestedMode="collapsible"

                  >
                    <SidebarProMenuItem
                      id="all-users"
                      label="All Users"
                      icon={<Users strokeWidth={2.5} className="w-4 h-4" />}
                      path={["users", "all-users"]}
                    />
                    <SidebarProMenuItem
                      id="roles"
                      label="Roles"
                      icon={<Cog strokeWidth={2.5} className="w-4 h-4" />}
                      path={["users", "roles"]}
                      nestedMode="collapsible"
                    >
                      <SidebarProMenuItem
                        id="roles1"
                        label="Roles1"
                        icon={<Cog strokeWidth={2.5} className="w-4 h-4" />}
                        path={["users", "roles", 'roles1']}
                      />
                    </SidebarProMenuItem>
                  </SidebarProMenuItem>

                  {/* Analytics */}
                  <SidebarProMenuItem
                    id="analytics"
                    label="Analytics"
                    icon={<BarChart strokeWidth={2.5} className="w-4 h-4" />}
                    path={["analytics"]}

                  />

                  {/* Settings with collapsible mode */}
                  <SidebarProMenuItem
                    id="settings"
                    label="Settings"
                    icon={<Settings strokeWidth={2.5} className="w-4 h-4" />}
                    path={["settings"]}
                    nestedMode="collapsible"

                  >
                    <SidebarProMenuItem
                      id="general"
                      label="General"
                      icon={<Cog strokeWidth={2.5} className="w-4 h-4" />}
                      path={["settings", "general"]}
                    />
                    <SidebarProMenuItem
                      id="security"
                      label="Security"
                      icon={<Cog strokeWidth={2.5} className="w-4 h-4" />}
                      path={["settings", "security"]}
                    />
                  </SidebarProMenuItem>
                </SidebarProMenu>
              </SidebarProGroup>
            </SidebarProContent>
            <NavBottom07 />
            <SidebarProFooter className={cn("border-0 pb-0.5", layout==='compact'&& "pb-2.5")}>
              <NavUser07 avatarClassname="h-8 w-8 rounded-lg" size="sm" user={dataSidebar07.user} />
            </SidebarProFooter>
          </SidebarProColumn>

        </SidebarPro>

        <main className="flex-1 px-6 py-5 bg-background overflow-auto">
          {/* <SidebarTrigger onClick={(e) => {
            setLayout(layout === "compact" ? "expanded" : "compact")
          }} /> */}

        </main>
      </div>
    )
  }
}

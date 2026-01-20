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
import {
  SidebarProvider, SidebarTrigger, SidebarMenu, SidebarMenuItem, SidebarMenuButton, useSidebar, Avatar, AvatarFallback, AvatarImage,
  DropdownMenu, DropdownMenuContent, DropdownMenuTrigger, DropdownMenuItem, DropdownMenuLabel, DropdownMenuGroup, DropdownMenuSeparator, useIsMobile, Tabs, TabsList, TabsTrigger, TabsContent
} from '@c4/reactui';
import {
  Home, FileText, Settings, Users, BarChart, FolderOpen, File, Cog, Database, ChevronsUpDownIcon, Check,
  Sparkles, LogOut, Bell, CreditCard, BadgeCheck, Search,
  CodeIcon,
  FrameIcon,
  ChartPieIcon,
  ChevronsUpDown,
  SunDim,
  MoonIcon,
  ComputerIcon
} from "@c4/shad-icons";
import { cn } from '@c4/reactui/lib/utils';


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
  // argTypes: {
  //   layout: {
  //     control: 'radio',
  //     options: ['compact', 'expanded'],
  //     description: 'Controls the sidebar width',
  //     table: {
  //       type: { summary: '"compact" | "expanded"' },
  //       defaultValue: { summary: 'expanded' }
  //     }
  //   },
  //   interactionMode: {
  //     control: 'radio',
  //     options: ['hover', 'click'],
  //     description: 'How the sidebar expands when in compact mode',
  //     table: {
  //       type: { summary: '"hover" | "click"' },
  //       defaultValue: { summary: 'click' }
  //     }
  //   },
  //   nestedInteractionMode: {
  //     control: 'radio',
  //     options: ['hover', 'click'],
  //     description: 'How nested menu items expand (independent from sidebar expansion)',
  //     table: {
  //       type: { summary: '"hover" | "click"' },
  //       defaultValue: { summary: 'click' }
  //     }
  //   },
  //   nestedMode: {
  //     control: 'radio',
  //     options: ['columns', 'collapsible'],
  //     description: 'Display mode for nested items',
  //     table: {
  //       type: { summary: '"columns" | "collapsible"' },
  //       defaultValue: { summary: 'columns' }
  //     }
  //   },
  //   position: {
  //     control: 'radio',
  //     options: ['fixed', 'absolute', 'static'],
  //     description: 'CSS positioning strategy',
  //     table: {
  //       type: { summary: '"fixed" | "absolute" | "static"' },
  //       defaultValue: { summary: 'static' }
  //     }
  //   }
  // }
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
    <SidebarProMenu className={cn("py-2", (layout === "expanded" || temporarilyExpanded) && "py-2", layout === "compact" && !temporarilyExpanded && "py-1")}>
      <SidebarMenuItem>
        <div className="flex items-center justify-between w-full">
          <div className="w-full">
            {/* Logo with Label and Description */}
            <div className="flex items-center gap-2">
              <div className="">
                <Logo isDark={isDarkTheme} />
              </div>
              {(layout === "expanded" || temporarilyExpanded) &&
                <div className="">
                  <h2 className="text-sm font-medium text-sidebar-foreground">i2c Inc</h2>
                  <p className="text-xs font-light text-sidebar-foreground">Enterprise</p>
                </div>
              }
            </div>
          </div>
          <div className={cn("flex justify-end items-center gap-1.5 w-full", (layout !== "expanded" && !temporarilyExpanded) && "w-0")}>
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
                  side={"bottom"}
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
    <SidebarProMenu className={className}>
      <SidebarProMenuItem
        id="settings-2"
        label="Settings"
        icon={<FrameIcon strokeWidth={2} className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-4 w-4", isMobile && layout === "compact" && "h-4 w-4")} />}
        path={["settings-2"]}

      />
      <SidebarProMenuItem
        id="get-help-2"
        label="Get Help"
        icon={<ChartPieIcon strokeWidth={2} className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-4 w-4", isMobile && layout === "compact" && "h-4 w-4")} />}
        path={["get-help-2"]}

      />
    </SidebarProMenu>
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
}: {
  user: typeof dataSidebar07.user;
  layout?: "compact" | "expanded";
  avatarClassname?: string;
}) {
  const { temporarilyExpanded, togglePin, setTemporarilyExpanded, isPinnedExplicitly, interactionMode, nestedMode, isPinned, effectiveLayout } = useSidebarPro()
  const [selectedTheme, setSelectedTheme] = useState("profile");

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
    <SidebarMenu className="py-2.5">
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild className={cn(layout === "compact" && !temporarilyExpanded && "pl-0")}>
            <SidebarMenuButton
              size="lg"
              className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
            >
              <Avatar className="h-8 w-8 rounded-lg">
                <AvatarImage src={user.avatar} alt={user.name} />
                <AvatarFallback className="rounded-lg">CN</AvatarFallback>
              </Avatar>
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-semibold">{user.name}</span>
                <span className="truncate text-xs">{user.email}</span>
              </div>
              <ChevronsUpDown className="ml-auto size-4" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className="w-[--radix-dropdown-menu-trigger-width] min-w-56 rounded-lg"
            side={isMobile ? "bottom" : "right"}
            align="end"
            sideOffset={4}
          >
            <DropdownMenuLabel className="p-0 font-normal">
              <div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
                <Avatar className="h-8 w-8 rounded-lg">
                  <AvatarImage src={user.avatar} alt={user.name} />
                  <AvatarFallback className="rounded-lg">CN</AvatarFallback>
                </Avatar>
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate font-semibold">{user.name}</span>
                  <span className="truncate text-xs">{user.email}</span>
                </div>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuLabel className="flex justify-between" onSelect={(e) => e.preventDefault()}>
              Theme
              <Tabs value={selectedTheme} onValueChange={setSelectedTheme} className="">
                <TabsList className="grid grid-cols-3 bg-accent-alt rounded-2xl p-1 h-7">
                  <TabsTrigger value="profile" className="border-0  py-1 px-2 text-foreground dark:text-foreground data-[state=active]:text-foreground dark:data-[state=active]:text-foreground dark:data-[state=active]:bg-background rounded-xl"><SunDim className="w-3! h-3!" /></TabsTrigger>
                  <TabsTrigger value="settings" className="border-0  py-1 px-2 text-foreground dark:text-foreground data-[state=active]:text-foreground dark:data-[state=active]:text-foreground dark:data-[state=active]:bg-background rounded-xl"><MoonIcon className="w-3! h-3!" /></TabsTrigger>
                  <TabsTrigger value="notifications" className="border-0 py-1 px-2 text-foreground dark:text-foreground data-[state=active]:text-foreground dark:data-[state=active]:text-foreground dark:data-[state=active]:bg-background rounded-xl"><ComputerIcon className="w-3! h-3!" /></TabsTrigger>
                </TabsList>
              </Tabs>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem>
                <Sparkles />
                Upgrade to Pro
              </DropdownMenuItem>
              <DropdownMenuItem>
                <BadgeCheck />
                Account
              </DropdownMenuItem>
              <DropdownMenuItem>
                <CreditCard />
                Billing
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Bell />
                Notifications
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <LogOut />
              Log out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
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
  args: {
    layout: 'expanded',
    interactionMode: 'click',
    nestedInteractionMode: 'click',
    nestedMode: 'columns',
    position: 'static'
  },

  render: (args) => {
    const isMobile = useIsMobile();
    const [selectedVersion, setSelectedVersion] = useState(data.versions[0])

    const [selectedItem, setSelectedItem] = useState<SidebarProMenuItemData | null>(null);
    const [layout, setLayout] = useState<"compact" | "expanded">("expanded");
    const [interactionMode, setInteractionMode] = useState<"hover" | "click">("click");
    const [nestedMode, setNestedMode] = useState<"columns" | "collapsible">("columns");

    const handleItemClick = (item: SidebarProMenuItemData) => {
      setSelectedItem(item);
    };

    return (
      <div className="flex w-full overflow-hidden min-h-200">
        <SidebarPro
          layout={layout}
          interactionMode={interactionMode}
          nestedInteractionMode="click"
          nestedMode={nestedMode}
          position="static"
          onItemClick={handleItemClick}
          logoIcon={<Home className="w-5 h-5 text-primary" />}
          logoTitle="Company"
          logoSubtitle="Enterprise"
        >
          <SidebarProColumn level={0}>
            <SidebarProHeader className={cn(isMobile && "p-2")}>
              <VersionSwitcher layout={layout} versions={data.versions} defaultVersion={selectedVersion} />
            </SidebarProHeader>
            <SidebarProContent className="overflow-x-hidden pt-1">
              <SidebarProHeaderSearch inputClassName="bg-[var(--custom-background-input-30)] border-border" placeholder="Search here" />
              <SidebarProGroup className="p-0 ">
                {/* <SidebarProGroupLabel>Platform</SidebarProGroupLabel> */}
                <SidebarProMenu className="gap-1">
                  {/* Playground */}
                  <SidebarProMenuItem
                    id="playground"
                    label="Playground"
                    icon={<CodeIcon strokeWidth={2} className={cn("w-4 h-4 text-card-foreground")} />}
                    path={["playground"]}
                    labelClassname="text-md text-sidebar-foreground"
                    nestedMode="collapsible"
                  >
                    <SidebarProMenuItem
                      id="history"
                      label="History"
                      path={["playground", "history"]}
                      labelClassname="text-md text-sidebar-foreground"
                    />
                    <SidebarProMenuItem
                      id="starred"
                      label="Starred"
                      path={["playground", "starred"]}
                      labelClassname="text-md text-sidebar-foreground"
                    />
                    <SidebarProMenuItem
                      id="settings"
                      label="Settings"
                      path={["playground", "settings"]}
                      labelClassname="text-md text-sidebar-foreground"
                      nestedMode="collapsible"
                    >
                      <SidebarProMenuItem
                        id="notifications"
                        label="Notifications"
                        path={["playground", "settings", "notifications"]}
                        labelClassname="text-md text-sidebar-foreground"
                      />
                      <SidebarProMenuItem
                        id="profile"
                        label="Profile"
                        path={["playground", "settings", "profile"]}
                        labelClassname="text-md text-sidebar-foreground"
                      />
                      <SidebarProMenuItem
                        id="app-settings"
                        label="App Settings"
                        path={["playground", "settings", "app-settings"]}
                        labelClassname="text-md text-sidebar-foreground"
                      />
                    </SidebarProMenuItem>
                  </SidebarProMenuItem>

                  {/* Documents with nested items */}
                  <SidebarProMenuItem
                    id="documents"
                    label="Documents"
                    icon={<FileText className={cn("w-4 h-4 text-card-foreground")} />}
                    path={["documents"]}
                    isHeading
                    nestedMode="collapsible"
                  >
                    <SidebarProMenuItem
                      id="projects"
                      label="Projects"
                      icon={<FolderOpen className={cn("w-4 h-4 text-card-foreground")} />}
                      path={["documents", "projects"]}

                    >
                      <SidebarProMenuItem
                        id="project-1"
                        label="Project Alpha"
                        icon={<File className={cn("w-4 h-4 text-card-foreground")} />}
                        path={["documents", "projects", "project-1"]}
                      // isHeading
                      />
                      <SidebarProMenuItem
                        id="project-2"
                        label="Project Beta"
                        icon={<File className={cn("w-4 h-4 text-card-foreground")} />}
                        path={["documents", "projects", "project-2"]}
                      // isHeading
                      />
                    </SidebarProMenuItem>

                    <SidebarProMenuItem
                      id="templates"
                      label="Templates"
                      icon={<File className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-4 w-4", isMobile && layout === "compact" && "h-4 w-4")} />}
                      path={["documents", "templates"]}
                      nestedMode="collapsible"
                    >
                      <SidebarProMenuItem
                        id="template-1"
                        label="Report Template"
                        icon={<File className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-4 w-4", isMobile && layout === "compact" && "h-4 w-4")} />}
                        path={["documents", "templates", "template-1"]}
                      />
                      <SidebarProMenuItem
                        id="template-2"
                        label="Invoice Template"
                        icon={<File className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-4 w-4", isMobile && layout === "compact" && "h-4 w-4")} />}
                        path={["documents", "templates", "template-2"]}
                      />
                      <SidebarProMenuItem
                        id="template-3"
                        label="Proposal Template"
                        icon={<File className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-4 w-4", isMobile && layout === "compact" && "h-4 w-4")} />}
                        path={["documents", "templates", "template-3"]}
                      />
                    </SidebarProMenuItem>

                    <SidebarProMenuItem
                      id="archive"
                      label="Archive"
                      icon={<Database className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-4 w-4", isMobile && layout === "compact" && "h-4 w-4")} />}
                      path={["documents", "archive"]}
                    />
                  </SidebarProMenuItem>

                  {/* Users with collapsible mode */}
                  <SidebarProMenuItem
                    id="users"
                    label="Users"
                    icon={<Users className={cn("w-4 h-4 text-card-foreground")} />}
                    path={["users"]}
                    nestedMode="collapsible"

                  >
                    <SidebarProMenuItem
                      id="all-users"
                      label="All Users"
                      icon={<Users className={cn("w-4 h-4 text-card-foreground")} />}
                      path={["users", "all-users"]}
                    />
                    <SidebarProMenuItem
                      id="roles"
                      label="Roles"
                      icon={<Cog className={cn("w-4 h-4 text-card-foreground")} />}
                      path={["users", "roles"]}
                      nestedMode="collapsible"
                    >
                      <SidebarProMenuItem
                        id="admin-perms"
                        label="Admin"
                        icon={<Cog className={cn("w-4 h-4 text-card-foreground")} />}
                        path={["users", "roles", "admin-perms"]}
                      />
                    </SidebarProMenuItem>
                  </SidebarProMenuItem>

                  {/* Analytics */}
                  <SidebarProMenuItem
                    id="analytics"
                    label="Analytics"
                    icon={<BarChart className={cn("w-4 h-4 text-card-foreground")} />}
                    path={["analytics"]}

                  />

                  {/* Settings with collapsible mode */}
                  <SidebarProMenuItem
                    id="settings"
                    label="Settings"
                    icon={<Settings className={cn("w-4 h-4 text-card-foreground")} />}
                    path={["settings"]}
                    nestedMode="collapsible"

                  >
                    <SidebarProMenuItem
                      id="general"
                      label="General"
                      icon={<Cog className={cn("w-4 h-4 text-card-foreground")} />}
                      path={["settings", "general"]}
                    />
                    <SidebarProMenuItem
                      id="security"
                      label="Security"
                      icon={<Cog className={cn("w-4 h-4 text-card-foreground")} />}
                      path={["settings", "security"]}
                    />
                  </SidebarProMenuItem>
                </SidebarProMenu>
              </SidebarProGroup>
              <SidebarProGroup className="p-0 ">
                <div className={cn("mx-auto my-2 border-t border-sidebar-border w-full")}></div>
                <SidebarProMenu className="gap-1" >
                  <SidebarProMenuItem
                    id="dashboard"
                    label="Dashboard"
                    icon={<Home className={cn("w-4 h-4 text-card-foreground")} />}
                    path={["dashboard"]}
                    labelClassname="text-md text-sidebar-foreground"
                  />

                  {/* Reports with nested items */}
                  <SidebarProMenuItem
                    id="reports"
                    label="Reports"
                    icon={<FileText className={cn("w-4 h-4 text-card-foreground")} />}
                    path={["reports"]}
                    isHeading
                  >
                    <SidebarProMenuItem
                      id="campaigns"
                      label="Campaigns"
                      icon={<FolderOpen className={cn("w-4 h-4 text-card-foreground")} />}
                      path={["reports", "campaigns"]}
                      isHeading
                    >
                      <SidebarProMenuItem
                        id="campaign-q1"
                        label="Q1 Campaign"
                        icon={<File className={cn("w-4 h-4 text-card-foreground")} />}
                        path={["reports", "campaigns", "campaign-q1"]}
                      />
                      <SidebarProMenuItem
                        id="campaign-q2"
                        label="Q2 Campaign"
                        icon={<File className={cn("w-4 h-4 text-card-foreground")} />}
                        path={["reports", "campaigns", "campaign-q2"]}
                      />
                    </SidebarProMenuItem>

                    <SidebarProMenuItem
                      id="forms"
                      label="Forms"
                      icon={<File className={cn("w-4 h-4 text-card-foreground")} />}
                      path={["reports", "forms"]}
                      nestedMode="collapsible"
                    >
                      <SidebarProMenuItem
                        id="feedback-form"
                        label="Feedback Form"
                        icon={<File className={cn("w-4 h-4 text-card-foreground")} />}
                        path={["reports", "forms", "feedback-form"]}
                      />
                      <SidebarProMenuItem
                        id="survey-form"
                        label="Survey Form"
                        icon={<File className={cn("w-4 h-4 text-card-foreground")} />}
                        path={["reports", "forms", "survey-form"]}
                      />
                      <SidebarProMenuItem
                        id="contact-form"
                        label="Contact Form"
                        icon={<File className={cn("w-4 h-4 text-card-foreground")} />}
                        path={["reports", "forms", "contact-form"]}
                      />
                    </SidebarProMenuItem>

                    <SidebarProMenuItem
                      id="history"
                      label="History"
                      icon={<Database className={cn("w-4 h-4 text-card-foreground")} />}
                      path={["reports", "history"]}
                    />
                  </SidebarProMenuItem>

                  {/* Team with collapsible mode */}
                  <SidebarProMenuItem
                    id="team"
                    label="Team"
                    icon={<Users className={cn("w-4 h-4 text-card-foreground")} />}
                    path={["team"]}
                    nestedMode="collapsible"
                  >
                    <SidebarProMenuItem
                      id="members"
                      label="Members"
                      icon={<Users className={cn("w-4 h-4 text-card-foreground")} />}
                      path={["team", "members"]}
                    />
                    <SidebarProMenuItem
                      id="permissions"
                      label="Permissions"
                      icon={<Cog className={cn("w-4 h-4 text-card-foreground")} />}
                      path={["team", "permissions"]}
                      nestedMode="collapsible"
                    >
                      <SidebarProMenuItem
                        id="admin-perms"
                        label="Admin"
                        icon={<Cog className={cn("w-4 h-4 text-card-foreground")} />}
                        path={["team", "permissions", "admin-perms"]}
                      />
                    </SidebarProMenuItem>
                  </SidebarProMenuItem>
                </SidebarProMenu>
              </SidebarProGroup>
            </SidebarProContent>
            <SidebarProFooter className={cn("border-0 px-2.5 py-0", layout === 'compact' && "px-2.5 py-0")}>
              <NavBottom07 className="p-0 py-2" isMobile={isMobile} layout={layout} />
              <NavUser07
                layout={layout}
                user={dataSidebar07.user}
                avatarClassname={isMobile || layout === "compact" ? "h-8 w-8 rounded-lg" : "h-8 w-8 rounded-lg"}
              />
            </SidebarProFooter>
          </SidebarProColumn>

        </SidebarPro>

        <main className="flex-1 px-2 py-5 bg-background overflow-auto">
          <SidebarTrigger onClick={(e) => {
            setLayout(layout === "compact" ? "expanded" : "compact")
            setInteractionMode(layout === "compact" ? "click" : "hover")
            setNestedMode(layout === "compact" ? "columns" : "collapsible")
          }} />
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
    const isMobile = useIsMobile();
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
      <div className="flex w-full overflow-hidden min-h-200">
        <SidebarPro
          layout={layout}
          interactionMode={interactionMode}
          nestedMode={"collapsible"}
          position={"fixed"}
          onItemClick={handleItemClick}
          logoIcon={<Home className="w-5 h-5 text-primary" />}
          logoTitle="Company"
          logoSubtitle="Enterprise"
        >
          <SidebarProColumn level={0}>
            <SidebarProHeader className={cn(isMobile && "p-2")}>
              <VersionSwitcher layout={layout} versions={data.versions} defaultVersion={selectedVersion} />
            </SidebarProHeader>
            <SidebarProContent className="overflow-x-hidden pt-1">
              <SidebarProHeaderSearch inputClassName="bg-[var(--custom-background-input-30)] border-border" placeholder="Search here" />
              <SidebarProGroup className="p-0 ">
                {/* <SidebarProGroupLabel>Platform</SidebarProGroupLabel> */}
                <SidebarProMenu className="gap-1">
                  {/* Playground */}
                  <SidebarProMenuItem
                    id="playground"
                    label="Playground"
                    icon={<CodeIcon strokeWidth={2} className={cn("w-4 h-4 text-card-foreground")} />}
                    path={["playground"]}
                    labelClassname="text-md text-sidebar-foreground"
                    nestedMode="collapsible"
                  >
                    <SidebarProMenuItem
                      id="history"
                      label="History"
                      path={["playground", "history"]}
                      labelClassname="text-md text-sidebar-foreground"
                    />
                    <SidebarProMenuItem
                      id="starred"
                      label="Starred"
                      path={["playground", "starred"]}
                      labelClassname="text-md text-sidebar-foreground"
                    />
                    <SidebarProMenuItem
                      id="settings"
                      label="Settings"
                      path={["playground", "settings"]}
                      labelClassname="text-md text-sidebar-foreground"
                      nestedMode="collapsible"
                    >
                      <SidebarProMenuItem
                        id="notifications"
                        label="Notifications"
                        path={["playground", "settings", "notifications"]}
                        labelClassname="text-md text-sidebar-foreground"
                      />
                      <SidebarProMenuItem
                        id="profile"
                        label="Profile"
                        path={["playground", "settings", "profile"]}
                        labelClassname="text-md text-sidebar-foreground"
                      />
                      <SidebarProMenuItem
                        id="app-settings"
                        label="App Settings"
                        path={["playground", "settings", "app-settings"]}
                        labelClassname="text-md text-sidebar-foreground"
                      />
                    </SidebarProMenuItem>
                  </SidebarProMenuItem>

                  {/* Documents with nested items */}
                  <SidebarProMenuItem
                    id="documents"
                    label="Documents"
                    icon={<FileText className={cn("w-4 h-4 text-card-foreground")} />}
                    path={["documents"]}
                    isHeading
                    nestedMode="collapsible"
                  >
                    <SidebarProMenuItem
                      id="projects"
                      label="Projects"
                      icon={<FolderOpen className={cn("w-4 h-4 text-card-foreground")} />}
                      path={["documents", "projects"]}

                    >
                      <SidebarProMenuItem
                        id="project-1"
                        label="Project Alpha"
                        icon={<File className={cn("w-4 h-4 text-card-foreground")} />}
                        path={["documents", "projects", "project-1"]}
                      // isHeading
                      />
                      <SidebarProMenuItem
                        id="project-2"
                        label="Project Beta"
                        icon={<File className={cn("w-4 h-4 text-card-foreground")} />}
                        path={["documents", "projects", "project-2"]}
                      // isHeading
                      />
                    </SidebarProMenuItem>

                    <SidebarProMenuItem
                      id="templates"
                      label="Templates"
                      icon={<File className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-4 w-4", isMobile && layout === "compact" && "h-4 w-4")} />}
                      path={["documents", "templates"]}
                      nestedMode="collapsible"
                    >
                      <SidebarProMenuItem
                        id="template-1"
                        label="Report Template"
                        icon={<File className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-4 w-4", isMobile && layout === "compact" && "h-4 w-4")} />}
                        path={["documents", "templates", "template-1"]}
                      />
                      <SidebarProMenuItem
                        id="template-2"
                        label="Invoice Template"
                        icon={<File className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-4 w-4", isMobile && layout === "compact" && "h-4 w-4")} />}
                        path={["documents", "templates", "template-2"]}
                      />
                      <SidebarProMenuItem
                        id="template-3"
                        label="Proposal Template"
                        icon={<File className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-4 w-4", isMobile && layout === "compact" && "h-4 w-4")} />}
                        path={["documents", "templates", "template-3"]}
                      />
                    </SidebarProMenuItem>

                    <SidebarProMenuItem
                      id="archive"
                      label="Archive"
                      icon={<Database className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-4 w-4", isMobile && layout === "compact" && "h-4 w-4")} />}
                      path={["documents", "archive"]}
                    />
                  </SidebarProMenuItem>

                  {/* Users with collapsible mode */}
                  <SidebarProMenuItem
                    id="users"
                    label="Users"
                    icon={<Users className={cn("w-4 h-4 text-card-foreground")} />}
                    path={["users"]}
                    nestedMode="collapsible"

                  >
                    <SidebarProMenuItem
                      id="all-users"
                      label="All Users"
                      icon={<Users className={cn("w-4 h-4 text-card-foreground")} />}
                      path={["users", "all-users"]}
                    />
                    <SidebarProMenuItem
                      id="roles"
                      label="Roles"
                      icon={<Cog className={cn("w-4 h-4 text-card-foreground")} />}
                      path={["users", "roles"]}
                      nestedMode="collapsible"
                    >
                      <SidebarProMenuItem
                        id="admin-perms"
                        label="Admin"
                        icon={<Cog className={cn("w-4 h-4 text-card-foreground")} />}
                        path={["users", "roles", "admin-perms"]}
                      />
                    </SidebarProMenuItem>
                  </SidebarProMenuItem>

                  {/* Analytics */}
                  <SidebarProMenuItem
                    id="analytics"
                    label="Analytics"
                    icon={<BarChart className={cn("w-4 h-4 text-card-foreground")} />}
                    path={["analytics"]}

                  />

                  {/* Settings with collapsible mode */}
                  <SidebarProMenuItem
                    id="settings"
                    label="Settings"
                    icon={<Settings className={cn("w-4 h-4 text-card-foreground")} />}
                    path={["settings"]}
                    nestedMode="collapsible"

                  >
                    <SidebarProMenuItem
                      id="general"
                      label="General"
                      icon={<Cog className={cn("w-4 h-4 text-card-foreground")} />}
                      path={["settings", "general"]}
                    />
                    <SidebarProMenuItem
                      id="security"
                      label="Security"
                      icon={<Cog className={cn("w-4 h-4 text-card-foreground")} />}
                      path={["settings", "security"]}
                    />
                  </SidebarProMenuItem>
                </SidebarProMenu>
              </SidebarProGroup>
            </SidebarProContent>
            <SidebarProFooter className={cn("border-0 px-2.5 py-0", layout === 'compact' && "px-2.5 py-0")}>
              <NavBottom07 className="p-0 py-2" isMobile={isMobile} layout={layout} />
              <NavUser07
                layout={layout}
                user={dataSidebar07.user}
                avatarClassname={isMobile || layout === "compact" ? "h-8 w-8 rounded-lg" : "h-8 w-8 rounded-lg"}
              />
            </SidebarProFooter>
          </SidebarProColumn>
        </SidebarPro>
      </div>
    )
  }
}

// export const CompactWithLabelsAndClick: Story = {
//   parameters: {
//     docs: {
//       description: {
//         story: 'Compact sidebar showing both icons and labels with click interaction. Absolute positioning for flexible layout integration. Mobile-friendly compact navigation with full context. All items display labels for better usability on touch devices.'
//       }
//     }
//   },
//   decorators: [
//     (Story) => (
//       <SidebarProvider defaultOpen={false}>
//         <Story />
//       </SidebarProvider>
//     ),
//   ],
//   render: () => {
//     const [selectedVersion, setSelectedVersion] = useState(data.versions[0])
//     const { toggleSidebar, state, isMobile } = useSidebar()
//     const [selectedItem, setSelectedItem] = useState<SidebarProMenuItemData | null>(null);
//     const [interactionMode, setInteractionMode] = useState<"hover" | "click">("click");

//     // Derive layout from sidebar state
//     const layout = state === "collapsed" ? "compact" : "expanded";

//     const handleItemClick = (item: SidebarProMenuItemData) => {
//       setSelectedItem(item);
//     };
//     return (
//       <div className="flex h-screen w-full overflow-hidden">

//         <SidebarPro
//           layout={layout}
//           interactionMode={interactionMode}
//           nestedMode={"collapsible"}
//           position={"absolute"}
//           onItemClick={handleItemClick}
//           logoIcon={<Home className="w-5 h-5 text-primary" />}
//           logoTitle="Company"
//           logoSubtitle="Enterprise"
//           compactSidebarWidth={72}
//         >
//           <SidebarProColumn level={0}>
//             <SidebarProHeader className={cn(isMobile && "p-2")}>
//               <VersionSwitcher layout={layout} versions={data.versions} defaultVersion={selectedVersion} />
//               <SidebarProHeaderSearch inputClassName="bg-[var(--custom-background-input-30)] border-border " isShowSearchText={layout === "compact"} placeholder="Search here" />
//             </SidebarProHeader>
//             <SidebarProContent >
//               <SidebarProGroup className="px-2 py-0 ">
//                 <SidebarProGroupLabel >Platform</SidebarProGroupLabel>
//                 <SidebarProMenu className="gap-1">
//                   {/* Playground */}
//                   <SidebarProMenuItem
//                     id="playground"
//                     label="Playground"
//                     icon={<CodeIcon strokeWidth={2} className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
//                     path={["playground"]}
//                     isShowLabel={layout === "compact"}
//                     labelClassname="text-md text-sidebar-foreground"
//                     nestedMode="collapsible"
//                   >
//                     <SidebarProMenuItem
//                       id="history"
//                       label="History"
//                       path={["playground", "history"]}
//                       isShowLabel={layout === "compact"}
//                       labelClassname="text-md text-sidebar-foreground"
//                     />
//                     <SidebarProMenuItem
//                       id="starred"
//                       label="Starred"
//                       path={["playground", "starred"]}
//                       isShowLabel={layout === "compact"}
//                       labelClassname="text-md text-sidebar-foreground"
//                     />
//                     <SidebarProMenuItem
//                       id="settings"
//                       label="Settings"
//                       path={["playground", "settings"]}
//                       isShowLabel={layout === "compact"}
//                       labelClassname="text-md text-sidebar-foreground"
//                       nestedMode="collapsible"
//                     >
//                       <SidebarProMenuItem
//                         id="notifications"
//                         label="Notifications"
//                         path={["playground", "settings", "notifications"]}
//                         isShowLabel={layout === "compact"}
//                         labelClassname="text-md text-sidebar-foreground"
//                       />
//                       <SidebarProMenuItem
//                         id="profile"
//                         label="Profile"
//                         path={["playground", "settings", "profile"]}
//                         isShowLabel={layout === "compact"}
//                         labelClassname="text-md text-sidebar-foreground"
//                       />
//                       <SidebarProMenuItem
//                         id="app-settings"
//                         label="App Settings"
//                         path={["playground", "settings", "app-settings"]}
//                         isShowLabel={layout === "compact"}
//                         labelClassname="text-md text-sidebar-foreground"
//                       />
//                     </SidebarProMenuItem>
//                   </SidebarProMenuItem>

//                   {/* Documents with nested items */}
//                   <SidebarProMenuItem
//                     id="documents"
//                     label="Documents"
//                     icon={<FileText className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
//                     path={["documents"]}
//                     isShowLabel={layout === "compact"}
//                     isHeading
//                   >
//                     <SidebarProMenuItem
//                       id="projects"
//                       label="Projects"
//                       icon={<FolderOpen className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
//                       path={["documents", "projects"]}

//                     >
//                       <SidebarProMenuItem
//                         id="project-1"
//                         label="Project Alpha"
//                         icon={<File className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
//                         path={["documents", "projects", "project-1"]}
//                       // isHeading
//                       />
//                       <SidebarProMenuItem
//                         id="project-2"
//                         label="Project Beta"
//                         icon={<File className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
//                         path={["documents", "projects", "project-2"]}
//                       // isHeading
//                       />
//                     </SidebarProMenuItem>

//                     <SidebarProMenuItem
//                       id="templates"
//                       label="Templates"
//                       icon={<File className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
//                       path={["documents", "templates"]}
//                       nestedMode="collapsible"
//                     >
//                       <SidebarProMenuItem
//                         id="template-1"
//                         label="Report Template"
//                         icon={<File className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
//                         path={["documents", "templates", "template-1"]}
//                       />
//                       <SidebarProMenuItem
//                         id="template-2"
//                         label="Invoice Template"
//                         icon={<File className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
//                         path={["documents", "templates", "template-2"]}
//                       />
//                       <SidebarProMenuItem
//                         id="template-3"
//                         label="Proposal Template"
//                         icon={<File className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
//                         path={["documents", "templates", "template-3"]}
//                       />
//                     </SidebarProMenuItem>

//                     <SidebarProMenuItem
//                       id="archive"
//                       label="Archive"
//                       icon={<Database className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
//                       path={["documents", "archive"]}
//                     />
//                   </SidebarProMenuItem>

//                   {/* Users with collapsible mode */}
//                   <SidebarProMenuItem
//                     id="users"
//                     label="Users"
//                     icon={<Users className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
//                     path={["users"]}
//                     nestedMode="collapsible"
//                     isShowLabel={layout === "compact"}
//                   >
//                     <SidebarProMenuItem
//                       id="all-users"
//                       label="All Users"
//                       icon={<Users className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
//                       path={["users", "all-users"]}
//                     />
//                     <SidebarProMenuItem
//                       id="roles"
//                       label="Roles"
//                       icon={<Cog className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
//                       path={["users", "roles"]}
//                       nestedMode="collapsible"
//                     >
//                       <SidebarProMenuItem
//                         id="admin-perms"
//                         label="Admin"
//                         icon={<Cog className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
//                         path={["users", "roles", "admin-perms"]}
//                       />
//                     </SidebarProMenuItem>
//                   </SidebarProMenuItem>

//                   {/* Analytics */}
//                   <SidebarProMenuItem
//                     id="analytics"
//                     label="Analytics"
//                     icon={<BarChart className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
//                     path={["analytics"]}
//                     isShowLabel={layout === "compact"}
//                   />

//                   {/* Settings with collapsible mode */}
//                   <SidebarProMenuItem
//                     id="settings"
//                     label="Settings"
//                     icon={<Settings className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
//                     path={["settings"]}
//                     nestedMode="collapsible"
//                     isShowLabel={layout === "compact"}
//                   >
//                     <SidebarProMenuItem
//                       id="general"
//                       label="General"
//                       icon={<Cog className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
//                       path={["settings", "general"]}
//                     />
//                     <SidebarProMenuItem
//                       id="security"
//                       label="Security"
//                       icon={<Cog className={cn("w-4 h-4 text-card-foreground", !isMobile && layout === "compact" && "h-5 w-5",isMobile && layout==="compact" && "h-4 w-4")} />}
//                       path={["settings", "security"]}
//                     />
//                   </SidebarProMenuItem>
//                 </SidebarProMenu>
//               </SidebarProGroup>
//             </SidebarProContent>
//             <SidebarProFooter className={cn("border-0 pb-0.5", layout==='compact'&& "pb-2.5")}>
//               <NavBottom07 isMobile={isMobile} className="p-0" layout={layout} isShowLabel={layout === "compact"} />
//               <NavUser07
//                 layout={layout}
//                 size={layout === "compact" ? "sm" : "lg"}
//                 user={dataSidebar07.user}
//                 avatarClassname={layout === "compact" ? "h-8 w-8 rounded-lg" : "h-8 w-8 rounded-lg"}
//               />
//             </SidebarProFooter>
//           </SidebarProColumn>

//         </SidebarPro>

//         <main className="flex-1 px-6 py-5 bg-background overflow-auto">
//           {/* <SidebarTrigger onClick={(e) => {
//             setLayout(layout === "compact" ? "expanded" : "compact")
//           }} /> */}

//         </main>
//       </div>
//     )
//   }
// }

// export const CompactWithHoverMode: Story = {
//   parameters: {
//     docs: {
//       description: {
//         story: 'Compact sidebar showing both icons and labels with hover interaction. All items have `isShowLabel={true}` for better discoverability while maintaining compact width. Fixed positioning for persistent navigation.'
//       }
//     }
//   },
//   decorators: [
//     (Story) => (
//       <SidebarProvider defaultOpen={false}>
//         <Story />
//       </SidebarProvider>
//     ),
//   ],
//   render: () => {
//     const [selectedVersion, setSelectedVersion] = useState(data.versions[0])
//     const { toggleSidebar, state } = useSidebar()
//     const [selectedItem, setSelectedItem] = useState<SidebarProMenuItemData | null>(null);
//     const [interactionMode, setInteractionMode] = useState<"hover" | "click">("hover");

//     // Derive layout from sidebar state
//     const layout = state === "collapsed" ? "compact" : "expanded";

//     const handleItemClick = (item: SidebarProMenuItemData) => {
//       setSelectedItem(item);
//     };
//     return (
//       <div className="flex h-screen w-full overflow-hidden">
//         <SidebarPro
//           layout={layout}
//           interactionMode={interactionMode}
//           nestedMode={"collapsible"}
//           position={"fixed"}
//           onItemClick={handleItemClick}
//           logoIcon={<Home className="w-5 h-5 text-primary" />}
//           logoTitle="Company"
//           logoSubtitle="Enterprise"
//           compactSidebarWidth={52}
//         >
//           <SidebarProColumn level={0}>
//             <SidebarProHeader className="pb-0 gap-0">
//               <VersionSwitcher1 layout={layout} versions={data.versions} defaultVersion={selectedVersion} />
//               <SidebarProHeaderSearch inputClassName="bg-[var(--custom-background-input-30)] border-border " placeholder="Search here" />
//             </SidebarProHeader>
//             <SidebarProContent className="border-t-0 mt-3">
//               <SidebarProGroup className="px-2 py-0">
//                 <SidebarProGroupLabel >Platform</SidebarProGroupLabel>
//                 <SidebarProMenu className="gap-1">
//                   {/* Home */}
//                   <SidebarProMenuItem
//                     id="home"
//                     label="Home"
//                     icon={<Home strokeWidth={2.5} className="w-4 h-4" />}
//                     path={["home"]}
//                     labelClassname="text-md text-sidebar-foreground"
//                   />

//                   {/* Documents with nested items */}
//                   <SidebarProMenuItem
//                     id="documents"
//                     label="Documents"
//                     icon={<FileText strokeWidth={2.5} className="w-4 h-4" />}
//                     path={["documents"]}

//                     isHeading
//                   >
//                     <SidebarProMenuItem
//                       id="projects"
//                       label="Projects"
//                       icon={<FolderOpen strokeWidth={2.5} className="w-4 h-4" />}
//                       path={["documents", "projects"]}

//                     >
//                       <SidebarProMenuItem
//                         id="project-1"
//                         label="Project Alpha"
//                         icon={<File strokeWidth={2.5} className="w-4 h-4" />}
//                         path={["documents", "projects", "project-1"]}
//                         isHeading
//                       />
//                       <SidebarProMenuItem
//                         id="project-2"
//                         label="Project Beta"
//                         icon={<File strokeWidth={2.5} className="w-4 h-4" />}
//                         path={["documents", "projects", "project-2"]}
//                         isHeading
//                       />
//                     </SidebarProMenuItem>

//                     <SidebarProMenuItem
//                       id="templates"
//                       label="Templates"
//                       icon={<File strokeWidth={2.5} className="w-4 h-4" />}
//                       path={["documents", "templates"]}
//                       nestedMode="collapsible"
//                     >
//                       <SidebarProMenuItem
//                         id="template-1"
//                         label="Report Template"
//                         icon={<File strokeWidth={2.5} className="w-4 h-4" />}
//                         path={["documents", "templates", "template-1"]}
//                       />
//                       <SidebarProMenuItem
//                         id="template-2"
//                         label="Invoice Template"
//                         icon={<File strokeWidth={2.5} className="w-4 h-4" />}
//                         path={["documents", "templates", "template-2"]}
//                       />
//                       <SidebarProMenuItem
//                         id="template-3"
//                         label="Proposal Template"
//                         icon={<File strokeWidth={2.5} className="w-4 h-4" />}
//                         path={["documents", "templates", "template-3"]}
//                       />
//                     </SidebarProMenuItem>

//                     <SidebarProMenuItem
//                       id="archive"
//                       label="Archive"
//                       icon={<Database strokeWidth={2.5} className="w-4 h-4" />}
//                       path={["documents", "archive"]}
//                     />
//                   </SidebarProMenuItem>

//                   {/* Users with collapsible mode */}
//                   <SidebarProMenuItem
//                     id="users"
//                     label="Users"
//                     icon={<Users strokeWidth={2.5} className="w-4 h-4" />}
//                     path={["users"]}
//                     nestedMode="collapsible"

//                   >
//                     <SidebarProMenuItem
//                       id="all-users"
//                       label="All Users"
//                       icon={<Users strokeWidth={2.5} className="w-4 h-4" />}
//                       path={["users", "all-users"]}
//                     />
//                     <SidebarProMenuItem
//                       id="roles"
//                       label="Roles"
//                       icon={<Cog strokeWidth={2.5} className="w-4 h-4" />}
//                       path={["users", "roles"]}
//                       nestedMode="collapsible"
//                     >
//                       <SidebarProMenuItem
//                         id="roles1"
//                         label="Roles1"
//                         icon={<Cog strokeWidth={2.5} className="w-4 h-4" />}
//                         path={["users", "roles", 'roles1']}
//                       />
//                     </SidebarProMenuItem>
//                   </SidebarProMenuItem>

//                   {/* Analytics */}
//                   <SidebarProMenuItem
//                     id="analytics"
//                     label="Analytics"
//                     icon={<BarChart strokeWidth={2.5} className="w-4 h-4" />}
//                     path={["analytics"]}

//                   />

//                   {/* Settings with collapsible mode */}
//                   <SidebarProMenuItem
//                     id="settings"
//                     label="Settings"
//                     icon={<Settings strokeWidth={2.5} className="w-4 h-4" />}
//                     path={["settings"]}
//                     nestedMode="collapsible"

//                   >
//                     <SidebarProMenuItem
//                       id="general"
//                       label="General"
//                       icon={<Cog strokeWidth={2.5} className="w-4 h-4" />}
//                       path={["settings", "general"]}
//                     />
//                     <SidebarProMenuItem
//                       id="security"
//                       label="Security"
//                       icon={<Cog strokeWidth={2.5} className="w-4 h-4" />}
//                       path={["settings", "security"]}
//                     />
//                   </SidebarProMenuItem>
//                 </SidebarProMenu>
//               </SidebarProGroup>
//             </SidebarProContent>
//             <NavBottom07 />
//             <SidebarProFooter className={cn("border-0 pb-0.5", layout==='compact'&& "pb-2.5")}>
//               <NavUser07 avatarClassname="h-8 w-8 rounded-lg" size="sm" user={dataSidebar07.user} />
//             </SidebarProFooter>
//           </SidebarProColumn>

//         </SidebarPro>

//         <main className="flex-1 px-6 py-5 bg-background overflow-auto">
//           {/* <SidebarTrigger onClick={(e) => {
//             setLayout(layout === "compact" ? "expanded" : "compact")
//           }} /> */}

//         </main>
//       </div>
//     )
//   }
// }

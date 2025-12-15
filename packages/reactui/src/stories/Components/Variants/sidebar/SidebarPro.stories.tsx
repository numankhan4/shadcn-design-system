import { useState } from "react";
import type { Meta, StoryObj } from '@storybook/react';
import {
  SidebarPro,
  SidebarProColumn,
  SidebarProContent,
  SidebarProGroup,
  SidebarProGroupLabel,
  SidebarProMenu,
  SidebarProMenuItem,
  SidebarProHeader,
  SidebarProHeaderTitle,
  SidebarProHeaderSearch,
  DefaultSidebarProHeader,
  DefaultSidebarProFooter,
  SidebarProMenuItemData,
  SidebarProPinButton,
  SidebarProFooter,
  useSidebarPro
} from '../../../../components/variants/sidebar/sidebar-pro';
import { SidebarProvider, SidebarTrigger, SidebarMenuItem, SidebarMenu, SidebarMenuButton, useSidebar, SidebarInset } from "../../../../components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "../../../../components/ui/avatar";

import {
  Home, FileText, Settings, Users, BarChart, FolderOpen, File, Cog, Database, Settings2, ChevronsUpDown, Check, LifeBuoy,
  Sparkles, LogOut, Bell, CreditCard, BadgeCheck, Search
} from "@c4/shad-icons";

import { Card, CardContent, CardDescription, CardHeader, CardTitle, Label, RadioGroup, RadioGroupItem, Switch } from "@c4/reactui";
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger, DropdownMenuItem, DropdownMenuLabel, DropdownMenuGroup, DropdownMenuSeparator } from "../../../../components/ui/dropdown-menu";

interface ConfigurationPanelProps {
  layout: "compact" | "expanded";
  interactionMode: "hover" | "click";
  nestedMode: "columns" | "collapsible";
  position: "fixed" | "absolute" | "static";
  onLayoutChange: (layout: "compact" | "expanded") => void;
  onInteractionModeChange: (mode: "hover" | "click") => void;
  onNestedModeChange: (mode: "columns" | "collapsible") => void;
  onPositionChange: (position: "fixed" | "absolute" | "static") => void;
  toggleSidebar: () => void;
}

const ConfigurationPanel = ({
  layout,
  interactionMode,
  nestedMode,
  position,
  onLayoutChange,
  onInteractionModeChange,
  onNestedModeChange,
  onPositionChange,
  toggleSidebar
}: ConfigurationPanelProps) => {
  return (
    <Card className="mb-8">
      <CardHeader>
        <CardTitle>Sidebar Configuration</CardTitle>
        <CardDescription>Customize the hierarchical sidebar behavior and appearance</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Layout Mode */}
        <div className="space-y-3">
          <Label className="text-base font-semibold">Layout Mode</Label>
          <div className="flex items-center justify-between">
            <Label htmlFor="compact-mode" className="text-sm font-normal">
              Compact View (64px)
            </Label>
            <Switch
              id="compact-mode"
              checked={layout === "compact"}
              onCheckedChange={(checked) => {
                onLayoutChange(checked ? "compact" : "expanded");
                toggleSidebar();
              }}
            />
          </div>
        </div>

        {/* Interaction Mode */}
        <div className="space-y-3">
          <Label className="text-base font-semibold">Interaction Mode</Label>
          <RadioGroup value={interactionMode} onValueChange={onInteractionModeChange}>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="click" id="click" />
              <Label htmlFor="click" className="font-normal cursor-pointer">
                Click to open submenus
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="hover" id="hover" />
              <Label htmlFor="hover" className="font-normal cursor-pointer">
                Hover to open submenus
              </Label>
            </div>
          </RadioGroup>
        </div>

        {/* Nested Mode */}
        <div className="space-y-3">
          <Label className="text-base font-semibold">Default Nested Mode</Label>
          <RadioGroup value={nestedMode} onValueChange={onNestedModeChange}>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="columns" id="columns" />
              <Label htmlFor="columns" className="font-normal cursor-pointer">
                Columns (multi-level hierarchy)
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="collapsible" id="collapsible" />
              <Label htmlFor="collapsible" className="font-normal cursor-pointer">
                Collapsible (accordion style)
              </Label>
            </div>
          </RadioGroup>
        </div>

        {/* Position Mode */}
        <div className="space-y-3">
          <Label className="text-base font-semibold">Position Mode</Label>
          <RadioGroup value={position} onValueChange={onPositionChange}>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="static" id="static" />
              <Label htmlFor="static" className="font-normal cursor-pointer">
                Static (relative positioning)
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="fixed" id="fixed" />
              <Label htmlFor="fixed" className="font-normal cursor-pointer">
                Fixed (viewport positioning)
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="absolute" id="absolute" />
              <Label htmlFor="absolute" className="font-normal cursor-pointer">
                Absolute (container positioning)
              </Label>
            </div>
          </RadioGroup>
        </div>
      </CardContent>
    </Card>
  );
};

const meta: Meta<typeof SidebarPro> = {
  title: 'Variants/SidebarPro',
  // component: SidebarPro,
  parameters: {
    layout: 'centered',
    width: '1440px',
    docs: {
      description: {
        component: ''
      }
    }
  },
  decorators: [
    (Story) => (
      <SidebarProvider defaultOpen={true}>
        <Story />
      </SidebarProvider>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof SidebarPro>;




export const Default: Story = {
  render: () => {
    const [selectedItem, setSelectedItem] = useState<SidebarProMenuItemData | null>(null);
    const [layout, setLayout] = useState<"compact" | "expanded">("expanded");
    const [interactionMode, setInteractionMode] = useState<"hover" | "click">("click");
    const [nestedMode, setNestedMode] = useState<"columns" | "collapsible">("columns");
    const [position, setPosition] = useState<"fixed" | "absolute" | "static">("static");
    const { toggleSidebar } = useSidebar()
    const handleItemClick = (item: SidebarProMenuItemData) => {
      setSelectedItem(item);
    };
    return (
      <div className="flex h-screen w-full overflow-hidden">
        <SidebarPro
          layout={layout}
          interactionMode={interactionMode}
          nestedMode={nestedMode}
          position={position}
          onItemClick={handleItemClick}
          logoIcon={<Home className="w-5 h-5 text-primary" />}
          logoTitle="Company"
          logoSubtitle="Enterprise"
        >
          <SidebarInset>
            <SidebarProColumn level={0}>
              {/* <DefaultSidebarProHeader /> */}
              <SidebarProHeader>
                {layout === "expanded" ? (
                  <div className="p-3 space-y-3">
                    {/* Logo with Label and Description */}
                    <div className="flex items-center gap-2">
                      {/* {logoIcon && ( */}
                      <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0">
                        <svg width="40" height="32" viewBox="0 0 40 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path fill-rule="evenodd" clip-rule="evenodd" d="M15.0386 24.7643L12.3804 27.9555L2.90112 20.3856L5.61333 17.0527L15.0386 24.7643Z" fill="#F97C00" />
                          <path fill-rule="evenodd" clip-rule="evenodd" d="M16.6376 17.8961L19.0462 19.7852L15.6525 23.9412L6.38245 16.4186L18.4862 12.0804C18.6616 12.0129 18.8303 11.9184 18.9989 11.797C19.1676 11.6688 19.3228 11.5271 19.4577 11.3652C19.7681 10.9874 19.903 10.6231 19.849 10.2587C19.7951 9.88767 19.5657 9.54358 19.1541 9.21973C18.7763 8.92287 18.3782 8.80143 17.9532 8.84866C17.5281 8.88914 17.1638 9.0848 16.8737 9.43563C16.705 9.63803 16.6038 9.84044 16.5566 10.0496C16.5161 10.2587 16.5364 10.4814 16.6173 10.7378L12.2994 12.33C11.8136 11.264 11.6382 10.2452 11.7664 9.26021C11.9013 8.28193 12.3466 7.33738 13.0955 6.44006C14.2694 5.02323 15.747 4.2406 17.5349 4.07193C19.316 3.91001 20.969 4.42276 22.487 5.6102C23.9309 6.75041 24.7607 8.15374 24.9766 9.8202C25.1925 11.4934 24.754 12.9777 23.661 14.2866C23.2832 14.7319 22.8379 15.1299 22.3184 15.4605C21.7989 15.7911 21.0095 16.1689 19.9435 16.5805L16.6308 17.8826L16.6376 17.8961Z" fill="#000823" />
                          <path d="M26.1641 27.9556H13.6825L20.0312 20.2238L26.1641 27.9556Z" fill="#000823" />
                          <path fill-rule="evenodd" clip-rule="evenodd" d="M33.4506 19.7582C33.5518 20.7297 32.9986 21.681 32.0473 22.0454C30.9138 22.4772 29.6387 21.9104 29.2069 20.777C28.7751 19.6435 29.3418 18.3684 30.4753 17.9366C31.4266 17.5722 32.4791 17.9163 33.0458 18.7057L38.477 16.6344C36.7295 12.8765 32.3509 11.0548 28.4175 12.5594C24.3087 14.1314 22.2509 18.7327 23.8229 22.8347C25.3949 26.9435 29.9962 29.0013 34.0983 27.4293C38.0317 25.9248 40.0827 21.6473 38.875 17.6869L33.4439 19.7582H33.4506Z" fill="#1434CB" />
                          <path d="M2.14548 19.178C3.3304 19.178 4.29096 18.2174 4.29096 17.0325C4.29096 15.8476 3.3304 14.887 2.14548 14.887C0.960564 14.887 0 15.8476 0 17.0325C0 18.2174 0.960564 19.178 2.14548 19.178Z" fill="#F97C00" />
                        </svg>
                      </div>
                      {/* )} */}
                      <div className="flex-1 min-w-0">
                        <h2 className="text-sm font-semibold text-foreground truncate">i2c Inc</h2>
                        <p className="text-xs text-muted-foreground truncate">Enterprise</p>
                      </div>
                    </div>

                    <SidebarProHeaderSearch />
                  </div>
                ) : (
                  <div className="p-2 space-y-2">
                    {/* Logo Icon only */}
                    <div className="flex items-center justify-center">
                      {true ? (
                        <div className="w-10 h-10 flex items-center justify-center">
                          <svg width="40" height="32" viewBox="0 0 40 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path fill-rule="evenodd" clip-rule="evenodd" d="M15.0386 24.7643L12.3804 27.9555L2.90112 20.3856L5.61333 17.0527L15.0386 24.7643Z" fill="#F97C00" />
                            <path fill-rule="evenodd" clip-rule="evenodd" d="M16.6376 17.8961L19.0462 19.7852L15.6525 23.9412L6.38245 16.4186L18.4862 12.0804C18.6616 12.0129 18.8303 11.9184 18.9989 11.797C19.1676 11.6688 19.3228 11.5271 19.4577 11.3652C19.7681 10.9874 19.903 10.6231 19.849 10.2587C19.7951 9.88767 19.5657 9.54358 19.1541 9.21973C18.7763 8.92287 18.3782 8.80143 17.9532 8.84866C17.5281 8.88914 17.1638 9.0848 16.8737 9.43563C16.705 9.63803 16.6038 9.84044 16.5566 10.0496C16.5161 10.2587 16.5364 10.4814 16.6173 10.7378L12.2994 12.33C11.8136 11.264 11.6382 10.2452 11.7664 9.26021C11.9013 8.28193 12.3466 7.33738 13.0955 6.44006C14.2694 5.02323 15.747 4.2406 17.5349 4.07193C19.316 3.91001 20.969 4.42276 22.487 5.6102C23.9309 6.75041 24.7607 8.15374 24.9766 9.8202C25.1925 11.4934 24.754 12.9777 23.661 14.2866C23.2832 14.7319 22.8379 15.1299 22.3184 15.4605C21.7989 15.7911 21.0095 16.1689 19.9435 16.5805L16.6308 17.8826L16.6376 17.8961Z" fill="#000823" />
                            <path d="M26.1641 27.9556H13.6825L20.0312 20.2238L26.1641 27.9556Z" fill="#000823" />
                            <path fill-rule="evenodd" clip-rule="evenodd" d="M33.4506 19.7582C33.5518 20.7297 32.9986 21.681 32.0473 22.0454C30.9138 22.4772 29.6387 21.9104 29.2069 20.777C28.7751 19.6435 29.3418 18.3684 30.4753 17.9366C31.4266 17.5722 32.4791 17.9163 33.0458 18.7057L38.477 16.6344C36.7295 12.8765 32.3509 11.0548 28.4175 12.5594C24.3087 14.1314 22.2509 18.7327 23.8229 22.8347C25.3949 26.9435 29.9962 29.0013 34.0983 27.4293C38.0317 25.9248 40.0827 21.6473 38.875 17.6869L33.4439 19.7582H33.4506Z" fill="#1434CB" />
                            <path d="M2.14548 19.178C3.3304 19.178 4.29096 18.2174 4.29096 17.0325C4.29096 15.8476 3.3304 14.887 2.14548 14.887C0.960564 14.887 0 15.8476 0 17.0325C0 18.2174 0.960564 19.178 2.14548 19.178Z" fill="#F97C00" />
                          </svg>
                        </div>
                      ) : (
                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                          <Home className="w-4 h-4 text-primary" />
                        </div>
                      )}
                    </div>
                  </div>
                )}

              </SidebarProHeader>
              <SidebarProContent>
                <SidebarProGroup>
                  <SidebarProGroupLabel>Platform</SidebarProGroupLabel>
                  <SidebarProMenu>
                    {/* Home */}
                    <SidebarProMenuItem
                      id="home"
                      label="Home"
                      icon={<Home className="w-4 h-4" />}
                      path={["home"]}
                      isShowLabel
                    />

                    {/* Documents with nested items */}
                    <SidebarProMenuItem
                      id="documents"
                      label="Documents"
                      icon={<FileText className="w-4 h-4" />}
                      path={["documents"]}
                      isShowLabel
                    >
                      <SidebarProMenuItem
                        id="projects"
                        label="Projects"
                        icon={<FolderOpen className="w-4 h-4" />}
                        path={["documents", "projects"]}
                      >
                        <SidebarProMenuItem
                          id="project-1"
                          label="Project Alpha"
                          icon={<File className="w-4 h-4" />}
                          path={["documents", "projects", "project-1"]}
                        />
                        <SidebarProMenuItem
                          id="project-2"
                          label="Project Beta"
                          icon={<File className="w-4 h-4" />}
                          path={["documents", "projects", "project-2"]}
                        />
                      </SidebarProMenuItem>

                      <SidebarProMenuItem
                        id="templates"
                        label="Templates"
                        icon={<File className="w-4 h-4" />}
                        path={["documents", "templates"]}
                        nestedMode="collapsible"
                      >
                        <SidebarProMenuItem
                          id="template-1"
                          label="Report Template"
                          icon={<File className="w-4 h-4" />}
                          path={["documents", "templates", "template-1"]}
                        />
                        <SidebarProMenuItem
                          id="template-2"
                          label="Invoice Template"
                          icon={<File className="w-4 h-4" />}
                          path={["documents", "templates", "template-2"]}
                        />
                        <SidebarProMenuItem
                          id="template-3"
                          label="Proposal Template"
                          icon={<File className="w-4 h-4" />}
                          path={["documents", "templates", "template-3"]}
                        />
                      </SidebarProMenuItem>

                      <SidebarProMenuItem
                        id="archive"
                        label="Archive"
                        icon={<Database className="w-4 h-4" />}
                        path={["documents", "archive"]}
                      />
                    </SidebarProMenuItem>

                    {/* Users with collapsible mode */}
                    <SidebarProMenuItem
                      id="users"
                      label="Users"
                      icon={<Users className="w-4 h-4" />}
                      path={["users"]}
                      nestedMode="collapsible"
                      isShowLabel
                    >
                      <SidebarProMenuItem
                        id="all-users"
                        label="All Users"
                        icon={<Users className="w-4 h-4" />}
                        path={["users", "all-users"]}
                      />
                      <SidebarProMenuItem
                        id="roles"
                        label="Roles"
                        icon={<Cog className="w-4 h-4" />}
                        path={["users", "roles"]}
                      />
                    </SidebarProMenuItem>

                    {/* Analytics */}
                    <SidebarProMenuItem
                      id="analytics"
                      label="Analytics"
                      icon={<BarChart className="w-4 h-4" />}
                      path={["analytics"]}
                      isShowLabel
                    />

                    {/* Settings with collapsible mode */}
                    <SidebarProMenuItem
                      id="settings"
                      label="Settings"
                      icon={<Settings className="w-4 h-4" />}
                      path={["settings"]}
                      nestedMode="collapsible"
                      isShowLabel
                    >
                      <SidebarProMenuItem
                        id="general"
                        label="General"
                        icon={<Cog className="w-4 h-4" />}
                        path={["settings", "general"]}
                      />
                      <SidebarProMenuItem
                        id="security"
                        label="Security"
                        icon={<Cog className="w-4 h-4" />}
                        path={["settings", "security"]}
                      />
                    </SidebarProMenuItem>
                  </SidebarProMenu>
                </SidebarProGroup>
              </SidebarProContent>

              <DefaultSidebarProFooter />
            </SidebarProColumn>
          </SidebarInset>
        </SidebarPro>

        <main className="flex-1 p-8 bg-background overflow-auto">
          <SidebarTrigger />
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-4 mb-8">
              <div>
                <h1 className="text-4xl font-bold text-foreground mb-2">SidebarPro Navigation</h1>
                <p className="text-lg text-muted-foreground">Fully composable sidebar with nested menu items</p>
              </div>
            </div>

            <ConfigurationPanel
              layout={layout}
              interactionMode={interactionMode}
              nestedMode={nestedMode}
              position={position}
              onLayoutChange={setLayout}
              onInteractionModeChange={setInteractionMode}
              onNestedModeChange={setNestedMode}
              onPositionChange={setPosition}
              toggleSidebar={toggleSidebar}
            />

            {selectedItem ? (
              <div className="bg-card border border-border rounded-lg p-6 shadow-sm animate-fade-in">
                <h2 className="text-2xl font-semibold mb-4 text-foreground">Selected Item</h2>
                <div className="space-y-3">
                  <div>
                    <span className="text-sm font-medium text-muted-foreground">Item:</span>
                    <p className="text-lg mt-1 flex items-center gap-2">
                      {selectedItem.icon}
                      <span>{selectedItem.label}</span>
                    </p>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-muted-foreground">Path:</span>
                    <p className="text-lg mt-1 font-mono text-primary">{selectedItem.path.join(" → ")}</p>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-muted-foreground">ID:</span>
                    <p className="text-lg mt-1 font-mono">{selectedItem.id}</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-card border border-border rounded-lg p-12 text-center shadow-sm">
                <div className="text-6xl mb-4">👆</div>
                <p className="text-lg text-muted-foreground">Select an item from the sidebar to see details here</p>
              </div>
            )}

            <div className="mt-12 space-y-6">
              <section className="bg-card border border-border rounded-lg p-6 shadow-sm">
                <h3 className="text-xl font-semibold mb-3 text-foreground">Composition Pattern</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start">
                    <span className="mr-2">✓</span>
                    <span>Build menu structure with JSX components</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">✓</span>
                    <span>Nest SidebarProMenuItem for sub-items</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">✓</span>
                    <span>Customize header and footer with your own components</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">✓</span>
                    <span>Use Lucide icons or any React component as icons</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">✓</span>
                    <span>Full control over layout and structure</span>
                  </li>
                </ul>
              </section>

              <section className="bg-card border border-border rounded-lg p-6 shadow-sm">
                <h3 className="text-xl font-semibold mb-3 text-foreground">Features</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start">
                    <span className="mr-2">✓</span>
                    <span>Multi-level nested navigation with unlimited depth</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">✓</span>
                    <span>Horizontal scrolling columns with smooth animations</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">✓</span>
                    <span>Click-based navigation with optional hover mode</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">✓</span>
                    <span>Expanded and compact layout options</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">✓</span>
                    <span>Responsive mobile layout with toggle</span>
                  </li>
                </ul>
              </section>
            </div>
          </div>
        </main>
      </div>
    )
  }
}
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

interface VersionSwitcherProps {
  versions: string[];
  defaultVersion: string;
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
  const { temporarilyExpanded,setTemporarilyExpanded } = useSidebarPro()
  const { isMobile } = useSidebar();
  return (
    <SidebarProMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton
              size="lg"
              className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground h-10"
            >
              <div className=" space-y-3 w-full">
                {/* Logo with Label and Description */}
                <div className="flex items-center gap-2 justify-between">
                  <div className="flex items-center">
                    <div className="flex items-center gap-2">

                      <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0">
                        <svg width="40" height="32" viewBox="0 0 40 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path fill-rule="evenodd" clip-rule="evenodd" d="M15.0386 24.7643L12.3804 27.9555L2.90112 20.3856L5.61333 17.0527L15.0386 24.7643Z" fill="#F97C00" />
                          <path fill-rule="evenodd" clip-rule="evenodd" d="M16.6376 17.8961L19.0462 19.7852L15.6525 23.9412L6.38245 16.4186L18.4862 12.0804C18.6616 12.0129 18.8303 11.9184 18.9989 11.797C19.1676 11.6688 19.3228 11.5271 19.4577 11.3652C19.7681 10.9874 19.903 10.6231 19.849 10.2587C19.7951 9.88767 19.5657 9.54358 19.1541 9.21973C18.7763 8.92287 18.3782 8.80143 17.9532 8.84866C17.5281 8.88914 17.1638 9.0848 16.8737 9.43563C16.705 9.63803 16.6038 9.84044 16.5566 10.0496C16.5161 10.2587 16.5364 10.4814 16.6173 10.7378L12.2994 12.33C11.8136 11.264 11.6382 10.2452 11.7664 9.26021C11.9013 8.28193 12.3466 7.33738 13.0955 6.44006C14.2694 5.02323 15.747 4.2406 17.5349 4.07193C19.316 3.91001 20.969 4.42276 22.487 5.6102C23.9309 6.75041 24.7607 8.15374 24.9766 9.8202C25.1925 11.4934 24.754 12.9777 23.661 14.2866C23.2832 14.7319 22.8379 15.1299 22.3184 15.4605C21.7989 15.7911 21.0095 16.1689 19.9435 16.5805L16.6308 17.8826L16.6376 17.8961Z" fill="#000823" />
                          <path d="M26.1641 27.9556H13.6825L20.0312 20.2238L26.1641 27.9556Z" fill="#000823" />
                          <path fill-rule="evenodd" clip-rule="evenodd" d="M33.4506 19.7582C33.5518 20.7297 32.9986 21.681 32.0473 22.0454C30.9138 22.4772 29.6387 21.9104 29.2069 20.777C28.7751 19.6435 29.3418 18.3684 30.4753 17.9366C31.4266 17.5722 32.4791 17.9163 33.0458 18.7057L38.477 16.6344C36.7295 12.8765 32.3509 11.0548 28.4175 12.5594C24.3087 14.1314 22.2509 18.7327 23.8229 22.8347C25.3949 26.9435 29.9962 29.0013 34.0983 27.4293C38.0317 25.9248 40.0827 21.6473 38.875 17.6869L33.4439 19.7582H33.4506Z" fill="#1434CB" />
                          <path d="M2.14548 19.178C3.3304 19.178 4.29096 18.2174 4.29096 17.0325C4.29096 15.8476 3.3304 14.887 2.14548 14.887C0.960564 14.887 0 15.8476 0 17.0325C0 18.2174 0.960564 19.178 2.14548 19.178Z" fill="#F97C00" />
                        </svg>
                      </div>
                      {temporarilyExpanded &&
                        <div className="flex-1 min-w-0">
                          <h2 className="text-sm font-semibold text-foreground truncate">i2c Inc</h2>
                          <p className="text-xs text-muted-foreground truncate">Enterprise</p>
                        </div>
                      }
                    </div>
                  </div>
                </div>
              </div>
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-[--radix-dropdown-menu-trigger-width]" 
           side={isMobile ? "bottom" : "right"}
            align="end"
            sideOffset={4}
            >
            {versions.map((version) => (
              <DropdownMenuItem key={version} onSelect={() => setSelectedVersion(version)}>
                v{version} {version === selectedVersion && <Check className="ml-auto" />}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarProMenu>
  );
}

function NavBottom07() {
  return (
    <SidebarProGroup className="p-0">
      <SidebarProMenu>
        <SidebarProMenuItem
          id="settings-2"
          label="Settings"
          icon={<Settings2 className="w-4 h-4" />}
          path={["settings-2"]}
          labelClassname="text-md text-sidebar-foreground"
        />
        <SidebarProMenuItem
          id="get-help-2"
          label="Get Help"
          icon={<LifeBuoy className="w-4 h-4" />}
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
}: {
  user: typeof dataSidebar07.user;
}) {
  const { isMobile } = useSidebar();

  return (
    <SidebarProMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton
              size="lg"
              className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
            >
              <Avatar className="h-8 w-8 rounded-lg">
                <AvatarImage src={user.avatar} alt={user.name} />
                <AvatarFallback className="rounded-lg">
                  {user.name.substring(0, 2).toUpperCase()}
                </AvatarFallback>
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
                  <AvatarFallback className="rounded-lg">
                    {user.name.substring(0, 2).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate font-semibold">{user.name}</span>
                  <span className="truncate text-xs">{user.email}</span>
                </div>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem>
                <Sparkles />
                Upgrade to Pro
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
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
    </SidebarProMenu>
  );
}

export const SidebarProStory: Story = {
  render: () => {
    const [selectedVersion, setSelectedVersion] = useState(data.versions[0])
    const { toggleSidebar } = useSidebar()
    const [selectedItem, setSelectedItem] = useState<SidebarProMenuItemData | null>(null);
    const [layout, setLayout] = useState<"compact" | "expanded">("expanded");
    const [interactionMode, setInteractionMode] = useState<"hover" | "click">("click");
    const [nestedMode, setNestedMode] = useState<"columns" | "collapsible">("columns");
    const [position, setPosition] = useState<"fixed" | "absolute" | "static">("static");

    const handleItemClick = (item: SidebarProMenuItemData) => {
      setSelectedItem(item);
    };
    return (
      <div className="flex h-screen w-full overflow-hidden">
        <SidebarPro
          layout={layout}
          interactionMode={interactionMode}
          nestedMode={nestedMode}
          position={position}
          onItemClick={handleItemClick}
          logoIcon={<Home className="w-5 h-5 text-primary" />}
          logoTitle="Company"
          logoSubtitle="Enterprise"
        >
          <SidebarProColumn level={0}>
            <SidebarProHeader className="p-2 gap-0">
              <VersionSwitcher1 layout={layout} versions={data.versions} defaultVersion={selectedVersion} />
              <SidebarProHeaderSearch className="mt-2" placeholder="Search here" />
            </SidebarProHeader>
            <SidebarProContent className="border-t-0">
              <SidebarProGroup className="px-2 py-0">
                <SidebarProGroupLabel >Platform</SidebarProGroupLabel>
                <SidebarProMenu>
                  {/* Home */}
                  <SidebarProMenuItem
                    id="home"
                    label="Home"
                    icon={<Home className="w-4 h-4" />}
                    path={["home"]}
                    isShowLabel
                    labelClassname="text-md text-sidebar-foreground"
                  />

                  {/* Documents with nested items */}
                  <SidebarProMenuItem
                    id="documents"
                    label="Documents"
                    icon={<FileText className="w-4 h-4" />}
                    path={["documents"]}
                    isShowLabel
                    isHeading
                  >
                    <SidebarProMenuItem
                      id="projects"
                      label="Projects"
                      icon={<FolderOpen className="w-4 h-4" />}
                      path={["documents", "projects"]}

                    >
                      <SidebarProMenuItem
                        id="project-1"
                        label="Project Alpha"
                        icon={<File className="w-4 h-4" />}
                        path={["documents", "projects", "project-1"]}
                        isHeading
                      />
                      <SidebarProMenuItem
                        id="project-2"
                        label="Project Beta"
                        icon={<File className="w-4 h-4" />}
                        path={["documents", "projects", "project-2"]}
                        isHeading
                      />
                    </SidebarProMenuItem>

                    <SidebarProMenuItem
                      id="templates"
                      label="Templates"
                      icon={<File className="w-4 h-4" />}
                      path={["documents", "templates"]}
                      nestedMode="collapsible"
                    >
                      <SidebarProMenuItem
                        id="template-1"
                        label="Report Template"
                        icon={<File className="w-4 h-4" />}
                        path={["documents", "templates", "template-1"]}
                      />
                      <SidebarProMenuItem
                        id="template-2"
                        label="Invoice Template"
                        icon={<File className="w-4 h-4" />}
                        path={["documents", "templates", "template-2"]}
                      />
                      <SidebarProMenuItem
                        id="template-3"
                        label="Proposal Template"
                        icon={<File className="w-4 h-4" />}
                        path={["documents", "templates", "template-3"]}
                      />
                    </SidebarProMenuItem>

                    <SidebarProMenuItem
                      id="archive"
                      label="Archive"
                      icon={<Database className="w-4 h-4" />}
                      path={["documents", "archive"]}
                    />
                  </SidebarProMenuItem>

                  {/* Users with collapsible mode */}
                  <SidebarProMenuItem
                    id="users"
                    label="Users"
                    icon={<Users className="w-4 h-4" />}
                    path={["users"]}
                    nestedMode="collapsible"
                    isShowLabel
                  >
                    <SidebarProMenuItem
                      id="all-users"
                      label="All Users"
                      icon={<Users className="w-4 h-4" />}
                      path={["users", "all-users"]}
                    />
                    <SidebarProMenuItem
                      id="roles"
                      label="Roles"
                      icon={<Cog className="w-4 h-4" />}
                      path={["users", "roles"]}
                      nestedMode="collapsible"
                    >
                      <SidebarProMenuItem
                        id="roles1"
                        label="Roles1"
                        icon={<Cog className="w-4 h-4" />}
                        path={["users", "roles", 'roles1']}
                      />
                    </SidebarProMenuItem>
                  </SidebarProMenuItem>

                  {/* Analytics */}
                  <SidebarProMenuItem
                    id="analytics"
                    label="Analytics"
                    icon={<BarChart className="w-4 h-4" />}
                    path={["analytics"]}
                    isShowLabel
                  />

                  {/* Settings with collapsible mode */}
                  <SidebarProMenuItem
                    id="settings"
                    label="Settings"
                    icon={<Settings className="w-4 h-4" />}
                    path={["settings"]}
                    nestedMode="collapsible"
                    isShowLabel
                  >
                    <SidebarProMenuItem
                      id="general"
                      label="General"
                      icon={<Cog className="w-4 h-4" />}
                      path={["settings", "general"]}
                    />
                    <SidebarProMenuItem
                      id="security"
                      label="Security"
                      icon={<Cog className="w-4 h-4" />}
                      path={["settings", "security"]}
                    />
                  </SidebarProMenuItem>
                </SidebarProMenu>
              </SidebarProGroup>
            </SidebarProContent>
            <SidebarProFooter>
              <NavBottom07 />
              <NavUser07 user={dataSidebar07.user} />
            </SidebarProFooter>
          </SidebarProColumn>

        </SidebarPro>

        <main className="flex-1 p-8 bg-background overflow-auto">
          <SidebarTrigger onClick={(e) => {
            setLayout(layout === "compact" ? "expanded" : "compact")
          }} />
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-4 mb-8">
              <div>
                <h1 className="text-4xl font-bold text-foreground mb-2">SidebarPro Navigation</h1>
                <p className="text-lg text-muted-foreground">Fully composable sidebar with nested menu items</p>
              </div>
            </div>

            <ConfigurationPanel
              toggleSidebar={toggleSidebar}
              layout={layout}
              interactionMode={interactionMode}
              nestedMode={nestedMode}
              position={position}
              onLayoutChange={setLayout}
              onInteractionModeChange={setInteractionMode}
              onNestedModeChange={setNestedMode}
              onPositionChange={setPosition}
            />

            {selectedItem ? (
              <div className="bg-card border border-border rounded-lg p-6 shadow-sm animate-fade-in">
                <h2 className="text-2xl font-semibold mb-4 text-foreground">Selected Item</h2>
                <div className="space-y-3">
                  <div>
                    <span className="text-sm font-medium text-muted-foreground">Item:</span>
                    <p className="text-lg mt-1 flex items-center gap-2">
                      {selectedItem.icon}
                      <span>{selectedItem.label}</span>
                    </p>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-muted-foreground">Path:</span>
                    <p className="text-lg mt-1 font-mono text-primary">{selectedItem.path.join(" → ")}</p>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-muted-foreground">ID:</span>
                    <p className="text-lg mt-1 font-mono">{selectedItem.id}</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-card border border-border rounded-lg p-12 text-center shadow-sm">
                <div className="text-6xl mb-4">👆</div>
                <p className="text-lg text-muted-foreground">Select an item from the sidebar to see details here</p>
              </div>
            )}

            <div className="mt-12 space-y-6">
              <section className="bg-card border border-border rounded-lg p-6 shadow-sm">
                <h3 className="text-xl font-semibold mb-3 text-foreground">Composition Pattern</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start">
                    <span className="mr-2">✓</span>
                    <span>Build menu structure with JSX components</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">✓</span>
                    <span>Nest SidebarProMenuItem for sub-items</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">✓</span>
                    <span>Customize header and footer with your own components</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">✓</span>
                    <span>Use Lucide icons or any React component as icons</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">✓</span>
                    <span>Full control over layout and structure</span>
                  </li>
                </ul>
              </section>

              <section className="bg-card border border-border rounded-lg p-6 shadow-sm">
                <h3 className="text-xl font-semibold mb-3 text-foreground">Features</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start">
                    <span className="mr-2">✓</span>
                    <span>Multi-level nested navigation with unlimited depth</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">✓</span>
                    <span>Horizontal scrolling columns with smooth animations</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">✓</span>
                    <span>Click-based navigation with optional hover mode</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">✓</span>
                    <span>Expanded and compact layout options</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">✓</span>
                    <span>Responsive mobile layout with toggle</span>
                  </li>
                </ul>
              </section>
            </div>
          </div>
        </main>
      </div>
    )
  }
}


export const SidebarProWithSearch: Story = {
  render: () => {
    const [selectedVersion, setSelectedVersion] = useState(data.versions[0])

    const [selectedItem, setSelectedItem] = useState<SidebarProMenuItemData | null>(null);
    const [layout, setLayout] = useState<"compact" | "expanded">("expanded");
    const [interactionMode, setInteractionMode] = useState<"hover" | "click">("click");

    const handleItemClick = (item: SidebarProMenuItemData) => {
      setSelectedItem(item);
    };
    return (
      <div className="flex h-screen w-full overflow-hidden">
        <SidebarPro
          layout={layout}
          interactionMode={interactionMode}
          nestedMode={"columns"}
          position={"static"}
          onItemClick={handleItemClick}
          logoIcon={<Home className="w-5 h-5 text-primary" />}
          logoTitle="Company"
          logoSubtitle="Enterprise"
        >
          <SidebarProColumn level={0}>
            <SidebarProHeader className="p-2 gap-0">
              <VersionSwitcher1 layout={layout} versions={data.versions} defaultVersion={selectedVersion} />
              <SidebarProHeaderSearch className="mt-2" placeholder="Search here" />
            </SidebarProHeader>
            <SidebarProContent className="border-t-0">
              <SidebarProGroup className="px-2 py-0">
                <SidebarProGroupLabel >Platform</SidebarProGroupLabel>
                <SidebarProMenu>
                  {/* Home */}
                  <SidebarProMenuItem
                    id="home"
                    label="Home"
                    icon={<Home className="w-4 h-4" />}
                    path={["home"]}
                    isShowLabel
                    labelClassname="text-md text-sidebar-foreground"
                  />

                  {/* Documents with nested items */}
                  <SidebarProMenuItem
                    id="documents"
                    label="Documents"
                    icon={<FileText className="w-4 h-4" />}
                    path={["documents"]}
                    isShowLabel
                    isHeading
                  >
                    <SidebarProMenuItem
                      id="projects"
                      label="Projects"
                      icon={<FolderOpen className="w-4 h-4" />}
                      path={["documents", "projects"]}

                    >
                      <SidebarProMenuItem
                        id="project-1"
                        label="Project Alpha"
                        icon={<File className="w-4 h-4" />}
                        path={["documents", "projects", "project-1"]}
                        isHeading
                      />
                      <SidebarProMenuItem
                        id="project-2"
                        label="Project Beta"
                        icon={<File className="w-4 h-4" />}
                        path={["documents", "projects", "project-2"]}
                        isHeading
                      />
                    </SidebarProMenuItem>

                    <SidebarProMenuItem
                      id="templates"
                      label="Templates"
                      icon={<File className="w-4 h-4" />}
                      path={["documents", "templates"]}
                      nestedMode="collapsible"
                    >
                      <SidebarProMenuItem
                        id="template-1"
                        label="Report Template"
                        icon={<File className="w-4 h-4" />}
                        path={["documents", "templates", "template-1"]}
                      />
                      <SidebarProMenuItem
                        id="template-2"
                        label="Invoice Template"
                        icon={<File className="w-4 h-4" />}
                        path={["documents", "templates", "template-2"]}
                      />
                      <SidebarProMenuItem
                        id="template-3"
                        label="Proposal Template"
                        icon={<File className="w-4 h-4" />}
                        path={["documents", "templates", "template-3"]}
                      />
                    </SidebarProMenuItem>

                    <SidebarProMenuItem
                      id="archive"
                      label="Archive"
                      icon={<Database className="w-4 h-4" />}
                      path={["documents", "archive"]}
                    />
                  </SidebarProMenuItem>

                  {/* Users with collapsible mode */}
                  <SidebarProMenuItem
                    id="users"
                    label="Users"
                    icon={<Users className="w-4 h-4" />}
                    path={["users"]}
                    nestedMode="collapsible"
                    isShowLabel
                  >
                    <SidebarProMenuItem
                      id="all-users"
                      label="All Users"
                      icon={<Users className="w-4 h-4" />}
                      path={["users", "all-users"]}
                    />
                    <SidebarProMenuItem
                      id="roles"
                      label="Roles"
                      icon={<Cog className="w-4 h-4" />}
                      path={["users", "roles"]}
                      nestedMode="collapsible"
                    >
                      <SidebarProMenuItem
                        id="roles1"
                        label="Roles1"
                        icon={<Cog className="w-4 h-4" />}
                        path={["users", "roles", 'roles1']}
                      />
                    </SidebarProMenuItem>
                  </SidebarProMenuItem>

                  {/* Analytics */}
                  <SidebarProMenuItem
                    id="analytics"
                    label="Analytics"
                    icon={<BarChart className="w-4 h-4" />}
                    path={["analytics"]}
                    isShowLabel
                  />

                  {/* Settings with collapsible mode */}
                  <SidebarProMenuItem
                    id="settings"
                    label="Settings"
                    icon={<Settings className="w-4 h-4" />}
                    path={["settings"]}
                    nestedMode="collapsible"
                    isShowLabel
                  >
                    <SidebarProMenuItem
                      id="general"
                      label="General"
                      icon={<Cog className="w-4 h-4" />}
                      path={["settings", "general"]}
                    />
                    <SidebarProMenuItem
                      id="security"
                      label="Security"
                      icon={<Cog className="w-4 h-4" />}
                      path={["settings", "security"]}
                    />
                  </SidebarProMenuItem>
                </SidebarProMenu>
              </SidebarProGroup>
            </SidebarProContent>
            <SidebarProFooter>
              <NavBottom07 />
              <NavUser07 user={dataSidebar07.user} />
            </SidebarProFooter>
          </SidebarProColumn>

        </SidebarPro>

        <main className="flex-1 p-8 bg-background overflow-auto">
          <SidebarTrigger onClick={(e) => {
            setLayout(layout === "compact" ? "expanded" : "compact")
          }} />

        </main>
      </div>
    )
  }
}

export const SidebarProPinnedSidebar: Story = {
  render: () => {
    const [selectedVersion, setSelectedVersion] = useState(data.versions[0])

    const [selectedItem, setSelectedItem] = useState<SidebarProMenuItemData | null>(null);
    const [layout, setLayout] = useState<"compact" | "expanded">("expanded");
    const [interactionMode, setInteractionMode] = useState<"hover" | "click">("click");

    const handleItemClick = (item: SidebarProMenuItemData) => {
      setSelectedItem(item);
    };
    return (
      <div className="flex h-screen w-full overflow-hidden">
        <SidebarPro
          layout={layout}
          interactionMode={interactionMode}
          nestedMode={"columns"}
          position={"static"}
          onItemClick={handleItemClick}
          logoIcon={<Home className="w-5 h-5 text-primary" />}
          logoTitle="Company"
          logoSubtitle="Enterprise"
        >
          <SidebarProColumn level={0}>
            <SidebarProHeader className="p-2 gap-0">
              <VersionSwitcher1 layout={layout} versions={data.versions} defaultVersion={selectedVersion} />
              <SidebarProHeaderSearch className="mt-2" placeholder="Search here" />
            </SidebarProHeader>
            <SidebarProContent className="border-t-0">
              <SidebarProGroup className="px-2 py-0">
                <SidebarProGroupLabel >Platform</SidebarProGroupLabel>
                <SidebarProMenu>
                  {/* Home */}
                  <SidebarProMenuItem
                    id="home"
                    label="Home"
                    icon={<Home className="w-4 h-4" />}
                    path={["home"]}
                    isShowLabel
                    labelClassname="text-md text-sidebar-foreground"
                  />

                  {/* Documents with nested items */}
                  <SidebarProMenuItem
                    id="documents"
                    label="Documents"
                    icon={<FileText className="w-4 h-4" />}
                    path={["documents"]}
                    isShowLabel
                    isHeading
                  >
                    <SidebarProMenuItem
                      id="projects"
                      label="Projects"
                      icon={<FolderOpen className="w-4 h-4" />}
                      path={["documents", "projects"]}

                    >
                      <SidebarProMenuItem
                        id="project-1"
                        label="Project Alpha"
                        icon={<File className="w-4 h-4" />}
                        path={["documents", "projects", "project-1"]}
                        isHeading
                      />
                      <SidebarProMenuItem
                        id="project-2"
                        label="Project Beta"
                        icon={<File className="w-4 h-4" />}
                        path={["documents", "projects", "project-2"]}
                        isHeading
                      />
                    </SidebarProMenuItem>

                    <SidebarProMenuItem
                      id="templates"
                      label="Templates"
                      icon={<File className="w-4 h-4" />}
                      path={["documents", "templates"]}
                      nestedMode="collapsible"
                    >
                      <SidebarProMenuItem
                        id="template-1"
                        label="Report Template"
                        icon={<File className="w-4 h-4" />}
                        path={["documents", "templates", "template-1"]}
                      />
                      <SidebarProMenuItem
                        id="template-2"
                        label="Invoice Template"
                        icon={<File className="w-4 h-4" />}
                        path={["documents", "templates", "template-2"]}
                      />
                      <SidebarProMenuItem
                        id="template-3"
                        label="Proposal Template"
                        icon={<File className="w-4 h-4" />}
                        path={["documents", "templates", "template-3"]}
                      />
                    </SidebarProMenuItem>

                    <SidebarProMenuItem
                      id="archive"
                      label="Archive"
                      icon={<Database className="w-4 h-4" />}
                      path={["documents", "archive"]}
                    />
                  </SidebarProMenuItem>

                  {/* Users with collapsible mode */}
                  <SidebarProMenuItem
                    id="users"
                    label="Users"
                    icon={<Users className="w-4 h-4" />}
                    path={["users"]}
                    nestedMode="collapsible"
                    isShowLabel
                  >
                    <SidebarProMenuItem
                      id="all-users"
                      label="All Users"
                      icon={<Users className="w-4 h-4" />}
                      path={["users", "all-users"]}
                    />
                    <SidebarProMenuItem
                      id="roles"
                      label="Roles"
                      icon={<Cog className="w-4 h-4" />}
                      path={["users", "roles"]}
                      nestedMode="collapsible"
                    >
                      <SidebarProMenuItem
                        id="roles1"
                        label="Roles1"
                        icon={<Cog className="w-4 h-4" />}
                        path={["users", "roles", 'roles1']}
                      />
                    </SidebarProMenuItem>
                  </SidebarProMenuItem>

                  {/* Analytics */}
                  <SidebarProMenuItem
                    id="analytics"
                    label="Analytics"
                    icon={<BarChart className="w-4 h-4" />}
                    path={["analytics"]}
                    isShowLabel
                  />

                  {/* Settings with collapsible mode */}
                  <SidebarProMenuItem
                    id="settings"
                    label="Settings"
                    icon={<Settings className="w-4 h-4" />}
                    path={["settings"]}
                    nestedMode="collapsible"
                    isShowLabel
                  >
                    <SidebarProMenuItem
                      id="general"
                      label="General"
                      icon={<Cog className="w-4 h-4" />}
                      path={["settings", "general"]}
                    />
                    <SidebarProMenuItem
                      id="security"
                      label="Security"
                      icon={<Cog className="w-4 h-4" />}
                      path={["settings", "security"]}
                    />
                  </SidebarProMenuItem>
                </SidebarProMenu>
              </SidebarProGroup>
            </SidebarProContent>
            <div className="border-t border-sidebar-border p-2">
              <SidebarProPinButton />
            </div>
            <SidebarProFooter >

              <NavBottom07 />
              <NavUser07 user={dataSidebar07.user} />
            </SidebarProFooter>
          </SidebarProColumn>

        </SidebarPro>

        <main className="flex-1 p-8 bg-background overflow-auto">
          <SidebarTrigger onClick={(e) => {
            setLayout(layout === "compact" ? "expanded" : "compact")
          }} />

        </main>
      </div>
    )
  }
}


export const SidebarProCompact: Story = {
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
          position={"static"}
          onItemClick={handleItemClick}
          logoIcon={<Home className="w-5 h-5 text-primary" />}
          logoTitle="Company"
          logoSubtitle="Enterprise"
        >
          <SidebarProColumn level={0}>
            <SidebarProHeader className="p-2 gap-0">
              <VersionSwitcher1 layout={layout} versions={data.versions} defaultVersion={selectedVersion} />
              <SidebarProHeaderSearch className="mt-2" placeholder="Search here" />
            </SidebarProHeader>
            <SidebarProContent className="border-t-0">
              <SidebarProGroup className="px-2 py-0">
                <SidebarProGroupLabel >Platform</SidebarProGroupLabel>
                <SidebarProMenu>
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
            <div className="border-t flex items-center justify-center border-sidebar-border  text-center">
              <SidebarProPinButton />
            </div>
            <SidebarProFooter >
              <NavBottom07 />
              <NavUser07 user={dataSidebar07.user} />
            </SidebarProFooter>
          </SidebarProColumn>

        </SidebarPro>

        <main className="flex-1 p-8 bg-background overflow-auto">
          {/* <SidebarTrigger /> */}

        </main>
      </div>
    )
  }
}


export const SidebarProClicked: Story = {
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
          position={"static"}
          onItemClick={handleItemClick}
          logoIcon={<Home className="w-5 h-5 text-primary" />}
          logoTitle="Company"
          logoSubtitle="Enterprise"
        >
          <SidebarProColumn level={0}>
            <SidebarProHeader className="p-2 gap-0">
              <VersionSwitcher1 layout={layout} versions={data.versions} defaultVersion={selectedVersion} />
              <SidebarProHeaderSearch className="mt-2" placeholder="Search here" />
            </SidebarProHeader>
            <SidebarProContent className="border-t-0">
              <SidebarProGroup className="px-2 py-0">
                <SidebarProGroupLabel >Platform</SidebarProGroupLabel>
                <SidebarProMenu>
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
            <div className="border-t flex items-center justify-center border-sidebar-border  text-center">
              <SidebarProPinButton />
            </div>
            <SidebarProFooter >
              <NavBottom07 />
              <NavUser07 user={dataSidebar07.user} />
            </SidebarProFooter>
          </SidebarProColumn>

        </SidebarPro>

        <main className="flex-1 p-8 bg-background overflow-auto">
          {/* <SidebarTrigger /> */}

        </main>
      </div>
    )
  }
}




// Move CollapsedDemo below itemsWithIcons and itemsWithoutIcons declarations
    // ...existing code...
// ...existing code...
// ...existing code...
// ...existing code...
import type { Meta, StoryObj } from "@storybook/react"
import { Home, FileText, Settings, Users, BarChart } from "lucide-react"
import { SidebarExtended, SidebarGroup } from "../../../components/extended/sidebar-extended"
import { SidebarProvider, SidebarInset, SidebarTrigger } from "../../../components/ui/sidebar"

const meta: Meta<typeof SidebarExtended> = {
  title: "Components/Extended/Sidebar",
  component: SidebarExtended,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "An extended sidebar component with menu items and a customizable footer with avatar, name, info, and dropdown menu.",
      },
    },
  },
  // Minimal provider decorator – stories that need the layout can add their own decorator
  decorators: [
    // Provide a consistent layout for stories: sidebar area (Story) + main content inset.
    (Story) => (
      <SidebarProvider>
        <div className="flex h-screen w-full">
            <Story />
            {/* Add left padding to the inset when the sidebar is collapsed so the header lines up with content.
                Use a calc based on the sidebar icon width variable so it matches the rail exactly. */}
            <SidebarInset className="flex-1 pl-4 md:peer-data-[state=collapsed]:pl-[calc(var(--sidebar-width-icon)+1rem)]">
              <header className="flex h-16 shrink-0 items-center gap-3 border-b pl-4 pr-4">
                <SidebarTrigger className="-ml-1" />
                <div className="flex items-center gap-3">
                  <span className="font-semibold">Main Content</span>
                </div>
              </header>
            <div className="flex flex-1 flex-col gap-4 p-4">
              <div className="min-h-[100vh] flex-1 rounded-xl bg-muted/50 p-4">
                <p className="text-muted-foreground">Main content area for story preview.</p>
              </div>
            </div>
          </SidebarInset>
        </div>
      </SidebarProvider>
    ),
  ],
  argTypes: {
    items: {
      description: "Array of sidebar menu items",
      control: { type: "object" },
      table: {
        type: { summary: "SidebarMenuItem[]" },
      },
    },
    avatarImage: {
      description: "Avatar image URL for footer",
      control: { type: "text" },
      table: {
        type: { summary: "string" },
        defaultValue: { summary: "https://github.com/shadcn.png" },
      },
    },
    name: {
      description: "Name for footer",
      control: { type: "text" },
      table: {
        type: { summary: "string" },
        defaultValue: { summary: "shadcn" },
      },
    },
    info: {
      description: "Info (email, version, etc) for footer",
      control: { type: "text" },
      table: {
        type: { summary: "string" },
        defaultValue: { summary: "v1.0.0" },
      },
    },
    showFooterDropdown: {
      description: "Show/hide dropdown menu in footer",
      control: { type: "boolean" },
      table: {
        type: { summary: "boolean" },
  defaultValue: { summary: "true" },
      },
    },
    // note: per-story custom decorators are used to control defaultOpen
  },
}

export default meta
type Story = StoryObj<typeof SidebarExtended>


// Sample items with icons
const itemsWithIcons = [
  {
    title: "Dashboard",
    url: "/dashboard",
    icon: Home,
  },
  {
    title: "Projects",
    url: "/projects",
    icon: FileText,
    items: [
      { title: "Active Projects", url: "/projects/active" },
      { title: "Archived Projects", url: "/projects/archived" },
      { title: "Templates", url: "/projects/templates" },
    ],
  },
  {
    title: "Team",
    url: "/team",
    icon: Users,
    items: [
      { title: "Members", url: "/team/members" },
      { title: "Roles", url: "/team/roles" },
      { title: "Permissions", url: "/team/permissions" },
    ],
  },
  {
    title: "Reports",
    url: "/reports",
    icon: BarChart,
    items: [
      { title: "Sales", url: "/reports/sales" },
      { title: "Traffic", url: "/reports/traffic" },
      { title: "Conversions", url: "/reports/conversions" },
    ],
  },
  {
    title: "Settings",
    url: "/settings",
    icon: Settings,
    items: [
      { title: "General", url: "/settings/general" },
      { title: "Security", url: "/settings/security" },
      { title: "Integrations", url: "/settings/integrations" },
    ],
  },
];

// Sample items without icons
const itemsWithoutIcons = [
  {
    title: "Dashboard",
    url: "/dashboard",
  },
  {
    title: "Projects",
    url: "/projects",
    items: [
      { title: "Active Projects", url: "/projects/active" },
      { title: "Archived Projects", url: "/projects/archived" },
      { title: "Templates", url: "/projects/templates" },
    ],
  },
  {
    title: "Team",
    url: "/team",
    items: [
      { title: "Members", url: "/team/members" },
      { title: "Roles", url: "/team/roles" },
      { title: "Permissions", url: "/team/permissions" },
    ],
  },
  {
    title: "Reports",
    url: "/reports",
    items: [
      { title: "Sales", url: "/reports/sales" },
      { title: "Traffic", url: "/reports/traffic" },
      { title: "Conversions", url: "/reports/conversions" },
    ],
  },
  {
    title: "Settings",
    url: "/settings",
    items: [
      { title: "General", url: "/settings/general" },
      { title: "Security", url: "/settings/security" },
      { title: "Integrations", url: "/settings/integrations" },
    ],
  },
];

export const Playground: Story = {
  render: (args) => (
    <SidebarExtended
      items={args.items}
      avatarImage={args.avatarImage}
      name={args.name}
      info={args.info}
      showFooterDropdown={args.showFooterDropdown}
      searchPlaceholder={args.searchPlaceholder}
      showSearch={args.showSearch}
      showShadcnHeader={args.showShadcnHeader}
      shadcnHeaderAvatar={args.shadcnHeaderAvatar}
      shadcnHeaderName={args.shadcnHeaderName}
    />
  ),
  parameters: {
    docs: {
      description: {
        story: "Interactive playground to test sidebar menu and footer props. Try changing the controls below!",
      },
    },
  },
  args: {
    items: itemsWithIcons,
    avatarImage: "https://github.com/shadcn.png",
    name: "shadcn",
    info: "v1.0.0",
    showFooterDropdown: true,
    searchPlaceholder: "Search...",
    showSearch: true,
    showShadcnHeader: false,
    shadcnHeaderAvatar: "https://github.com/shadcn.png",
    shadcnHeaderName: "C4 Design System",
  },
}

export const WithIcons: Story = {
  render: (args) => (
    <SidebarExtended
      items={args.items}
      avatarImage={args.avatarImage}
      name={args.name}
      info={args.info}
      showFooterDropdown={args.showFooterDropdown}
      searchPlaceholder={args.searchPlaceholder}
      showSearch={args.showSearch}
      showShadcnHeader={args.showShadcnHeader}
      shadcnHeaderAvatar={args.shadcnHeaderAvatar}
      shadcnHeaderName={args.shadcnHeaderName}
    />
  ),
  parameters: {
    docs: {
      description: {
        story: "Sidebar with icons only when collapsed.",
      },
    },
  },
  args: {
    items: itemsWithIcons,
    avatarImage: "https://github.com/shadcn.png",
    name: "shadcn",
    info: "v1.0.0",
    showFooterDropdown: true,
    searchPlaceholder: "Search...",
    showSearch: true,
    showShadcnHeader: false,
    shadcnHeaderAvatar: "https://github.com/shadcn.png",
    shadcnHeaderName: "C4 Design System",
  },
}





export const WithoutIcons: Story = {
  parameters: {
    docs: {
      description: {
        story: "Sidebar without icons, showing only text labels and footer.",
      },
    },
  },
  args: {
    items: itemsWithoutIcons,
    avatarImage: "https://github.com/shadcn.png",
    name: "Documentation",
    info: "v1.0.0",
    showFooterDropdown: false,
    searchPlaceholder: "Search...",
    showSearch: true,
    showShadcnHeader: false,
    shadcnHeaderAvatar: "https://github.com/shadcn.png",
    shadcnHeaderName: "C4 Design System",
  },
}

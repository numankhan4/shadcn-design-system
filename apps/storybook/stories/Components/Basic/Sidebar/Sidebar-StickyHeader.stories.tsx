import type { Meta, StoryObj } from "@storybook/react-vite";
import * as React from "react";
import {
	SidebarProvider,
	Sidebar,
	SidebarContent,
	SidebarHeader,
	SidebarInset,
	SidebarMenu,
	SidebarMenuButton,
	SidebarMenuItem,
	SidebarRail,
	SidebarTrigger,
	SidebarGroup,
	SidebarGroupContent,
} from '@c4/reactui';
import { Separator } from '@c4/reactui';
import { GalleryVerticalEnd, Home, BarChart, Users, Settings } from "@c4/shad-icons";

const meta = {
	title: "Components/Basic/Sidebar",
	component: Sidebar,
	parameters: {
		layout: "fullscreen",
	},
} satisfies Meta<typeof Sidebar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const StickyHeader: Story = {
	render: (args) => {
		return (
			<div className="flex flex-col h-175 w-full">
				<header className="sticky top-0 z-50 flex h-16 items-center gap-4 border-b bg-background px-6 shrink-0">
					<GalleryVerticalEnd className="h-6 w-6" />
					<h1 className="text-xl font-semibold">Acme Inc</h1>
					<nav className="ml-auto flex items-center gap-4">
						<div className="text-sm font-medium hover:text-primary transition-colors cursor-pointer">Products</div>
						<div className="text-sm font-medium hover:text-primary transition-colors cursor-pointer">Pricing</div>
						<div className="text-sm font-medium hover:text-primary transition-colors cursor-pointer">About</div>
					</nav>
				</header>
				<div className="flex-1 flex overflow-hidden">
					<SidebarProvider>
						<Sidebar side={args.side} variant={args.variant} collapsible={args.collapsible}>
							<SidebarHeader className="p-4">
								<h2 className="text-lg font-semibold">Dashboard</h2>
							</SidebarHeader>
							<SidebarContent>
								<SidebarGroup>
									<SidebarGroupContent>
										<SidebarMenu>
											<SidebarMenuItem>
												<SidebarMenuButton>
													<Home className="h-4 w-4" />
													<span>Overview</span>
												</SidebarMenuButton>
											</SidebarMenuItem>
											<SidebarMenuItem>
												<SidebarMenuButton>
													<BarChart className="h-4 w-4" />
													<span>Analytics</span>
												</SidebarMenuButton>
											</SidebarMenuItem>
											<SidebarMenuItem>
												<SidebarMenuButton>
													<Users className="h-4 w-4" />
													<span>Team</span>
												</SidebarMenuButton>
											</SidebarMenuItem>
											<SidebarMenuItem>
												<SidebarMenuButton>
													<Settings className="h-4 w-4" />
													<span>Settings</span>
												</SidebarMenuButton>
											</SidebarMenuItem>
										</SidebarMenu>
									</SidebarGroupContent>
								</SidebarGroup>
							</SidebarContent>
							<SidebarRail />
						</Sidebar>
						<SidebarInset>
							<div className="flex h-16 shrink-0 items-center gap-2 border-b px-4">
								<SidebarTrigger />
								<Separator orientation="vertical" className="h-6" />
								<h2 className="text-lg font-semibold">Page Title</h2>
							</div>
							<div className="flex-1 overflow-auto p-6">
								<div className="space-y-4">
									<p className="text-muted-foreground">
										Sidebar with sticky site header above it. The header remains fixed at the top while the sidebar and content scroll independently.
									</p>
									<div className="rounded-lg border border-dashed border-muted-foreground/25 p-4">
										<p className="text-sm text-muted-foreground">Scrollable content area</p>
									</div>
								</div>
							</div>
						</SidebarInset>
					</SidebarProvider>
				</div>
			</div>
		);
	},
	args: {
		side: "left",
		variant: "sidebar",
		collapsible: "offcanvas",
	},
	parameters: {
		docs: {
			description: {
				story: "Sidebar layout with a sticky site header positioned above the sidebar. The header stays fixed at the top while content scrolls.",
			},
			source: {
				code: `import { GalleryVerticalEnd, Home, BarChart, Users, Settings } from "@c4/shad-icons"
import { Separator } from "@c4/reactui"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
} from "@c4/reactui"

export default function StickyHeader() {
  return (
    <div className="flex flex-col h-175 w-full">
      <header className="sticky top-0 z-50 flex h-16 items-center gap-4 border-b bg-background px-6 shrink-0">
        <GalleryVerticalEnd className="h-6 w-6" />
        <h1 className="text-xl font-semibold">Acme Inc</h1>
        <nav className="ml-auto flex items-center gap-4">
          <div className="text-sm font-medium hover:text-primary transition-colors cursor-pointer">Products</div>
          <div className="text-sm font-medium hover:text-primary transition-colors cursor-pointer">Pricing</div>
          <div className="text-sm font-medium hover:text-primary transition-colors cursor-pointer">About</div>
        </nav>
      </header>
      <div className="flex-1 flex overflow-hidden">
        <SidebarProvider>
          <Sidebar side="left" variant="inset" collapsible="offcanvas">
            <SidebarHeader className="p-4">
              <h2 className="text-lg font-semibold">Dashboard</h2>
            </SidebarHeader>
            <SidebarContent>
              <SidebarGroup>
                <SidebarGroupContent>
                  <SidebarMenu>
                    <SidebarMenuItem>
                      <SidebarMenuButton>
                        <Home className="h-4 w-4" />
                        <span>Overview</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                      <SidebarMenuButton>
                        <BarChart className="h-4 w-4" />
                        <span>Analytics</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                      <SidebarMenuButton>
                        <Users className="h-4 w-4" />
                        <span>Team</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                      <SidebarMenuButton>
                        <Settings className="h-4 w-4" />
                        <span>Settings</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>
            </SidebarContent>
            <SidebarRail />
          </Sidebar>
          <SidebarInset>
            <div className="flex h-16 shrink-0 items-center gap-2 border-b px-4">
              <SidebarTrigger />
              <Separator orientation="vertical" className="h-6" />
              <h2 className="text-lg font-semibold">Page Title</h2>
            </div>
            <div className="flex-1 overflow-auto p-6">
              <div className="space-y-4">
                <p className="text-muted-foreground">
                  Sidebar with sticky site header above it. The header remains fixed at the top while the sidebar and content scroll independently.
                </p>
                <div className="rounded-lg border border-dashed border-muted-foreground/25 p-4">
                  <p className="text-sm text-muted-foreground">Scrollable content area</p>
                </div>
              </div>
            </div>
          </SidebarInset>
        </SidebarProvider>
      </div>
    </div>
  )
}`,
			},
		},
	},
};

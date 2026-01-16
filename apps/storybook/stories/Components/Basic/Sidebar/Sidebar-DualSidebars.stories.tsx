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
	SidebarGroup,
	SidebarGroupContent,
	SidebarTrigger,
} from '@c4/reactui';
import { Separator } from '@c4/reactui';
import { Home, Bot, Settings, FileText, Tag } from "@c4/shad-icons";

const meta = {
	title: "Components/Basic/Sidebar",
	component: Sidebar,
	parameters: {
		layout: "fullscreen",
	},
} satisfies Meta<typeof Sidebar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const DualSidebars: Story = {
	render: (args) => {
		return (
			
				<SidebarProvider>
					<Sidebar side="left" variant={args.variant} collapsible={args.collapsible}>
						<SidebarHeader className="border-b p-4">
							<h3 className="font-semibold">Navigation</h3>
						</SidebarHeader>
						<SidebarContent>
							<SidebarGroup>
								<SidebarGroupContent>
									<SidebarMenu>
										<SidebarMenuItem>
											<SidebarMenuButton>
												<Home className="h-4 w-4" />
												<span>Home</span>
											</SidebarMenuButton>
										</SidebarMenuItem>
										<SidebarMenuItem>
											<SidebarMenuButton>
												<Bot className="h-4 w-4" />
												<span>Projects</span>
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
					</Sidebar>
					<SidebarInset>
						<div className="flex h-16 items-center gap-2 border-b px-4">
							<SidebarTrigger />
							<Separator orientation="vertical" className="h-6" />
							<h2 className="text-lg font-semibold">Dual Sidebar Layout</h2>
						</div>
						<div className="flex-1 p-4">
							<p className="text-sm text-muted-foreground">Content area with sidebars on both left and right</p>
						</div>
					</SidebarInset>
					<Sidebar side={args.side} variant={args.variant} collapsible={args.collapsible}>
						<SidebarHeader className="border-b p-4">
							<h3 className="font-semibold">Details</h3>
						</SidebarHeader>
						<SidebarContent>
							<SidebarGroup>
								<SidebarGroupContent>
									<SidebarMenu>
										<SidebarMenuItem>
											<SidebarMenuButton>
												<FileText className="h-4 w-4" />
												<span>Overview</span>
											</SidebarMenuButton>
										</SidebarMenuItem>
										<SidebarMenuItem>
											<SidebarMenuButton>
												<Tag className="h-4 w-4" />
												<span>Metadata</span>
											</SidebarMenuButton>
										</SidebarMenuItem>
									</SidebarMenu>
								</SidebarGroupContent>
							</SidebarGroup>
						</SidebarContent>
					</Sidebar>
				</SidebarProvider>
			
		);
	},
	args: {
		side: "right",
		variant: "sidebar",
		collapsible: "offcanvas",
	},
	parameters: {
		docs: {
			description: {
				story: "Layout with sidebars on both left and right sides for maximum information density.",
			},
			source: {
				code: `import { Home, Bot, Settings, FileText, Tag } from "@c4/shad-icons"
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
  SidebarTrigger,
} from "@c4/reactui"

export default function DualSidebars() {
  return (
    <SidebarProvider>
      <Sidebar side="left" variant="sidebar" collapsible="offcanvas">
        <SidebarHeader className="border-b p-4">
          <h3 className="font-semibold">Navigation</h3>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton>
                    <Home className="h-4 w-4" />
                    <span>Home</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton>
                    <Bot className="h-4 w-4" />
                    <span>Projects</span>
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
      </Sidebar>
      <SidebarInset>
        <div className="flex h-16 items-center gap-2 border-b px-4">
          <SidebarTrigger />
          <Separator orientation="vertical" className="h-6" />
          <h2 className="text-lg font-semibold">Dual Sidebar Layout</h2>
        </div>
        <div className="flex-1 p-4">
          <p className="text-sm text-muted-foreground">Content area with sidebars on both left and right</p>
        </div>
      </SidebarInset>
      <Sidebar side="right" variant="sidebar" collapsible="none">
        <SidebarHeader className="border-b p-4">
          <h3 className="font-semibold">Details</h3>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton>
                    <FileText className="h-4 w-4" />
                    <span>Overview</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton>
                    <Tag className="h-4 w-4" />
                    <span>Metadata</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  )
}`,
			},
		},
	},
};

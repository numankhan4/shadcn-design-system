import type { Meta, StoryObj } from "@storybook/react";
import * as React from "react";
import {
	SidebarProvider,
	Sidebar,
	SidebarContent,
	SidebarHeader,
	SidebarFooter,
	SidebarGroup,
	SidebarGroupLabel,
	SidebarGroupContent,
	SidebarGroupAction,
	SidebarMenu,
	SidebarMenuItem,
	SidebarMenuButton,
	SidebarMenuAction,
	SidebarMenuBadge,
	SidebarMenuSkeleton,
	SidebarMenuSub,
	SidebarMenuSubItem,
	SidebarMenuSubButton,
	SidebarSeparator,
	SidebarTrigger,
	SidebarRail,
	SidebarInset,
	useSidebar,
} from "../../../components/ui/sidebar";
import { Collapsible, CollapsibleTrigger, CollapsibleContent } from "../../../components/ui/collapsible";
import {
	DropdownMenu,
	DropdownMenuTrigger,
	DropdownMenuContent,
	DropdownMenuItem,
} from "../../../components/ui/dropdown-menu";
import { Separator } from "../../../components/ui/separator";
import { Button } from "../../../components/ui/Button";
import { Skeleton } from "../../../components/ui/skeleton";
import {
	Home,
	Inbox,
	Calendar,
	Search,
	Settings,
	User2,
	ChevronDown,
	ChevronUp,
	Plus,
	MoreHorizontal,
} from "lucide-react";

const meta = {
	title: "Components/Basic/Sidebar",
	component: Sidebar,
	tags: ["autodocs"],
	parameters: {
		layout: "fullscreen",
		docs: {
			description: {
				component:
					"A composable, themeable and customizable sidebar component. These stories mirror the shadcn Sidebar documentation examples and are copy-paste ready."
			}
		}
	},
	argTypes: {
		side: {
			control: { type: "radio" },
			options: ["left", "right"],
			description: "The side of the sidebar"
		},
		variant: {
			control: { type: "radio" },
			options: ["sidebar", "floating", "inset"],
			description: "Visual variant of the sidebar"
		},
		collapsible: {
			control: { type: "radio" },
			options: ["offcanvas", "icon", "none"],
			description: "Collapsible behavior"
		}
	}
} satisfies Meta<typeof Sidebar>;

export default meta;
type Story = StoryObj<typeof meta>;

// Utility menu items used across several stories
const Demo = ({ children }: { children: React.ReactNode }) => {
	return (
		<div className="h-[100vh] flex overflow-hidden">
			{children}
		</div>
	);
};

const demoItems = [
	{ title: "Home", url: "#", icon: Home },
	{ title: "Inbox", url: "#", icon: Inbox },
	{ title: "Calendar", url: "#", icon: Calendar },
	{ title: "Search", url: "#", icon: Search },
	{ title: "Settings", url: "#", icon: Settings },
];

// ===== 1. Basic Provider + Empty Sidebar =====
export const Basic: Story = {
	render: () => (
		<Demo>
			<SidebarProvider>
				<Sidebar>
					<SidebarContent>
						<SidebarGroup>
							<SidebarGroupContent>Basic sidebar</SidebarGroupContent>
						</SidebarGroup>
					</SidebarContent>
				</Sidebar>
				<main className="flex-1 p-4">
					<SidebarTrigger />
					<p className="mt-4 text-sm">Content area. Use the trigger to toggle.</p>
				</main>
			</SidebarProvider>
		</Demo>
	),
	parameters: {
		docs: {
			description: {
				story: "Minimal setup with SidebarProvider, Sidebar and SidebarTrigger."
			},
			source: {
				code: `'use client'
import { SidebarProvider, Sidebar, SidebarContent, SidebarTrigger } from "@/components/ui/sidebar";

export default function BasicSidebarDemo() {
	return (
		<SidebarProvider>
			<Sidebar>
				<SidebarContent />
			</Sidebar>
			<main className="p-4">
				<SidebarTrigger />
				<p className="mt-4 text-sm">Content area. Use the trigger to toggle.</p>
			</main>
		</SidebarProvider>
	);
}`
			}
		}
	}
};

// ===== 2. Your First Sidebar (Menu in a Group) =====
export const FirstSidebar: Story = {
	render: () => (
		<Demo>
			<SidebarProvider>
				<Sidebar>
					<SidebarContent>
						<SidebarGroup>
							<SidebarGroupLabel>Application</SidebarGroupLabel>
							<SidebarGroupContent>
								<SidebarMenu>
									{demoItems.map(item => (
										<SidebarMenuItem key={item.title}>
											<SidebarMenuButton asChild>
												<a href={item.url}>
													<item.icon />
													<span>{item.title}</span>
												</a>
											</SidebarMenuButton>
										</SidebarMenuItem>
									))}
								</SidebarMenu>
							</SidebarGroupContent>
						</SidebarGroup>
					</SidebarContent>
				</Sidebar>
				<main className="p-4"><SidebarTrigger /> <p className="text-xs mt-4">Your first sidebar.</p></main>
			</SidebarProvider>
		</Demo>
	),
	parameters: {
		docs: {
			description: { story: "Basic collapsible sidebar with a menu group." },
			source: {
				code: `'use client'
import { SidebarProvider, Sidebar, SidebarContent, SidebarGroup, SidebarGroupLabel, SidebarGroupContent, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarTrigger } from "@/components/ui/sidebar";
import { Home, Inbox, Calendar, Search, Settings } from "lucide-react";

const items = [
	{ title: "Home", url: "#", icon: Home },
	{ title: "Inbox", url: "#", icon: Inbox },
	{ title: "Calendar", url: "#", icon: Calendar },
	{ title: "Search", url: "#", icon: Search },
	{ title: "Settings", url: "#", icon: Settings },
];

export default function FirstSidebarDemo() {
	return (
		<SidebarProvider>
			<Sidebar>
				<SidebarContent>
					<SidebarGroup>
						<SidebarGroupLabel>Application</SidebarGroupLabel>
						<SidebarGroupContent>
							<SidebarMenu>
								{items.map(item => (
									<SidebarMenuItem key={item.title}>
										<SidebarMenuButton asChild>
											<a href={item.url}>
												<item.icon />
												<span>{item.title}</span>
											</a>
										</SidebarMenuButton>
									</SidebarMenuItem>
								))}
							</SidebarMenu>
						</SidebarGroupContent>
					</SidebarGroup>
				</SidebarContent>
			</Sidebar>
			<main className="p-4"><SidebarTrigger /></main>
		</SidebarProvider>
	);
}`
			}
		}
	}
};

// ===== 3. Side Variants (Left vs Right) =====
export const SideVariants: Story = {
	render: () => (
		<Demo>
			<SidebarProvider style={{"--sidebar-width":"15rem"} as React.CSSProperties}>
				<Sidebar side="left">
					<SidebarContent>
						<SidebarGroup>
							<SidebarGroupLabel>Left</SidebarGroupLabel>
							<SidebarGroupContent><p className="px-2 text-xs">Left side sidebar.</p></SidebarGroupContent>
						</SidebarGroup>
					</SidebarContent>
				</Sidebar>
				<Sidebar side="right">
					<SidebarContent>
						<SidebarGroup>
							<SidebarGroupLabel>Right</SidebarGroupLabel>
							<SidebarGroupContent><p className="px-2 text-xs">Right side sidebar.</p></SidebarGroupContent>
						</SidebarGroup>
					</SidebarContent>
				</Sidebar>
				<main className="p-4"><SidebarTrigger /> <p className="text-xs mt-4">Two sidebars for demonstration.</p></main>
			</SidebarProvider>
		</Demo>
	),
	parameters: { 
		docs: { 
			description: { story: "Demonstrates 'side' prop with both left and right sidebars." },
			source: {
				code: `import { SidebarProvider, Sidebar, SidebarContent, SidebarGroup, SidebarGroupLabel, SidebarGroupContent, SidebarTrigger } from "@/components/ui/sidebar";

export default function SideVariantsDemo() {
	return (
		<SidebarProvider>
			<Sidebar side="left">
				<SidebarContent>
					<SidebarGroup>
						<SidebarGroupLabel>Left</SidebarGroupLabel>
						<SidebarGroupContent>
							<p className="px-2 text-xs">Left side sidebar.</p>
						</SidebarGroupContent>
					</SidebarGroup>
				</SidebarContent>
			</Sidebar>
			<Sidebar side="right">
				<SidebarContent>
					<SidebarGroup>
						<SidebarGroupLabel>Right</SidebarGroupLabel>
						<SidebarGroupContent>
							<p className="px-2 text-xs">Right side sidebar.</p>
						</SidebarGroupContent>
					</SidebarGroup>
				</SidebarContent>
			</Sidebar>
			<main className="p-4"><SidebarTrigger /></main>
		</SidebarProvider>
	);
}`
			}
		} 
	}
};

// ===== 4. Floating Variant =====
export const FloatingVariant: Story = {
	render: () => (
		<SidebarProvider>
			<Sidebar variant="floating">
				<SidebarContent>
					<SidebarGroup>
						<SidebarGroupLabel>Floating</SidebarGroupLabel>
						<SidebarGroupContent><p className="px-2 text-xs">Has rounded & shadow.</p></SidebarGroupContent>
					</SidebarGroup>
				</SidebarContent>
			</Sidebar>
			<main className="p-4"><SidebarTrigger /> <p className="mt-4 text-xs">Floating variant.</p></main>
		</SidebarProvider>
	),
	parameters: { 
		docs: { 
			description: { story: "Uses variant='floating' for elevated appearance." },
			source: {
				code: `import { SidebarProvider, Sidebar, SidebarContent, SidebarGroup, SidebarGroupLabel, SidebarGroupContent, SidebarTrigger } from "@/components/ui/sidebar";

export default function FloatingVariantDemo() {
	return (
		<SidebarProvider>
			<Sidebar variant="floating">
				<SidebarContent>
					<SidebarGroup>
						<SidebarGroupLabel>Floating</SidebarGroupLabel>
						<SidebarGroupContent>
							<p className="px-2 text-xs">Has rounded & shadow.</p>
						</SidebarGroupContent>
					</SidebarGroup>
				</SidebarContent>
			</Sidebar>
			<main className="p-4"><SidebarTrigger /></main>
		</SidebarProvider>
	);
}`
			}
		} 
	}
};

// ===== 5. Inset Variant with SidebarInset =====
export const InsetVariant: Story = {
	render: () => (
		<SidebarProvider>
			<Sidebar variant="inset">
				<SidebarContent />
			</Sidebar>
			<SidebarInset className="p-4">
				<SidebarTrigger />
				<p className="mt-4 text-xs">Main content wrapped in SidebarInset when using inset variant.</p>
			</SidebarInset>
		</SidebarProvider>
	),
	parameters: { 
		docs: { 
			description: { story: "Inset variant requires wrapping main content in <SidebarInset>." },
			source: {
				code: `import { SidebarProvider, Sidebar, SidebarContent, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";

export default function InsetVariantDemo() {
	return (
		<SidebarProvider>
			<Sidebar variant="inset">
				<SidebarContent />
			</Sidebar>
			<SidebarInset className="p-4">
				<SidebarTrigger />
				<p className="mt-4 text-xs">Main content wrapped in SidebarInset.</p>
			</SidebarInset>
		</SidebarProvider>
	);
}`
			}
		} 
	}
};

// ===== 6. Collapsible Offcanvas =====
export const CollapsibleOffcanvas: Story = {
	render: () => (
		<SidebarProvider defaultOpen={true}>
			<Sidebar collapsible="offcanvas">
				<SidebarContent>
					<SidebarGroup>
						<SidebarGroupLabel>Offcanvas</SidebarGroupLabel>
						<SidebarGroupContent><p className="px-2 text-xs">Slides fully in/out.</p></SidebarGroupContent>
					</SidebarGroup>
				</SidebarContent>
			</Sidebar>
			<main className="p-4"><SidebarTrigger /> <p className="mt-4 text-xs">Toggle to see slide.</p></main>
		</SidebarProvider>
	),
	parameters: { 
		docs: { 
			description: { story: "Collapsible mode 'offcanvas' slides the entire sidebar." },
			source: {
				code: `import { SidebarProvider, Sidebar, SidebarContent, SidebarGroup, SidebarGroupLabel, SidebarGroupContent, SidebarTrigger } from "@/components/ui/sidebar";

export default function CollapsibleOffcanvasDemo() {
	return (
		<SidebarProvider defaultOpen={true}>
			<Sidebar collapsible="offcanvas">
				<SidebarContent>
					<SidebarGroup>
						<SidebarGroupLabel>Offcanvas</SidebarGroupLabel>
						<SidebarGroupContent>
							<p className="px-2 text-xs">Slides fully in/out.</p>
						</SidebarGroupContent>
					</SidebarGroup>
				</SidebarContent>
			</Sidebar>
			<main className="p-4"><SidebarTrigger /></main>
		</SidebarProvider>
	);
}`
			}
		} 
	}
};

// ===== 7. Collapsible Icon =====
export const CollapsibleIcon: Story = {
	render: () => (
		<SidebarProvider defaultOpen={true}>
			<Sidebar collapsible="icon">
				<SidebarContent>
					<SidebarGroup>
						<SidebarGroupLabel>Icon Mode</SidebarGroupLabel>
						<SidebarGroupContent>
							<SidebarMenu>
								{demoItems.map(item => (
									<SidebarMenuItem key={item.title}>
										<SidebarMenuButton tooltip={item.title} asChild>
											<a href={item.url}>
												<item.icon />
												<span>{item.title}</span>
											</a>
										</SidebarMenuButton>
									</SidebarMenuItem>
								))}
							</SidebarMenu>
						</SidebarGroupContent>
					</SidebarGroup>
				</SidebarContent>
				<SidebarRail />
			</Sidebar>
			<main className="p-4"><SidebarTrigger /> <p className="mt-4 text-xs">Collapse to icon width.</p></main>
		</SidebarProvider>
	),
	parameters: { 
		docs: { 
			description: { story: "'icon' collapsible shrinks sidebar to icon rail width." },
			source: {
				code: `import { SidebarProvider, Sidebar, SidebarContent, SidebarGroup, SidebarGroupLabel, SidebarGroupContent, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarRail, SidebarTrigger } from "@/components/ui/sidebar";
import { Home, Inbox, Calendar, Search, Settings } from "lucide-react";

const items = [
	{ title: "Home", url: "#", icon: Home },
	{ title: "Inbox", url: "#", icon: Inbox },
	{ title: "Calendar", url: "#", icon: Calendar },
	{ title: "Search", url: "#", icon: Search },
	{ title: "Settings", url: "#", icon: Settings },
];

export default function CollapsibleIconDemo() {
	return (
		<SidebarProvider defaultOpen={true}>
			<Sidebar collapsible="icon">
				<SidebarContent>
					<SidebarGroup>
						<SidebarGroupLabel>Icon Mode</SidebarGroupLabel>
						<SidebarGroupContent>
							<SidebarMenu>
								{items.map(item => (
									<SidebarMenuItem key={item.title}>
										<SidebarMenuButton tooltip={item.title} asChild>
											<a href={item.url}>
												<item.icon />
												<span>{item.title}</span>
											</a>
										</SidebarMenuButton>
									</SidebarMenuItem>
								))}
							</SidebarMenu>
						</SidebarGroupContent>
					</SidebarGroup>
				</SidebarContent>
				<SidebarRail />
			</Sidebar>
			<main className="p-4"><SidebarTrigger /></main>
		</SidebarProvider>
	);
}`
			}
		} 
	}
};

// ===== 8. Non-Collapsible =====
export const NonCollapsible: Story = {
	render: () => (
		<SidebarProvider>
			<Sidebar collapsible="none">
				<SidebarContent>
					<SidebarGroup>
						<SidebarGroupLabel>Static</SidebarGroupLabel>
						<SidebarGroupContent><p className="px-2 text-xs">Not collapsible.</p></SidebarGroupContent>
					</SidebarGroup>
				</SidebarContent>
			</Sidebar>
			<main className="p-4"><p className="text-xs">No trigger needed.</p></main>
		</SidebarProvider>
	),
	parameters: { 
		docs: { 
			description: { story: "'none' disables collapsing behavior entirely." },
			source: {
				code: `import { SidebarProvider, Sidebar, SidebarContent, SidebarGroup, SidebarGroupLabel, SidebarGroupContent } from "@/components/ui/sidebar";

export default function NonCollapsibleDemo() {
	return (
		<SidebarProvider>
			<Sidebar collapsible="none">
				<SidebarContent>
					<SidebarGroup>
						<SidebarGroupLabel>Static</SidebarGroupLabel>
						<SidebarGroupContent>
							<p className="px-2 text-xs">Not collapsible.</p>
						</SidebarGroupContent>
					</SidebarGroup>
				</SidebarContent>
			</Sidebar>
			<main className="p-4">
				<p className="text-xs">No trigger needed.</p>
			</main>
		</SidebarProvider>
	);
}`
			}
		} 
	}
};

// ===== 9. Header with Dropdown =====
export const HeaderWithDropdown: Story = {
	render: () => (
		<SidebarProvider>
			<Sidebar>
				<SidebarHeader>
					<SidebarMenu>
						<SidebarMenuItem>
							<DropdownMenu>
								<DropdownMenuTrigger asChild>
									<SidebarMenuButton>
										Select Workspace <ChevronDown className="ml-auto" />
									</SidebarMenuButton>
								</DropdownMenuTrigger>
								<DropdownMenuContent className="w-[--radix-popper-anchor-width]">
									<DropdownMenuItem><span>Acme Inc</span></DropdownMenuItem>
									<DropdownMenuItem><span>Acme Corp.</span></DropdownMenuItem>
								</DropdownMenuContent>
							</DropdownMenu>
						</SidebarMenuItem>
					</SidebarMenu>
				</SidebarHeader>
				<SidebarContent />
			</Sidebar>
			<main className="p-4"><SidebarTrigger /></main>
		</SidebarProvider>
	),
	parameters: { 
		docs: { 
			description: { story: "SidebarHeader with a DropdownMenu inside a SidebarMenu." },
			source: {
				code: `import { SidebarProvider, Sidebar, SidebarHeader, SidebarContent, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarTrigger } from "@/components/ui/sidebar";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from "@/components/ui/dropdown-menu";
import { ChevronDown } from "lucide-react";

export default function HeaderWithDropdownDemo() {
	return (
		<SidebarProvider>
			<Sidebar>
				<SidebarHeader>
					<SidebarMenu>
						<SidebarMenuItem>
							<DropdownMenu>
								<DropdownMenuTrigger asChild>
									<SidebarMenuButton>
										Select Workspace <ChevronDown className="ml-auto" />
									</SidebarMenuButton>
								</DropdownMenuTrigger>
								<DropdownMenuContent className="w-[--radix-popper-anchor-width]">
									<DropdownMenuItem><span>Acme Inc</span></DropdownMenuItem>
									<DropdownMenuItem><span>Acme Corp.</span></DropdownMenuItem>
								</DropdownMenuContent>
							</DropdownMenu>
						</SidebarMenuItem>
					</SidebarMenu>
				</SidebarHeader>
				<SidebarContent />
			</Sidebar>
			<main className="p-4"><SidebarTrigger /></main>
		</SidebarProvider>
	);
}`
			}
		} 
	}
};

// ===== 10. Footer with Dropdown =====
export const FooterWithDropdown: Story = {
	render: () => (
		<SidebarProvider>
			<Sidebar>
				<SidebarContent />
				<SidebarFooter>
					<SidebarMenu>
						<SidebarMenuItem>
							<DropdownMenu>
								<DropdownMenuTrigger asChild>
									<SidebarMenuButton>
										<User2 /> Username <ChevronUp className="ml-auto" />
									</SidebarMenuButton>
								</DropdownMenuTrigger>
								<DropdownMenuContent side="top" className="w-[--radix-popper-anchor-width]">
									<DropdownMenuItem><span>Account</span></DropdownMenuItem>
									<DropdownMenuItem><span>Billing</span></DropdownMenuItem>
									<DropdownMenuItem><span>Sign out</span></DropdownMenuItem>
								</DropdownMenuContent>
							</DropdownMenu>
						</SidebarMenuItem>
					</SidebarMenu>
				</SidebarFooter>
			</Sidebar>
			<main className="p-4"><SidebarTrigger /></main>
		</SidebarProvider>
	),
	parameters: { 
		docs: { 
			description: { story: "Sticky footer with user dropdown menu." },
			source: {
				code: `import { SidebarProvider, Sidebar, SidebarContent, SidebarFooter, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarTrigger } from "@/components/ui/sidebar";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from "@/components/ui/dropdown-menu";
import { User2, ChevronUp } from "lucide-react";

export default function FooterWithDropdownDemo() {
	return (
		<SidebarProvider>
			<Sidebar>
				<SidebarContent />
				<SidebarFooter>
					<SidebarMenu>
						<SidebarMenuItem>
							<DropdownMenu>
								<DropdownMenuTrigger asChild>
									<SidebarMenuButton>
										<User2 /> Username <ChevronUp className="ml-auto" />
									</SidebarMenuButton>
								</DropdownMenuTrigger>
								<DropdownMenuContent side="top" className="w-[--radix-popper-anchor-width]">
									<DropdownMenuItem><span>Account</span></DropdownMenuItem>
									<DropdownMenuItem><span>Billing</span></DropdownMenuItem>
									<DropdownMenuItem><span>Sign out</span></DropdownMenuItem>
								</DropdownMenuContent>
							</DropdownMenu>
						</SidebarMenuItem>
					</SidebarMenu>
				</SidebarFooter>
			</Sidebar>
			<main className="p-4"><SidebarTrigger /></main>
		</SidebarProvider>
	);
}`
			}
		} 
	}
};

// ===== 11. Group with Action Button =====
export const GroupWithAction: Story = {
	render: () => (
		<SidebarProvider>
			<Sidebar>
				<SidebarContent>
					<SidebarGroup>
						<SidebarGroupLabel asChild>Projects</SidebarGroupLabel>
						<SidebarGroupAction title="Add Project">
							<Plus /> <span className="sr-only">Add Project</span>
						</SidebarGroupAction>
						<SidebarGroupContent>
							<SidebarMenu>
								{demoItems.slice(0,2).map(item => (
									<SidebarMenuItem key={item.title}>
										<SidebarMenuButton asChild>
											<a href={item.url}><item.icon /><span>{item.title}</span></a>
										</SidebarMenuButton>
									</SidebarMenuItem>
								))}
							</SidebarMenu>
						</SidebarGroupContent>
					</SidebarGroup>
				</SidebarContent>
			</Sidebar>
			<main className="p-4"><SidebarTrigger /></main>
		</SidebarProvider>
	),
	parameters: { 
		docs: { 
			description: { story: "Uses SidebarGroupAction for a contextual action." },
			source: {
				code: `import { SidebarProvider, Sidebar, SidebarContent, SidebarGroup, SidebarGroupLabel, SidebarGroupAction, SidebarGroupContent, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarTrigger } from "@/components/ui/sidebar";
import { Plus, Home, Inbox } from "lucide-react";

const items = [
	{ title: "Home", url: "#", icon: Home },
	{ title: "Inbox", url: "#", icon: Inbox },
];

export default function GroupWithActionDemo() {
	return (
		<SidebarProvider>
			<Sidebar>
				<SidebarContent>
					<SidebarGroup>
						<SidebarGroupLabel>Projects</SidebarGroupLabel>
						<SidebarGroupAction title="Add Project">
							<Plus /> <span className="sr-only">Add Project</span>
						</SidebarGroupAction>
						<SidebarGroupContent>
							<SidebarMenu>
								{items.map(item => (
									<SidebarMenuItem key={item.title}>
										<SidebarMenuButton asChild>
											<a href={item.url}>
												<item.icon />
												<span>{item.title}</span>
											</a>
										</SidebarMenuButton>
									</SidebarMenuItem>
								))}
							</SidebarMenu>
						</SidebarGroupContent>
					</SidebarGroup>
				</SidebarContent>
			</Sidebar>
			<main className="p-4"><SidebarTrigger /></main>
		</SidebarProvider>
	);
}`
			}
		} 
	}
};

// ===== 12. Collapsible SidebarGroup =====
export const CollapsibleGroup: Story = {
	render: () => (
		<SidebarProvider>
			<Sidebar>
				<SidebarContent>
					<Collapsible defaultOpen className="group/collapsible">
						<SidebarGroup>
							<SidebarGroupLabel asChild>
								<CollapsibleTrigger className="flex w-full items-center">
									Help <ChevronDown className="ml-auto transition-transform group-data-[state=open]/collapsible:rotate-180" />
								</CollapsibleTrigger>
							</SidebarGroupLabel>
							<CollapsibleContent>
								<SidebarGroupContent>
									<p className="px-2 text-xs">Helpful resources listed here.</p>
								</SidebarGroupContent>
							</CollapsibleContent>
						</SidebarGroup>
					</Collapsible>
				</SidebarContent>
			</Sidebar>
			<main className="p-4"><SidebarTrigger /></main>
		</SidebarProvider>
	),
	parameters: { 
		docs: { 
			description: { story: "Making a SidebarGroup collapsible via Collapsible wrapper." },
			source: {
				code: `import { SidebarProvider, Sidebar, SidebarContent, SidebarGroup, SidebarGroupLabel, SidebarGroupContent, SidebarTrigger } from "@/components/ui/sidebar";
import { Collapsible, CollapsibleTrigger, CollapsibleContent } from "@/components/ui/collapsible";
import { ChevronDown } from "lucide-react";

export default function CollapsibleGroupDemo() {
	return (
		<SidebarProvider>
			<Sidebar>
				<SidebarContent>
					<Collapsible defaultOpen className="group/collapsible">
						<SidebarGroup>
							<SidebarGroupLabel asChild>
								<CollapsibleTrigger>
									Help <ChevronDown className="ml-auto transition-transform group-data-[state=open]/collapsible:rotate-180" />
								</CollapsibleTrigger>
							</SidebarGroupLabel>
							<CollapsibleContent>
								<SidebarGroupContent>
									<p className="px-2 text-xs">Helpful resources listed here.</p>
								</SidebarGroupContent>
							</CollapsibleContent>
						</SidebarGroup>
					</Collapsible>
				</SidebarContent>
			</Sidebar>
			<main className="p-4"><SidebarTrigger /></main>
		</SidebarProvider>
	);
}`
			}
		} 
	}
};

// ===== 13. SidebarMenu Basic =====
export const MenuBasic: Story = {
	render: () => (
		<SidebarProvider>
			<Sidebar>
				<SidebarContent>
					<SidebarGroup>
						<SidebarGroupLabel>Projects</SidebarGroupLabel>
						<SidebarGroupContent>
							<SidebarMenu>
								{demoItems.map(item => (
									<SidebarMenuItem key={item.title}>
										<SidebarMenuButton asChild>
											<a href={item.url}><item.icon /><span>{item.title}</span></a>
										</SidebarMenuButton>
									</SidebarMenuItem>
								))}
							</SidebarMenu>
						</SidebarGroupContent>
					</SidebarGroup>
				</SidebarContent>
			</Sidebar>
			<main className="p-4"><SidebarTrigger /></main>
		</SidebarProvider>
	),
	parameters: { 
		docs: { 
			description: { story: "Basic SidebarMenu inside a group." },
			source: {
				code: `import { SidebarProvider, Sidebar, SidebarContent, SidebarGroup, SidebarGroupLabel, SidebarGroupContent, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarTrigger } from "@/components/ui/sidebar";
import { Home, Inbox, Calendar, Search, Settings } from "lucide-react";

const items = [
	{ title: "Home", url: "#", icon: Home },
	{ title: "Inbox", url: "#", icon: Inbox },
	{ title: "Calendar", url: "#", icon: Calendar },
	{ title: "Search", url: "#", icon: Search },
	{ title: "Settings", url: "#", icon: Settings },
];

export default function MenuBasicDemo() {
	return (
		<SidebarProvider>
			<Sidebar>
				<SidebarContent>
					<SidebarGroup>
						<SidebarGroupLabel>Application</SidebarGroupLabel>
						<SidebarGroupContent>
							<SidebarMenu>
								{items.map(item => (
									<SidebarMenuItem key={item.title}>
										<SidebarMenuButton asChild>
											<a href={item.url}>
												<item.icon />
												<span>{item.title}</span>
											</a>
										</SidebarMenuButton>
									</SidebarMenuItem>
								))}
							</SidebarMenu>
						</SidebarGroupContent>
					</SidebarGroup>
				</SidebarContent>
			</Sidebar>
			<main className="p-4"><SidebarTrigger /></main>
		</SidebarProvider>
	);
}`
			}
		} 
	}
};

// ===== 14. Menu Button Active State =====
export const MenuButtonActive: Story = {
	render: () => (
		<SidebarProvider>
			<Sidebar>
				<SidebarContent>
					<SidebarGroup>
						<SidebarGroupLabel>Navigation</SidebarGroupLabel>
						<SidebarGroupContent>
							<SidebarMenu>
								{demoItems.map((item,i) => (
									<SidebarMenuItem key={item.title}>
										<SidebarMenuButton isActive={i===0} asChild>
											<a href={item.url}><item.icon /><span>{item.title}</span></a>
										</SidebarMenuButton>
									</SidebarMenuItem>
								))}
							</SidebarMenu>
						</SidebarGroupContent>
					</SidebarGroup>
				</SidebarContent>
			</Sidebar>
			<main className="p-4"><SidebarTrigger /></main>
		</SidebarProvider>
	),
	parameters: { 
		docs: { 
			description: { story: "Marks the first item as active using isActive prop." },
			source: {
				code: `import { SidebarProvider, Sidebar, SidebarContent, SidebarGroup, SidebarGroupLabel, SidebarGroupContent, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarTrigger } from "@/components/ui/sidebar";
import { Home, Inbox, Calendar } from "lucide-react";

const items = [
	{ title: "Home", url: "#", icon: Home },
	{ title: "Inbox", url: "#", icon: Inbox },
	{ title: "Calendar", url: "#", icon: Calendar },
];

export default function MenuButtonActiveDemo() {
	return (
		<SidebarProvider>
			<Sidebar>
				<SidebarContent>
					<SidebarGroup>
						<SidebarGroupLabel>Navigation</SidebarGroupLabel>
						<SidebarGroupContent>
							<SidebarMenu>
								{items.map((item, i) => (
									<SidebarMenuItem key={item.title}>
										<SidebarMenuButton isActive={i === 0} asChild>
											<a href={item.url}>
												<item.icon />
												<span>{item.title}</span>
											</a>
										</SidebarMenuButton>
									</SidebarMenuItem>
								))}
							</SidebarMenu>
						</SidebarGroupContent>
					</SidebarGroup>
				</SidebarContent>
			</Sidebar>
			<main className="p-4"><SidebarTrigger /></main>
		</SidebarProvider>
	);
}`
			}
		} 
	}
};

// ===== 15. Menu Action Standalone =====
export const MenuActionStandalone: Story = {
	render: () => (
		<SidebarProvider>
			<Sidebar>
				<SidebarContent>
					<SidebarGroup>
						<SidebarGroupLabel>Actions</SidebarGroupLabel>
						<SidebarGroupContent>
							<SidebarMenu>
								<SidebarMenuItem>
									<SidebarMenuButton asChild>
										<a href="#"><Home /><span>Home</span></a>
									</SidebarMenuButton>
									<SidebarMenuAction showOnHover>
										<Plus /> <span className="sr-only">Add Project</span>
									</SidebarMenuAction>
								</SidebarMenuItem>
							</SidebarMenu>
						</SidebarGroupContent>
					</SidebarGroup>
				</SidebarContent>
			</Sidebar>
			<main className="p-4"><SidebarTrigger /></main>
		</SidebarProvider>
	),
	parameters: { 
		docs: { 
			description: { story: "SidebarMenuAction displayed alongside a menu button." },
			source: {
				code: `import { SidebarProvider, Sidebar, SidebarContent, SidebarGroup, SidebarGroupLabel, SidebarGroupContent, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarMenuAction, SidebarTrigger } from "@/components/ui/sidebar";
import { Home, Plus } from "lucide-react";

export default function MenuActionStandaloneDemo() {
	return (
		<SidebarProvider>
			<Sidebar>
				<SidebarContent>
					<SidebarGroup>
						<SidebarGroupLabel>Actions</SidebarGroupLabel>
						<SidebarGroupContent>
							<SidebarMenu>
								<SidebarMenuItem>
									<SidebarMenuButton asChild>
										<a href="#">
											<Home />
											<span>Home</span>
										</a>
									</SidebarMenuButton>
									<SidebarMenuAction showOnHover>
										<Plus /> 
										<span className="sr-only">Add Project</span>
									</SidebarMenuAction>
								</SidebarMenuItem>
							</SidebarMenu>
						</SidebarGroupContent>
					</SidebarGroup>
				</SidebarContent>
			</Sidebar>
			<main className="p-4"><SidebarTrigger /></main>
		</SidebarProvider>
	);
}`
			}
		} 
	}
};

// ===== 16. Menu Action with Dropdown =====
export const MenuActionDropdown: Story = {
	render: () => (
		<SidebarProvider>
			<Sidebar>
				<SidebarContent>
					<SidebarGroup>
						<SidebarGroupLabel>Projects</SidebarGroupLabel>
						<SidebarGroupContent>
							<SidebarMenu>
								<SidebarMenuItem>
									<SidebarMenuButton asChild>
										<a href="#"><Home /><span>Home</span></a>
									</SidebarMenuButton>
									<DropdownMenu>
										<DropdownMenuTrigger asChild>
											<SidebarMenuAction showOnHover>
												<MoreHorizontal />
											</SidebarMenuAction>
										</DropdownMenuTrigger>
										<DropdownMenuContent side="right" align="start">
											<DropdownMenuItem><span>Edit Project</span></DropdownMenuItem>
											<DropdownMenuItem><span>Delete Project</span></DropdownMenuItem>
										</DropdownMenuContent>
									</DropdownMenu>
								</SidebarMenuItem>
							</SidebarMenu>
						</SidebarGroupContent>
					</SidebarGroup>
				</SidebarContent>
			</Sidebar>
			<main className="p-4"><SidebarTrigger /></main>
		</SidebarProvider>
	),
	parameters: { 
		docs: { 
			description: { story: "SidebarMenuAction used as a dropdown trigger." },
			source: {
				code: `import { SidebarProvider, Sidebar, SidebarContent, SidebarGroup, SidebarGroupLabel, SidebarGroupContent, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarMenuAction, SidebarTrigger } from "@/components/ui/sidebar";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from "@/components/ui/dropdown-menu";
import { Home, MoreHorizontal } from "lucide-react";

export default function MenuActionDropdownDemo() {
	return (
		<SidebarProvider>
			<Sidebar>
				<SidebarContent>
					<SidebarGroup>
						<SidebarGroupLabel>Projects</SidebarGroupLabel>
						<SidebarGroupContent>
							<SidebarMenu>
								<SidebarMenuItem>
									<SidebarMenuButton asChild>
										<a href="#">
											<Home />
											<span>Home</span>
										</a>
									</SidebarMenuButton>
									<DropdownMenu>
										<DropdownMenuTrigger asChild>
											<SidebarMenuAction showOnHover>
												<MoreHorizontal />
											</SidebarMenuAction>
										</DropdownMenuTrigger>
										<DropdownMenuContent side="right" align="start">
											<DropdownMenuItem><span>Edit Project</span></DropdownMenuItem>
											<DropdownMenuItem><span>Delete Project</span></DropdownMenuItem>
										</DropdownMenuContent>
									</DropdownMenu>
								</SidebarMenuItem>
							</SidebarMenu>
						</SidebarGroupContent>
					</SidebarGroup>
				</SidebarContent>
			</Sidebar>
			<main className="p-4"><SidebarTrigger /></main>
		</SidebarProvider>
	);
}`
			}
		} 
	}
};

// ===== 17. Menu Sub (Submenu) =====
export const MenuSub: Story = {
	render: () => (
		<SidebarProvider>
			<Sidebar>
				<SidebarContent>
					<SidebarGroup>
						<SidebarGroupLabel>Parent</SidebarGroupLabel>
						<SidebarGroupContent>
							<SidebarMenu>
								<SidebarMenuItem>
									<SidebarMenuButton asChild>
										<a href="#"><Home /><span>Dashboard</span></a>
									</SidebarMenuButton>
									<SidebarMenuSub>
										<SidebarMenuSubItem>
											<SidebarMenuSubButton href="#" isActive><span>Overview</span></SidebarMenuSubButton>
										</SidebarMenuSubItem>
										<SidebarMenuSubItem>
											<SidebarMenuSubButton href="#"><span>Analytics</span></SidebarMenuSubButton>
										</SidebarMenuSubItem>
									</SidebarMenuSub>
								</SidebarMenuItem>
							</SidebarMenu>
						</SidebarGroupContent>
					</SidebarGroup>
				</SidebarContent>
			</Sidebar>
			<main className="p-4"><SidebarTrigger /></main>
		</SidebarProvider>
	),
	parameters: { 
		docs: { 
			description: { story: "SidebarMenuSub renders nested submenu items." },
			source: {
				code: `import { SidebarProvider, Sidebar, SidebarContent, SidebarGroup, SidebarGroupLabel, SidebarGroupContent, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarMenuSub, SidebarMenuSubItem, SidebarMenuSubButton, SidebarTrigger } from "@/components/ui/sidebar";
import { Home } from "lucide-react";

export default function MenuSubDemo() {
	return (
		<SidebarProvider>
			<Sidebar>
				<SidebarContent>
					<SidebarGroup>
						<SidebarGroupLabel>Parent</SidebarGroupLabel>
						<SidebarGroupContent>
							<SidebarMenu>
								<SidebarMenuItem>
									<SidebarMenuButton asChild>
										<a href="#">
											<Home />
											<span>Dashboard</span>
										</a>
									</SidebarMenuButton>
									<SidebarMenuSub>
										<SidebarMenuSubItem>
											<SidebarMenuSubButton href="#" isActive>
												<span>Overview</span>
											</SidebarMenuSubButton>
										</SidebarMenuSubItem>
										<SidebarMenuSubItem>
											<SidebarMenuSubButton href="#">
												<span>Analytics</span>
											</SidebarMenuSubButton>
										</SidebarMenuSubItem>
									</SidebarMenuSub>
								</SidebarMenuItem>
							</SidebarMenu>
						</SidebarGroupContent>
					</SidebarGroup>
				</SidebarContent>
			</Sidebar>
			<main className="p-4"><SidebarTrigger /></main>
		</SidebarProvider>
	);
}`
			}
		} 
	}
};

// ===== 18. Collapsible Menu with Sub =====
export const CollapsibleMenuWithSub: Story = {
	render: () => (
		<SidebarProvider>
			<Sidebar>
				<SidebarContent>
					<SidebarGroup>
						<SidebarGroupLabel>Collapsible Menu</SidebarGroupLabel>
						<SidebarGroupContent>
							<SidebarMenu>
								<Collapsible defaultOpen className="group/collapsible">
									<SidebarMenuItem>
										<CollapsibleTrigger asChild>
											<SidebarMenuButton asChild>
												<a href="#"><Home /><span>Projects</span></a>
											</SidebarMenuButton>
										</CollapsibleTrigger>
										<CollapsibleContent>
											<SidebarMenuSub>
												<SidebarMenuSubItem>
													<SidebarMenuSubButton href="#"><span>Project A</span></SidebarMenuSubButton>
												</SidebarMenuSubItem>
												<SidebarMenuSubItem>
													<SidebarMenuSubButton href="#"><span>Project B</span></SidebarMenuSubButton>
												</SidebarMenuSubItem>
											</SidebarMenuSub>
										</CollapsibleContent>
									</SidebarMenuItem>
								</Collapsible>
							</SidebarMenu>
						</SidebarGroupContent>
					</SidebarGroup>
				</SidebarContent>
			</Sidebar>
			<main className="p-4"><SidebarTrigger /></main>
		</SidebarProvider>
	),
	parameters: { 
		docs: { 
			description: { story: "Collapsible wrapper adds toggle behavior to a menu item and its submenu." },
			source: {
				code: `import { SidebarProvider, Sidebar, SidebarContent, SidebarGroup, SidebarGroupLabel, SidebarGroupContent, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarMenuSub, SidebarMenuSubItem, SidebarMenuSubButton, SidebarTrigger } from "@/components/ui/sidebar";
import { Collapsible, CollapsibleTrigger, CollapsibleContent } from "@/components/ui/collapsible";
import { Home } from "lucide-react";

export default function CollapsibleMenuWithSubDemo() {
	return (
		<SidebarProvider>
			<Sidebar>
				<SidebarContent>
					<SidebarGroup>
						<SidebarGroupLabel>Menu</SidebarGroupLabel>
						<SidebarGroupContent>
							<SidebarMenu>
								<Collapsible defaultOpen className="group/collapsible">
									<SidebarMenuItem>
										<CollapsibleTrigger asChild>
											<SidebarMenuButton asChild>
												<a href="#">
													<Home />
													<span>Projects</span>
												</a>
											</SidebarMenuButton>
										</CollapsibleTrigger>
										<CollapsibleContent>
											<SidebarMenuSub>
												<SidebarMenuSubItem>
													<SidebarMenuSubButton href="#">
														<span>Project A</span>
													</SidebarMenuSubButton>
												</SidebarMenuSubItem>
												<SidebarMenuSubItem>
													<SidebarMenuSubButton href="#">
														<span>Project B</span>
													</SidebarMenuSubButton>
												</SidebarMenuSubItem>
											</SidebarMenuSub>
										</CollapsibleContent>
									</SidebarMenuItem>
								</Collapsible>
							</SidebarMenu>
						</SidebarGroupContent>
					</SidebarGroup>
				</SidebarContent>
			</Sidebar>
			<main className="p-4"><SidebarTrigger /></main>
		</SidebarProvider>
	);
}`
			}
		} 
	}
};

// ===== 19. Menu Badge =====
export const MenuBadge: Story = {
	render: () => (
		<SidebarProvider>
			<Sidebar>
				<SidebarContent>
					<SidebarGroup>
						<SidebarGroupLabel>Notifications</SidebarGroupLabel>
						<SidebarGroupContent>
							<SidebarMenu>
								<SidebarMenuItem>
									<SidebarMenuButton asChild>
										<a href="#"><Inbox /><span>Inbox</span></a>
									</SidebarMenuButton>
									<SidebarMenuBadge>24</SidebarMenuBadge>
								</SidebarMenuItem>
							</SidebarMenu>
						</SidebarGroupContent>
					</SidebarGroup>
				</SidebarContent>
			</Sidebar>
			<main className="p-4"><SidebarTrigger /></main>
		</SidebarProvider>
	),
	parameters: { 
		docs: { 
			description: { story: "SidebarMenuBadge shows contextual count next to a menu item." },
			source: {
				code: `import { SidebarProvider, Sidebar, SidebarContent, SidebarGroup, SidebarGroupLabel, SidebarGroupContent, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarMenuBadge, SidebarTrigger } from "@/components/ui/sidebar";
import { Inbox } from "lucide-react";

export default function MenuBadgeDemo() {
	return (
		<SidebarProvider>
			<Sidebar>
				<SidebarContent>
					<SidebarGroup>
						<SidebarGroupLabel>Notifications</SidebarGroupLabel>
						<SidebarGroupContent>
							<SidebarMenu>
								<SidebarMenuItem>
									<SidebarMenuButton asChild>
										<a href="#">
											<Inbox />
											<span>Inbox</span>
										</a>
									</SidebarMenuButton>
									<SidebarMenuBadge>24</SidebarMenuBadge>
								</SidebarMenuItem>
							</SidebarMenu>
						</SidebarGroupContent>
					</SidebarGroup>
				</SidebarContent>
			</Sidebar>
			<main className="p-4"><SidebarTrigger /></main>
		</SidebarProvider>
	);
}`
			}
		} 
	}
};

// ===== 20. Menu Skeleton Loading =====
export const MenuSkeletonLoading: Story = {
	render: () => (
		<SidebarProvider>
			<Sidebar>
				<SidebarContent>
					<SidebarGroup>
						<SidebarGroupLabel>Loading Projects</SidebarGroupLabel>
						<SidebarGroupContent>
							<SidebarMenu>
								{Array.from({length:5}).map((_,i) => (
									<SidebarMenuItem key={i}>
										<SidebarMenuSkeleton showIcon />
									</SidebarMenuItem>
								))}
							</SidebarMenu>
						</SidebarGroupContent>
					</SidebarGroup>
				</SidebarContent>
			</Sidebar>
			<main className="p-4"><SidebarTrigger /></main>
		</SidebarProvider>
	),
	parameters: { 
		docs: { 
			description: { story: "SidebarMenuSkeleton for loading states (client example)." },
			source: {
				code: `import { SidebarProvider, Sidebar, SidebarContent, SidebarGroup, SidebarGroupLabel, SidebarGroupContent, SidebarMenu, SidebarMenuItem, SidebarMenuSkeleton, SidebarTrigger } from "@/components/ui/sidebar";

export default function MenuSkeletonLoadingDemo() {
	return (
		<SidebarProvider>
			<Sidebar>
				<SidebarContent>
					<SidebarGroup>
						<SidebarGroupLabel>Loading Projects</SidebarGroupLabel>
						<SidebarGroupContent>
							<SidebarMenu>
								{Array.from({length: 5}).map((_, i) => (
									<SidebarMenuItem key={i}>
										<SidebarMenuSkeleton showIcon />
									</SidebarMenuItem>
								))}
							</SidebarMenu>
						</SidebarGroupContent>
					</SidebarGroup>
				</SidebarContent>
			</Sidebar>
			<main className="p-4"><SidebarTrigger /></main>
		</SidebarProvider>
	);
}`
			}
		} 
	}
};

// ===== 21. Separator Usage =====
export const SeparatorUsage: Story = {
	render: () => (
		<SidebarProvider>
			<Sidebar>
				<SidebarHeader />
				<SidebarSeparator />
				<SidebarContent>
					<SidebarGroup />
					<SidebarSeparator />
					<SidebarGroup />
				</SidebarContent>
			</Sidebar>
			<main className="p-4"><SidebarTrigger /></main>
		</SidebarProvider>
	),
	parameters: { 
		docs: { 
			description: { story: "SidebarSeparator places horizontal separators between sections." },
			source: {
				code: `import { SidebarProvider, Sidebar, SidebarHeader, SidebarSeparator, SidebarContent, SidebarGroup, SidebarTrigger } from "@/components/ui/sidebar";

export default function SeparatorUsageDemo() {
	return (
		<SidebarProvider>
			<Sidebar>
				<SidebarHeader />
				<SidebarSeparator />
				<SidebarContent>
					<SidebarGroup />
					<SidebarSeparator />
					<SidebarGroup />
				</SidebarContent>
			</Sidebar>
			<main className="p-4"><SidebarTrigger /></main>
		</SidebarProvider>
	);
}`
			}
		} 
	}
};

// ===== 22. Trigger Basic =====
export const TriggerBasic: Story = {
	render: () => (
		<SidebarProvider>
			<Sidebar />
			<main className="p-4 space-y-2">
				<SidebarTrigger />
				<p className="text-xs">Click the trigger to toggle sidebar.</p>
			</main>
		</SidebarProvider>
	),
	parameters: { 
		docs: { 
			description: { story: "SidebarTrigger toggles open/closed state. Keyboard shortcut: ctrl/cmd + b." },
			source: {
				code: `import { SidebarProvider, Sidebar, SidebarTrigger } from "@/components/ui/sidebar";

export default function TriggerBasicDemo() {
	return (
		<SidebarProvider>
			<Sidebar />
			<main className="p-4">
				<SidebarTrigger />
				<p className="mt-2 text-xs">Click the trigger to toggle sidebar.</p>
			</main>
		</SidebarProvider>
	);
}`
			}
		} 
	}
};

// ===== 23. Custom Trigger using useSidebar =====
export const CustomTriggerHook: Story = {
	render: () => {
		const CustomTrigger: React.FC = () => {
			const { toggleSidebar } = useSidebar();
			return <Button variant="outline" onClick={toggleSidebar}>Toggle Sidebar (Custom)</Button>;
		};
		return (
			<SidebarProvider>
				<Sidebar />
				<main className="p-4 space-y-2">
					<CustomTrigger />
					<SidebarTrigger />
					<p className="text-xs">Custom trigger uses useSidebar hook.</p>
				</main>
			</SidebarProvider>
		);
	},
	parameters: { 
		docs: { 
			description: { story: "Using the useSidebar hook to build a custom trigger button." },
			source: {
				code: `'use client'
import { SidebarProvider, Sidebar, SidebarTrigger, useSidebar } from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";

function CustomTrigger() {
	const { toggleSidebar } = useSidebar();
	return (
		<Button variant="outline" onClick={toggleSidebar}>
			Toggle Sidebar (Custom)
		</Button>
	);
}

export default function CustomTriggerHookDemo() {
	return (
		<SidebarProvider>
			<Sidebar />
			<main className="p-4 space-y-2">
				<CustomTrigger />
				<SidebarTrigger />
				<p className="text-xs">Custom trigger uses useSidebar hook.</p>
			</main>
		</SidebarProvider>
	);
}`
			}
		} 
	}
};

// ===== 24. SidebarRail Usage =====
export const RailUsage: Story = {
	render: () => (
		<SidebarProvider defaultOpen={true}>
			<Sidebar collapsible="icon">
				<SidebarContent />
				<SidebarRail />
			</Sidebar>
			<main className="p-4"><SidebarTrigger /> <p className="text-xs mt-4">Rail clickable area toggles sidebar.</p></main>
		</SidebarProvider>
	),
	parameters: { 
		docs: { 
			description: { story: "SidebarRail adds an interactive rail to toggle when in icon/offcanvas modes." },
			source: {
				code: `import { SidebarProvider, Sidebar, SidebarContent, SidebarRail, SidebarTrigger } from "@/components/ui/sidebar";

export default function RailUsageDemo() {
  return (
    <SidebarProvider>
      <Sidebar collapsible="icon">
        <SidebarContent />
        <SidebarRail />
      </Sidebar>
      <main className="p-4">
        <SidebarTrigger />
        <p className="text-xs mt-4">Rail clickable area toggles sidebar.</p>
      </main>
    </SidebarProvider>
  );
}`
			}
		} 
	}
};

// ===== 25. Controlled Sidebar =====
export const ControlledSidebar: Story = {
	render: () => {
		const [open, setOpen] = React.useState(false);
		return (
			<SidebarProvider open={open} onOpenChange={setOpen}>
				<Sidebar />
				<main className="p-4 space-y-2">
					<Button onClick={() => setOpen(o => !o)} variant="secondary">Toggle (Controlled)</Button>
					<SidebarTrigger />
					<p className="text-xs">State controlled externally: open = {String(open)}</p>
				</main>
			</SidebarProvider>
		);
	},
	parameters: { 
		docs: { 
			description: { story: "Demonstrates controlled mode via open & onOpenChange props on SidebarProvider." },
			source: {
				code: `'use client'
import React from "react";
import { SidebarProvider, Sidebar, SidebarTrigger } from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";

export default function ControlledSidebarDemo() {
  const [open, setOpen] = React.useState(false);
  return (
    <SidebarProvider open={open} onOpenChange={setOpen}>
      <Sidebar />
      <main className="p-4 space-y-2">
        <Button onClick={() => setOpen(o => !o)} variant="secondary">
          Toggle (Controlled)
        </Button>
        <SidebarTrigger />
        <p className="text-xs">State controlled externally: open = {String(open)}</p>
      </main>
    </SidebarProvider>
  );
}`
			}
		} 
	}
};

// ===== 26. Theming / Width Customization =====
export const ThemingWidth: Story = {
	render: () => (
		<SidebarProvider style={{ "--sidebar-width": "20rem", "--sidebar-width-mobile": "20rem" } as React.CSSProperties}>
			<Sidebar>
				<SidebarContent>
					<SidebarGroup>
						<SidebarGroupLabel>Wide Sidebar</SidebarGroupLabel>
						<SidebarGroupContent><p className="px-2 text-xs">Custom width via CSS vars.</p></SidebarGroupContent>
					</SidebarGroup>
				</SidebarContent>
			</Sidebar>
			<main className="p-4"><SidebarTrigger /></main>
		</SidebarProvider>
	),
	parameters: { 
		docs: { 
			description: { story: "Customize width using style prop CSS variables (--sidebar-width & --sidebar-width-mobile)." },
			source: {
				code: `import { SidebarProvider, Sidebar, SidebarContent, SidebarGroup, SidebarGroupLabel, SidebarGroupContent, SidebarTrigger } from "@/components/ui/sidebar";

export default function ThemingWidthDemo() {
  return (
    <SidebarProvider 
      style={{ 
        "--sidebar-width": "20rem", 
        "--sidebar-width-mobile": "20rem" 
      } as React.CSSProperties}
    >
      <Sidebar>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Wide Sidebar</SidebarGroupLabel>
            <SidebarGroupContent>
              <p className="px-2 text-xs">Custom width via CSS vars.</p>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <main className="p-4">
        <SidebarTrigger />
      </main>
    </SidebarProvider>
  );
}`
			}
		} 
	}
};

// ===== 27. Styling State Examples =====
export const StylingStateExamples: Story = {
	render: () => (
		<SidebarProvider defaultOpen={true}>
			<Sidebar collapsible="icon">
				<SidebarContent>
					{/* Hidden when in icon mode via className */}
					<SidebarGroup className="group-data-[collapsible=icon]:hidden">
						<SidebarGroupLabel>Hidden In Icon Mode</SidebarGroupLabel>
						<SidebarGroupContent><p className="px-2 text-xs">Should hide when collapsed to icons.</p></SidebarGroupContent>
					</SidebarGroup>
					<SidebarGroup>
						<SidebarGroupLabel>Action Visibility</SidebarGroupLabel>
						<SidebarGroupContent>
							<SidebarMenu>
								<SidebarMenuItem>
									<SidebarMenuButton asChild isActive>
										<a href="#"><Home /><span>Active Item</span></a>
									</SidebarMenuButton>
									<SidebarMenuAction className="peer-data-[active=true]/menu-button:opacity-100">
										<Plus />
									</SidebarMenuAction>
								</SidebarMenuItem>
							</SidebarMenu>
						</SidebarGroupContent>
					</SidebarGroup>
				</SidebarContent>
			</Sidebar>
			<main className="p-4"><SidebarTrigger /></main>
		</SidebarProvider>
	),
	parameters: { 
		docs: { 
			description: { story: "Demonstrates styling based on collapsible and active states." },
			source: {
				code: `import { SidebarProvider, Sidebar, SidebarContent, SidebarGroup, SidebarGroupLabel, SidebarGroupContent, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarMenuAction, SidebarTrigger } from "@/components/ui/sidebar";
import { Home, Plus } from "lucide-react";

export default function StylingStateExamplesDemo() {
  return (
    <SidebarProvider defaultOpen={true}>
      <Sidebar collapsible="icon">
        <SidebarContent>
          {/* Hidden when in icon mode via className */}
          <SidebarGroup className="group-data-[collapsible=icon]:hidden">
            <SidebarGroupLabel>Hidden In Icon Mode</SidebarGroupLabel>
            <SidebarGroupContent>
              <p className="px-2 text-xs">Should hide when collapsed to icons.</p>
            </SidebarGroupContent>
          </SidebarGroup>
          <SidebarGroup>
            <SidebarGroupLabel>Action Visibility</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton asChild isActive>
                    <a href="#">
                      <Home />
                      <span>Active Item</span>
                    </a>
                  </SidebarMenuButton>
                  <SidebarMenuAction className="peer-data-[active=true]/menu-button:opacity-100">
                    <Plus />
                  </SidebarMenuAction>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <main className="p-4">
        <SidebarTrigger />
      </main>
    </SidebarProvider>
  );
}`
			}
		} 
	}
};

// ===== 28. Data Fetching (Simulated with Timeout + Skeleton) =====
export const DataFetchingSimulated: Story = {
	render: () => {
		type Project = { name: string; url: string; icon: React.ComponentType<any> };
		const [projects, setProjects] = React.useState<Project[] | null>(null);
		React.useEffect(() => {
			const timer = setTimeout(() => {
				setProjects([
					{ name: "Project One", url: "#", icon: Home },
					{ name: "Project Two", url: "#", icon: Inbox },
					{ name: "Project Three", url: "#", icon: Calendar },
				]);
			}, 800);
			return () => clearTimeout(timer);
		}, []);
		return (
			<SidebarProvider>
				<Sidebar>
					<SidebarContent>
						<SidebarGroup>
							<SidebarGroupLabel>Projects</SidebarGroupLabel>
							<SidebarGroupContent>
								<SidebarMenu>
									{!projects && Array.from({length:3}).map((_,i) => (
										<SidebarMenuItem key={i}><SidebarMenuSkeleton showIcon /></SidebarMenuItem>
									))}
									{projects && projects.map(p => (
										<SidebarMenuItem key={p.name}>
											<SidebarMenuButton asChild>
												<a href={p.url}><p.icon /><span>{p.name}</span></a>
											</SidebarMenuButton>
										</SidebarMenuItem>
									))}
								</SidebarMenu>
							</SidebarGroupContent>
						</SidebarGroup>
					</SidebarContent>
				</Sidebar>
				<main className="p-4"><SidebarTrigger /> <p className="text-xs mt-4">Simulated client data fetch.</p></main>
			</SidebarProvider>
		);
	},
	parameters: { 
		docs: { 
			description: { story: "Simulates async fetch with skeleton placeholders before data loads." },
			source: {
				code: `'use client'
import { SidebarProvider, Sidebar, SidebarContent, SidebarGroup, SidebarGroupLabel, SidebarGroupContent, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarMenuSkeleton, SidebarTrigger } from "@/components/ui/sidebar";
import { Home, Inbox, Calendar } from "lucide-react";
import * as React from "react";

type Project = { name: string; url: string; icon: React.ComponentType };

export default function DataFetchingDemo() {
	const [projects, setProjects] = React.useState<Project[] | null>(null);
	
	React.useEffect(() => {
		const timer = setTimeout(() => {
			setProjects([
				{ name: "Project One", url: "#", icon: Home },
				{ name: "Project Two", url: "#", icon: Inbox },
				{ name: "Project Three", url: "#", icon: Calendar },
			]);
		}, 800);
		return () => clearTimeout(timer);
	}, []);
	
	return (
		<SidebarProvider>
			<Sidebar>
				<SidebarContent>
					<SidebarGroup>
						<SidebarGroupLabel>Projects</SidebarGroupLabel>
						<SidebarGroupContent>
							<SidebarMenu>
								{!projects && Array.from({length:3}).map((_,i) => (
									<SidebarMenuItem key={i}>
										<SidebarMenuSkeleton showIcon />
									</SidebarMenuItem>
								))}
								{projects && projects.map(p => (
									<SidebarMenuItem key={p.name}>
										<SidebarMenuButton asChild>
											<a href={p.url}>
												<p.icon />
												<span>{p.name}</span>
											</a>
										</SidebarMenuButton>
									</SidebarMenuItem>
								))}
							</SidebarMenu>
						</SidebarGroupContent>
					</SidebarGroup>
				</SidebarContent>
			</Sidebar>
			<main className="p-4"><SidebarTrigger /></main>
		</SidebarProvider>
	);
}`
			}
		} 
	}
};


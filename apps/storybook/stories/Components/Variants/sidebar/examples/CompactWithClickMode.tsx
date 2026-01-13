import React, { useState } from "react";
import {
    SidebarPro,
    SidebarProColumn,
    SidebarProContent,
    SidebarProFooter,
    SidebarProGroup,
    SidebarProGroupLabel,
    SidebarProHeader,
    SidebarProHeaderSearch,
    SidebarProMenu,
    SidebarProMenuItem,
    SidebarProMenuItemData,
} from "../../../../../components/variants/sidebar/sidebar-pro";
import { cn } from '@c4/reactui/lib/utils';
import {
    useIsMobile,
    useSidebar,
} from '@c4/reactui';
import {
    BarChart,
    Cog,
    Database,
    File,
    FileText,
    FolderOpen,
    Home,
    Settings,
    Users,
} from "@c4/shad-icons";
import { commonData, commonUserData, NavBottom07, NavUser07, VersionSwitcher1 } from "../sidebarpro-shared";

export function CompactWithClickExample() {
    const isMobile = useIsMobile();
    const [selectedVersion, setSelectedVersion] = useState(commonData.versions[0])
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
                        <VersionSwitcher1 layout={layout} versions={commonData.versions} defaultVersion={selectedVersion} />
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
                    <SidebarProFooter className={cn("border-0 pb-0.5", layout === 'compact' && "pb-2.5")}>
                        <NavUser07 avatarClassname="h-8 w-8 rounded-lg" size="sm" user={commonUserData.user} />
                    </SidebarProFooter>
                </SidebarProColumn>

            </SidebarPro>

            <main className="flex-1 px-6 py-5 bg-background overflow-auto">
                {/* <SidebarTrigger onClick={(e) => {
            setLayout(layout === "compact" ? "expanded" : "compact")
          }} /> */}

            </main>
        </div>
    );
}
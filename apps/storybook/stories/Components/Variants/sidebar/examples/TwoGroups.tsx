import React, { useEffect, useState } from "react";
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
  SidebarTrigger,
  useIsMobile,  
} from '@c4/reactui';
import {
  BarChart,
  CodeIcon,
  Cog,
  Database,
  File,
  FileText,
  FolderOpen,
  Home,
  Settings,
  Users,
} from "@c4/shad-icons";
import { commonData, commonUserData, VersionSwitcher, NavBottom07, NavUser07 } from "../sidebarpro-shared";


export function TwoGroupsExample() {
  const isMobile = useIsMobile();
    const [isShowLabel, setIsShowLabel] = useState(true);
    const [selectedVersion, setSelectedVersion] = useState(commonData.versions[0])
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
              <VersionSwitcher layout={layout} versions={commonData.versions} defaultVersion={selectedVersion} />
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
                user={commonUserData.user}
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
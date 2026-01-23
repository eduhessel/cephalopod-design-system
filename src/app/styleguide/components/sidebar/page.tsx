"use client"

import * as React from "react"
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarHeaderBranding,
    SidebarInset,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarProvider,
    SidebarRail,
    SidebarTrigger,
} from "@/components/navigation/sidebar"
import {
    Calendar,
    ChevronUp,
    Home,
    Inbox,
    Search,
    Settings,
    User2,
    Plus,
    MoreHorizontal,
    LayoutDashboard,
    Clock,
    FolderKanban,
    Users,
    Layers,
    Star,
    FileText,
    LifeBuoy,
} from "lucide-react"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/overlay/dropdown-menu"
import { Separator } from "@/components/data-display/separator"
import { Badge } from "@/components/data-display/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/data-display/avatar"

const mainItems = [
    { title: "Dashboard", icon: LayoutDashboard, url: "#", active: true },
    { title: "Calendar", icon: Calendar, url: "#" },
    { title: "Time Off", icon: Clock, url: "#" },
    { title: "Projects", icon: FolderKanban, url: "#" },
    { title: "Teams", icon: Users, url: "#" },
    { title: "Integrations", icon: Layers, url: "#" },
    { title: "Benefits", icon: Star, url: "#" },
    { title: "Documents", icon: FileText, url: "#" },
]

const favs = [
    { title: "Loom Mobile App", color: "bg-blue-500", shortcut: "⌘1" },
    { title: "Monday Redesign", color: "bg-red-500", shortcut: "⌘2" },
    { title: "Udemy Courses", color: "bg-pink-500", shortcut: "⌘3" },
]

export default function SidebarPage() {
    return (
        <div className="p-10 space-y-12">
            <div className="space-y-2">
                <h1 className="text-4xl font-bold tracking-tight">Sidebar</h1>
                <p className="text-muted-foreground">
                    A composable, responsive sidebar component with support for desktop and mobile.
                </p>
            </div>

            <section className="space-y-4">
                <h2 className="text-xl font-semibold">Cephalopod</h2>
                <div className="border rounded-xl overflow-hidden bg-background h-[800px] flex">
                    <SidebarProvider>
                        <Sidebar>
                            <SidebarHeader>
                                <SidebarMenu>
                                    <SidebarMenuItem>
                                        <SidebarHeaderBranding
                                            logo={LayoutDashboard}
                                            title="Cephalopod"
                                            subtitle="Design System"
                                        />
                                    </SidebarMenuItem>
                                </SidebarMenu>
                            </SidebarHeader>
                            <SidebarContent>
                                <SidebarGroup>
                                    <SidebarGroupLabel>MAIN</SidebarGroupLabel>
                                    <SidebarMenu>
                                        {mainItems.map((item) => (
                                            <SidebarMenuItem key={item.title}>
                                                <SidebarMenuButton isActive={item.active} tooltip={item.title}>
                                                    <item.icon className="size-4" />
                                                    <span>{item.title}</span>
                                                    {item.active && <div className="ml-auto size-1.5 rounded-full bg-primary" />}
                                                </SidebarMenuButton>
                                            </SidebarMenuItem>
                                        ))}
                                    </SidebarMenu>
                                </SidebarGroup>
                                <SidebarGroup>
                                    <SidebarGroupLabel>FAVS</SidebarGroupLabel>
                                    <SidebarMenu>
                                        {favs.map((item) => (
                                            <SidebarMenuItem key={item.title}>
                                                <SidebarMenuButton tooltip={item.title}>
                                                    <div className={`size-2 rounded-full ${item.color}`} />
                                                    <span>{item.title}</span>
                                                    <Badge variant="outline" className="ml-auto text-[10px] px-1 py-0 h-4 bg-muted/50">
                                                        {item.shortcut}
                                                    </Badge>
                                                </SidebarMenuButton>
                                            </SidebarMenuItem>
                                        ))}
                                    </SidebarMenu>
                                </SidebarGroup>
                            </SidebarContent>
                            <SidebarFooter>
                                <SidebarMenu>
                                    <SidebarMenuItem>
                                        <SidebarMenuButton>
                                            <Settings className="size-4" />
                                            <span>Settings</span>
                                        </SidebarMenuButton>
                                    </SidebarMenuItem>
                                    <SidebarMenuItem>
                                        <SidebarMenuButton>
                                            <LifeBuoy className="size-4" />
                                            <span>Support</span>
                                        </SidebarMenuButton>
                                    </SidebarMenuItem>
                                </SidebarMenu>
                                <Separator className="my-2" />
                                <SidebarMenu>
                                    <SidebarMenuItem>
                                        <SidebarMenuButton size="lg" className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground">
                                            <Avatar className="h-8 w-8 rounded-lg">
                                                <AvatarImage src="https://github.com/shadcn.png" alt="Sophia Williams" />
                                                <AvatarFallback className="rounded-lg">SW</AvatarFallback>
                                            </Avatar>
                                            <div className="grid flex-1 text-left text-sm leading-tight">
                                                <span className="truncate font-semibold">Sophia Williams</span>
                                                <span className="truncate text-xs">sophia@alignui.com</span>
                                            </div>
                                            <MoreHorizontal className="ml-auto size-4 opacity-50" />
                                        </SidebarMenuButton>
                                    </SidebarMenuItem>
                                </SidebarMenu>
                            </SidebarFooter>
                            <SidebarRail />
                        </Sidebar>
                        <SidebarInset>
                            <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4">
                                <SidebarTrigger />
                                <Separator orientation="vertical" className="mr-2 h-4" />
                                <h1 className="text-lg font-semibold">Dashboard</h1>
                            </header>
                            <main className="flex-1 p-6">
                                <div className="grid auto-rows-min gap-4 md:grid-cols-3">
                                    <div className="aspect-video rounded-xl bg-muted/50" />
                                    <div className="aspect-video rounded-xl bg-muted/50" />
                                    <div className="aspect-video rounded-xl bg-muted/50" />
                                </div>
                                <div className="mt-4 min-h-screen flex-1 rounded-xl bg-muted/50 md:min-h-min" />
                            </main>
                        </SidebarInset>
                    </SidebarProvider>
                </div>
            </section>
        </div>
    )
}


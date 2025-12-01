"use client"

import * as React from "react"
import {
  AudioWaveform,
  AppWindow,
  BookOpen,
  Command,
  CarFront,
  Settings2,
  Users,
} from "lucide-react"

import { NavMain } from "@/components/layout/nav-main"
import { NavUser } from "@/components/layout/nav-user"
import { TeamSwitcher } from "@/components/layout/team-switcher"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar"

// This is sample data.
const data = {
  user: {
    name: "shadcn",
    email: "m@example.com",
    avatar: "/avatars/shadcn.jpg",
  },
  teams: [
    {
      name: "Seminuevos Macroplaza",
      logo: CarFront,
      plan: "Enterprise",
    },
    {
      name: "Acme Corp.",
      logo: AudioWaveform,
      plan: "Startup",
    },
    {
      name: "Evil Corp.",
      logo: Command,
      plan: "Free",
    },
  ],
  navMain: [
    {
      title: "CRM",
      url: "#",
      icon: Users,
      isActive: true,
      items: [
        {
          title: "Chats",
          url: "/chats",
        },
        {
          title: "Tratos",
          url: "/deals",
        },
        {
          title: "Leads",
          url: "/leads",
        },
        {
          title: "Contactos",
          url: "/contacts",
        },
        {
          title: "Analíticas",
          url: "/analytics",
        },
      ],
    },
    {
      title: "Web",
      url: "#",
      icon: AppWindow,
      items: [
        {
          title: "Home",
          url: "/home",
        },
      ],
    },
    {
      title: "Inventario",
      url: "#",
      icon: BookOpen,
      items: [
        {
          title: "Vehículos",
          url: "/vehicles",
        },
      ],
    },
    {
      title: "Configuración",
      url: "#",
      icon: Settings2,
      items: [
        {
          title: "General",
          url: "#",
        },
        {
          title: "Team",
          url: "#",
        },
      ],
    },
  ],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <TeamSwitcher teams={data.teams} />
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}

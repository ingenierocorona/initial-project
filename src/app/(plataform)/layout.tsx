import { AppSidebar } from "@/components/layout/app-sidebar";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

export default function PlatformLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      {/* 1. El Sidebar (Menú lateral) */}
      <AppSidebar />

      {/* 2. El Inset (Contenedor principal del contenido) */}
      <SidebarInset>

        {/* 3. Aquí se renderizan tus páginas (Dashboard, CRM, Inventario) */}
        <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
          {children}
        </div>
        
      </SidebarInset>
    </SidebarProvider>
  );
}
import React from 'react';
import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

interface HeaderProps {
  // El título de la página actual (ej. "Dashboard", "Inventario")
  title: string;
  // (Opcional) Si quieres niveles intermedios ej: Inventario > Autos
  breadcrumbs?: { label: string; href: string }[];
}

export default function Header({ title, breadcrumbs = [] }: HeaderProps) {
  return (
    <header className="flex h-16 shrink-0 items-center gap-2 border-b border-slate-200 bg-white px-4 sticky top-0 z-10">
      {/* Botón para colapsar/expandir Sidebar */}
      <SidebarTrigger className="-ml-1" />
      
      <Separator
        orientation="vertical"
        className="mr-2 data-[orientation=vertical]:h-4"
      />
      
      <Breadcrumb>
        <BreadcrumbList>
          {/* 1. Inicio Siempre Visible */}
          <BreadcrumbItem className="hidden md:block">
            <BreadcrumbLink href="/dashboard">SN-TECH</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator className="hidden md:block" />

          {/* 2. Rutas Intermedias (Si las hay) */}
          {breadcrumbs.map((crumb, index) => (
            <React.Fragment key={index}>
              <BreadcrumbItem className="hidden md:block">
                <BreadcrumbLink href={crumb.href}>{crumb.label}</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator className="hidden md:block" />
            </React.Fragment>
          ))}

          {/* 3. Página Actual */}
          <BreadcrumbItem>
            <BreadcrumbPage>{title}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
    </header>
  );
}
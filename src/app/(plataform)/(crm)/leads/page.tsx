'use client';

import Header from "@/components/layout/header";
import { ActionBar } from "@/components/shared/action-bar";
import { DataTable } from "@/components/shared/data-table";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

// 1. Definición de Tipos (Feature specific)
interface LeadData {
  id: string;
  name: string;
  phone: string;
  email: string;
  channel: string;
  createdAt: string;
  assignedTo: string;
}

// 2. Datos Mock (Simulando Base de Datos)
const leadsData: LeadData[] = [
  { id: '1', name: 'Carlos Ruiz', phone: '55 1234 5678', email: 'carlos@mail.com', channel: 'Facebook', createdAt: '20/11/2025', assignedTo: 'Mariana G.' },
  { id: '2', name: 'Ana López', phone: '55 8765 4321', email: 'ana.lop@mail.com', channel: 'Walk-in', createdAt: '19/11/2025', assignedTo: 'Juan P.' },
  { id: '3', name: 'Empresa SA', phone: '55 0000 1111', email: 'contacto@empresa.com', channel: 'Referido', createdAt: '18/11/2025', assignedTo: 'Mariana G.' },
  { id: '4', name: 'Pedro Paramo', phone: '33 3333 3333', email: 'pedro@comala.mx', channel: 'Instagram', createdAt: '15/11/2025', assignedTo: 'Pedro R.' },
];

export default function LeadsPage() {
  
  // 3. Configuración de Columnas (Mapeo para la tabla reusable)
  const columns = [
    { header: '#', accessorKey: 'id' as keyof LeadData, className: "w-[50px] text-center" },
    { 
      header: 'Nombre', 
      accessorKey: 'name' as keyof LeadData,
      className: "w-[200px]",
      cell: (item: LeadData) => <span className="font-medium text-slate-900">{item.name}</span>
    },
    { header: 'Teléfono', accessorKey: 'phone' as keyof LeadData },
    { header: 'Email', accessorKey: 'email' as keyof LeadData },
    { 
      header: 'Canal', 
      cell: (item: LeadData) => (
        <Badge variant="secondary" className="bg-slate-100 text-slate-600 border-slate-200 font-normal">
          {item.channel}
        </Badge>
      )
    },
    { header: 'Fecha de Creación', accessorKey: 'createdAt' as keyof LeadData },
    { 
      header: 'Persona Asignada', 
      cell: (item: LeadData) => (
        <div className="flex items-center gap-2">
          <Avatar className="h-6 w-6 text-[10px]">
            <AvatarFallback className="bg-indigo-100 text-indigo-600">
              {item.assignedTo.substring(0,2).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <span>{item.assignedTo}</span>
        </div>
      )
    },
  ];

  return (
    <>
      {/* Header Global (Breadcrumbs) */}
      <Header 
        title="Listado de Leads" 
        breadcrumbs={[{ label: "Leads", href: "/leads" }]} 
      />

      <div className="p-2 min-h-[calc(100vh-120px)]">
        
        {/* BARRA DE ACCIONES REUSABLE */}
        <ActionBar 
          title="Lista Leads" 
          actionLabel="Lead" 
          searchPlaceholder="Buscar persona..."
          onAction={() => console.log("Abrir modal crear lead")} 
        />

        {/* TABLA REUSABLE */}
        <DataTable 
          columns={columns} 
          data={leadsData} 
        />
  
      </div>
    </>
  );
}
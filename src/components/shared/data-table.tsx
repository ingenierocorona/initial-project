import React from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";

// Definimos props genéricos para que funcione con cualquier tipo de dato
interface DataTableProps<T> {
  columns: {
    header: string;
    accessorKey?: keyof T; // La clave del objeto data (ej: 'name')
    cell?: (item: T) => React.ReactNode; // Renderizado custom opcional
    className?: string; // Para anchos específicos
  }[];
  data: T[];
}

export function DataTable<T extends { id: string | number }>({ columns, data }: DataTableProps<T>) {
  return (
    <div className="rounded-lg border border-slate-300 overflow-hidden shadow-sm">
      <Table>
        {/* HEADER GRIS (Estilo Figma) */}
        <TableHeader className="bg-[#E5E7EB]"> 
          <TableRow className="hover:bg-[#E5E7EB] border-b-slate-300">
            {columns.map((col, index) => (
              <TableHead 
                key={index} 
                className={cn("text-slate-700 font-semibold h-12", col.className)}
              >
                {col.header}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>

        <TableBody className="bg-white">
          {data.length === 0 ? (
            <TableRow>
              <TableCell colSpan={columns.length} className="h-24 text-center text-slate-500">
                No se encontraron resultados.
              </TableCell>
            </TableRow>
          ) : (
            data.map((item, rowIndex) => (
              <TableRow 
                key={item.id} 
                className="hover:bg-slate-50 border-b-slate-100 last:border-0 transition-colors"
              >
                {columns.map((col, colIndex) => (
                  <TableCell key={colIndex} className="py-3 text-slate-600 text-sm">
                    {/* Si hay render custom úsalo, si no, muestra el texto plano */}
                    {col.cell 
                      ? col.cell(item) 
                      : (col.accessorKey ? String(item[col.accessorKey]) : '-')}
                  </TableCell>
                ))}
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}
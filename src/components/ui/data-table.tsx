"use client"

// 🔹 Importaciones de TanStack Table (manejan toda la lógica de la tabla)
import {
  flexRender,                // Renderiza celdas y encabezados
  getCoreRowModel,           // Modelo base de filas
  useReactTable,             // Hook principal para crear tablas
  getFilteredRowModel,       // Filtrado global
  getSortedRowModel,         // Ordenamiento
  getPaginationRowModel,     // Paginación
} from "@tanstack/react-table"

import { useState } from "react"

// 🔹 Componentes UI de shadcn
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

export function DataTable({ columns, data }) {

  // --------------------------------------------------------------
  // 🔍 FILTRO GLOBAL (BUSCAR...)
  // --------------------------------------------------------------
  const [filtering, setFiltering] = useState("")

  // --------------------------------------------------------------
  // 🧠 CONFIGURACIÓN PRINCIPAL DE LA TABLA (TanStack)
  // --------------------------------------------------------------
  const table = useReactTable({
    data,           // Los datos recibidos
    columns,        // Las columnas definidas afuera
    state: {
      globalFilter: filtering,   // Filtro global conectado al input
      pagination: {
        pageIndex: 0,            // Página inicial
        pageSize: 5,             // Número de filas por página
      },
    },
    onGlobalFilterChange: setFiltering,  // Actualiza el filtro
    getCoreRowModel: getCoreRowModel(),  // Modelo base
    getFilteredRowModel: getFilteredRowModel(),  // Filtrar datos
    getSortedRowModel: getSortedRowModel(),      // Ordenar datos
    getPaginationRowModel: getPaginationRowModel(), // Paginación
  })

  return (
    <div className="space-y-4">
      {/* --------------------------------------------------------------
           🔍 BUSCADOR (FILTRO GLOBAL)
           - Puedes cambiar estilos, placeholder, diseño, tamaño
         -------------------------------------------------------------- */}
      <Input
        placeholder="Buscar..."
        value={filtering}
        onChange={(e) => setFiltering(e.target.value)}
        className="max-w-xs"   // Cambia tamaño del input
      />

      {/* --------------------------------------------------------------
           📦 CONTENEDOR DE TABLA
           - Puedes agregar bordes, sombras, colores, scroll, etc.
         -------------------------------------------------------------- */}
      <div className="rounded-md border">
        <Table>

          {/* --------------------------------------------------------------
               🔵 ENCABEZADOS
               - Aquí modifiques estilo de encabezados
               - Puedes agregar íconos de ordenamiento
             -------------------------------------------------------------- */}
          <TableHeader className="bg-gray-50">
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id} className="border-b">
                {headerGroup.headers.map((header) => (
                  <TableHead
                    key={header.id}
                    className="font-semibold text-gray-700 py-3 px-4"
                  >
                    {/* Renderiza encabezados */}
                    {flexRender(
                      header.column.columnDef.header,
                      header.getContext()
                    )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>

          {/* --------------------------------------------------------------
               🟢 CUERPO DE LA TABLA
               - Aquí renderizan las filas y columnas visibles
               - Cambia hover, colores alternados, fuentes, paddings, etc.
             -------------------------------------------------------------- */}
          <TableBody>
            {table.getRowModel().rows.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  className="even:bg-gray-50 hover:bg-gray-100 transition-colors border-b"
                  // 👆 aquí puedes modificar zebra stripes, hover, etc.
                >
                  {/* Celdas */}
                  {row.getVisibleCells().map((cell) => (
                    <TableCell
                      key={cell.id}
                      className="py-3 px-4 text-sm"
                      // 👆 cambia espaciado, tamaño de texto, alineación
                    >
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              // --------------------------------------------------------------
              // 🟡 MENSAJE SIN DATOS
              // --------------------------------------------------------------
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="text-center py-6 text-gray-500"
                >
                  No hay datos disponibles.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* --------------------------------------------------------------
           🔻 PAGINACIÓN
           - Puedes agregar más controles (primera, última página)
           - Cambiar estilo, centrar botones, etc.
         -------------------------------------------------------------- */}
      <div className="flex items-center justify-between pt-4">

        {/* Botón Anterior */}
        <Button
          variant="outline"
          size="sm"
          onClick={() => table.previousPage()}
          disabled={!table.getCanPreviousPage()}
        >
          ◀ Anterior
        </Button>

        {/* Texto de página actual */}
        <span className="text-sm">
          Página {table.getState().pagination.pageIndex + 1} de{" "}
          {table.getPageCount()}
        </span>

        {/* Botón Siguiente */}
        <Button
          variant="outline"
          size="sm"
          onClick={() => table.nextPage()}
          disabled={!table.getCanNextPage()}
        >
          Siguiente ▶
        </Button>

      </div>
    </div>
  )
}

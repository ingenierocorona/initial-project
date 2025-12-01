"use client"

import { ColumnDef } from "@tanstack/react-table"
import { Button } from "@/components/ui/button"

export const columns: ColumnDef<Vehiculo>[] = [
  {
    accessorKey: "vin",
    header: "VIN / Serie"
  },
  {
    accessorKey: "year",
    header: "Año",
  },
  {
    accessorKey: "marca",
    header: "Marca",
  },
  {
    accessorKey: "modelo",
    header: "Modelo",
  },
  {
    accessorKey: "ubicacion",
    header: "Ubicación",
  },
  {
    accessorKey: "precio",
    header: "Precio",
    cell: ({ row }) => {
      const value = row.getValue("precio") as number
      return new Intl.NumberFormat("es-MX", {
        style: "currency",
        currency: "MXN"
      }).format(value)
    }
  },
  {
    accessorKey: "dias",
    header: "Días en inventario",
  },
  {
    id: "acciones",
    header: "Acciones",
    cell: ({ row }) => {
      return (
        <div className="flex gap-2">
          <Button variant="ghost" size="icon">✏️</Button>
          <Button variant="ghost" size="icon">👁️</Button>
          <Button variant="ghost" size="icon">🗑️</Button>
        </div>
      )
    }
  },
]

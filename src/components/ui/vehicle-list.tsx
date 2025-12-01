"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Pencil, Trash2 } from "lucide-react"

const vehiculos = [
  {
    modelo: "Honda Civic 2020",
    vin: "1HGCM82633A123456",
    color: "Blanco",
    estado: "En revisión",
  },
  {
    modelo: "Nissan Sentra 2019",
    vin: "3N1AB7AP4KY256789",
    color: "Rojo",
    estado: "En revisión",
  },
]

export function VehicleList() {
  return (
    <div className="space-y-6">

      {/* TITULO PRINCIPAL */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Inspección Vehicular</h1>
        <p className="text-gray-600">
          Carros pendientes en revisión para valuación
        </p>
      </div>

      {/* LISTA DE CARROS */}
      <div className="space-y-5">
        {vehiculos.map((carro, index) => (
          <Card
            key={index}
            className="shadow-sm rounded-xl border bg-white"
          >
            <CardContent className="p-5">

              {/* ENCABEZADO */}
              <div className="flex justify-between items-center mb-2">
                <h2 className="text-lg font-semibold text-gray-800">
                  {carro.modelo}
                </h2>

                <Badge className="bg-yellow-100 text-yellow-700 font-medium px-3 py-1 rounded-full">
                  {carro.estado}
                </Badge>
              </div>

              {/* INFO DEL VEHÍCULO */}
              <div className="text-gray-700 leading-tight space-y-1">
                <p>
                  <span className="font-medium">VIN:</span> {carro.vin}
                </p>
                <p>
                  <span className="font-medium">Color:</span> {carro.color}
                </p>
              </div>

              {/* BOTONES */}
              <div className="flex gap-3 mt-4">
                <Button
                  variant="outline"
                  className="flex items-center gap-2 border-blue-500 text-blue-600 hover:bg-blue-50"
                >
                  <Pencil className="h-4 w-4" />
                  Editar
                </Button>

                <Button
                  variant="outline"
                  className="flex items-center gap-2 border-red-500 text-red-600 hover:bg-red-50"
                >
                  <Trash2 className="h-4 w-4" />
                  Eliminar
                </Button>
              </div>

            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

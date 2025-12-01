"use client";

import { useState } from "react";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectGroup,
  SelectItem,
} from "@/components/ui/select";

// Lista de servicios disponibles
const serviciosDisponibles = [
  { id: 1, nombre: "Servicio de frenos", precio: 0.0, descripcion: "Revisión básica del sistema de frenos." },
  { id: 2, nombre: "Auxilio Mecánico", precio: 0.0, descripcion: "Asistencia en caso de emergencia mecánica." },
  { id: 3, nombre: "Cambio de aceite", precio: 0.0, descripcion: "Cambio de aceite y revisión general." },
  { id: 4, nombre: "Lavado completo", precio: 0.0, descripcion: "Lavado exterior e interior." },
];

export default function CotizacionServicios() {
  const [servicios, setServicios] = useState<any[]>([]);
  const [descripcion, setDescripcion] = useState("");

  // Agregar un servicio desde el Select
  const agregarServicio = (id: string) => {
    const servicio = serviciosDisponibles.find((s) => s.id === Number(id));
    if (servicio && !servicios.find((s) => s.id === servicio.id)) {
      setServicios([...servicios, servicio]);
    }
  };

  return (
    <div className="p-8 space-y-6">

      {/* ------------------------------------------------------------
          SELECT PARA ELEGIR SERVICIO
        ------------------------------------------------------------ */}
      <div className="space-y-2">
        <label className="font-semibold">Selecciona un servicio:</label>

        <Select onValueChange={agregarServicio}>
          <SelectTrigger className="w-full">
            <SelectValue placeholder="-- Seleccionar --" />
          </SelectTrigger>

          <SelectContent>
            <SelectGroup>
              {serviciosDisponibles.map((s) => (
                <SelectItem key={s.id} value={String(s.id)}>
                  {s.nombre}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>

      {/* ------------------------------------------------------------
          LISTA DE SERVICIOS SELECCIONADOS
        ------------------------------------------------------------ */}
      <div className="p-4 bg-gray-50 rounded-xl shadow-sm border">
        <p className="text-center font-semibold text-gray-700 mb-4">
          Servicios seleccionados
        </p>

        {servicios.length === 0 ? (
          <p className="text-center text-gray-500">No hay servicios aún.</p>
        ) : (
          <div className="space-y-3">
            {servicios.map((s) => (
              <div
                key={s.id}
                className="flex items-center justify-between bg-white border rounded-xl p-4 shadow-sm"
              >
                <div>
                  <p className="font-medium">{s.nombre}</p>
                  <p className="text-sm text-gray-500">{s.descripcion}</p>
                </div>
                <span className="px-3 py-1 border rounded-lg bg-gray-50 text-gray-700">
                  ${s.precio.toFixed(2)}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ------------------------------------------------------------
          DESCRIPCIÓN ADICIONAL
        ------------------------------------------------------------ */}
      <div className="space-y-2 bg-white p-4 rounded-xl shadow-sm border">
        <label className="font-semibold">Descripción adicional:</label>

        <textarea
          className="w-full min-h-[120px] border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-blue-300"
          placeholder="Escribe una descripción..."
          value={descripcion}
          onChange={(e) => setDescripcion(e.target.value)}
        />
      </div>

      {/* ------------------------------------------------------------
          BOTÓN FINALIZAR
        ------------------------------------------------------------ */}
      <button className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-4 rounded-xl">
        Finalizar Cotización
      </button>
    </div>
  );
} 

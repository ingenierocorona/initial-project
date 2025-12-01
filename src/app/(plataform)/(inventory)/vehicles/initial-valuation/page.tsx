// app/valuacion-vehiculo/page.jsx
"use client";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export default function ValuacionVehiculo() {
  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8">

      <h1 className="text-3xl font-semibold text-center">
        Solicitud de Valuación de Vehículo
      </h1>

      {/* DATOS DEL SOLICITANTE */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border space-y-6">
        
        <h2 className="text-xl font-semibold">Datos del Solicitante</h2>

        {/* GRID: Nombre + Apellido Paterno + Apellido Materno */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          
          <div className="space-y-2">
            <label className="font-medium">Nombre</label>
            <Input placeholder="Juan" />
          </div>

          <div className="space-y-2">
            <label className="font-medium">Apellido Paterno</label>
            <Input placeholder="Pérez" />
          </div>

          <div className="space-y-2">
            <label className="font-medium">Apellido Materno</label>
            <Input placeholder="López" />
          </div>
        </div>

        {/* Email / Celular */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="font-medium">Email</label>
            <Input placeholder="correo@example.com" />
          </div>

          <div className="space-y-2">
            <label className="font-medium">Celular</label>
            <Input placeholder="662 123 4567" />
          </div>
        </div>
      </div>

      {/* DATOS DEL VEHÍCULO */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border space-y-6">
        
        <h2 className="text-xl font-semibold">Datos del Vehículo</h2>

        {/* Marca / Modelo / Kilometraje / Año */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <div className="space-y-2">
            <label className="font-medium">Marca</label>
            <Input placeholder="Toyota" />
          </div>

          <div className="space-y-2">
            <label className="font-medium">Modelo</label>
            <Input placeholder="Corolla" />
          </div>

          <div className="space-y-2">
            <label className="font-medium">Kilometraje</label>
            <Input placeholder="50000" />
          </div>

          <div className="space-y-2">
            <label className="font-medium">Año</label>
            <Input placeholder="2020" />
          </div>
        </div>

        <div className="space-y-2">
          <label className="font-medium">Descripción</label>
          <Textarea
            className="h-32"
            placeholder="Describe brevemente el estado del vehículo, detalles importantes, modificaciones, etc..."
          />
        </div>
      </div>

      {/* Botón Enviar */}
      <div className="flex justify-end">
        <Button className="px-10 py-5 text-lg bg-green-700 hover:bg-green-800 text-white">
          Enviar Valuación
        </Button>
      </div>
    </div>
  );
}

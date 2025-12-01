// app/servicio-pintado/page.jsx
"use client";

import { useState } from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function ServicioPintado() {
  const [tipo, setTipo] = useState("Esfumado");

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">

      {/* ============================
          TÍTULO
      ============================ */}
      <h2 className="text-2xl font-semibold">Servicio de Pintado</h2>

      {/* ============================
          SELECT DE TIPO DE PINTADO
      ============================ */}
      <div className="space-y-2">
        <label className="font-medium">Tipo de Pintado</label>

        <Select onValueChange={setTipo} defaultValue={tipo}>
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Selecciona un tipo" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Esfumado">Esfumado</SelectItem>
            <SelectItem value="Metálico">Metálico</SelectItem>
            <SelectItem value="Brillante">Brillante</SelectItem>
            <SelectItem value="Personalizado">Personalizado</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* ============================
          TABLA DE PRECIOS Y CANTIDADES
      ============================ */}
      <div className="p-4 rounded-xl border bg-white shadow-sm">
        {[
          { label: "Piezas Chicas" },
          { label: "Piezas Medianas" },
          { label: "Piezas Grandes" },
        ].map((item, index) => (
          <div key={index} className="grid grid-cols-3 items-center gap-4 py-2">
            
            {/* Nombre del tipo */}
            <span className="font-medium">{item.label}:</span>

            {/* Input precio */}
            <Input placeholder="$0.00" className="text-center" />

            {/* Cantidad */}
            <div className="flex items-center gap-2">
              <span className="font-medium">Cantidad:</span>
              <Input type="number" min="0" defaultValue={0} className="w-20 text-center"/>
            </div>
          </div>
        ))}
      </div>

      {/* ============================
          SUBIR IMÁGENES (BLOQUE VACÍO SOLO VISUAL)
      ============================ */}
      <div className="space-y-2">
        <label className="font-medium">Cargar Imágenes</label>

        <div className="h-40 border-2 border-dashed rounded-xl flex items-center justify-center text-center text-gray-500 p-4">
          <div>
            <p>Haz clic para subir imágenes</p>
            <p className="text-xs mt-1">(Solo diseño, sin funcionalidad)</p>
          </div>
        </div>
      </div>

      {/* ============================
          DESCRIPCIÓN DEL SERVICIO
      ============================ */}
      <div className="space-y-2">
        <label className="font-medium">Descripción</label>
        <Textarea placeholder="Describe el servicio..." className="h-32" />
      </div>

      {/* ============================
          BOTÓN
      ============================ */}
      <Button className="w-full py-6 text-lg">Siguiente</Button>
    </div>
  );
}

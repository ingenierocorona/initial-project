"use client";

import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectGroup,
  SelectItem,
} from "@/components/ui/select";

export default function DetalladoGeneral() {
  return (
    // Contenedor principal con padding y separación entre secciones
    <div className="p-8 space-y-6">

      {/* ------------------------------------------------------------
          TÍTULO PRINCIPAL DE LA PÁGINA
        ------------------------------------------------------------ */}
      <h1 className="text-3xl font-bold">Detallado General</h1>

      {/* ------------------------------------------------------------
          SELECT: Concepto / Tipo de Vehículo
          Esta sección incluye la etiqueta y el componente Select
        ------------------------------------------------------------ */}
      <div className="space-y-2">
        <label className="font-medium">Concepto (Tipo de Vehículo)</label>

        {/* Select de shadcn/ui */}
        <Select>
          {/* Botón visible del select */}
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Selecciona un tipo de vehículo" />
          </SelectTrigger>

          {/* Contenido desplegable del Select */}
          <SelectContent>
            <SelectGroup>
              {/* Opciones disponibles dentro del dropdown */}
              <SelectItem value="auto_chico">Auto Chico</SelectItem>
              <SelectItem value="auto_mediano">Auto Mediano</SelectItem>
              <SelectItem value="camioneta">Camioneta</SelectItem>
              <SelectItem value="suv">SUV</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>

      {/* ------------------------------------------------------------
          TIPO DE DETALLADO
          Botones estilo “cards” colocados en dos columnas
        ------------------------------------------------------------ */}
      <div>
        <p className="font-medium mb-2">Tipo de Detallado</p>

        {/* Grid para acomodar los botones */}
        <div className="grid grid-cols-2 gap-4">
          {/* Cada botón representa un tipo */}
          <button className="bg-white border rounded-xl py-4 shadow-sm hover:bg-gray-50">
            Semi Detallado
          </button>

          <button className="bg-white border rounded-xl py-4 shadow-sm hover:bg-gray-50">
            Detallado General
          </button>

          <button className="bg-white border rounded-xl py-4 shadow-sm hover:bg-gray-50">
            Detallado Plus
          </button>

          <button className="bg-white border rounded-xl py-4 shadow-sm hover:bg-gray-50">
            Detallado Deluxe
          </button>
        </div>
      </div>

      {/* ------------------------------------------------------------
          ÁREA PARA SUBIR IMÁGENES (solo diseño)
          Aún no tiene funcionalidad, solo estilo
        ------------------------------------------------------------ */}
      <div className="space-y-2">
        <p className="font-medium">Cargar Imágenes</p>

        <div className="border border-dashed rounded-xl p-10 text-center text-gray-500">
          <p>Haz clic para subir imágenes</p>
          <p className="text-xs">(Solo diseño, sin funcionalidad)</p>
        </div>
      </div>

      {/* ------------------------------------------------------------
          TEXTAREA PARA DESCRIPCIÓN
        ------------------------------------------------------------ */}
      <div className="space-y-2">
        <p className="font-medium">Descripción</p>

        <textarea
          className="w-full min-h-[120px] border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-blue-300"
          placeholder="Escribe una descripción..."
        />
      </div>
    </div>
  );
}

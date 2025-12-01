'use client';

import { Plus, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface ActionBarProps {
  title: string;               // Ej: "LEADS", "INVENTARIO"
  actionLabel?: string;        // Ej: "Lead", "Auto" (Para el botón "Agregar ...")
  onAction?: () => void;       // Función al hacer click en Agregar
  showSearch?: boolean;
  searchPlaceholder?: string;
}

export function ActionBar({ 
  title, 
  actionLabel, 
  onAction, 
  showSearch = true,
  searchPlaceholder = "Buscar..."
}: ActionBarProps) {
  return (
    <div className="flex flex-col md:flex-row justify-between items-center border-b border-slate-200 bg-white mb-6">
      {/* Título de la sección (Estilo Figma: Uppercase, Bold) */}
      <h2 className="text-lg font-bold text-slate-800 tracking-wide mb-2 md:mb-0">
        {title}
      </h2>

      {/* Área de Acciones (Derecha) */}
      <div className="flex items-center gap-3 w-full md:w-auto mb-4">
        
        {/* Botón Agregar (Estilo Figma: Blanco con borde, texto oscuro) */}
        {actionLabel && (
          <Button 
            onClick={onAction}
            variant="outline" 
            className="bg-white border-slate-300 text-slate-700 hover:bg-slate-50 shadow-sm font-medium"
          >
            Agregar {actionLabel}
            <Plus className="ml-2 h-4 w-4" />
          </Button>
        )}

        {/* Buscador con Icono */}
        {showSearch && (
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 h-4 w-4" />
            <Input 
              placeholder={searchPlaceholder} 
              className="pl-9 bg-white border-slate-300 rounded-md focus-visible:ring-slate-400"
            />
          </div>
        )}
      </div>
    </div>
  );
}
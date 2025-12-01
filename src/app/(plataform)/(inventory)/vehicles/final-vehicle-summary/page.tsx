"use client";

import { Input } from "@/components/ui/input";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";

export default function CotizacionFinal() {
  return (
    <div className="p-8 space-y-8">

      {/* -------------------------------------------------------------
          TÍTULO PRINCIPAL
      -------------------------------------------------------------- */}
      <h1 className="text-3xl font-bold text-center">Cotización de Vehículo</h1>

      {/* -------------------------------------------------------------
          DATOS DEL VEHÍCULO
      -------------------------------------------------------------- */}
      <section className="bg-white p-6 rounded-xl shadow-sm border">
        <h2 className="font-semibold text-lg mb-4 text-center">Datos de vehículo</h2>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">

          <div className="col-span-2">
            <p className="text-sm font-medium">Marca</p>
            <Input value="Nissan" readOnly />
          </div>

          <div className="col-span-2">
            <p className="text-sm font-medium">Modelo</p>
            <Input value="Versa" readOnly />
          </div>

          <div>
            <p className="text-sm font-medium">Año</p>
            <Input value="2016" readOnly />
          </div>

          <div className="col-span-2">
            <p className="text-sm font-medium">Número de serie (VIN)</p>
            <Input value="1N4AL3AP1GC123456" readOnly />
          </div>

          <div>
            <p className="text-sm font-medium">Kilometraje</p>
            <Input value="85,000 km" readOnly />
          </div>

        </div>
      </section>

      {/* -------------------------------------------------------------
          CARROCERÍA Y PINTURA
      -------------------------------------------------------------- */}
      <section className="bg-white p-6 rounded-xl shadow-sm border space-y-4">
        <h2 className="font-semibold text-lg">Carrocería y pintura</h2>

        <div className="w-full">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b">
                <th className="text-left py-2 font-medium">Categoría</th>
                <th className="text-center font-medium">Cant.</th>
                <th className="text-center font-medium">Tipo de pintura</th>
                <th className="text-center font-medium">Precio Unit.</th>
                <th className="text-right font-medium">Subtotal</th>
              </tr>
            </thead>

            <tbody>
              <tr className="border-b">
                <td className="py-2">P. Chicas</td>
                <td className="text-center">3</td>
                <td className="text-center">Perlado</td>
                <td className="text-center">$1,000</td>
                <td className="text-right">$3,000</td>
              </tr>

              <tr className="border-b">
                <td className="py-2">P. Medianas</td>
                <td className="text-center">3</td>
                <td className="text-center">Candy</td>
                <td className="text-center">$1,800</td>
                <td className="text-right">$5,400</td>
              </tr>

              <tr>
                <td className="py-2">P. Grandes</td>
                <td className="text-center">1</td>
                <td className="text-center">Normal</td>
                <td className="text-center">$2,500</td>
                <td className="text-right">$2,500</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p className="text-right font-semibold text-lg">
          Total Carrocería y pintura: <span className="text-black">$9,100</span>
        </p>
      </section>

      {/* -------------------------------------------------------------
          DETALLADO
      -------------------------------------------------------------- */}
      <section className="bg-white p-6 rounded-xl shadow-sm border space-y-4">
        <h2 className="font-semibold text-lg">Detallado</h2>

        <p className="font-medium text-sm">Tipo de detallado seleccionado</p>

        <Select defaultValue="plus">
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Seleccionar" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="general">Detallado General</SelectItem>
            <SelectItem value="plus">Detallado Plus</SelectItem>
            <SelectItem value="deluxe">Detallado Deluxe</SelectItem>
          </SelectContent>
        </Select>

        <div className="text-right">
          <p className="text-sm font-medium">Costo:</p>
          <p className="text-lg font-semibold">$1,500.00</p>
        </div>
      </section>

      {/* -------------------------------------------------------------
          SERVICIOS
      -------------------------------------------------------------- */}
      <section className="bg-white p-6 rounded-xl shadow-sm border space-y-4">
        <h2 className="font-semibold text-lg">Servicios</h2>

        <table className="w-full text-sm">
          <tbody>
            <tr className="border-b">
              <td className="py-2">Servicio de frenos</td>
              <td className="text-right">$1,700.00</td>
            </tr>

            <tr className="border-b">
              <td className="py-2">Auxilio Mecánico</td>
              <td className="text-right">$550.00</td>
            </tr>

            <tr className="border-b">
              <td className="py-2">Suspensión</td>
              <td className="text-right">$300.00</td>
            </tr>

            <tr>
              <td className="py-2">Cambio de soportes</td>
              <td className="text-right">$300.00</td>
            </tr>
          </tbody>
        </table>

        <p className="text-right font-semibold text-lg">
          Total de servicios: <span className="text-black">$2,850.00</span>
        </p>
      </section>

      {/* -------------------------------------------------------------
          PRESUPUESTO FINAL
      -------------------------------------------------------------- */}
      <section className="bg-white p-6 rounded-xl shadow-sm border space-y-4">
        <h2 className="font-semibold text-lg">Presupuesto final</h2>

        <div className="space-y-1 text-right text-sm">
          <p>Carrocería y pintura: <strong>$9,100.00</strong></p>
          <p>Detallado: <strong>$1,500.00</strong></p>
          <p>Servicios: <strong>$2,850.00</strong></p>
        </div>

        <p className="text-right text-2xl font-bold text-green-600">
          Total a pagar: $13,450.00
        </p>
      </section>
    </div>
  );
}

import { DataTable } from "@/components/ui/data-table"
import { columns } from "@/components/ui/columns"

const vehiculos = [
  {
    vin: "1HGCM82633A123456",
    year: 2020,
    marca: "Honda",
    modelo: "Civic",
    ubicacion: "Macroplaza",
    precio: 320000,
    dias: 45,
  },
  {
    vin: "3N1AB7AP4KY256789",
    year: 2019,
    marca: "Nissan",
    modelo: "Sentra",
    ubicacion: "Macroplaza",
    precio: 280000,
    dias: 30,
  },

    {
    vin: "2FMDK3GC4BBA12345",
    year: 2021,
    marca: "Ford",
    modelo: "Edge",
    ubicacion: "Macroplaza",
    precio: 450000,
    dias: 20,
  },

      {
    vin: "2FMDK3GC4BBA12345",
    year: 2021,
    marca: "Ford",
    modelo: "Edge",
    ubicacion: "Macroplaza",
    precio: 450000,
    dias: 20,
  },

      {
    vin: "2FMDK3GC4BBA12345",
    year: 2021,
    marca: "Ford",
    modelo: "Edge",
    ubicacion: "Macroplaza",
    precio: 450000,
    dias: 20,
  },

      {
    vin: "2FMDK3GC4BBA12345",
    year: 2021,
    marca: "Ford",
    modelo: "Edge",
    ubicacion: "Macroplaza",
    precio: 450000,
    dias: 20,
  },

      {
    vin: "2FMDK3GC4BBA12345",
    year: 2021,
    marca: "Ford",
    modelo: "Edge",
    ubicacion: "Macroplaza",
    precio: 450000,
    dias: 20,
  },

      {
    vin: "2FMDK3GC4BBA12345",
    year: 2021,
    marca: "Ford",
    modelo: "Edge",
    ubicacion: "Macroplaza",
    precio: 450000,
    dias: 20,
  },


]

export default function Page() {
  return (
    <div className="p-4">
      <DataTable columns={columns} data={vehiculos} />
    </div>
  )
}

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  TableCaption,
} from "@/components/ui/table";

export function VehiclesTable() {
  const vehicles = [
    {
      id: 1,
      vin: "1HGCM82633A123456",
      ano: "2020",
      marca: "Honda",
      modelo: "Civic",
      ubicacion: "Macroplaza",
      precio: "$320,000 MXN",
      diasInventario: "45",
      acciones: "Editar | Eliminar",
    },
    {
      id: 2,
      vin: "2FMDK3GC4BBA12345",
      ano: "2019",
      marca: "Ford",
      modelo: "Edge",
      ubicacion: "Macroplaza",
      precio: "$450,000 MXN",
      diasInventario: "30",
      acciones: "Editar | Eliminar",
    },
    {
      id: 3,
      vin: "3N1AB7AP7HY123456",
      ano: "2021",
      marca: "Nissan",
      modelo: "Sentra",
      ubicacion: "Macroplaza",
      precio: "$280,000 MXN",
      diasInventario: "20",
      acciones: "Editar | Eliminar",
    },
  ];

  return (
    <Table>
      <TableCaption>Vehículos en Inventario</TableCaption>

      <TableHeader>
        <TableRow>
          <TableHead>ID</TableHead>
          <TableHead>VIN</TableHead>
          <TableHead>Año</TableHead>
          <TableHead>Marca</TableHead>
          <TableHead>Modelo</TableHead>
          <TableHead>Ubicación</TableHead>
          <TableHead className="text-right">Precio</TableHead>
          <TableHead className="text-center">Días</TableHead>
          <TableHead className="text-center">Acciones</TableHead>
        </TableRow>
      </TableHeader>

      <TableBody>
        {vehicles.map((car) => (
          <TableRow key={car.id}>
            <TableCell>{car.id}</TableCell>
            <TableCell>{car.vin}</TableCell>
            <TableCell>{car.ano}</TableCell>
            <TableCell>{car.marca}</TableCell>
            <TableCell>{car.modelo}</TableCell>
            <TableCell>{car.ubicacion}</TableCell>
            <TableCell className="text-right">{car.precio}</TableCell>
            <TableCell className="text-center">{car.diasInventario}</TableCell>
            <TableCell className="text-center">{car.acciones}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

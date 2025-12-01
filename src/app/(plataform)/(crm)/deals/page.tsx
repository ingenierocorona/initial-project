import Header from "@/components/layout/header";

export default function DealsPage() {
  return (
    <>
      <Header 
        title="Listado de Tratos" 
        breadcrumbs={[{ label: "Tratos", href: "/deals" }]} 
      />

      <div className="p-4">
         <h1>Tabla de Tratos...</h1>
      </div>
    </>
  )
}
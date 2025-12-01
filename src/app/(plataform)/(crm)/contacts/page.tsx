import Header from "@/components/layout/header";

export default function ContactsPage() {
  return (
    <>
      <Header 
        title="Listado de Contactos" 
        breadcrumbs={[{ label: "Contactos", href: "/contacts" }]} 
      />

      <div className="p-4">
         <h1>Tabla de Contactos...</h1>
      </div>
    </>
  );
}
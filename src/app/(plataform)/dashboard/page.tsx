import Header from "@/components/layout/header";

export default function DashboardPage() {
  return ( 
    <>
      {/* --- HEADER DE LA PÁGINA --- */}
      <Header 
        title="Dashboard" 
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }]} 
      />
      
      {/* --- CONTENIDO DEL DASHBOARD --- */}
      <div className="flex flex-1 flex-col gap-4 p-4">
        {/* Grid de KPIs (Ejemplo generado por shadcn) */}
        <div className="grid auto-rows-min gap-4 md:grid-cols-3">
          <div className="bg-white aspect-video rounded-xl border border-slate-200 shadow-sm flex items-center justify-center text-slate-400">
            Gráfico Ventas
          </div>
          <div className="bg-white aspect-video rounded-xl border border-slate-200 shadow-sm flex items-center justify-center text-slate-400">
            Gráfico Leads
          </div>
          <div className="bg-white aspect-video rounded-xl border border-slate-200 shadow-sm flex items-center justify-center text-slate-400">
            Gráfico Inventario
          </div>
        </div>

        {/* Área principal grande */}
        <div className="bg-white min-h-[50vh] flex-1 rounded-xl border border-slate-200 shadow-sm p-6">
          <h2 className="font-semibold text-lg mb-4">Actividad Reciente</h2>
          <p className="text-slate-500">Aquí irán las tablas o reportes detallados.</p>
        </div>
      </div>
    </>
  )
}
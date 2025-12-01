import Header from "@/components/layout/header";

export default function AnalyticsPage() {
  return (
    <>
      <Header 
        title="Analytics" 
        breadcrumbs={[{ label: "Analytics", href: "/analytics" }]} 
      />

      <div className="p-4">
         <h1>Analytics Content...</h1>
      </div>
    </>
  );
}

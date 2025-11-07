import DashboardClient from "@/components/dashboard/dashboard-client";

export default async function DashboardPage() {
  return (
    <div className="container py-10">
      <h1 className="text-3xl font-bold tracking-tight font-headline mb-8">
        Your Sustainability Dashboard
      </h1>
      <DashboardClient />
    </div>
  );
}

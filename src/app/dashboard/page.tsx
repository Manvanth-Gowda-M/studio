import DashboardClient from "@/components/dashboard/dashboard-client";
import { getI18n } from "@/locales/server";

export default async function DashboardPage() {
  const t = await getI18n();

  return (
    <div className="container py-10">
      <h1 className="text-3xl font-bold tracking-tight font-headline mb-8">
        {t('dashboard.title')}
      </h1>
      <DashboardClient />
    </div>
  );
}

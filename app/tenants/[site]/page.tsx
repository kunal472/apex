import TenantDashboard from "@/components/TenantDashboard";

export default async function SitePage({
  params,
}: {
  params: Promise<{ site: string }>;
}) {
  const { site } = await params;
  
  return <TenantDashboard site={site} />;
}

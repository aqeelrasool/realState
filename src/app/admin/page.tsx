import { AdminDashboard } from "@/components/AdminDashboard";
import { isAdminAuthenticated } from "@/lib/auth";
import { fetchInventory, fetchProjects } from "@/lib/data";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Dashboard",
};

export default async function AdminPage() {
  const [authenticated, invRes, projRes] = await Promise.all([
    isAdminAuthenticated(),
    fetchInventory(),
    fetchProjects(),
  ]);

  return (
    <AdminDashboard
      initialAuthenticated={authenticated}
      initialInventory={invRes.items}
      initialProjects={projRes.items}
      storageMode={invRes.mode}
    />
  );
}

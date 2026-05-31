
import Sidebar from "@/components/layout/Sidebar";
import DashboardMain from "@/components/dashboard/DashboardMain";
export default function Home() {
  return (
    <div className="flex flex-col md:flex-row">
          <Sidebar />
          <DashboardMain />
    </div>
  );
}

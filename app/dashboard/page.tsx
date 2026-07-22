import StatCard from "../components/ui/dashboard/stat-card";
import SalesChart from "../components/ui/dashboard/sales-chart";
import {
  DollarSign,
  ShoppingCart,
  Package,
  Users,
} from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-white">
        Dashboard
      </h1>

      {/* Stat Cards */}
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Penjualan Hari Ini"
          value="Rp12.450.000"
          change="+12.5%"
          icon={DollarSign}
        />

        <StatCard
          title="Pesanan"
          value="231"
          change="+8%"
          icon={ShoppingCart}
        />

        <StatCard
          title="Produk"
          value="582"
          change="+2%"
          icon={Package}
        />

        <StatCard
          title="Pembeli"
          value="1.203"
          change="+15%"
          icon={Users}
        />
      </div>

      {/* Sales Chart */}
      <SalesChart />
    </div>
  );
}
import AnalyticsCards from "@/components/admin/AnalyticsCards";
import TransactionTable from "@/components/admin/TransactionTable";
import SettingsForm from "@/components/admin/SettingsForm";

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-white">Dashboard</h1>

      {/* Analytics Cards */}
      <AnalyticsCards />

      {/* Transaction Table */}
      <TransactionTable />

      {/* Settings Form */}
      <div className="mt-8">
        <SettingsForm />
      </div>
    </div>
  );
}

import UsersTable from "@/components/admin/UsersTable";

export default function UsersPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-white">Users</h1>
      <UsersTable />
    </div>
  );
}

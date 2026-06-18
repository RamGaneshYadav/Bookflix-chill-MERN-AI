import AdminLayout from '../components/admin/AdminLayout';

const AdminSettingsPage = () => {
  return (
    <AdminLayout>
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        <h1 className="text-2xl font-semibold text-slate-900">Settings</h1>
        <p className="text-sm text-slate-600">Configure platform wide settings.</p>

        <div className="mt-6 rounded-lg border bg-white p-4 shadow-sm">No settings configured.</div>
      </div>
    </AdminLayout>
  );
};

export default AdminSettingsPage;

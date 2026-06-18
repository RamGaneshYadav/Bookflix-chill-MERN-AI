import { useEffect, useState } from 'react';
import AdminLayout from '../components/admin/AdminLayout';
import { getAdminUsers, deleteAdminUser } from '../services/admin.service';

const AdminUsersPage = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await getAdminUsers();
        setUsers(res.data || []);
      } catch (err) {
        console.error(err);
      }
    };
    load();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete user?')) return;
    try {
      await deleteAdminUser(id);
      setUsers((u) => u.filter((x) => x._id !== id));
    } catch (err) {
      alert(err.response?.data?.message || 'Delete failed');
    }
  };

  return (
    <AdminLayout>
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        <h1 className="text-2xl font-semibold text-slate-900">Manage Users</h1>
        <p className="text-sm text-slate-600">Review and remove users from the platform.</p>

        <div className="mt-6 grid gap-4">
          {users.map((u) => (
            <div key={u._id} className="flex items-center justify-between rounded-lg border p-4 shadow-sm">
              <div>
                <p className="font-semibold text-slate-900">{u.name}</p>
                <p className="text-sm text-slate-500">{u.email}</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-slate-500">{u.role}</span>
                <button onClick={() => handleDelete(u._id)} className="rounded-full bg-rose-500 px-3 py-2 text-sm font-semibold text-white">Delete</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminUsersPage;

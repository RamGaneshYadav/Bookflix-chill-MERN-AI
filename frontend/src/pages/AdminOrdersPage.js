import AdminLayout from '../components/admin/AdminLayout';
import { useEffect, useState } from 'react';
import { getAdminOrders } from '../services/admin.service';

const AdminOrdersPage = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await getAdminOrders();
        setOrders(res.data.orders || []);
      } catch (err) {
        console.error(err);
      }
    };
    load();
  }, []);

  return (
    <AdminLayout>
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        <h1 className="text-2xl font-semibold text-slate-900">Orders</h1>
        <p className="text-sm text-slate-600">Recent orders and sales overview.</p>

        <div className="mt-6 overflow-x-auto rounded-lg border bg-white shadow-sm">
          <table className="w-full table-auto">
            <thead>
              <tr className="bg-slate-50">
                <th className="px-4 py-3 text-left text-sm text-slate-600">Order ID</th>
                <th className="px-4 py-3 text-left text-sm text-slate-600">User</th>
                <th className="px-4 py-3 text-left text-sm text-slate-600">Items</th>
                <th className="px-4 py-3 text-left text-sm text-slate-600">Total</th>
                <th className="px-4 py-3 text-left text-sm text-slate-600">Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.length === 0 ? (
                <tr><td colSpan={5} className="p-6 text-center text-sm text-slate-500">No orders yet</td></tr>
              ) : orders.map((o) => (
                <tr key={o._id} className="border-t">
                  <td className="px-4 py-3 text-sm text-slate-700">{o._id}</td>
                  <td className="px-4 py-3 text-sm text-slate-700">{o.user?.name} <div className="text-xs text-slate-500">{o.user?.email}</div></td>
                  <td className="px-4 py-3 text-sm text-slate-700">{o.items?.map(i => i.book?.title).join(', ')}</td>
                  <td className="px-4 py-3 text-sm text-slate-700">{o.totalAmount}</td>
                  <td className="px-4 py-3 text-sm text-slate-700">{o.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminOrdersPage;

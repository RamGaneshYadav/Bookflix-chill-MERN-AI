import AdminLayout from '../components/admin/AdminLayout';
import { useEffect, useState } from 'react';
import { getAdminPayments, approveAdminPayment } from '../services/admin.service';

const AdminPaymentsPage = () => {
  const [payments, setPayments] = useState([]);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await getAdminPayments();
        setPayments(res.data.payments || []);
      } catch (err) {
        console.error(err);
      }
    };
    load();
  }, []);

  const handleApprove = async (id) => {
    if (!window.confirm('Approve payment?')) return;
    try {
      await approveAdminPayment(id);
      setPayments((p) => p.map((x) => (x._id === id ? { ...x, status: 'success' } : x)));
    } catch (err) {
      alert(err.response?.data?.message || 'Approve failed');
    }
  };

  return (
    <AdminLayout>
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        <h1 className="text-2xl font-semibold text-slate-900">Payment Approval</h1>
        <p className="text-sm text-slate-600">Review pending payments and approve or refund as needed.</p>

        <div className="mt-6 space-y-4">
          {payments.length === 0 ? (
            <div className="rounded-lg border bg-white p-4 shadow-sm">No payments yet.</div>
          ) : payments.map((pay) => (
            <div key={pay._id} className="flex items-center justify-between rounded-lg border bg-white p-4 shadow-sm">
              <div>
                <p className="font-semibold text-slate-900">{pay.user?.name} — {pay.amount} {pay.currency}</p>
                <p className="text-sm text-slate-500">{pay.status} • {new Date(pay.createdAt).toLocaleString()}</p>
              </div>
              <div>
                {pay.status !== 'success' && (
                  <button onClick={() => handleApprove(pay._id)} className="rounded-full bg-cyan-500 px-3 py-2 text-sm font-semibold text-white">Approve</button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminPaymentsPage;

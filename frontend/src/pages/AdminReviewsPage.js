import { useEffect, useState } from 'react';
import AdminLayout from '../components/admin/AdminLayout';
import { getAdminReviews } from '../services/admin.service';

const AdminReviewsPage = () => {
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await getAdminReviews();
        setReviews(res.data || []);
      } catch (err) {
        console.error(err);
      }
    };
    load();
  }, []);

  return (
    <AdminLayout>
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        <h1 className="text-2xl font-semibold text-slate-900">Manage Reviews</h1>
        <p className="text-sm text-slate-600">Moderate book reviews and respond to feedback.</p>

        <div className="mt-6 space-y-4">
          {reviews.map((r) => (
            <div key={r._id} className="rounded-lg border p-4 shadow-sm bg-white">
              <p className="font-semibold text-slate-900">{r.user?.name} — <span className="text-sm text-slate-500">{r.book?.title}</span></p>
              <p className="mt-2 text-sm text-slate-700">{r.comment}</p>
            </div>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminReviewsPage;

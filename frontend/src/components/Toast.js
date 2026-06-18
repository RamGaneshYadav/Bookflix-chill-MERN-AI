import { motion, AnimatePresence } from 'framer-motion';

const Toast = ({ open, onClose, items = [] }) => {
  return (
    <AnimatePresence>
      {open && (
        <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="fixed right-6 top-6 z-50 w-80">
          <div className="rounded-lg border bg-white p-3 shadow-lg">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-slate-900">Notifications</h3>
              <button onClick={onClose} className="text-sm text-slate-500">Close</button>
            </div>
            <div className="mt-3 space-y-2">
              {items.length === 0 ? (
                <p className="text-sm text-slate-600">No notifications</p>
              ) : items.map((it, idx) => (
                <div key={idx} className="rounded-md border px-3 py-2">
                  <p className="text-sm text-slate-800">{it}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Toast;

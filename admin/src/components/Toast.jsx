import { CheckCircle2, XCircle, Info, X } from "lucide-react";

const Toast = ({ toasts, removeToast }) => (
  <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2">
    {toasts.map(t => (
      <div key={t.id} className={
        `flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg border text-sm font-medium min-w-[280px] animate-in slide-in-from-bottom-2 ${
          t.type === "success" ? "bg-emerald-600 border-emerald-700 text-white" :
          t.type === "error" ? "bg-red-600 border-red-700 text-white" :
          "bg-gray-900 border-gray-700 text-white dark:bg-white dark:border-gray-200 dark:text-gray-900"
        }`
      }>
        {t.type === "success" ? <CheckCircle2 size={16} /> : t.type === "error" ? <XCircle size={16} /> : <Info size={16} />}
        {t.message}
        <button onClick={() => removeToast(t.id)} className="ml-auto opacity-70 hover:opacity-100"><X size={14} /></button>
      </div>
    ))}
  </div>
);

export default Toast;

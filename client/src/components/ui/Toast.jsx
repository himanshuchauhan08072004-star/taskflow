import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export default function Toast({ toast, onClose }) {
  if (!toast) return null;

  const icons = {
    success: <CheckCircle2 className="w-4 h-4 text-success" />,
    error: <AlertCircle className="w-4 h-4 text-danger" />,
    info: <Info className="w-4 h-4 text-blue-400" />,
  };

  return (
    <div className="fixed bottom-6 right-6 z-[100] slide-up">
      <div className="glass flex items-center gap-3 px-4 py-3 rounded-xl shadow-2xl">
        {icons[toast.type]}
        <span className="text-sm text-white font-medium">{toast.message}</span>
        <button onClick={onClose} className="text-text-secondary hover:text-white cursor-pointer">
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}

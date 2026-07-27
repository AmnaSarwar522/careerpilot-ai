import React, { createContext, useContext, useState, useCallback } from 'react';
import { CheckCircle2, AlertCircle, Info, AlertTriangle, X } from 'lucide-react';

export type ToastType = 'success' | 'error' | 'info' | 'warning';

export interface ToastItem {
  id: string;
  type: ToastType;
  title: string;
  message?: string;
  duration?: number;
}

interface ToastContextValue {
  toast: (options: { type?: ToastType; title: string; message?: string; duration?: number }) => void;
  removeToast: (id: string) => void;
}

const ToastContext = createContext<ToastContextValue | undefined>(undefined);

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const toast = useCallback(
    ({ type = 'info', title, message, duration = 4000 }: { type?: ToastType; title: string; message?: string; duration?: number }) => {
      const id = Math.random().toString(36).substring(2, 9);
      const newToast: ToastItem = { id, type, title, message, duration };

      setToasts((prev) => [...prev, newToast]);

      if (duration > 0) {
        setTimeout(() => {
          removeToast(id);
        }, duration);
      }
    },
    [removeToast]
  );

  return (
    <ToastContext.Provider value={{ toast, removeToast }}>
      {children}
      <div className="fixed bottom-5 right-5 z-50 flex flex-col space-y-2 max-w-sm w-full pointer-events-none px-4">
        {toasts.map((t) => (
          <ToastCard key={t.id} toast={t} onClose={() => removeToast(t.id)} />
        ))}
      </div>
    </ToastContext.Provider>
  );
};

export const useToast = (): ToastContextValue => {
  const context = useContext(ToastContext);
  if (!context) {
    return {
      toast: () => {},
      removeToast: () => {}
    };
  }
  return context;
};

const ToastCard: React.FC<{ toast: ToastItem; onClose: () => void }> = ({ toast, onClose }) => {
  const icons = {
    success: <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 animate-pulse" />,
    error: <AlertCircle className="w-5 h-5 text-rose-600 flex-shrink-0 animate-pulse" />,
    info: <Info className="w-5 h-5 text-[#4F46E5] flex-shrink-0 animate-pulse" />,
    warning: <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 animate-pulse" />
  };

  const borders = {
    success: 'border-emerald-200 bg-emerald-50/95 text-emerald-950',
    error: 'border-rose-200 bg-rose-50/95 text-rose-950',
    info: 'border-indigo-200 bg-indigo-50/95 text-indigo-950',
    warning: 'border-amber-200 bg-amber-50/95 text-amber-950'
  };

  return (
    <div
      className={`pointer-events-auto p-4 rounded-2xl border shadow-xl glassmorphism flex items-start justify-between space-x-3 transition-all duration-300 animate-slide-up hover-lift ${
        borders[toast.type]
      }`}
    >
      <div className="flex items-start space-x-3">
        {icons[toast.type]}
        <div className="space-y-0.5">
          <h4 className="text-xs font-bold font-poppins">{toast.title}</h4>
          {toast.message && <p className="text-[11px] opacity-90 leading-tight font-sans">{toast.message}</p>}
        </div>
      </div>
      <button
        onClick={onClose}
        className="p-1 rounded-lg hover:bg-black/5 text-slate-400 hover:text-slate-700 transition"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
};

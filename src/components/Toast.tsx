import React from 'react';
import { useTelecom } from '../context/TelecomContext';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const Toast: React.FC = () => {
  const { toast } = useTelecom();

  if (!toast) return null;

  const getIcon = () => {
    switch (toast.type) {
      case 'error':
        return <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />;
      case 'info':
        return <Info className="w-5 h-5 text-sky-400 shrink-0" />;
      case 'success':
      default:
        return <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />;
    }
  };

  const getBg = () => {
    switch (toast.type) {
      case 'error':
        return 'bg-rose-950/95 border-rose-600/40 text-rose-100 shadow-rose-900/30';
      case 'info':
        return 'bg-sky-950/95 border-sky-600/40 text-sky-100 shadow-sky-900/30';
      case 'success':
      default:
        return 'bg-slate-900/95 dark:bg-slate-900/95 border-blue-500/40 text-white shadow-blue-900/30';
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: -20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -20, scale: 0.95 }}
        className="fixed top-5 left-1/2 -translate-x-1/2 z-[9999] max-w-md w-[92%]"
      >
        <div className={`flex items-center gap-3 px-4 py-3 rounded-xl border backdrop-blur-md shadow-2xl ${getBg()}`}>
          {getIcon()}
          <p className="text-sm font-medium flex-1 tracking-wide">{toast.text}</p>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

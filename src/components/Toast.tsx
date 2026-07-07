import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, AlertTriangle, XCircle, Info, X } from 'lucide-react';

export type ToastType = 'success' | 'error' | 'warning' | 'info';

export interface ToastItem {
  id: string;
  type: ToastType;
  message: string;
  duration?: number;
}

interface ToastNotificationProps {
  key?: string;
  toast: ToastItem;
  onClose: (id: string) => void;
}

export function ToastNotification({ toast, onClose }: ToastNotificationProps) {
  const { id, type, message, duration = 4000 } = toast;
  const [timeLeft, setTimeLeft] = useState(duration);
  const [isHovered, setIsHovered] = useState(false);
  const startTimeRef = useRef<number>(Date.now());
  const requestRef = useRef<number | null>(null);
  const timeLeftRef = useRef<number>(duration);

  // Sync ref with state for use in animation frame loop
  useEffect(() => {
    timeLeftRef.current = timeLeft;
  }, [timeLeft]);

  useEffect(() => {
    let lastTime = Date.now();

    const tick = () => {
      if (!isHovered) {
        const now = Date.now();
        const elapsed = now - lastTime;
        const newTimeLeft = Math.max(0, timeLeftRef.current - elapsed);
        
        setTimeLeft(newTimeLeft);
        
        if (newTimeLeft <= 0) {
          onClose(id);
          return;
        }
      }
      lastTime = Date.now();
      requestRef.current = requestAnimationFrame(tick);
    };

    requestRef.current = requestAnimationFrame(tick);

    return () => {
      if (requestRef.current) {
        cancelAnimationFrame(requestRef.current);
      }
    };
  }, [isHovered, id, onClose]);

  const percentage = (timeLeft / duration) * 100;

  // Icon selector based on toast type
  const getIcon = () => {
    switch (type) {
      case 'success':
        return <CheckCircle2 className="h-5 w-5 text-emerald-500 flex-shrink-0" />;
      case 'error':
        return <XCircle className="h-5 w-5 text-rose-500 flex-shrink-0" />;
      case 'warning':
        return <AlertTriangle className="h-5 w-5 text-amber-500 flex-shrink-0" />;
      case 'info':
        return <Info className="h-5 w-5 text-sky-500 flex-shrink-0" />;
    }
  };

  // Gradient colors for the progress countdown bar based on toast type
  const getProgressGradient = () => {
    switch (type) {
      case 'success':
        return 'bg-gradient-to-r from-emerald-400 to-teal-500';
      case 'error':
        return 'bg-gradient-to-r from-rose-400 to-red-500';
      case 'warning':
        return 'bg-gradient-to-r from-amber-400 to-orange-500';
      case 'info':
        return 'bg-gradient-to-r from-sky-400 to-indigo-500';
    }
  };

  // Glowing accents and container themes
  const getThemeStyles = () => {
    switch (type) {
      case 'success':
        return 'border-emerald-500/20 dark:border-emerald-500/10 shadow-emerald-500/5';
      case 'error':
        return 'border-rose-500/20 dark:border-rose-500/10 shadow-rose-500/5';
      case 'warning':
        return 'border-amber-500/20 dark:border-amber-500/10 shadow-amber-500/5';
      case 'info':
        return 'border-sky-500/20 dark:border-sky-500/10 shadow-sky-500/5';
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: -20, scale: 0.9, x: 50 }}
      animate={{ opacity: 1, y: 0, scale: 1, x: 0 }}
      exit={{ opacity: 0, scale: 0.85, x: 100, transition: { duration: 0.2 } }}
      drag="x"
      dragConstraints={{ left: 0, right: 300 }}
      onDragEnd={(_, info) => {
        if (info.offset.x > 100) {
          onClose(id);
        }
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`relative w-full max-w-sm sm:max-w-md pointer-events-auto overflow-hidden rounded-2xl border bg-white/80 dark:bg-slate-900/85 backdrop-blur-xl p-4 pr-10 shadow-xl transition-shadow duration-300 ${getThemeStyles()} flex items-start gap-3`}
    >
      {getIcon()}
      <div className="flex-1 text-sm font-medium text-slate-800 dark:text-slate-100 leading-snug break-words">
        {message}
      </div>

      <button
        onClick={() => onClose(id)}
        className="absolute top-3 right-3 p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:text-slate-500 dark:hover:text-slate-300 hover:bg-slate-100/50 dark:hover:bg-slate-800/50 transition-colors"
      >
        <X className="h-4 w-4" />
      </button>

      {/* Progress countdown bar */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-slate-100 dark:bg-slate-800/40">
        <div
          className={`h-full ${getProgressGradient()} transition-all duration-75 ease-linear`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </motion.div>
  );
}

interface ToastContainerProps {
  toasts: ToastItem[];
  onClose: (id: string) => void;
}

export function ToastContainer({ toasts, onClose }: ToastContainerProps) {
  return (
    <div className="fixed top-4 right-4 z-[9999] flex w-full max-w-[420px] flex-col gap-3 px-4 pointer-events-none md:top-6 md:right-6">
      <AnimatePresence mode="pop-layout">
        {toasts.map((toast) => (
          <ToastNotification key={toast.id} toast={toast} onClose={onClose} />
        ))}
      </AnimatePresence>
    </div>
  );
}

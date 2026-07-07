import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { X, Sparkles, ArrowDownToLine, AlertOctagon, HelpCircle, ShieldAlert } from 'lucide-react';

interface SuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function DownloadSuccessModal({ isOpen, onClose }: SuccessModalProps) {
  const { t } = useTranslation();

  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => {
        onClose();
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4">
          {/* Backdrop Blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/40 backdrop-blur-md dark:bg-slate-950/60"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-md overflow-hidden rounded-3xl border border-slate-200/50 bg-white/80 p-6 text-center shadow-2xl backdrop-blur-2xl dark:border-slate-800/40 dark:bg-slate-900/80 z-10"
          >
            {/* Confetti Particle Sparkles (Motion burst!) */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
              {[...Array(12)].map((_, i) => {
                const angle = (i * 30 * Math.PI) / 180;
                const distance = 80 + Math.random() * 40;
                const x = Math.cos(angle) * distance;
                const y = Math.sin(angle) * distance;
                const colors = ['#6366f1', '#10b981', '#f59e0b', '#ec4899', '#3b82f6'];
                const randomColor = colors[i % colors.length];

                return (
                  <motion.div
                    key={i}
                    initial={{ x: 0, y: 0, opacity: 1, scale: 0 }}
                    animate={{
                      x,
                      y,
                      opacity: [1, 1, 0],
                      scale: [0, 1.2, 0.5],
                    }}
                    transition={{
                      duration: 1.5,
                      ease: 'easeOut',
                      delay: 0.1,
                    }}
                    className="absolute left-1/2 top-1/2 h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: randomColor, marginLeft: '-5px', marginTop: '-5px' }}
                  />
                );
              })}
            </div>

            {/* Manual Close Button */}
            <button
              onClick={onClose}
              className="absolute right-4 top-4 rounded-xl p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:text-slate-500 dark:hover:bg-slate-800 dark:hover:text-slate-300 transition-colors"
            >
              <X className="h-4.5 w-4.5" />
            </button>

            {/* Success Animation & Icon */}
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 mb-6 relative">
              <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 200, delay: 0.1 }}
                className="relative z-10"
              >
                <ArrowDownToLine className="h-10 w-10 animate-bounce" />
              </motion.div>
              <motion.div
                initial={{ scale: 0.8, opacity: 0.5 }}
                animate={{ scale: 1.4, opacity: 0 }}
                transition={{ repeat: Infinity, duration: 1.8, ease: 'easeOut' }}
                className="absolute inset-0 rounded-2xl border border-indigo-500"
              />
            </div>

            {/* Content */}
            <h3 className="font-display text-xl font-black text-slate-900 dark:text-white mb-2 flex items-center justify-center gap-1.5">
              <Sparkles className="h-5 w-5 text-indigo-500 animate-pulse" />
              {t('dlSuccessTitle', 'Success!')}
            </h3>
            <p className="text-sm font-medium text-slate-600 dark:text-slate-400 leading-relaxed max-w-xs mx-auto mb-6">
              {t('dlSuccessMessage', 'Your video download has started.')}
            </p>

            {/* Beautiful illustration or indicator */}
            <div className="relative h-20 bg-indigo-50/40 dark:bg-slate-800/20 rounded-2xl border border-indigo-100/30 dark:border-slate-800/30 flex items-center justify-center p-3">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-bold">MP4</div>
                <div className="flex flex-col text-left">
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-300">fb_video_download.mp4</span>
                  <span className="text-[10px] text-slate-400">Saving securely via FBReels Hub proxy...</span>
                </div>
              </div>
            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

interface LimitModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function DailyDownloadLimitModal({ isOpen, onClose }: LimitModalProps) {
  const { t } = useTranslation();

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4">
          {/* Backdrop Blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/40 backdrop-blur-md dark:bg-slate-950/60"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-md overflow-hidden rounded-3xl border border-slate-200/50 bg-white/80 p-6 text-center shadow-2xl backdrop-blur-2xl dark:border-slate-800/40 dark:bg-slate-900/80 z-10"
          >
            {/* Manual Close Button */}
            <button
              onClick={onClose}
              className="absolute right-4 top-4 rounded-xl p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:text-slate-500 dark:hover:bg-slate-800 dark:hover:text-slate-300 transition-colors"
            >
              <X className="h-4.5 w-4.5" />
            </button>

            {/* Error Illustration / Icon */}
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-rose-50 dark:bg-rose-950/30 text-rose-500 mb-6">
              <ShieldAlert className="h-10 w-10 animate-pulse" />
            </div>

            {/* Content */}
            <h3 className="font-display text-xl font-black text-slate-900 dark:text-white mb-2">
              {t('limitExceededTitle', 'Daily Limit Reached')}
            </h3>
            <p className="text-sm font-semibold text-slate-600 dark:text-slate-400 leading-relaxed max-w-xs mx-auto mb-6">
              {t('limitExceededMessage', "You have reached today's download limit. Please try again after 24 hours.")}
            </p>

            {/* Premium Illustration box */}
            <div className="border border-slate-100 dark:border-slate-800/60 bg-slate-50/50 dark:bg-slate-950/30 rounded-2xl p-4 flex flex-col gap-2 items-center mb-6">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Download Meter</span>
              <div className="flex items-center gap-1 font-mono text-2xl font-black text-rose-500">
                <span>10</span>
                <span className="text-slate-300 dark:text-slate-700">/</span>
                <span>10</span>
              </div>
              <p className="text-[10px] text-slate-400 text-center max-w-[240px]">
                To guarantee zero-cost fair access for all users, each IP is allocated 10 daily high-speed slot processing.
              </p>
            </div>

            {/* Action button */}
            <button
              onClick={onClose}
              className="w-full py-3 px-4 rounded-xl bg-slate-900 text-white hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-slate-200 transition-all font-bold text-sm"
            >
              {t('close', 'Close')}
            </button>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

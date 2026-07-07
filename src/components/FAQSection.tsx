import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { HelpCircle, ChevronDown, ChevronUp, ShieldAlert, CheckCircle2, Lock } from 'lucide-react';

interface FAQItemProps {
  title: string;
  desc: string;
}

function FAQItem({ title, desc }: FAQItemProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-slate-100 dark:border-slate-800/80 last:border-0 py-4">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between text-left font-semibold text-slate-800 hover:text-indigo-600 dark:text-slate-100 dark:hover:text-indigo-400"
      >
        <span className="text-sm md:text-base">{title}</span>
        {isOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
      </button>
      
      {isOpen && (
        <div className="mt-2.5 text-xs md:text-sm text-slate-500 dark:text-slate-400 leading-relaxed pr-6 animate-fade-in">
          {desc}
        </div>
      )}
    </div>
  );
}

export default function FAQSection() {
  const { t } = useTranslation();

  return (
    <div className="w-full max-w-4xl mx-auto px-4 mt-12 animate-fade-in" id="faq-section-wrapper">
      
      {/* Decorative Guidelines banner first */}
      <div className="mb-8 rounded-2xl bg-slate-50 border border-slate-100 p-6 flex flex-col md:flex-row gap-4 dark:bg-slate-900/10 dark:border-slate-800">
        <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-500 dark:bg-indigo-950/20 dark:text-indigo-400">
          <Lock className="h-5 w-5" />
        </div>
        <div>
          <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">Compliance & Privacy Guidelines</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
            FBReels Hub strictly adheres to compliance guidelines, API safety matrices, and privacy terms. Our crawler only indexes public links where content permissions allow. We do not support harvesting private profiles, login locks, or DRM copy-protected streams. Always secure permissions before sharing copyrighted works.
          </p>
        </div>
      </div>

      {/* Actual Accordions */}
      <div className="glass-panel rounded-2xl p-6 md:p-8 shadow-lg">
        <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-4 mb-2">
          <HelpCircle className="h-4.5 w-4.5 text-indigo-600 dark:text-indigo-400" />
          {t('helpHeader')}
        </h2>

        <FAQItem title={t('faq1Title')} desc={t('faq1Desc')} />
        <FAQItem title={t('faq2Title')} desc={t('faq2Desc')} />
        <FAQItem title={t('faq3Title')} desc={t('faq3Desc')} />
        <FAQItem title={t('faq4Title')} desc={t('faq4Desc')} />
      </div>

    </div>
  );
}

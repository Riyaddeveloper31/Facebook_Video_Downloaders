import React from 'react';
import { useTranslation } from 'react-i18next';
import { 
  Github, Facebook, Instagram, Twitter, MessageSquare, 
  Mail, Globe, ArrowUp, Zap, HelpCircle, FileText, Shield, Sparkles
} from 'lucide-react';

interface FooterProps {
  onTabChange: (tab: 'home' | 'batch' | 'faq' | 'privacy' | 'terms') => void;
}

export default function Footer({ onTabChange }: FooterProps) {
  const { t } = useTranslation();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavClick = (tab: 'home' | 'batch' | 'faq' | 'privacy' | 'terms', sectionId?: string) => {
    onTabChange(tab);
    if (sectionId) {
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 150);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative border-t border-slate-200/40 bg-white/70 backdrop-blur-xl dark:border-slate-800/40 dark:bg-slate-950/70 z-10 py-16 px-4 md:px-8">
      
      {/* Decorative Top Border Gradient line */}
      <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-indigo-500/30 to-transparent" />

      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12">
          
          {/* Logo & Description Column (6 cols) */}
          <div className="md:col-span-5 flex flex-col items-start gap-4">
            <div 
              onClick={() => handleNavClick('home')}
              className="flex cursor-pointer items-center gap-2 font-black text-xl tracking-tight"
            >
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white text-lg font-bold">f</div>
              <span className="font-display text-slate-900 dark:text-white">
                FBReels <span className="text-indigo-600 dark:text-indigo-400">Hub</span>
              </span>
            </div>
            
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed max-w-sm">
              {t('footerDesc', 'The absolute premium, ultra-fast online media downloader to save Facebook reels, clips, and videos in high-definition quality without limitations.')}
            </p>

            {/* Social Icons row */}
            <div className="flex items-center gap-3.5 mt-2">
              {[
                { icon: Globe, href: 'https://riyaddeveloper.netlify.app/', label: 'Website' },
                { icon: Facebook, href: 'https://www.facebook.com/riyad33bd', label: 'Facebook' },
                { icon: Instagram, href: 'https://www.instagram.com/riyad_developer/', label: 'Instagram' },
                { icon: Github, href: 'https://github.com/Riyaddeveloper31', label: 'GitHub' }
              ].map((social, idx) => {
                const Icon = social.icon;
                return (
                  <a
                    key={idx}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.label}
                    className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-50 border border-slate-200/50 text-slate-500 hover:text-indigo-600 hover:border-indigo-500/30 hover:bg-indigo-50/50 hover:scale-110 active:scale-95 dark:bg-slate-900/40 dark:border-slate-800 dark:text-slate-400 dark:hover:text-indigo-400 dark:hover:bg-slate-800/80 dark:hover:border-indigo-500/30 transition-all duration-300"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links Column (3 cols) */}
          <div className="md:col-span-3 flex flex-col gap-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              {t('navigation', 'Navigation')}
            </h4>
            <div className="flex flex-col gap-2.5 text-xs sm:text-sm">
              <button
                onClick={() => handleNavClick('home')}
                className="text-left text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400 transition-colors"
              >
                {t('home', 'Home')}
              </button>
              <button
                onClick={() => handleNavClick('home', 'features-section')}
                className="text-left text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400 transition-colors"
              >
                {t('features', 'Features')}
              </button>
              <button
                onClick={() => handleNavClick('faq')}
                className="text-left text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400 transition-colors"
              >
                {t('faq', 'FAQ')}
              </button>
            </div>
          </div>

          {/* Legal Column (3 cols) */}
          <div className="md:col-span-4 flex flex-col gap-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              {t('legal', 'Legal & Policy')}
            </h4>
            <div className="flex flex-col gap-2.5 text-xs sm:text-sm">
              <button
                onClick={() => handleNavClick('privacy')}
                className="text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400 cursor-pointer text-left transition-colors flex items-center gap-1.5"
              >
                <FileText className="h-3.5 w-3.5" /> {t('privacyPolicy', 'Privacy Policy')}
              </button>
              <button
                onClick={() => handleNavClick('terms')}
                className="text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400 cursor-pointer text-left transition-colors flex items-center gap-1.5"
              >
                <FileText className="h-3.5 w-3.5" /> {t('termsOfService', 'Terms of Service')}
              </button>
              <span className="text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400 cursor-pointer text-left transition-colors flex items-center gap-1.5">
                <Shield className="h-3.5 w-3.5" /> {t('compliance', 'Compliance Matrix')}
              </span>
            </div>
          </div>

        </div>

        {/* Lower row: Divider, Copyright, and Back To Top */}
        <div className="border-t border-slate-100 dark:border-slate-900/60 pt-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-1.5 text-xs text-slate-400 dark:text-slate-600">
            <span>&copy; {new Date().getFullYear()} FBReels Hub. All rights reserved.</span>
          </div>

          {/* Developer Credit */}
          <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1">
            <span>{t('madeWith', 'Made with')}</span>
            <span className="text-rose-500 inline-block animate-pulse">❤️</span>
            <span>{t('by', 'by')}</span>
            <a
              href="https://riyaddeveloper.netlify.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="relative font-display font-black text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300 transition-all duration-300 hover:-translate-y-0.5 inline-block group"
            >
              Riyad Developer
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-indigo-600 dark:bg-indigo-400 transition-all duration-300 group-hover:w-full" />
            </a>
          </div>

          {/* Back to top button */}
          <button
            onClick={scrollToTop}
            title={t('backToTop', 'Back to Top')}
            className="flex h-9 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 text-xs font-bold text-slate-700 shadow-sm hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 active:scale-95 transition-all"
          >
            <span>{t('backToTop', 'Back to Top')}</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
}

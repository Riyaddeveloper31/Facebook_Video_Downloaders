import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Sun, Moon, Languages, Shield, HelpCircle, Layers, Github, Video, AlertTriangle, Sparkles } from 'lucide-react';

interface NavbarProps {
  currentTab: 'home' | 'batch' | 'faq' | 'privacy' | 'terms';
  onTabChange: (tab: 'home' | 'batch' | 'faq' | 'privacy' | 'terms') => void;
  onFeaturesClick: () => void;
  sandboxMode: boolean;
  onSandboxToggle: (val: boolean) => void;
}

export default function Navbar({ currentTab, onTabChange, onFeaturesClick, sandboxMode, onSandboxToggle }: NavbarProps) {
  const { t, i18n } = useTranslation();
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [langMenuOpen, setLangMenuOpen] = useState(false);

  // Initialize Theme from localStorage or system preference
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' | null;
    const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initialTheme = savedTheme || (systemDark ? 'dark' : 'light');
    
    setTheme(initialTheme);
    if (initialTheme === 'dark') {
      document.body.classList.add('dark');
    } else {
      document.body.classList.remove('dark');
    }
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(nextTheme);
    localStorage.setItem('theme', nextTheme);
    if (nextTheme === 'dark') {
      document.body.classList.add('dark');
    } else {
      document.body.classList.remove('dark');
    }
  };

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
    setLangMenuOpen(false);
  };

  const languages = [
    { code: 'en', label: 'English' },
    { code: 'bn', label: 'বাংলা' },
    { code: 'hi', label: 'हिन्दी' },
    { code: 'ta', label: 'தமிழ்' },
    { code: 'vi', label: 'Tiếng Việt' },
    { code: 'zh', label: '中文' },
    { code: 'ar', label: 'العربية' },
    { code: 'ko', label: '한국어' },
    { code: 'es', label: 'Español' },
    { code: 'fr', label: 'Français' },
  ];

  const currentLangLabel = languages.find(l => l.code === i18n.language)?.label || 'English';

  return (
    <nav className="glass-nav sticky top-0 z-50 px-4 py-3 md:px-8">
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        
        {/* Logo Section */}
        <div 
          onClick={() => onTabChange('home')}
          className="flex cursor-pointer items-center gap-2 font-black text-xl tracking-tight"
          id="nav-logo"
        >
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white text-lg font-bold">f</div>
          <span className="font-display text-slate-900 dark:text-white">FBReels<span className="text-indigo-600 dark:text-indigo-400"> Hub</span></span>
        </div>

        {/* Navigation Tabs */}
        <div className="hidden items-center gap-1 md:flex" id="nav-tabs">
          <button
            onClick={() => onTabChange('home')}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition-all duration-200 ${
              currentTab === 'home'
                ? 'bg-indigo-50 text-indigo-600 dark:bg-slate-900 dark:text-indigo-400'
                : 'text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-900'
            }`}
            id="tab-btn-home"
          >
            {t('appName')}
          </button>
          <button
            onClick={() => onTabChange('batch')}
            className={`flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-medium transition-all duration-200 ${
              currentTab === 'batch'
                ? 'bg-indigo-50 text-indigo-600 dark:bg-slate-900 dark:text-indigo-400'
                : 'text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-900'
            }`}
            id="tab-btn-batch"
          >
            <Layers className="h-4 w-4" />
            {t('batch')}
          </button>
          <button
            onClick={() => onTabChange('faq')}
            className={`flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-medium transition-all duration-200 ${
              currentTab === 'faq'
                ? 'bg-indigo-50 text-indigo-600 dark:bg-slate-900 dark:text-indigo-400'
                : 'text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-900'
            }`}
            id="tab-btn-faq"
          >
            <HelpCircle className="h-4 w-4" />
            {t('faq')}
          </button>
          <button
            onClick={onFeaturesClick}
            className="flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-900 transition-all duration-200"
            id="tab-btn-features"
          >
            <Sparkles className="h-4 w-4 text-indigo-500 animate-pulse" />
            {t('features')}
          </button>
        </div>

        {/* Global Controls & Widgets */}
        <div className="flex items-center gap-2">

          {/* Language Selector Dropdown */}
          <div className="relative">
            <button
              onClick={() => setLangMenuOpen(!langMenuOpen)}
              className="flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 shadow-sm hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
              id="btn-lang-selector"
              aria-label="Select Language"
            >
              <Languages className="h-3.5 w-3.5" />
              <span className="hidden lg:inline">{currentLangLabel}</span>
            </button>

            {langMenuOpen && (
              <div 
                className="absolute right-0 mt-2 w-48 rounded-xl border border-slate-100 bg-white py-1 shadow-xl ring-1 ring-black/5 dark:border-slate-800 dark:bg-slate-900"
                id="lang-dropdown-menu"
              >
                <div className="max-h-60 overflow-y-auto">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => changeLanguage(lang.code)}
                      className={`flex w-full items-center justify-between px-4 py-2 text-left text-sm transition-colors hover:bg-slate-50 dark:hover:bg-slate-800 ${
                        i18n.language === lang.code
                          ? 'font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-50/50 dark:bg-indigo-950/30'
                          : 'text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      <span>{lang.label}</span>
                      {i18n.language === lang.code && <span className="h-1.5 w-1.5 rounded-full bg-indigo-600 dark:bg-indigo-400" />}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            className="rounded-lg border border-slate-200 bg-white p-2 text-slate-700 shadow-sm hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
            aria-label="Toggle Theme"
            id="btn-toggle-theme"
          >
            {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
          </button>

          {/* GitHub Icon Link */}
          <a
            href="https://github.com"
            target="_blank"
            referrerPolicy="no-referrer"
            className="hidden rounded-lg border border-slate-200 bg-white p-2 text-slate-700 shadow-sm hover:bg-slate-50 md:block dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
            title={t('github')}
            aria-label="GitHub Repository"
          >
            <Github className="h-4 w-4" />
          </a>
        </div>
      </div>

      {/* Mobile Nav Rail */}
      <div className="mt-2.5 flex justify-center gap-4 border-t border-slate-100 pt-2.5 md:hidden dark:border-slate-900" id="mobile-nav-tabs">
        <button
          onClick={() => onTabChange('home')}
          className={`text-xs font-semibold transition-all duration-200 ${
            currentTab === 'home' ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-500 dark:text-slate-400'
          }`}
        >
          {t('appName')}
        </button>
        <button
          onClick={() => onTabChange('batch')}
          className={`flex items-center gap-1 text-xs font-semibold transition-all duration-200 ${
            currentTab === 'batch' ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-500 dark:text-slate-400'
          }`}
        >
          <Layers className="h-3 w-3" />
          {t('batch')}
        </button>
        <button
          onClick={() => onTabChange('faq')}
          className={`flex items-center gap-1 text-xs font-semibold transition-all duration-200 ${
            currentTab === 'faq' ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-500 dark:text-slate-400'
          }`}
        >
          <HelpCircle className="h-3 w-3" />
          {t('faq')}
        </button>
        <button
          onClick={onFeaturesClick}
          className="flex items-center gap-1 text-xs font-semibold text-slate-500 dark:text-slate-400 transition-all duration-200"
        >
          <Sparkles className="h-3 w-3 text-indigo-500 animate-pulse" />
          {t('features')}
        </button>
      </div>
    </nav>
  );
}

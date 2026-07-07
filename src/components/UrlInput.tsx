import React, { useState, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Link2, Clipboard, Trash2, ArrowRight } from 'lucide-react';

interface UrlInputProps {
  onDownload: (url: string) => void;
  isLoading: boolean;
}

export default function UrlInput({ onDownload, isLoading }: UrlInputProps) {
  const { t } = useTranslation();
  const [url, setUrl] = useState('');
  const [error, setError] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const validateUrl = (val: string): boolean => {
    if (!val) {
      setError('');
      return false;
    }

    const trimmed = val.trim();
    // Simple validator for facebook domains
    const isFb = /^(https?:\/\/)?(www\.|m\.|web\.)?(facebook\.com|fb\.watch|fb\.gg)/i.test(trimmed);
    const isSandboxUrl = trimmed.toLowerCase().includes('sandbox') || trimmed.toLowerCase().includes('test-url');
    
    if (!isFb && !isSandboxUrl) {
      setError(t('invalidUrl'));
      return false;
    }

    setError('');
    return true;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setUrl(val);
    if (val) {
      validateUrl(val);
    } else {
      setError('');
    }
  };

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      setUrl(text);
      validateUrl(text);
      inputRef.current?.focus();
    } catch (err) {
      // Fallback if clipboard API permission is denied
      console.warn('Clipboard read permission denied', err);
    }
  };

  const handleClear = () => {
    setUrl('');
    setError('');
    inputRef.current?.focus();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) return;

    if (validateUrl(url)) {
      onDownload(url.trim());
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto px-4" id="url-input-container">
      <form onSubmit={handleSubmit} className="relative">
        <div className="group relative flex items-center rounded-2xl border border-slate-200 bg-white p-2 shadow-xl shadow-slate-200/40 transition-all duration-300 focus-within:border-indigo-500 focus-within:ring-4 focus-within:ring-indigo-500/10 dark:border-slate-800 dark:bg-slate-900 dark:shadow-none dark:focus-within:border-indigo-500/80">
          
          {/* Link Icon */}
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-50 text-slate-400 transition-colors group-focus-within:bg-indigo-50 group-focus-within:text-indigo-500 dark:bg-slate-950 dark:text-slate-500 dark:group-focus-within:bg-indigo-950/40">
            <Link2 className="h-5 w-5" />
          </div>

          {/* Styled Input Box */}
          <input
            ref={inputRef}
            type="text"
            value={url}
            onChange={handleInputChange}
            disabled={isLoading}
            placeholder={t('placeholder')}
            className="w-full bg-transparent px-4 py-2 text-sm text-slate-800 placeholder-slate-400 outline-none md:text-base dark:text-slate-100 dark:placeholder-slate-500"
            id="facebook-url-field"
            autoComplete="off"
          />

          {/* Interactive Actions */}
          <div className="flex items-center gap-1.5 px-1.5">
            {url ? (
              <button
                type="button"
                onClick={handleClear}
                disabled={isLoading}
                className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-50 hover:text-rose-500 dark:text-slate-500 dark:hover:bg-slate-800"
                title={t('clear')}
                id="btn-clear-url"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handlePaste}
                disabled={isLoading}
                className="flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-600 shadow-sm hover:bg-slate-50 active:bg-slate-100 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400 dark:hover:bg-slate-800"
                title={t('paste')}
                id="btn-paste-url"
              >
                <Clipboard className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">{t('paste')}</span>
              </button>
            )}

            {/* Gradient Submit Button */}
            <button
              type="submit"
              disabled={isLoading || !url || !!error}
              className={`premium-btn-gradient flex h-10 items-center gap-1.5 rounded-xl px-5 text-sm font-semibold transition-all duration-300 ${
                isLoading || !url || !!error
                  ? 'opacity-50 cursor-not-allowed from-slate-400 to-slate-500 hover:from-slate-400 hover:to-slate-500'
                  : ''
              }`}
              id="btn-submit-url"
            >
              {isLoading ? (
                <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
              ) : (
                <>
                  <span className="hidden sm:inline">{t('download')}</span>
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </div>
        </div>

        {/* Validation Errors Overlay */}
        {error && (
          <div 
            className="absolute left-2 right-2 top-full mt-2 rounded-xl border border-rose-100 bg-rose-50/50 p-3 text-xs text-rose-600 dark:border-rose-950/30 dark:bg-rose-950/20 dark:text-rose-400"
            id="url-validation-error"
          >
            {error}
          </div>
        )}
      </form>
    </div>
  );
}

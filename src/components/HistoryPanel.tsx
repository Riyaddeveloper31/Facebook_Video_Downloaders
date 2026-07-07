import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { 
  Search, Star, Trash2, Calendar, Clock, 
  ExternalLink, Download, Archive, User, Grid
} from 'lucide-react';
import { HistoryItem } from '../types';

interface HistoryPanelProps {
  history: HistoryItem[];
  onRemoveHistory: (id: string) => void;
  onClearHistory: () => void;
  onToggleFavorite: (id: string) => void;
  onDownloadAgain: (url: string) => void;
}

export default function HistoryPanel({
  history,
  onRemoveHistory,
  onClearHistory,
  onToggleFavorite,
  onDownloadAgain
}: HistoryPanelProps) {
  const { t } = useTranslation();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterFavorites, setFilterFavorites] = useState(false);
  const [confirmClearOpen, setConfirmClearOpen] = useState(false);

  // Filter history items by search query and favorite status
  const filteredHistory = history.filter(item => {
    const matchesSearch = 
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.url.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.creator.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.date.includes(searchTerm);

    const matchesFavorite = !filterFavorites || item.isFavorite;

    return matchesSearch && matchesFavorite;
  });

  const handleClearConfirm = () => {
    onClearHistory();
    setConfirmClearOpen(false);
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-4 mt-12 animate-fade-in" id="history-section-wrapper">
      
      {/* Panel Headers */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800/60 pb-4 mb-6">
        <div>
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Archive className="h-4.5 w-4.5 text-indigo-600 dark:text-indigo-400" />
            {t('history')}
          </h2>
          <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">
            Offline downloads log saved securely inside your browser's LocalStorage database.
          </p>
        </div>

        {/* Clear Action */}
        {history.length > 0 && (
          <div>
            {confirmClearOpen ? (
              <div className="flex items-center gap-1.5" id="clear-history-confirm">
                <button
                  onClick={handleClearConfirm}
                  className="rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-bold text-white shadow hover:bg-rose-500"
                >
                  Confirm Clear
                </button>
                <button
                  onClick={() => setConfirmClearOpen(false)}
                  className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                onClick={() => setConfirmClearOpen(true)}
                className="flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400"
                id="btn-clear-history-trigger"
              >
                <Trash2 className="h-3.5 w-3.5" />
                {t('clearHistory')}
              </button>
            )}
          </div>
        )}
      </div>

      {/* Database control filters */}
      {history.length > 0 && (
        <div className="flex flex-col md:flex-row gap-3 mb-6" id="history-controls">
          
          {/* Real-time search query box */}
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-slate-500" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={t('searchPlaceholder')}
              className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-10 pr-4 text-sm text-slate-800 outline-none transition-all focus:border-indigo-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
              id="history-search-input"
            />
          </div>

          {/* Favorite Toggle button */}
          <button
            onClick={() => setFilterFavorites(!filterFavorites)}
            className={`flex items-center justify-center gap-1.5 rounded-xl border px-4 py-2 text-sm font-semibold transition-all ${
              filterFavorites
                ? 'bg-amber-50 border-amber-200 text-amber-700 dark:bg-amber-950/20 dark:border-amber-900/40 dark:text-amber-400'
                : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50 dark:bg-slate-900 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
            id="btn-filter-favorites"
          >
            <Star className={`h-4 w-4 ${filterFavorites ? 'fill-current text-amber-500' : ''}`} />
            <span>{t('onlyFavorites')}</span>
            <span className="rounded-full bg-slate-100 dark:bg-slate-800 text-[10px] font-bold px-2 py-0.5 text-slate-500 dark:text-slate-400">
              {history.filter(i => i.isFavorite).length}
            </span>
          </button>

        </div>
      )}

      {/* Grid listing */}
      {filteredHistory.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4" id="history-grid">
          {filteredHistory.map((item) => (
            <div 
              key={item.id}
              className="glass-panel overflow-hidden rounded-xl border border-slate-100 p-4 shadow-sm hover:shadow-md transition-all duration-300 flex gap-4"
            >
              {/* Thumbnail left */}
              <div className="relative h-20 w-32 flex-shrink-0 overflow-hidden rounded-lg bg-slate-100 border border-slate-100 dark:border-slate-800/40">
                <img 
                  src={item.thumbnail} 
                  alt="" 
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
                <span className="absolute bottom-1 right-1 rounded bg-slate-900/80 px-1 py-0.2 text-[10px] font-semibold text-white">
                  {item.duration}
                </span>
              </div>

              {/* Title and metadata middle */}
              <div className="flex-1 min-w-0 flex flex-col justify-between">
                <div>
                  <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 truncate pr-4" title={item.title}>
                    {item.title}
                  </h3>
                  
                  <span className="block text-[11px] text-indigo-600 font-semibold dark:text-indigo-400 truncate mt-0.5">
                    {item.creator}
                  </span>

                  {/* Stamp metrics */}
                  <div className="flex items-center gap-2 text-[10px] text-slate-400 dark:text-slate-500 mt-1.5">
                    <span className="flex items-center gap-0.5">
                      <Calendar className="h-3 w-3" />
                      {item.date}
                    </span>
                    <span className="flex items-center gap-0.5">
                      <Clock className="h-3 w-3" />
                      {item.time}
                    </span>
                  </div>
                </div>

                {/* Micro Actions row */}
                <div className="flex items-center justify-between border-t border-slate-50 dark:border-slate-800/40 pt-2.5 mt-2">
                  <div className="flex items-center gap-2">
                    {/* Favorite toggle star */}
                    <button
                      onClick={() => onToggleFavorite(item.id)}
                      className="text-slate-300 hover:text-amber-500 dark:text-slate-600 transition-colors"
                      title="Favorite Star"
                    >
                      <Star className={`h-3.5 w-3.5 ${item.isFavorite ? 'fill-current text-amber-500' : ''}`} />
                    </button>
                    {/* Delete log */}
                    <button
                      onClick={() => onRemoveHistory(item.id)}
                      className="text-slate-300 hover:text-rose-500 dark:text-slate-600 transition-colors"
                      title="Delete log"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  {/* Requeue button */}
                  <button
                    onClick={() => onDownloadAgain(item.url)}
                    className="flex items-center gap-1 rounded bg-slate-50 border border-slate-100 px-2 py-1 text-[10px] font-bold text-indigo-600 hover:bg-slate-100 dark:bg-slate-900 dark:border-slate-800 dark:text-indigo-400"
                    title="Load back to input"
                  >
                    <Download className="h-2.5 w-2.5" />
                    <span>Download Again</span>
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>
      ) : (
        /* Empty log screen */
        <div className="text-center py-16 bg-white rounded-2xl border border-slate-100 dark:bg-slate-900/20 dark:border-slate-800/40 p-8">
          <Grid className="h-10 w-10 text-slate-300 mx-auto mb-4 dark:text-slate-700" />
          <h3 className="font-semibold text-sm text-slate-700 dark:text-slate-300 mb-1">
            {history.length === 0 ? t('noHistory') : 'No matching records found'}
          </h3>
          <p className="text-xs text-slate-400 max-w-sm mx-auto">
            {history.length === 0 
              ? 'Download public videos using our bar to see download history here.' 
              : 'Try search queries with different letters or keywords.'}
          </p>
        </div>
      )}

    </div>
  );
}

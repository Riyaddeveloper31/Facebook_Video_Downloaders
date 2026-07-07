import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import axios from 'axios';
import JSZip from 'jszip';
import { saveAs } from 'file-saver';
import { 
  Plus, CheckSquare, Square, Trash2, Play, 
  Settings, FolderArchive, ArrowDownToLine, RefreshCw, 
  Link, FileCheck, CircleSlash, Sparkles, CheckCircle, AlertCircle
} from 'lucide-react';
import { BatchItem, VideoDetails } from '../types';

interface BatchProcessingProps {
  sandboxMode: boolean;
  onAddHistory: (video: VideoDetails, quality: string) => void;
  showToast: (msg: string, type?: 'success' | 'error' | 'info') => void;
}

export default function BatchProcessing({ sandboxMode, onAddHistory, showToast }: BatchProcessingProps) {
  const { t } = useTranslation();
  const [inputUrls, setInputUrls] = useState('');
  const [items, setItems] = useState<BatchItem[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [zipProgress, setZipProgress] = useState<number | null>(null);

  // Parse and add multiple URLs
  const handleAddUrls = () => {
    if (!inputUrls.trim()) return;

    const urls = inputUrls
      .split('\n')
      .map(url => url.trim())
      .filter(url => {
        if (!url) return false;
        // Basic check for fb URL or sandbox
        const isFb = /^(https?:\/\/)?(www\.|m\.|web\.)?(facebook\.com|fb\.watch|fb\.gg)/i.test(url);
        const isSandbox = url.toLowerCase().includes('sandbox') || url.toLowerCase().includes('test-url');
        return isFb || isSandbox;
      });

    if (urls.length === 0) {
      showToast(t('invalidUrl'), 'error');
      return;
    }

    const newItems: BatchItem[] = urls.map(url => ({
      id: `batch_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
      url,
      status: 'idle',
      selected: true
    }));

    setItems(prev => [...prev, ...newItems]);
    setInputUrls('');
    showToast(`Added ${urls.length} link(s) to queue.`, 'success');
  };

  // Remove single item
  const handleRemoveItem = (id: string) => {
    setItems(prev => prev.filter(item => item.id !== id));
  };

  // Toggle selection
  const handleToggleSelect = (id: string) => {
    setItems(prev => prev.map(item => item.id === id ? { ...item, selected: !item.selected } : item));
  };

  // Select/Deselect All
  const handleSelectAll = (select: boolean) => {
    setItems(prev => prev.map(item => ({ ...item, selected: select })));
  };

  // Remove Selected
  const handleRemoveSelected = () => {
    setItems(prev => prev.filter(item => !item.selected));
  };

  // Process selected links
  const handleProcessSelected = async () => {
    const selectedItems = items.filter(item => item.selected && item.status !== 'success');
    if (selectedItems.length === 0) {
      showToast('No eligible links selected for processing.', 'info');
      return;
    }

    setIsProcessing(true);
    showToast(`Processing ${selectedItems.length} link(s)...`, 'info');

    // Run sequencially to keep rate limits low and consistent
    for (const item of selectedItems) {
      // Update item status to loading
      setItems(prev => prev.map(i => i.id === item.id ? { ...i, status: 'loading' } : i));

      try {
        const response = await axios.post('/api/video/info', {
          url: item.url,
          sandbox: sandboxMode
        });

        if (response.data && response.data.status === 'success') {
          const result: VideoDetails = response.data.data;
          setItems(prev => prev.map(i => i.id === item.id ? { 
            ...i, 
            status: 'success', 
            result 
          } : i));
        } else {
          throw new Error('Failed to fetch details');
        }
      } catch (err: any) {
        console.error('Batch error:', err);
        const errMsg = err.response?.data?.error?.message || 'Server extraction error. Facebook block likely.';
        setItems(prev => prev.map(i => i.id === item.id ? { 
          ...i, 
          status: 'error', 
          error: errMsg 
        } : i));
      }
    }

    setIsProcessing(false);
    showToast('Batch processing complete.', 'success');
  };

  // Download all as ZIP
  const handleDownloadAsZip = async () => {
    const successfulItems = items.filter(item => item.selected && item.status === 'success' && item.result);
    if (successfulItems.length === 0) {
      showToast('Please select successfully processed videos to build a ZIP.', 'error');
      return;
    }

    setZipProgress(10);
    const zip = new JSZip();
    showToast(t('creatingZip'), 'info');

    try {
      let completedCount = 0;
      
      for (const item of successfulItems) {
        const video = item.result!;
        const option = video.downloads[0]; // Choose optimal stream
        
        // Fetch stream blob through express secure CORS-free download proxy
        const mediaRes = await axios.get(option.proxyUrl, {
          responseType: 'blob',
          timeout: 45000 // High timeout for media files
        });

        const filename = `${video.title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}_${option.quality.toLowerCase()}.${option.ext}`;
        zip.file(filename, mediaRes.data);

        completedCount++;
        setZipProgress(Math.min(10 + Math.floor((completedCount / successfulItems.length) * 80), 90));

        // Add to global downloader history
        onAddHistory(video, option.quality);
      }

      setZipProgress(95);
      const zipBlob = await zip.generateAsync({ type: 'blob' });
      saveAs(zipBlob, 'facebook-downloads.zip');
      
      setZipProgress(100);
      showToast(t('zipSuccess'), 'success');
      
      setTimeout(() => {
        setZipProgress(null);
      }, 1500);

    } catch (err: any) {
      console.error('Zip compilation failed:', err);
      showToast('Failed to compile ZIP file. A stream link might have expired.', 'error');
      setZipProgress(null);
    }
  };

  const hasItems = items.length > 0;
  const processedCount = items.filter(item => item.status === 'success').length;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 animate-fade-in" id="batch-wrapper">
      
      {/* Intro Header */}
      <div className="text-center mb-8">
        <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 md:text-3xl dark:text-white flex items-center justify-center gap-2">
          <FolderArchive className="h-7 w-7 text-indigo-600 dark:text-indigo-400" />
          {t('batch')}
        </h1>
        <p className="mx-auto mt-2 max-w-xl text-sm text-slate-500 dark:text-slate-400">
          Enter multiple public Facebook URLs (one per line) to process and compile them simultaneously as individual files or a ZIP archive.
        </p>
      </div>

      {/* Inputs Section */}
      <div className="glass-panel rounded-2xl p-6 shadow-lg mb-8">
        <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">
          Paste Links (One URL per line)
        </label>
        <textarea
          value={inputUrls}
          onChange={(e) => setInputUrls(e.target.value)}
          placeholder={`https://www.facebook.com/watch/?v=123456\nhttps://www.facebook.com/reel/987654`}
          className="w-full h-32 rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-800 outline-none transition-all focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/5 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
          id="batch-urls-textarea"
        />
        
        <div className="mt-4 flex justify-end">
          <button
            onClick={handleAddUrls}
            disabled={!inputUrls.trim()}
            className={`premium-btn-gradient flex items-center gap-1.5 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${
              !inputUrls.trim() ? 'opacity-50 cursor-not-allowed from-slate-400 to-slate-500' : ''
            }`}
            id="btn-batch-add-urls"
          >
            <Plus className="h-4 w-4" />
            {t('addUrl')}
          </button>
        </div>
      </div>

      {/* Queue section */}
      {hasItems ? (
        <div className="glass-panel rounded-2xl overflow-hidden shadow-lg border border-slate-100 dark:border-slate-800/80">
          
          {/* Action Ribbon */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 bg-slate-50/50 p-4 dark:border-slate-800/60 dark:bg-slate-900/40">
            <div className="flex items-center gap-2">
              <button
                onClick={() => handleSelectAll(true)}
                className="flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400"
              >
                {t('selectAll')}
              </button>
              <button
                onClick={() => handleSelectAll(false)}
                className="flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400"
              >
                Clear Selections
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={handleRemoveSelected}
                className="flex items-center gap-1 rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1.5 text-xs font-semibold text-rose-600 hover:bg-rose-100 dark:border-rose-950/20 dark:bg-rose-950/30 dark:text-rose-400"
              >
                <Trash2 className="h-3.5 w-3.5" />
                {t('removeSelected')}
              </button>
              <button
                onClick={handleProcessSelected}
                disabled={isProcessing}
                className="flex items-center gap-1 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-bold text-white shadow hover:bg-indigo-500 disabled:opacity-50"
              >
                {isProcessing ? <RefreshCw className="h-3.5 w-3.5 animate-spin" /> : <Play className="h-3.5 w-3.5" />}
                {t('processSelected')}
              </button>
              
              {processedCount > 0 && (
                <button
                  onClick={handleDownloadAsZip}
                  className="flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white shadow hover:bg-emerald-500"
                >
                  <FolderArchive className="h-3.5 w-3.5" />
                  {t('zipDownloads')}
                </button>
              )}
            </div>
          </div>

          {/* ZIP Generation progress bar overlay */}
          {zipProgress !== null && (
            <div className="bg-emerald-50 border-b border-emerald-100 p-4 flex flex-col gap-2 dark:bg-emerald-950/10 dark:border-emerald-900/20">
              <div className="flex items-center justify-between text-xs font-bold text-emerald-700 dark:text-emerald-400">
                <span className="flex items-center gap-1.5">
                  <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                  {t('creatingZip')}
                </span>
                <span>{zipProgress}%</span>
              </div>
              <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden dark:bg-slate-900">
                <div className="h-full bg-emerald-500 transition-all duration-300" style={{ width: `${zipProgress}%` }} />
              </div>
            </div>
          )}

          {/* Table Container */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 text-[11px] font-bold uppercase tracking-wider text-slate-400 bg-slate-50/20 dark:border-slate-800/60">
                  <th className="p-4 w-12">Select</th>
                  <th className="p-4">Link URL / Title</th>
                  <th className="p-4 w-32">Status</th>
                  <th className="p-4 w-32">Estimated Sizing</th>
                  <th className="p-4 w-28 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => {
                  const hasResult = item.status === 'success' && item.result;
                  const video = item.result;

                  return (
                    <tr 
                      key={item.id}
                      className="border-b border-slate-100/60 last:border-0 hover:bg-slate-50/40 dark:border-slate-800/30 dark:hover:bg-slate-900/10 transition-colors"
                    >
                      {/* Checkbox */}
                      <td className="p-4">
                        <button
                          onClick={() => handleToggleSelect(item.id)}
                          className="text-slate-400 hover:text-indigo-600 dark:text-slate-600 dark:hover:text-indigo-400"
                        >
                          {item.selected ? (
                            <CheckSquare className="h-4.5 w-4.5 text-indigo-600 dark:text-indigo-400" />
                          ) : (
                            <Square className="h-4.5 w-4.5" />
                          )}
                        </button>
                      </td>

                      {/* Content block */}
                      <td className="p-4 max-w-md">
                        {hasResult ? (
                          <div className="flex items-center gap-3">
                            <img 
                              src={video?.thumbnail} 
                              alt="" 
                              className="h-10 w-16 object-cover rounded-lg border border-slate-100 dark:border-slate-800"
                            />
                            <div className="min-w-0">
                              <span className="block font-medium text-sm text-slate-800 dark:text-slate-200 truncate">
                                {video?.title}
                              </span>
                              <span className="block text-xs text-slate-400 dark:text-slate-500 truncate">
                                Creator: {video?.creator} • Duration: {video?.duration}
                              </span>
                            </div>
                          </div>
                        ) : (
                          <div className="flex items-center gap-2 min-w-0 text-slate-500 dark:text-slate-400">
                            <Link className="h-3.5 w-3.5 flex-shrink-0" />
                            <span className="font-mono text-xs truncate select-all">{item.url}</span>
                          </div>
                        )}
                      </td>

                      {/* Status indicator badge */}
                      <td className="p-4">
                        {item.status === 'idle' && (
                          <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-400">
                            Ready
                          </span>
                        )}
                        {item.status === 'loading' && (
                          <span className="inline-flex items-center gap-1.5 rounded-md bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-600 dark:bg-indigo-950/20 dark:text-indigo-400">
                            <RefreshCw className="h-3 w-3 animate-spin" />
                            Extracting
                          </span>
                        )}
                        {item.status === 'success' && (
                          <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-600 dark:bg-emerald-950/20 dark:text-emerald-400">
                            <CheckCircle className="h-3 w-3" />
                            Completed
                          </span>
                        )}
                        {item.status === 'error' && (
                          <span 
                            className="inline-flex items-center gap-1 rounded-md bg-rose-50 px-2.5 py-1 text-xs font-semibold text-rose-600 dark:bg-rose-950/20 dark:text-rose-400 cursor-help"
                            title={item.error}
                          >
                            <AlertCircle className="h-3 w-3" />
                            Failed
                          </span>
                        )}
                      </td>

                      {/* Sizing estimates */}
                      <td className="p-4 text-xs font-mono text-slate-500 dark:text-slate-400">
                        {hasResult ? (
                          video?.downloads[0]?.size || '12.4 MB'
                        ) : (
                          <span className="text-slate-300 dark:text-slate-700">—</span>
                        )}
                      </td>

                      {/* Delete / Individual Download Actions */}
                      <td className="p-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          {hasResult && (
                            <a
                              href={video?.downloads[0]?.proxyUrl}
                              download={`${video?.title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.mp4`}
                              onClick={() => onAddHistory(video!, video!.downloads[0].quality)}
                              className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-100 bg-white text-slate-500 shadow-sm hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400"
                              title="Download direct MP4"
                            >
                              <ArrowDownToLine className="h-3.5 w-3.5" />
                            </a>
                          )}
                          <button
                            onClick={() => handleRemoveItem(item.id)}
                            className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-rose-50 hover:text-rose-600 dark:text-slate-600"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>

                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

        </div>
      ) : (
        /* Empty State */
        <div className="text-center py-16 glass-panel rounded-2xl border border-dashed border-slate-200 p-8 dark:border-slate-800">
          <CircleSlash className="h-10 w-10 text-slate-300 mx-auto mb-4 dark:text-slate-700" />
          <h3 className="font-semibold text-sm text-slate-700 dark:text-slate-300 mb-1">Queue is empty</h3>
          <p className="text-xs text-slate-400 max-w-sm mx-auto">
            Paste one or more public Facebook link URLs in the textarea box above to queue them for batch parsing and compiling.
          </p>
        </div>
      )}

    </div>
  );
}

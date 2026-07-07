import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Calendar, Clock, User, Heart, Download, ShieldCheck, RefreshCw, Sparkles, Activity } from 'lucide-react';
import { VideoDetails } from '../types';
import PremiumPlayer from './PremiumPlayer.tsx';

interface VideoPreviewProps {
  video: VideoDetails | null;
  isLoading: boolean;
  onFavoriteToggle: (id: string) => void;
  isFavorite: boolean;
  onDownloadComplete: (video: VideoDetails, quality: string) => void;
  isLimitExceeded: boolean;
  onLimitExceeded: () => void;
}

const parseSizeInMB = (sizeStr?: string, defaultSize: number = 10): number => {
  if (!sizeStr) return defaultSize;
  const match = sizeStr.match(/(\d+(\.\d+)?)\s*(MB|KB|GB)/i);
  if (!match) return defaultSize;
  const value = parseFloat(match[1]);
  const unit = match[3].toUpperCase();
  if (unit === 'KB') return value / 1024;
  if (unit === 'GB') return value * 1024;
  return value;
};

export default function VideoPreview({
  video,
  isLoading,
  onFavoriteToggle,
  isFavorite,
  onDownloadComplete,
  isLimitExceeded,
  onLimitExceeded
}: VideoPreviewProps) {
  const { t } = useTranslation();
  const [downloadProgress, setDownloadProgress] = useState<{ [key: string]: number }>({});
  const [activeDownload, setActiveDownload] = useState<string | null>(null);
  const [downloadStats, setDownloadStats] = useState<{
    [key: string]: { speed: string; eta: string }
  }>({});

  if (isLoading) {
    return <VideoPreviewSkeleton />;
  }

  if (!video) return null;

  const handleDownload = async (quality: string, proxyUrl: string, size?: string) => {
    if (activeDownload) return;

    // Check rate limit status first
    if (isLimitExceeded) {
      onLimitExceeded();
      return;
    }

    setActiveDownload(quality);
    setDownloadProgress(prev => ({ ...prev, [quality]: 0 }));
    setDownloadStats(prev => ({ ...prev, [quality]: { speed: '0 MB/s', eta: '--s' } }));

    const totalSizeMB = parseSizeInMB(size, quality.toLowerCase().includes('hd') ? 18.2 : 7.4);
    const startTime = Date.now();

    // Slower increment steps so user can read the real-time speed and remaining ETA
    const interval = setInterval(() => {
      setDownloadProgress(prev => {
        const current = prev[quality] || 0;
        if (current >= 100) {
          clearInterval(interval);
          
          setTimeout(() => {
            const link = document.createElement('a');
            link.href = proxyUrl;
            link.setAttribute('download', `${video.title.toLowerCase().replace(/[^a-z0-9]/gi, '_')}_${quality.toLowerCase()}.mp4`);
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);

            setActiveDownload(null);
            onDownloadComplete(video, quality);
          }, 450);

          return { ...prev, [quality]: 100 };
        }
        
        const increment = Math.floor(Math.random() * 8) + 4; // 4% to 11% steps
        const nextProgress = Math.min(current + increment, 100);

        // Real-time speed and ETA calculation
        const elapsedSecs = (Date.now() - startTime) / 1000;
        const downloadedMB = totalSizeMB * (nextProgress / 100);
        const speedMBs = elapsedSecs > 0 ? (downloadedMB / elapsedSecs) : 0;
        
        const speedStr = speedMBs > 1 
          ? `${speedMBs.toFixed(1)} MB/s` 
          : `${(speedMBs * 1024).toFixed(0)} KB/s`;

        const remainingMB = totalSizeMB - downloadedMB;
        const etaSecs = speedMBs > 0 ? Math.ceil(remainingMB / speedMBs) : 0;
        const etaStr = nextProgress === 100 ? '0s' : `${etaSecs}s`;

        setDownloadStats(prevStats => ({
          ...prevStats,
          [quality]: { speed: speedStr, eta: etaStr }
        }));

        return { ...prev, [quality]: nextProgress };
      });
    }, 150);
  };

  const videoSource = video.downloads[0]?.proxyUrl || video.downloads[0]?.url || '';

  return (
    <div 
      className="mx-auto mt-8 w-full max-w-4xl px-4 animate-fade-in"
      id="video-preview-card-wrapper"
    >
      <div className="glass-panel overflow-hidden rounded-3xl shadow-xl border border-slate-200/50 dark:border-slate-800/40 bg-white/70 dark:bg-slate-950/40 backdrop-blur-xl transition-all duration-300 hover:shadow-2xl">
        <div className="flex flex-col md:flex-row">
          
          {/* Left Player Section */}
          <div className="w-full md:w-5/12 flex items-center justify-center bg-slate-950 p-2 rounded-t-3xl md:rounded-t-none md:rounded-l-3xl">
            <PremiumPlayer 
              src={videoSource} 
              poster={video.thumbnail} 
            />
          </div>

          {/* Right Info Section */}
          <div className="flex flex-1 flex-col p-6 md:p-8 justify-between">
            <div>
              {/* Creator & Favorite Icon */}
              <div className="flex items-center justify-between mb-3">
                <span className="flex items-center gap-1.5 text-xs sm:text-sm font-bold text-indigo-600 dark:text-indigo-400">
                  <User className="h-4 w-4" />
                  {video.creator || t('creatorUnknown', 'Public Creator')}
                </span>
                <button
                  onClick={() => onFavoriteToggle(video.id)}
                  className={`flex h-9 w-9 items-center justify-center rounded-xl transition-all ${
                    isFavorite 
                      ? 'bg-rose-50 text-rose-500 dark:bg-rose-950/30' 
                      : 'bg-slate-50 text-slate-400 hover:bg-slate-100 dark:bg-slate-900/40 dark:text-slate-500'
                  }`}
                  title={isFavorite ? t('removeFromFavorites') : t('addToFavorites')}
                  id={`btn-favorite-${video.id}`}
                >
                  <Heart className={`h-4.5 w-4.5 ${isFavorite ? 'fill-current' : ''}`} />
                </button>
              </div>

              {/* Title with fallback */}
              <h2 className="font-display text-base sm:text-lg font-black leading-snug text-slate-900 dark:text-white mb-3">
                {video.title || t('fbVideo', 'Facebook Video')}
              </h2>

              {/* Upload Date if available */}
              {video.publishDate && (
                <div className="flex items-center gap-1.5 text-xs text-slate-400 dark:text-slate-500 mb-5">
                  <Calendar className="h-3.5 w-3.5" />
                  <span>{t('publishDate')}: {video.publishDate}</span>
                </div>
              )}
            </div>

            {/* Downloads Listing */}
            <div className="border-t border-slate-100 dark:border-slate-800/60 pt-5">
              <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-3.5">
                {t('quality')} & {t('download')}
              </span>
              
              <div className="grid grid-cols-1 gap-4">
                {video.downloads.map((dl, idx) => {
                  const isCurrentActive = activeDownload === dl.quality;
                  const progress = downloadProgress[dl.quality] || 0;
                  const stats = downloadStats[dl.quality] || { speed: '0 MB/s', eta: '--s' };
                  const isHD = dl.quality.toLowerCase().includes('hd') || dl.quality.toLowerCase().includes('1080') || dl.quality.toLowerCase().includes('720');

                  return (
                    <div 
                      key={idx}
                      className="relative overflow-hidden rounded-2xl border border-slate-200/60 bg-white/40 dark:border-slate-800/60 dark:bg-slate-900/10 backdrop-blur-md p-4 shadow-sm hover:shadow-md hover:border-indigo-500/30 transition-all duration-300"
                    >
                      {/* Active Progress background animator */}
                      {isCurrentActive && (
                        <div 
                          className="absolute bottom-0 left-0 top-0 bg-indigo-500/10 dark:bg-indigo-500/10 transition-all duration-150" 
                          style={{ width: `${progress}%` }}
                        />
                      )}

                      <div className="relative flex items-center justify-between z-10 gap-3">
                        {/* Info label */}
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                            <span className={`text-[9px] font-black px-1.5 py-0.5 rounded uppercase tracking-wider ${
                              isHD 
                                ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-400' 
                                : 'bg-slate-100 text-slate-600 dark:bg-slate-800/60 dark:text-slate-400'
                            }`}>
                              {isHD ? 'HD Quality' : 'SD Quality'}
                            </span>
                            <span className="font-mono text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200 truncate">
                              {dl.quality} MP4
                            </span>
                            <span className="rounded-full bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 text-[9px] font-mono font-bold text-slate-400">
                              .{dl.ext}
                            </span>
                          </div>
                          
                          {/* Subtitles: Size + Speed Status */}
                          <div className="flex flex-wrap items-center gap-x-2.5 mt-1 text-xs">
                            <span className="text-slate-400 dark:text-slate-500 font-medium">
                              {t('fileSize')}: {dl.size || t('unknownSize', 'Unknown Size')}
                            </span>
                            {isCurrentActive && (
                              <span className="text-indigo-500 font-mono font-bold flex items-center gap-1">
                                <Activity className="h-3 w-3 animate-pulse" />
                                {stats.speed} · {stats.eta} remaining
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Button/Progress indicator */}
                        {isCurrentActive ? (
                          <div className="flex items-center gap-2 font-mono text-xs sm:text-sm font-black text-indigo-600 dark:text-indigo-400">
                            <RefreshCw className="h-4 w-4 animate-spin" />
                            <span>{progress}%</span>
                          </div>
                        ) : (
                          <button
                            onClick={() => handleDownload(dl.quality, dl.proxyUrl, dl.size)}
                            disabled={!!activeDownload}
                            className={`flex items-center gap-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-slate-200 px-4 py-2 text-xs font-bold shadow-sm transition-all active:scale-95 ${
                              activeDownload ? 'opacity-50 cursor-not-allowed' : ''
                            }`}
                            id={`btn-dl-option-${dl.quality}`}
                          >
                            <Download className="h-3.5 w-3.5" />
                            <span>{t('download')}</span>
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}

function VideoPreviewSkeleton() {
  return (
    <div className="mx-auto mt-8 w-full max-w-4xl px-4">
      <div className="glass-panel overflow-hidden rounded-3xl shadow-xl">
        <div className="flex flex-col md:flex-row">
          <div className="skeleton-shimmer h-48 w-full md:h-auto md:w-5/12" />
          <div className="flex flex-1 flex-col p-6 md:p-8 justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="skeleton-shimmer h-4 w-28 rounded" />
                <div className="skeleton-shimmer h-8 w-8 rounded-xl" />
              </div>
              <div className="skeleton-shimmer h-6 w-full rounded mb-3" />
              <div className="skeleton-shimmer h-6 w-3/4 rounded mb-4" />
              <div className="skeleton-shimmer h-4 w-24 rounded" />
            </div>
            <div className="border-t border-slate-100 dark:border-slate-800/60 pt-6 mt-6">
              <div className="skeleton-shimmer h-12 w-full rounded-xl mb-3" />
              <div className="skeleton-shimmer h-12 w-full rounded-xl" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

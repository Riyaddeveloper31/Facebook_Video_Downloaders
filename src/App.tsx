import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import axios from 'axios';
import './locales/i18n';

import { 
  ShieldCheck, ArrowDownToLine, Zap, Globe, Clock, 
  History, Sparkles, Star, ShieldAlert, Heart
} from 'lucide-react';

import Navbar from './components/Navbar.tsx';
import UrlInput from './components/UrlInput.tsx';
import VideoPreview from './components/VideoPreview.tsx';
import BatchProcessing from './components/BatchProcessing.tsx';
import HistoryPanel from './components/HistoryPanel.tsx';
import FAQSection from './components/FAQSection.tsx';
import FeaturesSection from './components/FeaturesSection.tsx';
import Footer from './components/Footer.tsx';
import PrivacyPolicy from './pages/PrivacyPolicy.tsx';
import TermsOfService from './pages/TermsOfService.tsx';
import { ToastContainer, ToastItem, ToastType } from './components/Toast.tsx';
import { DownloadSuccessModal, DailyDownloadLimitModal } from './components/DownloadModals.tsx';

import { VideoDetails, HistoryItem } from './types';

export default function App() {
  const { t } = useTranslation();
  
  // Navigation & features state
  const [currentTab, setCurrentTab] = useState<'home' | 'batch' | 'faq' | 'privacy' | 'terms'>('home');
  const [sandboxMode, setSandboxMode] = useState<boolean>(false);
  const [currentVideo, setCurrentVideo] = useState<VideoDetails | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [history, setHistory] = useState<HistoryItem[]>([]);

  // Premium toast notification system states
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  // Success & Limit modals states
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
  const [isLimitModalOpen, setIsLimitModalOpen] = useState(false);
  const [downloadCount, setDownloadCount] = useState(0);
  const [isLimitExceeded, setIsLimitExceeded] = useState(false);

  // Helper to add toast to our premium toast system
  const addToast = (message: string, type: ToastType = 'info', duration = 4000) => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts(prev => [...prev, { id, type, message, duration }]);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // Toast notifier bridge (for other sub-components)
  const triggerToast = (msg: string, type: 'success' | 'error' | 'info' = 'info') => {
    addToast(msg, type === 'success' ? 'success' : type === 'error' ? 'error' : 'info');
  };

  // Init and load local history on mount
  useEffect(() => {
    const savedHistory = localStorage.getItem('fbsaver_history');
    if (savedHistory) {
      try {
        setHistory(JSON.parse(savedHistory));
      } catch (e) {
        console.error('Failed to parse history data', e);
      }
    }
    // Check initial limit status on load
    checkLimitStatus();
  }, []);

  // Save history to localStorage on change
  const saveHistory = (updated: HistoryItem[]) => {
    setHistory(updated);
    localStorage.setItem('fbsaver_history', JSON.stringify(updated));
  };

  const handleSandboxToggle = (val: boolean) => {
    setSandboxMode(val);
  };

  // Check download limits from both Client LocalStorage and Server IP-based tracker
  const checkLimitStatus = async (): Promise<boolean> => {
    // 1. Client-side LocalStorage shield (Fast & bypass-resistant)
    try {
      const now = Date.now();
      const saved = localStorage.getItem('fbs_dl_times');
      if (saved) {
        let times: number[] = JSON.parse(saved);
        const oneDayAgo = now - 24 * 60 * 60 * 1000;
        times = times.filter(t => t > oneDayAgo);
        localStorage.setItem('fbs_dl_times', JSON.stringify(times));
        if (times.length >= 10) {
          setIsLimitExceeded(true);
          return true;
        }
      }
    } catch (err) {
      console.error('LocalStorage check failure:', err);
    }

    // 2. Server-side IP rate limiting check (Airtight, covers incognito & cleared state)
    try {
      const res = await axios.get('/api/video/limit-status');
      if (res.data && res.data.status === 'success') {
        setDownloadCount(res.data.count);
        const exceeded = res.data.exceeded;
        setIsLimitExceeded(exceeded);
        return exceeded;
      }
    } catch (err) {
      console.error('IP rate limit check failure:', err);
    }
    return false;
  };

  // Register successful download locally and on backend
  const registerDownloadAction = async () => {
    // 1. Save locally
    try {
      const now = Date.now();
      const saved = localStorage.getItem('fbs_dl_times');
      let times: number[] = [];
      if (saved) {
        times = JSON.parse(saved);
      }
      const oneDayAgo = now - 24 * 60 * 60 * 1000;
      times = times.filter(t => t > oneDayAgo);
      times.push(now);
      localStorage.setItem('fbs_dl_times', JSON.stringify(times));
      if (times.length >= 10) {
        setIsLimitExceeded(true);
      }
    } catch (err) {
      console.error(err);
    }

    // 2. Save on Server IP database
    try {
      const res = await axios.post('/api/video/register-download');
      if (res.data && res.data.status === 'success') {
        setDownloadCount(res.data.count);
        setIsLimitExceeded(res.data.count >= 10);
      }
    } catch (err: any) {
      if (err.response?.status === 429) {
        setIsLimitExceeded(true);
      }
      console.error('Backend registration failure:', err);
    }
  };

  // Fetch video details via full-stack express backend
  const handleFetchVideo = async (url: string) => {
    setIsLoading(true);
    setCurrentVideo(null);

    // Double check limit before starting parsing
    const reachedLimit = await checkLimitStatus();
    if (reachedLimit) {
      setIsLoading(false);
      setIsLimitModalOpen(true);
      addToast("You have reached today's download limit.", 'warning');
      return;
    }

    try {
      const response = await axios.post('/api/video/info', {
        url,
        sandbox: sandboxMode
      });

      if (response.data && response.data.status === 'success') {
        setCurrentVideo(response.data.data);
        addToast('Video details parsed successfully!', 'success');
      } else {
        throw new Error('Server extraction failed');
      }
    } catch (error: any) {
      console.error('Fetch error:', error);
      const errMsg = error.response?.data?.error?.message;
      
      if (errMsg) {
        addToast(errMsg, 'error');
      } else {
        addToast('Network connection error. Facebook block or rate-limit. Try toggling Sandbox Mode in the navbar!', 'error');
      }
    } finally {
      setIsLoading(false);
    }
  };

  // Add video to LocalStorage history
  const handleAddHistory = async (video: VideoDetails, quality: string) => {
    const now = new Date();
    const dateStr = now.toLocaleDateString();
    const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    // Check if item already exists, remove it first to place at top of list
    const filtered = history.filter(item => !(item.url === video.url));
    
    const newItem: HistoryItem = {
      id: video.id || `hist_${Date.now()}`,
      url: video.url,
      title: video.title,
      thumbnail: video.thumbnail,
      creator: video.creator,
      duration: video.duration,
      date: dateStr,
      time: timeStr,
      isFavorite: false
    };

    const updated = [newItem, ...filtered];
    saveHistory(updated);

    // Register successful download (Increment counter + Check thresholds)
    await registerDownloadAction();

    // Trigger Success Modal
    setIsSuccessModalOpen(true);
    addToast(t('successDownload', 'Download started successfully!'), 'success');
  };

  // Remove individual log item
  const handleRemoveHistory = (id: string) => {
    const updated = history.filter(item => item.id !== id);
    saveHistory(updated);
    addToast('Log deleted.', 'success');
  };

  // Clear history database
  const handleClearHistory = () => {
    saveHistory([]);
    addToast('Search and download history wiped clean.', 'success');
  };

  // Toggle favorite on log item
  const handleToggleFavoriteLog = (id: string) => {
    const updated = history.map(item => 
      item.id === id ? { ...item, isFavorite: !item.isFavorite } : item
    );
    saveHistory(updated);
    const item = updated.find(i => i.id === id);
    if (item?.isFavorite) {
      addToast('Added to Favorites', 'success');
    } else {
      addToast('Removed from Favorites', 'success');
    }
  };

  // Toggle favorite in Active Video Preview Card
  const handleToggleActiveFavorite = (id: string) => {
    if (!currentVideo) return;
    
    // Check if active video has log in history
    const logItem = history.find(item => item.url === currentVideo.url);
    if (logItem) {
      handleToggleFavoriteLog(logItem.id);
    } else {
      // Add first to history then favorite
      const now = new Date();
      const newItem: HistoryItem = {
        id: currentVideo.id,
        url: currentVideo.url,
        title: currentVideo.title,
        thumbnail: currentVideo.thumbnail,
        creator: currentVideo.creator,
        duration: currentVideo.duration,
        date: now.toLocaleDateString(),
        time: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isFavorite: true
      };
      saveHistory([newItem, ...history]);
      addToast('Added to Favorites', 'success');
    }
  };

  // Check if current preview is favorited
  const isActiveVideoFavorited = () => {
    if (!currentVideo) return false;
    const item = history.find(i => i.url === currentVideo.url);
    return item ? item.isFavorite : false;
  };

  const handleDownloadAgain = (url: string) => {
    setCurrentTab('home');
    handleFetchVideo(url);
  };

  // Smooth scroll handler for Features button
  const handleFeaturesClick = () => {
    setCurrentTab('home');
    setTimeout(() => {
      const el = document.getElementById('features-section');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 150);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 transition-colors duration-300 dark:bg-slate-950 dark:text-slate-100 relative overflow-hidden">
      
      {/* Background Mesh Gradient */}
      <div className="absolute inset-0 pointer-events-none opacity-40 overflow-hidden z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-200 rounded-full blur-[100px] dark:bg-indigo-950/20"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-200 rounded-full blur-[100px] dark:bg-blue-950/20"></div>
      </div>

      {/* Premium custom Toast container */}
      <ToastContainer toasts={toasts} onClose={removeToast} />

      {/* Premium Action Modals */}
      <DownloadSuccessModal 
        isOpen={isSuccessModalOpen} 
        onClose={() => setIsSuccessModalOpen(false)} 
      />
      <DailyDownloadLimitModal 
        isOpen={isLimitModalOpen} 
        onClose={() => setIsLimitModalOpen(false)} 
      />

      {/* Navigation Sticky */}
      <div className="relative z-50">
        <Navbar 
          currentTab={currentTab} 
          onTabChange={setCurrentTab}
          onFeaturesClick={handleFeaturesClick}
          sandboxMode={sandboxMode}
          onSandboxToggle={handleSandboxToggle}
        />
      </div>

      {/* Main Page Routing Container */}
      <main className="flex-grow pb-16 relative z-10">
        
        {currentTab === 'home' && (
          <div className="w-full">
            
            {/* Hero Splash Layout */}
            <section className="mx-auto max-w-4xl px-4 py-16 text-center md:py-20" id="landing-hero">
              
              <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 border border-indigo-100 px-3.5 py-1.5 text-xs font-semibold text-indigo-600 dark:bg-indigo-950/20 dark:border-indigo-900/50 dark:text-indigo-400 mb-6 animate-pulse-slow">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Next-Gen Full-Stack Engine</span>
              </div>

              <h1 className="font-display text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl md:text-6xl dark:text-white">
                {t('tagline')}
              </h1>
              
              <p className="mx-auto mt-4 max-w-xl text-sm text-slate-500 sm:text-base md:text-lg dark:text-slate-400">
                {t('subtitle')}
              </p>

            </section>

            {/* Input Bar */}
            <UrlInput onDownload={handleFetchVideo} isLoading={isLoading} />

            {/* Active parsed result card */}
            <VideoPreview 
              video={currentVideo} 
              isLoading={isLoading} 
              onFavoriteToggle={handleToggleActiveFavorite}
              isFavorite={isActiveVideoFavorited()}
              onDownloadComplete={handleAddHistory}
              isLimitExceeded={isLimitExceeded}
              onLimitExceeded={() => setIsLimitModalOpen(true)}
            />

            {/* Local Storage History Dashboard */}
            <HistoryPanel 
              history={history}
              onRemoveHistory={handleRemoveHistory}
              onClearHistory={handleClearHistory}
              onToggleFavorite={handleToggleFavoriteLog}
              onDownloadAgain={handleDownloadAgain}
            />

            {/* Premium features list section */}
            <FeaturesSection />

          </div>
        )}

        {/* Batch tab */}
        {currentTab === 'batch' && (
          <BatchProcessing 
            sandboxMode={sandboxMode}
            onAddHistory={handleAddHistory}
            showToast={triggerToast}
          />
        )}

        {/* FAQ tab */}
        {currentTab === 'faq' && <FAQSection />}

        {/* Privacy Policy tab */}
        {currentTab === 'privacy' && (
          <PrivacyPolicy onBackToHome={() => setCurrentTab('home')} />
        )}

        {/* Terms of Service tab */}
        {currentTab === 'terms' && (
          <TermsOfService onBackToHome={() => setCurrentTab('home')} />
        )}

      </main>

      {/* Redesigned Premium Footer */}
      <Footer onTabChange={setCurrentTab} />

    </div>
  );
}

import React, { useRef, useState, useEffect } from 'react';
import { 
  Play, Pause, Volume2, VolumeX, Loader2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface PremiumPlayerProps {
  src: string;
  poster?: string;
}

export default function PremiumPlayer({ src, poster }: PremiumPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [isLoading, setIsLoading] = useState(true);
  const [buffered, setBuffered] = useState(0);
  const [showCenterPlay, setShowCenterPlay] = useState(true);
  const controlsTimeoutRef = useRef<number | null>(null);

  // Auto-hide controls after 2.5 seconds of inactivity
  const resetControlsTimeout = () => {
    setShowControls(true);
    if (controlsTimeoutRef.current) {
      clearTimeout(controlsTimeoutRef.current);
    }
    controlsTimeoutRef.current = window.setTimeout(() => {
      if (isPlaying) {
        setShowControls(false);
      }
    }, 2500);
  };

  useEffect(() => {
    const handleMouseMove = () => resetControlsTimeout();
    const container = containerRef.current;
    if (container) {
      container.addEventListener('mousemove', handleMouseMove);
    }
    return () => {
      if (container) {
        container.removeEventListener('mousemove', handleMouseMove);
      }
      if (controlsTimeoutRef.current) {
        clearTimeout(controlsTimeoutRef.current);
      }
    };
  }, [isPlaying]);

  // Handle video events
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const onPlay = () => {
      setIsPlaying(true);
      setShowCenterPlay(false);
      resetControlsTimeout();
    };
    const onPause = () => {
      setIsPlaying(false);
      setShowControls(true);
    };
    const onTimeUpdate = () => {
      setCurrentTime(video.currentTime);
      
      // Update buffered state
      if (video.buffered.length > 0 && video.duration) {
        const bufferedEnd = video.buffered.end(video.buffered.length - 1);
        setBuffered((bufferedEnd / video.duration) * 100);
      }
    };
    const onDurationChange = () => {
      setDuration(video.duration || 0);
    };
    const onWaiting = () => {
      setIsLoading(true);
    };
    const onPlaying = () => {
      setIsLoading(false);
    };
    const onLoadStart = () => {
      setIsLoading(true);
      setBuffered(0);
      setCurrentTime(0);
    };

    video.addEventListener('play', onPlay);
    video.addEventListener('pause', onPause);
    video.addEventListener('timeupdate', onTimeUpdate);
    video.addEventListener('durationchange', onDurationChange);
    video.addEventListener('waiting', onWaiting);
    video.addEventListener('playing', onPlaying);
    video.addEventListener('loadstart', onLoadStart);

    // Initial load
    if (video.readyState >= 1) {
      setDuration(video.duration || 0);
    }

    return () => {
      video.removeEventListener('play', onPlay);
      video.removeEventListener('pause', onPause);
      video.removeEventListener('timeupdate', onTimeUpdate);
      video.removeEventListener('durationchange', onDurationChange);
      video.removeEventListener('waiting', onWaiting);
      video.removeEventListener('playing', onPlaying);
      video.removeEventListener('loadstart', onLoadStart);
    };
  }, [src]);

  // Keyboard Shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Only trigger if focus is not in input elements
      const target = e.target as HTMLElement;
      if (target?.tagName === 'INPUT' || target?.tagName === 'TEXTAREA') {
        return;
      }

      const video = videoRef.current;
      if (!video) return;

      switch (e.key.toLowerCase()) {
        case ' ':
        case 'k':
          e.preventDefault();
          togglePlay();
          break;
        case 'm':
          e.preventDefault();
          toggleMute();
          break;
        case 'arrowright':
          e.preventDefault();
          video.currentTime = Math.min(video.duration, video.currentTime + 5);
          resetControlsTimeout();
          break;
        case 'arrowleft':
          e.preventDefault();
          video.currentTime = Math.max(0, video.currentTime - 5);
          resetControlsTimeout();
          break;
        case 'arrowup':
          e.preventDefault();
          const newVolUp = Math.min(1, volume + 0.05);
          setVolume(newVolUp);
          video.volume = newVolUp;
          setIsMuted(newVolUp === 0);
          resetControlsTimeout();
          break;
        case 'arrowdown':
          e.preventDefault();
          const newVolDown = Math.max(0, volume - 0.05);
          setVolume(newVolDown);
          video.volume = newVolDown;
          setIsMuted(newVolDown === 0);
          resetControlsTimeout();
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [volume, isMuted, isPlaying]);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(err => console.log('Playback error:', err));
    } else {
      video.pause();
    }
    resetControlsTimeout();
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !isMuted;
    setIsMuted(!isMuted);
    resetControlsTimeout();
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    const video = videoRef.current;
    if (video) {
      video.volume = val;
      video.muted = val === 0;
    }
    setIsMuted(val === 0);
    resetControlsTimeout();
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    const video = videoRef.current;
    if (video) {
      video.currentTime = val;
    }
    setCurrentTime(val);
    resetControlsTimeout();
  };

  // Format seconds to MM:SS
  const formatTime = (secs: number) => {
    if (isNaN(secs) || secs === Infinity) return '0:00';
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div 
      ref={containerRef}
      className="group relative w-full aspect-video rounded-2xl bg-slate-950 overflow-hidden shadow-2xl border border-slate-200/10 select-none cursor-pointer"
      id="premium-video-player"
    >
      {/* Video Element */}
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        playsInline
        referrerPolicy="no-referrer"
        onClick={togglePlay}
        className="w-full h-full object-cover"
      />

      {/* Loading Spinner Overlays */}
      <AnimatePresence>
        {isLoading && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-[2px] z-20 pointer-events-none"
          >
            <div className="flex flex-col items-center gap-2">
              <Loader2 className="h-10 w-10 text-indigo-500 animate-spin" />
              <span className="text-xs font-semibold text-white tracking-wide">Buffering...</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Centered Play Button (Initial/Paused State Overlay) */}
      <AnimatePresence>
        {!isPlaying && !isLoading && showCenterPlay && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={togglePlay}
            className="absolute inset-0 flex items-center justify-center bg-black/25 z-10 hover:bg-black/45 transition-colors duration-300"
          >
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/95 text-indigo-600 shadow-xl hover:scale-110 active:scale-95 transition-all">
              <Play className="h-7 w-7 fill-current ml-1" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Shadow Gradients for Controls Backdrop */}
      <div className={`absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/85 via-black/40 to-transparent pointer-events-none transition-opacity duration-300 z-10 ${showControls ? 'opacity-100' : 'opacity-0'}`} />
      <div className={`absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-black/60 to-transparent pointer-events-none transition-opacity duration-300 z-10 ${showControls ? 'opacity-100' : 'opacity-0'}`} />

      {/* Controls Container */}
      <div className={`absolute inset-x-0 bottom-0 p-4 flex flex-col gap-3 z-20 transition-all duration-300 ${showControls ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 pointer-events-none'}`}>
        
        {/* Timeline Seekbar Wrapper */}
        <div className="relative w-full flex items-center group/timeline">
          {/* Buffer track */}
          <div className="absolute left-0 top-1/2 -translate-y-1/2 h-1 rounded-full bg-slate-700/60 w-full pointer-events-none overflow-hidden">
            <div 
              className="h-full bg-slate-500/40 rounded-full transition-all duration-150"
              style={{ width: `${buffered}%` }}
            />
          </div>

          <input 
            type="range"
            min={0}
            max={duration || 100}
            value={currentTime}
            onChange={handleSeek}
            className="relative z-10 w-full h-1 bg-transparent accent-indigo-500 hover:accent-indigo-400 rounded-lg appearance-none cursor-pointer group-hover/timeline:h-1.5 transition-all duration-150"
            style={{
              background: `linear-gradient(to right, #6366f1 0%, #6366f1 ${(currentTime / (duration || 100)) * 100}%, transparent ${(currentTime / (duration || 100)) * 100}%, transparent 100%)`
            }}
          />
        </div>

        {/* Lower Controls row */}
        <div className="flex items-center justify-between">
          
          {/* Left row: Play, Time, Volume */}
          <div className="flex items-center gap-4">
            {/* Play/Pause Button */}
            <button 
              onClick={togglePlay}
              className="p-1 text-white hover:text-indigo-400 active:scale-95 transition-all"
              title={isPlaying ? 'Pause (Space)' : 'Play (Space)'}
            >
              {isPlaying ? <Pause className="h-5 w-5 fill-current" /> : <Play className="h-5 w-5 fill-current" />}
            </button>

            {/* Time display */}
            <span className="text-xs font-mono font-medium text-slate-200">
              {formatTime(currentTime)} <span className="text-slate-500">/</span> {formatTime(duration)}
            </span>

            {/* Volume control with hover slider */}
            <div className="flex items-center gap-1.5 group/volume">
              <button 
                onClick={toggleMute}
                className="p-1 text-white hover:text-indigo-400 transition-colors"
                title={isMuted ? 'Unmute (M)' : 'Mute (M)'}
              >
                {isMuted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
              </button>
              <input 
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={isMuted ? 0 : volume}
                onChange={handleVolumeChange}
                className="w-0 overflow-hidden group-hover/volume:w-16 accent-indigo-500 h-1 bg-slate-700 rounded-lg cursor-pointer transition-all duration-200"
              />
            </div>
          </div>

          {/* Right row: Empty since we removed fullscreen */}
          <div className="flex items-center gap-3">
          </div>

        </div>

      </div>

    </div>
  );
}

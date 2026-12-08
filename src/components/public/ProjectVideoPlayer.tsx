import React, { useEffect, useId, useRef, useState } from 'react';
import { Play, Pause, Volume2, VolumeX, RotateCcw, Maximize2, Film } from 'lucide-react';

interface ProjectVideoPlayerProps {
  title: string;
  posterUrl: string;
  videoUrl?: string;
  videoTitle?: string;
  videoDuration?: string;
  demoEnabled?: boolean;
  showComingSoon?: boolean;
  coverIsIllustrative?: boolean;
  className?: string;
}

const VIDEO_PLAY_EVENT = 'portfoliyo:video-play';

export const ProjectVideoPlayer: React.FC<ProjectVideoPlayerProps> = ({
  title,
  posterUrl,
  videoUrl,
  videoTitle,
  videoDuration,
  demoEnabled = true,
  showComingSoon = false,
  coverIsIllustrative = false,
  className = '',
}) => {
  const playerId = useId();
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [progress, setProgress] = useState(0);

  const hasValidVideo = Boolean(videoUrl && demoEnabled && !hasError);

  // Pause when another project video starts playing
  useEffect(() => {
    const onOtherPlay = (e: Event) => {
      const custom = e as CustomEvent<{ id: string }>;
      if (custom.detail?.id !== playerId && videoRef.current && !videoRef.current.paused) {
        videoRef.current.pause();
        setIsPlaying(false);
      }
    };
    window.addEventListener(VIDEO_PLAY_EVENT, onOtherPlay);
    return () => window.removeEventListener(VIDEO_PLAY_EVENT, onOtherPlay);
  }, [playerId]);

  // Pause when scrolled out of viewport
  useEffect(() => {
    if (!containerRef.current || !hasValidVideo) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting && videoRef.current && !videoRef.current.paused) {
          videoRef.current.pause();
          setIsPlaying(false);
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [hasValidVideo]);

  const togglePlay = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!hasValidVideo || !videoRef.current) return;

    if (videoRef.current.paused) {
      window.dispatchEvent(new CustomEvent(VIDEO_PLAY_EVENT, { detail: { id: playerId } }));
      setIsLoading(true);
      try {
        await videoRef.current.play();
        setIsPlaying(true);
      } catch {
        setHasError(true);
      } finally {
        setIsLoading(false);
      }
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!videoRef.current) return;
    videoRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const handleReplay = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!videoRef.current) return;
    videoRef.current.currentTime = 0;
    window.dispatchEvent(new CustomEvent(VIDEO_PLAY_EVENT, { detail: { id: playerId } }));
    try {
      await videoRef.current.play();
      setIsPlaying(true);
    } catch {
      setHasError(true);
    }
  };

  const handleFullscreen = (e: React.MouseEvent) => {
    e.stopPropagation();
    const target = videoRef.current || containerRef.current;
    if (target?.requestFullscreen) {
      target.requestFullscreen().catch(() => {});
    }
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
    if (!videoRef.current || !videoRef.current.duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    videoRef.current.currentTime = ratio * videoRef.current.duration;
    setProgress(ratio * 100);
  };

  return (
    <div
      ref={containerRef}
      data-cursor={hasValidVideo ? 'PLAY' : 'VIEW'}
      className={`relative aspect-video rounded-2xl overflow-hidden border border-white/10 bg-zinc-950 group ${className}`}
    >
      {hasValidVideo ? (
        <>
          <video
            ref={videoRef}
            src={videoUrl}
            poster={posterUrl}
            preload="none"
            muted={isMuted}
            playsInline
            onTimeUpdate={() => {
              if (videoRef.current?.duration) {
                setProgress((videoRef.current.currentTime / videoRef.current.duration) * 100);
              }
            }}
            onEnded={() => setIsPlaying(false)}
            onError={() => {
              setHasError(true);
              setIsPlaying(false);
            }}
            className="w-full h-full object-cover"
          />

          {/* Top Status Pill */}
          <div className="absolute top-3 left-3 z-10 px-3 py-1 rounded-full bg-zinc-950/85 border border-white/15 backdrop-blur-md text-[10px] font-mono font-bold text-white flex items-center gap-1.5">
            <span className={`w-1.5 h-1.5 rounded-full ${isPlaying ? 'bg-emerald-400 animate-ping' : 'bg-cyan-400'}`} />
            <span>{isPlaying ? 'WATCHING PROJECT DEMO' : 'PROJECT DEMO'}</span>
            {videoDuration && <span className="text-gray-400">• {videoDuration}</span>}
          </div>

          {/* Center Play Button Overlay */}
          {!isPlaying && (
            <button
              type="button"
              onClick={togglePlay}
              aria-label={`Play ${videoTitle || title} demo`}
              className="absolute inset-0 z-10 flex items-center justify-center bg-black/30 hover:bg-black/20 transition-colors"
            >
              <div className="w-16 h-16 rounded-full bg-white/95 text-black flex items-center justify-center shadow-2xl transform group-hover:scale-110 transition-transform">
                {isLoading ? (
                  <span className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin" />
                ) : (
                  <Play size={24} className="ml-0.5 fill-current" />
                )}
              </div>
            </button>
          )}

          {/* Bottom Controls Bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="absolute inset-x-0 bottom-0 z-20 p-3 bg-gradient-to-t from-black/90 via-black/60 to-transparent opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity space-y-2"
          >
            <div
              onClick={handleSeek}
              className="w-full h-1.5 rounded-full bg-white/20 cursor-pointer overflow-hidden"
            >
              <div
                className="h-full bg-gradient-accent transition-all duration-100"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="flex items-center justify-between text-white">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={isPlaying ? 'Pause video' : 'Play video'}
                  className="p-1.5 rounded-lg hover:bg-white/15"
                >
                  {isPlaying ? <Pause size={15} /> : <Play size={15} />}
                </button>
                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                  className="p-1.5 rounded-lg hover:bg-white/15"
                >
                  {isMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
                </button>
                <button
                  type="button"
                  onClick={handleReplay}
                  aria-label="Replay video"
                  className="p-1.5 rounded-lg hover:bg-white/15"
                >
                  <RotateCcw size={14} />
                </button>
              </div>

              <button
                type="button"
                onClick={handleFullscreen}
                aria-label="Fullscreen video"
                className="p-1.5 rounded-lg hover:bg-white/15"
              >
                <Maximize2 size={14} />
              </button>
            </div>
          </div>
        </>
      ) : (
        <>
          <img
            src={posterUrl}
            alt={title}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/85 via-transparent to-transparent opacity-70" />

          <div className="absolute top-3 left-3 flex flex-wrap items-center gap-2">
            {coverIsIllustrative && (
              <span className="px-2.5 py-1 rounded-full bg-zinc-950/85 border border-white/15 text-[10px] font-mono text-gray-300">
                ILLUSTRATIVE CONCEPT
              </span>
            )}
            {showComingSoon && (
              <span className="px-2.5 py-1 rounded-full bg-zinc-950/85 border border-indigo-500/30 text-[10px] font-mono text-indigo-300 flex items-center gap-1">
                <Film size={11} /> PREVIEW COMING SOON
              </span>
            )}
          </div>
        </>
      )}
    </div>
  );
};

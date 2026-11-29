import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Video } from 'lucide-react';
import { useMediaSupportContent } from '../cms/mediaSupportService';

export default function VideoShowcaseSlider() {
  const { showcaseVideos: videoOptions } = useMediaSupportContent();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const count = Math.max(1, videoOptions.length);
  const safeIndex = currentIndex % count;

  // Switch video gently every 8 seconds when not paused or playing
  useEffect(() => {
    if (isPaused || videoOptions.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % videoOptions.length);
    }, 8000);

    return () => clearInterval(timer);
  }, [isPaused, videoOptions.length]);

  const handlePrev = () => {
    if (videoOptions.length === 0) return;
    setCurrentIndex((prev) => (prev === 0 ? videoOptions.length - 1 : prev - 1));
  };

  const handleNext = () => {
    if (videoOptions.length === 0) return;
    setCurrentIndex((prev) => (prev + 1) % videoOptions.length);
  };

  const activeVideo = videoOptions[safeIndex] || videoOptions[0];
  if (!activeVideo) return null;

  return (
    <div
      className="simple-video-showcase-container"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Left Navigation Arrow */}
      <button
        type="button"
        className="video-side-nav-btn prev-btn"
        onClick={handlePrev}
        aria-label="Previous video"
        title="Previous video"
      >
        <ChevronLeft size={28} />
      </button>

      {/* Center Video Card */}
      <div className="simple-video-cinema-box">
        {activeVideo.type === 'external' && activeVideo.embedUrl ? (
          <iframe
            key={activeVideo.id}
            src={activeVideo.embedUrl}
            title={activeVideo.title}
            className="simple-video-player"
            style={{ border: 0 }}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        ) : (
          <video
            key={activeVideo.id}
            controls
            playsInline
            poster={activeVideo.poster}
            className="simple-video-player"
            onPlay={() => setIsPaused(true)}
            onPause={() => setIsPaused(false)}
          >
            <source src={activeVideo.src} type="video/mp4" />
            Your browser does not support HTML5 video playback.
          </video>
        )}

        {/* Clean Header Overlay */}
        <div className="simple-video-header-overlay">
          <div className="simple-video-badge">
            <Video size={14} />
            <span>{activeVideo.badge}</span>
          </div>
          <span className="simple-video-counter">
            {safeIndex + 1} / {videoOptions.length}
          </span>
        </div>

        {/* Clean Bottom Title Bar */}
        <div className="simple-video-info-bar">
          <h3 className="simple-video-title">{activeVideo.title}</h3>
          <p className="simple-video-desc">{activeVideo.desc}</p>
        </div>
      </div>

      {/* Right Navigation Arrow */}
      <button
        type="button"
        className="video-side-nav-btn next-btn"
        onClick={handleNext}
        aria-label="Next video"
        title="Next video"
      >
        <ChevronRight size={28} />
      </button>
    </div>
  );
}

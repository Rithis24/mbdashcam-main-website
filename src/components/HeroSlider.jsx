import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Play,
  Pause
} from 'lucide-react';

import { useHomePageContent } from '../cms/pageContentService';

export default function HeroSlider({ onOpenOrder, sectionData }) {
  const { sections } = useHomePageContent();
  const heroSection = sectionData || sections.heroSliderSection;
  const slides = heroSection?.slides || [];

  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [progress, setProgress] = useState(0);
  const touchStartXRef = useRef(null);

  const DURATION_MS = ((heroSection?.autoplayInterval || 5.5) * 1000);
  const autoplayEnabled = heroSection?.autoplay !== false;
  const pauseOnHover = heroSection?.pauseOnHover !== false;
  const showArrows = heroSection?.showArrows !== false;
  const showDots = heroSection?.showDots !== false;
  const TICK_MS = 50;
  const STEP = (TICK_MS / DURATION_MS) * 100;

  // Automatic progress timer
  useEffect(() => {
    if (!autoplayEnabled || isPaused || (pauseOnHover && isHovered) || slides.length <= 1) return;

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setCurrentSlide((curr) => (curr + 1) % slides.length);
          return 0;
        }
        return prev + STEP;
      });
    }, TICK_MS);

    return () => clearInterval(timer);
  }, [autoplayEnabled, isPaused, pauseOnHover, isHovered, slides.length, STEP]);

  if (heroSection?.disabled || slides.length === 0) {
    return null;
  }

  const safeSlideIdx = currentSlide % slides.length;

  const goToSlide = (idx) => {
    setProgress(0);
    setCurrentSlide(idx);
  };

  const handlePrev = () => {
    setProgress(0);
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    setProgress(0);
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const togglePlayPause = () => {
    setIsPaused((prev) => !prev);
  };

  // Touch Swipe Support on Mobile
  const handleTouchStart = (e) => {
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (!touchStartXRef.current) return;
    const diff = touchStartXRef.current - e.changedTouches[0].clientX;
    if (diff > 45) {
      handleNext();
    } else if (diff < -45) {
      handlePrev();
    }
    touchStartXRef.current = null;
  };

  const activeSlide = slides[safeSlideIdx];

  return (
    <section
      className="hero-slider-section"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      aria-label="Homepage Hero Banners"
    >
      <div className="hero-backdrop-glow" />

      <div className="container" style={{ position: 'relative', zIndex: 3, width: '100%' }}>
        <div className="hero-slide-container" key={activeSlide.id}>
          <div className="hero-grid-modern">
            {/* Left Content Column */}
            <div className="hero-content-col">
              {/* Eyebrow with Cyan Dash Line */}
              <div className="hero-eyebrow-container">
                <span className="hero-eyebrow-line" />
                <span className="hero-eyebrow-text">{activeSlide.eyebrow}</span>
              </div>

              {/* Two-Tone Headline with Cyan Highlight */}
              <h1 className="hero-headline-modern">
                <span className="hero-text-white">{activeSlide.headlineWhite}</span>
                <br />
                <span className="hero-text-cyan">{activeSlide.headlineHighlight}</span>
              </h1>

              {/* Supporting Subheadline */}
              <p className="hero-supporting-text">{activeSlide.subheadline}</p>

              {/* Pill Action Buttons (Electric Blue + Dark Glass) */}
              <div className="hero-buttons-row">
                <Link to={activeSlide.primaryBtn.link} className="hero-btn-primary-cyan">
                  <span>{activeSlide.primaryBtn.text}</span>
                  <ArrowRight size={16} />
                </Link>

                {activeSlide.secondaryBtn.action === 'quote' || !activeSlide.secondaryBtn.link ? (
                  <button
                    type="button"
                    onClick={() =>
                      onOpenOrder &&
                      onOpenOrder({
                        title: `${activeSlide.headlineWhite} ${activeSlide.headlineHighlight}`,
                        category: activeSlide.badge
                      })
                    }
                    className="hero-btn-secondary-dark"
                  >
                    <span>{activeSlide.secondaryBtn.text}</span>
                    <ArrowUpRight size={16} />
                  </button>
                ) : /^https?:/i.test(activeSlide.secondaryBtn.link) ? (
                  <a href={activeSlide.secondaryBtn.link} target="_blank" rel="noopener noreferrer" className="hero-btn-secondary-dark">
                    <span>{activeSlide.secondaryBtn.text}</span>
                    <ArrowUpRight size={16} />
                  </a>
                ) : (
                  <Link to={activeSlide.secondaryBtn.link} className="hero-btn-secondary-dark">
                    <span>{activeSlide.secondaryBtn.text}</span>
                    <ArrowUpRight size={16} />
                  </Link>
                )}
              </div>

              {/* Trust Badge with Cyan Shield Icon */}
              <div className="hero-trust-badge">
                <div className="hero-trust-icon">
                  <ShieldCheck size={13} color="#38bdf8" />
                </div>
                <span>{activeSlide.trustBadge}</span>
              </div>
            </div>

            {/* Right Media Column: Kinda Square with Small Borders & Pixel-Aligned Controls */}
            <div className="hero-media-wrapper-modern">
              <div className="hero-media-square-box">
                <img
                  key={activeSlide.id}
                  src={activeSlide.image}
                  alt={activeSlide.imageAlt || activeSlide.badge}
                  className="hero-media-square-img"
                  loading="eager"
                />
                {activeSlide.foregroundImage && (
                  <img
                    src={activeSlide.foregroundImage}
                    alt={activeSlide.foregroundImageAlt || activeSlide.badge}
                    className="hero-media-square-img"
                    style={{ position: 'absolute', inset: 0, objectFit: 'contain', padding: '18px', zIndex: 2 }}
                  />
                )}

                {/* Subtle Vignette Overlay */}
                <div className="hero-media-square-vignette" />

                {/* Top-Right Counter Pill */}
                <div className="hero-media-counter-pill">{activeSlide.counter}</div>

                {/* Bottom-Left Glass Status Pill */}
                <div className="hero-media-badge-pill">
                  <span className="hero-badge-dot" />
                  <span>{activeSlide.badge}</span>
                </div>
              </div>

              {/* Bottom Control Bar aligned exactly to the media box */}
              <div className="hero-bottom-bar">
                <span className="hero-platform-tag">INTEGRATED VEHICLE TECHNOLOGY</span>

                <div className="hero-controls-cluster">
                  {showArrows && (
                    <button
                      type="button"
                      onClick={handlePrev}
                      className="hero-nav-arrow"
                      aria-label="Previous slide"
                      title="Previous slide"
                    >
                      <ChevronLeft size={18} />
                    </button>
                  )}

                  {showDots && (
                    <div className="hero-dots-track">
                      {slides.map((s, idx) => {
                        const isActive = safeSlideIdx === idx;
                        return (
                          <button
                            key={s.id}
                            type="button"
                            onClick={() => goToSlide(idx)}
                            className={isActive ? 'hero-dot-item active-pill' : 'hero-dot-item'}
                            aria-label={`Go to slide ${idx + 1}: ${s.badge}`}
                            title={s.badge}
                          >
                            {isActive && (
                              <span
                                className="hero-dot-fill-progress"
                                style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
                              />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {autoplayEnabled && (
                    <button
                      type="button"
                      onClick={togglePlayPause}
                      className="hero-play-pause-btn"
                      aria-label={isPaused ? 'Resume auto-advance' : 'Pause auto-advance'}
                      title={isPaused ? 'Resume auto-advance' : 'Pause auto-advance'}
                    >
                      {isPaused ? (
                        <Play size={13} fill="currentColor" />
                      ) : (
                        <Pause size={13} fill="currentColor" />
                      )}
                    </button>
                  )}

                  {showArrows && (
                    <button
                      type="button"
                      onClick={handleNext}
                      className="hero-nav-arrow next-highlight"
                      aria-label="Next slide"
                      title="Next slide"
                    >
                      <ChevronRight size={18} />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

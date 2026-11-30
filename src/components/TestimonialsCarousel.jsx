import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Star, ChevronLeft, ChevronRight, ShieldCheck, CheckCircle } from 'lucide-react';
import { useSiteContent } from '../cms/siteContentService';
import { DEFAULT_HOME_SECTIONS } from '../cms/pageContentService';

export function getCardsPerView(viewportWidth, totalItems) {
  if (!totalItems || totalItems <= 0) return 1;
  const target = viewportWidth < 640 ? 1 : viewportWidth < 1024 ? 2 : 3;
  return Math.min(target, totalItems);
}

export default function TestimonialsCarousel({ sectionData, testimonials: propTestimonials }) {
  const { testimonials: contextTestimonials } = useSiteContent();
  const rawReviews = Array.isArray(propTestimonials) ? propTestimonials : contextTestimonials || [];
  const reviews = rawReviews.filter((item) => item && item.published !== false && item.content && item.name);

  const section = sectionData || DEFAULT_HOME_SECTIONS.reviewsSection;
  const heading = section?.heading || DEFAULT_HOME_SECTIONS.reviewsSection.heading;
  const eyebrow = section?.eyebrow || DEFAULT_HOME_SECTIONS.reviewsSection.eyebrow;
  const subtitle = section?.subtitle || '';
  const autoplayEnabled = section?.autoplay !== false;
  const intervalMs = Math.min(30, Math.max(2, Number(section?.autoplayInterval) || 5)) * 1000;
  const pauseOnHover = section?.pauseOnHover !== false;
  const showArrows = section?.showArrows !== false;
  const showDots = section?.showDots !== false;

  const [viewportWidth, setViewportWidth] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth : 1280
  );
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const touchStartRef = useRef({ x: 0, y: 0, active: false });

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const handleResize = () => setViewportWidth(window.innerWidth);
    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const mql = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = (e) => setPrefersReducedMotion(Boolean(e.matches));
    setPrefersReducedMotion(Boolean(mql.matches));
    mql.addEventListener('change', handleChange);
    return () => mql.removeEventListener('change', handleChange);
  }, []);

  const cardsPerView = getCardsPerView(viewportWidth, reviews.length);
  const maxIndex = Math.max(0, reviews.length - cardsPerView);
  const safeIndex = Math.min(activeIndex, maxIndex);
  const totalStops = maxIndex + 1;

  useEffect(() => {
    if (activeIndex > maxIndex) {
      setActiveIndex(maxIndex);
    }
  }, [activeIndex, maxIndex]);

  const handlePrev = useCallback(() => {
    if (maxIndex <= 0) return;
    setActiveIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  }, [maxIndex]);

  const handleNext = useCallback(() => {
    if (maxIndex <= 0) return;
    setActiveIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  }, [maxIndex]);

  // Single managed autoplay interval with clean teardown and hover/focus/reduced-motion pause
  useEffect(() => {
    if (!autoplayEnabled || maxIndex <= 0 || isHovered || isFocused || prefersReducedMotion) {
      return undefined;
    }

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, intervalMs);

    return () => clearInterval(timer);
  }, [autoplayEnabled, maxIndex, isHovered, isFocused, prefersReducedMotion, intervalMs]);

  if (section?.disabled || reviews.length === 0) {
    return null;
  }

  const handleKeyDown = (e) => {
    if (maxIndex <= 0) return;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleNext();
    } else if (e.key === 'Home') {
      e.preventDefault();
      setActiveIndex(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      setActiveIndex(maxIndex);
    }
  };

  const handleTouchStart = (e) => {
    if (maxIndex <= 0 || !e.touches?.[0]) return;
    touchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
      active: true
    };
  };

  const handleTouchEnd = (e) => {
    if (!touchStartRef.current.active || !e.changedTouches?.[0]) return;
    const deltaX = touchStartRef.current.x - e.changedTouches[0].clientX;
    const deltaY = touchStartRef.current.y - e.changedTouches[0].clientY;
    touchStartRef.current.active = false;

    if (Math.abs(deltaX) > 40 && Math.abs(deltaX) > Math.abs(deltaY)) {
      if (deltaX > 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
  };

  const hasControls = maxIndex > 0;
  const trackStyle = {
    transform: `translate3d(-${(safeIndex * 100) / cardsPerView}%, 0, 0)`,
    transition: prefersReducedMotion ? 'none' : undefined,
    '--cards-per-view': cardsPerView
  };

  return (
    <section
      className="section reviews-carousel-section"
      aria-label={heading}
    >
      <div className="container">
        <div
          className="reviews-carousel-region"
          role="region"
          aria-roledescription="carousel"
          aria-label={heading}
          tabIndex={0}
          onKeyDown={handleKeyDown}
          onMouseEnter={() => {
            if (pauseOnHover) setIsHovered(true);
          }}
          onMouseLeave={() => {
            if (pauseOnHover) setIsHovered(false);
          }}
          onFocus={() => setIsFocused(true)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) {
              setIsFocused(false);
            }
          }}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className="reviews-carousel-header">
            <div className="reviews-carousel-heading-group">
              {eyebrow && <span className="section-eyebrow">{eyebrow}</span>}
              <h2 className="section-title" style={{ margin: 0 }}>
                {heading}
              </h2>
              {subtitle && (
                <p className="reviews-carousel-subtitle">
                  {subtitle}
                </p>
              )}
            </div>

            {showArrows && hasControls && (
              <div className="reviews-carousel-arrows" aria-label="Customer reviews navigation">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous customer review"
                  className="reviews-carousel-arrow-btn"
                >
                  <ChevronLeft size={18} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next customer review"
                  className="reviews-carousel-arrow-btn"
                >
                  <ChevronRight size={18} aria-hidden="true" />
                </button>
              </div>
            )}
          </div>

          <div
            className="reviews-carousel-viewport"
            aria-live={isHovered || isFocused ? 'polite' : 'off'}
          >
            <div className="reviews-carousel-track" style={trackStyle}>
              {reviews.map((rev, idx) => {
                const subMeta = [rev.role, rev.company].filter(Boolean).join(' • ');
                const categoryTag = rev.category || rev.product || rev.vehiclesEquipped || '';
                const initials = String(rev.name || 'C').trim().charAt(0).toUpperCase();

                return (
                  <div
                    key={rev.id || idx}
                    className="reviews-carousel-slide"
                    style={{ '--cards-per-view': cardsPerView }}
                  >
                    <article className="card reviews-carousel-card">
                      <div className="reviews-card-top">
                        <div className="reviews-card-stars" aria-label={`${rev.rating || 5} out of 5 stars`}>
                          {[...Array(rev.rating || 5)].map((_, starIdx) => (
                            <Star key={starIdx} size={15} fill="#f59e0b" aria-hidden="true" />
                          ))}
                        </div>

                        {categoryTag ? (
                          <span className="badge badge-blue reviews-card-badge">
                            {categoryTag}
                          </span>
                        ) : rev.verified ? (
                          <span className="badge badge-emerald reviews-card-badge">
                            <CheckCircle size={12} aria-hidden="true" />
                            <span>Verified Client</span>
                          </span>
                        ) : null}
                      </div>

                      <blockquote className="reviews-card-quote">
                        “{rev.content}”
                      </blockquote>

                      <div className="reviews-card-footer">
                        <div className="reviews-card-author">
                          {rev.customerImage ? (
                            <img
                              src={rev.customerImage}
                              alt={rev.customerImageAlt || rev.name}
                              loading="lazy"
                              className="reviews-card-avatar"
                            />
                          ) : (
                            <div className="reviews-card-avatar-fallback" aria-hidden="true">
                              {initials}
                            </div>
                          )}
                          <div className="reviews-card-author-meta">
                            <strong className="reviews-card-author-name">{rev.name}</strong>
                            {subMeta && (
                              <span className="reviews-card-author-role">{subMeta}</span>
                            )}
                          </div>
                        </div>

                        <div className="reviews-card-right-meta">
                          {rev.location && (
                            <span className="reviews-card-location">{rev.location}</span>
                          )}
                          {rev.verified && (
                            <span className="reviews-card-verified">
                              <ShieldCheck size={14} aria-hidden="true" />
                              <span>Verified</span>
                            </span>
                          )}
                        </div>
                      </div>
                    </article>
                  </div>
                );
              })}
            </div>
          </div>

          {showDots && hasControls && (
            <div className="reviews-carousel-dots" role="tablist" aria-label="Review slide pagination">
              {[...Array(totalStops)].map((_, idx) => {
                const isActive = safeIndex === idx;
                return (
                  <button
                    key={idx}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Show review slide ${idx + 1} of ${totalStops}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`reviews-carousel-dot ${isActive ? 'active' : ''}`}
                  />
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

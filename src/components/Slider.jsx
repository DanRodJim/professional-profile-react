import { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { ChevronLeftIcon, ChevronRightIcon } from './Icons';
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion';

const AUTOPLAY_MS = 5000;
const SWIPE_THRESHOLD = 50;
// Slider is full width up to 900px (see .slider-container)
const IMAGE_SIZES = '(max-width: 900px) 100vw, 900px';

function Slider({ slides }) {
  const { t } = useTranslation();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef(null);
  const reducedMotion = usePrefersReducedMotion();
  const count = slides.length;

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % count);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + count) % count);

  // Autoplay: the timer restarts whenever the slide changes, so any manual
  // navigation (buttons, dots, keys, swipe) resets the 5s countdown.
  // No autoplay for visitors who prefer reduced motion.
  useEffect(() => {
    if (paused || reducedMotion || count < 2) return;
    const id = setTimeout(() => {
      setCurrentSlide((prev) => (prev + 1) % count);
    }, AUTOPLAY_MS);
    return () => clearTimeout(id);
  }, [currentSlide, paused, reducedMotion, count]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowLeft') {
        setCurrentSlide((prev) => (prev - 1 + count) % count);
      } else if (e.key === 'ArrowRight') {
        setCurrentSlide((prev) => (prev + 1) % count);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [count]);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const delta = touchStartX.current - e.changedTouches[0].clientX;
    touchStartX.current = null;

    if (delta > SWIPE_THRESHOLD) nextSlide();
    else if (delta < -SWIPE_THRESHOLD) prevSlide();
  };

  return (
    <div className="slider-container">
      <div
        className="slider"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {slides.map((slide, index) => (
          <div
            key={slide.image}
            className={`slide ${index === currentSlide ? 'active' : ''}`}
            aria-hidden={index !== currentSlide}
          >
            <img
              src={slide.image}
              srcSet={slide.srcSet}
              sizes={slide.srcSet ? IMAGE_SIZES : undefined}
              alt={t(slide.title)}
              // The first slide is the largest thing on screen: fetch it first
              fetchPriority={index === 0 ? 'high' : undefined}
            />
            <div className="slide-caption">
              <h3>{t(slide.title)}</h3>
              <p>{t(slide.description)}</p>
            </div>
          </div>
        ))}
      </div>

      <button
        className="slider-btn prev"
        onClick={prevSlide}
        aria-label="Previous slide"
      >
        <ChevronLeftIcon />
      </button>
      <button
        className="slider-btn next"
        onClick={nextSlide}
        aria-label="Next slide"
      >
        <ChevronRightIcon />
      </button>

      <div className="slider-dots">
        {slides.map((slide, index) => (
          <button
            key={slide.image}
            type="button"
            className={`dot ${index === currentSlide ? 'active' : ''}`}
            onClick={() => setCurrentSlide(index)}
            aria-label={t(slide.title)}
            aria-current={index === currentSlide}
          />
        ))}
      </div>
    </div>
  );
}

export default Slider;

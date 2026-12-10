import React, { useState, useRef, useCallback, useEffect } from 'react';

interface BeforeAfterSliderProps {
  before: string;
  after: string;
  beforeAlt?: string;
  afterAlt?: string;
  loading?: 'lazy' | 'eager';
  fetchpriority?: 'high' | 'low' | 'auto';
  aspectRatio?: string;
  roundedClassName?: string;
}

const ImagePlaceholder: React.FC<{ text: string }> = ({ text }) => (
  <div className="absolute inset-0 w-full h-full bg-slate-200 flex flex-col items-center justify-center text-brand-slate-gray p-4 text-center">
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 sm:h-12 sm:w-12 text-slate-400 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
    <p className="text-sm font-semibold">Image Unavailable</p>
    <p className="text-xs text-slate-500">{text} image failed to load.</p>
  </div>
);

const FALLBACK_IMAGE_MAP: Record<string, string> = {
  '/images/canyonclub-before.jpg': 'https://i.ibb.co/XrHdr9ZQ/canyonclub-before.jpg',
  '/images/canyonclub-after.jpg': 'https://i.ibb.co/ks5NHd75/canyonclub-after.jpg',
  '/images/f1.jpg': 'https://i.postimg.cc/yxn2B8mg/f1.jpg',
  '/images/f2.jpg': 'https://i.postimg.cc/Wp7B0XQC/f2.jpg',
  '/images/brick-before.jpg': 'https://i.ibb.co/nND7yd90/brick-before.jpg',
  '/images/brick-after.jpg': 'https://i.ibb.co/8gKKpn14/brick-after.jpg',
  '/images/h1.jpg': 'https://i.postimg.cc/rFMtPFZh/h1.jpg',
  '/images/h2.jpg': 'https://i.postimg.cc/YCSLtDHB/h2.jpg',
  '/images/j2.jpg': 'https://i.postimg.cc/Wp7B0XQC/f2.jpg',
  '/images/gp-social.png': 'https://i.ibb.co/rGDFR2QD/gp-social.png',
};

const BeforeAfterSlider: React.FC<BeforeAfterSliderProps> = ({
  before,
  after,
  beforeAlt = 'Before restoration',
  afterAlt = 'After restoration',
  loading = 'lazy',
  fetchpriority = 'auto',
  aspectRatio = 'aspect-[4/3]',
  roundedClassName = 'rounded-xl',
}) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  const [currentBefore, setCurrentBefore] = useState(before);
  const [currentAfter, setCurrentAfter] = useState(after);
  const [beforeTriedFallback, setBeforeTriedFallback] = useState(false);
  const [afterTriedFallback, setAfterTriedFallback] = useState(false);

  const [beforeError, setBeforeError] = useState(false);
  const [afterError, setAfterError] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const handleRef = useRef<HTMLDivElement>(null);
  const touchGestureRef = useRef<{
    active: boolean;
    startX: number;
    startY: number;
    lockedHorizontal: boolean;
    startedOnHandle: boolean;
  }>({
    active: false,
    startX: 0,
    startY: 0,
    lockedHorizontal: false,
    startedOnHandle: false,
  });

  useEffect(() => {
    setCurrentBefore(before);
    setCurrentAfter(after);
    setBeforeTriedFallback(false);
    setAfterTriedFallback(false);
    setBeforeError(false);
    setAfterError(false);
  }, [before, after]);

  const handleBeforeError = () => {
    const fallback = FALLBACK_IMAGE_MAP[currentBefore];
    if (fallback && !beforeTriedFallback) {
      setBeforeTriedFallback(true);
      setCurrentBefore(fallback);
    } else {
      setBeforeError(true);
    }
  };

  const handleAfterError = () => {
    const fallback = FALLBACK_IMAGE_MAP[currentAfter];
    if (fallback && !afterTriedFallback) {
      setAfterTriedFallback(true);
      setCurrentAfter(fallback);
    } else {
      setAfterError(true);
    }
  };

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = Math.max(0, Math.min((x / rect.width) * 100, 100));
    setSliderPosition(percent);
  }, []);

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
    handleRef.current?.focus();
  }, []);

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    e.stopPropagation();
    if (e.touches.length > 0) {
      touchGestureRef.current = {
        active: true,
        startX: e.touches[0].clientX,
        startY: e.touches[0].clientY,
        lockedHorizontal: true,
        startedOnHandle: true,
      };
      setIsDragging(true);
      handleRef.current?.focus();
    }
  }, []);

  const handleContainerMouseDown = useCallback((e: React.MouseEvent) => {
    if (e.button !== 0) return;
    e.preventDefault();
    handleMove(e.clientX);
    setIsDragging(true);
    handleRef.current?.focus();
  }, [handleMove]);

  const handleContainerTouchStart = useCallback((e: React.TouchEvent) => {
    if (e.touches.length > 0) {
      // Wait for horizontal swipe intent before hijacking vertical page scrolling
      touchGestureRef.current = {
        active: true,
        startX: e.touches[0].clientX,
        startY: e.touches[0].clientY,
        lockedHorizontal: false,
        startedOnHandle: false,
      };
    }
  }, []);

  useEffect(() => {
    const handleMouseUp = () => setIsDragging(false);

    const handleTouchEnd = () => {
      touchGestureRef.current.active = false;
      touchGestureRef.current.lockedHorizontal = false;
      touchGestureRef.current.startedOnHandle = false;
      setIsDragging(false);
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (isDragging) handleMove(e.clientX);
    };

    const handleTouchMove = (e: TouchEvent) => {
      const gesture = touchGestureRef.current;
      if (!gesture.active || e.touches.length === 0) return;

      const touch = e.touches[0];
      if (!gesture.lockedHorizontal) {
        const dx = Math.abs(touch.clientX - gesture.startX);
        const dy = Math.abs(touch.clientY - gesture.startY);

        if (dy > dx && dy > 6) {
          // User is scrolling vertically; release slider gesture
          gesture.active = false;
          return;
        }
        if (dx > dy && dx > 6) {
          gesture.lockedHorizontal = true;
          setIsDragging(true);
        }
      }

      if (gesture.lockedHorizontal) {
        if (e.cancelable) e.preventDefault();
        handleMove(touch.clientX);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('touchmove', handleTouchMove, { passive: false });
    window.addEventListener('touchend', handleTouchEnd);
    window.addEventListener('touchcancel', handleTouchEnd);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
      window.removeEventListener('touchcancel', handleTouchEnd);
    };
  }, [isDragging, handleMove]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') {
      setSliderPosition(pos => Math.max(0, pos - 2));
    } else if (e.key === 'ArrowRight') {
      setSliderPosition(pos => Math.min(100, pos + 2));
    }
  }, []);

  return (
    <div
      ref={containerRef}
      onMouseDown={handleContainerMouseDown}
      onTouchStart={handleContainerTouchStart}
      className={`relative w-full ${aspectRatio} select-none overflow-hidden ${roundedClassName} group bg-slate-100 cursor-ew-resize touch-pan-y`}
      role="slider"
      aria-valuenow={Math.round(sliderPosition)}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label="Before and after image comparison slider"
    >
      {/* Before Image */}
      {beforeError ? (
        <ImagePlaceholder text="Before" />
      ) : (
        <img
          src={currentBefore}
          alt={beforeAlt}
          className="absolute inset-0 w-full h-full object-cover"
          draggable="false"
          loading={loading}
          decoding="async"
          fetchPriority={fetchpriority}
          referrerPolicy="no-referrer"
          width="800"
          height="600"
          onError={handleBeforeError}
        />
      )}

      {/* After Image */}
      <div
        className="absolute inset-0 w-full h-full overflow-hidden"
        style={{ clipPath: `inset(0 0 0 ${sliderPosition}%)` }}
      >
        {afterError ? (
          <ImagePlaceholder text="After" />
        ) : (
          <img
            src={currentAfter}
            alt={afterAlt}
            className="absolute inset-0 w-full h-full object-cover"
            draggable="false"
            loading={loading}
            decoding="async"
            fetchPriority={fetchpriority}
            referrerPolicy="no-referrer"
            width="800"
            height="600"
            onError={handleAfterError}
          />
        )}
      </div>

      {/* Controls */}
      {!beforeError && !afterError && (
        <>
          <div
            ref={handleRef}
            className={`absolute top-0 bottom-0 w-[2px] cursor-ew-resize transition-colors duration-200 outline-none ${
              isDragging ? 'bg-brand-gold-light' : 'bg-white/90 group-hover:bg-brand-gold-light'
            }`}
            style={{ left: `calc(${sliderPosition}% - 1px)` }}
            onMouseDown={handleMouseDown}
            onTouchStart={handleTouchStart}
            onKeyDown={handleKeyDown}
            tabIndex={0}
            role="presentation"
          >
            {/* Expanded transparent touch target around grabber for mobile & tablet thumbs */}
            <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 p-3 touch-none">
              <div
                className={`bg-white rounded-full h-9 w-9 flex items-center justify-center shadow-lg border transition-all duration-200 ${
                  isDragging ? 'border-brand-gold scale-110' : 'border-slate-200 group-hover:border-brand-gold'
                }`}
              >
                <svg
                  className="w-4 h-4 text-brand-oxford-blue"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.25" d="M9 7l-5 5 5 5M15 7l5 5-5 5" />
                </svg>
              </div>
            </div>
          </div>

          <div
            aria-hidden="true"
            className={`absolute top-3 left-3 bg-brand-oxford-blue/85 text-white text-[10px] sm:text-[11px] font-display font-semibold uppercase tracking-wider px-2.5 py-1 rounded-md backdrop-blur-sm pointer-events-none transition-opacity duration-200 border border-white/10 ${
              isDragging ? 'opacity-0' : 'opacity-100'
            }`}
          >
            Before
          </div>
          <div
            aria-hidden="true"
            className={`absolute top-3 right-3 bg-brand-oxford-blue/85 text-white text-[10px] sm:text-[11px] font-display font-semibold uppercase tracking-wider px-2.5 py-1 rounded-md backdrop-blur-sm pointer-events-none transition-opacity duration-200 border border-white/10 ${
              isDragging ? 'opacity-0' : 'opacity-100'
            }`}
          >
            After
          </div>
        </>
      )}
    </div>
  );
};

export default BeforeAfterSlider;
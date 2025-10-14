import { useState, useEffect, useRef } from 'react';

// Custom hook for lazy loading with Intersection Observer
export const useLazyLoading = (options = {}) => {
  const [isInView, setIsInView] = useState(false);
  const [hasLoaded, setHasLoaded] = useState(false);
  const elementRef = useRef(null);

  const {
    threshold = 0.1,
    rootMargin = '50px',
    triggerOnce = true
  } = options;

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          if (triggerOnce) {
            observer.disconnect();
          }
        }
      },
      {
        threshold,
        rootMargin
      }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, [threshold, rootMargin, triggerOnce]);

  const markAsLoaded = () => {
    setHasLoaded(true);
  };

  return {
    elementRef,
    isInView,
    hasLoaded,
    markAsLoaded
  };
};

// Hook for progressive image loading
export const useProgressiveImage = (src) => {
  const [imageSrc, setImageSrc] = useState(null);
  const [imageRef, inView] = useLazyLoading();

  useEffect(() => {
    if (inView && src) {
      const img = new Image();
      img.onload = () => {
        setImageSrc(src);
      };
      img.src = src;
    }
  }, [inView, src]);

  return [imageSrc, imageRef];
};

// Hook for lazy video loading
export const useLazyVideo = (src) => {
  const [shouldLoad, setShouldLoad] = useState(false);
  const [videoRef, inView] = useLazyLoading();

  useEffect(() => {
    if (inView && src) {
      setShouldLoad(true);
    }
  }, [inView, src]);

  return [shouldLoad, videoRef];
};

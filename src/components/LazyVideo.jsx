import React, { useState, useRef, useEffect } from 'react';
import './LazyVideo.css';

const LazyVideo = ({ 
  src, 
  poster, 
  className = '', 
  autoplay = true,
  muted = true,
  loop = true,
  controls = true,
  preload = 'metadata'
}) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [hasError, setHasError] = useState(false);
  const videoRef = useRef(null);
  const containerRef = useRef(null);

  // Intersection Observer for lazy loading
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.1,
        rootMargin: '50px'
      }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleVideoLoad = () => {
    setIsLoaded(true);
  };

  const handleVideoError = () => {
    setHasError(true);
  };

  const handlePlay = () => {
    if (videoRef.current) {
      videoRef.current.play();
    }
  };

  return (
    <div 
      ref={containerRef}
      className={`lazy-video-container ${className}`}
    >
      {!isInView ? (
        // Placeholder while not in view
        <div className="video-placeholder">
          <div className="placeholder-content">
            <div className="play-button" onClick={handlePlay}>
              <span className="play-icon">▶</span>
            </div>
            <div className="loading-text">Loading video...</div>
          </div>
          {poster && (
            <img 
              src={poster} 
              alt="Video poster" 
              className="poster-image"
            />
          )}
        </div>
      ) : (
        // Video element when in view
        <div className="video-wrapper">
          <video
            ref={videoRef}
            src={src}
            className={`lazy-video ${isLoaded ? 'loaded' : 'loading'}`}
            poster={poster}
            autoPlay={autoplay}
            muted={muted}
            loop={loop}
            controls={controls}
            preload={preload}
            onLoadedData={handleVideoLoad}
            onError={handleVideoError}
            playsInline
          >
            Your browser does not support the video tag.
          </video>
          
          {!isLoaded && !hasError && (
            <div className="video-loading">
              <div className="loading-spinner"></div>
              <div className="loading-text">Loading video...</div>
            </div>
          )}
          
          {hasError && (
            <div className="video-error">
              <div className="error-icon">⚠️</div>
              <div className="error-text">Failed to load video</div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default LazyVideo;

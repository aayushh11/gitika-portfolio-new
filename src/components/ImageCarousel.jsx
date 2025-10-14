import React, { useState } from 'react';
import OptimizedImage from './OptimizedImage';
import LazyVideo from './LazyVideo';
import './ImageCarousel.css';

const ImageCarousel = ({ images, videos = [], projectTitle }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  
  // Function to check if a file is a video based on extension
  const isVideo = (filePath) => {
    const videoExtensions = ['.mp4', '.mov', '.avi', '.webm', '.ogg', '.mkv'];
    return videoExtensions.some(ext => filePath.toLowerCase().endsWith(ext));
  };

  // Automatically prioritize videos first, then images
  const allMedia = [...videos, ...images];

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === allMedia.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? allMedia.length - 1 : prevIndex - 1
    );
  };

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  if (!allMedia || allMedia.length === 0) {
    return null;
  }

  return (
    <div className="image-carousel">
      <div className="carousel-container">
        <div className="carousel-main">
          <div className="carousel-image-container">
            {isVideo(allMedia[currentIndex]) ? (
              <LazyVideo 
                src={allMedia[currentIndex]}
                className="carousel-video"
                autoplay={currentIndex === 0}
                muted={true}
                loop={true}
                controls={true}
                preload="metadata"
              />
            ) : (
              <OptimizedImage 
                src={allMedia[currentIndex]} 
                alt={`${projectTitle} - Media ${currentIndex + 1}`}
                className="carousel-image"
                priority={currentIndex === 0}
                lazy={false}
              />
            )}
          </div>

          {allMedia.length > 1 && (
            <>
              <button 
                className="carousel-btn carousel-btn-prev" 
                onClick={prevSlide}
                aria-label="Previous image"
              >
                ‹
              </button>
              <button 
                className="carousel-btn carousel-btn-next" 
                onClick={nextSlide}
                aria-label="Next image"
              >
                ›
              </button>
            </>
          )}
        </div>

        {allMedia.length > 1 && (
          <div className="carousel-dots">
            {allMedia.map((_, index) => (
              <button
                key={index}
                className={`carousel-dot ${index === currentIndex ? 'active' : ''}`}
                onClick={() => goToSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        )}

        {allMedia.length > 1 && (
          <div className="carousel-counter">
            {currentIndex + 1} / {allMedia.length}
          </div>
        )}
      </div>
    </div>
  );
};

export default ImageCarousel;

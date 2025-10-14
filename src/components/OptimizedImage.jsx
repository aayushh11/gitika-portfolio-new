import React, { useState } from 'react';
import './OptimizedImage.css';

const OptimizedImage = ({ 
  src, 
  alt, 
  className = '', 
  sizes = ['thumbnail', 'medium', 'large'],
  priority = false,
  lazy = true
}) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  // Extract filename without extension
  const getBaseName = (path) => {
    const fileName = path.split('/').pop();
    return fileName.replace(/\.[^/.]+$/, '');
  };

  // Get optimized image path
  const getOptimizedPath = (size, format) => {
    const baseName = getBaseName(src);
    return `/optimized/images/${format}/${baseName}_${size}.${format}`;
  };

  // Generate srcset for responsive images
  const generateSrcSet = (format) => {
    return sizes.map(size => {
      const path = getOptimizedPath(size, format);
      const width = size === 'thumbnail' ? '300w' : 
                   size === 'medium' ? '800w' : '1200w';
      return `${path} ${width}`;
    }).join(', ');
  };

  // Get sizes attribute for responsive images
  const getSizes = () => {
    return '(max-width: 480px) 300px, (max-width: 768px) 800px, 1200px';
  };

  const handleImageLoad = () => {
    setImageLoaded(true);
  };

  const handleImageError = () => {
    setImageError(true);
  };

  // Fallback to original image if optimized versions fail
  if (imageError) {
    return (
      <img 
        src={src} 
        alt={alt} 
        className={`optimized-image fallback ${className}`}
        onLoad={handleImageLoad}
      />
    );
  }

  return (
    <div className={`optimized-image-container ${className}`}>
      {/* WebP version (modern browsers) */}
      <picture>
        <source
          srcSet={generateSrcSet('webp')}
          sizes={getSizes()}
          type="image/webp"
        />
        
        {/* JPG fallback (older browsers) */}
        <source
          srcSet={generateSrcSet('jpg')}
          sizes={getSizes()}
          type="image/jpeg"
        />
        
        {/* Fallback img element */}
        <img
          src={getOptimizedPath('medium', 'jpg')}
          srcSet={generateSrcSet('jpg')}
          sizes={getSizes()}
          alt={alt}
          className={`optimized-image ${imageLoaded ? 'loaded' : 'loading'}`}
          loading={lazy ? 'lazy' : 'eager'}
          decoding="async"
          onLoad={handleImageLoad}
          onError={handleImageError}
        />
      </picture>
      
      {/* Loading placeholder */}
      {!imageLoaded && !imageError && (
        <div className="image-placeholder">
          <div className="loading-spinner"></div>
        </div>
      )}
    </div>
  );
};

export default OptimizedImage;

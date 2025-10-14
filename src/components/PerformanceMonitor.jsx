import React, { useEffect, useState } from 'react';

const PerformanceMonitor = () => {
  const [metrics, setMetrics] = useState({});

  useEffect(() => {
    // Only run in development
    if (process.env.NODE_ENV !== 'development') {
      return;
    }

    const measurePerformance = () => {
      // Get performance metrics
      const navigation = performance.getEntriesByType('navigation')[0];
      const paint = performance.getEntriesByType('paint');
      
      const newMetrics = {
        // Page load metrics
        domContentLoaded: navigation.domContentLoadedEventEnd - navigation.domContentLoadedEventStart,
        loadComplete: navigation.loadEventEnd - navigation.loadEventStart,
        totalLoadTime: navigation.loadEventEnd - navigation.fetchStart,
        
        // Paint metrics
        firstPaint: paint.find(entry => entry.name === 'first-paint')?.startTime || 0,
        firstContentfulPaint: paint.find(entry => entry.name === 'first-contentful-paint')?.startTime || 0,
        
        // Resource metrics
        totalResources: performance.getEntriesByType('resource').length,
        totalResourceSize: performance.getEntriesByType('resource')
          .reduce((total, resource) => total + (resource.transferSize || 0), 0)
      };

      setMetrics(newMetrics);
    };

    // Measure after page load
    if (document.readyState === 'complete') {
      measurePerformance();
    } else {
      window.addEventListener('load', measurePerformance);
    }

    return () => {
      window.removeEventListener('load', measurePerformance);
    };
  }, []);

  // Only show in development
  if (process.env.NODE_ENV !== 'development') {
    return null;
  }

  return (
    <div style={{
      position: 'fixed',
      top: '10px',
      right: '10px',
      background: 'rgba(0, 0, 0, 0.8)',
      color: 'white',
      padding: '10px',
      borderRadius: '5px',
      fontSize: '12px',
      fontFamily: 'monospace',
      zIndex: 9999,
      maxWidth: '300px'
    }}>
      <h4 style={{ margin: '0 0 10px 0', color: '#4CAF50' }}>Performance Metrics</h4>
      
      <div style={{ marginBottom: '5px' }}>
        <strong>Total Load Time:</strong> {metrics.totalLoadTime?.toFixed(0)}ms
      </div>
      
      <div style={{ marginBottom: '5px' }}>
        <strong>DOM Ready:</strong> {metrics.domContentLoaded?.toFixed(0)}ms
      </div>
      
      <div style={{ marginBottom: '5px' }}>
        <strong>First Paint:</strong> {metrics.firstPaint?.toFixed(0)}ms
      </div>
      
      <div style={{ marginBottom: '5px' }}>
        <strong>First Contentful Paint:</strong> {metrics.firstContentfulPaint?.toFixed(0)}ms
      </div>
      
      <div style={{ marginBottom: '5px' }}>
        <strong>Resources:</strong> {metrics.totalResources} files
      </div>
      
      <div style={{ marginBottom: '5px' }}>
        <strong>Total Size:</strong> {(metrics.totalResourceSize / 1024 / 1024).toFixed(2)}MB
      </div>
      
      <div style={{ 
        marginTop: '10px', 
        padding: '5px', 
        background: metrics.totalLoadTime < 3000 ? '#4CAF50' : metrics.totalLoadTime < 5000 ? '#FF9800' : '#F44336',
        borderRadius: '3px',
        textAlign: 'center'
      }}>
        {metrics.totalLoadTime < 3000 ? '🚀 Excellent' : 
         metrics.totalLoadTime < 5000 ? '⚡ Good' : '🐌 Needs Optimization'}
      </div>
    </div>
  );
};

export default PerformanceMonitor;

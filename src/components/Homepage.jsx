import React from 'react';
import './Homepage.css';

const Homepage = () => {
  return (
    <div className="homepage">
      {/* Frame 1 - Main Hero Section */}
      <section className="frame frame-1">
        <div className="frame-content">
          {/* Central Headline */}
          <div className="central-headline">
            <h1 className="main-headline">
              <span className="first-name">GITIKA</span>
              <span className="last-name">ROHRA</span>
            </h1>
            <p className="main-caption">Crafting iconic brand narratives.</p>
            <a href="/portfolio" className="view-work-btn">
              View My Work
            </a>
          </div>
        </div>
      </section>

      {/* Frame 2 - Cartier Inspired Quote */}
      <section className="frame frame-2">
        <div className="frame-content">
          {/* Left Side - Image */}
          <div className="quote-image">
            <img src="/home page 3.jpg" alt="Luxury inspiration" />
          </div>
          
          {/* Right Side - Quote Text */}
          <div className="quote-content">
            <div className="quote-text">
              <p className="quote-main">
                Inspired by Cartier's philosophy,
              </p>
              <p className="quote-highlight">
                "Never Imitate,<br />
                Always Innovate"
              </p>
              <p className="quote-description">
                I believe in pushing the boundaries of luxury while preserving its timeless essence.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Frame 3 - What I Do Section */}
      <section className="frame home-frame-3">
        <div className="frame-content">
          {/* Left Side Element */}
          <div className="side-element left-element">
            <div className="side-image">
              <img src="/homepage_3_2.jpg" alt="Fashion inspiration" />
            </div>
            <div className="side-text">
              <span className="accent-text">CREATIVE</span>
            </div>
          </div>

          {/* Center Content */}
          <div className="center-content">
            <div className="highlight-section">
              <h2 className="highlight-title">What I Do</h2>
              <p className="highlight-text">
                I translate culture, emotion, and heritage into strategic creative work.
              </p>
            </div>
            
            <div className="content-section">
              <p className="content-text">
                With a foundation in luxury brand management and a point of view 
                shaped by narrative, memory, and materiality, I specialize in building 
                stories that feel — and stay — unforgettable. I work where 
                imagination meets business. Let's create something rare.
              </p>
              <a href="/contact" className="contact-me-btn">
                Contact Me
              </a>
            </div>
          </div>

          {/* Right Side Element */}
          <div className="side-element right-element">
            <div className="side-text">
              <span className="accent-text">STRATEGY</span>
            </div>
            <div className="side-image">
              <img src="/homepage_3_1.jpg" alt="Brand strategy" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Homepage;

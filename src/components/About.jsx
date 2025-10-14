import React from 'react';
import './About.css';

const About = () => {
  return (
    <div className="about-page">
      {/* Frame 1 - Main About Section */}
      <section className="frame frame-1">
        <div className="frame-content">
          {/* Centered Quote */}
          <div className="centered-quote">
            <p className="main-quote">
              I believe luxury is more than a product. It's a point
              of view. A feeling. A trace. And when done right,
              it leaves a lasting imprint.
            </p>
          </div>

          {/* 6 Services Boxes */}
          <div className="services-grid">
            <div className="service-box">
              <div className="service-number">01</div>
              <div className="service-title">Branding Strategy and positioning</div>
            </div>
            <div className="service-box">
              <div className="service-number">02</div>
              <div className="service-title">Visual Storytelling and Narrative development</div>
            </div>
            <div className="service-box">
              <div className="service-number">03</div>
              <div className="service-title">Luxury Market research and consumer insights</div>
            </div>
            <div className="service-box">
              <div className="service-number">04</div>
              <div className="service-title">Creative campaigns and editorials</div>
            </div>
            <div className="service-box">
              <div className="service-number">05</div>
              <div className="service-title">Supply chain and global distributions</div>
            </div>
            <div className="service-box">
              <div className="service-number">06</div>
              <div className="service-title">Strategy and analytical business planning</div>
            </div>
          </div>
        </div>
      </section>

      {/* Frame 2 - My Story Section */}
      <section className="frame frame-2">
        <div className="frame-content">
          {/* Left Side - Image */}
          <div className="story-image">
            <img src="/my_story_picture.jpeg" alt="Gitika's story" />
          </div>
          
          {/* Right Side - Story Content */}
          <div className="story-content">
            <div className="story-text">
              <h2 className="story-heading">My Story</h2>
              <p className="story-paragraph">
                My path began in Gandhinagar at the National Institute of Fashion Technology and matured in 
                the studios of SCAD, where I earned a Master's in Luxury and Brand Management. I've worked with 
                iconic brands like Aditya Birla Fashion and Retail, Allen Solly, Jade Blue, Siddhesh Chauhan, and 
                more. At SCAD, I have crafted iconic narratives, created the perfect supply chains, and given the 
                sharpest pitches for the likes of brands like Hermès and Ralph Lauren. Through opportunities like 
                SCADpro and through my deep interest in the intersection between luxury creativity and business, 
                I've deeply studied the nuances of luxury brands, exploring how legacy can be reimagined for the 
                future of luxury.
              </p>
              <p className="story-paragraph">
                From primary research and brand strategy to immersive creative direction, my work sits between 
                the analytical and the emotional, always grounded in human connection.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Frame 3 - What Sets Me Apart Section */}
      <section className="frame frame-3">
        <div className="frame-content">
          {/* Left Side - Rotated Heading */}
          <div className="rotated-heading">
            <h2 className="vertical-text">What Sets Me Apart</h2>
          </div>
          
          {/* Center - Images Section */}
          <div className="apart-images">
            <div className="apart-image left-image">
              <img src="/about me 3.jpg" alt="Professional insight" />
            </div>
            <div className="apart-image right-image">
              <img src="/about me 3.1.jpg" alt="Creative perspective" />
            </div>
          </div>
          
          {/* Right Side - Points Section */}
          <div className="apart-points">
            <h3 className="points-header">The Value I Add</h3>
            <div className="points-list">
              <div className="point-item">
                <div className="point-number">01</div>
                <div className="point-content">
                  <div className="point-title">Insight Meets Imagination</div>
                  <div className="point-description">A balance of strategic clarity and creative thinking. I ask better questions and design unforgettable answers.</div>
                </div>
              </div>
              
              <div className="point-item">
                <div className="point-number">02</div>
                <div className="point-content">
                  <div className="point-title">Global Perspective, Local Sensitivity</div>
                  <div className="point-description">I bring cross-cultural fluency and luxury literacy across heritage markets and emerging regions.</div>
                </div>
              </div>
              
              <div className="point-item">
                <div className="point-number">03</div>
                <div className="point-content">
                  <div className="point-title">Visual + Verbal Fluency</div>
                  <div className="point-description">My skills span visual storytelling, consumer research, copywriting, and campaign development, crafting brands people feel.</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;

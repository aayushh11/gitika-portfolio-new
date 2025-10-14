import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import projectsData from '../data/projects.json';
import './Portfolio.css';

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const portfolioItems = [
    {
      id: "alexa-help-dad",
      title: "Alexa, Help Dad | Creative Direction & Strategy",
      category: "marketing",
      image: "/coverPictures/alexa.png",
      description: "A 360° CSR campaign designed to spotlight single fatherhood using humor and relatability.",
      hasDetail: true
    },
    {
      id: "miu-miu-athleisure",
      title: "Miu Miu | Athleisure Wear Launch Campaign",
      category: "marketing",
      image: "/coverPictures/miu_miu.jpeg",
      description: "Strategic 360° campaign introducing Miu Miu's athleisure line, merging runway attitude with performance utility.",
      hasDetail: true
    },
    {
      id: "lv-murakami-beauty",
      title: "Louis Vuitton x Takashi Murakami | Beauty Advent Calendar",
      category: "marketing",
      image: "/coverPictures/murakami.jpeg",
      description: "Limited-edition Valentine's Day Advent Calendar launch strategy for the Asian subcontinent market.",
      hasDetail: true
    },
    {
      id: "bloniverse-popup",
      title: "BloniVerse | Pop-Up & App Design | New York",
      category: "marketing",
      image: "/coverPictures/bloni.png",
      description: "Immersive New York pop-up experience and companion app for avant-garde luxury brand's U.S. debut.",
      hasDetail: true
    },
    {
      id: "hermes-future-explorations",
      title: "SCADpro x Eyes on Talents x Hermès | Future Explorations",
      category: "marketing",
      image: "/coverPictures/scad_pro.jpeg",
      description: "Proposed 2026 theme for Hermès exploring future directions in luxury marketing and product development.",
      hasDetail: true
    },
    {
      id: "yohji-yamamoto-rebranding",
      title: "Yohji Yamamoto | Rebranding",
      category: "branding",
      image: "/coverPictures/yamamoto.jpeg",
      description: "Brand reimagination through Hybrid sub-label to reconnect with Gen Z while honoring avant-garde DNA.",
      hasDetail: true
    },
    {
      id: "aditya-birla-sourcing",
      title: "Aditya Birla Fashion | Global Sourcing Strategy",
      category: "branding",
      image: "/coverPictures/aditya_birla.jpeg",
      description: "Supply chain decentralization strategy reducing China dependency for ₹350 crores handbag sourcing.",
      hasDetail: true
    },
    {
      id: "ralph-lauren-thesis",
      title: "Ralph Lauren Purple Label | Strategic Elevation",
      category: "branding",
      image: "/coverPictures/ralph_lauren.jpeg",
      description: "Academic thesis exploring luxury positioning strategy for Purple Label brand architecture.",
      hasDetail: true
    },
    {
      id: "marine-serre-swimwear",
      title: "Marine Serre | Sustainable Swimwear Supply Chain",
      category: "branding",
      image: "/coverPictures/marine_serre.png",
      description: "Sustainable supply chain strategy for luxury swimwear line in $32B market.",
      hasDetail: true
    },
    {
      id: "jade-blue-production",
      title: "Jade Blue | Production Planning & Efficiency",
      category: "branding",
      image: "/coverPictures/jade_blue.png",
      description: "Apparel production workflow optimization achieving 12.5% efficiency improvement.",
      hasDetail: true
    },
    // New Fashion projects
    {
      id: "nishedh-costume-film",
      title: "NISHEDH | Costume Collection & Fashion Film",
      category: "fashion",
      image: "/coverPictures/nished.jpeg",
      description: "A four-look costume collection and fashion film raising awareness about bipolar disorder.",
      hasDetail: true
    },
    {
      id: "range-sustainable-denim",
      title: "Range | Block Printing x Denim",
      category: "fashion",
      image: "/coverPictures/range.jpeg",
      description: "A five-look sustainable collection elevating Indian block printing with denim.",
      hasDetail: true
    }
  ];

  const categories = [
    { id: 'all', name: 'All Projects' },
    { id: 'marketing', name: 'Marketing' },
    { id: 'branding', name: 'Branding' },
    { id: 'fashion', name: 'Fashion' }
  ];

  const filteredItems = activeFilter === 'all' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === activeFilter);

  return (
    <div className="portfolio-page">
      <div className="container">
        <div className="portfolio-hero">
          <h1>My Work</h1>
          <p className="portfolio-subtitle">
            A collection of projects that showcase my approach to luxury brand strategy, 
            storytelling, and creative innovation.
          </p>
        </div>

        <div className="portfolio-filters">
          {categories.map(category => (
            <button
              key={category.id}
              className={`filter-btn ${activeFilter === category.id ? 'active' : ''}`}
              onClick={() => setActiveFilter(category.id)}
            >
              {category.name}
            </button>
          ))}
        </div>

        <div className="portfolio-grid">
          {filteredItems.map(item => (
            <div key={item.id} className="portfolio-item">
              <div className="portfolio-image">
                <img src={item.image} alt={item.title} />
                <div className="portfolio-overlay">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  {item.hasDetail ? (
                    <Link to={`/portfolio/${item.id}`} className="view-project-btn">
                      View Project
                    </Link>
                  ) : (
                    <button className="view-project-btn disabled">
                      Coming Soon
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="portfolio-cta">
          <h2>Ready to Create Something Amazing?</h2>
          <p>
            Let's work together to build a brand story that resonates with your audience 
            and drives meaningful results.
          </p>
          <a href="/contact" className="btn btn-primary">lets Connect</a>
        </div>
      </div>
    </div>
  );
};

export default Portfolio;

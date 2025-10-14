import React from 'react';
import { useParams, Link } from 'react-router-dom';
import projectsData from '../data/projects.json';
import ImageCarousel from './ImageCarousel';
import './ProjectDetail.css';

const ProjectDetail = () => {
  const { projectId } = useParams();
  const project = projectsData.projects.find(p => p.id === projectId);

  if (!project) {
    return (
      <div className="project-not-found">
        <div className="container">
          <h1>Project Not Found</h1>
          <p>The project you're looking for doesn't exist.</p>
          <Link to="/portfolio" className="back-btn">
            Back to Projects
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="project-detail">
      <div className="container">
        {/* Back Navigation */}
        <div className="back-navigation">
          <Link to="/portfolio" className="back-link">
            ← Back to Projects
          </Link>
        </div>

        {/* Project Header */}
        <header className="project-header">
          <h1 className="project-title">{project.title}</h1>
        </header>

        {/* Project Media Carousel */}
        <div className="project-media">
          <ImageCarousel 
            images={project.images} 
            videos={project.videos}
            projectTitle={project.title}
          />
        </div>

        {/* Project Meta Information */}
        <div className="project-meta-section">
          <div className="project-meta">
            <div className="meta-grid">
              <div className="meta-item">
                <span className="meta-label">Brand</span>
                <span className="meta-value">{project.brand}</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Year</span>
                <span className="meta-value">{project.year}</span>
              </div>
              <div className="meta-item full-width">
                <span className="meta-label">Role</span>
                <span className="meta-value">{project.role}</span>
              </div>
              <div className="meta-item full-width">
                <span className="meta-label">Core Skills</span>
                <span className="meta-value">{project.coreSkills.join(', ')}</span>
              </div>
              <div className="meta-item full-width">
                <span className="meta-label">Software Used</span>
                <span className="meta-value">{project.softwareUsed.join(', ')}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Project Content */}
        <main className="project-content">
          {/* Overview */}
          <div className="project-meta">
            <h2 className="section-title">Overview</h2>
            <p className="section-text">{project.overview}</p>
          </div>

          {/* Challenge */}
          <div className="project-meta">
            <h2 className="section-title">Challenge</h2>
            <p className="section-text">{project.challenge}</p>
          </div>

          {/* Approach */}
          <div className="project-meta">
            <h2 className="section-title">Approach</h2>
            <ul className="approach-list">
              {project.approach.map((item, index) => (
                <li key={index} className="approach-item">{item}</li>
              ))}
            </ul>
          </div>

          {/* Major Learnings (if exists) */}
          {project.majorLearnings && (
            <div className="project-meta">
              <h2 className="section-title">Major Learnings</h2>
              <ul className="approach-list">
                {project.majorLearnings.map((item, index) => (
                  <li key={index} className="approach-item">{item}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Outcome */}
          <div className="project-meta">
            <h2 className="section-title">Outcome</h2>
            <p className="section-text">{project.outcome}</p>
          </div>

          {/* Impact (if exists) */}
          {project.impact && (
            <div className="project-meta">
              <h2 className="section-title">Impact</h2>
              <p className="section-text">{project.impact}</p>
            </div>
          )}

          {/* Reflection */}
          <div className="project-meta">
            <h2 className="section-title">Reflection</h2>
            <blockquote className="reflection-quote">
              "{project.reflection}"
            </blockquote>
          </div>

          {/* Disclaimer (if exists) */}
          {project.disclaimer && (
            <div className="project-meta disclaimer-section">
              <h2 className="section-title">Project Access</h2>
              <div className="disclaimer-content">
                <p className="disclaimer-text">{project.disclaimer}</p>
              </div>
            </div>
          )}

          {/* Call to Action */}
          <div className="project-cta">
            <div className="cta-buttons">
              {project.pitchDeckUrl && (
                project.isPasswordProtected ? (
                  <a 
                    href="/contact" 
                    className="pitch-deck-btn protected"
                  >
                    🔒 Request Access
                  </a>
                ) : (
                  <a 
                    href={project.pitchDeckUrl} 
                    className="pitch-deck-btn"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {project.id === 'miu-miu-athleisure' ? 'See Full Campaign Pitch Deck' : 
                     project.id === 'lv-murakami-beauty' ? 'See Full Launch Strategy & Financials' : 
                     project.id === 'bloniverse-popup' ? 'See Full Pop-Up & App Design' :
                     project.id === 'nishedh-costume-film' ? 'View detailed PDF' :
                     'View Full Pitch Deck'}
                  </a>
                )
              )}
              
              {project.processBookUrl && (
                <a 
                  href={project.processBookUrl} 
                  className="pitch-deck-btn secondary"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {project.id === 'nishedh-costume-film' ? 'View full video' : 'See Full Process Book'}
                </a>
              )}
              
              {project.financialAnalysisUrl && (
                <a 
                  href={project.financialAnalysisUrl} 
                  className="pitch-deck-btn tertiary"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  See Financial Analysis Sheet
                </a>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default ProjectDetail;

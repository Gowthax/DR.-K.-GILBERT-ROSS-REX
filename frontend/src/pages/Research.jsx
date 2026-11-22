import React, { useState, useEffect, useRef } from 'react';
import { researchDomains, projectsData } from '../data/projects';
import gsap from 'gsap';
import './Research.css';

const Research = () => {
  const [activeDomain, setActiveDomain] = useState(researchDomains[0]);
  const displayCardRef = useRef(null);

  useEffect(() => {
    if (displayCardRef.current) {
      gsap.fromTo(displayCardRef.current,
        { opacity: 0, y: 15, scale: 0.98 },
        { opacity: 1, y: 0, scale: 1, duration: 0.45, ease: 'power2.out' }
      );
    }
  }, [activeDomain]);

  return (
    <div className="section-container research-section">
      
      {/* Page Header */}
      <div className="research-header-block">
        <div className="academic-badge-tag">
          <span className="badge-pulse" />
          <span>RESEARCH & INNOVATION LAB</span>
        </div>
        <h1 className="page-title text-gradient">Biotechnology Research Domains</h1>
        <p className="research-intro-lead">
          Pioneering translational research at the intersection of molecular genetics, sustainable agricultural bioformulations, and circular bio-economy solutions.
        </p>
      </div>

      {/* Interactive Research Domain Showcase */}
      <div className="research-showcase-container">
        
        {/* Left Column: Domain Selector List */}
        <div className="domain-selection-nav">
          <div className="nav-header-label">SELECT RESEARCH DISCIPLINE</div>
          {researchDomains.map(domain => {
            const isActive = activeDomain.id === domain.id;
            return (
              <button
                key={domain.id}
                className={`domain-select-btn ${isActive ? 'is-active' : ''}`}
                onClick={() => setActiveDomain(domain)}
              >
                <div className="domain-active-bar" />
                <div className="domain-btn-content">
                  <span className="domain-btn-title">{domain.title}</span>
                  <span className="domain-btn-subtitle">{domain.subtitle}</span>
                </div>
                <div className="domain-chevron">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M9 18l6-6-6-6" />
                  </svg>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right Column: High-Visibility Field Display with Related Image */}
        <div className="domain-featured-stage" ref={displayCardRef}>
          <div className="featured-image-wrapper">
            <img
              src={activeDomain.image}
              alt={activeDomain.title}
              className="featured-domain-img"
            />
            <div className="featured-image-vignette" />
            <div className="featured-field-pill">
              <span className="pill-dot" />
              <span>ACTIVE RESEARCH DISCIPLINE</span>
            </div>
          </div>

          <div className="featured-domain-details">
            <div className="featured-title-wrap">
              <h2 className="featured-title">{activeDomain.title}</h2>
              <span className="featured-subtitle">{activeDomain.subtitle}</span>
            </div>
            
            <p className="featured-description" dangerouslySetInnerHTML={{ __html: activeDomain.description }}></p>

            <div className="key-areas-section">
              <span className="areas-header">INVESTIGATION FOCUS AREAS</span>
              <div className="areas-tags-list">
                {activeDomain.keyAreas.map((area, idx) => (
                  <span key={idx} className="area-tag-pill">
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Latest Breakthrough Publication */}
      <div className="research-breakthrough-box glass-panel" style={{ margin: '40px 0 50px 0', padding: '32px', border: '1px solid rgba(163, 177, 138, 0.35)', borderRadius: '12px', background: 'rgba(52, 78, 65, 0.08)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '16px' }}>
          <span style={{ fontSize: '0.72rem', letterSpacing: '0.14em', fontWeight: 700, textTransform: 'uppercase', color: 'var(--color-accent-dark)' }}>
            ✦ Latest Breakthrough Publication • Elsevier 2026
          </span>
          <span style={{ fontSize: '0.72rem', fontWeight: 700, padding: '4px 10px', borderRadius: '4px', background: 'rgba(88, 129, 87, 0.2)', color: 'var(--color-forest)' }}>
            Impact Factor: 5.2
          </span>
        </div>
        <h3 style={{ fontSize: '1.4rem', fontWeight: 600, color: 'var(--color-forest)', marginBottom: '12px', lineHeight: 1.4 }}>
          Bio-assisted integration of a Co–N/S coordination network with functionalized graphene oxide for supercapacitor and fluorescence sensing applications
        </h3>
        <p style={{ fontSize: '0.88rem', color: 'var(--color-text-muted)', marginBottom: '12px', lineHeight: 1.6 }}>
          M. Kalaiyarasi, Pugalenthi Ramesh*, Sarah A. Alshehri, <strong style={{ color: 'var(--color-forest)' }}>K. Gilbert Ross Rex</strong>, K. Gopi, V. Manikandan, Ganesh Koyyad, Tamanna Pradhan
        </p>
        <p style={{ fontSize: '0.82rem', color: 'var(--color-accent-dark)', fontWeight: 600, marginBottom: '16px' }}>
          Diamond &amp; Related Materials (Elsevier) • Volume 170 (2026) 114277 • DOI: 10.1016/j.diamond.2026.114277
        </p>
        <p style={{ fontSize: '0.92rem', color: 'var(--color-text)', lineHeight: 1.65, marginBottom: '20px' }}>
          Sustainable <em>Calotropis gigantea</em> latex-mediated synthesis delivering high-performance supercapacitor electrodes (598.4 F g⁻¹ at 10 mV s⁻¹ with ~94% retention after 5000 cycles) and selective fluorescence turn-on sensing for Al³⁺ metal ions.
        </p>
        <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
          <a
            href="/documents/Bio-assisted Co-NS Graphene Oxide Supercapacitor.pdf"
            target="_blank"
            rel="noopener noreferrer"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '10px 20px', background: 'var(--color-forest)', color: '#fff', borderRadius: '6px', fontSize: '0.82rem', fontWeight: 600, textDecoration: 'none' }}
          >
            <span>Read Full Paper (PDF)</span>
          </a>
          <a
            href="https://doi.org/10.1016/j.diamond.2026.114277"
            target="_blank"
            rel="noopener noreferrer"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '10px 20px', background: 'transparent', color: 'var(--color-forest)', border: '1px solid var(--color-forest)', borderRadius: '6px', fontSize: '0.82rem', fontWeight: 600, textDecoration: 'none' }}
          >
            <span>ScienceDirect DOI ↗</span>
          </a>
        </div>
      </div>

      {/* Funded Research Projects Grid */}
      <div className="funded-projects-container">
        <div className="section-title-wrap">
          <h2 className="section-heading">Funded Research Projects & Grants</h2>
          <p className="section-subtitle">
            Government and institution-sponsored research programs developing sustainable Biotechnology solutions.
          </p>
        </div>

        <div className="projects-grid">
          {projectsData.map((project, i) => (
            <div key={i} className="project-card glass-panel">
              <div className="project-header">
                <span className={`project-status-badge ${project.status.toLowerCase()}`}>
                  {project.status}
                </span>
                <span className="project-funding-amt">{project.funding}</span>
              </div>
              
              <h3 className="project-title" dangerouslySetInnerHTML={{ __html: project.title }} />
              
              <div className="project-meta-box">
                <div className="meta-line">
                  <span className="meta-key">Grant Agency:</span>
                  <span className="meta-val">{project.agency}</span>
                </div>
                <div className="meta-line">
                  <span className="meta-key">Focus Area:</span>
                  <span className="meta-val">{project.type}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

export default Research;

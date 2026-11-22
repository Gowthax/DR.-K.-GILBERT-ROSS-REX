import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { researchDomains, projectsData } from '../data/projects';
import BlurText from '../components/BlurText';
import './ResearchSection.css';

gsap.registerPlugin(ScrollTrigger);

const ResearchSection = () => {
  const sectionRef = useRef(null);
  const [activeDomain, setActiveDomain] = useState(researchDomains[0]);
  const imageRef = useRef(null);
  const detailRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Section entrance
      gsap.fromTo('.rs-header',
        { opacity: 0, y: 50 },
        {
          opacity: 1, y: 0, duration: 1.2, ease: 'power3.out',
          scrollTrigger: { trigger: '.rs-header', start: 'top 78%' }
        }
      );

      gsap.fromTo('.domain-nav-item',
        { opacity: 0, x: -30 },
        {
          opacity: 1, x: 0, duration: 0.7, ease: 'power3.out', stagger: 0.07,
          scrollTrigger: { trigger: '.domain-nav', start: 'top 78%' }
        }
      );

      gsap.fromTo('.rs-canvas',
        { opacity: 0, scale: 1.04 },
        {
          opacity: 1, scale: 1, duration: 1.2, ease: 'power3.out',
          scrollTrigger: { trigger: '.rs-canvas', start: 'top 78%' }
        }
      );

      // Projects
      gsap.utils.toArray('.project-strip').forEach((el, i) => {
        gsap.fromTo(el,
          { opacity: 0, y: 30 },
          {
            opacity: 1, y: 0, duration: 0.7, ease: 'power2.out', delay: i * 0.08,
            scrollTrigger: { trigger: el, start: 'top 85%' }
          }
        );
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleDomainChange = (domain) => {
    // Animate out
    if (imageRef.current && detailRef.current) {
      gsap.to([imageRef.current, detailRef.current], {
        opacity: 0, y: 10, duration: 0.2, ease: 'power2.in',
        onComplete: () => {
          setActiveDomain(domain);
          gsap.to([imageRef.current, detailRef.current], {
            opacity: 1, y: 0, duration: 0.5, ease: 'power2.out'
          });
        }
      });
    } else {
      setActiveDomain(domain);
    }
  };

  return (
    <section
      id="research"
      className="rs-section"
      ref={sectionRef}
      aria-label="Research domains and projects"
    >
      <div className="section-chapter-marker" aria-hidden="true">03</div>

      <div className="rs-inner">

        {/* Header */}
        <div className="rs-header">
          <div className="section-label" style={{ color: 'var(--green-muted)' }}>
            03 — RESEARCH DOMAINS
          </div>
          <h2 className="rs-heading">
            RESEARCH<br />DOMAINS
          </h2>
          <BlurText
            text="Translational Biotechnology across molecular, plant , agricultural and environmental systems."
            delay={55}
            animateBy="words"
            direction="bottom"
            stepDuration={0.35}
            threshold={0.1}
            className="rs-subheading"
          />
        </div>

        {/* Interactive Explorer */}
        <div className="rs-explorer">

          {/* Left: Domain Nav */}
          <nav className="domain-nav" aria-label="Research domain navigation">
            {researchDomains.map((domain, i) => (
              <button
                key={domain.id}
                className={`domain-nav-item ${activeDomain.id === domain.id ? 'is-active' : ''}`}
                onClick={() => handleDomainChange(domain)}
                aria-pressed={activeDomain.id === domain.id}
                data-cursor="EXPLORE"
              >
                <span className="domain-num">0{i + 1}</span>
                <div className="domain-info">
                  <span className="domain-title">{domain.title}</span>
                  <span className="domain-subtitle">{domain.subtitle}</span>
                </div>
                <div className="domain-arrow" aria-hidden="true">→</div>
              </button>
            ))}
          </nav>

          {/* Right: Research Canvas */}
          <div className="rs-canvas" aria-live="polite" aria-atomic="true">


            {/* Detail */}
            <div className="rs-domain-detail" ref={detailRef}>
              <div className="rs-detail-header">
                <h3 className="rs-domain-title">{activeDomain.title}</h3>
                <span className="rs-domain-sub">{activeDomain.subtitle}</span>
              </div>
              <p className="rs-domain-desc" dangerouslySetInnerHTML={{ __html: activeDomain.description }}></p>
              <div className="rs-key-areas">
                <span className="areas-label">INVESTIGATION AREAS</span>
                <div className="areas-tags">
                  {activeDomain.keyAreas.map((area, idx) => (
                    <span key={idx} className="area-tag">{area}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Latest Breakthrough Research Publication */}
        <div className="rs-breakthrough">
          <div className="projects-header">
            <h3 className="ap-sub-heading">FEATURED RESEARCH BREAKTHROUGH</h3>
          </div>
          <div className="rs-breakthrough-card">
            <div className="rs-bt-top">
              <div className="rs-bt-badge">
                <span className="rs-bt-dot" />
                <span>ELSEVIER PEER-REVIEWED PUBLICATION • OCTOBER 2026</span>
              </div>
              <span className="rs-bt-if">IMPACT FACTOR: 5.2</span>
            </div>

            <h3 className="rs-bt-title">
              Bio-assisted integration of a Co–N/S coordination network with functionalized graphene oxide for supercapacitor and fluorescence sensing applications
            </h3>

            <p className="rs-bt-authors">
              M. Kalaiyarasi, Pugalenthi Ramesh*, Sarah A. Alshehri, <strong>K. Gilbert Ross Rex</strong>, K. Gopi, V. Manikandan, Ganesh Koyyad, Tamanna Pradhan
            </p>

            <div className="rs-bt-journal-bar">
              <span className="rs-bt-journal">Diamond &amp; Related Materials (Elsevier)</span>
              <span className="rs-bt-meta">Volume 170 (2026) 114277 • ISSN: 0925-9635</span>
            </div>

            <p className="rs-bt-summary">
              A sustainable, eco-friendly strategy constructing a bio-functionalized cobalt–nitrogen/sulfur coordinated graphene hybrid (Bio@Co–N/S@HGO) via <em>Calotropis gigantea</em> latex-mediated functionalization. Demonstrates exceptional pseudocapacitive charge storage delivering <strong>598.4 F g⁻¹</strong> specific capacitance at 10 mV s⁻¹ with ~94% retention after 5000 cycles, alongside selective fluorescence turn-on sensing for <strong>Al³⁺</strong> ions.
            </p>

            <div className="rs-bt-metrics">
              <div className="rs-bt-metric">
                <span className="metric-val">598.4 F g⁻¹</span>
                <span className="metric-lbl">Specific Capacitance</span>
              </div>
              <div className="rs-bt-metric">
                <span className="metric-val">~94%</span>
                <span className="metric-lbl">5000-Cycle Retention</span>
              </div>
              <div className="rs-bt-metric">
                <span className="metric-val">2.97 Wh kg⁻¹</span>
                <span className="metric-lbl">Energy Density</span>
              </div>
              <div className="rs-bt-metric">
                <span className="metric-val">Al³⁺ Selective</span>
                <span className="metric-lbl">Fluorescence Sensor</span>
              </div>
            </div>

            <div className="rs-bt-actions">
              <a
                href="/documents/Bio-assisted Co-NS Graphene Oxide Supercapacitor.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="rs-bt-btn primary"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                  <line x1="16" y1="13" x2="8" y2="13" />
                  <line x1="16" y1="17" x2="8" y2="17" />
                  <polyline points="10 9 9 9 8 9" />
                </svg>
                <span>Read Full Research Paper (PDF)</span>
              </a>
              <a
                href="https://doi.org/10.1016/j.diamond.2026.114277"
                target="_blank"
                rel="noopener noreferrer"
                className="rs-bt-btn secondary"
              >
                <span>Elsevier ScienceDirect DOI ↗</span>
              </a>
            </div>
          </div>
        </div>

        {/* Funded Projects */}
        <div className="rs-projects">
          <div className="projects-header">
            <h3 className="ap-sub-heading">FUNDED RESEARCH & GRANTS</h3>
          </div>
          <div className="projects-list">
            {projectsData.map((project, i) => (
              <div key={i} className="project-strip" role="listitem">
                <div className="project-strip-meta">
                  <span className={`project-status ${project.status === 'Ongoing' ? 'ongoing' : 'completed'}`}>
                    {project.status}
                  </span>
                  <span className="project-funding">{project.funding}</span>
                </div>
                <div className="project-strip-body">
                  <h4 className="project-strip-title" dangerouslySetInnerHTML={{ __html: project.title }} />
                  <p className="project-strip-agency">{project.agency}</p>
                </div>
                <span className="project-badge-tag">{project.awardBadge}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default ResearchSection;

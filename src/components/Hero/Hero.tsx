import { profile } from "../../data/profile";
import ScrollReveal from "../ScrollReveal";
import Scene from "../../three/Scene";

export default function Hero() {
  return (
    <section id="hero" className="section hero-section">
      <div className="hero-layout">
        <div className="hero-copy">
          <ScrollReveal>
            <p className="eyebrow">Software Engineer · Backend · React · Three.js</p>
          </ScrollReveal>

          <ScrollReveal delay={0.06}>
            <h1 className="hero-title">
              Building scalable digital products with strong architecture and clean interfaces.
            </h1>
          </ScrollReveal>

          <ScrollReveal delay={0.12}>
            <p className="hero-description">
              {profile.subtitle}
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.18}>
            <div className="hero-actions">
              <a className="button-primary" href="#projects">
                View Projects
              </a>
              <a className="button-secondary" href={profile.resume} download>
                Download Resume
              </a>
              <a className="button-secondary" href={`mailto:${profile.email}`}>
                Contact Me
              </a>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.24}>
            <div className="hero-meta">
              <div className="meta-item">
                <span className="meta-label">Current focus</span>
                <strong>Enterprise AI and automation</strong>
              </div>
              <div className="meta-item">
                <span className="meta-label">Based in</span>
                <strong>{profile.location}</strong>
              </div>
            </div>
          </ScrollReveal>
        </div>

        <div className="hero-visual">
          <ScrollReveal delay={0.1}>
            <div className="visual-head">
              <span className="pill">Developer scene</span>
              <span className="visual-caption">A dashboard-style 3D intro with code and system cues</span>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.15}>
            <div className="canvas-shell">
              <Scene />
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <div className="visual-footer">
              <div className="mini-stat">
                <strong>Backend</strong>
                <span>Python, Django, FastAPI</span>
              </div>
              <div className="mini-stat">
                <strong>Frontend</strong>
                <span>React and modern UI</span>
              </div>
              <div className="mini-stat">
                <strong>DevOps</strong>
                <span>AWS, Docker, Jenkins</span>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

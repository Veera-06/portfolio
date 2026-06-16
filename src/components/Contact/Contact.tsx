import { profile } from "../../data/profile";
import ScrollReveal from "../ScrollReveal";

export default function Contact() {
  return (
    <section id="contact" className="section">
      <ScrollReveal>
        <div className="section-header">
          <h2 className="section-title">Contact</h2>
          <p className="section-lead">
            Let’s build something polished, reliable, and genuinely useful.
          </p>
        </div>
      </ScrollReveal>

      <ScrollReveal delay={0.08}>
        <div className="contact-card card">
          <div>
            <span className="card-label">Email</span>
            <h3 className="contact-title">{profile.email}</h3>
            <p className="contact-copy">
              Available for portfolio work, backend systems, automation, and AI-focused builds.
            </p>
          </div>

          <div className="contact-actions">
            <a className="button-primary" href={`mailto:${profile.email}`}>
              Email Me
            </a>
            <a className="button-secondary" href={profile.resume} download>
              Download Resume
            </a>
            <a className="button-secondary" href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a className="button-secondary" href="#hero">
              Back to Top
            </a>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}

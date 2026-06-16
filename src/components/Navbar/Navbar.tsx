import { profile } from "../../data/profile";

export default function Navbar() {
  return (
    <nav className="site-nav">
      <div className="nav-shell">
        <a className="nav-brand" href="#hero">
          {profile.name}
        </a>

        <div className="nav-links">
          <a href="#metrics">Impact</a>
          <a href="#timeline">Journey</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="nav-actions">
          <a className="button-secondary nav-button" href={profile.resume} download>
            Resume
          </a>
          <a className="nav-cta" href={`mailto:${profile.email}`}>
            Let&apos;s Talk
          </a>
        </div>
      </div>
    </nav>
  );
}

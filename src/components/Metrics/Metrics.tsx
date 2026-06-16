import { profile } from "../../data/profile";
import ScrollReveal from "../ScrollReveal";

export default function Metrics() {
  return (
    <section id="metrics" className="section">
      <ScrollReveal>
        <div className="section-header">
          <h2 className="section-title">Engineering Impact</h2>
          <p className="section-lead">
            A concise view of the delivery outcomes behind the portfolio.
          </p>
        </div>
      </ScrollReveal>
      <ScrollReveal delay={0.08}>
        <div className="grid-4">
          {profile.stats.map((stat) => (
            <div className="metric-card card" key={stat.label}>
              <span className="metric-number gradient-text">{stat.number}</span>
              <p>{stat.label}</p>
            </div>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}

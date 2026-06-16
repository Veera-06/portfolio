import { timeline } from "../../data/timeline";
import ScrollReveal from "../ScrollReveal";

export default function Timeline() {
  return (
    <section id="timeline" className="section">
      <ScrollReveal>
        <div className="section-header">
          <h2 className="section-title">Career Journey</h2>
          <p className="section-lead">
            A progression of delivery, growth, and systems thinking.
          </p>
        </div>
      </ScrollReveal>

      <ScrollReveal delay={0.08}>
        <div className="timeline-list">
          {timeline.map((item) => (
            <article className="timeline-card card" key={`${item.year}-${item.title}`}>
              <span className="timeline-year">{item.year}</span>
              <h3>{item.title}</h3>
              <p className="timeline-copy">{item.description}</p>
            </article>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}

import ScrollReveal from "../ScrollReveal";

export default function Education() {
  return (
    <section id="education" className="section">
      <ScrollReveal>
        <div className="section-header">
          <h2 className="section-title">Education</h2>
          <p className="section-lead">
            The formal foundation behind the engineering and product work.
          </p>
        </div>
      </ScrollReveal>

      <ScrollReveal delay={0.08}>
        <article className="cert-card card">
          <span className="card-label">Degree</span>
          <h3 className="cert-title">Bachelor of Technology, Electrical & Electronics Engineering</h3>
          <p>Rajiv Gandhi College of Engineering and Technology</p>
          <div className="chip-row">
            <span className="tag">Graduated: 2021</span>
            <span className="tag">CGPA: 7.04 / 10</span>
            <span className="tag">Chennai, India</span>
          </div>
        </article>
      </ScrollReveal>
    </section>
  );
}

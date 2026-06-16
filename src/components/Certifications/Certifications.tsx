import ScrollReveal from "../ScrollReveal";

const certifications = [
  {
    title: "AWS AI Practitioner",
    description: "Validated foundation in cloud AI concepts and deployment thinking."
  },
  {
    title: "Udacity AI & ML Program",
    description: "Hands-on learning across machine learning and applied AI workflows."
  }
];

export default function Certifications() {
  return (
    <section id="certifications" className="section">
      <ScrollReveal>
        <div className="section-header">
          <h2 className="section-title">Certifications</h2>
          <p className="section-lead">
            Signals of continuous learning in AI and modern cloud tooling.
          </p>
        </div>
      </ScrollReveal>

      <ScrollReveal delay={0.08}>
        <div className="cert-grid">
          {certifications.map((cert) => (
            <article className="cert-card card" key={cert.title}>
              <span className="card-label">Credential</span>
              <h3 className="cert-title">{cert.title}</h3>
              <p>{cert.description}</p>
            </article>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}

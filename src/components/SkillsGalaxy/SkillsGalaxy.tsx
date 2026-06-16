import { skills } from "../../data/skills";
import ScrollReveal from "../ScrollReveal";

export default function SkillsGalaxy() {
  return (
    <section id="skills" className="section">
      <ScrollReveal>
        <div className="section-header">
          <h2 className="section-title">Skills</h2>
          <p className="section-lead">
            A focused toolkit for backend systems, interface work, and automation.
          </p>
        </div>
      </ScrollReveal>

      <ScrollReveal delay={0.08}>
        <div className="skill-cloud">
          {skills.map((skill) => (
            <div className="skill-chip card" key={skill}>
              <strong>{skill}</strong>
            </div>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}

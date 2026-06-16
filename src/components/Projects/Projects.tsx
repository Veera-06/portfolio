import { projects } from "../../data/project";
import ScrollReveal from "../ScrollReveal";

export default function Projects() {
  return (
    <section id="projects" className="section">
      <ScrollReveal>
        <div className="section-header">
          <h2 className="section-title">Projects</h2>
          <p className="section-lead">
            Selected work spanning automation, backend platforms, and AI assistance.
          </p>
        </div>
      </ScrollReveal>

      <ScrollReveal delay={0.08}>
        <div className="project-grid">
          {projects.map((project) => (
            <article className="project-card card" key={project.title}>
              <span className="project-flag">Selected project</span>
              <h3 className="project-title">{project.title}</h3>
              <p>{project.description}</p>

              <div className="chip-row">
                {project.tech.map((tech) => (
                  <span className="tag" key={tech}>
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}

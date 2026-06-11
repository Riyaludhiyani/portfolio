import React from "react";
import { Reveal } from "./Reveal.jsx";
import { SectionHeading } from "./SectionHeading.jsx";

export function Projects({ projects }) {
  return (
    <section className="section-shell section-block" id="work">
      <SectionHeading
        eyebrow="PROJECT WORK"
        title="Building ideas into impactful digital solutions."
        text="A collection of projects focused on scalability, user experience, and practical problem-solving through the MERN stack."
      />
      <div className="project-grid">
        {projects.map((project, index) => (
          <Reveal
            as="article"
            className={`project-card project-${project.color}`}
            delay={index * 90}
            key={project.title}
          >
            <a href={project.link} aria-label={`Open ${project.title}`}>
              <div className="project-visual">
                <span>{String(index + 1).padStart(2, "0")}</span>
              </div>
              <div className="project-content">
                <p className="project-eyebrow">{project.eyebrow}</p>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <strong>{project.impact}</strong>
                <div className="tag-list">
                  {project.tags.map((tag) => (
                    <span className="tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

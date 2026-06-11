import React from "react";
import { Reveal } from "./Reveal.jsx";
import { SectionHeading } from "./SectionHeading.jsx";

export function Skills({ skills }) {
  return (
    <section className="section-shell section-block split-layout" id="skills">
      <div className="sticky-copy">
        <SectionHeading
          eyebrow="SKILLS"
          title="Skills that power every project I build."
          text="Hands-on experience with the MERN stack, REST APIs, databases, version control, and modern development tools, enabling me to transform ideas into reliable, scalable, and impactful web applications through internships and real-world projects."
        />
      </div>

      <div className="skills-stack">
        {skills.map((skill, index) => (
          <Reveal className="skill-card" delay={index * 80} key={skill.title}>
            <div className="skill-index">{String(index + 1).padStart(2, "0")}</div>
            <div>
              <h3>{skill.title}</h3>
              <p>{skill.description}</p>
              <div className="tag-list">
                {skill.items.map((item) => (
                  <span className="tag tag-muted" key={item}>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

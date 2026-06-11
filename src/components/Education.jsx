import React from "react";
import { Reveal } from "./Reveal.jsx";
import { SectionHeading } from "./SectionHeading.jsx";

export function Education({ education }) {
  return (
    <section className="section-shell section-block split-layout education-section" id="education">
      <div className="sticky-copy">
        <SectionHeading
          eyebrow="Education"
          title="Learning, growing, and building through education."
          text="From school education to engineering studies, each step has strengthened my problem-solving, analytical, and technical skills."
        />
      </div>

      <div className="education-stack">
        {education.map((item, index) => (
          <Reveal className="education-card" delay={index * 90} key={`${item.degree}-${item.institution}`}>
            <div className="education-topline">
              <span>{item.period}</span>
              <span>{item.location}</span>
            </div>
            <h3>{item.degree}</h3>
            <p className="education-institution">{item.institution}</p>
            <p>{item.description}</p>
            <div className="tag-list">
              {item.coursework.map((course) => (
                <span className="tag tag-muted" key={course}>
                  {course}
                </span>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

import React from "react";
import { Reveal } from "./Reveal.jsx";
import { SectionHeading } from "./SectionHeading.jsx";

export function Internships({ internships }) {
  return (
    <section className="section-shell section-block" id="internships">
      <SectionHeading
        eyebrow="Internships"
        title="Practical experience through real product work."      />

      <div className="feature-list">
        {internships.map((internship, index) => (
          <Reveal className="feature-card internship-card" delay={index * 90} key={`${internship.company}-${internship.role}`}>
            <div className="feature-meta">
              <span>{internship.period}</span>
              <span>{internship.location}</span>
            </div>
            <div className="feature-content">
              <p className="project-eyebrow">{internship.company}</p>
              <h3>{internship.role}</h3>
              <p>{internship.description}</p>
              <div className="tag-list">
                {internship.highlights.map((highlight) => (
                  <span className="tag" key={highlight}>
                    {highlight}
                  </span>
                ))}
              </div>
              {internship.certificateUrl && internship.certificateUrl !== "#" ? (
                <a className="certificate-link" href={internship.certificateUrl} rel="noreferrer" target="_blank">
                  View internship certificate
                </a>
              ) : (
                <span className="certificate-link is-muted">Internship certificate link pending</span>
              )}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

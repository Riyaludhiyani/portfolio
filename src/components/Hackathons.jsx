import React from "react";
import { Reveal } from "./Reveal.jsx";
import { SectionHeading } from "./SectionHeading.jsx";

export function Hackathons({ hackathons }) {
  return (
    <section className="section-shell section-block" id="hackathons">
      <SectionHeading
        eyebrow="Hackathons & Competitions"
        title="Competitive builds, fast decisions, and real problem solving."
        text=""
      />

      <div className="hackathon-grid">
        {hackathons.map((item, index) => (
          <Reveal as="article" className="hackathon-card" delay={index * 90} key={`${item.name}-${item.period}`}>
            <div className="hackathon-topline">
              <span>{item.period}</span>
              <span>{item.role}</span>
            </div>
            <p className="project-eyebrow">{item.organizer}</p>
            <h3>{item.name}</h3>
            <p>{item.description}</p>
            <div className="tag-list">
              {item.tags.map((tag) => (
                <span className="tag" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
            {item.certificateUrl && item.certificateUrl !== "#" ? (
              <a className="certificate-link" href={item.certificateUrl} rel="noreferrer" target="_blank">
                View certificate
              </a>
            ) : (
              <span className="certificate-link is-muted">Certificate link pending</span>
            )}
          </Reveal>
        ))}
      </div>
    </section>
  );
}

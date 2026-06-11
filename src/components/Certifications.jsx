import React from "react";
import { Reveal } from "./Reveal.jsx";
import { SectionHeading } from "./SectionHeading.jsx";

export function Certifications({ certifications }) {
  return (
    <section className="section-shell section-block compact-section" id="certifications">
      <SectionHeading
        eyebrow="Certifications"
        title="Proof of focused learning and technical growth."
      />

      <div className="credential-grid">
        {certifications.map((certificate, index) => (
          <Reveal as="article" className="credential-card" delay={index * 90} key={certificate.title}>
            <span className="credential-number">{String(index + 1).padStart(2, "0")}</span>
            <div>
              <p className="project-eyebrow">{certificate.issuer}</p>
              <h3>{certificate.title}</h3>
              <p>{certificate.description}</p>
            </div>
            <div className="credential-footer">
              <span>{certificate.date}</span>
              {certificate.credentialUrl && certificate.credentialUrl !== "#" ? (
                <a href={certificate.credentialUrl} rel="noreferrer" target="_blank">
                  View credential
                </a>
              ) : (
                <span>Credential link pending</span>
              )}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

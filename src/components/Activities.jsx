import React from "react";
import { Reveal } from "./Reveal.jsx";
import { SectionHeading } from "./SectionHeading.jsx";

export function Activities({ activities }) {
  return (
    <section className="section-shell section-block compact-section" id="activities">
      <SectionHeading
        eyebrow="Co-curricular Activities"
        title="Beyond coursework: leadership, teamwork, and participation."
        text=""
      />

      <div className="activity-list">
        {activities.map((activity, index) => (
          <Reveal className="activity-card" delay={index * 90} key={`${activity.title}-${activity.period}`}>
            <div className="activity-index">{String(index + 1).padStart(2, "0")}</div>
            <div>
              <div className="activity-meta">
                <span>{activity.organization}</span>
                <span>{activity.period}</span>
              </div>
              <h3>{activity.title}</h3>
              <p>{activity.description}</p>
              <div className="tag-list">
                {activity.highlights.map((highlight) => (
                  <span className="tag tag-muted" key={highlight}>
                    {highlight}
                  </span>
                ))}
              </div>
              {activity.certificateUrl && activity.certificateUrl !== "#" ? (
                <a className="certificate-link" href={activity.certificateUrl} rel="noreferrer" target="_blank">
                  View activity certificate
                </a>
              ) : (
                <span className="certificate-link is-muted">Activity certificate link pending</span>
              )}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

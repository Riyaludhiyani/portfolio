import React from "react";
import { Reveal } from "./Reveal.jsx";
import { SectionHeading } from "./SectionHeading.jsx";

export function Hobbies({ hobbies }) {
  return (
    <section className="section-shell section-block hobbies-section" id="hobbies">
      <SectionHeading
        eyebrow="Hobbies"
        title="Beyond code: the hobbies that fuel my creativity."
        text="Creative interests that encourage self-expression, patience, and fresh perspectives in both life and technology"
      />

      <div className="hobby-grid">
        {hobbies.map((hobby, index) => (
          <Reveal as="article" className="hobby-card" delay={index * 80} key={hobby.title}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <h3>{hobby.title}</h3>
            <p>{hobby.description}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

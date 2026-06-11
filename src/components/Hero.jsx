import React from "react";
import { Reveal } from "./Reveal.jsx";

export function Hero({ profile, stats }) {
  return (
    <section className="hero section-shell" id="home">
      <div className="hero-grid">
        <Reveal className="hero-copy">
          <p className="eyebrow">{profile.availability}</p>
          <h1 className="hero-headline">{profile.headline}</h1>
          <p className="hero-summary">{profile.summary}</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#work">
              View work
            </a>
            <a className="button button-ghost" href={profile.resumeUrl}>
              Resume
            </a>
          </div>
        </Reveal>

        <Reveal className="hero-card" delay={120}>
          <div className={`portrait-card ${profile.image ? "has-image" : ""}`}>
            {profile.image ? (
              <img src={profile.image} alt={`${profile.name} portrait`} />
            ) : (
              <>
                <div className="portrait-orbit" />
                <span>{profile.initials}</span>
              </>
            )}
          </div>
          <div className="hero-card-content">
            <p className="eyebrow">Currently</p>
            <h2>{profile.role}</h2>
            <p>{profile.location}</p>
          </div>
          <dl className="stats-grid">
            {stats.map((stat) => (
              <div className="stat-card" key={stat.label}>
                <dt>{stat.label}</dt>
                <dd>{stat.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}

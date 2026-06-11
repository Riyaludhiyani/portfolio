import React from "react";
import { Reveal } from "./Reveal.jsx";

export function Contact({ profile, links }) {
  return (
    <section className="section-shell contact-section" id="contact">
      <Reveal className="contact-card">
        <div>
          <p className="eyebrow">Contact</p>
          <h2>Let&apos;s make your next opportunity easy to say yes to.</h2>
          <p>{profile.contactText}</p>
        </div>
        <div className="contact-links">
          {links.map((link) => (
            <a
              className={`button ${link.variant === "primary" ? "button-primary" : "button-ghost"}`}
              href={link.href}
              key={link.label}
              rel="noreferrer"
              target={link.href.startsWith("http") ? "_blank" : undefined}
            >
              {link.label}
            </a>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

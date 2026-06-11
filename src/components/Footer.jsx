import React from "react";

export function Footer({ profile }) {
  return (
    <footer className="footer section-shell">
      <p>{profile.name}</p>
      <p>Designed and built with React.</p>
    </footer>
  );
}

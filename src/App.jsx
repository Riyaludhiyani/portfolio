import React from "react";
import { Activities } from "./components/Activities.jsx";
import { Certifications } from "./components/Certifications.jsx";
import { Contact } from "./components/Contact.jsx";
import { Education } from "./components/Education.jsx";
import { Footer } from "./components/Footer.jsx";
import { Hackathons } from "./components/Hackathons.jsx";
import { Header } from "./components/Header.jsx";
import { Hero } from "./components/Hero.jsx";
import { Hobbies } from "./components/Hobbies.jsx";
import { Internships } from "./components/Internships.jsx";
import { Projects } from "./components/Projects.jsx";
import { Skills } from "./components/Skills.jsx";
import { portfolio } from "./data/portfolio.js";

export default function App() {
  return (
    <div className="app">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <Header profile={portfolio.profile} navigation={portfolio.navigation} />
      <main>
        <Hero profile={portfolio.profile} stats={portfolio.stats} />
        <Projects projects={portfolio.projects} />
        <Skills skills={portfolio.skills} />
        <Internships internships={portfolio.internships} />
        <Certifications certifications={portfolio.certifications} />
        <Education education={portfolio.education} />
        <Hackathons hackathons={portfolio.hackathons} />
        <Activities activities={portfolio.activities} />
        <Hobbies hobbies={portfolio.hobbies} />
        <Contact profile={portfolio.profile} links={portfolio.links} />
      </main>
      <Footer profile={portfolio.profile} />
    </div>
  );
}

const profile = {
  name: "Riya Ludhiyani",
  initials: "RL",
  role: "MERN STACK DEVELOPER",
  location: "Based in India, working globally",
  availability: "Available for internships, freelance work, and collaborations",
  headline: "I design and build thoughtful digital experiences.",
  summary:
    "I turn complex ideas into clean, usable products with careful attention to interaction, performance, and visual detail.",
  contactText:
    "Send a note and I will get back to you with ideas, questions, and a clear next step.",
  stats: [
    { label: "Projects", value: "6+" },
    { label: "Focus", value: "UI" },
    { label: "Stack", value: "Web" },
  ],
  projects: [
    {
      title: "E-COMMERCE PLATFORM",
      description:
        "A focused operations interface for tracking patient transfers, hospital availability, and care-team decisions.",
      tags: ["React", "APIs", "UX"],
      gradient: "linear-gradient(135deg, #0d6b5f, #6dd5c1)",
    },
    {
      title: "PRANIKA",
      description:
        "A learning workspace that turns notes into structured summaries, practice questions, and revision paths.",
      tags: ["AI", "Product", "Frontend"],
      gradient: "linear-gradient(135deg, #2f4858, #b7791f)",
    },
    {
      title: "QUEUELESS",
      description:
        "A responsive personal site with editable content, polished interactions, and sections built for real hiring signals.",
      tags: ["Design", "HTML", "CSS"],
      gradient: "linear-gradient(135deg, #171615, #0d6b5f)",
    },
  ],
  skills: [
    {
      icon: "01",
      title: "Interface Design",
      text: "Clear layouts, strong visual hierarchy, responsive structure, and details that make products feel calm and usable.",
    },
    {
      icon: "02",
      title: "Frontend Development",
      text: "Modern HTML, CSS, JavaScript, React-style thinking, component structure, and performance-minded implementation.",
    },
    {
      icon: "03",
      title: "Product Thinking",
      text: "Turning vague requirements into flows, screens, states, and small decisions that help people complete real tasks.",
    },
    {
      icon: "04",
      title: "HEALTHCARE PLATFORM",
      text: "Using AI tools thoughtfully for assistants, automation, data exploration, and better user experiences.",
    },
  ],
  timeline: [
    {
      date: "Now",
      title: "Building practical, polished web projects",
      text: "Focused on projects that combine useful features with strong presentation and clean implementation.",
    },
    {
      date: "Recent",
      title: "Exploring full-stack product work",
      text: "Working across UI, APIs, data, and user flows to understand how real applications hold together.",
    },
    {
      date: "Next",
      title: "Looking for meaningful opportunities",
      text: "Interested in teams, internships, freelance projects, and collaborations where thoughtful execution matters.",
    },
  ],
  links: [
    { label: "Email", href: "mailto:riyaludhiyani2005@gmail.com", primary: true },
    { label: "GitHub", href: "https://github.com/Riyaludhiyani" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/riya-ludhiyani-61832b328" },
  ],
};

const setText = (selector, value) => {
  const node = document.querySelector(selector);
  if (node) node.textContent = value;
};

document.querySelectorAll("[data-profile]").forEach((element) => {
  const key = element.dataset.profile;
  if (profile[key]) element.textContent = profile[key];
});

document.title = `${profile.name} | Portfolio`;
setText(".brand-mark", profile.initials.charAt(0));

const stats = document.querySelector("#stats");
stats.innerHTML = profile.stats
  .map(
    (stat) => `
      <div class="stat">
        <dt>${stat.label}</dt>
        <dd>${stat.value}</dd>
      </div>
    `,
  )
  .join("");

const projects = document.querySelector("#projects");
projects.innerHTML = profile.projects
  .map(
    (project) => `
      <article class="project-card reveal">
        <div class="project-visual" style="--project-bg: ${project.gradient}"></div>
        <div class="project-body">
          <h3>${project.title}</h3>
          <p>${project.description}</p>
          <div class="project-tags">
            ${project.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}
          </div>
        </div>
      </article>
    `,
  )
  .join("");

const skills = document.querySelector("#skills-list");
skills.innerHTML = profile.skills
  .map(
    (skill) => `
      <article class="skill-item reveal">
        <span class="skill-icon">${skill.icon}</span>
        <div>
          <h3>${skill.title}</h3>
          <p>${skill.text}</p>
        </div>
      </article>
    `,
  )
  .join("");

const timeline = document.querySelector("#timeline");
timeline.innerHTML = profile.timeline
  .map(
    (item) => `
      <article class="timeline-item reveal">
        <span class="timeline-date">${item.date}</span>
        <div>
          <h3>${item.title}</h3>
          <p>${item.text}</p>
        </div>
      </article>
    `,
  )
  .join("");

const contactLinks = document.querySelector("#contact-links");
contactLinks.innerHTML = profile.links
  .map(
    (link) => `
      <a class="button ${link.primary ? "primary" : "secondary"}" href="${link.href}" target="_blank" rel="noreferrer">
        ${link.label}
      </a>
    `,
  )
  .join("");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.14 },
);

document.querySelectorAll(".reveal").forEach((node) => revealObserver.observe(node));

const themeToggle = document.querySelector(".theme-toggle");
const savedTheme = localStorage.getItem("portfolio-theme");
if (savedTheme === "dark") document.body.classList.add("dark");

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  localStorage.setItem("portfolio-theme", document.body.classList.contains("dark") ? "dark" : "light");
});

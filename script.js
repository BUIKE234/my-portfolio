// Add, remove, or edit projects here. Visitors only see the rendered project cards.
const projects = [
  {
    title: "Crime Management system",
    description: "A web-based system that helps police stations record, track, and manage crime report, suspects and cases digitally instead of using paper files",
    image: "image.png",
    technologies: ["Html", "CSS", "DJango", "python"],
    liveUrl: "https://crime-management-system-2y8j.onrender.com",
    codeUrl: ""
  },
  {
    title: "Daily profit calculator",
    description: "it ia web based system that helps small business calculate their daily profit.",
    image: "image copy.png",
    technologies: ["JavaScript", "HTML", "CSS"],
    liveUrl: "https://dailygainng.vercel.app",
    codeUrl: ""
  },
  {
    title: "Transport management system",
    description: "It is a web based transport management system that helps bussinesses record trips , manage drivers and vehicles and track daily income and expensese in one place  .",
    image: "image copy 2.png",
    technologies: ["HTML","CSS" ,"django","python"],
    liveUrl: "https://transport-management-system-b5eu.onrender.com",
    codeUrl: ""
  }
];

const grid = document.querySelector("#projects-grid");

grid.innerHTML = projects.map(project => {
  const image = project.image
    ? `<img src="${project.image}" alt="${project.title}" />`
    : `<div class="project-placeholder" aria-hidden="true"><span>{ }</span></div>`;
  const liveLink = project.liveUrl ? `<a href="${project.liveUrl}" target="_blank" rel="noreferrer">Live demo ↗</a>` : "";
  const codeLink = project.codeUrl ? `<a href="${project.codeUrl}" target="_blank" rel="noreferrer">View code &lt;/&gt;</a>` : "";

  return `<article class="project-card">
    <div class="project-image">${image}</div>
    <div class="project-body">
      <h3>${project.title}</h3>
      <p>${project.description}</p>
      <div class="tags">${project.technologies.map(item => `<span>${item}</span>`).join("")}</div>
      ${(liveLink || codeLink) ? `<div class="project-links">${liveLink}${codeLink}</div>` : ""}
    </div>
  </article>`;
}).join("");

document.querySelector("#year").textContent = new Date().getFullYear();

const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");
menuButton.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});
navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));

const sections = [...document.querySelectorAll("main section[id]")];
const navigationLinks = [...document.querySelectorAll(".nav-links a")];
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navigationLinks.forEach(link => link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`));
    }
  });
}, { rootMargin:"-45% 0px -50%", threshold:0 });
sections.forEach(section => observer.observe(section));

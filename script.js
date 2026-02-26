const app = document.getElementById("app");

const caseStudyData = {
  title: "Job Application Tracker",
  author: "Amar Khan",
  sections: [
    {
      id: "problem",
      title: "Problem",
      content:
        "Job seekers struggle to track applications across multiple platforms. Most rely on spreadsheets which lack clarity and usability."
    },
    {
      id: "research",
      title: "Research",
      content:
        "Interviewed 5 graduates. 80% used Excel. Major pain points: no reminders, no status visualization, and messy tracking."
    },
    {
      id: "wireframes",
      title: "Wireframes",
      content:
        "Designed low-fidelity Kanban layout focusing on clarity and minimalism."
    },
    {
      id: "final",
      title: "Final Design",
      content:
        "Built a clean dashboard with status columns, drag-and-drop interaction, and responsive layout."
    },
    {
      id: "lessons",
      title: "Lessons Learned",
      content:
        "Research before design. Keep UI simple. Iterate based on feedback."
    }
  ]
};

/* ---------- CREATE HEADER ---------- */

function createHeader() {
  const header = document.createElement("header");

  header.innerHTML = `
    <h1>${caseStudyData.title}</h1>
    <p>UI/UX Case Study by ${caseStudyData.author}</p>
    <button id="startBtn">View Case Study</button>
  `;

  app.appendChild(header);

  document.getElementById("startBtn").addEventListener("click", () => {
    document.getElementById(caseStudyData.sections[0].id)
      .scrollIntoView({ behavior: "smooth" });
  });
}

/* ---------- CREATE NAVIGATION ---------- */

function createNav() {
  const nav = document.createElement("nav");

  caseStudyData.sections.forEach(section => {
    const link = document.createElement("a");
    link.textContent = section.title;
    link.href = `#${section.id}`;
    nav.appendChild(link);
  });

  app.appendChild(nav);
}

/* ---------- CREATE SECTIONS ---------- */

function createSections() {
  caseStudyData.sections.forEach(section => {
    const sec = document.createElement("section");
    sec.id = section.id;

    sec.innerHTML = `
      <h2>${section.title}</h2>
      <div class="card">${section.content}</div>
    `;

    app.appendChild(sec);
  });
}

/* ---------- SCROLL ANIMATION ---------- */

function revealOnScroll() {
  const sections = document.querySelectorAll("section");

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
      }
    });
  }, { threshold: 0.2 });

  sections.forEach(section => {
    observer.observe(section);
  });
}

/* ---------- INITIALIZE APP ---------- */

function init() {
  createHeader();
  createNav();
  createSections();
  revealOnScroll();
}

init();
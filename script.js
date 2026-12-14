// =========================
// 1. Mobile Navigation Menu
// =========================
const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector("#primary-nav");
const navLinks = document.querySelectorAll(".nav-links a, .nav-cta");

/**
 * Open or close the mobile navigation menu and sync accessibility attributes.
 * @param {boolean} [forceState] - Optional explicit open state (true = open, false = close).
 */
function toggleMobileMenu(forceState) {
  if (!menuToggle || !navMenu) return;

  const isOpen =
    typeof forceState === "boolean"
      ? navMenu.classList.toggle("open", forceState)
      : navMenu.classList.toggle("open");

  menuToggle.classList.toggle("open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
}

if (menuToggle && navMenu) {
  // Toggle menu when the hamburger button is clicked
  menuToggle.addEventListener("click", () => {
    toggleMobileMenu();
  });

  // Close the mobile menu after selecting any navigation link
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (navMenu.classList.contains("open")) {
        toggleMobileMenu(false);
      }
    });
  });

  // Allow keyboard users to close the mobile menu with Escape
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navMenu.classList.contains("open")) {
      toggleMobileMenu(false);
      menuToggle.focus();
    }
  });

  // Reset mobile menu state when resizing to desktop width
  window.addEventListener("resize", () => {
    if (window.innerWidth >= 768 && navMenu.classList.contains("open")) {
      toggleMobileMenu(false);
    }
  });
}

// =========================
// 2. Projects Data
// =========================
// Each project object includes title, description, tags, and link,
// plus Week 1 metadata (number, status, features) to preserve existing content.
const projects = [
  {
    number: "01",
    status: "In concept",
    title: "AI Placement Prep Portal",
    description:
      "A platform to make technical placement preparation more accessible and interactive for college students.",
    tags: ["JavaScript", "Python", "APIs"],
    features: [
      "AI interview preparation & mock interviews",
      "Coding practice & question recommendations",
      "Resume assistance",
      "Performance tracking & personalised learning",
    ],
    link: "https://github.com/premsankar5119-spec",
    linkLabel: "Follow on GitHub",
  },
  {
    number: "02",
    status: "In concept",
    title: "Interactive SQL Practice",
    description:
      "A hands-on platform that makes learning SQL practical and engaging for beginners.",
    tags: ["HTML/CSS", "SQL", "UI Design"],
    features: [
      "Interactive SQL query editor",
      "Beginner-to-advanced exercises",
      "Query evaluation & instant feedback",
      "Learning modules & progress tracking",
    ],
    link: "https://github.com/premsankar5119-spec",
    linkLabel: "Follow on GitHub",
  },
  {
    number: "03",
    status: "You’re looking at it",
    title: "Developer Portfolio",
    description:
      "A personal website that shows my identity as a developer and grows as I do.",
    tags: ["HTML/CSS", "JavaScript", "Responsive"],
    features: [
      "Introduction & skills",
      "Projects & coding journey",
      "Certifications & achievements",
      "Contact information",
    ],
    link: "#top",
    linkLabel: "View live site",
  },
];

// =========================
// 3. Dynamic Project Rendering
// =========================
const projectsGrid = document.querySelector("#projects-grid");
const projectsCount = document.querySelector("#projects-count");
const filterButtons = document.querySelectorAll(".filter-btn");

/**
 * Dynamically render project cards into #projects-grid.
 * @param {Array<Object>} projectList - The array of projects to render.
 */
function renderProjects(projectList = projects) {
  if (!projectsGrid) return;

  // Update visible count text for clarity and screen readers
  if (projectsCount) {
    const noun = projectList.length === 1 ? "project" : "projects";
    projectsCount.textContent = `Showing ${projectList.length} ${noun}`;
  }

  // Fallback message if a filter matches zero projects
  if (projectList.length === 0) {
    projectsGrid.innerHTML = `
      <div class="card">
        <h3>No matching projects</h3>
        <p>Select another category to explore Prem’s projects.</p>
      </div>
    `;
    return;
  }

  // Convert each project object into an HTML card string using map() and template literals
  const cardsHTML = projectList
    .map((project) => {
      const isExternal = project.link.startsWith("http");
      const linkAttributes = isExternal
        ? 'target="_blank" rel="noopener noreferrer"'
        : "";

      const featuresHTML = project.features
        .map((feature) => `<li>${feature}</li>`)
        .join("");

      const tagsHTML = project.tags
        .map((tag) => `<span class="chip">${tag}</span>`)
        .join("");

      return `
        <article class="card project-card">
          <div class="card-top">
            <div class="num">${project.number}</div>
            <span class="status">${project.status}</span>
          </div>
          <h3>${project.title}</h3>
          <p>${project.description}</p>
          <ul class="f">${featuresHTML}</ul>
          <div class="chips">${tagsHTML}</div>
          <div class="card-footer">
            <a class="project-link" href="${project.link}" ${linkAttributes}>
              ${project.linkLabel} <span aria-hidden="true">→</span>
            </a>
          </div>
        </article>
      `;
    })
    .join("");

  projectsGrid.innerHTML = cardsHTML;
}

// =========================
// 4. Project Filtering
// =========================
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedFilter = button.dataset.filter;

    // Update active styling and aria-pressed state across all filter buttons
    filterButtons.forEach((btn) => {
      const isActive = btn === button;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });

    // Use array.filter() to filter projects by tag, or return all projects for "All"
    const filteredProjects =
      selectedFilter === "All"
        ? projects
        : projects.filter((project) => project.tags.includes(selectedFilter));

    renderProjects(filteredProjects);
  });
});

// Initial render on page load
renderProjects(projects);

// ===== Typewriter effect =====
var app = document.getElementById('app');
var typewriter = new Typewriter(app, { loop: true });
typewriter
  .typeString('Engineering.')
  .pauseFor(2500)
  .deleteAll()
  .typeString('Web Development.')
  .pauseFor(2500)
  .deleteAll()
  .typeString('Problem Solving.')
  .pauseFor(2500)
  .start();

// ===== GSAP animation =====
var tl = new TimelineMax({ repeat: -1 });
tl.to(".imgdiv", 0.10, { yoyo: true, repeat: 1 })
  .to(".imgdiv", 0.9, { y: -20, yoyo: true, repeat: 1 });

// ===== DOMContentLoaded =====
document.addEventListener('DOMContentLoaded', () => {
  const menuBtn = document.getElementById('menu-btn');
  const navContent = document.getElementById('nav-content');
  const navLinks = document.querySelectorAll('.nav-content a');
  const themeBtn = document.getElementById('theme-toggle');
  const body = document.body;

//   const menuBtn = document.getElementById('menu-btn');
// const navContent = document.getElementById('nav-content');


  // ===== Load saved theme =====
  if (localStorage.getItem("theme") === "dark") {
    body.classList.add("dark-mode");
    themeBtn.textContent = "☀️";
  } else {
    body.classList.add("light-mode");
    themeBtn.textContent = "🌙";
  }

  // ===== Navbar toggle =====
  // menuBtn.addEventListener("click", () => {
  //   navContent.classList.toggle("show");

  //   // Toggle button symbol ☰ / ✖
  //   menuBtn.textContent = menuBtn.textContent === "☰" ? "✖" : "☰";
  // });

  menuBtn.addEventListener("click", () => {
  console.log("Clicked menu"); // check if event triggers
  navContent.classList.toggle("show");
});

  // ===== Auto-close nav on link click (mobile) =====
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navContent.classList.remove('show');
      menuBtn.textContent = "☰";
    });
  });

  // ===== Theme toggle =====
  themeBtn.addEventListener("click", () => {
    if (body.classList.contains("light-mode")) {
      body.classList.replace("light-mode", "dark-mode");
      themeBtn.textContent = "☀️";
      localStorage.setItem("theme", "dark");
    } else {
      body.classList.replace("dark-mode", "light-mode");
      themeBtn.textContent = "🌙";
      localStorage.setItem("theme", "light");
    }
  });

  // ===== Smooth scroll =====
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
});



//https://raw.githubusercontent.com/shivanidighe01/portfolio-data/refs/heads/main/project.json

const projectsContainer = document.getElementById("projects-container");

// Fetch JSON from API
async function fetchProjects() {
  try {
    const response = await fetch("https://raw.githubusercontent.com/shivanidighe01/portfolio-data/refs/heads/main/project.json");
    const projects = await response.json();
    displayProjects(projects);
  } catch (error) {
    console.error("Error loading projects:", error);
  }
}

// Generate flip cards dynamically
function displayProjects(projects) {
  projectsContainer.innerHTML = "";
  projects.forEach(project => {
    const card = document.createElement("div");
    card.className = "project-card";

    card.innerHTML = `
      <div class="project-card-inner">
        <!-- Front -->
        <div class="project-card-front">
          <div class="project-image">
            <img src="${project.image}" alt="${project.title}" />
          </div>
          <div class="project-info">
            <h3 class="project-title">${project.title}</h3>
            <p class="project-tech">${project.tech.join(", ")}</p>
            <div class="project-links">
              ${project.live ? `<a href="${project.live}" target="_blank">LIVE</a>` : ""}
              <a href="${project.link}" target="_blank">CODE</a>
            </div>
          </div>
        </div>
        <!-- Back -->
        <div class="project-card-back">
          <p>${project.description}</p>
        </div>
      </div>
    `;
    projectsContainer.appendChild(card);
  });
}

// Initialize
fetchProjects();

// Optional: Theme toggle
const themeBtn = document.getElementById("theme-toggle");
const body = document.body;

themeBtn.addEventListener("click", () => {
  body.classList.toggle("dark");
  localStorage.setItem("theme", body.classList.contains("dark") ? "dark" : "light");
});

// Load saved theme
if (localStorage.getItem("theme") === "dark") {
  body.classList.add("dark");
}

// After fetching projects and rendering
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('click', () => {
    card.querySelector('.project-card-inner').classList.toggle('is-flipped');
  });
});

// Portfolio data: edit these arrays to personalise the page.
const skills = ["HTML5", "C", "Java", "Python", "Git & GitHub", "SQL"];

const projects = [
  {
    title: "culture preservation",
    type: "Web",
    description: "a website which preserves the indian culture",
    image: "images/applogo.png",
    alt: "image",
    link: "https://github.com/asmi-cs/kalavirasat.git"
  },
  {
    title: "Budget management",
    type: "web",
    description: "A beginner-friendly java project built to analyse the basic concepts",
    image: "images/budget.jpg",
    alt: "image",
    link: "https://github.com/asmi-cs/Smart-Expense-Tracker.git"
  },
  {
    title: "resource management",
    type: "Web",
    description: "A simple website managing the resources",
    image: "images/resource.jpg",
    alt: "image",
    link: "https://github.com/asmi-cs/resource_management.git"
  }
];

// Show a greeting based on the current local time.
const hour = new Date().getHours();
let timeGreeting;
if (hour < 12) {
  timeGreeting = "Good morning";
} else if (hour < 17) {
  timeGreeting = "Good afternoon";
} else {
  timeGreeting = "Good evening";
}
document.getElementById("greeting").innerHTML = `${timeGreeting}, I'm <span>ASMITHA LEKKALA</span>`;

// Insert the current year automatically.
document.getElementById("year").textContent = new Date().getFullYear();

// Generate skill cards using an array and a loop.
const skillsGrid = document.getElementById("skillsGrid");
skills.forEach((skill) => {
  const card = document.createElement("div");
  card.className = "skill-card";
  card.innerHTML = `<span>✦</span>${skill}`;
  skillsGrid.appendChild(card);
});

// Render project cards. The confirm box is shown before opening an external link.
const projectsGrid = document.getElementById("projectsGrid");
function renderProjects(filter = "All") {
  projectsGrid.innerHTML = "";
  const visibleProjects = projects.filter((project) => filter === "All" || project.type === filter);

  visibleProjects.forEach((project) => {
    const article = document.createElement("article");
    article.className = "project-card";
    article.innerHTML = `
      <img src="${project.image}" alt="${project.alt}">
      <div class="project-content">
        <span class="project-type">${project.type}</span>
        <h3>${project.title}</h3>
        <p>${project.description}</p>
        <a class="project-link" href="${project.link}" target="_blank" rel="noopener noreferrer">View project ↗</a>
      </div>`;
    article.querySelector("a").addEventListener("click", (event) => {
      const shouldOpen = confirm(`You are leaving this portfolio to view: ${project.title}. Continue?`);
      if (!shouldOpen) event.preventDefault();
    });
    projectsGrid.appendChild(article);
  });
}
renderProjects();

// Bonus: filter projects by category.
document.querySelectorAll(".filter-btn").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelector(".filter-btn.active")?.classList.remove("active");
    button.classList.add("active");
    renderProjects(button.dataset.filter);
  });
});

// Toggle between light and dark themes.
const themeBtn = document.getElementById("themeBtn");
themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");
  themeBtn.textContent = isDark ? "Light mode" : "Dark mode";
});

// Validate the contact form before displaying a success message.
const form = document.getElementById("contactForm");
const formMsg = document.getElementById("formMsg");
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const message = form.msg.value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (name.length < 3) {
    formMsg.textContent = "Please enter a name with at least 3 characters.";
  } else if (!emailPattern.test(email)) {
    formMsg.textContent = "Please enter a valid email address.";
  } else if (message.length < 10) {
    formMsg.textContent = "Your message must contain at least 10 characters.";
  } else {
    formMsg.textContent = `Thank you, ${name}! Your message is ready to send.`;
    form.reset();
  }
});

// Show Back to Top only after the page has been scrolled more than 300px.
const backToTop = document.getElementById("backToTop");
window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    backToTop.classList.add("visible");
  } else {
    backToTop.classList.remove("visible");
  }
});
backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// One unobtrusive welcome message on page load.
//window.addEventListener("load", () => {
 // alert("Welcome! Thanks for visiting my portfolio.");
//});


console.log("Portfolio JavaScript is working!");

// MOBILE MENU

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("open");
    });
}

// PROJECT DATA

const projects = [
    {
        title: "Quiz Website",
        description: "An interactive quiz website developed with HTML, CSS, PHP and MySQL.",
        tags: ["HTML", "CSS", "PHP", "MySQL"],
        link: "https://github.com/rithi7ka/quiz-website"
    },
    {
        title: "Sample Portfolio",
        description: "A personal portfolio website designed to showcase profile information and projects.",
        tags: ["HTML", "CSS", "JavaScript"],
        link: "https://rithi7ka.github.io/sample-portfolio/"
    },
    {
        title: "Web Hosting using AWS",
        description: "A practical cloud project involving website hosting using Amazon EC2 and VPC configuration.",
        tags: ["AWS", "EC2", "VPC"],
        link: "https://github.com/rithi7ka/aws-capstone-project"
    }
];

// PROJECT CONTAINER

const projectContainer = document.querySelector(".project-container");

// DISPLAY AND FILTER PROJECTS

function renderProjects(filter = "all") {

    const filteredProjects = filter === "all"
        ? projects
        : projects.filter(project => {

            if (filter === "HTML/CSS") {
                return project.tags.includes("HTML") ||
                       project.tags.includes("CSS");
            }

            return project.tags.includes(filter);
        });

    projectContainer.innerHTML = filteredProjects.map((project, index) => `
        <div class="project-card">

            <div class="project-number">
                ${String(index + 1).padStart(2, "0")}
            </div>

            <h2>${project.title}</h2>

            <p>${project.description}</p>

            <div class="project-tags">
                ${project.tags.map(tag => `<span>${tag}</span>`).join("")}
            </div>

            <a href="${project.link}" target="_blank" rel="noopener noreferrer">
                View Project ↗
            </a>

        </div>
    `).join("");
}

// FILTER BUTTONS

const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        const filter = button.dataset.filter;

        renderProjects(filter);

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

    });

});

// DISPLAY ALL PROJECTS INITIALLY

renderProjects();

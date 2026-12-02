
const projectData = {
    baitraze: {
        title: "Baitraze",
        subtitle: "Financial Accountability and Expense Management Platform",
        status: "LIVE DEMO AVAILABLE · IN DEVELOPMENT",
        markdown: "projects/baitraze.md",
        live: "https://baitraze.netlify.app/",
        github: "https://github.com/realjeffvictor/baitraze"
    },

    "ai-learning-lab": {
        title: "AI Learning Lab",
        subtitle: "A Practical Self-Learning Platform for AI Engineering",
        status: "IN DEVELOPMENT",
        markdown: "projects/ai-learning-lab.md",
        github: "https://github.com/realjeffvictor/AI-Learning-Lab"
    },

    "sabi-studio": {
        title: "Sabi Studio",
        subtitle: "AI Video Creation for African Storytellers",
        status: "IN DEVELOPMENT · WORKING TITLE",
        markdown: "projects/sabi-studio.md",
        github: "https://github.com/realjeffvictor/sabi-studio"
    },

    scriptit: {
        title: "ScriptIt",
        subtitle: "AI-Assisted Screenwriting and Film Pre-Production",
        status: "IN DEVELOPMENT",
        markdown: "projects/scriptit.md",
        github: "https://github.com/realjeffvictor/ScriptIt"
    }
};

const projectTitle = document.getElementById("project-title");
const projectSubtitle = document.getElementById("project-subtitle");
const projectStatus = document.getElementById("project-status");
const projectContent = document.getElementById("project-content");
const projectActions = document.getElementById("project-actions");

function showProjectError(message) {
    projectContent.innerHTML = "";

    const errorBox = document.createElement("div");
    errorBox.className = "project-error";

    const heading = document.createElement("h2");
    heading.textContent = "Project unavailable";

    const paragraph = document.createElement("p");
    paragraph.textContent = message;

    const link = document.createElement("a");
    link.href = "index.html#work";
    link.className = "button button-primary";
    link.textContent = "Return to projects";

    errorBox.append(heading, paragraph, link);
    projectContent.appendChild(errorBox);
}

function createProjectAction(label, url, isPrimary = false) {
    const link = document.createElement("a");

    link.className = isPrimary
        ? "project-action primary"
        : "project-action";

    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = label + " ↗";

    projectActions.appendChild(link);
}

async function loadProject() {
    const params = new URLSearchParams(window.location.search);
    const projectKey = params.get("project");
    const project = projectData[projectKey];

    if (!project) {
        projectTitle.textContent = "Project not found";
        projectSubtitle.textContent = "The requested project could not be identified.";
        projectStatus.textContent = "UNAVAILABLE";
        showProjectError("Please return to the projects section and select a project.");
        return;
    }

    document.title = project.title + " | Jeff Victor";

    projectTitle.textContent = project.title;
    projectSubtitle.textContent = project.subtitle;
    projectStatus.textContent = project.status;

    projectActions.innerHTML = "";

    if (project.live) {
        createProjectAction("View live application", project.live, true);
    }

    createProjectAction("View GitHub repository", project.github);

    try {
        if (!window.marked || !window.DOMPurify) {
            throw new Error("The Markdown display libraries could not be loaded. Check your internet connection and refresh the page.");
        }

        const response = await fetch(project.markdown);

        if (!response.ok) {
            throw new Error("The project description file could not be found. Check that the Markdown file exists in the projects folder.");
        }

        const markdown = await response.text();
        const html = window.marked.parse(markdown);

        projectContent.innerHTML = window.DOMPurify.sanitize(html);

        projectContent.querySelectorAll("a").forEach(function(link) {
            link.target = "_blank";
            link.rel = "noopener noreferrer";
        });

    } catch (error) {
        showProjectError(error.message);
    }
}

loadProject();


document.addEventListener("DOMContentLoaded", function() {
    const projects = [
        "baitraze",
        "ai-learning-lab",
        "sabi-studio",
        "scriptit"
    ];

    const projectCards = document.querySelectorAll(".project-card");

    projectCards.forEach(function(card, index) {
        const projectName = projects[index];

        if (!projectName) return;

        const projectLink = card.querySelector(".project-link");

        if (!projectLink) return;

        const link = document.createElement("a");

        link.className = "project-link";
        link.href = "project.html?project=" + projectName;
        link.textContent = "View project ";

        const arrow = document.createElement("span");
        arrow.textContent = "↗";

        link.appendChild(arrow);
        projectLink.replaceWith(link);
    });
});

const button = document.getElementById("projectsBtn");

button.addEventListener("click", function () {
  document.getElementById("projects").scrollIntoView({
    behavior: "smooth"
  });
});
fetch("/api/projects")
  .then(response => response.json())
  .then(projects => {
    const list = document.getElementById("projectList");

    projects.forEach(project => {
      const card = document.createElement("article");
      const title = document.createElement("h3");
      const description = document.createElement("p");

      title.textContent = project.title;
      description.textContent = project.description;

      card.append(title, description);
      list.appendChild(card);
    });
  })
  .catch(error => console.error("Could not load projects:", error));
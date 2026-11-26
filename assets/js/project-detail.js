// Datos mínimos de las fichas, sin añadir información no facilitada.
const projectDetails = {
    mesala: { title: "Mésala", statusKey: "pendingInfo", detailKey: "mesalaDetail", technologies: [] },
    xindex: { title: "XindeX", statusKey: "availableInfo", detailKey: "xindexDetail", technologies: ["Python", "Flask", "SQLite3", "JavaScript", "Bootstrap"] },
    mytkinter: { title: "MyTkinter", statusKey: "pendingInfo", detailKey: "mytkinterDetail", technologies: [] },
    cajas: { title: "Cajas", statusKey: "availableInfo", detailKey: "cajasDetail", technologies: ["Python", "Listas", "Tuplas"] }
};

const projectId = document.body.dataset.project;
const project = projectDetails[projectId];

if (project) {
    document.querySelector("[data-project-title]").textContent = project.title;
    document.title = `${project.title} | David Quesada Heredia`;
    document.querySelector("[data-project-status]").dataset.i18n = project.statusKey;
    document.querySelector("[data-project-copy]").dataset.i18n = project.detailKey;

    const list = document.querySelector("[data-project-technologies]");
    project.technologies.forEach((technology) => {
        const item = document.createElement("li");
        item.textContent = technology;
        list.appendChild(item);
    });

    // Reaplica el idioma después de preparar el contenido dinámico.
    setLanguage(localStorage.getItem("curriculum-language") || "es");
}

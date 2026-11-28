// Datos verificados en los repositorios de cada proyecto.
const projectDetails = {
    mesala: {
        title: "Mésala", statusKey: "availableInfo", detailKey: "mesalaDetail",
        repository: "https://github.com/deividqh/mesala",
        appSource: "https://deividqh.github.io/mesala/cliente_web/mesala.html",
        technologies: [
            { name: "HTML", type: "markup" }, { name: "CSS", type: "style" },
            { name: "JavaScript", type: "language" }, { name: "Bootstrap", type: "frontend" },
            { name: "Node.js", type: "runtime" }
        ]
    },
    xindex: {
        title: "XindeX Franky", statusKey: "availableInfo", detailKey: "xindexDetail",
        repository: "https://github.com/deividqh/xindex_franky", runTitleKey: "consoleTitle", runCopyKey: "xindexRunCopy",
        commands: `git clone https://github.com/deividqh/xindex_franky.git
cd xindex_franky
py -3.12 -m venv .venv
.\\.venv\\Scripts\\Activate.ps1
python -m pip install colorama pyfiglet
python over_main.py`,
        technologies: [
            { name: "Python", type: "language" }, { name: "Colorama", type: "tool" },
            { name: "pyfiglet", type: "tool" }, { name: "CLI", type: "terminal" }
        ]
    },
    mytkinter: {
        title: "UI_TK", statusKey: "availableInfo", detailKey: "mytkinterDetail",
        repository: "https://github.com/deividqh/ui_tk", runTitleKey: "requirementsTitle", runCopyKey: "mytkinterRunCopy",
        commands: `git clone https://github.com/deividqh/ui_tk.git
cd ui_tk
py -3.13 -m venv .venv
.\\.venv\\Scripts\\python.exe -m pip install -r requirements.txt
.\\.venv\\Scripts\\python.exe -m pip install matplotlib
.\\.venv\\Scripts\\python.exe main.py`,
        technologies: [
            { name: "Python", type: "language" }, { name: "Tkinter", type: "frontend" },
            { name: "NumPy", type: "tool" }, { name: "pandas", type: "tool" },
            { name: "Matplotlib", type: "tool" }
        ]
    },
    cajas: {
        title: "Cajas", statusKey: "availableInfo", detailKey: "cajasDetail",
        repository: "https://github.com/deividqh/Cajas", runTitleKey: "consoleTitle", runCopyKey: "cajasRunCopy",
        commands: `git clone https://github.com/deividqh/Cajas.git
cd Cajas
python --version
python over_main_Cajas.py`,
        technologies: [{ name: "Python", type: "language" }, { name: "CLI", type: "terminal" }]
    }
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
        item.className = `stack-tag stack-tag--${technology.type}`;
        item.textContent = technology.name;
        list.appendChild(item);
    });

    // Añade los enlaces externos verificados.
    const actions = document.querySelector("[data-project-actions]");
    const repositoryLink = document.createElement("a");
    repositoryLink.className = "detail-action";
    repositoryLink.href = project.repository;
    repositoryLink.target = "_blank";
    repositoryLink.rel = "noopener";
    repositoryLink.dataset.i18n = "sourceCode";
    actions.appendChild(repositoryLink);

    if (project.appSource) {
        const appLink = document.createElement("a");
        appLink.className = "detail-action detail-action--primary";
        appLink.href = project.appSource;
        appLink.target = "_blank";
        appLink.rel = "noopener";
        appLink.dataset.i18n = "appCode";
        actions.appendChild(appLink);
    }

    if (project.noteKey) {
        const note = document.querySelector("[data-project-note]");
        note.hidden = false;
        note.dataset.i18n = project.noteKey;
    }

    // Muestra los pasos reales de instalación en los proyectos ejecutables.
    if (project.commands) {
        const runPanel = document.querySelector("[data-run-panel]");
        runPanel.hidden = false;
        runPanel.querySelector("[data-run-title]").dataset.i18n = project.runTitleKey;
        runPanel.querySelector("[data-run-copy]").dataset.i18n = project.runCopyKey;
        runPanel.querySelector("[data-run-commands]").textContent = project.commands;
    }

    // Reaplica el idioma después de preparar el contenido dinámico.
    setLanguage(localStorage.getItem("curriculum-language") || "es");
}

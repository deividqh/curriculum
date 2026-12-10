// Carga el README original y lo presenta dentro de la ficha del proyecto.
async function loadProjectReadme() {
    const readme = document.querySelector("[data-readme]");
    const status = document.querySelector("[data-readme-status]");
    if (!readme || !status) return;

    try {
        const response = await fetch(readme.dataset.readme);
        if (!response.ok) throw new Error(`README ${response.status}`);

        const markdown = await response.text();
        readme.innerHTML = marked.parse(markdown);
        cleanReadme(readme);
        updateReadmeLinks(readme);
        readme.hidden = false;
        status.hidden = true;
    } catch (error) {
        console.error("No se pudo cargar el README:", error);
        status.dataset.i18n = "readmeError";
        setLanguage(document.documentElement.lang);
    }
}

// El README procede de repositorios conocidos, pero se eliminan elementos ejecutables.
function cleanReadme(readme) {
    readme.querySelectorAll("script, iframe, object, embed").forEach((element) => element.remove());
    readme.querySelectorAll("*").forEach((element) => {
        [...element.attributes].forEach((attribute) => {
            if (attribute.name.startsWith("on")) element.removeAttribute(attribute.name);
        });
    });
}

// Convierte las rutas relativas del README en enlaces válidos al repositorio.
function updateReadmeLinks(readme) {
    const repository = readme.dataset.repository;
    const rawRepository = readme.dataset.rawRepository;

    readme.querySelectorAll("a[href]").forEach((link) => {
        const href = link.getAttribute("href");
        if (href.startsWith("#")) return;
        const url = new URL(href, repository);
        if (!["http:", "https:", "mailto:"].includes(url.protocol)) {
            link.removeAttribute("href");
            return;
        }
        link.href = url;
        link.target = "_blank";
        link.rel = "noopener";
    });

    readme.querySelectorAll("img[src]").forEach((image) => {
        const url = new URL(image.getAttribute("src"), rawRepository);
        if (!["http:", "https:"].includes(url.protocol)) {
            image.remove();
            return;
        }
        image.src = url;
    });
}

loadProjectReadme();

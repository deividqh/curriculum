// Textos comunes y específicos de cada vista.
const translations = {
    es: {
        skip: "Saltar al contenido", navHome: "Inicio", navProjects: "Proyectos", navCertificates: "Títulos",
        footerText: "Currículum web · Frontend puro", heroEyebrow: "Trayectoria profesional orientada a informática",
        heroSummary: "Técnico Superior en Administración de Sistemas Informáticos con experiencia en aplicaciones de gestión, bases de datos, programación bancaria y docencia.",
        heroCard: "Desarrollo de software · Automatización de tareas · Organización de datos", viewProfile: "Ver perfil",
        profileLabel: "Perfil", profileTitle: "Una visión técnica cercana al usuario",
        profileCopy: "He trabajado con Visual Basic 6.0, VBA, Excel y Access en soluciones para necesidades reales de empresas y entidades, y he desarrollado proyectos personales con Python, Flask, SQLite3, JavaScript y Bootstrap. Mi trayectoria como profesor de informática y responsable de un negocio propio aporta capacidad para comprender procesos, comunicar conocimientos técnicos y atender a usuarios y clientes.",
        experienceLabel: "Experiencia", experienceTitle: "Experiencia aplicada", bankTitle: "Programación bancaria",
        bankCopy: "Programador en DAESA, dentro de la factoría de software del Banco Popular y en el proyecto Partenón de Banesto. Trabajo de actualización, soporte, incidencias, migración y adaptación de aplicaciones con COBOL, CICS, Easytrieve y DB2.",
        gaiaCopy: "Profesor de informática y desarrollador de una aplicación de aula en Visual Basic 6.0 para asistencia, inventario, eventos, informes y seguimiento del alumnado.",
        since2012: "Desde 2012", forjaCopy: "Fundador y responsable de negocio. Desarrollo de una herramienta de gestión en Excel y VBA, creación de la web en WordPress, contenidos digitales, atención a clientes, logística y dirección de equipos pequeños.",
        skillsLabel: "Capacidades", skillsTitle: "Del análisis a una solución utilizable", skillData: "Organización de datos",
        skillDataCopy: "Diseño de bases de datos, migraciones de Excel a Access, formularios, operaciones CRUD, informes y cuadros de mando.",
        skillUser: "Atención al usuario", skillUserCopy: "Comprensión de solicitudes, explicación de herramientas y acompañamiento durante su aprendizaje y uso.",
        skillDev: "Desarrollo", skillDevCopy: "Soluciones de gestión, automatización y proyectos personales con tecnologías de escritorio, Python y web.",
        skillTeam: "Coordinación", skillTeamCopy: "Organización del trabajo, toma de decisiones y dirección de equipos de tres o cuatro personas.",
        projectsLabel: "Proyectos", projectsTitle: "Proyectos personales y web", viewProjects: "Explorar proyectos",
        projectPageTitle: "Proyectos", projectPageCopy: "Una selección de desarrollos personales. Cada ficha recoge únicamente la información disponible en la documentación del currículum.",
        mesalaShort: "Proyecto incluido en el portfolio. Descripción técnica pendiente de incorporar.",
        xindexShort: "Servidor Flask en Python, base de datos SQLite3 e interfaz con JavaScript y Bootstrap.",
        mytkinterShort: "Proyecto incluido en el portfolio. Descripción técnica pendiente de incorporar.",
        cajasShort: "Proyecto en Python para crear estructuras dinámicas sobre listas y tuplas.",
        certificatePageTitle: "Títulos y formación", certificatePageCopy: "Documentación académica y formación complementaria disponible en el archivo del proyecto.",
        mainDegree: "Titulación principal", degreeName: "Técnico Superior en Administración de Sistemas Informáticos", additionalTraining: "Formación complementaria acreditada",
        backProjects: "Volver a proyectos", availableInfo: "Información disponible", pendingInfo: "Información pendiente",
        mesalaDetail: "Mésala forma parte de la selección de proyectos indicada para este portfolio. La documentación facilitada no contiene todavía una descripción funcional o técnica del proyecto.",
        xindexDetail: "Proyecto con un servidor Flask en Python, base de datos SQLite3 y uso de JavaScript y Bootstrap.",
        mytkinterDetail: "MyTkinter forma parte de la selección de proyectos indicada para este portfolio. La documentación facilitada no contiene todavía una descripción funcional o técnica del proyecto.",
        cajasDetail: "Proyecto en Python para la creación de estructuras dinámicas sobre listas y tuplas."
    },
    en: {
        skip: "Skip to content", navHome: "Home", navProjects: "Projects", navCertificates: "Certificates",
        footerText: "Web résumé · Pure frontend", heroEyebrow: "Professional career focused on IT",
        heroSummary: "Higher Technician in Computer Systems Administration with experience in management applications, databases, banking software and teaching.",
        heroCard: "Software development · Task automation · Data organisation", viewProfile: "View profile",
        profileLabel: "Profile", profileTitle: "A technical outlook close to the user",
        profileCopy: "I have worked with Visual Basic 6.0, VBA, Excel and Access on solutions for real business and organisational needs, and developed personal projects with Python, Flask, SQLite3, JavaScript and Bootstrap. My experience as an IT teacher and owner of my own business helps me understand processes, communicate technical knowledge and support users and clients.",
        experienceLabel: "Experience", experienceTitle: "Applied experience", bankTitle: "Banking software",
        bankCopy: "Programmer at DAESA, within Banco Popular's software factory and Banesto's Partenón project. Application updates, support, incident resolution, migration and adaptation using COBOL, CICS, Easytrieve and DB2.",
        gaiaCopy: "IT teacher and developer of a Visual Basic 6.0 classroom application for attendance, inventory, events, reports and individual student tracking.",
        since2012: "Since 2012", forjaCopy: "Founder and business manager. Development of an Excel and VBA management tool, creation of the WordPress website, digital content, customer service, logistics and small-team management.",
        skillsLabel: "Skills", skillsTitle: "From analysis to a usable solution", skillData: "Data organisation",
        skillDataCopy: "Database design, Excel-to-Access migrations, forms, CRUD operations, reports and dashboards.",
        skillUser: "User support", skillUserCopy: "Understanding requests, explaining tools and assisting people while learning and using them.",
        skillDev: "Development", skillDevCopy: "Management solutions, automation and personal projects using desktop, Python and web technologies.",
        skillTeam: "Coordination", skillTeamCopy: "Work organisation, decision-making and management of teams of three or four people.",
        projectsLabel: "Projects", projectsTitle: "Personal and web projects", viewProjects: "Explore projects",
        projectPageTitle: "Projects", projectPageCopy: "A selection of personal developments. Each page only includes information available in the résumé documentation.",
        mesalaShort: "A project included in the portfolio. Technical description to be added.",
        xindexShort: "Python Flask server, SQLite3 database and an interface using JavaScript and Bootstrap.",
        mytkinterShort: "A project included in the portfolio. Technical description to be added.",
        cajasShort: "Python project for creating dynamic structures using lists and tuples.",
        certificatePageTitle: "Certificates and training", certificatePageCopy: "Academic documentation and supplementary training available in the project archive.",
        mainDegree: "Main qualification", degreeName: "Higher Technician in Computer Systems Administration", additionalTraining: "Accredited supplementary training",
        backProjects: "Back to projects", availableInfo: "Available information", pendingInfo: "Information pending",
        mesalaDetail: "Mésala is part of the project selection specified for this portfolio. The supplied documentation does not yet contain a functional or technical description of the project.",
        xindexDetail: "A project with a Flask server in Python, an SQLite3 database, and JavaScript and Bootstrap.",
        mytkinterDetail: "MyTkinter is part of the project selection specified for this portfolio. The supplied documentation does not yet contain a functional or technical description of the project.",
        cajasDetail: "A Python project for creating dynamic structures using lists and tuples."
    }
};

// Aplica el idioma y conserva la elección durante la navegación.
function setLanguage(language) {
    const selected = translations[language] ? language : "es";
    document.documentElement.lang = selected;
    document.querySelectorAll("[data-i18n]").forEach((element) => {
        const key = element.dataset.i18n;
        if (translations[selected][key]) element.textContent = translations[selected][key];
    });
    document.querySelectorAll("[data-language]").forEach((button) => {
        const isActive = button.dataset.language === selected;
        button.classList.toggle("active", isActive);
        button.setAttribute("aria-pressed", String(isActive));
    });
    localStorage.setItem("curriculum-language", selected);
}

document.querySelectorAll("[data-language]").forEach((button) => {
    button.addEventListener("click", () => setLanguage(button.dataset.language));
});

setLanguage(localStorage.getItem("curriculum-language") || "es");

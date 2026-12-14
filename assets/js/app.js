// Textos comunes y específicos de cada vista.
const translations = {
    es: {
        homeTitle: "David Quesada Heredia | Currículum", homeDescription: "Currículum web de David Quesada Heredia.",
        certificatesTitle: "Títulos | David Quesada Heredia", certificatesDescription: "Títulos y formación de David Quesada Heredia.",
        paperPageTitle: "Currículum en papel | David Quesada Heredia", paperDescription: "Currículum en PDF de David Quesada Heredia.",
        mytkinterTitle: "UI_TK | David Quesada Heredia", mytkinterDescription: "Documentación del proyecto UI_TK de David Quesada Heredia.",
        skip: "Saltar al contenido", navHome: "Inicio", navProjects: "Proyectos", navCertificates: "Titulación", navPrint: "En papel",
        mainNavigation: "Navegación principal", homeLink: "Inicio de David Quesada Heredia", openNavigation: "Abrir navegación",
        languageSelector: "Selector de idioma", switchToSpanish: "Cambiar a español", switchToEnglish: "Cambiar a inglés",
        technicalSummary: "Resumen técnico", technologiesUsed: "Tecnologías utilizadas", competencies: "Competencias",
        footerText: "Currículum web", linkedinProfile: "LinkedIn de David Quesada Heredia (abre en una pestaña nueva)", heroEyebrow: "Trayectoria profesional orientada a informática",
        heroSummary: "Técnico Superior en Administración de Sistemas Informáticos con experiencia en aplicaciones de gestión, bases de datos, programación bancaria y docencia.",
        heroCard: "Primero fui un niño creativo. Luego, programador. Más tarde fundé una empresa de artesanía. Ahora vuelvo a ser programador y creativo. La energía se transforma!", viewProfile: "Ver perfil",
        profileLabel: "Perfil", profileTitle: "Desarrollo técnico y atención directa",
        profileCopy: "He trabajado con Visual Basic 6.0, VBA, Excel y Access en soluciones para necesidades reales de empresas y entidades, y he desarrollado proyectos personales con Python, Node.js, SQLite3, MySQL, JavaScript y Bootstrap. Mi trayectoria como profesor de informática y responsable de un negocio propio aporta capacidad para comprender procesos, comunicar conocimientos técnicos y atender a usuarios y clientes.",
        experienceLabel: "Experiencia", experienceTitle: "Experiencia aplicada", bankTitle: "Programación bancaria",
        bankCopy: "Programador en DAE.SA, dentro de la factoría de software del Banco Popular y en el proyecto Partenón de Banesto. Trabajo de actualización, soporte, incidencias, migración y adaptación de aplicaciones con COBOL, CICS, Easytrieve, DB2 y Lotus Notes.",
        gaiaCopy: "Profesor de informática y desarrollador de una aplicación de aula en Visual Basic 6.0 para asistencia, inventario, eventos, informes y seguimiento del alumnado.",
        localInitiativesCopy: "Migración de datos desde Excel a Access y desarrollo de una aplicación de escritorio en Visual Basic 6.0 para gestionar información y obtener estadísticas e informes de los CAVI de Murcia.",
        since2012: "Desde 2012", forjaCopy: "Fundador y responsable de negocio. Desarrollo de una herramienta de gestión en Excel y VBA, creación de la web en WordPress, contenidos digitales, atención a clientes, logística y dirección de equipos pequeños.",
        skillsLabel: "Capacidades", skillsTitle: "Datos, gestión y desarrollo", skillData: "Bases y procesos",
        skillDataCopy: "Diseño de bases de datos, formularios, operaciones CRUD, informes y KPIs.",
        skillUser: "Atención y formación", skillUserCopy: "Interpretación de consultas, comunicación accesible y orientación al cliente.",
        skillDev: "Desarrollo de soluciones", skillDevCopy: "Creación de herramientas para organizar procesos, automatizar tareas y desarrollar proyectos con Python, escritorio y web.",
        skillTeam: "Coordinación", skillTeamCopy: "Distribución de tareas, decisiones operativas y gestión de equipos de tres o cuatro integrantes.",
        skillTagClients: "Clientes", skillTagCommunication: "Comunicación", skillTagTeaching: "Docencia",
        skillTagOrganisation: "Organización", skillTagDecisions: "Decisiones", skillTagTeams: "Equipos",
        projectsLabel: "Proyectos", projectsTitle: "Desarrollo Propio", viewProjects: "Explorar proyectos",
        projectPageTitle: "Proyectos", projectPageCopy: "Una selección de desarrollos personales basada en la documentación actual de sus repositorios.",
        mesalaShort: "Interfaz web para construir y configurar visualmente el plano de un salón.",
        xindexShort: "Motor de menús jerárquicos para terminal que conecta cada opción con una función de Python.",
        mytkinterShort: "Crea interfaces Tkinter mediante un diccionario de pestañas y una matriz de widgets.",
        cajasShort: "Motor para representar, recorrer y manipular estructuras anidadas desde una interfaz de terminal.", stackPending: "Stack pendiente",
        viewDetails: "Ver ficha", localInstructions: "Ejecución local", consoleInstructions: "Instrucciones de consola", sourceCode: "Ver repositorio", appCode: "Abrir app", openApp: "Abrir app", tryApp: "Probar App",
        consoleTitle: "Usar en la consola", requirementsTitle: "Requisitos y ejecución",
        mesalaNoDeploy: "El repositorio no declara un despliegue público activo. El enlace abre el archivo principal de la aplicación en GitHub.",
        certificatePageTitle: "Títulos y formación", certificatePageCopy: "Documentación académica y formación complementaria disponible en el archivo del proyecto.",
        mainDegree: "Titulación principal", degreeName: "Técnico Superior en Administración de Sistemas Informáticos", additionalTraining: "Formación complementaria acreditada",
        aiSpecialist: "Especialista en Inteligencia Artificial", businessAi: "Inteligencia Artificial Aplicada a la Empresa",
        pythonData: "Desarrollo y Visualización de Datos con Python", pythonProgramming: "Programación en Python",
        webDevelopment: "Creación, Programación y Diseño de Páginas Web", functionalAnalyst: "Analista Funcional",
        internetApps: "Programador de Aplicaciones Internet/Intranet/Extranet", internetServers: "Administrador de Servidores Internet/Intranet/Extranet",
        relationalDatabases: "Programador de Bases de Datos Relacionales",
        backProjects: "Volver a proyectos", availableInfo: "Información disponible", pendingInfo: "Información pendiente",
        mesalaDetail: "Frontend Drag and Drop de mesas, sillas y ornamentos sobre el plano de un salón. Control de mensajes y alergias. La versión Node.js está en desarrollo avanzado.",
        xindexDetail: "XindeX organiza menús jerárquicos y funciones Python en la terminal. Usa la clase Franky para mostrar el índice, mientras el motor gestiona filtros, búsquedas, submenús y procesos independientes.",
        mytkinterDetail: "Conjunto de clases para crear interfaces de escritorio con Tkinter a partir del dibujo de una matriz de widgets.",
        cajasDetail: "Motor en Python que indexa estructuras anidadas, localiza elementos mediante claves únicas y permite consultar o actualizar sus valores desde un menú de terminal.",
        frankyDetail: "Clase Python para crear tablas de terminal  y después poder insertar, consultar y mostrar datos en la terminal con diferentes formatos y estilos  de impresión configurables.",
        projectDemo: "Aplicación interactiva", projectDocumentation: "Documentación del proyecto", readmeLoading: "Cargando README…",
        readmeError: "No se pudo cargar el README. Puedes consultarlo directamente en GitHub.", openFullApp: "Abrir aplicación completa",
        paperTitle: "Currículum en papel", paperCopy: "Versión en PDF preparada para consultar, imprimir o descargar.", downloadCv: "Descargar currículum",
        pdfFallback: "Tu navegador no puede mostrar el PDF. Puedes descargarlo con el botón superior.",
        cajasRunCopy: "Requiere Python 3.12 o superior y no necesita paquetes externos.",
        xindexRunCopy: "Requiere Python 3.12 o superior. Los ejemplos actuales están orientados principalmente a Windows.",
        mytkinterRunCopy: "Aplicación de escritorio para Windows. Necesita Python 3.13 con Tkinter; no se ejecuta dentro del navegador.",
        interactiveConsole: "Consola interactiva",
        interactiveConsoleCopy: "Escribe una opción cuando el programa la solicite. La primera carga puede tardar mientras se prepara Python."
    },
    en: {
        homeTitle: "David Quesada Heredia | Résumé", homeDescription: "Online résumé of David Quesada Heredia.",
        certificatesTitle: "Qualifications | David Quesada Heredia", certificatesDescription: "Qualifications and training completed by David Quesada Heredia.",
        paperPageTitle: "Printable résumé | David Quesada Heredia", paperDescription: "PDF résumé of David Quesada Heredia.",
        mytkinterTitle: "UI_TK | David Quesada Heredia", mytkinterDescription: "Documentation for David Quesada Heredia's UI_TK project.",
        skip: "Skip to content", navHome: "Home", navProjects: "Projects", navCertificates: "Qualifications", navPrint: "Print version",
        mainNavigation: "Main navigation", homeLink: "David Quesada Heredia home", openNavigation: "Open navigation",
        languageSelector: "Language selector", switchToSpanish: "Switch to Spanish", switchToEnglish: "Switch to English",
        technicalSummary: "Technical summary", technologiesUsed: "Technologies used", competencies: "Skills",
        footerText: "Web résumé", linkedinProfile: "David Quesada Heredia on LinkedIn (opens in a new tab)", heroEyebrow: "Professional career focused on IT",
        heroSummary: "Higher Technician in Computer Systems Administration with experience in management applications, databases, banking software and teaching.",
        heroCard: "First I was a creative child. Then, a programmer. Later, I founded a craft business. Now I am a programmer and creative person again. Energy transforms!", viewProfile: "View profile",
        profileLabel: "Profile", profileTitle: "Technical development and direct support",
        profileCopy: "I have worked with Visual Basic 6.0, VBA, Excel and Access on solutions for real business and organisational needs, and developed personal projects with Python, Node.js, SQLite3, MySQL, JavaScript and Bootstrap. My experience as an IT teacher and owner of my own business helps me understand processes, communicate technical knowledge and support users and clients.",
        experienceLabel: "Experience", experienceTitle: "Applied experience", bankTitle: "Banking software",
        bankCopy: "Programmer at DAE.SA, within Banco Popular's software factory and Banesto's Partenón project. Application updates, support, incident resolution, migration and adaptation using COBOL, CICS, Easytrieve, DB2 and Lotus Notes.",
        gaiaCopy: "IT teacher and developer of a Visual Basic 6.0 classroom application for attendance, inventory, events, reports and individual student tracking.",
        localInitiativesCopy: "Data migration from Excel to Access and development of a Visual Basic 6.0 desktop application to manage information and produce statistics and reports for the CAVI centres in Murcia.",
        since2012: "Since 2012", forjaCopy: "Founder and business manager. Development of an Excel and VBA management tool, creation of the WordPress website, digital content, customer service, logistics and small-team management.",
        skillsLabel: "Skills", skillsTitle: "Data, Management and Development", skillData: "Databases and Processes",
        skillDataCopy: "Database design, forms, CRUD operations, reports and KPIs.",
        skillUser: "Support and Training", skillUserCopy: "Interpreting enquiries, accessible communication and a customer-focused approach.",
        skillDev: "Solution Development", skillDevCopy: "Creating tools to organise processes, automate tasks and develop projects with Python, desktop and web technologies.",
        skillTeam: "Coordination", skillTeamCopy: "Task allocation, operational decision-making and management of teams of three or four people.",
        skillTagClients: "Customers", skillTagCommunication: "Communication", skillTagTeaching: "Teaching",
        skillTagOrganisation: "Organisation", skillTagDecisions: "Decisions", skillTagTeams: "Teams",
        projectsLabel: "Projects", projectsTitle: "Independent Development", viewProjects: "Explore projects",
        projectPageTitle: "Projects", projectPageCopy: "A selection of personal developments based on the current documentation in their repositories.",
        mesalaShort: "Web interface for visually building and configuring a room layout.",
        xindexShort: "Hierarchical terminal menu engine that connects each option to a Python function.",
        mytkinterShort: "Builds Tkinter interfaces from a tab dictionary and a widget matrix.",
        cajasShort: "Engine for representing, traversing and manipulating nested structures from a terminal interface.", stackPending: "Stack pending",
        viewDetails: "View details", localInstructions: "Local setup", consoleInstructions: "Terminal instructions", sourceCode: "View repository", appCode: "Open app", openApp: "Open app", tryApp: "Try App",
        consoleTitle: "Use in the terminal", requirementsTitle: "Requirements and setup",
        mesalaNoDeploy: "The repository does not declare an active public deployment. The link opens the application's main file on GitHub.",
        certificatePageTitle: "Certificates and training", certificatePageCopy: "Academic documentation and supplementary training available in the project archive.",
        mainDegree: "Main qualification", degreeName: "Higher Technician in Computer Systems Administration", additionalTraining: "Accredited supplementary training",
        aiSpecialist: "Artificial Intelligence Specialist", businessAi: "Artificial Intelligence Applied to Business",
        pythonData: "Data Development and Visualisation with Python", pythonProgramming: "Python Programming",
        webDevelopment: "Website Creation, Programming and Design", functionalAnalyst: "Functional Analyst",
        internetApps: "Internet/Intranet/Extranet Application Developer", internetServers: "Internet/Intranet/Extranet Server Administrator",
        relationalDatabases: "Relational Database Developer",
        backProjects: "Back to projects", availableInfo: "Available information", pendingInfo: "Information pending",
        mesalaDetail: "Drag-and-drop frontend for placing tables, chairs and decorations on a room layout. It includes message and allergy management. The Node.js version is at an advanced stage of development.",
        xindexDetail: "XindeX organises hierarchical menus and Python functions in the terminal. It uses the Franky class to display the index, while the engine handles filters, searches, submenus and independent processes.",
        mytkinterDetail: "A set of classes for creating Tkinter desktop interfaces from a drawn widget matrix.",
        cajasDetail: "Python engine that indexes nested structures, locates elements by unique keys and lets users read or update their values from a terminal menu.",
        frankyDetail: "Python class for creating terminal tables, allowing you to insert, query, and display data in the console with customizable print formats and styles.",
        projectDemo: "Interactive application", projectDocumentation: "Project documentation", readmeLoading: "Loading README…",
        readmeError: "The README could not be loaded. You can view it directly on GitHub.", openFullApp: "Open full application",
        paperTitle: "Printable résumé", paperCopy: "PDF version ready to view, print or download.", downloadCv: "Download résumé",
        pdfFallback: "Your browser cannot display the PDF. You can download it using the button above.",
        cajasRunCopy: "Requires Python 3.12 or newer and no third-party packages.",
        xindexRunCopy: "Requires Python 3.12 or newer. The current examples primarily target Windows.",
        mytkinterRunCopy: "Windows desktop application. It requires Python 3.13 with Tkinter and cannot run inside the browser.",
        interactiveConsole: "Interactive console",
        interactiveConsoleCopy: "Enter an option when prompted. The first load may take a moment while Python is prepared."
    }
};

// Comprueba si una traducción existe antes de aplicarla.
function getTranslation(language, key) {
    return Object.hasOwn(translations[language], key) ? translations[language][key] : null;
}

// Guarda el idioma sin bloquear la web si el navegador restringe el almacenamiento.
function saveLanguage(language) {
    try {
        localStorage.setItem("curriculum-language", language);
    } catch (error) {
        console.warn("No se pudo guardar el idioma:", error);
    }
}

// Recupera el idioma guardado o utiliza español como opción inicial.
function getSavedLanguage() {
    try {
        return localStorage.getItem("curriculum-language") || "es";
    } catch (error) {
        console.warn("No se pudo recuperar el idioma:", error);
        return "es";
    }
}

// Aplica el idioma y conserva la elección durante la navegación.
function setLanguage(language) {
    const selected = translations[language] ? language : "es";
    document.documentElement.lang = selected;
    document.querySelectorAll("[data-i18n]").forEach((element) => {
        const key = element.dataset.i18n;
        const translation = getTranslation(selected, key);
        if (translation !== null) element.textContent = translation;
    });
    document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
        const key = element.dataset.i18nAriaLabel;
        const translation = getTranslation(selected, key);
        if (translation !== null) element.setAttribute("aria-label", translation);
    });
    document.querySelectorAll("[data-i18n-content]").forEach((element) => {
        const key = element.dataset.i18nContent;
        const translation = getTranslation(selected, key);
        if (translation !== null) element.setAttribute("content", translation);
    });
    document.querySelectorAll("[data-language]").forEach((button) => {
        const isActive = button.dataset.language === selected;
        button.classList.toggle("active", isActive);
        button.setAttribute("aria-pressed", String(isActive));
    });
    saveLanguage(selected);
}

document.querySelectorAll("[data-language]").forEach((button) => {
    button.addEventListener("click", () => setLanguage(button.dataset.language));
});

setLanguage(getSavedLanguage());

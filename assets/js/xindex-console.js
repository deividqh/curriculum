// ■ PyScript necesita un entorno aislado para usar el worker interactivo.
const consoleMount = document.querySelector("[data-console-mount]");
const fileNotice = document.querySelector("[data-file-notice]");
const consoleStatus = document.querySelector("[data-console-status]");
const consoleStatusTitle = document.querySelector("[data-console-status-title]");
const consoleStatusMessage = document.querySelector("[data-console-status-message]");
const terminalTimeout = 90000;

let terminalIsReady = false;

function updateConsoleStatus(title, message, state = "loading") {
    consoleStatus.hidden = false;
    consoleStatus.dataset.state = state;
    consoleStatusTitle.textContent = title;
    consoleStatusMessage.textContent = message;
}

function hideConsoleStatus() {
    terminalIsReady = true;
    consoleStatus.hidden = true;
}

function showConsoleError(error) {
    console.error("No se pudo iniciar la terminal de XindeX:", error);
    updateConsoleStatus(
        "No se pudo iniciar la terminal",
        "Safari no ha podido preparar el worker de Python. Recarga la página o utiliza un navegador actualizado.",
        "error"
    );
}

function showLocalServerInstructions() {
    consoleStatus.hidden = true;
    fileNotice.hidden = false;
}

function startXindexConsole() {
    updateConsoleStatus(
        "Cargando Python...",
        "Descargando el intérprete y preparando los archivos de XindeX Franky."
    );

    const pythonScript = document.createElement("script");
    pythonScript.id = "xindex-console";
    pythonScript.type = "py";
    pythonScript.src = "https://raw.githubusercontent.com/deividqh/xindex_franky/main/over_main.py";
    pythonScript.setAttribute("config", "../pyscript.json");
    pythonScript.setAttribute("terminal", "");
    pythonScript.setAttribute("worker", "");

    pythonScript.addEventListener("py:ready", hideConsoleStatus, { once: true });
    pythonScript.addEventListener("error", showConsoleError, { once: true });
    consoleMount.append(pythonScript);

    window.setTimeout(() => {
        if (!terminalIsReady) {
            showConsoleError(new Error("Tiempo de espera agotado al iniciar PyScript."));
        }
    }, terminalTimeout);
}

async function prepareXindexConsole() {
    if (window.location.protocol === "file:") {
        showLocalServerInstructions();
        return;
    }

    updateConsoleStatus(
        "Preparando terminal...",
        "Activando el entorno seguro necesario para ejecutar Python."
    );

    try {
        if (!window.crossOriginIsolationReady) {
            throw new Error("No se ha cargado el preparador de aislamiento.");
        }

        await window.crossOriginIsolationReady;

        if (!window.crossOriginIsolated) {
            throw new Error("El navegador no está aislado correctamente.");
        }

        startXindexConsole();
    } catch (error) {
        showConsoleError(error);
    }
}

window.addEventListener("unhandledrejection", (event) => {
    if (!terminalIsReady) showConsoleError(event.reason);
});

prepareXindexConsole();

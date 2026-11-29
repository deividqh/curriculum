// ■ PyScript necesita HTTP para descargar archivos y usar el worker interactivo.
const consoleMount = document.querySelector("[data-console-mount]");
const fileNotice = document.querySelector("[data-file-notice]");

function showLocalServerInstructions() {
    fileNotice.hidden = false;
}

function startXindexConsole() {
    const pythonScript = document.createElement("script");
    pythonScript.id = "xindex-console";
    pythonScript.type = "py";
    pythonScript.src = "https://raw.githubusercontent.com/deividqh/xindex_franky/main/over_main.py";
    pythonScript.setAttribute("config", "../pyscript.json");
    pythonScript.setAttribute("terminal", "");
    pythonScript.setAttribute("worker", "");
    consoleMount.append(pythonScript);
}

if (window.location.protocol === "file:") {
    showLocalServerInstructions();
} else {
    startXindexConsole();
}

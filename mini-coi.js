/*! coi-serviceworker v0.1.7 - Guido Zuidhof and contributors, licensed under MIT */
/*! mini-coi - Andrea Giammarchi and contributors, licensed under MIT */
/*! Adaptación local: espera la activación completa antes de iniciar PyScript. */
/*
Es un service worker auxiliar que prepara el aislamiento de seguridad necesario para que el worker de PyScript
pueda comunicarse correctamente con la terminal.
*/

(() => {
    const isPage = typeof document !== "undefined";

    if (isPage) {
        const currentScript = document.currentScript;
        const serviceWorker = navigator.serviceWorker;
        const reloadKey = "xindex-coi-reload";

        function readReloadState() {
            try {
                return sessionStorage.getItem(reloadKey);
            } catch {
                return null;
            }
        }

        function writeReloadState(value) {
            try {
                if (value === null) sessionStorage.removeItem(reloadKey);
                else sessionStorage.setItem(reloadKey, value);
                return true;
            } catch {
                return false;
            }
        }

        function waitUntilActivated(worker) {
            if (!worker || worker.state === "activated") return Promise.resolve();

            return new Promise((resolve, reject) => {
                worker.addEventListener("statechange", () => {
                    if (worker.state === "activated") resolve();
                    if (worker.state === "redundant") reject(new Error("No se pudo activar el service worker."));
                });
            });
        }

        async function prepareCrossOriginIsolation() {
            if (!serviceWorker || !currentScript) {
                throw new Error("Este navegador no permite preparar el entorno seguro de la terminal.");
            }

            const scope = currentScript.getAttribute("scope") || ".";
            const registration = await serviceWorker.register(currentScript.src, { scope });
            const pendingWorker = registration.installing || registration.waiting;

            await waitUntilActivated(pendingWorker);
            await serviceWorker.ready;

            if (window.crossOriginIsolated) {
                writeReloadState(null);
                return true;
            }

            // ■ La nueva página debe cargarse a través del service worker para recibir las cabeceras COOP y COEP.
            if (!serviceWorker.controller || !window.crossOriginIsolated) {
                if (readReloadState() === "pending") {
                    writeReloadState(null);
                    throw new Error("Safari no ha podido activar el aislamiento necesario para ejecutar Python.");
                }

                if (!writeReloadState("pending")) {
                    throw new Error("Safari bloquea el almacenamiento necesario. Recarga la página manualmente.");
                }

                window.location.reload();
                return new Promise(() => {});
            }

            writeReloadState(null);
            return true;
        }

        // ■ La página espera esta promesa antes de crear el worker de PyScript.
        window.crossOriginIsolationReady = prepareCrossOriginIsolation();
        return;
    }

    self.addEventListener("install", () => self.skipWaiting());
    self.addEventListener("activate", (event) => event.waitUntil(self.clients.claim()));
    self.addEventListener("fetch", (event) => {
        const { request } = event;

        if (request.cache === "only-if-cached" && request.mode !== "same-origin") return;

        event.respondWith(fetch(request).then((response) => {
            const { body, status, statusText } = response;

            if (!status || status > 399) return response;

            const headers = new Headers(response.headers);
            headers.set("Cross-Origin-Opener-Policy", "same-origin");
            headers.set("Cross-Origin-Embedder-Policy", "require-corp");
            headers.set("Cross-Origin-Resource-Policy", "cross-origin");

            return new Response(status === 204 ? null : body, { status, statusText, headers });
        }));
    });
})();

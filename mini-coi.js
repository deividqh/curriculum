/*! coi-serviceworker v0.1.7 - Guido Zuidhof and contributors, licensed under MIT */
/*! mini-coi - Andrea Giammarchi and contributors, licensed under MIT */
(({ document: d, navigator: { serviceWorker: s } }) => {
    if (d && s) {
        const { currentScript: c } = d;
        s.register(c.src, { scope: c.getAttribute("scope") || "." }).then((registration) => {
            registration.addEventListener("updatefound", () => location.reload());
            if (registration.active && !s.controller) location.reload();
        });
    } else if (!d) {
        addEventListener("install", () => skipWaiting());
        addEventListener("activate", (event) => event.waitUntil(clients.claim()));
        addEventListener("fetch", (event) => {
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
    }
})(self);

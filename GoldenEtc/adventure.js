// Quest for the Golden etc. Keep one browser history entry per playthrough.
(() => {
    const adventureDirectory = new URL("./", window.location.href);

    function roomDestination(event) {
        const link = event.target instanceof Element && event.target.closest("a[href]");
        if (!link || link.hasAttribute("download")) {
            return null;
        }

        const destination = new URL(link.href, document.baseURI);
        if (destination.protocol !== adventureDirectory.protocol ||
            destination.host !== adventureDirectory.host ||
            new URL("./", destination).pathname !== adventureDirectory.pathname ||
            !/^page[0-9]+\.html?$/i.test(destination.pathname.split("/").pop())) {
            return null;
        }

        return destination;
    }

    document.addEventListener("click", (event) => {
        if (event.defaultPrevented || event.button !== 0) {
            return;
        }

        const destination = roomDestination(event);
        if (!destination) {
            return;
        }

        // Keep modified clicks from opening another tab or window.
        event.preventDefault();
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) {
            return;
        }

        // Advance without adding the current room to session history.
        window.location.replace(destination.href);
    });

    document.addEventListener("auxclick", (event) => {
        if (event.button === 1 && roomDestination(event)) {
            event.preventDefault();
        }
    });

    document.addEventListener("contextmenu", (event) => {
        if (roomDestination(event)) {
            event.preventDefault();
        }
    });
})();

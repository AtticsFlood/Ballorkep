(function () {
    const PANEL_IDS = ["software", "music"];
    const HASH_ALIASES = {
        games: "software"
    };

    const tabs = Array.from(document.querySelectorAll(".gate-tab"));
    const panels = PANEL_IDS.map(function (id) {
        return document.getElementById(id);
    }).filter(Boolean);

    if (!tabs.length || !panels.length) {
        return;
    }

    function panelIdFromHash() {
        const hash = window.location.hash.replace(/^#/, "").toLowerCase();
        const resolved = HASH_ALIASES[hash] || hash;
        return PANEL_IDS.indexOf(resolved) >= 0 ? resolved : null;
    }

    function showPanel(panelId, options) {
        const shouldScroll = !options || options.scroll !== false;

        tabs.forEach(function (tab) {
            const isActive = tab.getAttribute("data-panel") === panelId;
            tab.classList.toggle("is-active", isActive);
            tab.setAttribute("aria-selected", isActive ? "true" : "false");
            tab.tabIndex = isActive ? 0 : -1;
        });

        panels.forEach(function (panel) {
            const isActive = panel.id === panelId;
            panel.hidden = !isActive;
        });

        if (panelId && window.location.hash !== "#" + panelId) {
            history.replaceState(null, "", "#" + panelId);
        }

        if (panelId && shouldScroll) {
            const panel = document.getElementById(panelId);
            if (panel) {
                panel.scrollIntoView({ behavior: "smooth", block: "start" });
            }
        }
    }

    function clearPanels() {
        tabs.forEach(function (tab) {
            tab.classList.remove("is-active");
            tab.setAttribute("aria-selected", "false");
            tab.tabIndex = 0;
        });
        panels.forEach(function (panel) {
            panel.hidden = true;
        });
    }

    tabs.forEach(function (tab) {
        tab.addEventListener("click", function (event) {
            event.preventDefault();
            const panelId = tab.getAttribute("data-panel");
            if (!panelId) {
                return;
            }
            showPanel(panelId, { scroll: true });
        });
    });

    window.addEventListener("hashchange", function () {
        const panelId = panelIdFromHash();
        if (panelId) {
            showPanel(panelId, { scroll: true });
        } else {
            clearPanels();
        }
    });

    const initialPanel = panelIdFromHash();
    if (initialPanel) {
        showPanel(initialPanel, { scroll: true });
    }
})();

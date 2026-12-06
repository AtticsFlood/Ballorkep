// Preserve the original adventure's Back-button behaviour.
window.history.forward();

// Hide the context menu when a player right-clicks a link.
document.addEventListener("contextmenu", function (event) {
    if (event.target instanceof Element && event.target.closest("a[href]")) {
        event.preventDefault();
    }
});
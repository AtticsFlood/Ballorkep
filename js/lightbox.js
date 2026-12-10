(function () {
    const dialog = document.getElementById("lightbox");
    if (!dialog || typeof dialog.showModal !== "function") {
        return;
    }

    const image = dialog.querySelector(".lightbox-image");
    const triggers = document.querySelectorAll("[data-lightbox-src]");

    if (!image || !triggers.length) {
        return;
    }

    function openLightbox(src, alt) {
        image.src = src;
        image.alt = alt || "";
        dialog.showModal();
    }

    triggers.forEach(function (trigger) {
        trigger.addEventListener("click", function () {
            openLightbox(
                trigger.getAttribute("data-lightbox-src"),
                trigger.getAttribute("data-lightbox-alt")
            );
        });
    });

    dialog.addEventListener("click", function (event) {
        if (event.target === dialog) {
            dialog.close();
        }
    });

    dialog.addEventListener("close", function () {
        image.removeAttribute("src");
        image.alt = "";
    });
})();

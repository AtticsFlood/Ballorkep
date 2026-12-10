(function () {
    const players = Array.from(document.querySelectorAll("audio.track-player"));

    players.forEach(function (player) {
        player.addEventListener("play", function () {
            players.forEach(function (other) {
                if (other !== player && !other.paused) {
                    other.pause();
                }
            });
        });
    });

    function filenameFromHref(href, fallback) {
        if (fallback) {
            return fallback;
        }
        try {
            const path = new URL(href, window.location.href).pathname;
            return decodeURIComponent(path.split("/").pop() || "track.mp3");
        } catch (error) {
            return "track.mp3";
        }
    }

    function triggerBlobDownload(blob, filename) {
        const objectUrl = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = objectUrl;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        link.remove();
        URL.revokeObjectURL(objectUrl);
    }

    document.querySelectorAll("a.track-download").forEach(function (link) {
        link.addEventListener("click", function (event) {
            // Browsers often ignore download="" for audio/* and just play the file.
            event.preventDefault();

            const href = link.getAttribute("href");
            if (!href) {
                return;
            }

            const filename = filenameFromHref(href, link.getAttribute("download"));

            fetch(href)
                .then(function (response) {
                    if (!response.ok) {
                        throw new Error("Download failed");
                    }
                    return response.blob();
                })
                .then(function (blob) {
                    triggerBlobDownload(blob, filename);
                })
                .catch(function () {
                    // Last resort: open the file (may still play inline).
                    window.location.href = href;
                });
        });
    });
})();

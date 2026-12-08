
document.addEventListener("DOMContentLoaded", async () => {

    // ==============================
    // GET SELECTED GAME ID
    // ==============================

    const parameters = new URLSearchParams(window.location.search);
    const gameID = parameters.get("game");

    const titleElement = document.querySelector("#game-title");

    if (!gameID) {
        titleElement.textContent = "No Game Selected";
        console.error("No game ID was provided in the URL.");
        return;
    }


    // ==============================
    // LOAD GAME DATA
    // ==============================

    let games = [];

    try {

        const response = await fetch("games.json");

        if (!response.ok) {
            throw new Error("Failed to load games.json");
        }

        games = await response.json();

    } catch (error) {

        titleElement.textContent = "Unable to Load Game Data";
        console.error("Error loading game data:", error);
        return;

    }


    // ==============================
    // FIND SELECTED GAME
    // ==============================

    const game = games.find(item => item.id === gameID);

    if (!game) {

        titleElement.textContent = "Game Not Found";

        console.error("No matching game ID:", gameID);
        return;

    }


    // ==============================
    // DISPLAY GAME INFORMATION
    // ==============================

    document.title = game.title + " | Solist";

    titleElement.textContent = game.title;

    document.querySelector("#game-short-description").textContent =
        "Role: " + (game.role || "Not specified");

    document.querySelector("#game-team").textContent =
        game.team || "Not specified";

    document.querySelector("#game-genre").textContent =
        game.genre || "Not specified";

    document.querySelector("#game-engine").textContent =
        game.gameEngine || "Not specified";

    document.querySelector("#game-platform").textContent =
        game.platform || "Not specified";


    // ==============================
    // YOUTUBE URL DETECTION
    // ==============================

    function getYouTubeEmbedURL(source) {

        try {

            const url = new URL(source);

            let videoID = "";

            if (url.hostname === "youtu.be") {

                videoID = url.pathname.slice(1).split("/")[0];

            }

            else if (
                url.hostname === "youtube.com" ||
                url.hostname === "www.youtube.com" ||
                url.hostname === "m.youtube.com"
            ) {

                if (url.pathname === "/watch") {
                    videoID = url.searchParams.get("v") || "";
                }

                else if (
                    url.pathname.startsWith("/embed/") ||
                    url.pathname.startsWith("/shorts/")
                ) {

                    videoID = url.pathname.split("/")[2] || "";

                }

            }

            if (!/^[a-zA-Z0-9_-]{11}$/.test(videoID)) {
                return null;
            }

            return "https://www.youtube-nocookie.com/embed/" + videoID;

        } catch (error) {

            return null;

        }

    }


    // ==============================
    // CREATE VIDEO OR YOUTUBE EMBED
    // ==============================

    function createMedia(source, title, isMain = false) {

        const youtubeURL = getYouTubeEmbedURL(source);

        // YouTube video

        if (youtubeURL) {

            const iframe = document.createElement("iframe");

            iframe.src = youtubeURL;
            iframe.title = title;

            iframe.className = isMain
                ? "main-game-embed"
                : "game-video-embed";

            iframe.allow =
                "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";

            iframe.referrerPolicy =
                "strict-origin-when-cross-origin";

            iframe.allowFullscreen = true;

            return iframe;

        }

        // Local video

        const video = document.createElement("video");

        video.src = source;
        video.controls = true;
        video.preload = "metadata";
        video.playsInline = true;

        video.className = isMain
            ? "main-game-video"
            : "game-video";

        video.setAttribute("aria-label", title);

        if (isMain && game.mainImage) {
            video.poster = game.mainImage;
        }

        return video;

    }


    // ==============================
    // MAIN MEDIA
    // VIDEO OR IMAGE FALLBACK
    // ==============================

    const mainMediaContainer =
        document.querySelector("#game-main-media");

    mainMediaContainer.innerHTML = "";

    if (game.mainVideo && game.mainVideo.trim() !== "") {

        const mainVideo = createMedia(
            game.mainVideo,
            game.title + " main video",
            true
        );

        mainMediaContainer.appendChild(mainVideo);

    }

    else {

        const image = document.createElement("img");

        image.src = game.mainImage;
        image.alt = game.title;

        image.className = "game-background";

        mainMediaContainer.appendChild(image);

    }


    // ==============================
    // DETAILED DESCRIPTION
    // ==============================

    const detailedDescription =
        document.querySelector("#game-detailed-description");

    detailedDescription.innerHTML = "";

    const paragraphs = (game.detailedDescription || "").split("\n\n");

    paragraphs.forEach(paragraph => {

        if (!paragraph.trim()) return;

        const span = document.createElement("span");

        span.classList.add("game-detail-text");
        span.textContent = paragraph;

        detailedDescription.appendChild(span);

    });


    // ==============================
    // GAME DOWNLOAD
    // ==============================

    const downloadContainer =
        document.querySelector("#game-download");

    downloadContainer.innerHTML = "";

    if (game.downloadType === "nil" || !game.downloadType) {

        const button = document.createElement("button");

        button.textContent = "DOWNLOAD NOT AVAILABLE";

        button.classList.add(
            "download-cv",
            "download-disabled"
        );

        button.disabled = true;

        downloadContainer.appendChild(button);

    }

    else if (game.downloadType === "release") {

        const button = document.createElement("a");

        button.textContent = "DOWNLOAD GAME";
        button.href = game.downloadLink;
        button.classList.add("download-cv");
        button.setAttribute("download", "");

        downloadContainer.appendChild(button);

    }

    else if (game.downloadType === "tab") {

        const button = document.createElement("a");

        button.textContent = "VIEW / DOWNLOAD GAME";
        button.href = game.downloadLink;
        button.target = "_blank";
        button.rel = "noopener noreferrer";
        button.classList.add("download-cv");

        downloadContainer.appendChild(button);

    }


    // ==============================
    // GAME TRAILER
    // ==============================

    const trailerSection =
        document.querySelector("#game-trailer-section");

    const trailerContainer =
        document.querySelector("#game-trailer");

    trailerContainer.innerHTML = "";

    if (game.trailer && game.trailer.trim() !== "") {

        trailerSection.hidden = false;

        const trailer = createMedia(
            game.trailer,
            game.title + " trailer"
        );

        trailerContainer.appendChild(trailer);

    }

    else {

        trailerSection.hidden = true;

    }


    // ==============================
    // GAMEPLAY VIDEOS
    // ==============================

    const gameplaySection =
        document.querySelector("#gameplay-section");

    const gameplayContainer =
        document.querySelector("#gameplays");

    gameplayContainer.innerHTML = "";

    const gameplays = Array.isArray(game.gameplays)
        ? game.gameplays.filter(
            source => typeof source === "string" && source.trim() !== ""
        )
        : [];

    if (gameplays.length > 0) {

        gameplaySection.hidden = false;

        gameplays.forEach((source, index) => {

            const gameplay = createMedia(
                source,
                game.title + " gameplay " + (index + 1)
            );

            gameplayContainer.appendChild(gameplay);

        });

    }

    else {

        gameplaySection.hidden = true;

    }


    // ==============================
    // GAME SCREENSHOTS
    // ==============================

    const screenshotContainer =
        document.querySelector("#game-screenshots");

    screenshotContainer.innerHTML = "";

    const screenshots = Array.isArray(game.screenshots)
        ? game.screenshots
        : [];

    screenshots.forEach((screenshot, index) => {

        if (!screenshot || !screenshot.trim()) return;

        const image = document.createElement("img");

        image.src = screenshot;
        image.alt = game.title + " screenshot " + (index + 1);

        image.classList.add("game-screenshot");

        screenshotContainer.appendChild(image);

    });

});

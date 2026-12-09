
document.addEventListener("DOMContentLoaded", () => {

    // ==============================
    // GET ELEMENTS
    // ==============================

    const gamified = document.querySelector("#gamified");

    const levelSelectButton =
        document.querySelector("#level-select");

    const loadoutButton =
        document.querySelector("#loadout");

    const returnButton =
        document.querySelector("#return-menu");

    const leaveButton =
        document.querySelector("#leave");

    const keyMissions =
        document.querySelector("#key-missions");

    const sideMissions =
        document.querySelector("#side-missions");

    const missionDetail =
        document.querySelector("#mission-detail");

    const missionTitle =
        document.querySelector("#mission-title");

    const missionMainImage =
        document.querySelector("#mission-main-image");

    const missionShortDescription =
        document.querySelector("#mission-short-description");

    const missionDetailedDescription =
        document.querySelector("#mission-detailed-description");

    const missionRole =
        document.querySelector("#mission-role");

    const missionTeam =
        document.querySelector("#mission-team");

    const missionYear =
        document.querySelector("#mission-year");

    const missionGenre =
        document.querySelector("#mission-genre");

    const missionDownload =
        document.querySelector("#mission-download");

    const missionImages =
        document.querySelector("#mission-images");

    const missionEngine =
        document.querySelector("#mission-engine");

    const missionPlatform =
        document.querySelector("#mission-platform");

    const missionIntroductionCarousel =
        document.querySelector("#mission-introduction-carousel");

    const missionRecordingsCarousel =
        document.querySelector("#mission-recordings-carousel");

        
    /* ==============================
    IMAGE LIGHTBOX
    ============================== */

    function openMissionLightbox(source, title) {

        // Remove existing overlay

        const existing =
            document.querySelector(".mission-lightbox");

        if (existing) {
            existing.remove();
        }


        // CREATE OVERLAY

        const overlay = document.createElement("div");

        overlay.className = "mission-lightbox";


        // CREATE IMAGE

        const image = document.createElement("img");

        image.src = source;
        image.alt = title;


        overlay.appendChild(image);

        document.body.appendChild(overlay);


        // CLICK ANYWHERE TO CLOSE

        overlay.addEventListener("click", () => {

            overlay.remove();

        });

    }


    // CLOSE WITH ESCAPE KEY

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {

            document.querySelector(
                ".mission-lightbox"
            )?.remove();

        }

    });

    // ==============================
    // GAME DATA
    // ==============================

    let games = [];
    let gamesLoaded = false;


    async function loadGames() {

        if (gamesLoaded) return true;

        try {

            const response = await fetch("games.json");

            if (!response.ok) {
                throw new Error("Failed to load games.json");
            }

            games = await response.json();

            gamesLoaded = true;

            console.log("Games loaded:", games);

            return true;

        } catch (error) {

            console.error("Error loading games:", error);

            keyMissions.textContent =
                "Unable to load missions.";

            return false;

        }

    }


    // ==============================
    // ENTER LEVEL SELECT
    // ==============================

    levelSelectButton.addEventListener("click", async () => {

    // Close Loadout
    gamified.classList.remove("loadout-active");

    const loadoutContent =
        document.querySelector("#loadout-content");

    loadoutContent.classList.remove("visible");

    // Close previous mission
    gamified.classList.remove("mission-selected");
    missionDetail.classList.remove("visible");

    // Open Level Select
    gamified.classList.add("level-select-active");

    const success = await loadGames();

    if (!success) return;

    generateMissionLists();

    });


    // ==============================
    // LOADOUT BUTTON
    // ==============================

    loadoutButton.addEventListener("click", () => {

    // Close Level Select
    gamified.classList.remove(
        "level-select-active",
        "mission-selected"
    );

    missionDetail.classList.remove("visible");

    // Open Loadout
    gamified.classList.add("loadout-active");

    const loadoutContent =
        document.querySelector("#loadout-content");

    loadoutContent.classList.remove("visible");

    void loadoutContent.offsetWidth;

    loadoutContent.classList.add("visible");

    });

    // ==============================
    // RETURN TO MAIN MENU
    // ==============================

    returnButton.addEventListener("click", () => {

        // Remove all active screens
        gamified.classList.remove(
            "level-select-active",
            "mission-selected",
            "loadout-active"
        );

        // Hide mission details
        missionDetail.classList.remove("visible");

        // Remove active mission selection
        document.querySelectorAll(
            ".mission-level-button"
        ).forEach(button => {
            button.classList.remove("active");
        });

    });


    // ==============================
    // LEAVE BUTTON
    // ==============================

    leaveButton.addEventListener("click", () => {

        window.location.href = "index.html";

    });


    // ==============================
    // GENERATE MISSION LISTS
    // ==============================

    function generateMissionLists() {

        keyMissions.innerHTML = "";
        sideMissions.innerHTML = "";

        games.forEach(game => {

            const button = document.createElement("button");

            button.type = "button";

            button.className = "mission-level-button";

            button.textContent = game.title;

            button.addEventListener("click", () => {

                selectMission(game, button);

            });


            // Highlight games = Key Missions
            if (game.isHighlight === true) {

                keyMissions.appendChild(button);

            }

            // Non-highlight games = Side Missions
            else {

                sideMissions.appendChild(button);

            }

        });


        // Empty categories
        if (keyMissions.children.length === 0) {

            keyMissions.textContent = "No key missions available.";

        }

        if (sideMissions.children.length === 0) {

            sideMissions.textContent = "No side missions available.";

        }

    }


    /* ==============================
    YOUTUBE URL DETECTION
    ============================== */

    function getYouTubeEmbedURL(source, autoplay = false) {

        try {

            const url = new URL(source);

            let videoID = "";

            if (url.hostname === "youtu.be") {

                videoID = url.pathname.slice(1).split("/")[0];

            }

            else if (
                [
                    "youtube.com",
                    "www.youtube.com",
                    "m.youtube.com",
                    "youtube-nocookie.com",
                    "www.youtube-nocookie.com"
                ].includes(url.hostname)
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

            const parameters = new URLSearchParams({
                controls: autoplay ? "0" : "1",
                autoplay: autoplay ? "1" : "0",
                mute: autoplay ? "1" : "0",
                playsinline: "1",
                rel: "0"
            });

            if (autoplay) {
                parameters.set("loop", "1");
                parameters.set("playlist", videoID);
            }

            return (
                "https://www.youtube-nocookie.com/embed/" +
                videoID +
                "?" +
                parameters.toString()
            );

        } catch (error) {

            return null;

        }

    }


    /* ==============================
    CREATE VIDEO MEDIA
    ============================== */

    function createMissionMedia(source, title, autoplay = false) {

        const youtubeURL = getYouTubeEmbedURL(
            source,
            autoplay
        );

        // YOUTUBE VIDEO

        if (youtubeURL) {

            const iframe = document.createElement("iframe");

            iframe.src = youtubeURL;
            iframe.title = title;

            iframe.allow =
                "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";

            iframe.referrerPolicy =
                "strict-origin-when-cross-origin";

            iframe.allowFullscreen = true;

            return iframe;

        }

        // LOCAL VIDEO

        const video = document.createElement("video");

        video.src = source;

        video.controls = !autoplay;
        video.autoplay = autoplay;
        video.muted = autoplay;
        video.loop = autoplay;

        video.playsInline = true;
        video.preload = "metadata";

        video.setAttribute("aria-label", title);

        return video;

    }


    /* ==============================
    GENERIC MEDIA CAROUSEL
    ============================== */

    function createMissionCarousel(
        container,
        mediaItems,
        carouselName
    ) {

        container.innerHTML = "";

        if (!mediaItems || mediaItems.length === 0) {

            container.textContent =
                "No " + carouselName + " available.";

            return;

        }

        let currentIndex = 0;

        const display = document.createElement("div");

        display.className = "mission-media-display";

        container.appendChild(display);


        // CREATE MEDIA

        function showMedia() {

            display.innerHTML = "";

            const item = mediaItems[currentIndex];

            const media = createMissionMedia(
                item.source,
                item.title,
                item.autoplay === true
            );

            display.appendChild(media);

            updateNavigation();

        }


        // NAVIGATION

        let previousButton = null;
        let nextButton = null;
        let counter = null;

        function updateNavigation() {

            if (mediaItems.length <= 1) return;

            counter.textContent =
                (currentIndex + 1) + " / " + mediaItems.length;

        }


        if (mediaItems.length > 1) {

            previousButton = document.createElement("button");

            previousButton.type = "button";
            previousButton.className =
                "mission-media-arrow previous";

            previousButton.textContent = "❮";
            previousButton.setAttribute(
                "aria-label",
                "Previous " + carouselName
            );


            nextButton = document.createElement("button");

            nextButton.type = "button";
            nextButton.className =
                "mission-media-arrow next";

            nextButton.textContent = "❯";
            nextButton.setAttribute(
                "aria-label",
                "Next " + carouselName
            );


            previousButton.addEventListener("click", () => {

                currentIndex--;

                if (currentIndex < 0) {
                    currentIndex = mediaItems.length - 1;
                }

                showMedia();

            });


            nextButton.addEventListener("click", () => {

                currentIndex++;

                if (currentIndex >= mediaItems.length) {
                    currentIndex = 0;
                }

                showMedia();

            });


            container.appendChild(previousButton);
            container.appendChild(nextButton);


            counter = document.createElement("div");

            counter.className = "mission-media-counter";

            container.appendChild(counter);

        }


        showMedia();

    }


    /* ==============================
    MISSION INTRODUCTION MEDIA
    ============================== */

    function generateMissionIntroduction(game) {

        const mediaItems = [];

        if (
            typeof game.mainVideo === "string" &&
            game.mainVideo.trim() !== ""
        ) {

            mediaItems.push({

                source: game.mainVideo,

                title: game.title + " main video",

                autoplay: true

            });

        }

        if (
            typeof game.trailer === "string" &&
            game.trailer.trim() !== ""
        ) {

            mediaItems.push({

                source: game.trailer,

                title: game.title + " trailer",

                autoplay: false

            });

        }

        createMissionCarousel(
            missionIntroductionCarousel,
            mediaItems,
            "mission introduction videos"
        );

    }


    /* ==============================
    MISSION RECORDINGS
    ============================== */

    function generateMissionRecordings(game) {

        const mediaItems = Array.isArray(game.gameplays)
            ? game.gameplays.filter(
                source =>
                    typeof source === "string" &&
                    source.trim() !== ""
            ).map((source, index) => ({

                source: source,

                title:
                    game.title +
                    " gameplay " +
                    (index + 1),

                autoplay: false

            }))
            : [];

        createMissionCarousel(
            missionRecordingsCarousel,
            mediaItems,
            "mission recordings"
        );

    }



    // ==============================
    // SELECT MISSION
    // ==============================

    function selectMission(game, button) {

        // Remove previous active selection
        document.querySelectorAll(
            ".mission-level-button"
        ).forEach(item => {

            item.classList.remove("active");

        });

        button.classList.add("active");


        // Update right panel
        displayMission(game);

        gamified.classList.add("mission-selected");

    }


    // ==============================
    // DISPLAY MISSION INFORMATION
    // ==============================

    function displayMission(game) {

        // ==============================
        // TITLE AND MAIN IMAGE
        // ==============================

        missionTitle.textContent = game.title;

        missionMainImage.src = game.mainImage;

        missionMainImage.alt = game.title;

        missionMainImage.onclick = () => {
            openMissionLightbox(
                game.mainImage,
                game.title
            );
        };

        missionMainImage.onerror = () => {

            console.error(
                "Failed to load mission image:",
                game.mainImage
            );

        };


        // ==============================
        // SHORT DESCRIPTION
        // ==============================

        missionShortDescription.textContent =
            game.shortDescription || "";


        // ==============================
        // DETAILED DESCRIPTION
        // ==============================

        missionDetailedDescription.innerHTML = "";

        const paragraphs = (
            game.detailedDescription || ""
        ).split("\n\n");

        paragraphs.forEach(paragraph => {

            if (!paragraph.trim()) return;

            const span = document.createElement("span");

            span.className = "mission-detail-text";

            span.textContent = paragraph;

            missionDetailedDescription.appendChild(span);

        });


        // ==============================
        // ROLE
        // ==============================

        missionRole.textContent =
            game.role || "Not specified";


        // ==============================
        // PROJECT INFORMATION
        // ==============================

        missionTeam.textContent =
            game.team || "Not specified";

        missionGenre.textContent =
            game.genre || "Not specified";

        missionEngine.textContent =
            game.gameEngine || "Not specified";

        missionPlatform.textContent =
            game.platform || "Not specified";

        // MISSION INTRODUCTION
        generateMissionIntroduction(game);

        // ==============================
        // DOWNLOAD BUTTON
        // ==============================
        

        generateDownloadButton(game);


        // MISSION RECORDINGS
        generateMissionRecordings(game);

        // ==============================
        // MISSION IMAGES
        // ==============================

        generateMissionImages(game);


        // ==============================
        // SHOW MISSION DETAIL
        // ==============================

        missionDetail.classList.remove("visible");

        // Restart animation
        void missionDetail.offsetWidth;

        missionDetail.classList.add("visible");

    }


    // ==============================
    // GENERATE DOWNLOAD BUTTON
    // ==============================

    function generateDownloadButton(game) {

        missionDownload.innerHTML = "";

        const downloadType = (
            game.downloadType || "nil"
        ).toLowerCase();

        const downloadLink = game.downloadLink || "";


        // ==============================
        // DOWNLOAD UNAVAILABLE
        // ==============================

        if (downloadType === "nil" || !downloadLink) {

            const button = document.createElement("button");

            button.type = "button";

            button.className =
                "mission-download unavailable";

            button.disabled = true;

            button.textContent =
                "CONFIDENTIAL - UNAVAILABLE TO DOWNLOAD";

            missionDownload.appendChild(button);

            return;

        }


        // ==============================
        // CREATE DOWNLOAD LINK
        // ==============================

        const button = document.createElement("a");

        button.className = "mission-download";

        button.textContent =
            "DOWNLOAD MISSION INFORMATION";

        button.href = downloadLink;


        // Direct download
        if (downloadType === "release") {

            button.setAttribute("download", "");

        }


        // Open external tab
        else if (downloadType === "tab") {

            button.target = "_blank";

            button.rel = "noopener noreferrer";

        }


        // Invalid type
        else {

            button.removeAttribute("href");

            button.classList.add("unavailable");

            button.textContent =
                "CONFIDENTIAL - UNAVAILABLE TO DOWNLOAD";

        }

        missionDownload.appendChild(button);

    }


    // ==============================
    // GENERATE MISSION IMAGES
    // ==============================

    
    /* ==============================
    GENERATE MISSION IMAGES
    ============================== */

    function generateMissionImages(game) {

        missionImages.innerHTML = "";

        const screenshots = Array.isArray(game.screenshots)
            ? game.screenshots
            : [];


        if (screenshots.length === 0) {

            missionImages.textContent =
                "No mission images available.";

            return;

        }


        screenshots.forEach((screenshot, index) => {

            if (
                typeof screenshot !== "string" ||
                screenshot.trim() === ""
            ) {
                return;
            }

            const image = document.createElement("img");

            image.src = screenshot;

            image.alt =
                game.title +
                " mission image " +
                (index + 1);

            image.className = "mission-image";

            image.loading = "lazy";


            // OPEN IMAGE OVERLAY

            image.addEventListener("click", () => {

                openMissionLightbox(
                    screenshot,
                    image.alt
                );

            });


            missionImages.appendChild(image);

        });

    }


});

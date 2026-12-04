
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

        missionYear.textContent =
            game.yearDeveloped || "Not specified";

        missionGenre.textContent =
            game.genre || "Not specified";


        // ==============================
        // DOWNLOAD BUTTON
        // ==============================

        generateDownloadButton(game);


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

    function generateMissionImages(game) {

        missionImages.innerHTML = "";

        if (!game.screenshots ||
            game.screenshots.length === 0) {

            missionImages.textContent =
                "No mission images available.";

            return;

        }


        game.screenshots.forEach((screenshot, index) => {

            const image = document.createElement("img");

            image.src = screenshot;

            image.alt =
                game.title + " mission image " + (index + 1);

            image.className = "mission-image";

            image.loading = "lazy";

            missionImages.appendChild(image);

        });

    }

});

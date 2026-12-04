
// Found at the individual game detail page
document.addEventListener("DOMContentLoaded", async () => {

    // ==============================
    // GET SELECTED GAME ID
    // ==============================

    const parameters = new URLSearchParams(window.location.search);

    const gameID = parameters.get("game");

    console.log("Selected Game ID:", gameID);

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
            throw new Error("Failed to load games_highlight.json. Status: " + response.status);
        }

        games = await response.json();

        console.log("Games loaded:", games);

    } catch (error) {

        titleElement.textContent = "Unable to Load Game Data";
        console.error("Error loading game data:", error);
        return;

    }


    // ==============================
    // FIND SELECTED GAME
    // ==============================

    const game = games.find(item => item.id === gameID);

    console.log("Matching Game:", game);

    if (!game) {

        titleElement.textContent = "Game Not Found";

        console.error("No matching game ID:", gameID);
        console.log("Available IDs:", games.map(item => item.id));

        return;

    }


    // ==============================
    // DISPLAY GAME INFORMATION
    // ==============================

    document.title = game.title + " | Solist";

    titleElement.textContent = game.title;

    const mainImage = document.querySelector("#game-main-image");

    mainImage.src = game.mainImage;
    mainImage.alt = game.title;

    document.querySelector("#game-short-description").textContent =
    "Role: " + game.role;

    document.querySelector("#game-team").textContent =
        game.team;

    document.querySelector("#game-year").textContent =
        game.yearDeveloped;

    document.querySelector("#game-genre").textContent =
        game.genre;
    
    
    // ==============================
    // DETAILED DESCRIPTION
    // ==============================

    const detailedDescription =
        document.querySelector("#game-detailed-description");

    detailedDescription.innerHTML = "";

    const paragraphs = game.detailedDescription.split("\n\n");

    paragraphs.forEach(paragraph => {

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
    button.classList.add("download-cv", "download-disabled");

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
    // GAME SCREENSHOTS
    // ==============================

    const screenshotContainer =
        document.querySelector("#game-screenshots");

    screenshotContainer.innerHTML = "";

    game.screenshots.forEach((screenshot, index) => {

        const image = document.createElement("img");

        image.src = screenshot;
        image.alt = game.title + " screenshot " + (index + 1);

        image.style.width = "280px";
        image.style.height = "280px";
        image.style.objectFit = "cover";
        image.style.borderRadius = "10px";

        screenshotContainer.appendChild(image);

    });

});

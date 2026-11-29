// Found at the home page the introduction section, Fades the image to the next automatically

document.addEventListener("DOMContentLoaded", () => {

    const mediaSegments = document.querySelectorAll(
        ".segment-background"
    );

    mediaSegments.forEach((segment) => {

        if (segment.dataset.rotate !== "true") return;

        const images = JSON.parse(segment.dataset.images);

        if (images.length <= 1) return;

        const imageElement = segment.querySelector(".background-image");

        let currentImage = 0;
        let isTransitioning = false;

        const nextImageElement = document.createElement("img");

        nextImageElement.className = "background-image next-image";
        nextImageElement.alt = "";

        segment.appendChild(nextImageElement);

        setInterval(() => {

            if (isTransitioning) return;

            isTransitioning = true;

            const nextIndex = (currentImage + 1) % images.length;

            nextImageElement.onload = () => {

                nextImageElement.classList.add("visible");

                setTimeout(() => {

                    imageElement.src = images[nextIndex];

                    currentImage = nextIndex;

                    nextImageElement.classList.remove("visible");

                    isTransitioning = false;

                }, 850);

            };

            nextImageElement.onerror = () => {
                isTransitioning = false;
                console.error("Failed to load:", images[nextIndex]);
            };

            nextImageElement.src = images[nextIndex];

        }, 5000);

    });

});





// Found at the home page Key Projects section
document.addEventListener("DOMContentLoaded", async () => {

    // ==============================
    // LOAD GAME DATA
    // ==============================

    let games = [];

    try {

        const response = await fetch("games_highlight.json");

        if (!response.ok) {
            throw new Error("Failed to load games_highlight.json");
        }

        games = await response.json();

    } catch (error) {

        console.error("Error loading game data:", error);
        return;

    }


    // ==============================
    // GET PROJECT CONTAINER
    // ==============================

    const container = document.querySelector("#key-projects-container");

    // Stop if this page does not contain the container
    if (!container) return;


    // ==============================
    // GENERATE KEY PROJECTS
    // ==============================

    games.forEach((game) => {

        // Create project section
        const section = document.createElement("section");
        section.className = "segment";

        // Background image
        const background = document.createElement("div");
        background.className = "segment-background";

        const image = document.createElement("img");
        image.src = game.mainImage;
        image.className = "background-image";
        image.alt = game.title;

        background.appendChild(image);

        // Dark overlay
        const overlay = document.createElement("div");
        overlay.className = "segment-overlay";

        // Content container
        const content = document.createElement("div");
        content.className = "segment-content";

        // Text container
        const text = document.createElement("div");
        text.className = "segment-text";

        // Game title
        const title = document.createElement("span");
        title.textContent = game.title;
        title.style.fontSize = "40px";
        title.style.fontWeight = "bold";

        // Project category
        const category = document.createElement("br");

        const categoryText = document.createElement("span");
        categoryText.textContent = "School Project";
        categoryText.style.fontSize = "25px";
        categoryText.style.fontWeight = "bold";

        // Game role
        const role = document.createElement("p");
        role.textContent = game.role;
        role.style.fontSize = "large";
        role.style.fontWeight = "bold";

        // Game description
        const description = document.createElement("span");
        description.textContent = game.shortDescription;

        // Assemble text
        text.appendChild(title);
        text.appendChild(category);
        text.appendChild(categoryText);
        text.appendChild(role);
        text.appendChild(description);

        // View Details button
        const button = document.createElement("a");
        button.textContent = "VIEW DETAILS";
        button.href = `simplified_game_detail.html?game=${encodeURIComponent(game.id)}`;
        button.className = "game-button";

        // Assemble project section
        content.appendChild(text);
        content.appendChild(button);

        section.appendChild(background);
        section.appendChild(overlay);
        section.appendChild(content);

        // Add project to homepage
        container.appendChild(section);

    });

});




// Found at the games page highlight section
document.addEventListener("DOMContentLoaded", async () => {

    // ==============================
    // LOAD GAME DATA
    // ==============================

    let games = [];

    try {

        const response = await fetch("games_highlight.json");

        if (!response.ok) {
            throw new Error("Failed to load games_highlight.json");
        }

        games = await response.json();

    } catch (error) {

        console.error("Error loading game data:", error);
        return;

    }


    // ==============================
    // GET CAROUSEL ELEMENTS
    // ==============================

    const carousel = document.querySelector(".game-carousel");

    if (!carousel || games.length === 0) return;

    const image = carousel.querySelector(".game-background");
    const title = carousel.querySelector(".game-title");
    const description = carousel.querySelector(".game-description p");
    const link = carousel.querySelector(".game-button");

    const previousButton = carousel.querySelector(".prev");
    const nextButton = carousel.querySelector(".next");

    let currentGame = 0;


    // ==============================
    // DISPLAY GAME
    // ==============================

    function displayGame(index) {

        const game = games[index];

        image.style.opacity = 0;

        setTimeout(() => {

            image.onload = () => {
                image.style.opacity = 1;
            };

            image.onerror = () => {
                image.style.opacity = 1;
                console.error("Failed to load:", game.mainImage);
            };

            image.src = game.mainImage;
            image.alt = game.title;

            title.textContent = game.title;
            description.textContent = game.shortDescription;
            link.href = `simplified_game_detail.html?game=${encodeURIComponent(game.id)}`;

        }, 400);

    }


    // ==============================
    // NEXT GAME
    // ==============================

    function nextGame() {

        currentGame++;

        if (currentGame >= games.length) {
            currentGame = 0;
        }

        displayGame(currentGame);

    }


    // ==============================
    // PREVIOUS GAME
    // ==============================

    function previousGame() {

        currentGame--;

        if (currentGame < 0) {
            currentGame = games.length - 1;
        }

        displayGame(currentGame);

    }


    // ==============================
    // BUTTON EVENTS
    // ==============================

    nextButton.addEventListener("click", nextGame);

    previousButton.addEventListener("click", previousGame);


    // ==============================
    // INITIAL DISPLAY
    // ==============================

    displayGame(currentGame);

});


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





// Found at homepage highlight section
document.addEventListener("DOMContentLoaded", async () => {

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

        console.error("Error loading game data:", error);
        return;

    }


    // ==============================
    // FILTER HIGHLIGHTED GAMES
    // ==============================

    games = games.filter(game => game.isHighlight === true);


    // ==============================
    // GET PROJECT CONTAINER
    // ==============================

    const container = document.querySelector("#key-projects-container");

    if (!container) return;


    // ==============================
    // GENERATE KEY PROJECTS
    // ==============================

    games.forEach((game) => {

        const section = document.createElement("section");
        section.className = "segment highlight-project";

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
        const description = document.createElement("p");
        description.className = "highlight-description";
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

        const response = await fetch("games.json");

        if (!response.ok) {
            throw new Error("Failed to load games.json");
        }

        games = await response.json();

    } catch (error) {

        console.error("Error loading game data:", error);
        return;

    }


    // ==============================
    // FILTER HIGHLIGHTED GAMES
    // ==============================

    games = games.filter(game => game.isHighlight === true);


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
    // NEXT / PREVIOUS GAME BUTTON
    // ==============================

    function nextGame() {
        currentGame++;

        if (currentGame >= games.length) {
            currentGame = 0;
        }

        displayGame(currentGame);
    }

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





// Found at the games page archive section
document.addEventListener("DOMContentLoaded", async () => {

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

        console.error("Error loading game archive:", error);
        return;

    }


    // ==============================
    // GET ARCHIVE CONTAINER
    // ==============================

    const container = document.querySelector(
        "#game-archive-container"
    );

    if (!container) return;


    // ==============================
    // GROUP GAMES BY GENRE
    // ==============================

    const genreGroups = {};

    games.forEach((game) => {

        const genre = game.genre || "Uncategorised";

        if (!genreGroups[genre]) {
            genreGroups[genre] = [];
        }

        genreGroups[genre].push(game);

    });


    // ==============================
    // CREATE FILTER CONTAINER
    // ==============================

    const filterContainer = document.createElement("div");
    filterContainer.className = "genre-filter-container";

    container.appendChild(filterContainer);


    // ==============================
    // GENERATE GENRE SECTIONS
    // ==============================

    Object.entries(genreGroups).forEach(([genre, genreGames]) => {

        // Genre section
        const genreSection = document.createElement("div");
        genreSection.className = "genre-section";


        // Genre heading
        const headingSection = document.createElement("section");
        headingSection.className = "page-heading";

        const heading = document.createElement("h2");
        heading.textContent = genre;

        headingSection.appendChild(heading);


        // Game gallery
        const gallery = document.createElement("section");
        gallery.className = "game-gallery";


        // ==============================
        // GENERATE GAME CARDS
        // ==============================

        genreGames.forEach((game) => {

            // GAME CARD
            const card = document.createElement("a");

            card.href = `simplified_game_detail.html?game=${encodeURIComponent(game.id)}`;
            card.className = "game-card";


            // IMAGE CONTAINER
            const imageContainer = document.createElement("div");
            imageContainer.className = "game-card-image";

            const image = document.createElement("img");
            image.src = game.mainImage;
            image.alt = game.title;


            // HOVER OVERLAY
            const overlay = document.createElement("div");
            overlay.className = "game-card-overlay";

            const cardText = document.createElement("div");
            cardText.className = "game-card-text";


            // GAME INFORMATION
            const information = [];

            if (game.team) {
                information.push(game.team);
            }

            if (game.team !== "Solo" && game.role) {
                information.push(game.role);
            }

            if (game.gameEngine) {
                information.push(game.gameEngine);
            }

            if (game.yearDeveloped) {
                information.push(game.yearDeveloped);
            }

            if (game.gameEvent) {
                information.push(game.gameEvent);
            }

            const details = document.createElement("h3");
            details.textContent = information.join(" · ");


            // SHORT DESCRIPTION
            const description = document.createElement("p");
            description.textContent = game.shortDescription;


            // ASSEMBLE HOVER CONTENT
            cardText.appendChild(details);
            cardText.appendChild(description);

            overlay.appendChild(cardText);


            // ASSEMBLE IMAGE
            imageContainer.appendChild(image);
            imageContainer.appendChild(overlay);


            // NORMAL CAPTION
            const caption = document.createElement("div");
            caption.className = "game-card-caption";

            const captionTitle = document.createElement("h3");
            captionTitle.textContent = game.title;

            caption.appendChild(captionTitle);


            // ASSEMBLE CARD
            card.appendChild(imageContainer);
            card.appendChild(caption);

            gallery.appendChild(card);

        });


        // ==============================
        // ASSEMBLE GENRE SECTION
        // ==============================

        genreSection.appendChild(headingSection);
        genreSection.appendChild(gallery);

        container.appendChild(genreSection);


        // ==============================
        // CREATE GENRE FILTER BUTTON
        // ==============================

        const filterButton = document.createElement("button");

        filterButton.type = "button";
        filterButton.className = "genre-filter-button";
        filterButton.setAttribute("aria-pressed", "true");

        const genreName = document.createElement("span");
        genreName.textContent = genre;

        const symbol = document.createElement("span");
        symbol.className = "genre-filter-symbol";
        symbol.textContent = "✓";

        filterButton.appendChild(genreName);
        filterButton.appendChild(symbol);

        filterContainer.appendChild(filterButton);


        // ==============================
        // FILTER BUTTON EVENT
        // ==============================

        let isVisible = true;

        filterButton.addEventListener("click", () => {

            isVisible = !isVisible;

            genreSection.style.display = isVisible ? "" : "none";

            filterButton.classList.toggle(
                "disabled",
                !isVisible
            );

            symbol.textContent = isVisible ? "✓" : "×";

            filterButton.setAttribute(
                "aria-pressed",
                String(isVisible)
            );

        });

    });

});


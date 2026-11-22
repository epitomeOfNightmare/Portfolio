
document.addEventListener("DOMContentLoaded", () => {

    console.log("Solist has successfully loaded!");

    // Find all segment backgrounds
    const mediaSegments = document.querySelectorAll(
        ".segment-background"
    );

    mediaSegments.forEach((segment) => {

        // Check if rotation is enabled
        const rotateEnabled = segment.dataset.rotate === "true";

        if (!rotateEnabled) return;

        // Get image list
        const images = JSON.parse(segment.dataset.images);

        if (images.length <= 1) return;

        const imageElement = segment.querySelector(".background-image");

        let currentImage = 0;

        // Change image every 5 seconds
        setInterval(() => {

            imageElement.classList.add("fade-out");

            setTimeout(() => {

                currentImage = (currentImage + 1) % images.length;

                imageElement.onload = () => {
                    imageElement.classList.remove("fade-out");
                };

                imageElement.onerror = () => {
                    imageElement.classList.remove("fade-out");
                    console.error("Failed to load:", images[currentImage]);
                };

                imageElement.src = images[currentImage];

            }, 800);

        }, 5000);

    });

});



document.addEventListener("DOMContentLoaded", () => {

    // ==============================
    // GAME DATA
    // ==============================

    const games = [

        {
            image: "Assets/Images/circuit_board.jpg",
            title: "Core Sentinel",
            description: "Core Sentinel is a tower defense, protecting the ship form animatronics.",
            link: "simplified_game1.html"
        },

        {
            image: "Assets/Images/game2.jpg",
            title: "GAME TWO",
            description: "This is the description of my second game. Add information about how it was developed.",
            link: "simplified_game2.html"
        },

        {
            image: "Assets/Images/game3.jpg",
            title: "GAME THREE",
            description: "This is the description of my third game. Introduce its mechanics and unique features.",
            link: "simplified_game3.html"
        }

    ];


    // ==============================
    // ELEMENT REFERENCES
    // ==============================

    const carousel = document.querySelector(".game-carousel");

    if (!carousel) return;

    const image = carousel.querySelector(".game-background");
    const title = carousel.querySelector(".game-title");
    const description = carousel.querySelector(".game-description p");
    const link = carousel.querySelector(".game-button");

    const previousButton = carousel.querySelector(".prev");
    const nextButton = carousel.querySelector(".next");


    // ==============================
    // CURRENT GAME
    // ==============================

    let currentGame = 0;


    // ==============================
    // DISPLAY GAME
    // ==============================

    function displayGame(index) {

        const game = games[index];

        image.style.opacity = 0;

        setTimeout(() => {

            image.src = game.image;
            image.alt = game.title;

            title.textContent = game.title;
            description.textContent = game.description;
            link.href = game.link;

            image.onload = () => {
                image.style.opacity = 1;
            };

            image.onerror = () => {
                image.style.opacity = 1;
                console.error("Failed to load:", game.image);
            };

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

    if (games.length > 0) {
        displayGame(currentGame);
    }

});

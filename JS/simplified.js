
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

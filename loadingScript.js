
/* =========================================
   CONFIGURATION
========================================= */

const CONFIG = {
    // Identity settings
    name: "YOUR NAME",
    alias: "YOUR ALIAS",
    welcomeMessage: "WELCOME TO MY PORTFOLIO",
    welcomeDurationMs: 2200,
    transitionDurationMs: 800,

    // Change from name to alias at this percentage.
    identityChangeAt: 65,

    // Time between messages, in milliseconds.
    messageIntervalMs: 1600,

    // Messages replace one another.
    messages: [
        "Initializing user profile...",
        "Searching for identity fragments...",
        "Loading unknown parameters...",
        "Establishing connection...",
        "Scanning available memory...",
        "Decrypting archived records...",
        "Synchronizing data...",
        "Accessing restricted files...",
        "Verifying user credentials...",
        "Almost there...",
        "Something doesn't seem right.",
        "Retrying initialization..."
    ],

    // Loading checkpoints.
    // durationMs = time taken to reach this percentage
    // from the previous checkpoint.
    checkpoints: [
        {
            progress: 12,
            durationMs: 1200,
            status: "INITIALIZING"
        },
        {
            progress: 20,
            durationMs: 2600,
            status: "LOADING DATA"
        },
        {
            progress: 35,
            durationMs: 1800,
            status: "SYNCHRONIZING"
        },
        {
            progress: 85,
            durationMs: 3200,
            status: "VERIFYING"
        },
        {
            progress: 100,
            durationMs: 2200,
            status: "COMPLETE"
        }
    ]
};


/* =========================================
   ELEMENTS
========================================= */

const identityElement =
    document.getElementById("identity-name");

const messageElement =
    document.getElementById("system-message");

const fillElement =
    document.getElementById("loading-fill");

const percentElement =
    document.getElementById("loading-percent");

const statusElement =
    document.getElementById("loading-status");

const progressElement =
    document.getElementById("loading-progress");


/* =========================================
   IDENTITY
========================================= */

let aliasShown = false;

identityElement.textContent = CONFIG.name;
identityElement.dataset.text = CONFIG.name;

function showAlias() {
    if (aliasShown) return;

    aliasShown = true;

    // Start glitching while the original name is visible.
    identityElement.dataset.text = CONFIG.name;
    identityElement.classList.add("identity-glitch");

    // Swap to the alias partway through the effect.
    setTimeout(() => {
        identityElement.textContent = CONFIG.alias;
        identityElement.dataset.text = CONFIG.alias;
    }, 350);

    // End the effect after the alias has appeared.
    setTimeout(() => {
        identityElement.classList.remove("identity-glitch");
    }, 850);
}



/* =========================================
   SYSTEM MESSAGES
========================================= */

function shuffleMessages(messages) {
    const shuffled = [...messages];

    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [shuffled[i], shuffled[j]] =
            [shuffled[j], shuffled[i]];
    }

    return shuffled;
}

function startMessages() {
    let messages = shuffleMessages(CONFIG.messages);
    let index = 0;

    function showNextMessage() {
        if (index >= messages.length) {
            messages = shuffleMessages(CONFIG.messages);
            index = 0;
        }

        // Replace the existing message.
        messageElement.textContent = messages[index];
        index++;
    }

    showNextMessage();

    return setInterval(
        showNextMessage,
        CONFIG.messageIntervalMs
    );
}


/* =========================================
   LOADING BAR
========================================= */

function setProgress(value) {
    const progress = Math.max(0, Math.min(100, value));

    fillElement.style.width = `${progress}%`;

    percentElement.textContent =
        `${Math.floor(progress)}%`;

    progressElement.setAttribute(
        "aria-valuenow",
        Math.floor(progress)
    );

    // Change the identity at the configured checkpoint.
    if (
        !aliasShown &&
        progress >= CONFIG.identityChangeAt
    ) {
        showAlias();
    }
}

function nextFrame() {
    return new Promise(resolve =>
        requestAnimationFrame(resolve)
    );
}

async function runLoadingSequence() {
    let previousProgress = 0;

    for (const checkpoint of CONFIG.checkpoints) {
        const target = checkpoint.progress;
        const duration = Math.max(0, checkpoint.durationMs);

        statusElement.textContent = checkpoint.status;

        // Handle instant checkpoints.
        if (duration === 0) {
            previousProgress = target;
            setProgress(target);
            continue;
        }

        const startTime = performance.now();
        const startProgress = previousProgress;

        while (true) {
            await nextFrame();

            const elapsed = performance.now() - startTime;
            const fraction = Math.min(elapsed / duration, 1);

            const currentProgress =
                startProgress +
                (target - startProgress) * fraction;

            setProgress(currentProgress);

            if (fraction >= 1) break;
        }

        previousProgress = target;
    }

    statusElement.textContent = "INITIALIZATION COMPLETE";
}

async function showWelcomeAndEnterGame() {
    // Stop the rotating system messages.
    clearInterval(messageTimer);

    const bootScreen = document.querySelector(".boot-screen");

    // Clear the identity while preparing the welcome message.
    identityElement.style.opacity = "0";
    messageElement.style.opacity = "0";
    statusElement.textContent = "";

    await new Promise(resolve => setTimeout(resolve, 300));

    identityElement.textContent = "";
    messageElement.textContent = CONFIG.welcomeMessage;

    messageElement.style.opacity = "1";

    // Keep the welcome message visible.
    await new Promise(resolve =>
        setTimeout(resolve, CONFIG.welcomeDurationMs)
    );

    // Trigger the full-screen glitch.
    bootScreen.classList.add("glitching");

    await new Promise(resolve =>
        setTimeout(resolve, CONFIG.transitionDurationMs)
    );

    // Enter the main game.
    window.location.href = "game.html";
}



/* =========================================
   START
========================================= */

const messageTimer = startMessages();

runLoadingSequence().then(() => {
    showWelcomeAndEnterGame();
});
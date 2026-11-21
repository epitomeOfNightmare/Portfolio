
/* =========================================
   CONFIGURATION
========================================= */

const CONFIG = {
    // Identity settings
    name: "Sean",
    alias: "Solist",
    welcomeMessage: "WELCOME TO MY PORTFOLIO",
    welcomeDurationMs: 2200,

    // Change from name to alias at this percentage.
    identityChangeAt: 50,

    // Time between messages, in milliseconds.
    messageIntervalMs: 750,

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
            durationMs: 800,
            status: "INITIALIZING"
        },
        {
            progress: 20,
            durationMs: 600,
            status: "LOADING DATA"
        },
        {
            progress: 35,
            durationMs: 1000,
            status: "SYNCHRONIZING"
        },
        {
            progress: 85,
            durationMs: 1000,
            status: "VERIFYING"
        },
        {
            progress: 100,
            durationMs: 1500,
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
    
const loadingSection =
    document.getElementById("loading-section");

const choiceSection =
    document.getElementById("choice-section");


/* =========================================
   IDENTITY CHANGE
========================================= */

let currentIdentity = CONFIG.name;

function changeIdentity(target) {
    if (currentIdentity === target) return Promise.resolve();

    currentIdentity = target;

    identityElement.dataset.text = identityElement.textContent;
    identityElement.classList.add("identity-glitch");

    return new Promise(resolve => {

        // Change identity halfway through the glitch.
        setTimeout(() => {
            identityElement.textContent = target;
            identityElement.dataset.text = target;
        }, 350);

        // End the glitch.
        setTimeout(() => {
            identityElement.classList.remove("identity-glitch");
            resolve();
        }, 850);

    });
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

    if (
        currentIdentity === CONFIG.name &&
        progress >= CONFIG.identityChangeAt
    ) {
        changeIdentity(CONFIG.alias);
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

async function showCompletionChoices() {

    clearInterval(messageTimer);

    // Start identity change and loading fade simultaneously.
    messageElement.style.opacity = "0";

    const identityPromise = changeIdentity(CONFIG.name);

    loadingSection.classList.add("fade-out");

    // Wait for identity glitch to finish.
    await identityPromise;

    // Display welcome message.
    messageElement.textContent = CONFIG.welcomeMessage;
    messageElement.style.opacity = "1";

    // Reveal buttons.
    choiceSection.classList.add("visible");
}


/* =========================================
   START
========================================= */

const messageTimer = startMessages();

runLoadingSequence().then(() => {
    showCompletionChoices();
});
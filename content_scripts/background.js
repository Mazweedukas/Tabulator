const URLS = [
    "https://google.com",
    "https://stackoverflow.com",
    "https://github.com"
];

const TIMER_MS = 60_000;

let currentIndex = 0;
let currentTabId = null;
let timerId = null;
let running = false;

browser.runtime.onMessage.addListener((message) => {

    if (message.action === "start") {
        startSequence();
    }

    if (message.action === "reset") {
        resetSequence();
    }
});

async function startSequence() {

    if (running) {
        return;
    }

    running = true;
    currentIndex = 0;

    await openCurrentUrl();
}

async function openCurrentUrl() {

    if (currentIndex >= URLS.length) {
        running = false;
        return;
    }

    const tab = await browser.tabs.create({
        url: URLS[currentIndex]
    });

    currentTabId = tab.id;

    timerId = setTimeout(async () => {

        if (currentTabId !== null) {
            try {
                await browser.tabs.remove(currentTabId);
            } catch {
                // tab already closed
            }
        }

        currentIndex++;

        await openCurrentUrl();

    }, TIMER_MS);
}

function resetSequence() {

    running = false;
    currentIndex = 0;

    if (timerId) {
        clearTimeout(timerId);
        timerId = null;
    }

    if (currentTabId) {
        browser.tabs.remove(currentTabId).catch(() => {});
        currentTabId = null;
    }
}
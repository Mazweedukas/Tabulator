const URLS = [
    "https://google.com",
    "https://stackoverflow.com",
    "https://github.com"
];

const TIMER_MS = 60_000;

let currentIndex = 0;
let currentTabId = null;
let timeoutId = null;
let running = false;

let endTime = null;

browser.runtime.onMessage.addListener((message) => {

    switch (message.action) {

        case "start":
            startSequence();
            break;

        case "reset":
            resetSequence();
            break;

        case "status":
            return Promise.resolve({
                running,
                currentIndex,
                remainingMs: endTime
                    ? Math.max(0, endTime - Date.now())
                    : 0
            });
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
        endTime = null;
        return;
    }

    const tab = await browser.tabs.create({
        url: URLS[currentIndex]
    });

    currentTabId = tab.id;

    endTime = Date.now() + TIMER_MS;

    timeoutId = setTimeout(async () => {

        try {
            await browser.tabs.remove(currentTabId);
        } catch {}

        currentIndex++;

        await openCurrentUrl();

    }, TIMER_MS);
}

function resetSequence() {

    running = false;
    currentIndex = 0;
    endTime = null;

    if (timeoutId) {
        clearTimeout(timeoutId);
    }

    if (currentTabId) {
        browser.tabs.remove(currentTabId).catch(() => {});
    }
}
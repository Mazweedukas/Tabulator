const timerElement = document.getElementById("timer");

document
    .getElementById("startBtn")
    .addEventListener("click", () => {
        browser.runtime.sendMessage({
            action: "start"
        });
    });

document
    .getElementById("resetBtn")
    .addEventListener("click", () => {
        browser.runtime.sendMessage({
            action: "reset"
        });
    });

async function refreshStatus() {

    const status = await browser.runtime.sendMessage({
        action: "status"
    });

    const totalSeconds =
        Math.ceil(status.remainingMs / 1000);

    const minutes =
        Math.floor(totalSeconds / 60);

    const seconds =
        totalSeconds % 60;

    timerElement.textContent =
        `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

refreshStatus();

setInterval(refreshStatus, 1000);
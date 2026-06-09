document.getElementById("startBtn")
    .addEventListener("click", () => {
        browser.runtime.sendMessage({
            action: "start"
        });
    });

document.getElementById("resetBtn")
    .addEventListener("click", () => {
        browser.runtime.sendMessage({
            action: "reset"
        });
    });

window.kubuntek = window.kubuntek || {};

window.kubuntek.waitForElement = function(selector, callback, interval = 500, timeout = 10000) {
    const startTime = Date.now();
    const timer = setInterval(() => {
        const element = document.querySelector(selector);
        if (element) {
            clearInterval(timer);
            callback(element);
        } else if (Date.now() - startTime > timeout) {
            clearInterval(timer);
            console.warn(`Element ${selector} not found within timeout.`);
        }
    }, interval);
};

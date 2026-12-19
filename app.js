// MeetIndex PWA - Main JavaScript

// Register the service worker
if ("serviceWorker" in navigator) {
  window.addEventListener("load", async () => {
    try {
      await navigator.serviceWorker.register("./service-worker.js");
      console.log("MeetIndex service worker registered.");
    } catch (error) {
      console.error("Service worker registration failed:", error);
    }
  });
}

// Handle app installation
let deferredInstallPrompt = null;

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  deferredInstallPrompt = event;
  console.log("MeetIndex is ready to be installed.");
});

window.addEventListener("appinstalled", () => {
  deferredInstallPrompt = null;
  console.log("MeetIndex has been installed.");
});
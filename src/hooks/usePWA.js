import { useEffect, useState } from "react";

export const usePWA = () => {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [isInstalled, setIsInstalled] = useState(false);
  const [updateAvailable, setUpdateAvailable] = useState(false);
  const [swRegistration, setSwRegistration] = useState(null);

  useEffect(() => {
    // Check if app is installed
    const checkInstalled = () => {
      const isStandalone =
        window.matchMedia("(display-mode: standalone)").matches ||
        window.navigator.standalone === true;
      setIsInstalled(isStandalone);
    };

    // Register service worker - SINGLE REGISTRATION POINT
    const registerSW = async () => {
      if ("serviceWorker" in navigator) {
        try {
          // Wait for page load to avoid blocking main thread
          await new Promise((resolve) => {
            if (document.readyState === "complete") {
              resolve();
            } else {
              window.addEventListener("load", resolve, { once: true });
            }
          });

          const registration = await navigator.serviceWorker.register("/sw.js");
          console.log(
            "✅ Service Worker registered successfully:",
            registration
          );
          setSwRegistration(registration);

          // Check for updates on existing registration
          registration.addEventListener("updatefound", () => {
            const newWorker = registration.installing;
            console.log("🔄 New service worker found, installing...");

            newWorker.addEventListener("statechange", () => {
              if (
                newWorker.state === "installed" &&
                navigator.serviceWorker.controller
              ) {
                console.log(
                  "🆕 New service worker installed, update available"
                );
                setUpdateAvailable(true);
              }
            });
          });

          // Check if there's already a waiting service worker
          if (registration.waiting) {
            console.log("⏳ Service worker waiting, update available");
            setUpdateAvailable(true);
          }
        } catch (error) {
          console.error("❌ Service Worker registration failed:", error);
        }
      } else {
        console.log("⚠️ Service Worker not supported in this browser");
      }
    };

    // Online/offline status handlers
    const handleOnline = () => {
      console.log("🌐 App is online");
      setIsOnline(true);
    };

    const handleOffline = () => {
      console.log("📴 App is offline");
      setIsOnline(false);
    };

    // Initialize everything
    checkInstalled();
    registerSW();

    // Add event listeners
    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    // Cleanup
    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  const updateApp = () => {
    if (updateAvailable && swRegistration?.waiting) {
      // Tell the waiting service worker to skip waiting and become active
      swRegistration.waiting.postMessage({ type: "SKIP_WAITING" });

      // Listen for the controlling service worker change
      navigator.serviceWorker.addEventListener("controllerchange", () => {
        console.log("🔄 Service worker updated, reloading page...");
        window.location.reload();
      });
    } else {
      // Fallback: simple reload
      window.location.reload();
    }
  };

  return {
    isOnline,
    isInstalled,
    updateAvailable,
    updateApp,
    swRegistration,
  };
};

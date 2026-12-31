
/*
 * KIOSK TRACKER
 * Root configuration file
 *
 * Supabase credentials are supplied by the
 * Vercel runtime configuration endpoint.
 */

(function () {
  "use strict";

  const CONFIG_ENDPOINT = "/api/config";

  window.KIOSK_CONFIG = {
    SUPABASE_URL: "",
    SUPABASE_ANON_KEY: "",
    READY: false
  };

  window.KIOSK_CONFIG_PROMISE = (async function () {
    try {
      const response = await fetch(CONFIG_ENDPOINT, {
        method: "GET",
        headers: {
          "Accept": "application/json"
        },
        cache: "no-store"
      });

      if (!response.ok) {
        throw new Error("Configuration request failed.");
      }

      const config = await response.json();

      if (
        typeof config.SUPABASE_URL !== "string" ||
        typeof config.SUPABASE_ANON_KEY !== "string" ||
        !config.SUPABASE_URL ||
        !config.SUPABASE_ANON_KEY
      ) {
        throw new Error("Supabase configuration is incomplete.");
      }

      window.KIOSK_CONFIG.SUPABASE_URL =
        config.SUPABASE_URL;

      window.KIOSK_CONFIG.SUPABASE_ANON_KEY =
        config.SUPABASE_ANON_KEY;

      window.KIOSK_CONFIG.READY = true;

      return window.KIOSK_CONFIG;

    } catch (error) {
      console.error("Kiosk configuration error:", error);

      window.KIOSK_CONFIG.READY = false;

      throw error;
    }
  })();
})();

/*
 * KIOSK TRACKER
 * Root configuration file
 * GitHub Pages + Supabase
 */

(function () {
  "use strict";

  window.KIOSK_CONFIG = {
    SUPABASE_URL: "https://fqlcuczznuofksimcwxu.supabase.co",
    SUPABASE_ANON_KEY: "sb_publishable_YKy-lpN9yHmHt0x5t9duQw_LRLqpAzY",
    READY: true
  };

  window.KIOSK_CONFIG_PROMISE = Promise.resolve(
    window.KIOSK_CONFIG
  );
})();

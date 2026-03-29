/**
 * silence.js — Alert Silencer (minimal, no UI)
 *
 * Overrides window.alert / confirm / prompt so they never show a blocking
 * browser dialog. Runs in the page's JS context via "world": "MAIN".
 *
 * ── Return values (what the page receives instead of user input) ──────────
 *   alert()   → undefined   (same as native)
 *   confirm() → true        (auto-accept; change to false to auto-cancel)
 *   prompt()  → ""          (empty string; change to null to simulate cancel)
 *
 * ── Listening for silenced alerts in your automation script ───────────────
 *   document.addEventListener('alertSilenced', e => {
 *     console.log(e.detail); // { type, message, returnValue }
 *   });
 *
 * ── Accessing the log ─────────────────────────────────────────────────────
 *   window.__intercepted__  →  Array of { type, message, returnValue, time }
 */

(function (win) {
  'use strict';

  // ── Guard: skip if already patched ──────────────────────────────────────
  if (win.__interceptActive__) return;
  win.__interceptActive__ = true;

  // ── Log of every intercepted call ───────────────────────────────────────
  const log = [];
  win.__intercepted__ = log;   // expose so automation scripts can read it

  // ── Core: wrap a native dialog function ─────────────────────────────────
  /**
   * @param {string}   type        - 'alert' | 'confirm' | 'prompt'
   * @param {*}        returnValue - value to return to the calling page
   * @returns {Function}           - replacement function
   */
  function intercept(type, returnValue) {
    return function (message) {
      const entry = { type, message: message ?? '', returnValue, time: new Date() };

      log.push(entry);
      document.dispatchEvent(new CustomEvent('alertSilenced', { detail: entry }));

      return returnValue;
    };
  }

  // ── Patch the three blocking dialog APIs ────────────────────────────────
  win.alert   = intercept('alert',   undefined);
  win.confirm = intercept('confirm', true);
  win.prompt  = intercept('prompt',  '');

}(window));

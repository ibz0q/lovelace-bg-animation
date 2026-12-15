// Shared between the HA setup script and the Playwright tests.
export const DASHBOARD_PATH = 'bg-test';
export const VIEW_PATH = 'main';
export const PLUGIN_URL = '/local/lovelace-bg-animation/dist/bg-animation.min.js';
// Two packages so the playlist controls can be exercised. Order matches sort: id_asc.
export const PACKAGES = ['animation.1.home-assistant-particles', 'animation.11.space'];

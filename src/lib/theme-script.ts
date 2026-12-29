export const THEME_KEY = "debopriyo-theme";

/**
 * Runs in the page's head, before anything is drawn, so the right colours show from the first frame.
 * A saved choice wins. Without one, the site follows the visitor's device.
 * It also marks visits that start part way down the page, so every section is laid out at once (see globals.css).
 */
export const themeScript = `(function(){var t;try{t=localStorage.getItem("${THEME_KEY}")}catch(e){}if(t?t==="dark":matchMedia("(prefers-color-scheme: dark)").matches)document.documentElement.classList.add("night");var n=performance.getEntriesByType("navigation")[0];if(location.hash||(n&&n.type!=="navigate"))document.documentElement.classList.add("whole")})()`;

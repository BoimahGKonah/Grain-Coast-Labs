/**
 * Lite mode: system fonts, no animations, no decorative effects.
 * State lives on <html data-lite="true">; the choice is saved in localStorage.
 * With no saved choice, it follows the browser's Data Saver setting
 * (navigator.connection.saveData).
 */
export const LITE_STORAGE_KEY = "gcl-lite";
export const LITE_EVENT = "gcl-lite-change";

/**
 * Runs in <head> before the page is drawn, so there is no flash of fonts or
 * animations. Kept tiny and dependency-free; every access is guarded.
 */
export const liteModeBootScript = `(function(){try{var d=document.documentElement,s=null;try{s=localStorage.getItem("${LITE_STORAGE_KEY}")}catch(e){}var c=navigator.connection;if(s==="1"||(s===null&&c&&c.saveData===true)){d.setAttribute("data-lite","true")}}catch(e){}})();`;

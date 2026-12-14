export const INTRO_KEY = "smec-intro";

/** Runs before the page paints: shows the intro on the first page of a visit only. */
export const introScript = `try{if(!sessionStorage.getItem("${INTRO_KEY}")&&!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.classList.add("intro")}catch(e){}`;

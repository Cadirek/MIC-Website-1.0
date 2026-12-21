export const THEME_KEY = "mic-theme";

/* Colour of the browser's own bar on phones. Same as --bg in styles/theme.css. */
export const THEME_COLOR = { dark: "#050505", light: "#f4f7fb" };

export type Theme = keyof typeof THEME_COLOR;

/*
 * Light is the default, set on <html> in app/layout.tsx; only a visitor's own choice of dark is applied.
 * The theme-color tag is made here, not in Next's viewport export, which would reset it on every page change.
 */
export const THEME_SCRIPT = `(function(){var d=document,c="${THEME_COLOR.light}";try{if(localStorage.getItem("${THEME_KEY}")==="dark"){delete d.documentElement.dataset.theme;c="${THEME_COLOR.dark}"}}catch(e){}var m=d.createElement("meta");m.name="theme-color";m.content=c;d.head.appendChild(m)})()`;

# Lily's Dev Portfolio

A simple static portfolio site built with HTML, CSS, and JavaScript. It showcases featured projects, education and internship experience, contact links, and an interactive image viewer for education photos.

## Contents

- `index.html` — main portfolio page
- `styles.css` — stylesheet for layout, theme, and responsive design
- `script.js` — project rendering, image modal, and page behavior
- `images/` — portfolio images used in the page

## Local development

1. Open a terminal in this folder.
2. Run a static server, for example:
   - `python -m http.server 8000`
3. Open `http://127.0.0.1:8000/` in your browser.

## Notes

- The page uses browser `localStorage` to keep the project list between reloads.
- If you update `script.js`, clear local storage or hard refresh the browser to see the latest changes.

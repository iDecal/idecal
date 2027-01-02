# Website fonts

H1–H6, desktop/mobile navigation and footer text use **Lexend Variable**. Body copy uses **Inter Variable**. SVG logo/icon lettering keeps its own font.

Both fonts are served locally through Fontsource. `Layout.astro` imports the variable font definitions and preloads Latin and Vietnamese subsets. Heading sizes, weights, colors and responsive rules remain in `heading-policy.css`.

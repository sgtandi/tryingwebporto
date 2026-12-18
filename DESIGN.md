# DESIGN.md: Andi Naufal portfolio

Direction from the owner (Nov 2026): laid out like a printed portfolio the owner shared. Three
boards: a justified uppercase cover, an about page with a polaroid, and a ruled contents table.

## Rules

- **Colour:** pure white `#ffffff` (never off-white or cream, even where the reference is grey paper), near-black `#161616` text, grey `#6b6b6b` for secondary text, `#bdbdbd` rules. The portrait and work keep their own colour.
- **Type:** Inter Tight, 400, 500 and 600. The cover is large uppercase 400 with each line justified edge to edge (`.jl`); "2026 Portfolio" is centred. Section headings are 14px 600, sentence case. Body is 13px; lists are 11px.
- **Boards:** each home section (`.board`) is at least one screen tall on desktop, with wide side margins (`--side`).
- **About:** three columns. The portrait sits in a polaroid (white border, thicker at the bottom, soft shadow), with the name and contacts under it; then About me, Education and Experience; then Skills and Tools.
- **Contents:** a running head ("Andi Naufal | Portfolio" / "Contents"), then a table in the lower right: number, project in bold uppercase, and sub-items "01.1 / The brief" that link into the case studies, each on its own grey rule.
- **Case studies:** the same running head and type; the title uses the cover style.

- **Gallery look (Dec 2026, after rivostudio.framer.website):** warm grey (#eeeeec), Inter 500 with tight tracking, huge titles. Every page shares a header: a black menu square that opens a white card of links, the name on a white tab, ©2026 top right. Home (`index.html`) is one screen: a strip of six project images where the open one is wide (click a narrow one to open it, the open one to visit; arrows and ‹ › also step through), the project name huge below, a two-line blurb at right. Project pages and `about.html` open with the title, a meta line, a short intro and "‹ All work" on the left and one large image on the right; sections put a small label left and large text from a third across; "Next project" shows the name huge with a thumbnail and ↗. All styles live in `styles.css` (base layout, then the "Gallery look" section) and behavior in `script.js`. Bump the `?v=` on both links when they change.

## Files

- `styles.css` is the only stylesheet, shared by the home page and `work/*.html`.
- `script.js` runs the clock and the click-to-enlarge on case-study images.

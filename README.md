# Siddu Thangallapally

A static portfolio for [GitHub Pages](https://thangallapallysiddu-10.github.io/siddu-portfolio/). It uses HTML, CSS and browser JavaScript. You can open `index.html` directly, or run this command from the repository root for a local server.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Visit [the local portfolio](http://127.0.0.1:8000/). There are no packages to install or build commands to run.

## Updating the site

- Edit the introduction, projects, job history and contact links in `index.html`. Each project includes a short description and a longer write-up. JavaScript opens the write-up in a dialog. Without JavaScript the full text stays on the page.
- Replace `assets/siddu-thangallapally-resume.pdf` to update the résumé download. This file is public when the site is published.
- Keep asset paths relative so the site also works under `/siddu-portfolio/`. If the public address changes, update the canonical and Open Graph links.
- The portrait uses two AVIF sizes and a WebP fallback. The original `photo.jpeg` is retained for link previews.
- The project illustrations are original SVGs. The technology and GitHub icons come from [Simple Icons](https://simpleicons.org/). The local [Geist](https://github.com/vercel/geist-font) Latin subset includes its [font license](assets/Geist-LICENSE.txt).

## Quick checks

At desktop and phone widths, try the menu, the project buttons, Escape to dismiss a project, the résumé download and the contact links. Direct links such as `#education` should expand the matching section.

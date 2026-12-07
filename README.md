# vk675.vercel.app

My personal portfolio, written by hand in plain HTML, CSS and JavaScript and hosted on Vercel.

**Live:** [vk675.vercel.app](https://vk675.vercel.app)

<p>
  <img src="docs/desktop.jpg" alt="The portfolio on a laptop: name, tagline and screenshots of my projects in browser windows" width="72%">
  <img src="docs/mobile.jpg" alt="The same page on a phone" width="24%">
</p>

## What's inside

- **Eleven projects**, each with a tile on the home page and its own page (`project.html?id=sunny`).
- **A moving hero:** glowing dots drift behind my name, a butterfly flies by and a cat follows it with its eyes. The motion pauses when the hero is off screen and stops for people who ask for reduced motion.
- **A developer pass:** an about-me card in the style of a wallet pass, with a QR code to my GitHub.
- **A tools pyramid:** languages at the base, then frameworks and data, then mobile and cloud.
- **No cookies, no trackers:** fonts and icons are served from the site itself, and a short privacy page explains the rest.

## Built with

- **Markup and style:** HTML, CSS (no framework)
- **Scripts:** JavaScript (no libraries)
- **Fonts:** Geist, Geist Mono and Pacifico, self-hosted
- **Icons:** [devicon](https://devicon.dev)
- **Hosting:** Vercel

## Running locally

There is no build step and nothing to install.

1. Clone the repository

   ```sh
   git clone https://github.com/VK675/portfolio.git
   cd portfolio
   ```

2. Open `index.html` in a browser, or serve the folder

   ```sh
   python3 -m http.server
   ```

## Adding a project

1. Add an object to `PROJECTS` in `projects.js`: title, one-line blurb, stack, screenshot and links.
2. Add its `id` and a tile size to `WORK` in `script.js`.

The home page tile and the project page are both built from that one object.

## Notes

- **Why no framework.** A one-page site does not need one. The whole site is under 900 lines, loads fast and runs straight from the folder.
- **One source of data.** `projects.js` feeds the home page and the project page, so a project is never described twice.
- **Planned first.** Before writing code I drew how a visitor moves through the site: projects, about, contact, code. The draw.io flowchart is in `design/`.

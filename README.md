# Project-Z Construction Services — Website Source

A responsive, multi-page static website for Project-Z Construction Services, built from supplied photographs, walkthrough videos, and client information. No AI-generated concept photography is used.

## Website pages

| Page | File |
| --- | --- |
| Home | `index.html` |
| About | `about.html` |
| Our Work | `projects.html` |
| Services | `services.html` |
| FAQs | `faq.html` |
| Build your project / meeting request | `contact.html` |
| Individual project detail pages | `project-*.html` (nine pages) |

The project pages link to actual images and video walkthroughs with their original audio tracks. All videos use only the browser's built-in playback, seek, volume and full-screen controls—no extra control buttons or custom timeline. The mobile header expands into a menu, and every page shares the same navigation.

## Open in Visual Studio Code

1. Extract the ZIP and open the extracted website folder.
2. Open `index.html` in a browser or with the optional **Live Server** VS Code extension.
3. Keep all HTML files together and preserve the `assets/` folder alongside them.

No framework, build command, or API key is required to run the extracted website.

## Update the existing GitHub Pages site

The GitHub repository is `sheld-jz/Project-Z`. Upload **all 15 HTML files** to the repository root and the complete updated `assets/` folder (including `portfolio/`, `videos/`, `site.css`, and `site.js`). The root-level `index.html` must remain at the root, not inside another folder.

In GitHub **Settings → Pages**, keep **Deploy from a branch → main → /(root)**. After committing, wait for GitHub Pages to rebuild. All links are relative and work under `sheld-jz.github.io/Project-Z/`.

## Curated new portfolio

Six additional project groups were identified from folders labeled `AMAIA`, `B15L11`, `B15L17`, `B21L46`, `B25L41`, and `B25L64&65`. Public-facing titles are descriptive and avoid claiming unverified locations. The `LUIS` folder appears to show the **same Angeles City residence already featured on the website**, so six selected angles were added to the existing Angeles renovation detail page instead of making a duplicate project.

Two exact duplicate photo files were identified in `B21L46` and omitted. Very similar alternate angles were curated for clarity. Original JPGs were converted to optimized WebP images; nine selected real clips were converted to web-friendly H.264 MP4 files with posters extracted from the clips.

The existing credits are retained:

- **Bacolor Bungalow** — Designed and built by Project-Z Construction Services
- **Angeles City Renovation** — Design by Symetrika · Built by Project-Z

## Customize

- **Text and page markup:** Generated HTML files at the root.
- **Colors, typography, and responsive layout:** `assets/site.css`.
- **Navigation, galleries and inquiry interactions:** `assets/site.js`.
- **Photos:** `assets/portfolio/` and root-level WebP files in `assets/`.
- **Videos and poster frames:** `assets/videos/`.
- **Rebuild page markup:** In the repository source checkout, run `node site-build/build.mjs` (optional; requires Node.js).

## Important: Contact form delivery

The detailed three-step project planner and shorter planning meeting form generate an **email draft** to `projectzcons@gmail.com`. Visitors must open the draft and press **Send** in their email app. A downloaded project brief only saves to the visitor's device. Neither form automatically transmits information, confirms receipt, books a meeting, or generates a quotation. A verified form-processing service and privacy policy would be needed before enabling automatic submissions.

## Client contact

- Phone: 0936 675 0632
- Email: projectzcons@gmail.com
- Facebook: https://www.facebook.com/projectzcons

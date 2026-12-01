# Project-Z Construction Services — Website Source

This is a responsive, static website for Project-Z Construction Services. It uses the client's supplied photographs and logo. No AI-generated concept images are included.

## Open in VS Code

1. Extract `project-z-website-bacolor-update.zip`.
2. Open the extracted `Project-Z-Website-Bacolor` folder in Visual Studio Code.
3. Open `index.html` in your browser, or use the optional **Live Server** VS Code extension and choose **Open with Live Server**.

No installation, framework, build command, or API key is required. Keep the `assets` folder next to `index.html` so the photographs and logo load correctly.

## Update your GitHub Pages website

In the existing `sheld-jz/Project-Z` repository, replace the root-level `index.html` with this version. Then upload the **three new** `bacolor-bungalow-*.webp` photos into the repository's existing `assets/` folder. All of the original WebP photos stay there. If starting a new repository instead, upload `index.html` and the entire `assets/` folder together at the same directory level.

## Edit the website

- **Content and page layout:** `index.html` (the HTML elements inside `<body>`).
- **Colors, fonts, spacing, and responsive layouts:** the `<style>` section near the top of `index.html`.
- **Interactive features:** the `<script>` section near the bottom of `index.html`.
- **Photos and logo:** the WebP files inside `assets/`.
- **Contact details:** search for `0936 675 0632`, `projectzcons@gmail.com`, or `projectzcons` in `index.html`.

## Screen sizes and features

The design adapts to desktop, laptop, tablet, and mobile widths. Layout changes are defined around 1080px, 850px, 600px, and 400px. Mobile screens get a hamburger menu, single-column content, more comfortable touch controls, and smaller photo layouts.

Features include a Bacolor residential design-and-build project with actual construction photographs, an Angeles City renovation with the correct design/build credits, a photo lightbox, gallery filters, service details, an FAQ, a short meeting-request form, a three-step detailed inquiry brief, and click-to-call or email links.

**Important:** The meeting request currently prepares an email draft. Visitors must click **Open Email Draft** and press Send in their email app; no request is automatically submitted or received. The detailed project brief behaves similarly. A preferred meeting date is not a confirmed booking.

To enable real meeting-request submissions, create and verify a form with a reputable service such as Formspree, then put its confirmed HTTPS endpoint in the `data-endpoint` attribute of `<form id="meeting-form">`. Only after the service returns a successful response will the site display a receipt confirmation. Test the full flow, including the notification email, before advertising it to clients. The Site itself has no database or backend. Google Fonts are requested from the internet but the page has local fallback fonts.

## Client contact

- Telephone: 0936 675 0632
- Email: projectzcons@gmail.com
- Facebook: https://www.facebook.com/projectzcons

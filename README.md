# TurtleID | Eastern box turtle re-identification

[View live site](https://keoramets.github.io/turtleid-site/) · [Portfolio](https://keoramets.github.io/julius-portfolio-website/)

Can a phone recognize a turtle it has seen before? This Franklin College research project explores whether shell patterns can help biologists identify individual turtles during fieldwork, even without a network connection.

[![TurtleID research homepage featuring an Eastern box turtle](https://raw.githubusercontent.com/keoramets/julius-portfolio-website/bf85e342d9e8867324977ae8ba4236f391b25b3c/docs/previews/turtleid-site.jpg)](https://keoramets.github.io/turtleid-site/)

## Explore the project

- [Research methods](https://keoramets.github.io/turtleid-site/research.html) explain how candidate matches are evaluated.
- [App walkthrough](https://keoramets.github.io/turtleid-site/app.html) follows the field workflow screen by screen.
- [Documentation](https://keoramets.github.io/turtleid-site/docs.html) covers installation and development.

This repository hosts the public research site and model catalog. The website uses HTML, CSS and JavaScript with no build step.

## Files

| File | Page |
|---|---|
| index.html | Home: the research story, the turtle, the app, photos, sponsor |
| turtle.html | The eastern box turtle: shell features, why it matters |
| research.html | Research question, methods, evaluation, timeline |
| app.html | Screen-by-screen walkthrough of the app with steps |
| docs.html | Install and developer documentation |
| publications.html | Publications, how to cite, reading list |
| about.html | Julius, mentors, AI Student Research Fellows program, credits |
| contribute.html | Contributing, data rules, licence, contact |
| guide/ | The 28-step build guide (copied from the app) |
| assets/css/site.css | All styles. Colors are tokens at the top |
| assets/js/site.js | Phone menu, light/dark switch, copy buttons |
| assets/photos/ | Photos (see FILL-IN.md for names) |
| assets/screens/ | App screen images used in the walkthrough |
| assets/img/ | Shell illustrations and diagrams |

The header and footer are repeated in every page. If you add a page or change a
menu link, change it in all eight HTML files (VS Code: Edit, Replace in Files).

## Preview on your PC

Double-click index.html, or in VS Code install the "Live Server" extension and
choose "Open with Live Server".

## Publish free on GitHub Pages

Option A, its own repository (site at https://keoramets.github.io/turtleid-site/):
1. Create a new public repository on GitHub, for example turtleid-site.
2. Upload everything in this folder (keep the folder structure, include .nojekyll).
3. Repository Settings, Pages, Source: "Deploy from a branch", Branch: main, folder / (root). Save.
4. After a minute the site is live at the address GitHub shows.

Option B, inside the app repository: put this folder in the app repo as /docs,
then in Settings, Pages choose Branch: main, folder /docs.

## Publish free on Netlify

The site is plain HTML with no build step, so Netlify can host it as-is.
- Quickest: log in at app.netlify.com, open "Add new site", choose "Deploy manually"
  and drag this whole folder onto the page. You get a netlify.app address at once.
- Auto-updating: put the folder in a GitHub repository, then "Add new site",
  "Import an existing project", pick the repository. Leave the build command empty
  and set the publish directory to the folder that holds index.html
  (the repository root, or docs if you put it there). Every push then redeploys.
- A custom domain can be added later under Domain management.

## Placeholders

Every spot that needs your information is marked with class="todo" and shows as a
dashed orange box. Search the HTML for: class="todo"
See FILL-IN.md for the full list.

## Zoom figures

The diagrams with highlighted areas, dotted lines and magnifying circles are
`<figure class="zoomfig">` blocks. Each highlighted area is a `<span class="zf-mark">`
with left, top, width and height in percent of the image. The circles and lines are
drawn by assets/js/site.js, so you only move the boxes.

## AI models for the app

The app's Settings, Get AI models, Download from TurtleID reads
https://keoramets.github.io/turtleid-site/models/models.json

- `models/models.json`: one entry per model: its `.json` card plus a `url`.
- The `.onnx` files are attached to this repository's releases (Pages has a
  100 MB file limit; releases allow 2 GB).
- To add a model: export it in the app repo (`ml\export_onnx.py`), make a
  release here tagged `<id>-<version>` with the `.onnx` and `.json`, then add
  the card plus `url` to `models/models.json` and push.

DINOv2 Small: Apache License 2.0, Copyright Meta Platforms, Inc. and affiliates.
https://github.com/facebookresearch/dinov2

## Editing notes

The list of things still to fill in is kept privately in the app repo
(docs/website-FILL-IN.md). The "Fill in" boxes are hidden on the live site by
the last rule in assets/css/site.css; delete that rule to see them while editing.

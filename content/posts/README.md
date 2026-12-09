# Posts

Every markdown file in this folder is a post at `/blog/<filename>`. It also shows up as a tile on the home page and under its tag.

```md
---
title: The title
date: 2026-12-09
tags: [guitars]          # guitars, kitchen, pond, workshop, records, code
type: post               # post, recipe, or log
description: One line for tiles and link previews. Falls back to the first paragraph.
image: /guitars/deco.jpg # optional, put images in public/
featured: true           # optional, bigger type in the writing list
draft: true              # only shows in `npm run dev`
---

Regular markdown here.
```

- The first tag decides the tile color and which filter it lives under. Tags are defined in `src/lib/tags.ts`.
- `type: recipe` adds a recipe card with `yield`, `time`, and `ingredients`. Copy `_recipe-template.md`.
- `draft: true` hides the post everywhere except `npm run dev`. Delete the line to publish.
- Files starting with `_` and this README are ignored.

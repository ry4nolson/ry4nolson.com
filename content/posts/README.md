# Blog posts

Drop a markdown file in this folder and it becomes a post at `/blog/<filename>`.

```md
---
title: The title
date: 2026-12-09
description: Optional. One line for the list and link previews. Falls back to the first paragraph.
tags: [mac, side-projects]
draft: true
---

Write here. Regular markdown, GFM tables, code blocks, images from /public.
```

- `draft: true` shows the post in `npm run dev` with a draft badge and hides it everywhere else (site, home page, RSS). Delete the line or set it to `false` to publish.
- Files starting with `_` and this README are ignored.
- Posts are sorted newest first by `date`.
- Images: put them in `public/blog/` and use `![alt](/blog/whatever.png)`.

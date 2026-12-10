---
title: Recipe name
date: 2026-12-09
type: recipe
tags: [kitchen]
version: "1"
time: about 2 hr
description: One line for the top of the page and link previews.
draft: true

# the batch picker. one entry per column on your sheet. pieces/each/total feed the split calculator.
batches:
  - label: Small
    detail: 3 x 4" pans
    pieces: 3
    each: 95       # grams per piece
    total: 284     # grams of dough, about
  - label: Large
    detail: 3 x 6" pans
    pieces: 3
    each: 213
    total: 639
    untested: true # shows an "untested" tag

# a list is one value per batch, a single value is the same for every batch.
# weight shows when "grams" is picked, volume when "cups" is picked. either can be missing.
ingredients:
  - item: Bread flour
    group: dry, in the bowl   # optional heading
    weight: [150 g, 338 g]
    volume: [1 1/4 cups, 2 3/4 cups + 1 tbsp]
  - item: Potato flakes
    optional: true            # gets a skip button
    weight: [5 g, 11 g]
    note: Small print under the ingredient.

# oven toggle. time is per batch, and the bake timer uses the low end of it.
ovens:
  - label: Oven
    temp: 375F
    rack: middle rack
    time: [18-22 min, 20-25 min]
  - label: Toaster oven
    temp: 350F convection
    rack: lowest rack
    time: [15-20 min, about 20 min]

# do = the instruction, done = "move on when". both are optional except do.
# tokens fill in from the picked batch and oven: {pieces} {each} {total} {batch} {oven} {temp} {rack} {bake}
# a line that starts with { needs quotes around it.
steps:
  - title: Mix
    do: Stir it all together.
    done: No dry flour left.
    facts:                    # little per-batch numbers next to the step
      - label: by hand
        value: [65 strokes, 150 strokes]
  - title: Rest
    do: Cover it.
    timer: 10                 # plain minutes
  - title: Rise
    do: Oven off, light on.
    timer:
      label: rise, first look
      minutes: 35             # when the alarm goes off
      hint: usually 40-60 min
  - title: Bake
    do: Split into {pieces}, about {each} each. Bake at {temp}, {bake}.
    timer: bake               # uses the picked oven and batch
---

Copy this file, drop the underscore from the name, fill it in. Files that start with `_` are ignored.

Everything down here shows up under "notes" at the bottom of the page. Markdown tables work for troubleshooting.

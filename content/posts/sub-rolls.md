---
title: Easy sub rolls
date: 2026-12-09
type: recipe
tags: [kitchen]
version: "2"
time: about 2 1/2 hr, 20 min of it work
description: Stand mixer does the mixing and kneading, the silicone mold holds the shape. Four 8 inch rolls is one mold.
noun: roll
quantity: { min: 1, max: 8, default: 4 }
sizes:
  - label: 8"
    detail: 4 channel mold
    each: 160
  - label: 12"
    detail: 3 channel French mold
    each: 213
    untested: true
dough: 640
gear:
  - label: The 4 channel mold
    url: https://link.amazon/B0ipb5xUl
    sizes: [0]
ingredients:
  - item: Bread flour
    g: 365
    density: 2.5
    note: Spoon and level if you're using cups.
  - item: Water
    ml: 230
    cups: scant 1 cup
  - item: Instant yeast
    g: 7
    density: 3.2
    packet: 7
  - item: Butter
    g: 21
    density: 4.7
  - item: Sugar
    g: 15
    density: 4.1
  - item: Table salt
    g: 7
    density: 6
ovens:
  - label: Full oven
    temp: 375F
    rack: middle rack
    note: Dark pan? 350F.
    time: 18-24 min
  - label: Toaster oven
    temp: 340F
    mode: convection
    rack: lowest rack
    time: 18-24 min
steps:
  - title: Dry
    do: Set the mold in the sheet pan and spray the channels lightly. Dough hook on. Flour, sugar, yeast and salt into the mixer bowl, lowest speed, 15 seconds. The yeast goes in the flour, not the water.
    done: It looks like plain flour again.
  - title: Heat
    do: Microwave the water and butter in 15 second bursts until the butter melts. Check it with the thermometer.
    done: It reads 110 to 130F. Aim for 120. Over 130? Let it cool. Hot water kills yeast.
  - title: Mix
    do: Mixer on low. Pour the liquid in and run it about 1 minute. Flour stuck in the bottom? Stop and scrape it up once. Then turn it off and rest 10 minutes in the bowl.
    done: No dry flour left. Still dry and shaggy? Add water 1 tsp at a time.
    timer:
      label: rest
      minutes: 10
  - title: Knead
    do: Speed 2 for 6 to 8 minutes. Never above 2. Dough riding the hook in a ball? Stop, push it down, keep going.
    done: Smooth, bowl sides clean. A small piece stretches thin without tearing. Sticking to the bowl at 5 minutes? Add flour 1 tsp at a time.
    timer:
      label: knead
      minutes: 6
      hint: 6-8 min on speed 2
  - title: Rest
    do: Cover the bowl with a plate. Don't skip it.
    done: The timer goes off. Rested dough rolls out. Tight dough springs back.
    timer:
      label: rest
      minutes: 10
  - title: Split
    do: Weigh all the dough. Cut it into {pieces} equal pieces, about {each} each. No flour on the counter. The dough needs to grip.
    done: Every piece is within a few grams of the others.
  - title: Shape
    do: Pat a piece into a flat rectangle, about 7" wide and 4" front to back. Roll it up tight from the long side, like a sleeping bag. Pinch the seam shut end to end. Lay it seam side down in a channel.
    done: The log lies flat in the channel, a little shorter than the channel, seam underneath. Dough keeps shrinking back? Walk away 5 minutes, then finish.
  - title: Rise
    do: No cover. Oven OFF, light ON. Mold stays in the sheet pan. Go by the dough, not the clock.
    done: The dough fills the channel and crowns just above the rim. Poke one with a floured finger, the dent fills back in slowly. Fills fast? More time. Doesn't fill at all? Bake it now.
    timer:
      label: rise, first look
      minutes: 35
      hint: usually 40-60 min
  - title: Preheat
    do: TAKE THE ROLLS OUT OF THE OVEN. Then preheat to {temp}. {note} The rolls wait on the counter.
    done: The oven is at temperature.
  - title: Bake
    do: Brush the tops with water. Optional, one cut down the length, 1/4" deep, serrated knife. Not sure? Skip it. Bake in the mold, mold in the sheet pan. {heat}, {bake}, {rack}. {note}
    done: The center of a roll reads 190F. Go by the thermometer, not the color. Top brown but sides pale? Lift the rolls out of the mold onto the pan, 3 more minutes.
    timer: bake
  - title: Cool
    do: Lift them out of the mold onto a rack right away, or the bottoms steam. Want a softer crust? Brush with butter right now.
    done: 20 minutes have passed. Then slice.
    timer:
      label: cool
      minutes: 20
---

**What changed from v1.** Sized for the mold's 8 x 2 3/8" channels. Each roll is 160 g, up from 140, and the channel holds the width, so they bake up taller and narrower. Yeast is one whole packet. v1 got a full packet by accident and came out right.

v2 hasn't been baked yet. the 160 g size and the rise cue are worked out from the channel size. i'll update after the first bake.

**3 channel French mold.** Same batch, 3 pieces of about 213 g, for 12" rolls. Not tested. Measure a channel when it shows up.

**Yeast.** Old packet? Stir 1/4 tsp into 2 tbsp lukewarm water with a pinch of sugar. No bubbles in 10 minutes means it's dead.

**Freezing.** Cool them all the way, about an hour. Slice most of the way through, bag them, squeeze the air out. Best inside a month. Thaw 30-45 minutes in the bag, or straight from frozen at 325F for 8-10 minutes.

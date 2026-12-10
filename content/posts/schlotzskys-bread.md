---
title: Schlotzsky's bread
date: 2026-12-09
type: recipe
tags: [kitchen]
version: "3"
time: about 2 1/2 hr
description: A batter bread. One rise. Grams first, the scale is the number to trust.
image: "TODO: the sandwich cross-section"
noun: bun
quantity: { min: 1, max: 6, default: 3 }
sizes:
  - label: 4"
    detail: slider
    each: 95
  - label: 5"
    detail: personal sandwich
    each: 142
  - label: 6"
    detail: full size
    each: 213
defaultSize: 1
dough: 426
gear:
  - label: The round pans
    url: https://link.amazon/B08hsHlE8
ingredients:
  - group: for the pans
    item: Soft butter
    perPiece: [0.67, 1, 1.5]
  - group: for the pans
    item: Cornmeal
    perPiece: [0.19, 0.33, 0.5]
  - group: dry, in the bowl
    item: Bread flour
    g: 225
    density: 2.5
  - group: dry, in the bowl
    item: Sugar
    g: 12.5
    density: 4.1
  - group: dry, in the bowl
    item: Instant yeast
    g: 5
    density: 3.2
    packet: 7
  - group: dry, in the bowl
    item: Fine salt
    g: 2.5
    density: 6
  - group: wet, in the mug
    item: Milk
    ml: 120
  - group: wet, in the mug
    item: Water
    ml: 60
  - group: wet, in the mug
    item: Baking soda
    g: 0.75
    density: 6
ovens:
  - label: Toaster oven
    temp: 350F convection
    rack: lowest rack, Bake mode
    time: [15-20 min, 17-22 min, about 20 min]
  - label: Big oven
    temp: 375F
    rack: middle rack
    time: [18-22 min, 20-25 min, 20-25 min]
steps:
  - title: Butter the pans
    do: Soft butter, not melted, rubbed on the bottoms and all the way up the walls. Cornmeal while it's still tacky, walls included.
  - title: Mix the dry
    do: Flour, sugar, yeast and salt in the mixer bowl. Stir them together. Yeast goes in here, not in the liquid. The flour protects it from hot spots.
  - title: Warm the wet
    do: Milk and water in a mug. Microwave in 10 second bursts, stirring between each. Then stir in the baking soda.
    done: About 120F, anywhere from 110 to 130. Over 130, let it cool.
  - title: Mix
    do: Pour the wet into the dry. Paddle on speed 4.
    done: It clings to the paddle and stretches. Sticky, too soft to knead, too thick to pour.
    facts:
      - label: mixer, speed 4
        value: 3-5 min
      - label: or by hand
        perGram: 0.235
        unit: strokes
        round: 5
    timer:
      label: mix
      minutes: 3
      hint: 3-5 min
  - title: Check it
    do: "Check the consistency. Too dry, sits in a firm lump or pulls clean off the bowl: add water 1 tbsp at a time. Too wet, pours like pancake batter: stir in flour 1 tbsp at a time until it drops off the spoon in slow blobs. Not sure? Weigh it, about {total}."
    facts:
      - label: batter in the bowl
        value: about {total}
  - title: Pan it
    do: Weigh the batter into the {pieces} pans, about {each} each. Spread it to the edges with a wet spatula. No cover.
  - title: One rise
    do: All the pans on one rack in the big oven, off, light on, same distance from the bulb. Go by size, not the clock.
    done: Doubled and domed.
    timer:
      label: rise
      minutes: 65
      hint: anywhere from 45 to 75 min
    photo: "TODO: the risen batter in the pans"
  - title: Bake
    do: "{oven} at {temp}, {rack}, {bake}. All together. Turn the pans halfway."
    done: Golden, and 190 to 200F inside.
    timer: bake
  - title: Release and cool
    do: About 5 minutes out of the oven, run a butter knife around the edges while the pans are still hot. The edges set like glue as the pan cools. Turn the buns onto a rack and cool 30 to 60 minutes before slicing, about an hour for 6".
    done: Barely warm. Then slice.
    timer:
      label: knife out at
      minutes: 5
    photo: "TODO: the cut crumb"
---

## If it goes wrong

| | |
|---|---|
| **Soft, crumbly, no chew** | Too much water. That was the v2 bake at 89 percent. If v3 still eats that way, take another 2 tsp of water off 3 medium buns (1 tbsp off 3 large) next time. |
| **Heavy or tight** | Went too far the other way. Put half of the last cut back. |
| **Stiff lump in the bowl** | Liquid is short. Weigh the bowl against the step 5 number, then add water 1 tbsp at a time. Adding it late doesn't hurt anything. |
| **Barely moved after an hour** | Test the yeast (see notes). If the yeast is fine, the liquid was over 130F or the oven is cold. Keep waiting. |
| **Doughy middle** | Usually sliced hot. A 6" bun is still 170F in the middle 20 minutes out of the oven. Wait until it's barely warm. |
| **Stuck in the pan** | Oil spray slides down steel walls during the rise. Soft butter stays put. And don't skip the knife at 5 minutes, the edges set like glue as the pan cools. |
| **Top dried out or skinned over** | Flip a big bowl or a sheet pan over the pans for the rise. Nothing touches the batter. Wrap or wax paper laid on top sticks and deflates it. |
| **One bun behind the others** | Uneven split or uneven distance from the oven light. Weigh the pans and swap their spots halfway through the rise. |

## Tweaks

Change one thing at a time and write down what you did. Amounts are for 3 medium buns. Scale them with your batch.

| | |
|---|---|
| **No milk, or more chew** | Use water for all of it. For 3 buns: 110 mL at 4", 165 mL at 5", 250 mL at 6". Warm milk softens gluten a little, so this may add chew. Browns a little less. |
| **More tang** | 1 tsp white vinegar in the last minute of mixing. Real Schlotzsky's is not very sour, so go light. |
| **More flavor, no new ingredients** | Mix at night, cover the bowl, and let it rise in the fridge overnight. Pan it cold and give it an hour or so in the oven with the light on before baking. |
| **Less bland** | Take the salt up to 1 tsp. |
| **Add-ins** | Jalapenos, cheese, whatever. Last minute of mixing, not the start. Pat pickled stuff dry first, the brine is extra water. |
| **Seeds** | Sprinkle them on the wet batter right after it goes in the pan. They stick on their own. |
| **Softer top crust** | Butter the tops as soon as they're out of the pans. |
| **Softer flour** | All purpose works at the same weight. Softer, less chew, a slightly looser batter. |
| **Potato flake starter** | It's a liquid, so it replaces the water, not the flour. Swap your batch's water for the same amount of starter, skip the sugar, and drop the yeast to 1/4 tsp or leave it out. Rise 6 to 12 hours, until doubled. Sweeter and more sour than Schlotzsky's. |

## Notes

**What changed from v2.** Water cut from 89 to 80 percent. Butter on the pans instead of oil spray. No cover on the rise. Mixer instead of the spoon. Liquid checked at 120F. Knife around the edge at 5 minutes. Longer cool for large.

**Bake log.** Nov 22, v2, large: bread flour, mixer on 4 for 3 to 5 minutes, 65 minute rise, toaster oven 350F convection, 20 minutes to 200F. Great rise and color. Crumb too soft: crumbly, and it disappeared when you bit it. Stuck to the sprayed pans. Wax paper stuck and deflated one bun. v3 has not been baked yet. The 80 percent number is the next test, not a result.

**Yeast.** Amounts are for instant or RapidRise, one rise. A packet is 2 1/4 tsp. Fold an opened packet shut, clip it, fridge, use within a week or two. Test it: 1/4 tsp in 2 tbsp lukewarm water with a pinch of sugar. No bubbles in 10 minutes means it's dead.

**Toaster oven.** The top element is close, so tops color before the middle and the bottom are done. Lowest rack, and go by the thermometer, not the color. Tops too dark early? Lay foil loosely over the pans. No convection: 375F.

**Other.** Fine salt, table or fine pink. Liquids can go on the scale, 1 mL is 1 g. Weigh the flour, a scooped cup runs 20 percent heavy. Keep them under the bread dome for two days, or slice and freeze so they toast from frozen.

**Nutrition, per bun.** Small 4": 176 kcal, 39 g carbs, 5 g protein, 194 mg sodium. Medium 5": 263 kcal, 58 g carbs, 8 g protein, 291 mg sodium. Large 6": 395 kcal, 87 g carbs, 12 g protein, 436 mg sodium.

Started from jacksonsjob.com, with ideas from allrecipes.com and aspicyperspective.com.

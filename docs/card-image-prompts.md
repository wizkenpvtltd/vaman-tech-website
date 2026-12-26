# Flip-card image prompts (for Gemini image generation)

Ten prompts, one per flip card. Six Capabilities cards, four Work cards.

## How to use

1. Paste the **Style block** first, then the card's **Subject** line, as one prompt.
2. Generate all ten in a single session. For cards 2–10, add
   *"Match the exact style, palette, line weight and lighting of the previous image."*
   Consistency across the set matters more than any single image.
3. Request **PNG with a transparent background**. If the model refuses or bakes in
   a background, regenerate with: *"Place the subject on a solid, perfectly flat
   #FF00FF magenta background with no shading or gradient"* — a flat keying colour
   can be removed cleanly afterwards.
4. Target **3:2 landscape**. The card art box is 302x118 CSS px on Capabilities and
   204x118 on Work cards, so generate at 1200x800 or larger and let it downscale.
5. Drop finished files in `reference-materials/` and they can be cropped, alpha
   trimmed, optimised and wired in.

## Style block — prepend to every prompt

> Flat vector illustration, isometric three-quarter view, clean geometric forms,
> uniform stroke weight wherever lines appear. **Absolutely no text, no letters, no
> numbers, no labels, no UI copy anywhere in the image.** No background whatsoever —
> output a PNG with a fully transparent background. No ground plane, no cast shadows,
> no vignette. Subject centred with generous even margin. Palette strictly limited to:
> primary blue #2B7FFF, secondary green #2ECC71, accent orange #FF9500, and neutral
> slate #64748B for recessive detail. Depth from flat colour blocking only — no
> photoreal shading, no heavy gradients, no glossy highlights. Consistent lighting from
> the upper left. Landscape 3:2 composition. Enterprise software illustration, calm and
> technical, not playful.

The "no text" instruction is not optional. Generated lettering comes out as
convincing-looking gibberish, and this audience reads GIS dashboards for a living.

---

## Capabilities cards — illustrate the *capability*

### 1. ArcGIS Utility Networks
> Subject: an electrical and gas distribution network as one connected system. Two
> transmission pylons of different heights carrying gently sagging conductor lines
> between them, the line branching down into a smaller service drop that terminates at
> a compact metered cabinet. Filled circular nodes mark each junction. The whole thing
> reads as a single continuous connected topology, blue for structure, green for the
> conductors, one orange node on the meter.

### 2. ArcGIS Enterprise Upgrades
> Subject: four server racks of increasing height arranged left to right like ascending
> steps, each rack a simple rounded block with a single indicator slot. The tallest
> rightmost rack is solid orange, the rest blue. A clean thin green arrow traces up over
> their tops from lower left to upper right, ending in an arrowhead above the tallest.

### 3. ArcSDE / Geodatabase
> Subject: a stack of four cylindrical database tiers seen slightly from above, the top
> face an ellipse. Small geometric spatial markers — two point dots and one polygon
> outline — float just above the top surface, indicating that the stored records are
> spatial. Blue cylinders, green markers, a single orange dot on the lowest tier.

### 4. Portal Migrations
> Subject: two rounded rectangular portal panels side by side, each with a header bar and
> stacked content tiles inside. Content tiles travel from the left panel to the right along
> a curved arrow, with one tile caught mid-flight and coloured orange. The left panel is
> partly emptied, the right panel filling up.

### 5. GIS Application Development
> Subject: a browser window and a smartphone side by side, the phone slightly overlapping
> in front. Both display the same simplified abstract map built from angular polygon shapes
> and a single route line — purely geometric, no labels, no legend. Blue frames, an orange
> map polygon, a green location marker on the phone.

### 6. Data Automation — Python & FME
> Subject: a horizontal processing pipeline. A source container on the left, two rounded
> processing nodes in the middle joined by straight pipe segments, an output container on
> the right. A small circular clock face sits above the pipeline indicating scheduled runs.
> Blue containers, green processing nodes, one orange element at the pipeline inlet.

---

## Work cards — illustrate the *outcome*, not the tool

These four sit close to capabilities 1, 2, 4 and 6. Keep them clearly distinct: the
capability cards show the machinery, these show the result.

### 7. ArcGIS Enterprise Upgrade & Stabilization
> Subject: a single line chart. The left two thirds is an erratic jagged signal spiking up
> and down; the right third flattens into a perfectly level horizontal plateau. The
> transition point is marked with a solid orange dot, and the stable region behind the flat
> section is filled with a translucent blue tint. No axes, no gridlines, no numbers.

### 8. Utility Network Implementation
> Subject: an abstract network topology graph — six nodes connected by straight edges in an
> organic, non-symmetrical layout. Two nodes are green filled circles representing devices,
> three are blue filled circles representing junctions, and one square element in orange
> represents a controller. Edges are thin and uniform.

### 9. Portal Migration & Content Rebuild
> Subject: two portal panels. The left one is faded and partly emptied, its remaining tiles
> in pale slate. The right one is fully populated with neatly aligned content tiles in blue,
> with a single header tile in orange. One clean green arrow runs between them. The right
> panel should read as complete, organised and rebuilt.

### 10. GIS Automation & Data Processing
> Subject: a large data container on the left holding many stacked record rows, a green arrow
> pointing right, and a single small orange triangle on the right. The size contrast is the
> whole point: a large dataset reduces to a small delta of changed records only.

---

## After generating

Give the files any names you like and drop them in `reference-materials/`.
They then need to be alpha trimmed, downscaled and referenced from the card fronts,
replacing the `<use href="#illo-*">` SVG references in `index.html`.

**Trade-off worth knowing:** the current SVG illustrations weigh nothing, stay sharp at
any size, and recolour themselves between light and dark mode. Ten raster PNGs will not
adapt to theme and will add page weight. If the generated set only looks right on the dark
background, either keep the SVGs for light mode or pick art that reads on both.

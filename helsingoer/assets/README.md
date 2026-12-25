# Billeder til Hold Helsingør

Disse nye 2D-billeder er lavet med det indbyggede ImageGen-værktøj. Klienten tegner de enkelte skibe og genstande fra felter i de originale PNG-filer. Kortet er et fiktivt strategikort. Landskabet og bygningerne er billedfortolkninger. Regler for afstand, udsyn og tid beregnes i Rust.

| Sti fra projektroden | Brug |
| --- | --- |
| [helsingoer/assets/sundet.png](sundet.png) | Sydhavn, vad, Helsingør og handelsby. |
| [helsingoer/assets/skibe.png](skibe.png) | Færge, to flådefarver og neutral købmand. |
| [helsingoer/assets/udstyr.png](udstyr.png) | Øksekriger, musketer, proviant og fremrykning. |

De seks varetegn er genbrugt fra [projektets atlas](../../grafik/proever/atlas/ressourcer-64.png). [Klienten](../web/kort.js) tegner figurer, bevægelse, skader, styrkemarkører og minikort. Skibsmærket og dele af betjeningen kommer fra [Sydhavn](../../sydhavn/web/spil.html).

## Billedbeskrivelser som sendt til ImageGen

### Øresund

```text
Create a single exceptionally beautiful original 2D hand-painted PLAYABLE BACKGROUND for an isometric historical real time strategy game depicting a Danish Renaissance archipelago in summer. A 16:9 horizontal edge-to-edge map of a turquoise sea inlet between two coastal towns with a land route looping around below. Camera high overhead three-quarter ISOMETRIC strategy game view looking down at roughly 48 degrees, orthographic, no horizon, no sky. Rich detailed classical strategy environment, sharp painterly brushwork, many tiny lovingly painted details, coherent scale, easy to read with strong large color shapes. Radiant honey sunlight from the top left with blue-green contact shadows. Luminous Nordic countryside, bright woodland, irregular shapes, weathered timber, tiled orange roofs, green pastures, coastal white sand. A real inviting PLAYING FIELD. NOT a map on paper. No map markings, NO TEXT, letters or UI at all. No icons, no decorative borders. No people, NO UNITS, absolutely NO ships or boats anywhere. Don't paint routes onto the water.

Please follow this SPECIFIC gameplay layout as closely as possible:
- The most important negative space: a broad OPEN deep blue turning to jewel sea-green WATER BAY occupying the middle 40% of the picture, from the top edge down to 68% height. Its clear center at x=50%, y=48% is completely open sea with small foamy ripples and subtle wakes and glistening water. Turquoise shallows, little rocks and white wavelets at the irregular coast. No islands in center. The land below the bay closes it.
- LEFT SIDE: A thriving small Danish coastal town with 8 to 12 little half-timbered white plaster houses, golden thatch, a few red tiled roofs, one beautiful larger guild hall with a modest tower and a BLUE swallowtail flag, a low timber palisade only at the back. The CLUSTER is centered at x=21%, y=39% of the screen and MUST BE FULLY VISIBLE (never goes beyond screen). A clear open well-trodden square for units just below at x=22% y=51%. A wooden jetty running diagonally down right into the bay ends at x=35% y=51%. A few barrels and cargo. No other dock to left. At x=11% y=60% four small rectangular golden wheat fields and a tiny thatched farmstead and wooden windmill. Ancient forest along left edge. 
- RIGHT SIDE: the visual highlight, a picturesque Danish renaissance castle town around x=79%, y=39% of the screen with a stunning warm pale stone fortress, round towers, steep red-tiled roofs, beautiful tall slender green copper spire, some RED flags, a connected little pale masonry perimeter wall to the rear, gate open facing us, and many tiny terracotta red roofs, larger and grander than the left town. North European Elsinore inspired but completely fictional. Keep the top of the towers BELOW y=15%. Its scale occupies about 24% of screen width. Have a visible clear OPEN cobblestone market square just below the gate at x=78%, y=51%. One wooden quay extending leftwards into the bay with pier tip at x=65%, y=51%. Small crates and barrels. Dense green forest further right and above.
- LITTLE THIRD settlement: far back on its own tiny green headland near top at x=39%, y=14%, just three merchant huts with ochre tile roofs, tiny pier, visible from high above. It must leave the entire main bay open below itself. 
- LOWER THIRD: Rolling grassland, wildflowers, a few birch and oak groves. A wide continuous light beige worn DIRT ROAD from left town square skirting below the bay, curved down to the center foreground and then back up on the right, clearly CONNECTING both towns on land. The road crosses a very narrow shallow rocky stream at a stone-paved FORD in the meadow near x=50%, y=76%. Tiny river runs up from middle of bottom edge to meet the bay here. NO BRIDGE over the bay! Do not make any walls across this road. Some small rocks. Keep open playful spaces all along the dirt path.
- topmost and bottommost 10% of image are for landscape, natural forest or water only. No important objects close to bottom edge, foreground framing with verdant foliage. One glorious continuous landscape across whole picture. No backdrop blur, no heavy grading. High-quality immersive, gorgeous, crafted RTS game painting, no UI.
```

### Skibe

```text
Create a game sprite sheet with exactly FOUR different, highly legible, chunky, richly hand-painted wooden SAILING SHIPS for an original isometric Danish medieval strategy game. Square transparent PNG, a strict equal 2 by 2 invisible grid, each complete ship centered at the center of its own quadrant, on a totally TRANSPARENT background. ALL FOUR balanced, similar size, roughly square, completely isolated and separate; keep generous transparent safety margins 8 percent of each tile between them and around edges. Captivating polished old-school isometric strategy game craftsmanship, sharply defined carved wooden details, well-lit deep brown clinker oak planks and warm honey highlights, cream canvas, thick rigging, miniature painting. Orthographic three-quarter overhead view from 42 degrees above horizon looking downward at the deck AND the side. Short masts to keep ships compact. Use natural vivid pigments and strong clear color shapes. No people. No water, no shadows beneath hulls, no ground, no title, no text, NO background, no letters, no borders, no icons besides the ships. No modern objects or fantasy effects.
TOP LEFT QUADRANT: one small stout broad Danish transport ferry, a simple open oak hull with pointed ends, wooden bench seats, a single large square billowing sail with bold vertical alternating azure blue and cream stripes and a little blue pennant. The bow points towards LOWER RIGHT at about 4 o'clock, show hull sailing toward right.
TOP RIGHT QUADRANT: one more formidable armed naval guard ship, a medieval Danish war cog with a raised fortified wooden poop deck, two broad full vibrant dark cobalt BLUE sails with a small gold lozenge on the main sail, high blue swallowtail pennants. Bow points LOWER RIGHT.
BOTTOM LEFT QUADRANT: one merchant cog painted honey and brown with crates, barrels of herring on deck, an off-white sail with a wide OCHRE GOLD stripe, a golden pennant, no arms. Its bow points LOWER LEFT.
BOTTOM RIGHT QUADRANT: one Danish armed naval guard ship of the same style as top right, raised fortified wooden poop deck, but with beautiful vibrant CRIMSON RED sails and red swallowtail pennants, a small ivory forked mark on the mainsail, bow points to LOWER LEFT. 
Important: keep each whole boat inside its own quadrant centered horizontally and vertically with space around them. Four beautifully readable silhouettes on transparent alpha.
```

### Udstyr

```text
Create exactly four game action icons as a polished sprite sheet for a Danish Renaissance historical strategy game. Transparent PNG, SQUARE sheet, strict invisible 2 by 2 grid. One isolated large emblem in the middle of EACH quadrant with 10 percent transparent padding on all sides of each. Crisp strong silhouettes, beautifully detailed hand painted gouache realism as miniatures, warm golden edges, carved wood, dark outlines baked into the object, strong directional light from upper left. Colored enamel cobalt, cream, bronze, golden metallic and dark brown oak. Readable at 64px. Square framing, equally sized items. No background, frame, text, letters, cast shadows, people or logos.
Top left: one round planked blue and brass Danish shield, an iron axe with large silver blade peeking out behind it diagonally, isolated as one image.
Top right: a long brown and silver matchlock musket tilted diagonally, crossed behind a shiny steel morion helmet with a small cobalt feather, combined as one group.
Bottom left: one open brown burlap provisions satchel filled with bread and a red apple, a few ears of golden wheat and leather strap.
Bottom right: one flowing blue triangular cloth battle standard with a simple golden diamond emblem on a short diagonally tilted wooden lance with bright bronze point, dramatic folds.
Whole objects visible. Ensure negative space between each quadrant for clean extraction as button icons.
```

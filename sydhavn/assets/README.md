# Billeder til Sydhavn

Arbejdsprøver til *Fra skov til skib* den 24. december 2026. Illustrationerne er lavet til denne scene med OpenAI ImageGen. [Art Biblen](../../regler/art-bible.md) og [spilprøven](../proeve.md) beskriver grundlaget. Bønder, ansigter, farver, sted og fartøj er fortolkninger. Ingen illustration er en historisk kilde eller en afbildning af en bestemt hersker. Selvstændig historisk gennemgang og vurdering af alle grafikregler står åben.

| Fil | Indhold og brug |
| --- | --- |
| [sydhavn.png](sydhavn.png) | Malet 2D-baggrund på 1672 × 941 pixels. Klienten tegner personer, markeringer, havn, effekter og skib ovenpå. Minikortet bruger samme baggrund. |
| [portraetter.png](portraetter.png) | 1254 × 1254 pixels. Asger, Sigrid, Toke og Inge står i læserækkefølge. Portrætterne bruges kun i betjeningen. |
| [redskaber.png](redskaber.png) | Fire kvadrater med gennemsigtighed. Økse, hammer, færge og anker. Skibet er synligt på søen efter søsætning. |
| [Projektets anløbsbro](../../grafik/proever/bro/Bro-512.png) | Eksisterende 2D-visning fra projektets egen [SolidCraft-prøve](../../grafik/proever/README.md). Visningen spejles for at pege mod søen. |
| [Lagerets seks varer](../../grafik/proever/atlas/ressourcer-64.png) | Projektets eksisterende billedark i regelbogens rækkefølge. |

Klienten bruger systemskrifter og tegnede vektorsymboler. [kort.js](../web/kort.js) tegner de bevægelige figurer, skygger, redskaber og byggearbejdet på lærredet. Der er ingen indlejret lyd.

## Billedbeskrivelser som sendt til ImageGen

### Landskab

```text
Create one exquisitely crafted high-resolution landscape-format, edge-to-edge PAINTED BACKGROUND for an ORIGINAL real time strategy game, about a little Viking Age Danish fishing village in warm clear late-spring sunlight. 16:9 horizontal, very wide OVERHEAD THREE-QUARTER ISOMETRIC strategy game view looking down at about 45 degrees. No horizon, sky, UI, words, borders, no people, no units, no icons. This is the actual game playfield, not a concept scene, not a poster, not a 3D model. Keep a consistent orthographic zoom. Immaculate hand-painted storybook realism, tiny painstaking details with confidently painted chunky readable shapes, rich foliage, classic late-90s isometric strategy game craftsmanship reimagined at high resolution, finely illustrated brushwork, tactile wood thatch stones, warm honey and mossy grass against luminous teal blue sea, golden sunlight from upper left, soft cool contact shadows. Natural Danish coastal landscape, low and gently rolling. 
MANDATORY PLAYABLE LAYOUT in percent of the full image:
- Left side 0 to 27% a dense beautiful varied grove of fat deciduous trees including oak and birch, dark forest floor, a few warm ochre accents, lighter leaves on top, occasional conifers. The large trunks of the front woodland face a clearing at x=24%, y=51%. A SMALL fresh wood stack and a couple of chopped stumps beside those front trees. No huts in the woods.
- LAND covers the left and middle 65%. The primary focus is ONE very distinctive large historical Danish wooden Viking longhouse at center x=49%, y=32%, roughly 21 percent of the picture width. A long gently arched golden straw thatched roof with thick dark sculpted crossed wooden gable ends and wooden supports, shaded dark open gable door facing the viewer and lower left, planks, a little firewood, a modest blue cloth banner with a simple pale lozenge. Friendly, grounded, attractive Viking homestead. A little fenced field of barley and a simple haystack in BACK upper left of the house. Distant landscape along upper edge with a few colorful trees, hedges and fence sections. No other large buildings, no towers. 
- The playable CENTER x=24-65%, y=47-72% remains OPEN, sunlit, clear meadow for placing our moving characters. A broad softly curving and well-trodden light sandy earth path from mid left trees through the center at y=55% in front of the house to the right shore at y=58%. Another connects to the house front door. No clutter, rocks or central props blocking the paths! A little patch of wildflowers, a low split rail fence, sunny grasses, worn wooden cart, barrel and little vivid details allowed toward the bottom left and outside the paths.
- The coast and sea are CRITICAL. ENTIRE RIGHT 33 percent is beautiful tranquil open turquoise to petrol blue saltwater with subtle small pale ripples and soft reflected waves. Curving beach runs top to bottom near x=67%, winding down and to the left towards the bottom. Tiny white foam fringe, a few reeds and small smooth boulders on the shore. Exactly at x=66%, y=58% the end of the east path opens onto a clear empty sandy landing area at the water's edge with calm unobstructed open water out to its right. This will be the site of a dock we draw separately. NO dock, piers, boats, ships, bridges, maritime structures or objects in the water. Absolutely no visible humans, no soldiers, no text, no writing or game interface, no light glare, no vignette. Sharp and inviting.
```

### Portrætter

```text
Square digital art for an original historical real time strategy game, precisely a grid of 2x2 square game character PORTRAITS, each painted nearly edge to edge, no text no typography no numerals no grid lines no ornament no frames. Four different ADULT ordinary Viking age Danish villagers circa 950 CE, in humble homespun linen and wool tunics, stylized beautifully painted faces with expressive eyes, warm sunlight shining from the top left, warm rosy suntanned skin, painterly portrait icon style with clear chunky forms, authentic, handsome, rich details with visible brush strokes. Each square has one inspiring vivid detailed consistent recognizable HEAD AND SHOULDERS close-up portrait centered horizontally AND vertically, facing three-quarter towards the RIGHT with a hint of smile, entire top of head and hair inside frame, tight faces so the faces occupy 70% of each quadrant height. Background same softly painted out-of-focus deep green trees behind all four with a little golden sunshine. No weapon, no helmet, no horns, no fantasy, no aristocrats.
Upper left square: A strong calm friendly man about 33 with reddish brown well groomed short full beard, ginger hair, a deep blue cloth cap, a dark woad blue tunic with light sand colored trim. 
Upper right square: A tall cheerful broad young adult blond woman with golden flax blond braided hair, no headwear, sky-blue blue apron dress with simple bronze brooches over linen shirt. 
Lower left square: An older strong bald man with grey beard, grey bushy eyebrows, crimson red tunic, gold simple edging. 
Lower right square: A gentle adult young woman with chestnut brown hair, ochre mustard kerchief over hair, soft sage green dress over cream white linen. 
Make each square a compelling, relatable person with personality, naturalistic features in the same luscious hand illustrated oil brush style. No other characters. No juxtaposed props or panels. Four equal sized square close-up portraits.
```

### Redskaber og færge

```text
Square transparent sprite atlas for a handcrafted original real-time historical strategy game of Viking age Denmark, exactly 4 separate beautifully rendered objects on a TRANSPARENT background in an invisible precise 2 by 2 square grid. Positions at 25/25, 75/25, 25/75 and 75/75 percent. Each object fits fully within its own quadrant, clear gaps on all sides. No visible borders, no text, no writing or letters, no frame, no circles, no background. The art should look beautiful displayed tiny, rich deep colors and crisp dark brown edges, painterly storybook realism, Northern warm sunlight from upper left, confidently painted wooden textures. Carefully defined shapes, intricate sculpted details, bright golden highlights. Each object iconic with clear silhouette, all seen isometrically from above. NO PEOPLE, NO landscape.
At TOP LEFT a single rugged Viking woodcutter's axe with a big gleaming silver blade, beautiful oak haft, dark leather bands, diagonally embedded in a short brown cut tree stump with 3 little wood chips.
At TOP RIGHT a small heavy wooden shipwright's construction hammer with an iron cap and carved handle, lying diagonally crossing over two thick golden oak timbers with two large iron nails sticking out.
At BOTTOM LEFT a whole beautiful little Viking Age TRANSPORT SAILBOAT (a Danish ferry knarr), the most important object. Exactly a whole ship seen from three-quarter above with short curved pointed bow pointing to bottom LEFT, stern top right, golden honey clinker oak hull, dark wooden ribs, plank seats, ropes and rigging, short mast and a single full beautiful blue and ivory vertically striped square sail billowing. No water, no sea, no base, no shadow. It will go into the water in game. Dynamic exciting.
At BOTTOM RIGHT a heavy iron anchor with two hooked points and a horizontal wooden stock, wrapped in a length of golden rope. No water. 
Keep a 6% empty space around each, the four objects do not touch in any way. No vignette.
```

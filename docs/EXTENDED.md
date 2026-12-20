
  
# Extended Documentation

This file is generated through an Github Action, if any of the image previews do not load. There is an issue with the action.  

## All backgrounds (101 total) - Newest first



###  > animation.111.glass-ribbons (Glass Ribbons - Glossy, see-through ribbons of candy-coloured glass that twist and drift in layers of depth, catching softbox reflections and sharp glints with optional bloom and lens flare. Choose a colour set or your own colours and background, and optionally let the ribbons get livelier as Home Assistant's processor gets busier.)

`- id: animation.111.glass-ribbons`


Supported params:
- `preset` - Colour set. Choose Custom to pick your own colours with colourCount and colour1 to colour6. (defaults: `Candy`)
- `ribbonCount` - How many ribbons, 2 to 14. Each one keeps to its own layer of depth, so they pass in front of each other but never through. (defaults: `7`)
- `colourCount` - How many of your own colours Custom uses, 2 to 6. With more ribbons than colours, the colours repeat. (defaults: `4`)
- `colour1` - Custom ribbon colour 1. (defaults: `#FF3E8A`)
- `colour2` - Custom ribbon colour 2. (defaults: `#19C6C9`)
- `colour3` - Custom ribbon colour 3. (defaults: `#FFC23C`)
- `colour4` - Custom ribbon colour 4. (defaults: `#9B5CFF`)
- `colour5` - Custom ribbon colour 5. (defaults: `#FF7A3D`)
- `colour6` - Custom ribbon colour 6. (defaults: `#3D8BFF`)
- `colours` - Advanced: a list of 2 or more colours (#RRGGBB) for Custom, used instead of colour1 to colour6. (defaults: `null`)
- `background` - Background behind the ribbons. Choose Custom to pick your own with backgroundTop and backgroundBottom. (defaults: `Dark`)
- `backgroundTop` - Custom background colour at the top. Set backgroundBottom to a different colour for a gradient, or the same for a solid colour. (defaults: `#0B0F1F`)
- `backgroundBottom` - Custom background colour at the bottom. (defaults: `#05060C`)
- `lensFlare` - Bloom, star streaks and lens ghosts around the brightest glints, 0 to 100. 0 turns them off, which is lightest on older devices. Switched off automatically on light backgrounds. (defaults: `50`)
- `gloss` - How strongly the glass reflects light: softbox reflections, glints and bright edges, 0 to 100. (defaults: `70`)
- `width` - How wide the ribbons are, 10 to 100. (defaults: `45`)
- `twist` - How much the ribbons twist along their length, 0 to 100. (defaults: `50`)
- `speed` - How fast the ribbons drift and turn, 0 to 100. (defaults: `30`)
- `react` - CPU makes the ribbons livelier the busier Home Assistant's processor is: faster, curlier and more twisted. Off keeps them steady. (defaults: `Off`)
- `activityEntity` - Optional: the sensor react follows, for example sensor.system_monitor_processor_use. Leave empty to find a processor-use sensor (in %) automatically. Any sensor in % works, such as GPU or network load. (defaults: `null`)
- `reactStrength` - How much react changes the motion, 0 to 100. (defaults: `60`)
- `frameRate` - Frames per second, 1 to 60. Lower it to save power on wall tablets and slower devices. (defaults: `30`)
- `resolution` - Render size as a percentage of the screen, 25 to 100. Lower values are lighter on slower devices. (defaults: `100`)


![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.111.glass-ribbons/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.111.glass-ribbons) - *Author: DJSubterrain* - Offline support? **Yes**

###  > animation.110.outside (Outside - A calm sky that matches the real one outside. It follows Home Assistant's sun through night, blue hour, sunrise, golden hour, day and sunset for your location and season, and your weather entity adds cloud, rain, snow, fog and storms. Changes are slow and soft so cards stay easy to read. Works without Home Assistant data too, using set sunrise and sunset times.)

`- id: animation.110.outside`


Supported params:
- `weather` - Live follows the weather entity in Home Assistant. Off always shows a clear sky. Any other choice fixes that weather, for example Snowy all through December. (defaults: `Live`)
- `weatherEntity` - Which weather entity Live follows, for example weather.forecast_home. Leave empty to use weather.forecast_home, weather.home or the first weather entity found. (defaults: `null`)
- `lightning` - Thunderstorms softly brighten the sky now and then. Off by default; it is a slow glow, never a sharp flash. (defaults: `Off`)
- `clouds` - How much cloud there is, 0 to 100. Scales whatever the weather brings, and sets the cloud when weather is Off. (defaults: `35`)
- `stars` - How bright the stars are at night, 0 to 100. Cloud and fog hide them. (defaults: `60`)
- `sunGlow` - Strength of the soft glow around the sun and moon, 0 to 100. (defaults: `50`)
- `dim` - Darkens the whole sky so cards and text stay easy to read, 0 to 90. (defaults: `15`)
- `time` - Pin the sky to one time of day, as HH:MM (for example 18:30). Leave empty to follow the real sun. (defaults: `null`)
- `timeLapse` - Minutes of sky per second, for watching a whole day go by. 0 follows the real time. (defaults: `0`)
- `sunrise` - Sunrise as HH:MM. Only used when Home Assistant's sun entity is not available, such as in the gallery preview. (defaults: `07:00`)
- `sunset` - Sunset as HH:MM. Only used when Home Assistant's sun entity is not available. (defaults: `19:00`)
- `frameRate` - Frames per second, 1 to 60. Lower it to save power on wall tablets and slower devices. (defaults: `24`)
- `resolution` - Render size as a percentage of the screen, 25 to 100. Lower values are lighter on slower devices; the sky is soft, so 50 looks almost the same. (defaults: `100`)


![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.110.outside/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.110.outside) - *Author: DJSubterrain* - Offline support? **Yes**

###  > animation.109.light-curtains (Light Curtains - Tall, glowing curtains of light hang in a dark sky and slowly ripple, like the northern lights.)

`- id: animation.109.light-curtains`


Supported params:
- `preset` - Colour preset. Ignored when colours is set. (defaults: `Polar`)
- `colours` - 3 to 6 colours (#RRGGBB). The first is the sky; the rest colour the curtains from the bottom edge upwards. Used instead of a preset. (defaults: `null`)
- `dark` - Dark mode: the colours start from black, so part of the background is dark. Good for dark rooms and dark screens. (defaults: `false`)
- `curtains` - Number of curtain layers, 1 to 5. (defaults: `3`)
- `height` - How tall the curtains reach, 0 to 100. (defaults: `55`)
- `sway` - How much the curtains fold and ripple, 0 to 100. (defaults: `50`)
- `rays` - Strength of the fine vertical rays, 0 to 100. (defaults: `50`)
- `speed` - How fast it moves, 0 to 100. 0 is a still image (no animation, almost no CPU); 1 to 10 drift very slowly. (defaults: `22`)
- `grain` - Fine film grain that hides colour banding, 0 (off) to 100. (defaults: `30`)
- `seed` - 0 starts somewhere different every time it loads, and again when the background is clicked. Any other number always starts the same way. (defaults: `0`)
- `frameRate` - Frames per second, 5 to 120. Use 60 or more for extra smooth motion on fast screens. (defaults: `30`)
- `resolution` - Render resolution in percent, 25 to 100. Lower is lighter on slow devices. (defaults: `50`)


![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.109.light-curtains/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.109.light-curtains) - *Author: ibz0q* - Offline support? **Yes**

###  > animation.108.soft-orbs (Soft Orbs - Out-of-focus discs of light drift and overlap in the dark, like city lights seen through a blurred lens.)

`- id: animation.108.soft-orbs`


Supported params:
- `preset` - Colour preset. Ignored when colours is set. (defaults: `Twilight`)
- `colours` - 2 to 6 colours (#RRGGBB). The first is the background; the rest are the lights. Used instead of a preset. (defaults: `null`)
- `dark` - Dark mode: the colours start from black, so part of the background is dark. Good for dark rooms and dark screens. (defaults: `false`)
- `orbs` - Number of lights, 3 to 16. (defaults: `12`)
- `size` - Size of the lights, 0 to 100. (defaults: `50`)
- `blur` - How soft the edge of each light is, 0 (crisp disc) to 100 (fully blurred). (defaults: `45`)
- `glow` - Brightness of the lights, 0 to 100. (defaults: `70`)
- `speed` - How fast it moves, 0 to 100. 0 is a still image (no animation, almost no CPU); 1 to 10 drift very slowly. (defaults: `20`)
- `grain` - Fine film grain that hides colour banding, 0 (off) to 100. (defaults: `30`)
- `seed` - 0 starts somewhere different every time it loads, and again when the background is clicked. Any other number always starts the same way. (defaults: `0`)
- `frameRate` - Frames per second, 5 to 120. Use 60 or more for extra smooth motion on fast screens. (defaults: `30`)
- `resolution` - Render resolution in percent, 25 to 100. Lower is lighter on slow devices. (defaults: `50`)


![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.108.soft-orbs/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.108.soft-orbs) - *Author: ibz0q* - Offline support? **Yes**

###  > animation.107.liquid-marble (Liquid Marble - Colours swirl and fold into each other like slowly stirred paint, with a soft, glossy sheen along the flow.)

`- id: animation.107.liquid-marble`


Supported params:
- `preset` - Colour preset. Ignored when colours is set. (defaults: `Indigo`)
- `colours` - 2 to 6 colours (#RRGGBB) to use instead of a preset. (defaults: `null`)
- `dark` - Dark mode: the colours start from black, so part of the background is dark. Good for dark rooms and dark screens. (defaults: `false`)
- `swirl` - How strongly the colours twist into each other, 0 to 100. (defaults: `55`)
- `scale` - Size of the swirls, 0 (large and calm) to 100 (small and busy). (defaults: `40`)
- `gloss` - Strength of the sheen along the flow, 0 to 100. (defaults: `50`)
- `speed` - How fast it moves, 0 to 100. 0 is a still image (no animation, almost no CPU); 1 to 10 drift very slowly. (defaults: `20`)
- `grain` - Fine film grain that hides colour banding, 0 (off) to 100. (defaults: `30`)
- `seed` - 0 starts somewhere different every time it loads, and again when the background is clicked. Any other number always starts the same way. (defaults: `0`)
- `frameRate` - Frames per second, 5 to 120. Use 60 or more for extra smooth motion on fast screens. (defaults: `30`)
- `resolution` - Render resolution in percent, 25 to 100. Lower is lighter on slow devices. (defaults: `50`)


![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.107.liquid-marble/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.107.liquid-marble) - *Author: ibz0q* - Offline support? **Yes**

###  > animation.106.petal-bloom (Petal Bloom - Large, curved petals open from the bottom of the screen like a flower in bloom, layered one behind another, softly lit and gently swaying.)

`- id: animation.106.petal-bloom`


Supported params:
- `preset` - Colour preset. Ignored when colours is set. (defaults: `Amber`)
- `colours` - 2 to 6 colours (#RRGGBB), from the background and outer petals to the inner petals, to use instead of a preset. (defaults: `null`)
- `dark` - Dark mode: the colours start from black, so part of the background is dark. Good for dark rooms and dark screens. (defaults: `false`)
- `petals` - Number of petals, 3 to 14. (defaults: `11`)
- `spread` - How wide the petals fan out, 0 to 100. (defaults: `60`)
- `curl` - How much each petal curves outwards towards its tip, 0 (straight) to 100. (defaults: `50`)
- `sway` - How much the petals sway and breathe, 0 to 100. (defaults: `50`)
- `depth` - Strength of the shadows and lit edges between petals, 0 to 100. (defaults: `60`)
- `speed` - How fast it moves, 0 to 100. 0 is a still image (no animation, almost no CPU); 1 to 10 drift very slowly. (defaults: `20`)
- `grain` - Fine film grain that hides colour banding, 0 (off) to 100. (defaults: `30`)
- `seed` - 0 starts somewhere different every time it loads, and again when the background is clicked. Any other number always starts the same way. (defaults: `0`)
- `frameRate` - Frames per second, 5 to 120. Use 60 or more for extra smooth motion on fast screens. (defaults: `30`)
- `resolution` - Render resolution in percent, 25 to 100. Lower is lighter on slow devices. (defaults: `60`)


![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.106.petal-bloom/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.106.petal-bloom) - *Author: ibz0q* - Offline support? **Yes**

###  > animation.105.prism-bloom (Prism Bloom - Soft beams of colour fanning out from a glowing centre, like light through a prism, slowly turning and swirling.)

`- id: animation.105.prism-bloom`


Supported params:
- `preset` - Colour preset. Ignored when colours is set. (defaults: `Spectrum`)
- `colours` - 2 to 6 colours (#RRGGBB), in order around the centre, to use instead of a preset. (defaults: `null`)
- `dark` - Dark mode: the colours start from black, so part of the background is dark. Good for dark rooms and dark screens. (defaults: `false`)
- `twist` - How much the beams swirl, 0 (straight) to 100. (defaults: `40`)
- `glow` - Brightness of the glowing centre, 0 to 100. (defaults: `25`)
- `gaps` - How much darkness falls between the beams and beyond the edge of the fan, 0 (none) to 100 (black gaps). (defaults: `35`)
- `blend` - How softly neighbouring beams blend, 0 (crisp) to 100. (defaults: `50`)
- `speed` - How fast it moves, 0 to 100. 0 is a still image (no animation, almost no CPU); 1 to 10 drift very slowly. (defaults: `20`)
- `grain` - Fine film grain that hides colour banding, 0 (off) to 100. (defaults: `30`)
- `seed` - 0 starts somewhere different every time it loads, and again when the background is clicked. Any other number always starts the same way. (defaults: `0`)
- `frameRate` - Frames per second, 5 to 120. Use 60 or more for extra smooth motion on fast screens. (defaults: `30`)
- `resolution` - Render resolution in percent, 25 to 100. Lower is lighter on slow devices. (defaults: `50`)


![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.105.prism-bloom/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.105.prism-bloom) - *Author: ibz0q* - Offline support? **Yes**

###  > animation.104.silk-waves (Silk Waves - Glossy ribbons of colour that ripple and roll like folded silk, flowing from warm to cool.)

`- id: animation.104.silk-waves`


Supported params:
- `preset` - Colour preset. Ignored when colours is set. (defaults: `Coral`)
- `colours` - 2 to 6 colours (#RRGGBB), from the top ribbon to the bottom, to use instead of a preset. (defaults: `null`)
- `dark` - Dark mode: the colours start from black, so part of the background is dark. Good for dark rooms and dark screens. (defaults: `false`)
- `ribbons` - Number of ribbons, 3 to 14. (defaults: `9`)
- `waviness` - How much the ribbons ripple, 0 (flat) to 100. (defaults: `55`)
- `gloss` - Shine and shading on each ribbon, 0 to 100. (defaults: `55`)
- `angle` - Tilt of the ribbons in degrees. (defaults: `-14`)
- `speed` - How fast it moves, 0 to 100. 0 is a still image (no animation, almost no CPU); 1 to 10 drift very slowly. (defaults: `25`)
- `grain` - Fine film grain that hides colour banding, 0 (off) to 100. (defaults: `30`)
- `seed` - 0 starts somewhere different every time it loads, and again when the background is clicked. Any other number always starts the same way. (defaults: `0`)
- `frameRate` - Frames per second, 5 to 120. Use 60 or more for extra smooth motion on fast screens. (defaults: `30`)
- `resolution` - Render resolution in percent, 25 to 100. Lower is lighter on slow devices. (defaults: `60`)


![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.104.silk-waves/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.104.silk-waves) - *Author: ibz0q* - Offline support? **Yes**

###  > animation.103.layered-ridges (Layered Ridges - Overlapping layers of soft, hill-like ridges that cast gentle shadows on each other and slowly shift, lit by a warm glow from behind.)

`- id: animation.103.layered-ridges`


Supported params:
- `preset` - Colour preset. Ignored when colours is set. (defaults: `Plum`)
- `colours` - 2 to 6 colours (#RRGGBB), from the back layer to the front layer, to use instead of a preset. (defaults: `null`)
- `dark` - Dark mode: the colours start from black, so part of the background is dark. Good for dark rooms and dark screens. (defaults: `false`)
- `layers` - Number of ridge layers, 3 to 12. (defaults: `7`)
- `shadow` - Depth of the shadow each ridge casts, 0 to 100. (defaults: `60`)
- `glow` - Brightness of the glow behind the ridges, 0 to 100. (defaults: `50`)
- `angle` - Tilt of the ridges in degrees. (defaults: `-22`)
- `speed` - How fast it moves, 0 to 100. 0 is a still image (no animation, almost no CPU); 1 to 10 drift very slowly. (defaults: `20`)
- `grain` - Fine film grain that hides colour banding, 0 (off) to 100. (defaults: `30`)
- `seed` - 0 starts somewhere different every time it loads, and again when the background is clicked. Any other number always starts the same way. (defaults: `0`)
- `frameRate` - Frames per second, 5 to 120. Use 60 or more for extra smooth motion on fast screens. (defaults: `30`)
- `resolution` - Render resolution in percent, 25 to 100. Lower is lighter on slow devices. (defaults: `60`)


![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.103.layered-ridges/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.103.layered-ridges) - *Author: ibz0q* - Offline support? **Yes**

###  > animation.102.fluted-glass (Fluted Glass - A soft, drifting colour gradient seen through a pane of ribbed (fluted) glass. Each rib bends the colours behind it and catches a thin line of light.)

`- id: animation.102.fluted-glass`


Supported params:
- `preset` - Colour preset. Ignored when colours is set. (defaults: `Sky`)
- `colours` - 2 to 6 colours (#RRGGBB) to use instead of a preset. (defaults: `null`)
- `dark` - Dark mode: the colours start from black, so part of the background is dark. Good for dark rooms and dark screens. (defaults: `false`)
- `ribs` - Number of glass ribs across the screen, 8 to 120. (defaults: `42`)
- `refraction` - How strongly each rib bends the colours behind it, 0 to 100. (defaults: `55`)
- `sheen` - Strength of the light and shade on each rib, 0 to 100. (defaults: `55`)
- `angle` - Rib direction in degrees; 0 is vertical. (defaults: `0`)
- `speed` - How fast it moves, 0 to 100. 0 is a still image (no animation, almost no CPU); 1 to 10 drift very slowly. (defaults: `20`)
- `grain` - Fine film grain that hides colour banding, 0 (off) to 100. (defaults: `30`)
- `seed` - 0 starts somewhere different every time it loads, and again when the background is clicked. Any other number always starts the same way. (defaults: `0`)
- `frameRate` - Frames per second, 5 to 120. Use 60 or more for extra smooth motion on fast screens. (defaults: `30`)
- `resolution` - Render resolution in percent, 25 to 100. Lower is lighter on slow devices. (defaults: `60`)


![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.102.fluted-glass/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.102.fluted-glass) - *Author: ibz0q* - Offline support? **Yes**

###  > animation.101.mesh-gradient (Mesh Gradient - Soft, glowing colour fields that slowly drift, fold and blend into each other, like a modern desktop wallpaper. Pick a preset or your own colours.)

`- id: animation.101.mesh-gradient`


Supported params:
- `preset` - Colour preset. Ignored when colours is set. (defaults: `Dusk`)
- `colours` - 2 to 6 colours (#RRGGBB) to use instead of a preset. (defaults: `null`)
- `dark` - Dark mode: the colours start from black, so part of the background is dark. Good for dark rooms and dark screens. (defaults: `false`)
- `speed` - How fast the colours drift, 0 to 100. 0 is a still image (no animation, almost no CPU); 1 to 10 drift very slowly. (defaults: `25`)
- `softness` - How wide and soft each colour field is, 0 to 100. (defaults: `55`)
- `warp` - How much the fields bend and swirl, 0 to 100. (defaults: `45`)
- `folds` - Strength of the soft, silk-like light folds, 0 (off) to 100. (defaults: `35`)
- `grain` - Fine film grain that hides colour banding, 0 (off) to 100. (defaults: `30`)
- `seed` - 0 starts somewhere different every time it loads, and again when the background is clicked. Any other number always starts the same way. (defaults: `0`)
- `frameRate` - Frames per second, 5 to 120. Use 60 or more for extra smooth motion on fast screens. (defaults: `30`)
- `resolution` - Render resolution in percent, 25 to 100. A soft gradient looks the same at 50 and costs a quarter of the work. (defaults: `50`)


![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.101.mesh-gradient/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.101.mesh-gradient) - *Author: ibz0q* - Offline support? **Yes**

###  > animation.100.colour-flow (Colour Flow - Two to six colours that bleed into each other and slowly flow: across, diagonally, round or in rings. Optional smoke overlay that can fill the screen or fade in from a side, a corner or a drawn line.)

`- id: animation.100.colour-flow`


Supported params:
- `preset` - Colour set to use. Choose Custom to pick your own colours with colourCount and colour1 to colour6. (defaults: `Original`)
- `colourCount` - How many of your own colours Custom uses, 2 to 6. With 4 they sit in the corners; 5 adds the bottom middle and 6 the top middle. (defaults: `4`)
- `colour1` - Custom colour 1, shown top left. (defaults: `#E2F200`)
- `colour2` - Custom colour 2, shown top right (bottom right when using 2 colours). (defaults: `#D928F9`)
- `colour3` - Custom colour 3, shown bottom right. (defaults: `#077CEA`)
- `colour4` - Custom colour 4, shown bottom left. (defaults: `#CDEFCE`)
- `colour5` - Custom colour 5, shown bottom middle. (defaults: `#6AB6DC`)
- `colour6` - Custom colour 6, shown top middle. (defaults: `#DE8D7D`)
- `colours` - Advanced: a list of 2 to 6 colours (#RRGGBB) that replaces preset and colour1 to colour6, in the order top left, top right, bottom right, bottom left, bottom middle, top middle. (defaults: `null`)
- `direction` - How the colours move: straight across, diagonally, round in a circle or out in rings. The numbers 0 to 11 (in this order) also work. (defaults: `Left to right`)
- `speed` - How fast the colours flow, 0 (still) to 100. (defaults: `20`)
- `detail` - How many times the blend repeats across the screen, 0 to 100 (20 shows it once). (defaults: `20`)
- `waviness` - How much the blend bends and swirls, 0 to 100. (defaults: `40`)
- `frameRate` - Frames per second, 5 to 60. Lower uses less power on tablets. (defaults: `30`)
- `resolution` - Render resolution in percent, 25 to 100. Lower is much lighter on slower computers, tablets and phones; the colours look almost the same at 50, the smoke a little softer. (defaults: `100`)
- `overlay` - Smoke drifting over the colours. The numbers 0 (none) and 12 (smoke) also work. (defaults: `None`)
- `overlayAmount` - Smoke thickness, 0 to 100. (defaults: `50`)
- `overlayOpacity` - How strongly the smoke shows, 0 to 100. (defaults: `45`)
- `smokeFade` - Where the smoke shows: over the whole screen, along one side, from one corner, or on one side of a line you set with smokeLine. (defaults: `Everywhere`)
- `smokeReach` - How far in from that side or corner the smoke comes, 0 to 100. (defaults: `50`)
- `smokeSoftness` - How gently the smoke fades out, 0 (sharp edge) to 100. (defaults: `60`)
- `smokeLine` - For Drawn line: start x,y, end x,y, a pull point x,y that bends the line, bend 0 to 100, and 1 to swap the smoke to the other side. Positions run 0 to 1 from the top left of the screen. (defaults: `0.15,0.6,0.85,0.6,0.5,0.6,60,0`)
- `overlayZoom` - Size of the smoke, 0 (fine) to 100 (large swirls). Only with overlay set to Smoke. (defaults: `40`)
- `overlayRotation` - Turns the smoke, 0 to 360 degrees. Only with overlay set to Smoke. (defaults: `0`)
- `overlayBlur` - Softens the smoke, 0 to 100. Only with overlay set to Smoke. (defaults: `0`)
- `waterLight` - Rippling light, like the bottom of a swimming pool, over the colours and smoke, 0 (off) to 100. (defaults: `0`)
- `ripple` - Makes the smoke ripple as if seen through water, 0 (off) to 100. Only with overlay set to Smoke. (defaults: `0`)
- `blendCentreX` - Where the middle of the blend sits across the screen, 0.1 (left) to 0.9 (right). (defaults: `0.5`)
- `blendCentreY` - Where the middle of the blend sits down the screen, 0.1 (top) to 0.9 (bottom). (defaults: `0.5`)
- `vignetteColour` - Colour the edges of the screen fade to. (defaults: `#000000`)
- `vignetteOpacity` - How strong the edge fade is, 0 (off) to 100. (defaults: `0`)
- `vignetteSize` - How far in the edge fade reaches, 0 to 100. (defaults: `50`)


![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.100.colour-flow/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.100.colour-flow) - *Author: DJSubterrain* - Offline support? **Yes**

###  > animation.99.digital-earth-dna (Earth. Digital DNA - Glowing particle DNA helix with bloom, from the DNA Capital website home scene.)

`- id: animation.99.digital-earth-dna`


Supported params:
- `backgroundColor` - Page background (defaults: `#1f1f26`)
- `fogColor` - Colour the helix fades into with depth (defaults: `#000000`)
- `particleColor1` - Helix particle colour 1 (defaults: `#612574`)
- `particleColor2` - Helix particle colour 2 (defaults: `#293583`)
- `particleColor3` - Helix particle colour 3 (defaults: `#1954EC`)
- `glowColor1` - Background glow colour 1 (defaults: `#75154E`)
- `glowColor2` - Background glow colour 2 (defaults: `#2616EA`)
- `bloomStrength` - Glow intensity (0 turns bloom off, lighter on low-power devices) (defaults: `0.6`)
- `rotationSpeed` - How fast the helix turns (defaults: `3.53`)


![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.99.digital-earth-dna/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.99.digital-earth-dna) - *Author: DNA Capital* - Offline support? **Yes**

###  > animation.98.sleep-waves (Sleep Waves - A Unicorn Studio ripple scene)

`- id: animation.98.sleep-waves`


Supported params:
- `scale` - Render scale (0.5 roughly halves GPU cost) (defaults: `1`)
- `fadeBottom` - Where the fade-out at the bottom starts (100% disables the fade) (defaults: `80%`)
- `opacity` - Overall opacity, lower to keep cards readable (defaults: `1`)
- `waveColor` - Colour of the waves. Darker and lighter shades are made from it (defaults: `#14E885`)
- `borderColor` - Colour of the glowing edge border (defaults: `#14E885`)
- `borderIntensity` - Brightness of the edge border (1 = original, 0 = hidden) (defaults: `1`)
- `speed` - How fast the waves travel (1 = original, 0.5 = half speed, 2 = double, 0 = still) (defaults: `1`)
- `variation` - How much each wave can differ in shape from the last, 0 to 100. Every wave also gets its own pattern; 0 brings back the original, where every wave is the same (defaults: `100`)
- `randomVariation` - Each wave picks a random amount of variation, up to the number set in variation. Turn off to give every wave the full amount (defaults: `true`)
- `backgroundColor` - Page background behind the scene (defaults: `#000000`)
- `dpi` - Render resolution multiplier (site uses 1.5, lower for weaker devices) (defaults: `1.5`)
- `fps` - Frame rate cap (defaults: `60`)


![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.98.sleep-waves/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.98.sleep-waves) - *Author: Pasithea0* - Offline support? **Yes**

###  > animation.97.digital-fabric (Digital Fabric - Slow drifting green wireframe waves)

`- id: animation.97.digital-fabric`


Supported params:
- `waveStrength` - Wave height (defaults: `0.2`)
- `waveScaleX` - Horizontal wave size (lower = broad swells, higher = choppy) (defaults: `2.58`)
- `waveScaleY` - Vertical wave size (lower = broad swells, higher = choppy) (defaults: `2.3200000000000003`)
- `drift` - How fast the waves travel across the surface (defaults: `1.24`)
- `waveSpeed` - How fast the fabric ripples and changes shape in place (0 = original, try 0.5) (defaults: `0`)
- `colorScale` - How patchy the colour bands are (defaults: `4.9`)
- `wireframe` - Draw as a wire mesh (false for a solid surface) (defaults: `true`)
- `lineDensity` - Mesh resolution (halved on low-end devices; lower is lighter) (defaults: `64`)
- `color1` - Gradient color stop 1 (darkest) (defaults: `#00542d`)
- `color2` - Gradient color stop 2 (defaults: `#038939`)
- `color3` - Gradient color stop 3 (defaults: `#00cf68`)
- `color4` - Gradient color stop 4 (brightest) (defaults: `#2fef70`)
- `backgroundColor` - Page background behind the waves (defaults: `#000000`)
- `speed` - Overall speed of everything, waves and colours (multiplier) (defaults: `1`)
- `blur` - CSS blur applied to the waves (site uses 4px) (defaults: `3px`)


![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.97.digital-fabric/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.97.digital-fabric) - *Author: Pasithea0* - Offline support? **Yes**

###  > animation.94.flow-gradient-focused (Flow Gradient (Focused) - Animated gradient orb concentrated in the top-right corner with Perlin flow field distortion, subtle Voronoi warping, Gaussian blur and film grain. Faithful recreation of apollostudio.design canvas effect.
)

`- id: animation.94.flow-gradient-focused`


Supported params:
- `gradientColors` - Array of gradient colors (2–8 colors). (defaults: `["#8BFFFF","#D9FF43","#EB73A0","#320072","#0156B9"]`)
- `gradientSpeed` - Speed of the gradient scroll animation. (defaults: `0.16`)
- `blobColor1` - Color of the first blob (ADD blend). (defaults: `#4AAEFF`)
- `blobColor2` - Color of the second blob (OVERLAY blend). (defaults: `#FF2EBE`)
- `focusX` - Horizontal center of the effect (0 = left, 1 = right). (defaults: `0.72`)
- `focusY` - Vertical center of the effect (0 = top, 1 = bottom). (defaults: `0.38`)
- `focusRadius` - Spread radius of the effect (0 = tiny, 1 = full canvas). (defaults: `0.55`)
- `flowSpeed` - Speed of the Perlin flow field animation. (defaults: `0.25`)
- `flowStrength` - Strength of the flow field distortion. (defaults: `1.81`)
- `blurAmount` - Gaussian blur radius. (defaults: `3.62`)
- `voronoiStrength` - Voronoi displacement strength (keep low for subtle warping). (defaults: `0.18`)
- `grainAmount` - Film grain intensity (0–1). (defaults: `0.36`)
- `backgroundColor` - Background color shown outside the effect. (defaults: `#0a0a14`)


![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.94.flow-gradient-focused/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.94.flow-gradient-focused) - *Author: Apollo Studio* - Offline support? **Yes**

###  > animation.93.flow-gradient (Flow Gradient - Animated gradient blobs with Perlin flow field distortion, Voronoi displacement, Gaussian blur and film grain. Extracted from apollostudio.design.
)

`- id: animation.93.flow-gradient`


Supported params:
- `gradientColors` - Array of gradient colors (2–8 colors). (defaults: `["#8BFFFF","#D9FF43","#EB73A0","#320072","#0156B9"]`)
- `gradientSpeed` - Speed of the gradient scroll animation. Higher = faster. (defaults: `0.16`)
- `blobColor1` - Color of the first blob (blended with ADD). (defaults: `#4AAEFF`)
- `blobColor2` - Color of the second blob (blended with OVERLAY). (defaults: `#FF2EBE`)
- `flowSpeed` - Speed of the Perlin flow field animation. (defaults: `0.25`)
- `flowStrength` - Strength of the flow field distortion (0 = no distortion). (defaults: `1.81`)
- `blurAmount` - Gaussian blur radius. Higher = softer, dreamier look. (defaults: `3.62`)
- `voronoiStrength` - Voronoi displacement strength. Higher = more cell-like warping. (defaults: `0.91`)
- `grainAmount` - Film grain intensity (0–1). (defaults: `0.36`)
- `backgroundColor` - Background color shown behind the effect. (defaults: `#000000`)


![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.93.flow-gradient/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.93.flow-gradient) - *Author: Apollo Studio* - Offline support? **Yes**

###  > animation.92.aurora-v2 (Icelandic Aurora v2 - Watch the aurora borealis dance across your screen. (Improved performance))

`- id: animation.92.aurora-v2`


Supported params:
- `speed` - Animation movement speed (defaults: `0.5`)
- `blurIntensity` - Intensity of the blur effect (10-100) (defaults: `60`)
- `colorIntensity` - Intensity of colors (0.3-1.0) (defaults: `0.7`)
- `targetFPS` - Target frames per second (defaults: `60`)
- `controlsVisible` - Show controls by default (defaults: `false`)


![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.92.aurora-v2/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.92.aurora-v2) - *Author: Ibz* - Offline support? **Yes**

###  > animation.91.sliced-blobs (Dimensional Slicing - Dimensional blob slicing (Modified from Neuro by senia Kondrashova)

`- id: animation.91.sliced-blobs`



![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.91.sliced-blobs/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.91.sliced-blobs) - *Author: Ibz* - Offline support? **Yes**

###  > animation.90.aurora (Icelandic Aurora - Watch the aurora borealis dance across your screen.)

`- id: animation.90.aurora`


Supported params:
- `speed` - Animation movement speed (defaults: `0.5`)
- `blurIntensity` - Intensity of the blur effect (10-100) (defaults: `60`)
- `colorIntensity` - Intensity of colors (0.3-1.0) (defaults: `0.7`)
- `targetFPS` - Target frames per second (defaults: `60`)
- `controlsVisible` - Show controls by default (defaults: `false`)
- `animationTimeout` - Time in milliseconds before animation stops (0 for no timeout) (defaults: `5000`)
- `enableAnimationTimeout` - Enable/disable animation timeout feature (defaults: `true`)


![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.90.aurora/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.90.aurora) - *Author: Ibz* - Offline support? **Yes**

###  > animation.89.shamrocks (Shamrock - A shamrock of flowers, a celebration of the Irish spirit, history and spring.)

`- id: animation.89.shamrocks`



![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.89.shamrocks/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.89.shamrocks) - *Author: Scott Weaver* - Offline support? **Yes**

###  > animation.88.fish-tank (Fish Tank - Somethings fishy here! A fish tank animation with a variety of fish species and swimming speeds.)

`- id: animation.88.fish-tank`


Supported params:
- `Presets` - Preset options (defaults: `Ocean Mix`)
- `NumFishGroups` - Number of fish groups (defaults: `20`)
- `SingleFishOnly` - Only single fish (defaults: `false`)
- `MaxPerSchool` - Maximum number of fish per school (defaults: `6`)
- `ColorChanging` - Color changing fish (defaults: `true`)
- `PercentSchools` - Percentage of schools (defaults: `25`)
- `SwimSpeed` - Speed of swimming fish (defaults: `Slow`)
- `FishSpecies` - Species of fish (defaults: `🐟 🐠 🐡`)
- `backgroundColor` - Background color (defaults: `#000`)
- `backgroundImage` - Background image (defaults: `oceanBackdrop.jpg`)


![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.88.fish-tank/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.88.fish-tank) - *Author: Scott Weaver* - Offline support? **Yes**

###  > animation.87.point-sprites (Point Sprites - WebGL randomly generated starfield)

`- id: animation.87.point-sprites`



![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.87.point-sprites/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.87.point-sprites) - *Author: AzazelN28* - Offline support? **Yes**

###  > animation.85.truchet-10-print-imitation (Truchet 10 Print (imitation) - Inspired by [Ben Matthews])

`- id: animation.85.truchet-10-print-imitation`



![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.85.truchet-10-print-imitation/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.85.truchet-10-print-imitation) - *Author: Dillon* - Offline support? **Yes**

###  > animation.84.troisjs-starfield (Color Starfield - Made with TroisJS)

`- id: animation.84.troisjs-starfield`


Supported params:
- `POINTS_COUNT` - Number of points (defaults: `30000`)


![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.84.troisjs-starfield/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.84.troisjs-starfield) - *Author: Kevin Levron* - Offline support? **Yes**

###  > animation.83.strange-tubes (Strange Tubes #2 - Tubes, again...)

`- id: animation.83.strange-tubes`



![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.83.strange-tubes/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.83.strange-tubes) - *Author: Kevin Levron* - Offline support? **Yes**

###  > animation.82.storm (Storm - Storm approaches)

`- id: animation.82.storm`



![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.82.storm/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.82.storm) - *Author: Liam Egan* - Offline support? **Yes**

###  > animation.81.remember-windows (Remember Windows? - The old Windows screensaver.)

`- id: animation.81.remember-windows`



![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.81.remember-windows/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.81.remember-windows) - *Author: Lanny* - Offline support? **Yes**

###  > animation.80.particle-waves (Particle Waves WebGL Shader - Particle Waves made with native WebGL shader)

`- id: animation.80.particle-waves`



![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.80.particle-waves/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.80.particle-waves) - *Author: Boris Šehovac* - Offline support? **Yes**

###  > animation.79.canvas-ribbons (Canvas Ribbons - Flowing coloured ribbons on a canvas)

`- id: animation.79.canvas-ribbons`



![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.79.canvas-ribbons/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.79.canvas-ribbons) - *Author: Boris Šehovac* - Offline support? **Yes**

###  > animation.78.just-in-case (Just In Case - Text animation with a shader in the background.)

`- id: animation.78.just-in-case`



![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.78.just-in-case/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.78.just-in-case) - *Author: Matthias Hurrle* - Offline support? **Yes**

###  > animation.77.hexanimation-2 (Hexanimation 2 - Mouse vertical position controls pattern size when you click.  )

`- id: animation.77.hexanimation-2`



![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.77.hexanimation-2/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.77.hexanimation-2) - *Author: Dillon* - Offline support? **Yes**

###  > animation.76.hexanimation (Hexanimation - Mouse vertical position controls pattern size when you click.)

`- id: animation.76.hexanimation`



![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.76.hexanimation/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.76.hexanimation) - *Author: Dillon* - Offline support? **Yes**

###  > animation.75.hexagonal-truchet-10-print (Hexagonal Truchet 10 Print - Inspired by [Ben Matthews])

`- id: animation.75.hexagonal-truchet-10-print`


Supported params:
- `screen_duration` - Time to cross the screen vertically (defaults: `200`)


![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.75.hexagonal-truchet-10-print/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.75.hexagonal-truchet-10-print) - *Author: Dillon* - Offline support? **Yes**

###  > animation.74.dvd-screensaver (DVD Screensaver - Simple DVD screensaver implementation with requestAnimationFrame)

`- id: animation.74.dvd-screensaver`



![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.74.dvd-screensaver/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.74.dvd-screensaver) - *Author: Karl Saunders* - Offline support? **Yes**

###  > animation.73.alien-blackout-intro-scene-react-webgl (Alien - Blackout Intro Scene - Made with React and WebGL)

`- id: animation.73.alien-blackout-intro-scene-react-webgl`



![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.73.alien-blackout-intro-scene-react-webgl/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.73.alien-blackout-intro-scene-react-webgl) - *Author: Boris Šehovac* - Offline support? **Yes**

###  > animation.72.playstation-3-bg-style (Playstation 3 - RetroArch Menu Ribbon)

`- id: animation.72.playstation-3-bg-style`


Supported params:
- `waveColor` - The color of the wave in RGB format (defaults: `rgb(255,255,255)`)


![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.72.playstation-3-bg-style/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.72.playstation-3-bg-style) - *Author: Boris Šehovac* - Offline support? **Yes**

###  > animation.71.interactive-gradient (Nothing - Interactive gradient)

`- id: animation.71.interactive-gradient`



![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.71.interactive-gradient/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.71.interactive-gradient) - *Author: Ray Victor PRO* - Offline support? **Yes**

###  > animation.70.blur (Blur - Shift)

`- id: animation.70.blur`


Supported params:
- `opacity` - The opacity of the background (defaults: `0.5`)


![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.70.blur/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.70.blur) - *Author: tympanus* - Offline support? **Yes**

###  > animation.69.bit-ocean (Bit Ocean - Bit Ocean)

`- id: animation.69.bit-ocean`



![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.69.bit-ocean/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.69.bit-ocean) - *Author: Griffin Moyer* - Offline support? **Yes**

###  > animation.68.rgb-wave (RGB Wave - RGB Wave)

`- id: animation.68.rgb-wave`



![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.68.rgb-wave/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.68.rgb-wave) - *Author: Yuki* - Offline support? **Yes**

###  > animation.67.fly-particle (Fly Particle - Interactive particle animation)

`- id: animation.67.fly-particle`



![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.67.fly-particle/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.67.fly-particle) - *Author: Yoichi Kobayashi* - Offline support? **Yes**

###  > animation.66.fog-of-war (Fog of War - WebGL Fog)

`- id: animation.66.fog-of-war`



![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.66.fog-of-war/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.66.fog-of-war) - *Author: yoichi kobayashi* - Offline support? **Yes**

###  > animation.65.cristal-lands (Cristal Lands - Cristal Lands)

`- id: animation.65.cristal-lands`



![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.65.cristal-lands/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.65.cristal-lands) - *Author: nskrgv* - Offline support? **Yes**

###  > animation.64.howls-moving-castle (Howl's Moving Castle - Howl's Moving Castle
)

`- id: animation.64.howls-moving-castle`



![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.64.howls-moving-castle/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.64.howls-moving-castle) - *Author: Nathan Gordon* - Offline support? **Yes**

###  > animation.63.green-circuit (Green Circuit - I'm in)

`- id: animation.63.green-circuit`


Supported params:
- `textColor` - The color of the dots (defaults: `rgba(22,222,82,0.6992)`)


![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.63.green-circuit/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.63.green-circuit) - *Author: Jared Stanley* - Offline support? **Yes**

###  > animation.62.neural (Neural - Neural Glow)

`- id: animation.62.neural`



![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.62.neural/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.62.neural) - *Author: Ksenia Kondrashova* - Offline support? **Yes**

###  > animation.61.cube (Pure CSS cube - [Inspiration](https://twitter.com/beesandbombs/status/1562937289784844288). Dedicated to the memory of someone dear who passed away in January 2019. Missing you every day.)

`- id: animation.61.cube`



![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.61.cube/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.61.cube) - *Author: Ana Tudor* - Offline support? **Yes**

###  > animation.60.digital-frontier (The Digital Frontier - Dial me in)

`- id: animation.60.digital-frontier`



![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.60.digital-frontier/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.60.digital-frontier) - *Author: Ben Matthews* - Offline support? **Yes**

###  > animation.59.dimension-two-and-a-half (Dimension of Two and a Half - Vanishing point attractors)

`- id: animation.59.dimension-two-and-a-half`



![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.59.dimension-two-and-a-half/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.59.dimension-two-and-a-half) - *Author: Alex Andrix* - Offline support? **Yes**

###  > animation.58.browniandrix-noise-l3 (Browniandrix noise L3 - Working with a nanomechanics physicist. The dude told me about the nature of Brownian motion, so I made my own special version.
Then I applied it to attractors, and each attractor is followed by its own baby particle, with a  set of viscosity and spring force. What we see is the particle babes motion.)

`- id: animation.58.browniandrix-noise-l3`



![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.58.browniandrix-noise-l3/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.58.browniandrix-noise-l3) - *Author: Alex Andrix* - Offline support? **Yes**

###  > animation.57.browniandrix-noise (Browniandrix noise - Working with a nanomechanics physicist. The dude told me about the nature of Brownian motion, so I made my own special version. Then I applied it to attractors, and each attractor is followed by its own baby particle, with a  set of viscosity and spring force. What we see is the particle babes motion.)

`- id: animation.57.browniandrix-noise`



![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.57.browniandrix-noise/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.57.browniandrix-noise) - *Author: Alex Andrix* - Offline support? **Yes**

###  > animation.56.azimuthal-viscosity (Azimuthal Viscosity 3 - Particles swirling in a viscous circular flow)

`- id: animation.56.azimuthal-viscosity`



![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.56.azimuthal-viscosity/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.56.azimuthal-viscosity) - *Author: Alex Andrix* - Offline support? **Yes**

###  > animation.54.stars-galaxy (Stars Galaxy - Stars Galaxy made for CodePen challenge. This Pen was realized using CSS with SASS. Stars are pseudo elements rotated and translated.)

`- id: animation.54.stars-galaxy`



![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.54.stars-galaxy/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.54.stars-galaxy) - *Author: MenSeb* - Offline support? **Yes**

###  > animation.53.stars (Stars - The odd twinkle)

`- id: animation.53.stars`



![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.53.stars/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.53.stars) - *Author: Jack Rugile* - Offline support? **Yes**

###  > animation.52.polyhedron-galaxy (Polyhedron galaxy - Practicing with ThreeJS)

`- id: animation.52.polyhedron-galaxy`



![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.52.polyhedron-galaxy/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.52.polyhedron-galaxy) - *Author: Júlia Erő* - Offline support? **Yes**

###  > animation.50.sidelined (Line Loop - Side lines)

`- id: animation.50.sidelined`



![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.50.sidelined/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.50.sidelined) - *Author: Jack Rugile* - Offline support? **Yes**

###  > animation.49.curved-lines (Curved Lines - `#GrayScale_HintOfRainbow_CurvedLinesWeekend`)

`- id: animation.49.curved-lines`



![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.49.curved-lines/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.49.curved-lines) - *Author: Jack Rugile* - Offline support? **Yes**

###  > animation.48.colorful-wanderers (Colorful Wanderers - 

Forked from [satchmorun](http://codepen.io/satchmorun/)'s Pen [Colorful Wanderers](http://codepen.io/satchmorun/pen/yyVJxa/).)

`- id: animation.48.colorful-wanderers`



![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.48.colorful-wanderers/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.48.colorful-wanderers) - *Author: Jack Rugile* - Offline support? **Yes**

###  > animation.47.color-trails (Color Trails - Colourful trails drawn across the screen)

`- id: animation.47.color-trails`



![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.47.color-trails/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.47.color-trails) - *Author: Jack Rugile* - Offline support? **Yes**

###  > animation.46.codevember-05-simplex-vector-flow-field (#Codevember 05 Simplex Vector Flow Field - Using Jonas Wagner's simplex noise JS implementation to create a vector flow field: https://github.com/jwagner/simplex-noise.js)

`- id: animation.46.codevember-05-simplex-vector-flow-field`



![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.46.codevember-05-simplex-vector-flow-field/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.46.codevember-05-simplex-vector-flow-field) - *Author: Jack Rugile* - Offline support? **Yes**

###  > animation.36.starfield (Starfield - Engage)

`- id: animation.36.starfield`



![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.36.starfield/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.36.starfield) - *Author: Jack Rugile* - Offline support? **Yes**

###  > animation.35.canvas-light-explosion (Canvas Light Explosion - Click to clear and change hue.)

`- id: animation.35.canvas-light-explosion`



![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.35.canvas-light-explosion/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.35.canvas-light-explosion) - *Author: Jack Rugile* - Offline support? **Yes**

###  > animation.34.canvas-color-teams (Canvas Color Teams - Teams of coloured particles moving on a canvas)

`- id: animation.34.canvas-color-teams`



![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.34.canvas-color-teams/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.34.canvas-color-teams) - *Author: Jack Rugile* - Offline support? **Yes**

###  > animation.33.canvas-bokeh (Canvas Bokeh Generation - Pretty heavy, and not exactly true to real photography, but it's a start.)

`- id: animation.33.canvas-bokeh`



![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.33.canvas-bokeh/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.33.canvas-bokeh) - *Author: Jack Rugile* - Offline support? **Yes**

###  > animation.32.canvas-blending-gradient-circles (Canvas Blending Gradient Circles - Gradient circles blending into each other on a canvas)

`- id: animation.32.canvas-blending-gradient-circles`



![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.32.canvas-blending-gradient-circles/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.32.canvas-blending-gradient-circles) - *Author: Jack Rugile* - Offline support? **Yes**

###  > animation.31.blooming-flower (Blooming Flower - A flower that slowly blooms and unfolds)

`- id: animation.31.blooming-flower`



![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.31.blooming-flower/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.31.blooming-flower) - *Author: Jack Rugile* - Offline support? **Yes**

###  > animation.28.black-sand-flow-field-v2 (Black Sand Flow Field v2 - Particles streaming through a noise flow field)

`- id: animation.28.black-sand-flow-field-v2`



![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.28.black-sand-flow-field-v2/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.28.black-sand-flow-field-v2) - *Author: Jack Rugile* - Offline support? **Yes**

###  > animation.27.tron (Tron - LightCycles in Tron)

`- id: animation.27.tron`


Supported params:
- `turnRatio` - How much the lines turn (0.001-0.01) (defaults: `0.005`)
- `lineColor` - Line color (defaults: `0, 255, 233`)
- `speed` - Line moving speed (0.1-1.0) (defaults: `0.3`)
- `lineWidth` - Width of the lines (1-10) (defaults: `5`)
- `backgroundColor` - Background color (defaults: `rgb(0,0,0)`)


![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.27.tron/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.27.tron) - *Author: DanDog* - Offline support? **Yes**

###  > animation.26.gpu-particles (GPU Particles - First Time GPGPU Particles)

`- id: animation.26.gpu-particles`



![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.26.gpu-particles/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.26.gpu-particles) - *Author: Tim Severien* - Offline support? **Yes**

###  > animation.25.galactic-swimmers (Galactic Swimmers - A sea of particles swimming in the galaxy)

`- id: animation.25.galactic-swimmers`



![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.25.galactic-swimmers/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.25.galactic-swimmers) - *Author: Bas Groothedde* - Offline support? **Yes**

###  > animation.24.trapped-gradient (Trapped graident - Trapped particles with gradient connections)

`- id: animation.24.trapped-gradient`



![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.24.trapped-gradient/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.24.trapped-gradient) - *Author: Bas Groothedde* - Offline support? **Yes**

###  > animation.23.ribbons-four (Ribbons Four - It looks like Windows Vista)

`- id: animation.23.ribbons-four`


Supported params:
- `walkingSpeed` - Movement speed of ribbons (0.05-0.5) (defaults: `0.1`)
- `ribbonWidth` - Width of ribbons (50-400) (defaults: `200`)
- `noiseScale` - Noise pattern scale (0.01-0.1) (defaults: `0.02`)
- `noiseHeight` - Noise amplitude (50-400) (defaults: `200`)
- `numRibbons` - Number of ribbons (1-10) (defaults: `5`)
- `maxSteps` - Animation duration (5000-20000) (defaults: `12000`)


![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.23.ribbons-four/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.23.ribbons-four) - *Author: Ben Matthews* - Offline support? **Yes**

###  > animation.22.cloth-ribbons (Cloth Ribbons - It Colorful Cloth Ribbons)

`- id: animation.22.cloth-ribbons`



![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.22.cloth-ribbons/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.22.cloth-ribbons) - *Author: Bas Groothedde* - Offline support? **Yes**

###  > animation.21.noise-abstraction (Noise Abstraction - Noise Abstraction)

`- id: animation.21.noise-abstraction`



![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.21.noise-abstraction/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.21.noise-abstraction) - *Author: Akimitsu Hamamuro* - Offline support? **Yes**

###  > animation.20.manifold (Manifold - Enter into the fold)

`- id: animation.20.manifold`



![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.20.manifold/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.20.manifold) - *Author: Ben Matthews* - Offline support? **Yes**

###  > animation.19.trapped-particles (Trapped particles - Trapped particles with shocking connections)

`- id: animation.19.trapped-particles`


Supported params:
- `maxDistance` - Maximum connection distance (100-500) (defaults: `300`)
- `particleCount` - Number of particles (10-100) (defaults: `25`)
- `particleSize` - Size of particles (2-15) (defaults: `5`)


![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.19.trapped-particles/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.19.trapped-particles) - *Author: Bas Groothedde* - Offline support? **Yes**

###  > animation.18.particle-cube (3D particle Cube - Pure JS 3D particle Cube - 1000 particles)

`- id: animation.18.particle-cube`



![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.18.particle-cube/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.18.particle-cube) - *Author: Bas Groothedde* - Offline support? **Yes**

###  > animation.17.ribbons (Ribbons - So many layers of ribbons)

`- id: animation.17.ribbons`


Supported params:
- `walkingSpeed` - Movement speed of ribbons (0.1-1.0) (defaults: `0.5`)
- `ribbonWidth` - Width of ribbons (50-400) (defaults: `200`)
- `noiseScale` - Noise pattern scale (0.01-0.1) (defaults: `0.02`)
- `noiseHeight` - Noise amplitude (50-400) (defaults: `200`)
- `numRibbons` - Number of ribbons (1-10) (defaults: `5`)
- `maxSteps` - Animation duration (1000-10000) (defaults: `5000`)


![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.17.ribbons/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.17.ribbons) - *Author: Ben Matthews* - Offline support? **Yes**

###  > animation.16.veil (Veil - Slithers   of   color   veil   the   screen)

`- id: animation.16.veil`



![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.16.veil/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.16.veil) - *Author: Ben Matthews* - Offline support? **Yes**

###  > animation.15.sound (Sound - Vibes)

`- id: animation.15.sound`



![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.15.sound/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.15.sound) - *Author: Ben Matthews* - Offline support? **Yes**

###  > animation.14.ribbons-two (Ribbons Two - It looks like Windows Vista)

`- id: animation.14.ribbons-two`



![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.14.ribbons-two/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.14.ribbons-two) - *Author: Ben Matthews* - Offline support? **Yes**

###  > animation.13.cyber-lights (Cyber Lights - Frosted type lights moving diagnolly)

`- id: animation.13.cyber-lights`



![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.13.cyber-lights/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.13.cyber-lights) - *Author: Ben Matthews* - Offline support? **Yes**

###  > animation.12.gradient-particles (Gradient Particles - animated-gradient-particle)

`- id: animation.12.gradient-particles`



![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.12.gradient-particles/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.12.gradient-particles) - *Author: cssscript.com* - Offline support? **Yes**

###  > animation.11.space (Space - The final frontier)

`- id: animation.11.space`


Supported params:
- `particleCount` - Number of particles (100-1000) (defaults: `500`)
- `particleSize` - Base size of particles (0.1-2.0) (defaults: `0.5`)
- `defaultSpeed` - Normal movement speed (0.1-1.0) (defaults: `0.4`)
- `boostSpeed` - Speed when mouse is pressed (100-500) (defaults: `300`)


![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.11.space/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.11.space) - *Author: Akimitsu Hamamuro* - Offline support? **Yes**

###  > animation.10.css-dark-particles (CSS Dark Particles - CSS Dark Particles)

`- id: animation.10.css-dark-particles`



![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.10.css-dark-particles/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.10.css-dark-particles) - *Author: Takeshi Kano* - Offline support? **Yes**

###  > animation.9.rainbow-particles (Particle Horizon - rainbow particle horizon)

`- id: animation.9.rainbow-particles`



![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.9.rainbow-particles/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.9.rainbow-particles) - *Author: Matei Copot* - Offline support? **Yes**

###  > animation.7.rainbowness (Rainbowness - Rainbowness)

`- id: animation.7.rainbowness`



![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.7.rainbowness/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.7.rainbowness) - *Author: Matei Copot* - Offline support? **Yes**

###  > animation.6.binary-spiral (Binary Spirals - Binary Spirals)

`- id: animation.6.binary-spiral`



![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.6.binary-spiral/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.6.binary-spiral) - *Author: Matei Copot* - Offline support? **Yes**

###  > animation.5.neon-hexagon (Neon Hexagon - Neon Hexagon Foming Particles)

`- id: animation.5.neon-hexagon`



![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.5.neon-hexagon/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.5.neon-hexagon) - *Author: Matei Copot* - Offline support? **Yes**

###  > animation.5.plasma (Rainbow Particles - rainbow particle horizon)

`- id: animation.5.plasma`



![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.5.plasma/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.5.plasma) - *Author: Matei Copot* - Offline support? **Yes**

###  > animation.4.colored-swipe (Colored Swipe Transition - Whole page colored swipes)

`- id: animation.4.colored-swipe`



![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.4.colored-swipe/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.4.colored-swipe) - *Author: Andreas Wilcox* - Offline support? **Yes**

###  > animation.3.spipa-circle (Spipa circle - A cool electro field circle)

`- id: animation.3.spipa-circle`



![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.3.spipa-circle/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.3.spipa-circle) - *Author: Alex Andrix* - Offline support? **Yes**

###  > animation.2.shooting-stars (Shooting Stars - Random speed shooting stars)

`- id: animation.2.shooting-stars`



![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.2.shooting-stars/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.2.shooting-stars) - *Author: alphardex* - Offline support? **Yes**

###  > animation.1.home-assistant-particles (Home Assistant Background - Clean particle background with configurable settings and customizable background)

`- id: animation.1.home-assistant-particles`


Supported params:
- `backgroundColor` - Background color or gradient (defaults: `linear-gradient(135deg, #111111 0%, #1c1c1c 100%)`)
- `particleCount` - Number of particles (recommended range 20-100) (defaults: `50`)
- `linkDistance` - Maximum distance for particle connections (pixels) (defaults: `100`)
- `mouseDistance` - Distance for mouse interaction with particles (pixels) (defaults: `150`)
- `particleSpeed` - Speed of particle movement (0.1-2.0) (defaults: `0.5`)
- `particleSize` - Size of particles (1-5) (defaults: `2`)
- `particleColor` - Color of particles (defaults: `#009ac7`)
- `linkOpacity` - Opacity of particle connections (0.1-1.0) (defaults: `0.7`)


![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/animation.1.home-assistant-particles/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#animation.1.home-assistant-particles) - *Author: Home Assistant Team* - Offline support? **Yes**

###  > generator.86.silky-carpet (Silky Carpet - Simulating noise variance)

`- id: generator.86.silky-carpet`



![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/generator.86.silky-carpet/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#generator.86.silky-carpet) - *Author: Sarah Drasner* - Offline support? **Yes**

###  > generator.79.more-columns (More columns - Randomly generated columns)

`- id: generator.79.more-columns`



![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/generator.79.more-columns/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#generator.79.more-columns) - *Author: Dillon* - Offline support? **Yes**

###  > generator.2.knots (Knots - Not knots)

`- id: generator.2.knots`



![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/generator.2.knots/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#generator.2.knots) - *Author: Dillon* - Offline support? **Yes**

###  > generator.1.svg-wave (Gradient Wave Generator - SVG Gradient Wave Generator)

`- id: generator.1.svg-wave`



![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/generator.1.svg-wave/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#generator.1.svg-wave) - *Author: Fabio Ottaviani* - Offline support? **Yes**

###  > application.2.apple-tv-screensavers (Apple TV Screensavers - Apple's Aerial screensaver videos (landscapes, cities, underwater, Earth from space) streamed live from Apple's own feed through HomieProxy, with location captions and category filters)

`- id: application.2.apple-tv-screensavers`


Supported params:
- `proxyUrl` - Your HomieProxy endpoint, e.g. /api/homie_proxy/apple-tv (same Home Assistant) or a full URL to a standalone HomieProxy. Leave empty to load everything directly from Apple - that only works on devices that trust Apple's certificate authority (Apple devices, or ones where you installed Apple's root certificate). (defaults: ``)
- `proxyToken` - Access token of that HomieProxy endpoint (not needed when proxyUrl is empty). (defaults: ``)
- `feed` - Which Apple feed to use. 'tvos' = newest tvOS feed (1080p H.264, plays in every browser), discovered from the community feed list with a pinned tvOS 26 fallback. 'macos' = newest macOS feed, discovered from Apple's own configuration file (4K HEVC, needs a device that can decode HEVC). 'custom' = the URL in feedUrl. (defaults: `tvos`)
- `feedUrl` - Only for feed 'custom' - URL of an Apple resources .tar or entries.json. (defaults: ``)
- `quality` - Preferred video variant. Falls back to the closest available one. 1080-H264 is the most compatible; the HEVC (SDR/HDR/4K) variants need hardware HEVC support. (defaults: `1080-H264`)
- `categories` - Only play these categories, e.g. [Landscape, Underwater]. Names as Apple shows them (Landscape, Cityscape, Underwater, Earth) in English or in the chosen language. Empty = all. (defaults: `[]`)
- `subcategories` - Only play these places, e.g. [Hawaii, Iceland, London]. Empty = all. (defaults: `[]`)
- `include` - Only play videos whose name contains one of these words, e.g. [Night, Aurora]. Empty = all. (defaults: `[]`)
- `exclude` - Never play videos whose name, place or category contains one of these words. (defaults: `[]`)
- `appleShuffleOnly` - Only use the videos Apple includes in its own shuffle (about 100 of 139 on tvOS). Videos outside it are still played when you name them in subcategories or include. Set false to use every video. (defaults: `true`)
- `order` - Play order. (defaults: `shuffle`)
- `clipDuration` - Seconds to show each video before moving on. 0 = play each video to the end. (defaults: `0`)
- `randomStart` - Start each video at a random point instead of the beginning. (defaults: `false`)
- `transitionDuration` - Crossfade between videos in milliseconds. (defaults: `2000`)
- `playbackRate` - Playback speed (0.25 - 2). (defaults: `1`)
- `fit` - How the video fills the screen. (defaults: `cover`)
- `showTitle` - Show the video's name and place. (defaults: `true`)
- `showCaptions` - Show Apple's location captions (e.g. 'Over Mongolia traveling toward China') as the video plays. (defaults: `true`)
- `textFadeAfter` - Fade the title and each caption out after this many seconds. 0 keeps them on screen. (defaults: `0`)
- `textFadeDuration` - How long the title and captions take to fade in and out, in milliseconds. (defaults: `1200`)
- `textPosition` - Where the title and captions appear. (defaults: `bottom-left`)
- `textColor` - Colour of the title and captions. (defaults: `#ffffff`)
- `textScale` - Size multiplier for the title and captions. (defaults: `1`)
- `language` - Language for names and captions (Apple's codes, e.g. en, en_GB, de, fr, es, it, ja, zh_CN, nl, pt_BR). Falls back to English. (defaults: `en`)
- `refreshHours` - How often to re-check Apple's feed for new videos. The video list is cached in the browser in between. (defaults: `24`)
- `skipTlsChecks` - Passed to HomieProxy as skip_tls_checks. Apple's video host uses Apple's own certificate authority, so 'cert_authority' is needed. (defaults: `cert_authority`)
- `backgroundColor` - Colour shown while the first video loads. (defaults: `#000000`)


![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/application.2.apple-tv-screensavers/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#application.2.apple-tv-screensavers) - *Author: Ibz* - Offline support? **Yes**

###  > application.1.media-background (Media Background - Media slideshow with various transition effects (Supports images and videos))

`- id: application.1.media-background`


Supported params:
- `transition` - The transition effect to use between media items. Options include 'fade-to-black', 'random', or an array of specific transitions ['fade', 'slide-left']. (defaults: `crossfade`)
- `transitionDuration` - The duration of the transition effect in milliseconds. (defaults: `4000`)
- `order` - The order to play media items. Options are 'sequence', 'reverse', or 'shuffle'. (defaults: `shuffle`)
- `showProgressBar` - Show or hide the progress bar. (defaults: `false`)
- `progressBarColor` - CSS color or gradient for the progress bar. (defaults: `linear-gradient(90deg, #667eea, #764ba2)`)
- `progressBarOpacity` - Opacity of the progress bar (0 to 1). (defaults: `0.2`)
- `backgroundColor` - Background color for the media container and loading states. (defaults: `#000`)
- `defaultDuration` - Default duration in milliseconds for media items that don't specify their own duration. (defaults: `70000`)
- `fit` - Default fitting mode for all media. Options are 'contain', 'cover', 'fill', 'scale-down', 'none'. (defaults: `cover`)
- `mediaList` - Array of media items. Each item should have {file, duration, preload, tags, stretchToFit, muted, fit, playbackRate} properties.
  Schema:
  - `file`: `string` - URL or path to media file
  - `duration`: `number | string` - Duration in ms or 'playback' for videos
  - `preload`: `string` - eager or auto (options: `eager`, `auto`)
  - `tags`: `array` - Array of tags for filtering
  - `stretchToFit`: `boolean` - Whether to stretch media to cover container
  - `muted`: `boolean` - Whether to mute video (videos only)
  - `transition`: `string` - Optional per-item transition override
  - `fit`: `string` - Per-item fitting mode override (options: `contain`, `cover`, `fill`, `scale-down`, `none`)
  - `playbackRate`: `number` - Playback speed multiplier for videos (videos only). 1.0 = normal speed, 0.5 = half speed, 2.0 = double speed, etc. Values between 0.1 and 16.0 are supported by most browsers.
  - `loop`: `boolean` - Whether to loop the video (videos only). When true, the video loops until the duration expires instead of advancing when it ends.


![Image Preview](https://live-bg-animations.pages.dev/gallery/metadata/application.1.media-background/screenshot.png)
[Live Preview](https://live-bg-animations.pages.dev/#application.1.media-background) - *Author: Ibz* - Offline support? **Yes**
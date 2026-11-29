# پست ۲ — پرامپت‌ها (Winter Silence)

روند کار: (۱) شیت شخصیت و تصویر لوکیشن را با Nano Banana بسازید و تأیید کنید؛ (۲) کلیدفریم هر پلان را با ارجاع به این دو تصویر بسازید؛ (۳) هر کلیدفریم را به‌عنوان First Frame به Gemini Omni Flash بدهید.

- **مدل تصویر:** Nano Banana 2، نسبت 9:16، پیش‌نویس 1K و نهایی 2K. برای چهره اگر NB2 و NBP را مقایسه کردید، روی چهره معمولاً NB2 بهتر است.
- **مدل ویدیو:** Gemini Omni Flash، تصویر به ویدیو، هر کلیپ حداکثر ۱۰ ثانیه. **سینتکس از راهنمای Veo گرفته و تطبیق داده شده است.**
- **صدا:** صدای تولیدشده را بی‌صدا کنید؛ صداگذاری در تدوین.
- در هیچ پرامپتی اسم برند، طراح یا مدل واقعی نیامده و نباید اضافه شود.

## قفل ظاهر

```text
LOOK LOCK: near-black shadows #0A0A0B; the only saturated colour in the frame is deep wine red #6B0F1A; cold blue-grey fog and highlights #9AA3A8; no warm light sources; low-key, one soft directional cold light from above; quiet, restrained luxury; fine 35mm film grain, natural contrast, no HDR look; clean frame without any text, letters, logos or brand marks.
```

## بلوک شخصیت (در هر پرامپت تکرار می‌شود)

```text
CHARACTER: an original woman in her late twenties; light olive skin with visible pores and a few faint freckles across the nose; dark brown eyes with slightly hooded lids; straight dark brown hair pulled into a tight low bun; no jewellery; almost bare face. She wears an ankle-length collarless charcoal-black double-faced wool coat, wide black trousers, black leather ankle boots with a low block heel, and a very long chunky-knit wool scarf in deep wine red #6B0F1A wrapped once around the neck with both ends hanging to the knees.
```

---

## گام ۰الف — شیت شخصیت

**Nano Banana 2 · 16:9 · 2K**

```text
Create a character reference sheet on a plain cold grey seamless background #9AA3A8, three full-length views of the same woman side by side: front, three-quarter, and profile, plus one head-and-shoulders close-up on the right. CHARACTER: an original woman in her late twenties; light olive skin with visible pores and a few faint freckles across the nose; dark brown eyes with slightly hooded lids; straight dark brown hair pulled into a tight low bun; no jewellery; almost bare face. She wears an ankle-length collarless charcoal-black double-faced wool coat, wide black trousers, black leather ankle boots with a low block heel, and a very long chunky-knit wool scarf in deep wine red #6B0F1A wrapped once around the neck with both ends hanging to the knees. Even soft daylight without hard shadows, neutral calm expression, identical face, outfit and proportions in every view. Real skin and real wool texture, natural contrast, no retouching glow. The sheet carries no text, labels or logos.
```

## گام ۰ب — لوکیشن (بدون آدم)

**Nano Banana 2 · 9:16 · 2K**

```text
Create a vertical 9:16 photograph of an empty raw concrete hall at dusk in winter. Board-formed exposed concrete walls with visible wood-grain marks, a wide flight of grey stone steps rising toward a raised platform in the centre, and one long narrow slot open in the ceiling through which cold light and slow falling snow come down in a soft vertical column. A thin layer of snow lies on the edges of the steps and on the platform. The hall is otherwise dark, its corners falling to near-black #0A0A0B, the light cold blue-grey #9AA3A8. Empty space, a quiet monumental scale, natural contrast, fine film grain. The walls carry no signs, text or marks.
```

---

## پلان ۱ — چشم و برف (۰ تا ۳)

**Keyframe — Nano Banana 2 · 9:16 · 2K** — مرجع‌ها: `[Image 1: character sheet]`

```text
Using the woman from Image 1, keep her face, eye colour and skin exactly the same. Create a vertical 9:16 extreme close-up of her right eye and the bridge of her nose, the eye in the upper third of the frame. Her gaze rests just above the lens, calm and steady. A single six-pointed snowflake has landed on her upper lashes on the right side, intact and catching light. Soft cold light from directly above, one small reflection of the ceiling slot in the iris. Visible pores, fine vellus hair, a faint redness at the inner corner of the eye, no makeup. Very shallow depth of field, focus on the lashes. Muted cold palette, a dark charcoal wool edge at the bottom of the frame, fine film grain, natural contrast. The frame has no text or logos.
```

**Video — Gemini Omni Flash · image-to-video · 9:16 · 5 s**

```text
Maintain the woman and the snowflake from the first frame. Nearly static camera with a barely perceptible drift forward, 100mm macro feel. She holds still; after one second a second tiny snowflake drifts down past the eye; she blinks once, slowly and fully, the lashes closing and reopening while the first snowflake stays on them and begins to soften at its tips. Her gaze returns to the same point above the lens. Ends on the open eye, snowflake melting into a bead of water on the lash.

Audio: distant soft wind, a tiny crystalline tick as the snow lands, otherwise silence. No music.
Duration: 5 seconds.
```

## پلان ۲الف — قدم روی پله (۳ تا ۶٫۵)

**Keyframe — Nano Banana 2 · 9:16 · 2K** — مرجع‌ها: `[Image 1: character sheet]` `[Image 2: location]`

```text
Using the woman from Image 1 and the stone steps from Image 2, keep her boots, coat and the step material exactly the same. Create a vertical 9:16 photograph taken at the height of the steps, side-on: her black leather ankle boots climbing the wide grey stone stairs from right to left, one boot planted on a step edge dusted with snow, the other lifting behind. The hem of the charcoal wool coat swings just above the ankles; the tip of the wine red #6B0F1A scarf hangs into the top of the frame. Cold raking light from upper right catches the snowy step edges. Scuffed stone, a few compressed footprints in the snow, fine film grain, natural contrast. The frame has no text or logos.
```

**Video — Gemini Omni Flash · image-to-video · 9:16 · 6 s**

```text
Maintain the woman's boots, coat and the stone steps from the first frame. Lateral tracking shot moving right to left at the speed of her steps, 50mm feel, camera at step height. She climbs slowly and evenly, three deliberate steps, each heel landing firmly on the snowy stone edge and pressing a clear print; the coat hem sways with each step; the wine red scarf end swings into frame and is pulled left by a rising wind. Ends with one boot planted on a step, still.

Audio: three firm heels on stone with a soft crunch of thin snow, wind rising, low drone. No music.
Duration: 6 seconds.
```

## پلان ۲ب — شال در باد (۶٫۵ تا ۱۰)

**Keyframe — Nano Banana 2 · 9:16 · 2K** — مرجع‌ها: `[Image 1]` `[Image 2]`

```text
Using the woman from Image 1 and the hall from Image 2, keep her outfit and the hall exactly the same. Create a vertical 9:16 low-angle photograph from behind and slightly to her right as she reaches the top of the stone stairs. She stands upright, shoulders level, seen from the waist up against the column of cold light and falling snow from the ceiling slot. A gust from the right lifts one long end of the wine red #6B0F1A scarf and stretches it horizontally to the left across the frame, the knit visibly heavy. Backlight rims her bun and the coat shoulders; snowflakes hang in the light. Fine film grain, natural contrast. The frame has no text or logos.
```

**Video — Gemini Omni Flash · image-to-video · 9:16 · 6 s**

```text
Maintain the woman, the scarf and the hall from the first frame. Locked static camera, low angle, 35mm feel. The wind keeps blowing from the right; the long wine red scarf end streams and ripples horizontally to the left, rising and falling with the gusts; snow drives sideways through the column of light. She does not react: her shoulders stay level and she takes one slow step forward onto the platform. Ends with the scarf still lifted in the wind, her figure dark against the light.

Audio: strong cold wind, the heavy flap of wool, faint snow hiss. No music.
Duration: 6 seconds.
```

## پلان ۳ — بافت پشم و لبه‌ی شال (۱۰ تا ۱۴)

**Keyframe — Nano Banana 2 · 9:16 · 2K** — مرجع: `[Image 1]`

```text
Using the scarf from Image 1, keep its wine red #6B0F1A colour and chunky knit exactly the same. Create a vertical 9:16 macro photograph of the scarf's knit and its loose finished edge, filling the frame diagonally; the charcoal coat lies blurred behind. Individual wool fibres stand out as a fine halo along the edge, and one small snow crystal is caught between two knit loops. Low cold raking light from the right models every loop of the knit. Very shallow depth of field, focus on the snow crystal and the nearest loops. Real wool with a few stray fibres and slight pilling, fine film grain, natural contrast. The frame has no text, labels or logos.
```

**Video — Gemini Omni Flash · image-to-video · 9:16 · 6 s**

```text
Maintain the scarf and lighting from the first frame. Locked static camera, 100mm macro feel. The wind moves through the wool: loose fibres along the edge tremble and lean left; the knit edge lifts slightly and falls back. Focus racks slowly from the snow crystal in the knit to the moving edge of the scarf as it lifts. The snow crystal slowly melts into a tiny bead of water.

Audio: soft hiss of wind through wool fibres, quiet low drone. No music.
Duration: 6 seconds.
```

## پلان ۴ — چرخش دور مدل (۱۴ تا ۲۰)

**Keyframe — Nano Banana 2 · 9:16 · 2K** — مرجع‌ها: `[Image 1]` `[Image 2]`

```text
Using the woman from Image 1 and the hall from Image 2, keep her face, outfit and the hall exactly the same. Create a vertical 9:16 medium-full photograph of her standing alone at the centre of the raised platform, seen in three-quarter from her left side, camera at chest height. She stands perfectly still, arms relaxed at her sides, face in profile looking away from the lens. The column of cold light and slow snow from the ceiling slot falls directly on her; the scarf ends lift gently to the left in a fading breeze. The concrete hall around her falls into darkness. Fine film grain, natural contrast. The frame has no text or logos.
```

**Video — Gemini Omni Flash · image-to-video · 9:16 · 7 s**

```text
Maintain the woman, her outfit and the hall from the first frame; keep her face identical throughout. Slow orbit of about 180 degrees around her at chest height, moving from her left side to her right side, 35mm feel, steady and smooth. She stays completely still while the breeze dies away: the scarf ends sink and settle, the snow falls straighter. In the final two seconds she slowly turns her head toward the lens and holds the gaze, lips closed, breathing once. Ends on her face toward camera, scarf hanging still.

Audio: wind fading to nothing, a low quiet drone entering underneath. No music.
Duration: 7 seconds.
```

## پلان ۵ — فریم پوستری (۲۰ تا ۲۲)

**Keyframe — Nano Banana 2 · 9:16 · 2K** — مرجع‌ها: `[Image 1]` `[Image 2]`

```text
Using the woman from Image 1 and the hall from Image 2, keep her face, outfit and the hall exactly the same. Create a vertical 9:16 wide symmetrical photograph: the hall seen straight on, the stairs leading up the centre, the woman standing still on the platform in the lower third of the frame, facing the camera, small within the large dark concrete space. The column of cold light from the ceiling slot falls straight onto her; the wine red #6B0F1A scarf hangs perfectly still to her knees, the only colour in the image. Snow lies on the steps; the upper third of the frame is dark empty concrete, leaving clean space for a title. Fine film grain, natural contrast. The frame has no text or logos.
```

**Video — Gemini Omni Flash · image-to-video · 9:16 · 4 s**

```text
Maintain the woman and the hall from the first frame. Locked static camera, symmetrical framing, 35mm feel. Total stillness: she does not move; a few last snowflakes drift slowly down through the column of light. Ends on the same frame.

Audio: complete silence, then one deep soft low note.
Duration: 4 seconds.
```

عنوان را خودِ مدل ننویسد؛ `text/01.png` را در تدوین روی این پلان بگذارید (یک‌سوم بالای کادر خالی مانده است).

---

## بازبینی قبل از تأیید

- چهره در همه‌ی پلان‌ها همان شیت شخصیت است؟ شال همان رنگ و بافت؟
- تنها رنگ اشباع شرابی است؟ هیچ لوگو، برچسب لباس یا نوشته‌ای روی دیوار نیست؟
- پوست واقعی (منافذ، کک‌مک) مانده و صاف و براق نشده؟
- باد همیشه از راست به چپ است؟

*روش پرامپت‌نویسی برگرفته از ai-director و ai-keyframes، نوشته‌ی Serge Shima، مجوز CC BY 4.0 (github.com/smixs/visual-skills).*

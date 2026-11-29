---
name: video-shotcraft
description: Cinematic product promo videos from a website, web app or frontend project, built in Remotion from real page captures, with a library of 124 shot recipe cards (each with demo source and a motion preview), a finished promo template (Ink Press), beat sync and sound design. Also for borrowing a single shot card for any video, or for sourcing and aligning sound effects and BGM. Use when the user wants a product/launch/SaaS promo from their site or app, a specific cinematic shot or motion effect, or sound design for a cut. Persian: ویدیوی تبلیغاتی سینمایی محصول، کارت‌های نما
---

# video-shotcraft (wrapper)

The library (shot cards, template, components, sound tools, workflow) lives in github.com/Vincentwei1021/video-shotcraft (Apache-2.0). This skill fetches it and hands you over to it.

1. **Get the library.** Ask the user first (it downloads ~100 MB), then run `sh "<skill base directory>/scripts/setup.sh"`. Its last line is `LIB=<path>`.
2. **Follow the library.** Read `$LIB/SKILL.md` and do what it says: choose the mode (template, autonomous, or co-creation), then the references it names. It is written in Chinese; work in it as written but reply to the user in their language.
3. **Install packages only with the user's OK** (Remotion and other Node packages, Python tools). Report missing system tools (Node, ffmpeg, Python) instead of installing system software.
4. **Never publish.** Do not run anything under `$LIB/publish/` or any upload/post script. Deliver the rendered video in the user's project folder and say where it is.
5. **Sound licences.** When `sfx-source.py` finds Freesound clips, list each clip's licence and attribution in the delivery notes.

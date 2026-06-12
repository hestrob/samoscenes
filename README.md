# SAMOSCENES — "the website that behaves like a film"

A from-scratch creative remake of [samoscenes.com](https://samoscenes.com/) — a cinematic
video production studio in Natomas, Sacramento, run by Kanijah Samosino.

## Concept
The whole site is staged as a short film:

- **Film leader countdown** (3‑2‑1 with sweep) plays once per session before the site opens
- **Letterbox bars** top and bottom, with a blinking **REC indicator and live timecode**
  that scrubs forward as you scroll (the page is "a 4½ minute short at 24fps")
- **Reel navigation** in the bottom bar — chapter markers light up per scene
- Sections are written as **screenplay scenes** ("SCENE 02 — INT. THE THEATER")
- Services are **movie posters** with honest pricing on the poster
- Process is a **hand-sketched storyboard** (inline SVG panels)
- Contact is a **paper call sheet** form (numbered with today's date) that opens a
  pre-filled email to samoscenes@gmail.com
- Animated **film grain**, projector vignette, credits-roll footer ("FIN.")

## Stack
Pure HTML/CSS/JS — no build step, no dependencies. Fonts: Bebas Neue, Inter, Special Elite.

## Run
Serve the folder with any static server, e.g.:

```
npx serve . -l 3004
```

Respects `prefers-reduced-motion` (grain, blinking, countdown all disabled).

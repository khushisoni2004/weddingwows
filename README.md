# Vrindavan — Royal Wedding Invitation

[View the live invitation](https://vrindavan-royal-wedding.vercel.app)

Self-contained static HTML/CSS/JS demo. No dependency installation.

## Run
Double-click index.html for basic preview, or run `python3 -m http.server 8000` from this folder and open http://localhost:8000. For deployment upload folder contents to a static host (no build step).

## Customise
Edit config.js for names, wedding date, timezone, venue, event timings. Names Meera and Aarav, dates 12–14 February 2027 and venue are fictional. Images are AI-generated concept art, not actual people. Wedding scene is devotional artwork; ordinary bride and groom portraits remain available in the assets folder.

## Assets
20 standalone WebP images; six 5-second silent MP4 image-motion loops. The loops are cinematic zooms of stills, not character animation. Site animates birds, petals and stylised peacock independently via CSS/canvas/SVG. The UI concept image is reference only. See CODEX_MASTER_PROMPT.md for 20 separate ceremony-specific image prompts and image-to-video instructions.

## Limitations
Gallery and RSVP form are removed; finale retains the royal artwork. Sound is original synthesized ambience, opt-in. Exact identity consistency is not guaranteed, and portraits are not four distinct poses per ceremony. Replace with client-approved assets before publishing.

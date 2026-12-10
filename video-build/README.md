# PoWiLab – Lernvideos

Sechs HyperFrames-Filme (1280×720, 16:9, deutsche Stimme):

| Folge | Film | Länge |
| --- | --- | --- |
| 01 | Was ist Politik? | 3:15 |
| 02 | So funktioniert der Bundestag | 2:49 |
| 03 | Markt und Preis | 2:51 |
| 04 | Die Europäische Union | 2:51 |
| 05 | Grundrechte und Menschenwürde | 2:40 |
| 06 | Geld und Inflation | 2:39 |

## Neu rendern

```bash
# aus dem PoWiLab-Hauptordner
python video-build/scripts/generate-voice-edge.py   # Audio, lokal mit edge-tts
node video-build/scripts/generate-durations.mjs     # ffprobe -> audio-durations.json
node video-build/scripts/generate-videos.mjs        # index.html je Film

cd video-build/was-ist-politik
npx hyperframes@0.10.25 render
```

Das fertige MP4 liegt unter `video-build/<id>/renders/` und wird nach
`assets/videos/<id>.mp4` kopiert. Das Poster entsteht mit:

```bash
ffmpeg -ss 3 -i assets/videos/<id>.mp4 -frames:v 1 -q:v 2 assets/videos/<id>.jpg
```

Die Sprechertexte stehen in `voice-script.json`, die Szenen in
`scripts/powi-videos.mjs`, die Bildnachweise in der App unter `#/bildnachweise`.

## Hinweis

Die Filme nutzen dieselbe Technik wie die Videos der anderen Labs: HTML/CSS/GSAP,
gerendert mit HyperFrames. Keine externen Player, keine Tracker. Die Fotos stammen
von Wikimedia Commons (CC/Public Domain); Urheber und Lizenz stehen im jeweiligen
Bild und auf der Bildnachweis-Seite.

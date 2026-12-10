# PoWiLab – Lernvideos

Vier HyperFrames-Filme (1280×720, 16:9, deutsche ElevenLabs-Stimme):

| Folge | Film | Länge |
| --- | --- | --- |
| 01 | Was ist Politik? | 1:21 |
| 02 | So funktioniert der Bundestag | 1:18 |
| 03 | Markt und Preis | 1:21 |
| 04 | Die Europäische Union | 1:21 |

## Neu rendern

```bash
# aus dem PoWiLab-Hauptordner
node video-build/scripts/generate-voice.mjs      # Audio (überspringt vorhandene Dateien)
node video-build/scripts/generate-durations.mjs  # ffprobe -> audio-durations.json
node video-build/scripts/generate-videos.mjs     # index.html je Film

cd video-build/was-ist-politik
npx hyperframes@0.10.25 render
```

Das fertige MP4 liegt unter `video-build/<id>/renders/` und wird nach
`assets/videos/<id>.mp4` kopiert. Das Poster entsteht mit:

```bash
ffmpeg -ss 3 -i assets/videos/<id>.mp4 -frames:v 1 -q:v 2 assets/videos/<id>.jpg
```

Die Sprechertexte stehen in `voice-script.json`, die Szenen in
`scripts/generate-videos.mjs`.

## Hinweis

Die Filme nutzen dieselbe Technik wie die Videos der anderen Labs: HTML/CSS/GSAP,
gerendert mit HyperFrames. Keine externen Player, keine Tracker.

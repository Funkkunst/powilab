# PoWiLab

Politik und Wirtschaft der **Klasse 9 (G9)** als interaktive Lernseite – kostenlos, ohne Anmeldung, ohne Server.

## Inhalt

- **10 Themen** – Was ist Politik?, Grundrechte, Demokratie und Rechtsstaat, politisches System, Wahlen und Parteien, Medien, soziale Marktwirtschaft, Sozialstaat, Europäische Union, Globalisierung und Nachhaltigkeit
- **60 Quizfragen** mit Begründung, XP, Kombos und Themenfortschritt
- **Zeitstrahl** mit 40 Stationen von der Magna Carta bis zur Bundestagswahl 2025, filterbar und durchsuchbar
- **Quellenlabor** mit 8 politischen und ökonomischen Texten und der Methode Klären–Prüfen–Abwägen
- **Streitlabor** mit 6 Streitfragen (Tempolimit, Wahlalter, Mindestlohn, Social Media, Lieferkette, Dienstpflicht) und vier politischen Perspektiven
- **90 Fachbegriffe** als durchsuchbare Liste und Karteikartenmodus
- **Training** mit Schnellrunde, Feld-Training und Klausursimulation (20 Fragen, 15 Minuten, Note)
- **4 Lernvideos** – Was ist Politik?, Bundestag, Markt und Preis, Europäische Union (zusammen ca. 5 Minuten)
- **Fortschritt** lokal im Browser (localStorage), Abzeichen und Serie

## Struktur

```
index.html
assets/css/style.css
assets/js/data.js       # Themen, Quiz, Zeitstrahl, Quellen, Streitfragen, Glossar, Videos
assets/js/app.js        # Router, Quiz-Engine, Quellen, Streitfragen, Videos, Karteikarten
assets/js/labs.js       # gemeinsamer Lab-Netzwerk-Umschalter
assets/videos/          # 4 Lernvideos (MP4) + Poster
videos/index.html       # kurze Weiterleitung auf /#/videos
video-build/            # HyperFrames-Quellen und Sprechertexte der Filme
serve.mjs               # lokaler Server
```

## Lokal ansehen

```bash
node serve.mjs
# http://localhost:5510
```

## Didaktischer Hinweis

Die Themenauswahl orientiert sich am G9-Lehrplan der Klasse 9 und verbindet politische Bildung mit ökonomischer Grundbildung. Je nach Bundesland können Schwerpunkte abweichen. Bei kontroversen Fragen (Tempolimit, Wahlalter, Mindestlohn, Wehrpflicht) werden unterschiedliche Positionen dargestellt, ohne eine Meinung vorzuschreiben. Die Quellen sind gekürzt, sprachlich angepasst und als Unterrichtsmaterial ausgewiesen.

## Technik

Reines Vanilla-JS, keine Build-Tools, keine externen Dienste. Der Fortschritt bleibt ausschließlich im Browser der Nutzerin oder des Nutzers. Die Seite ist für GitHub Pages ausgelegt.

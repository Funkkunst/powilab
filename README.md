# PoWiLab

Politik und Wirtschaft der **Klasse 9 (G9)** als interaktive Lernseite – kostenlos, ohne Anmeldung, ohne Server.

## Inhalt

- **16 Themen** – Was ist Politik?, Grundrechte, Demokratie und Rechtsstaat, politisches System, Wahlen und Parteien, Medien, soziale Marktwirtschaft, Sozialstaat, Geld und Inflation, Arbeitsmarkt, Unternehmen, Europäische Union, internationale Sicherheit, Digitalisierung, Verbraucher und Globalisierung
- **96 Quizfragen** mit Begründung, XP, Kombos und Themenfortschritt
- **44 Stationen Zeitstrahl** von der Magna Carta bis zur Bundestagswahl 2025, filterbar und durchsuchbar
- **10 Quellen** mit Analyseaufgaben und der Methode Klären–Prüfen–Abwägen
- **6 Streitfragen** (Tempolimit, Wahlalter, Mindestlohn, Social Media, Lieferkette, Dienstpflicht) mit vier politischen Perspektiven
- **122 Fachbegriffe** als durchsuchbare Liste und Karteikartenmodus
- **Mediathek** mit 17 frei lizenzierten Bildern von Wikimedia Commons, inklusive Urheber, Lizenz und Bildnachweis
- **Training** mit Schnellrunde, Feld-Training und Klausursimulation (20 Fragen, 15 Minuten, Note)
- **6 Lernvideos** – Was ist Politik?, Bundestag, Markt und Preis, Europäische Union, Grundrechte, Geld und Inflation (zusammen ca. 17 Minuten)
- **Fortschritt** lokal im Browser (localStorage), Abzeichen und Serie

## Struktur

```
index.html
assets/css/style.css
assets/js/data.js       # Themen, Quiz, Zeitstrahl, Quellen, Streitfragen, Glossar, Medien, Videos
assets/js/app.js        # Router, Quiz-Engine, Quellen, Streitfragen, Mediathek, Videos, Karteikarten
assets/js/labs.js       # gemeinsamer Lab-Netzwerk-Umschalter
assets/img/             # frei lizenzierte Bilder (WebP) für Themen und Mediathek
assets/videos/          # 6 Lernvideos (MP4) + Poster
videos/index.html       # kurze Weiterleitung auf /#/videos
video-build/            # HyperFrames-Quellen und Sprechertexte der Filme
serve.mjs               # lokaler Server
```

## Lokal ansehen

```bash
node serve.mjs
# http://localhost:5510
```

## Bild- und Videorechte

Die Fotos stammen von Wikimedia Commons und stehen unter Creative-Commons-Lizenzen oder sind gemeinfrei. Urheber, Lizenz und Quelllink stehen in der App unter „Bildnachweise“ sowie direkt an jedem Bild. Die Lernvideos, Grafiken und Sprechertexte sind eigene Arbeiten von PoWiLab; die verwendeten Fotos sind im Abspann der Filme und auf der Bildnachweis-Seite genannt.

## Didaktischer Hinweis

Die Themenauswahl orientiert sich am G9-Lehrplan der Klasse 9 und verbindet politische Bildung mit ökonomischer Grundbildung. Je nach Bundesland können Schwerpunkte abweichen. Bei kontroversen Fragen (Tempolimit, Wahlalter, Mindestlohn, Wehrpflicht) werden unterschiedliche Positionen dargestellt, ohne eine Meinung vorzuschreiben. Die Quellen sind gekürzt, sprachlich angepasst und als Unterrichtsmaterial ausgewiesen.

## Technik

Reines Vanilla-JS, keine Build-Tools, keine externen Dienste. Der Fortschritt bleibt ausschließlich im Browser der Nutzerin oder des Nutzers. Die Seite ist für GitHub Pages ausgelegt.

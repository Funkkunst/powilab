import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const durations = JSON.parse(fs.readFileSync(path.resolve(root, "video-build/audio-durations.json"), "utf8").replace(/^\uFEFF/, ""));

function durOf(video, id) {
  const row = durations.find((d) => d.video === video && d.id === id);
  if (!row) throw new Error("missing duration " + video + "/" + id);
  return row.seconds;
}

const hl = (text) => '<span class="hl"><i></i><b>' + text + "</b></span>";
const mark = (text) => '<span class="mark">' + text + "</span>";

function kicker(text) {
  return '<div class="kicker anim">' + text + "</div>";
}

function titleBlock(lines, cls) {
  const arr = Array.isArray(lines) ? lines : [lines];
  return '<h2 class="display ' + (cls || "title") + '">' +
    arr.map((line) => '<span class="line anim">' + line + "</span>").join("") +
    "</h2>";
}

function letters(list) {
  return '<div class="letters">' + list.map((l) => "<span>" + l + "</span>").join("") + "</div>";
}

function beats(pattern) {
  return '<div class="pattern">' + pattern.map((on) => '<span class="beat ' + (on ? "on" : "") + '"></span>').join("") + "</div>";
}

function buildCards(s) {
  const count = s.cards.length;
  const cols = count === 4 ? "cols-4" : count === 2 ? "cols-2" : "cols-3";
  return '<div class="stage">' +
    kicker(s.kicker) +
    titleBlock(s.title) +
    '<div class="grid ' + cols + '">' +
      s.cards.map((c) =>
        '<div class="card anim ' + (c.tone || "") + '">' +
          (c.tag ? '<span class="card-tag">' + c.tag + "</span>" : "") +
          (c.title ? "<h3>" + c.title + "</h3>" : "") +
          (c.text ? "<p>" + c.text + "</p>" : "") +
          (c.html || "") +
        "</div>"
      ).join("") +
    "</div>" +
    (s.footer ? '<div class="note anim">' + s.footer + "</div>" : "") +
  "</div>";
}

function buildSplit(s) {
  return '<div class="stage">' +
    kicker(s.kicker) +
    titleBlock(s.title) +
    '<div class="split">' +
      s.panels.map((p) =>
        '<div class="panel ' + (p.tone || "") + ' anim">' +
          '<span class="panel-label">' + p.label + "</span>" +
          '<span class="panel-big">' + p.big + "</span>" +
          '<span class="panel-small">' + (p.small || "") + "</span>" +
          (p.html || "") +
        "</div>"
      ).join("") +
    "</div>" +
  "</div>";
}

function buildFlow(s) {
  return '<div class="stage">' +
    kicker(s.kicker) +
    titleBlock(s.title) +
    '<div class="flow">' +
      '<div class="flow-question anim">' + s.question + "</div>" +
      '<div class="flow-arrow anim">↓</div>' +
      '<div class="branch-row">' +
        s.branches.map((b) =>
          '<div class="branch ' + b.tone + ' anim">' +
            '<span class="branch-label">' + b.label + "</span>" +
            "<b>" + b.big + "</b>" +
            "<small>" + b.small + "</small>" +
          "</div>"
        ).join("") +
      "</div>" +
    "</div>" +
  "</div>";
}

function buildExamples(s) {
  return '<div class="stage">' +
    kicker(s.kicker) +
    titleBlock(s.title) +
    '<div class="rows">' +
      s.rows.map((r) =>
        '<div class="example-row anim">' +
          '<div class="ex-main"><div class="ex-sentence">' + r.sentence + "</div>" +
          '<div class="ex-replace">' + r.replace + "</div></div>" +
          '<div class="answer-wrap"><span class="answer ' + (r.ok ? "ok" : "no") + '">' + r.answer + "</span>" +
          '<span class="answer-mark">' + (r.ok ? "✓" : "✕") + "</span></div>" +
        "</div>"
      ).join("") +
    "</div>" +
    (s.footer ? '<div class="note anim">' + s.footer + "</div>" : "") +
  "</div>";
}

function buildMistake(s) {
  return '<div class="stage">' +
    kicker(s.kicker) +
    titleBlock(s.title) +
    '<div class="mistake-grid">' +
      '<div class="mistake wrong anim"><span class="mistake-tag">Falsch</span><p class="strike">' + s.wrong + "</p></div>" +
      '<div class="mistake right anim"><span class="mistake-tag">Richtig</span><p>' + s.right + "</p></div>" +
    "</div>" +
    '<div class="note anim">' + s.note + "</div>" +
  "</div>";
}

function buildPoem(s) {
  return '<div class="stage">' +
    kicker(s.kicker) +
    titleBlock(s.title) +
    '<div class="poem-grid">' +
      '<blockquote class="poem-quote anim">' +
        s.lines.map((l) => '<span class="qline">' + l + "</span>").join("") +
      "</blockquote>" +
      '<div class="poem-side anim">' +
        '<span class="tag">' + s.tag + "</span>" +
        beats(s.pattern) +
        "<p>" + s.meta + "</p>" +
      "</div>" +
    "</div>" +
  "</div>";
}

function buildQuiz(s) {
  return '<div class="stage">' +
    kicker(s.kicker) +
    titleBlock(s.title) +
    '<div class="quiz-grid ' + (s.questions.length === 2 ? "two" : "") + '">' +
      s.questions.map((q, qi) =>
        '<div class="quiz-card anim">' +
          '<div class="qtext">' + q.q + "</div>" +
          '<div class="qopts">' +
            q.options.map((o, oi) =>
              '<div class="opt ' + (o.correct ? "correct" : "") + '">' +
                '<span class="letter">' + String.fromCharCode(65 + oi) + "</span>" +
                '<span class="opt-text">' + o.text + "</span>" +
                (o.correct ? '<span class="correct-flag" data-r="' + qi + '">Richtig</span>' : "") +
              "</div>"
            ).join("") +
          "</div>" +
        "</div>"
      ).join("") +
    "</div>" +
  "</div>";
}

function buildHero(s) {
  return '<div class="stage hero-stage">' +
    '<div class="hero-copy">' +
      kicker(s.kicker) +
      '<h1 class="display hero-title">' +
        s.lines.map((l) => '<span class="line anim">' + l + "</span>").join("") +
      "</h1>" +
      '<p class="sub anim">' + s.sub + "</p>" +
      '<div class="tagrow anim">' + s.tags.map((t) => '<span class="tag">' + t + "</span>").join("") + "</div>" +
    "</div>" +
    '<div class="hero-art anim">' + s.art + "</div>" +
  "</div>";
}

function buildOutro(s) {
  return '<div class="stage outro-stage">' +
    kicker(s.kicker) +
    '<h2 class="display outro-title"><span class="line anim">' + s.title + "</span></h2>" +
    '<p class="sub anim">' + s.sub + "</p>" +
    '<div class="chiprow anim">' + s.chips.map((c) => "<span>" + c + "</span>").join("") + "</div>" +
    '<div class="cta anim"><span>PoWiLab</span><b>→</b></div>' +
  "</div>";
}

const ART_DASS =
  '<div class="float-card fc-blue"><span>das</span><small>Artikel / Pronomen</small></div>' +
  '<div class="float-card fc-lime"><span>dass</span><small>Konjunktion</small></div>' +
  '<div class="fc-q">?</div>';

const ART_ZEIT =
  '<div class="float-card fc-blue"><span>JETZT</span><small>Präsens</small></div>' +
  '<div class="float-card fc-coral"><span>DAMALS</span><small>Präteritum</small></div>' +
  '<div class="fc-q">?</div>';

const ART_GED =
  '<div class="float-card fc-lime"><span>aabb</span><small>Reimschema</small></div>' +
  '<div class="float-card fc-blue"><span>xX</span><small>Metrum</small></div>' +
  '<div class="fc-q">♪</div>';

const VIDEOS = [
  {
    "id": "was-ist-politik",
    "no": "01",
    "label": "GRUNDLAGEN · FOLGE 01",
    "scenes": [
      {
        "audio": "s1",
        "type": "hero",
        "theme": "cream",
        "kicker": "GRUNDLAGEN · FOLGE 01",
        "lines": [
          "Politik ist kein",
          "<span class=\"hl\"><i></i><b>Zuschauersport.</b></span>"
        ],
        "sub": "Wie aus Interessen gemeinsame Regeln werden.",
        "tags": [
          "PoWiLab Lernvideo",
          "16:9"
        ],
        "art": "<div class=\"float-card fc-blue\"><span>Macht</span><small>wer entscheidet</small></div><div class=\"float-card fc-lime\"><span>Interesse</span><small>was zählt</small></div><div class=\"fc-q\">§</div>"
      },
      {
        "audio": "s2",
        "type": "cards",
        "theme": "cream",
        "kicker": "ALLTAG",
        "title": [
          "Was viele betrifft, wird politisch."
        ],
        "cards": [
          {
            "tag": "Privat",
            "title": "Was nur mich angeht",
            "text": "meine Musik, mein Zimmer, meine Freizeit"
          },
          {
            "tag": "Öffentlich",
            "title": "Was uns alle betrifft",
            "text": "Schule, Bus, Straßen, Klima"
          },
          {
            "tag": "Politik",
            "title": "Verbindliche Regeln",
            "text": "wer entscheidet – und für wen?",
            "tone": "lime"
          }
        ],
        "footer": "Privat betrifft mich. Öffentlich betrifft uns."
      },
      {
        "audio": "s3",
        "type": "cards",
        "theme": "blue",
        "kicker": "DREI SEITEN",
        "title": [
          "Politik hat viele Gesichter."
        ],
        "cards": [
          {
            "tag": "Polity",
            "title": "Die Form",
            "text": "Verfassung, Parlament, Gerichte"
          },
          {
            "tag": "Politics",
            "title": "Der Prozess",
            "text": "Macht, Mehrheiten, Kompromisse"
          },
          {
            "tag": "Policy",
            "title": "Der Inhalt",
            "text": "Mietpreis, Klimageld, Wehrdienst",
            "tone": "lime"
          }
        ],
        "footer": "Form, Prozess und Inhalt hängen zusammen."
      },
      {
        "audio": "s4",
        "type": "flow",
        "theme": "cream",
        "kicker": "INTERESSEN",
        "title": [
          "Wer setzt sich durch?"
        ],
        "question": "Mieten, Rendite, Wohnraum – drei Interessen, eine Stadt.",
        "branches": [
          {
            "label": "Mehrheit",
            "big": "entscheidet",
            "small": "aber nicht grenzenlos",
            "tone": "ok"
          },
          {
            "label": "Minderheit",
            "big": "wird geschützt",
            "small": "durch Grundrechte und Gerichte",
            "tone": "no"
          }
        ]
      },
      {
        "audio": "s5",
        "type": "split",
        "theme": "lime",
        "kicker": "MACHT & KOMPROMISS",
        "title": [
          "Zwei Seiten derselben Medaille."
        ],
        "panels": [
          {
            "label": "Macht",
            "big": "Themen setzen",
            "small": "Wer bestimmt, worüber gesprochen wird?",
            "tone": "blue"
          },
          {
            "label": "Kompromiss",
            "big": "Interessen verbinden",
            "small": "Beide geben etwas auf – die Regel trägt.",
            "tone": "white"
          }
        ]
      },
      {
        "audio": "s6",
        "type": "quiz",
        "theme": "cream",
        "kicker": "DEMOKRATIE",
        "title": [
          "Was hält die Mehrheit im Zaum?"
        ],
        "questions": [
          {
            "q": "Was begrenzt die Macht einer Mehrheit?",
            "options": [
              {
                "text": "Nichts – die Mehrheit entscheidet immer."
              },
              {
                "text": "Grundrechte, Gerichte und freie Wahlen.",
                "correct": true
              }
            ]
          },
          {
            "q": "Wann wird eine Frage politisch?",
            "options": [
              {
                "text": "Wenn sie viele Menschen betrifft und verbindlich geregelt wird.",
                "correct": true
              },
              {
                "text": "Wenn sie besonders schwierig ist."
              }
            ]
          }
        ]
      },
      {
        "audio": "s7",
        "type": "outro",
        "theme": "ink",
        "kicker": "POWILAB",
        "title": "Jetzt du.",
        "sub": "10 Themen · 60 Fragen · 6 Streitfragen.",
        "chips": [
          "Was ist Politik?",
          "Grundrechte",
          "Wahlen"
        ]
      }
    ]
  },
  {
    "id": "bundestag",
    "no": "02",
    "label": "PARLAMENT · FOLGE 02",
    "scenes": [
      {
        "audio": "s1",
        "type": "hero",
        "theme": "cream",
        "kicker": "PARLAMENT · FOLGE 02",
        "lines": [
          "Ein Parlament.",
          "<span class=\"hl\"><i></i><b>630 Sitze.</b></span>"
        ],
        "sub": "Wie der Bundestag Gesetze macht und die Regierung kontrolliert.",
        "tags": [
          "PoWiLab Lernvideo",
          "16:9"
        ],
        "art": "<div class=\"float-card fc-blue\"><span>630</span><small>Sitze</small></div><div class=\"float-card fc-lime\"><span>1</span><small>Kanzlerwahl</small></div><div class=\"fc-q\">§</div>"
      },
      {
        "audio": "s2",
        "type": "cards",
        "theme": "cream",
        "kicker": "WER SITZT DORT?",
        "title": [
          "Volksvertretung, keine Behörde."
        ],
        "cards": [
          {
            "tag": "Abgeordnete",
            "title": "Nur dem Gewissen unterworfen",
            "text": "keine Weisungen von Partei oder Fraktion"
          },
          {
            "tag": "Fraktionen",
            "title": "Gemeinsam handeln",
            "text": "Anträge, Reden, Ausschüsse"
          },
          {
            "tag": "Opposition",
            "title": "Kontrolliert",
            "text": "zeigt Alternativen auf",
            "tone": "lime"
          }
        ],
        "footer": "Eine starke Opposition ist Teil der Demokratie."
      },
      {
        "audio": "s3",
        "type": "cards",
        "theme": "blue",
        "kicker": "AUFGABEN",
        "title": [
          "Was der Bundestag tut."
        ],
        "cards": [
          {
            "tag": "Gesetzgebung",
            "title": "Regeln beschließen",
            "text": "von der Miete bis zur Verteidigung"
          },
          {
            "tag": "Kontrolle",
            "title": "Regierung prüfen",
            "text": "Anfragen, Ausschüsse, Debatten"
          },
          {
            "tag": "Haushalt",
            "title": "Geld bewilligen",
            "text": "und den Kanzler wählen",
            "tone": "lime"
          }
        ]
      },
      {
        "audio": "s4",
        "type": "flow",
        "theme": "cream",
        "kicker": "GESETZGEBUNG",
        "title": [
          "Vom Entwurf zum Gesetz."
        ],
        "question": "Wer berät – und wer stimmt am Ende zu?",
        "branches": [
          {
            "label": "Bundestag",
            "big": "beschließt",
            "small": "Ausschüsse, Debatte, Abstimmung",
            "tone": "ok"
          },
          {
            "label": "Bundesrat",
            "big": "entscheidet mit",
            "small": "Zustimmung oder Einspruch",
            "tone": "no"
          }
        ]
      },
      {
        "audio": "s5",
        "type": "split",
        "theme": "lime",
        "kicker": "ZWEI KAMMERN",
        "title": [
          "Bund und Länder."
        ],
        "panels": [
          {
            "label": "Bundestag",
            "big": "630 Sitze",
            "small": "das Volk entsendet seine Vertreter",
            "tone": "blue"
          },
          {
            "label": "Bundesrat",
            "big": "69 Stimmen",
            "small": "die 16 Länder wirken mit",
            "tone": "white"
          }
        ]
      },
      {
        "audio": "s6",
        "type": "quiz",
        "theme": "cream",
        "kicker": "CHECK",
        "title": [
          "Wer entscheidet was?"
        ],
        "questions": [
          {
            "q": "Wer wählt den Bundeskanzler?",
            "options": [
              {
                "text": "Der Bundestag.",
                "correct": true
              },
              {
                "text": "Das Volk direkt."
              },
              {
                "text": "Der Bundesrat."
              }
            ]
          },
          {
            "q": "Wer vertritt die 16 Länder?",
            "options": [
              {
                "text": "Der Bundesrat.",
                "correct": true
              },
              {
                "text": "Die Bundesregierung."
              },
              {
                "text": "Das Bundesverfassungsgericht."
              }
            ]
          }
        ]
      },
      {
        "audio": "s7",
        "type": "outro",
        "theme": "ink",
        "kicker": "POWILAB",
        "title": "Jetzt du.",
        "sub": "Bundestag, Bundesrat und der Weg eines Gesetzes.",
        "chips": [
          "Parlament",
          "Gesetz",
          "Opposition"
        ]
      }
    ]
  },
  {
    "id": "markt-und-preis",
    "no": "03",
    "label": "WIRTSCHAFT · FOLGE 03",
    "scenes": [
      {
        "audio": "s1",
        "type": "hero",
        "theme": "cream",
        "kicker": "WIRTSCHAFT · FOLGE 03",
        "lines": [
          "Der Preis ist",
          "<span class=\"hl\"><i></i><b>ein Signal.</b></span>"
        ],
        "sub": "Wie Angebot und Nachfrage den Markt bewegen.",
        "tags": [
          "PoWiLab Lernvideo",
          "16:9"
        ],
        "art": "<div class=\"float-card fc-blue\"><span>Nachfrage</span><small>was gekauft wird</small></div><div class=\"float-card fc-lime\"><span>Angebot</span><small>was es gibt</small></div><div class=\"fc-q\">€</div>"
      },
      {
        "audio": "s2",
        "type": "cards",
        "theme": "cream",
        "kicker": "ANGEBOT & NACHFRAGE",
        "title": [
          "Zwei Seiten, ein Preis."
        ],
        "cards": [
          {
            "tag": "Anbieter",
            "title": "Wollen verkaufen",
            "text": "mehr Gewinn, mehr Produktion"
          },
          {
            "tag": "Nachfrager",
            "title": "Wollen kaufen",
            "text": "möglichst günstig und gut"
          },
          {
            "tag": "Preis",
            "title": "Bringt sie zusammen",
            "text": "Knappheit wird sichtbar",
            "tone": "lime"
          }
        ],
        "footer": "Märkte koordinieren Millionen Entscheidungen."
      },
      {
        "audio": "s3",
        "type": "flow",
        "theme": "blue",
        "kicker": "PREISBILDUNG",
        "title": [
          "Was passiert bei Knappheit?"
        ],
        "question": "Die Nachfrage steigt, das Angebot bleibt gleich.",
        "branches": [
          {
            "label": "Folge",
            "big": "Preis steigt",
            "small": "mehr Produktion lohnt sich",
            "tone": "ok"
          },
          {
            "label": "Aber",
            "big": "nicht immer",
            "small": "Macht, Steuern und Erwartungen spielen mit",
            "tone": "no"
          }
        ]
      },
      {
        "audio": "s4",
        "type": "split",
        "theme": "cream",
        "kicker": "MARKT & STAAT",
        "title": [
          "Wer schützt den Wettbewerb?"
        ],
        "panels": [
          {
            "label": "Markt",
            "big": "entscheidet dezentral",
            "small": "viele Anbieter, viele Käufer",
            "tone": "blue"
          },
          {
            "label": "Staat",
            "big": "setzt Regeln",
            "small": "Kartellamt, Verbraucherschutz, Umwelt",
            "tone": "white"
          }
        ]
      },
      {
        "audio": "s5",
        "type": "cards",
        "theme": "lime",
        "kicker": "SOZIALE MARKTWIRTSCHAFT",
        "title": [
          "Freiheit plus Ausgleich."
        ],
        "cards": [
          {
            "tag": "Wettbewerb",
            "title": "Leistung soll sich lohnen",
            "text": "besser und günstiger werden"
          },
          {
            "tag": "Regeln",
            "title": "Keine Absprachen",
            "text": "Kartelle und Monopole begrenzen"
          },
          {
            "tag": "Ausgleich",
            "title": "Niemand fällt durchs Raster",
            "text": "Sozialversicherung und Unterstützung",
            "tone": "blue"
          }
        ],
        "footer": "Markt und Sozialstaat gehören zusammen."
      },
      {
        "audio": "s6",
        "type": "quiz",
        "theme": "cream",
        "kicker": "CHECK",
        "title": [
          "Markt verstehen."
        ],
        "questions": [
          {
            "q": "Was ist ein Kartell?",
            "options": [
              {
                "text": "Eine Absprache von Anbietern, den Wettbewerb zu beschränken.",
                "correct": true
              },
              {
                "text": "Ein staatliches Unternehmen."
              },
              {
                "text": "Ein Verbraucherverband."
              }
            ]
          },
          {
            "q": "Was bedeutet Marktversagen?",
            "options": [
              {
                "text": "Der Markt erzielt allein kein gesellschaftlich sinnvolles Ergebnis.",
                "correct": true
              },
              {
                "text": "Ein Unternehmen geht pleite."
              },
              {
                "text": "Die Börse fällt."
              }
            ]
          }
        ]
      },
      {
        "audio": "s7",
        "type": "outro",
        "theme": "ink",
        "kicker": "POWILAB",
        "title": "Jetzt du.",
        "sub": "Märkte, Preise und soziale Marktwirtschaft trainieren.",
        "chips": [
          "Angebot",
          "Nachfrage",
          "Wettbewerb"
        ]
      }
    ]
  },
  {
    "id": "europa",
    "no": "04",
    "label": "EUROPA · FOLGE 04",
    "scenes": [
      {
        "audio": "s1",
        "type": "hero",
        "theme": "cream",
        "kicker": "EUROPA · FOLGE 04",
        "lines": [
          "27 Staaten.",
          "<span class=\"hl\"><i></i><b>Ein Markt.</b></span>"
        ],
        "sub": "Was die EU entscheidet – und warum es dich betrifft.",
        "tags": [
          "PoWiLab Lernvideo",
          "16:9"
        ],
        "art": "<div class=\"float-card fc-blue\"><span>27</span><small>Staaten</small></div><div class=\"float-card fc-lime\"><span>4</span><small>Freiheiten</small></div><div class=\"fc-q\">★</div>"
      },
      {
        "audio": "s2",
        "type": "cards",
        "theme": "cream",
        "kicker": "EUROPA IM ALLTAG",
        "title": [
          "Näher, als du denkst."
        ],
        "cards": [
          {
            "tag": "Euro",
            "title": "Bezahlen ohne Wechsel",
            "text": "in den meisten Mitgliedstaaten"
          },
          {
            "tag": "Standards",
            "title": "Ein Ladekabel",
            "text": "gleiche Regeln für alle Hersteller"
          },
          {
            "tag": "Schutz",
            "title": "Fluggastrechte",
            "text": "Entschädigung bei Verspätung",
            "tone": "lime"
          }
        ],
        "footer": "Europäische Regeln prägen den Alltag."
      },
      {
        "audio": "s3",
        "type": "cards",
        "theme": "blue",
        "kicker": "WER ENTSCHEIDET?",
        "title": [
          "Drei Institutionen, ein Verfahren."
        ],
        "cards": [
          {
            "tag": "Kommission",
            "title": "Schlägt vor",
            "text": "und überwacht die Einhaltung"
          },
          {
            "tag": "Parlament",
            "title": "Wird direkt gewählt",
            "text": "entscheidet mit über Gesetze"
          },
          {
            "tag": "Rat der EU",
            "title": "Die Fachminister",
            "text": "entscheiden mit – Land für Land",
            "tone": "lime"
          }
        ]
      },
      {
        "audio": "s4",
        "type": "flow",
        "theme": "cream",
        "kicker": "VOM VORSCHLAG ZUM GESETZ",
        "title": [
          "Wie EU-Recht entsteht."
        ],
        "question": "Wer schlägt vor – und wer entscheidet?",
        "branches": [
          {
            "label": "Kommission",
            "big": "schlägt vor",
            "small": "ein Entwurf für alle 27",
            "tone": "ok"
          },
          {
            "label": "Parlament & Rat",
            "big": "entscheiden",
            "small": "gemeinsam über den Text",
            "tone": "no"
          }
        ]
      },
      {
        "audio": "s5",
        "type": "split",
        "theme": "lime",
        "kicker": "BINNENMARKT",
        "title": [
          "Vier Freiheiten, viele Debatten."
        ],
        "panels": [
          {
            "label": "Chance",
            "big": "Waren, Menschen, Kapital",
            "small": "großer Markt, mehr Auswahl",
            "tone": "blue"
          },
          {
            "label": "Streit",
            "big": "Löhne, Standards, Macht",
            "small": "Wie viel Brüssel verträgt Europa?",
            "tone": "white"
          }
        ]
      },
      {
        "audio": "s6",
        "type": "quiz",
        "theme": "cream",
        "kicker": "CHECK",
        "title": [
          "EU verstehen."
        ],
        "questions": [
          {
            "q": "Wer wählt das Europäische Parlament?",
            "options": [
              {
                "text": "Die Bürgerinnen und Bürger der Mitgliedstaaten direkt.",
                "correct": true
              },
              {
                "text": "Die nationalen Parlamente."
              },
              {
                "text": "Die Europäische Kommission."
              }
            ]
          },
          {
            "q": "Was sind die vier Freiheiten des Binnenmarkts?",
            "options": [
              {
                "text": "Waren, Personen, Dienstleistungen und Kapital.",
                "correct": true
              },
              {
                "text": "Reisen, Wohnen, Arbeiten und Studieren."
              },
              {
                "text": "Handel, Zoll, Steuern und Wahlen."
              }
            ]
          }
        ]
      },
      {
        "audio": "s7",
        "type": "outro",
        "theme": "ink",
        "kicker": "POWILAB",
        "title": "Jetzt du.",
        "sub": "Institutionen, Binnenmarkt und Streitfragen zur EU.",
        "chips": [
          "Brüssel",
          "Binnenmarkt",
          "Euro"
        ]
      }
    ]
  }
];

const CSS = `
@font-face{font-family:"Space Grotesk";src:url("assets/fonts/space-grotesk-600.woff2") format("woff2");font-weight:600;font-style:normal;font-display:swap}
@font-face{font-family:"Space Grotesk";src:url("assets/fonts/space-grotesk-700.woff2") format("woff2");font-weight:700;font-style:normal;font-display:swap}
@font-face{font-family:"Inter";src:url("assets/fonts/inter-400.woff2") format("woff2");font-weight:400;font-style:normal;font-display:swap}
@font-face{font-family:"Inter";src:url("assets/fonts/inter-600.woff2") format("woff2");font-weight:600;font-style:normal;font-display:swap}
@font-face{font-family:"Inter";src:url("assets/fonts/inter-700.woff2") format("woff2");font-weight:700;font-style:normal;font-display:swap}
@font-face{font-family:"Inter";src:url("assets/fonts/inter-800.woff2") format("woff2");font-weight:800;font-style:normal;font-display:swap}
@font-face{font-family:"Instrument Serif";src:url("assets/fonts/instrument-serif-400.woff2") format("woff2");font-weight:400;font-style:normal;font-display:swap}

:root{
  --cream:#eef2f6;--ink:#141a2b;--muted:#687386;--line:#d5dde8;
  --blue:#1d4e89;--blue-dark:#163e6d;--blue-soft:#e4edf7;
  --lime:#f2c14e;--coral:#b0442f;--coral-soft:#f8e9e0;
  --green:#2f6b4f;--green-soft:#e3efe8;--white:#fff;
}
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1280px;height:720px;overflow:hidden;background:var(--cream);color:var(--ink);font-family:"Inter",sans-serif;-webkit-font-smoothing:antialiased}
#root{position:relative;width:100%;height:100%;overflow:hidden}
.bg-dots{position:absolute;inset:0;background-image:radial-gradient(rgba(17,18,11,.12) 1px,transparent 1px);background-size:24px 24px;opacity:.55;z-index:0}
.glow{position:absolute;border-radius:50%;z-index:0;pointer-events:none}
.glow-a{width:430px;height:430px;right:-110px;top:90px;background:var(--lime);opacity:.24}
.glow-b{width:360px;height:360px;left:-120px;bottom:-90px;background:var(--coral);opacity:.14}

.scene{position:absolute;inset:0;overflow:hidden;z-index:1}
.theme-cream{background:transparent;color:var(--ink)}
.theme-blue{background:var(--blue);color:#fff}
.theme-ink{background:var(--ink);color:#fff}
.theme-lime{background:var(--lime);color:var(--ink)}
.theme-coral{background:var(--coral);color:#fff}

.stage{position:absolute;left:64px;right:64px;top:96px;bottom:58px;display:flex;flex-direction:column;justify-content:center;z-index:2}
.scene-index{position:absolute;top:0;right:0;font-size:10px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;opacity:.45}

.display{font-family:"Space Grotesk",sans-serif;font-weight:700;letter-spacing:-.055em;line-height:.95}
.hero-stage{flex-direction:row;align-items:center;justify-content:space-between;gap:26px}
.hero-copy{width:60%}
.hero-title{font-size:86px;margin:16px 0 18px}
.title{font-size:54px;margin:14px 0 20px}
.line{display:block}
.hl{position:relative;display:inline-block;padding:0 .1em;color:var(--ink)}
.hl i{position:absolute;inset:0;background:var(--lime);border-radius:14px;transform-origin:left center;z-index:0}
.hl b{position:relative;z-index:1;font-weight:inherit}
.mark{background:var(--lime);color:var(--ink);border-radius:6px;padding:0 .08em}

.kicker{display:inline-flex;align-items:center;gap:8px;width:max-content;padding:6px 11px;border-radius:999px;background:#fff;border:1px solid var(--line);font-size:10px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:var(--muted)}
.kicker::before{content:"";width:6px;height:6px;border-radius:50%;background:var(--blue);flex-shrink:0}
.theme-blue .kicker,.theme-ink .kicker,.theme-coral .kicker{background:rgba(255,255,255,.12);border-color:rgba(255,255,255,.24);color:#fff}
.theme-blue .kicker::before,.theme-ink .kicker::before{background:var(--lime)}
.theme-lime .kicker{background:#fff;border-color:rgba(17,18,11,.12);color:var(--ink)}

.sub{max-width:700px;font-size:22px;line-height:1.45;color:var(--muted)}
.theme-blue .sub,.theme-ink .sub,.theme-coral .sub{color:rgba(255,255,255,.74)}
.theme-lime .sub{color:#4c5128}

.tagrow{display:flex;gap:7px;margin-top:22px}
.tag{display:inline-block;padding:5px 10px;border-radius:999px;border:1px solid var(--line);background:#fff;font-size:10px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--muted)}
.theme-blue .tag,.theme-ink .tag,.theme-coral .tag{background:rgba(255,255,255,.1);border-color:rgba(255,255,255,.22);color:#fff}

.hero-art{position:relative;width:36%;height:430px}
.float-card{position:absolute;width:218px;padding:20px 20px 18px;border-radius:18px;box-shadow:0 22px 44px -24px rgba(17,18,11,.35)}
.float-card span{display:block;font-family:"Space Grotesk",sans-serif;font-size:38px;font-weight:700;letter-spacing:-.04em;line-height:1}
.float-card small{display:block;margin-top:7px;font-size:10px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;opacity:.72}
.fc-blue{left:4px;top:26px;background:var(--blue);color:#fff;rotate:-6deg}
.fc-lime{right:0;bottom:38px;background:var(--lime);color:var(--ink);rotate:4deg}
.fc-coral{right:0;bottom:38px;background:var(--coral);color:#fff;rotate:4deg}
.fc-q{position:absolute;left:48%;top:48%;width:86px;height:86px;display:grid;place-items:center;border-radius:50%;background:var(--ink);color:var(--lime);font-family:"Space Grotesk",sans-serif;font-size:42px;font-weight:700;transform:translate(-50%,-50%);box-shadow:0 20px 40px -20px rgba(17,18,11,.5)}

.grid{display:grid;gap:14px}
.cols-3{grid-template-columns:repeat(3,1fr)}
.cols-4{grid-template-columns:repeat(2,1fr)}
.cols-2{grid-template-columns:repeat(2,1fr)}
.card{display:flex;flex-direction:column;gap:6px;min-height:150px;padding:20px;border-radius:18px;border:1px solid var(--line);background:#fff;color:var(--ink);box-shadow:0 1px 2px rgba(17,18,11,.03)}
.card-tag{font-size:9px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:var(--blue)}
.card h3{font-family:"Space Grotesk",sans-serif;font-size:24px;font-weight:700;letter-spacing:-.025em;line-height:1.12}
.card p{font-size:14.5px;line-height:1.45;color:var(--muted)}
.card.lime{background:var(--lime);border-color:transparent;color:var(--ink)}
.card.lime p,.card.lime .card-tag{color:#4c5128}
.card.blue{background:var(--blue);border-color:transparent;color:#fff}
.card.blue p,.card.blue .card-tag{color:#ccd4ff}
.card.coral{background:var(--coral);border-color:transparent;color:#fff}
.card.coral p,.card.coral .card-tag{color:#ffe0d8}
.cols-4 .card{min-height:126px;padding:17px}
.cols-4 .card h3{font-size:21px}

.letters{display:flex;gap:5px;margin-top:auto}
.letters span{display:grid;place-items:center;width:28px;height:28px;border-radius:7px;background:var(--blue-soft);color:var(--blue);font-family:"Space Grotesk",sans-serif;font-size:13px;font-weight:700}

.note{width:max-content;max-width:100%;margin-top:14px;padding:9px 13px;border-radius:11px;background:var(--lime);color:var(--ink);font-size:14px;font-weight:600}
.theme-blue .note,.theme-ink .note{background:rgba(255,255,255,.12);color:#fff}

.split{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.panel{display:flex;flex-direction:column;justify-content:space-between;gap:8px;min-height:230px;padding:24px;border-radius:20px;border:1px solid var(--line);background:#fff;color:var(--ink)}
.panel-label{font-size:10px;font-weight:800;letter-spacing:.13em;text-transform:uppercase;color:var(--muted)}
.panel-big{font-family:"Space Grotesk",sans-serif;font-size:44px;font-weight:700;letter-spacing:-.045em;line-height:1}
.panel-small{font-size:16px;line-height:1.45;color:var(--muted)}
.panel.blue{background:var(--blue);border-color:transparent;color:#fff}
.panel.blue .panel-label,.panel.blue .panel-small{color:#ccd4ff}
.panel.lime{background:var(--lime);border-color:transparent;color:var(--ink)}
.panel.lime .panel-label,.panel.lime .panel-small{color:#4c5128}
.panel.coral{background:var(--coral);border-color:transparent;color:#fff}
.panel.coral .panel-label,.panel.coral .panel-small{color:#ffe0d8}
.panel.white{background:#fff;color:var(--ink)}.panel.white .panel-label,.panel.white .panel-small{color:var(--muted)}
.pillrow{display:flex;flex-wrap:wrap;gap:5px;margin-top:8px}
.pillrow span{padding:4px 8px;border-radius:999px;background:rgba(255,255,255,.18);font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.04em}
.panel.white .pillrow span{background:var(--surface-2,#f7f6f0);color:var(--ink)}

.flow-question{padding:16px 22px;border-radius:16px;border:1px solid var(--line);background:#fff;font-family:"Space Grotesk",sans-serif;font-size:27px;font-weight:700;text-align:center;letter-spacing:-.02em}
.flow-arrow{margin:6px 0;text-align:center;font-size:22px;color:var(--muted)}
.branch-row{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.branch{display:flex;flex-direction:column;gap:3px;min-height:160px;padding:20px 22px;border-radius:20px;border:1px solid var(--line);background:#fff}
.branch-label{font-size:10px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;opacity:.62}
.branch b{font-family:"Space Grotesk",sans-serif;font-size:34px;font-weight:700;letter-spacing:-.03em}
.branch small{font-size:13px;opacity:.74}
.branch.ok{background:var(--lime);border-color:transparent;color:var(--ink)}
.branch.no{background:var(--ink);border-color:transparent;color:#fff}
.branch.no b{color:var(--lime)}

.rows{display:flex;flex-direction:column;gap:10px}
.example-row{display:flex;align-items:center;gap:18px;padding:16px 20px;border-radius:16px;border:1px solid var(--line);background:#fff}
.ex-main{flex:1}
.ex-sentence{font-family:"Space Grotesk",sans-serif;font-size:26px;font-weight:600;letter-spacing:-.025em}
.ex-replace{margin-top:2px;font-size:15px;color:var(--muted)}
.answer-wrap{display:flex;align-items:center;gap:7px}
.answer{padding:8px 13px;border-radius:999px;font-weight:800;font-size:19px}
.answer.ok{background:var(--lime);color:var(--ink)}
.answer.no{background:var(--coral-soft);color:#b32c15}
.answer-mark{font-size:17px;font-weight:800;color:var(--green)}

.mistake-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.mistake{display:flex;flex-direction:column;gap:9px;min-height:150px;padding:20px;border-radius:18px;border:1px solid var(--line);background:#fff}
.mistake.wrong{background:var(--coral-soft);border-color:rgba(255,91,61,.3)}
.mistake.right{background:var(--green-soft);border-color:rgba(22,128,60,.25)}
.mistake-tag{font-size:9px;font-weight:800;letter-spacing:.13em;text-transform:uppercase;color:var(--coral)}
.mistake.right .mistake-tag{color:var(--green)}
.mistake p{font-family:"Space Grotesk",sans-serif;font-size:27px;font-weight:600;line-height:1.28}
.strike{text-decoration:line-through;text-decoration-color:var(--coral);text-decoration-thickness:3px;color:#7f1d1d}

.poem-grid{display:grid;grid-template-columns:1.35fr .65fr;gap:30px;align-items:center}
.poem-quote{font-family:"Instrument Serif",serif;font-size:43px;line-height:1.32;font-style:normal}
.qline{display:block}
.poem-side{display:flex;flex-direction:column;align-items:flex-start;gap:13px}
.poem-side p{font-size:14px;line-height:1.5;color:rgba(255,255,255,.72)}
.pattern{display:flex;gap:5px}
.beat{width:20px;height:20px;border-radius:6px;border:1px solid var(--line);background:#fff}
.beat.on{background:var(--blue);border-color:var(--blue)}
.theme-ink .beat{border-color:rgba(255,255,255,.35);background:transparent}
.theme-ink .beat.on{background:var(--lime);border-color:var(--lime)}
.theme-ink .tag{background:rgba(255,255,255,.12);border-color:rgba(255,255,255,.24);color:#fff}
.stress{color:var(--coral);border-bottom:3px solid var(--coral)}
.theme-ink .stress{color:var(--lime);border-bottom-color:var(--lime)}

.quiz-grid{display:grid;grid-template-columns:1fr;gap:12px}
.quiz-grid.two{grid-template-columns:1fr 1fr}
.quiz-card{padding:18px;border-radius:18px;border:1px solid var(--line);background:#fff}
.qtext{margin-bottom:11px;font-family:"Space Grotesk",sans-serif;font-size:23px;font-weight:600;line-height:1.28;letter-spacing:-.02em}
.qopts{display:flex;flex-direction:column;gap:7px}
.opt{position:relative;display:flex;align-items:center;gap:8px;padding:9px 11px;border-radius:11px;border:1px solid var(--line);background:#f7f6f0;font-size:15px;font-weight:600}
.letter{display:grid;place-items:center;width:20px;height:20px;flex-shrink:0;border-radius:5px;border:1px solid var(--line);background:#fff;font-size:9px;font-weight:800;color:var(--muted)}
.opt.correct{padding-right:78px;border-color:var(--blue);background:var(--blue-soft)}
.opt.correct .letter{background:var(--blue);border-color:var(--blue);color:#fff}
.correct-flag{position:absolute;right:8px;bottom:6px;padding:2px 6px;border-radius:999px;background:var(--lime);color:var(--ink);font-size:7px;font-weight:800;letter-spacing:.07em;text-transform:uppercase;opacity:0}

.outro-stage{justify-content:center}
.outro-title{font-size:106px;line-height:.9;margin:14px 0 16px;color:#fff}
.chiprow{display:flex;gap:7px;margin-top:18px}
.chiprow span{padding:6px 10px;border-radius:999px;border:1px solid rgba(255,255,255,.22);font-size:9px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:#d6cfc0}
.cta{display:inline-flex;align-items:center;gap:10px;width:max-content;margin-top:22px;padding:11px 17px;border-radius:13px;background:var(--lime);color:var(--ink);font-family:"Space Grotesk",sans-serif;font-size:22px;font-weight:700}
.cta b{display:grid;place-items:center;width:24px;height:24px;border-radius:50%;background:var(--ink);color:var(--lime);font-size:12px;font-weight:700}

.hud{position:absolute;inset:0;z-index:40;pointer-events:none}
.hud-brand{position:absolute;left:32px;top:22px;display:flex;align-items:center;gap:8px;padding:6px 12px 6px 6px;border-radius:999px;background:rgba(255,255,255,.95);color:var(--ink);font-family:"Space Grotesk",sans-serif;font-size:14px;font-weight:700;box-shadow:0 10px 24px -18px rgba(17,18,11,.4)}
.hud-brand .mark{display:grid;place-items:center;width:26px;height:26px;border-radius:8px;background:var(--blue);color:#fff;font-family:"Instrument Serif",Georgia,serif;font-size:17px;line-height:1}
.hud-label{position:absolute;right:32px;top:22px;padding:7px 12px;border-radius:999px;background:rgba(255,255,255,.95);color:var(--muted);font-size:9px;font-weight:800;letter-spacing:.1em;text-transform:uppercase}
.progress{position:absolute;left:0;right:0;bottom:0;height:6px;background:#fff;border-top:1px solid rgba(17,18,11,.12)}
.progress i{display:block;height:100%;width:100%;background:var(--blue)}
`;

function buildHtml(video) {
  let cursor = 0;
  const scenes = [];
  const audioEls = [];

  video.scenes.forEach((scene, index) => {
    const audio = durOf(video.id, scene.audio);
    const dur = audio + 1.0;
    const start = cursor;
    const id = "s" + (index + 1);
    const reveals = [];

    if (scene.type === "quiz") {
      scene.questions.forEach((_, qi) => {
        reveals.push(start + Math.min(dur - 2.0, audio * (0.4 + qi * 0.2)));
      });
    }

    scenes.push({ id: id, start: start, dur: dur, reveals: reveals, scene: scene });
    audioEls.push(
      '<audio id="vo-' + id + '" src="assets/audio/' + scene.audio + '.mp3" data-start="' +
      (start + 0.3).toFixed(2) + '" data-duration="' + audio.toFixed(3) + '" data-volume="1" data-track-index="20"></audio>'
    );

    cursor += dur;
  });

  const total = Math.max(1, cursor + 0.4);
  const totalLabel = "LERNVIDEO · FOLGE " + video.no + " / 04 · 16:9";
  const scenesHtml = scenes.map((entry, index) => {
    const s = entry.scene;
    let body;
    switch (s.type) {
      case "hero": body = buildHero(s); break;
      case "cards": body = buildCards(s); break;
      case "split": body = buildSplit(s); break;
      case "flow": body = buildFlow(s); break;
      case "examples": body = buildExamples(s); break;
      case "mistake": body = buildMistake(s); break;
      case "poem": body = buildPoem(s); break;
      case "quiz": body = buildQuiz(s); break;
      case "outro": body = buildOutro(s); break;
      default: body = "";
    }
    return '<section class="scene clip theme-' + (s.theme || "cream") + '" id="' + entry.id + '" data-start="' +
      entry.start.toFixed(2) + '" data-duration="' + entry.dur.toFixed(2) + '" data-track-index="0">' +
      '<div class="scene-index">' + String(index + 1).padStart(2, "0") + " / " + String(scenes.length).padStart(2, "0") + "</div>" +
      body +
      "</section>";
  }).join("");

  const timelineScenes = scenes.map((entry) => ({
    id: entry.id,
    start: entry.start,
    dur: entry.dur,
    reveals: entry.reveals
  }));

  return `<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=1280, height=720">
<title>PoWiLab – ${video.label}</title>
<script src="assets/gsap.min.js"></script>
<style>${CSS}</style>
</head>
<body>
<div id="root" data-composition-id="main" data-start="0" data-width="1280" data-height="720" data-duration="${total.toFixed(2)}">
  <div class="bg-dots"></div>
  <div class="glow glow-a"></div>
  <div class="glow glow-b"></div>
  ${scenesHtml}
  ${audioEls.join("\n  ")}
  <div class="hud">
    <div class="hud-brand"><span class="mark">Pw</span><span>PoWiLab</span></div>
    <div class="hud-label">${totalLabel}</div>
    <div class="progress"><i id="progressFill"></i></div>
  </div>
</div>
<script>
(function () {
  var TOTAL = ${total.toFixed(2)};
  var SCENES = ${JSON.stringify(timelineScenes)};
  var tl = gsap.timeline({ paused: true });

  tl.fromTo("#progressFill", { scaleX: 0 }, { scaleX: 1, duration: TOTAL, ease: "none" }, 0);
  tl.to(".glow-a", { x: 54, y: -26, duration: TOTAL, ease: "none" }, 0);
  tl.to(".glow-b", { x: -38, y: 26, duration: TOTAL, ease: "none" }, 0);

  SCENES.forEach(function (s) {
    var root = "#" + s.id;
    tl.fromTo(root + " .anim", { y: 32, opacity: 0 }, {
      y: 0, opacity: 1, duration: 0.7, stagger: 0.08, ease: "power3.out"
    }, s.start + 0.22);
    tl.fromTo(root + " .hl i", { scaleX: 0 }, {
      scaleX: 1, duration: 0.7, ease: "power3.out", transformOrigin: "left center"
    }, s.start + 0.5);
    if (s.reveals && s.reveals.length) {
      s.reveals.forEach(function (at, i) {
        var sel = root + ' .correct-flag[data-r="' + i + '"]';
        if (document.querySelector(sel)) {
          tl.fromTo(sel, { opacity: 0, scale: 0.8 }, {
            opacity: 1, scale: 1, duration: 0.45, ease: "back.out(2)"
          }, at);
        }
      });
    }
  });

  window.__timelines["main"] = tl;
  tl.seek(0);
})();
</script>
</body>
</html>`;
}

for (const video of VIDEOS) {
  const dir = path.resolve(root, "video-build", video.id);
  fs.writeFileSync(path.join(dir, "index.html"), buildHtml(video), "utf8");
  console.log("generated", video.id);
}

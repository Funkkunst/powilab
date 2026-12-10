/* =========================================================
   PoWiLab – Inhalte für Klasse 9 (G9)
   Felder: Demokratie · Mitbestimmung · Wirtschaft · Welt
   Alle Texte sind für den Unterricht aufbereitet.
   ========================================================= */

window.POWI = {

  meta: {
    title: "PoWiLab",
    grade: "Klasse 9 · G9",
    tagline: "Mitreden. Mitgestalten. Mitrechnen.",
    version: "1.0"
  },

  eras: {
    demokratie: {
      name: "Demokratie",
      span: "Politik · Recht · Grundrechte",
      color: "#1d4e89",
      soft: "#e4edf7",
      desc: "Wer darf entscheiden – und wo endet Macht? Politik, Grundrechte und der Rechtsstaat."
    },
    mitbestimmung: {
      name: "Mitbestimmung",
      span: "Wahlen · Parlament · Medien",
      color: "#9a5b2d",
      soft: "#f6e9dd",
      desc: "Wie aus Stimmen Mehrheiten werden – und wie Öffentlichkeit Politik macht."
    },
    wirtschaft: {
      name: "Wirtschaft",
      span: "Markt · Arbeit · Sozialstaat",
      color: "#2f6b4f",
      soft: "#e3efe8",
      desc: "Wie Märkte funktionieren, warum Preise steigen und wer den Ausgleich zahlt."
    },
    welt: {
      name: "Welt",
      span: "Europa · Handel · Klima",
      color: "#6a4b8c",
      soft: "#ece6f5",
      desc: "Was Brüssel entscheidet, wie Globalisierung wirkt und warum Klimapolitik Streit auslöst."
    }
  },

  topics: [

    /* =====================================================
       1. WAS IST POLITIK?
       ===================================================== */
    {
      id: "was-ist-politik",
      title: "Was ist Politik?",
      short: "Warum streiten Menschen über Regeln – und wie werden aus vielen Meinungen gemeinsame Entscheidungen?",
      era: "demokratie",
      years: "Grundbegriff",
      icon: "compass",
      level: 1,
      minutes: 25,
      intro: "Politik klingt nach Berlin, Brüssel und langen Reden. Sie beginnt aber viel früher: bei der Frage, wer im Klassenraum das Fenster schließen darf, wie der Bus fährt und warum es überhaupt Schulen gibt. Überall dort, wo Menschen verbindlich regeln, wie sie zusammenleben, ist Politik im Spiel.",
      goals: [
        "Politik als Regelung öffentlicher Angelegenheiten erklären",
        "die drei Seiten von Politik unterscheiden: Form, Prozess und Inhalt",
        "Interessen, Macht und Kompromiss in einer Debatte erkennen",
        "eine politische Frage von einer rein privaten unterscheiden"
      ],
      sections: [
        {
          h: "Politik beginnt im Alltag",
          p: [
            "Ob eine Straße gebaut wird, wie viel Unterricht ausfällt oder ob das Schwimmbad im Sommer öffnet – das sind politische Entscheidungen. Sie betreffen nicht nur eine Person, sondern viele. Genau darum geht es in der Politik: um die verbindlichen Regeln des Zusammenlebens und um die Güter, die allen gehören oder allen zugutekommen sollen.",
            "Der Begriff kommt vom griechischen Wort für Stadt (polis). Politik meint also ursprünglich die Sorge um die gemeinsame Sache – die res publica. Privat ist dagegen, was nur mich betrifft. Die Grenze ist allerdings umstritten: Ist ein Tempolimit Privatsache der Autofahrer oder eine öffentliche Frage von Sicherheit und Klima?"
          ],
          term: { t: "Politik", d: "Die Gesamtheit der Entscheidungen und Handlungen, mit denen Menschen das Zusammenleben in einer Gemeinschaft verbindlich regeln – von der Gemeinde bis zur Europäischen Union." }
        },
        {
          h: "Drei Seiten der Politik",
          p: [
            "Fachleute unterscheiden drei Dimensionen. Die Form (polity) meint das institutionelle Gerüst: Verfassung, Parlament, Regierung, Gerichte. Der Prozess (politics) meint das Ringen um Macht und Mehrheiten: Wer setzt sich durch, mit welchen Argumenten und Bündnissen? Der Inhalt (policy) meint die konkrete Sachfrage: Mietpreisbremse, Klimageld oder Wehrdienst.",
            "Diese Seiten hängen zusammen. Eine gute Sachidee nützt wenig, wenn niemand sie ins Parlament bringt. Und eine starke Mehrheit schafft noch keine gute Lösung. Wer Politik verstehen will, muss deshalb nicht nur auf Entscheidungen schauen, sondern auch darauf, wer sie vorbereitet, wer davon profitiert und wer dagegen Widerstand leistet."
          ],
          list: [
            "Polity – die Formen und Institutionen",
            "Politics – der Prozess und die Macht",
            "Policy – die Inhalte und Lösungen"
          ]
        },
        {
          h: "Interessen, Macht und Agenda",
          p: [
            "Menschen haben unterschiedliche Interessen. Eine Familie mit niedrigem Einkommen braucht bezahlbare Mieten, ein Vermieter möchte Rendite, eine Stadt will Wohnraum schaffen, Anwohner fürchten Lärm. Politik muss diese Interessen sichtbar machen und miteinander vereinbaren – oder entscheiden, wessen Interesse sich durchsetzt.",
            "Wer bestimmt, worüber überhaupt gesprochen wird? Diese Macht, Themen auf die Tagesordnung zu setzen, nennt man Agenda-Setting. Lobbygruppen, Parteien, Medien und soziale Bewegungen konkurrieren darum. Dabei ist nicht jede Stimme gleich laut: Geld, Organisationsgrad und Zugang zu Entscheidern verteilen die Chancen ungleich."
          ],
          term: { t: "Macht", d: "Die Fähigkeit, andere zu etwas zu bewegen oder Entscheidungen und Themen durchzusetzen – auch gegen Widerstand. Macht kann offen, verdeckt oder strukturell sein." }
        },
        {
          h: "Kompromiss statt Sieg",
          p: [
            "In einer Demokratie gehört zum Streit die Suche nach einer Mehrheit. Mehrheiten entscheiden – aber sie dürfen Minderheiten nicht einfach überrennen. Grundrechte, Gerichte und freie Wahlen begrenzen, was eine Mehrheit tun darf. Das unterscheidet eine Demokratie von einer bloßen Herrschaft der Zahl.",
            "Kompromisse gelten oft als Verrat an der eigenen Position. Dabei sind sie das Ergebnis eines ernsthaften Abwägens: Beide Seiten geben etwas auf, damit eine gemeinsame Regel entsteht. Ein guter Kompromiss ist nicht der kleinste gemeinsame Nenner, sondern eine Lösung, die nachvollziehbar begründet ist und korrigiert werden kann."
          ],
          quote: {
            t: "Der Mensch ist von Natur aus ein politisches Lebewesen.",
            s: "Aristoteles, Politik I, 2 (übersetzt)"
          }
        }
      ],
      merksatz: "Politik ist die Kunst, aus vielen Interessen verbindliche Regeln zu machen – mit Mehrheiten, Grundrechten und der Möglichkeit, Entscheidungen wieder zu ändern.",
      source: {
        t: "Aristoteles: Der Mensch als politisches Wesen",
        text: "Daraus ist nun offenkundig, dass der Staat zu den Dingen gehört, die von Natur aus sind, und dass der Mensch von Natur aus ein politisches Lebewesen ist. Wer von Natur aus und nicht durch Zufall außerhalb des Staates lebt, ist entweder schlecht oder stärker als ein Mensch. Wer nicht an der Gemeinschaft teilhaben kann oder sie nicht braucht, gehört nicht zum Staat.",
        cite: "Aristoteles, Politik I, 2 (übersetzt und gekürzt)",
        q: "Warum gilt der Mensch bei Aristoteles als politisches Wesen – und was folgt daraus für das Zusammenleben?",
        a: "Aristoteles meint, dass Menschen ihre Fähigkeiten nur in einer Gemeinschaft verwirklichen können: Sprache, Vernunft und Gerechtigkeit brauchen andere. Wer ganz ohne Gemeinschaft lebt, ist für ihn entweder ein Tier oder ein Gott – kein vollständiger Mensch. Daraus folgt, dass politische Teilhabe kein Luxus ist, sondern zum guten Leben gehört."
      },
      quiz: [
        {
          q: "Was macht eine Frage zu einer politischen Frage?",
          options: ["Sie ist besonders schwierig und wird im Fernsehen diskutiert.", "Sie betrifft das verbindliche Zusammenleben mehrerer Menschen.", "Sie lässt sich nur von der Regierung beantworten.", "Sie hat immer mit Geld zu tun."],
          a: 1,
          e: "Politisch ist eine Frage, wenn sie öffentlich verbindlich geregelt werden soll – also viele betrifft und nicht jede Person für sich entscheiden kann."
        },
        {
          q: "Was bezeichnet der Begriff „politics“ im Dreiklang von polity, politics und policy?",
          options: ["Die Verfassung und die Institutionen eines Staates.", "Den Prozess des Ringens um Macht, Mehrheiten und Einfluss.", "Die konkrete Sachlösung, etwa ein Gesetz zum Mindestlohn.", "Die Parteienfinanzierung."],
          a: 1,
          e: "Politics meint den politischen Prozess: Wer verhandelt, wer bildet Bündnisse, wer setzt sich mit welchen Mitteln durch?"
        },
        {
          q: "Was ist mit Agenda-Setting gemeint?",
          options: ["Das Führen eines Terminkalenders im Kanzleramt.", "Die Macht, Themen auf die politische Tagesordnung zu setzen.", "Das Auszählen von Stimmen bei einer Wahl.", "Die Veröffentlichung von Gesetzestexten."],
          a: 1,
          e: "Agenda-Setting beschreibt, wer bestimmt, worüber öffentlich und politisch gesprochen wird. Wer Themen setzt, prägt die Debatte, bevor Entscheidungen fallen."
        },
        {
          q: "Warum braucht eine Demokratie mehr als die Herrschaft der Mehrheit?",
          options: ["Weil Mehrheiten oft falsch rechnen.", "Weil Minderheiten durch Grundrechte und Gerichte geschützt werden müssen.", "Weil nur Experten richtige Entscheidungen treffen können.", "Weil Mehrheiten in der Regel zu langsam sind."],
          a: 1,
          e: "Mehrheitsentscheidungen können Minderheiten benachteiligen. Grundrechte, unabhängige Gerichte und freie Wahlen begrenzen die Macht der Mehrheit und schützen die Opposition."
        },
        {
          q: "Welche Aussage über Kompromisse ist am treffendsten?",
          options: ["Ein Kompromiss ist immer ein Zeichen von Schwäche.", "Ein Kompromiss ist eine begründete Lösung, bei der beide Seiten etwas aufgeben.", "Ein Kompromiss bedeutet, dass beide Seiten dasselbe wollen.", "Ein Kompromiss ersetzt die Abstimmung im Parlament."],
          a: 1,
          e: "Kompromisse sind kein Nullsummenspiel. Sie entstehen, wenn unterschiedliche Interessen so verbunden werden, dass eine tragfähige und begründbare Regel entsteht."
        },
        {
          q: "Was unterscheidet strukturelle Macht von offener Macht?",
          options: ["Strukturelle Macht wird nur von Polizisten ausgeübt.", "Strukturelle Macht liegt in Regeln und Verhältnissen, die bestimmte Gruppen systematisch bevorteilen.", "Offene Macht ist immer illegitim.", "Es gibt keinen Unterschied."],
          a: 1,
          e: "Strukturelle Macht wirkt nicht durch offenen Befehl, sondern durch Regeln, Zugänge und Selbstverständlichkeiten, die manche besser stellt als andere."
        }
      ]
    },

    /* =====================================================
       2. GRUNDRECHTE
       ===================================================== */
    {
      id: "grundrechte",
      title: "Grundrechte und Menschenwürde",
      short: "Welche Rechte hat jede Person – und was darf der Staat nie tun?",
      era: "demokratie",
      years: "Art. 1–19 GG",
      icon: "shield",
      level: 2,
      minutes: 30,
      intro: "Die Grundrechte sind der wichtigste Teil des Grundgesetzes. Sie schützen nicht nur vor dem Staat, sondern machen Demokratie erst möglich: Wer seine Meinung sagen, demonstrieren und wählen darf, kann am politischen Leben teilnehmen. Doch Grundrechte sind keine absolute Freiheit – sie müssen mit den Rechten anderer vereinbar bleiben.",
      goals: [
        "die Menschenwürde als oberstes Prinzip erklären",
        "wichtige Grundrechte und ihre Schutzrichtung benennen",
        "erkennen, wie Grundrechte eingeschränkt werden dürfen – und wie nicht",
        "einen Konflikt zwischen zwei Grundrechten abwägen"
      ],
      sections: [
        {
          h: "Menschenwürde als Fundament",
          p: [
            "Artikel 1 Absatz 1 des Grundgesetzes lautet: „Die Würde des Menschen ist unantastbar. Sie zu achten und zu schützen ist Verpflichtung aller staatlichen Gewalt.“ Das ist keine schöne Formel, sondern der Grundstein der Verfassung. Jeder Mensch hat diesen Wert, unabhängig von Herkunft, Leistung, Alter oder Gesundheitszustand.",
            "Die Menschenwürde ist nicht abwägbar wie ein gewöhnliches Interesse. Der Staat darf einen Menschen nicht zum bloßen Objekt seines Handelns machen – nicht durch Folter, nicht durch erniedrigende Behandlung, nicht durch eine Strafe, die ihn seiner Persönlichkeit beraubt. Aus der Würde folgen die einzelnen Grundrechte; sie konkretisieren, was Achtung im Alltag bedeutet."
          ],
          term: { t: "Menschenwürde", d: "Der unverlierbare Wert jeder Person. Sie ist nach Art. 1 GG unantastbar und verpflichtet den Staat, sie zu achten und zu schützen." }
        },
        {
          h: "Was die Grundrechte schützen",
          p: [
            "Die Artikel 1 bis 19 enthalten die Grundrechte. Sie schützen die Person (Leben, körperliche Unversehrtheit, Freiheit), die Gleichheit (Art. 3), die Meinungs- und Pressefreiheit (Art. 5), die Versammlungsfreiheit (Art. 8), die Berufsfreiheit (Art. 12), das Eigentum (Art. 14) und vieles mehr. Auch das Asylrecht gehört dazu.",
            "Grundrechte sind in erster Linie Abwehrrechte: Der Staat darf nicht willkürlich in sie eingreifen. Zugleich sind sie Leistungsrechte: Der Staat muss sie durch Verfahren, Bildung und Sicherheit ermöglichen. Und sie gelten nicht nur gegenüber dem Bund, sondern auch gegenüber Ländern und Gemeinden – Art. 1 Absatz 3 bindet alle staatliche Gewalt."
          ],
          list: [
            "Art. 1 – Menschenwürde",
            "Art. 2 – Freie Entfaltung, Leben, körperliche Unversehrtheit",
            "Art. 3 – Gleichheit vor dem Gesetz",
            "Art. 5 – Meinungs-, Informations- und Pressefreiheit",
            "Art. 8 – Versammlungsfreiheit",
            "Art. 12 – Berufsfreiheit",
            "Art. 14 – Eigentum und Erbrecht"
          ]
        },
        {
          h: "Grenzen und Abwägung",
          p: [
            "Grundrechte gelten nicht schrankenlos. Viele enthalten einen Gesetzesvorbehalt: Der Staat darf sie durch Gesetz einschränken, aber nur, wenn das Gesetz allgemein gilt, ein legitimes Ziel verfolgt und verhältnismäßig ist. Eine Demonstration kann angemeldet und unter Auflagen gestellt werden, wenn die öffentliche Sicherheit gefährdet ist.",
            "Der Kern des Grundrechts bleibt geschützt: Art. 19 Absatz 2 verbietet, das Wesentliche eines Grundrechts zu berauben. Wenn zwei Grundrechte kollidieren – etwa Meinungsfreiheit und Persönlichkeitsrecht –, muss abgewogen werden. Dabei zählt nicht, wer lauter ruft, sondern welcher Eingriff notwendig, geeignet und angemessen ist."
          ],
          term: { t: "Verhältnismäßigkeit", d: "Ein staatlicher Eingriff muss ein legitimes Ziel verfolgen, geeignet, erforderlich und angemessen sein. Er darf nicht weiter gehen als nötig." }
        },
        {
          h: "Grundrechte im Alltag",
          p: [
            "Grundrechte sind keine Theorie. Sie entscheiden, ob du ein Video veröffentlichen darfst, ob deine Schule deine Daten speichern darf, ob eine Demonstration verboten wird oder ob jemand wegen seiner Herkunft abgelehnt werden darf. Auch das Recht auf informationelle Selbstbestimmung – der Schutz deiner Daten – gehört dazu.",
            "Zugleich zeigen Debatten, dass Grundrechte ausgehandelt und verteidigt werden müssen. Hassrede, Bedrohungen und Desinformation stellen die Grenze zwischen Meinungsfreiheit und Schutz der Person auf die Probe. Eine Demokratie muss beides ernst nehmen: die Freiheit, unangenehme Meinungen zu äußern, und das Recht, vor Angriffen und Diskriminierung geschützt zu werden."
          ]
        }
      ],
      merksatz: "Grundrechte schützen die Person vor willkürlicher Staatsmacht – und sie verpflichten den Staat, Freiheit und Gleichheit für alle erst möglich zu machen.",
      source: {
        t: "Artikel 1 des Grundgesetzes",
        text: "Die Würde des Menschen ist unantastbar. Sie zu achten und zu schützen ist Verpflichtung aller staatlichen Gewalt. Das deutsche Volk bekennt sich darum zu unverletzlichen und unveräußerlichen Menschenrechten als Grundlage jeder menschlichen Gemeinschaft, des Friedens und der Gerechtigkeit in der Welt. Die nachfolgenden Grundrechte binden Gesetzgebung, vollziehende Gewalt und Rechtsprechung als unmittelbar geltendes Recht.",
        cite: "Grundgesetz für die Bundesrepublik Deutschland, Art. 1",
        q: "Welche drei staatlichen Gewalten bindet Art. 1 Absatz 3 – und was heißt „unmittelbar geltendes Recht“?",
        a: "Gesetzgebung, vollziehende Gewalt und Rechtsprechung sind gebunden. Unmittelbar geltendes Recht bedeutet: Behörden und Gerichte müssen die Grundrechte direkt anwenden, ohne dass es dafür ein zusätzliches Gesetz braucht."
      },
      quiz: [
        {
          q: "Was bedeutet es, dass die Menschenwürde „unantastbar“ ist?",
          options: ["Sie kann nur vom Bundestag mit zwei Dritteln geändert werden.", "Sie steht jedem Menschen zu und darf vom Staat nicht verletzt werden.", "Sie gilt nur für deutsche Staatsbürger.", "Sie kann bei schweren Straftaten entzogen werden."],
          a: 1,
          e: "Die Würde gehört jedem Menschen allein wegen seines Menschseins. Sie ist kein Gnadenakt des Staates und kann auch durch Straftaten nicht aberkannt werden."
        },
        {
          q: "Wen binden die Grundrechte nach Art. 1 Abs. 3 GG?",
          options: ["Nur den Bundestag.", "Nur die Polizei.", "Gesetzgebung, vollziehende Gewalt und Rechtsprechung.", "Nur die Bundesländer."],
          a: 2,
          e: "Alle drei staatlichen Gewalten sind unmittelbar an die Grundrechte gebunden – auch Gemeinden und Behörden."
        },
        {
          q: "Was prüft das Bundesverfassungsgericht bei einem Grundrechtseingriff zuerst?",
          options: ["Ob die Mehrheit der Bevölkerung den Eingriff gut findet.", "Ob ein Gesetz den Eingriff erlaubt und ob er verhältnismäßig ist.", "Ob der Betroffene die deutsche Sprache spricht.", "Ob der Eingriff in den Medien gut ankommt."],
          a: 1,
          e: "Ein Eingriff braucht eine gesetzliche Grundlage und muss verhältnismäßig sein: legitim, geeignet, erforderlich und angemessen."
        },
        {
          q: "Welches Grundrecht schützt die Teilnahme an einer Demonstration?",
          options: ["Art. 3 – Gleichheit", "Art. 5 – Meinungsfreiheit", "Art. 8 – Versammlungsfreiheit", "Art. 14 – Eigentum"],
          a: 2,
          e: "Art. 8 GG schützt das Recht, sich friedlich und ohne Waffen zu versammeln. Einschränkungen sind nur unter engen Voraussetzungen möglich."
        },
        {
          q: "Was ist mit dem „Wesensgehalt“ eines Grundrechts gemeint?",
          options: ["Der wichtigste Satz in einem Gesetzestext.", "Der Kern, der auch durch Einschränkungen nicht beseitigt werden darf.", "Die finanzielle Entschädigung bei einem Verstoß.", "Die Zuständigkeit der Europäischen Union."],
          a: 1,
          e: "Art. 19 Abs. 2 GG verbietet, ein Grundrecht so weit einzuschränken, dass sein Kern verloren geht. Der Wesensgehalt ist die unantastbare Mitte des Rechts."
        },
        {
          q: "Meinungsfreiheit und Persönlichkeitsrecht geraten in Konflikt. Was ist die richtige Vorgehensweise?",
          options: ["Die Meinungsfreiheit gewinnt immer.", "Das Persönlichkeitsrecht gewinnt immer.", "Beide Güter müssen im Einzelfall gegeneinander abgewogen werden.", "Das Parlament entscheidet jeden Einzelfall."],
          a: 2,
          e: "Bei einer Grundrechtskollision gibt es keine pauschale Rangfolge. Gerichte wägen ab, wie stark das jeweilige Recht betroffen ist und ob ein milderes Mittel möglich wäre."
        }
      ]
    },

    /* =====================================================
       3. DEMOKRATIE UND RECHTSSTAAT
       ===================================================== */
    {
      id: "demokratie-rechtsstaat",
      title: "Demokratie und Rechtsstaat",
      short: "Warum ist die Macht in einer Demokratie geteilt – und was hält sie im Zaum?",
      era: "demokratie",
      years: "Art. 20 & 79 GG",
      icon: "columns",
      level: 3,
      minutes: 30,
      intro: "Demokratie heißt nicht nur, dass die Mehrheit regiert. Sie heißt auch, dass die Macht begrenzt, kontrolliert und auf Zeit vergeben ist. Der Rechtsstaat sorgt dafür, dass niemand über dem Gesetz steht. Zusammen bilden Demokratie und Rechtsstaat das Fundament, auf dem politische Entscheidungen in Deutschland getroffen werden.",
      goals: [
        "Volkssouveränität und Repräsentation erklären",
        "die Gewaltenteilung und ihre Kontrollfunktion beschreiben",
        "Merkmale des Rechtsstaats an Beispielen prüfen",
        "die „wehrhafte Demokratie“ und ihre Grenzen beurteilen"
      ],
      sections: [
        {
          h: "Volkssouveränität und Repräsentation",
          p: [
            "Artikel 20 Absatz 2 GG legt fest: „Alle Staatsgewalt geht vom Volke aus.“ Das ist der Kern der Volkssouveränität. Das Volk übt sie durch Wahlen und Abstimmungen sowie durch die Organe der Gesetzgebung, der vollziehenden Gewalt und der Rechtsprechung aus. In Deutschland geschieht das vor allem indirekt – durch gewählte Abgeordnete.",
            "Repräsentation bedeutet: Das Volk entscheidet nicht bei jedem Gesetz selbst, sondern wählt Personen, die es vertreten. Das hat Vorteile – Entscheidungen werden professionell vorbereitet und Kompromisse möglich. Es hat aber auch Kosten: Abgeordnete können sich von ihren Wählern entfernen. Deshalb braucht es Transparenz, freie Medien und regelmäßige Wahlen."
          ],
          term: { t: "Volkssouveränität", d: "Das Prinzip, dass alle staatliche Macht vom Volk ausgeht und nur mit seiner Zustimmung ausgeübt werden darf." }
        },
        {
          h: "Der Rechtsstaat",
          p: [
            "Im Rechtsstaat handelt der Staat nicht nach Willkür, sondern nach Gesetzen. Diese müssen öffentlich, verständlich und allgemein gelten. Behörden und Gerichte sind an das Gesetz gebunden. Wer staatliche Macht ausübt, muss sie begründen können – und kann dafür zur Rechenschaft gezogen werden.",
            "Zum Rechtsstaat gehören unabhängige Gerichte, das Recht auf ein faires Verfahren, der Schutz vor willkürlicher Verhaftung und das Verbot rückwirkender Strafgesetze. Auch die Verhältnismäßigkeit staatlicher Eingriffe ist ein Rechtsstaatsprinzip. Ein Staat, der diese Regeln missachtet, ist keine Demokratie – auch wenn er Wahlen abhält."
          ],
          list: [
            "Gesetzesbindung und Willkürverbot",
            "unabhängige Gerichte und fairer Prozess",
            "Verhältnismäßigkeit staatlicher Eingriffe",
            "Schutz von Eigentum und Vertrauen"
          ]
        },
        {
          h: "Gewaltenteilung",
          p: [
            "Montesquieu beschrieb die Gewaltenteilung als Mittel gegen Machtmissbrauch: Wer Gesetze macht, wer sie ausführt und wer über ihre Anwendung entscheidet, soll nicht dieselbe Person oder Institution sein. In Deutschland sind das Bundestag und Landesparlamente (Legislative), Regierung und Verwaltung (Exekutive) sowie die Gerichte (Judikative).",
            "Die Teilung funktioniert nicht nur durch Trennung, sondern durch Verschränkung. Der Bundestag kontrolliert die Regierung, die Regierung bringt Gesetze ein, das Bundesverfassungsgericht prüft Gesetze. Auch Bund und Länder teilen sich Macht – vertikale Gewaltenteilung im Föderalismus. So entsteht ein System gegenseitiger Kontrolle."
          ],
          quote: {
            t: "Damit man die Macht nicht missbrauchen kann, müssen die Dinge so geordnet sein, dass Macht Macht aufhält.",
            s: "Montesquieu, Vom Geist der Gesetze (1748, übersetzt)"
          }
        },
        {
          h: "Wehrhafte Demokratie",
          p: [
            "Die Weimarer Republik ging nicht nur an der Weltwirtschaftskrise zugrunde, sondern auch daran, dass ihre Verfassung Feinde der Demokratie schützte. Das Grundgesetz zieht daraus Konsequenzen: Es ist eine „wehrhafte“ oder „streitbare“ Demokratie. Parteien, die die freiheitliche demokratische Grundordnung beseitigen wollen, können verboten werden (Art. 21 Abs. 2).",
            "Auch Vereinigungen können verboten und Grundrechte können in engen Grenzen verwirkt werden (Art. 9 Abs. 2, Art. 18). Zugleich ist diese Wehrhaftigkeit selbst begrenzt: Ein Verbot braucht ein Verfahren, Beweise und richterliche Kontrolle. Die Demokratie darf sich verteidigen, aber nicht mit den Mitteln ihrer Feinde."
          ],
          term: { t: "Freiheitliche demokratische Grundordnung", d: "Der unveränderbare Kern der Verfassung: Menschenwürde, Volkssouveränität, Gewaltenteilung, Rechtsstaat, Mehrparteienprinzip und freie Wahlen." }
        }
      ],
      merksatz: "Demokratie ist mehr als eine Mehrheit: Sie lebt von geteilter Macht, unabhängigen Gerichten und dem Schutz der Minderheit.",
      source: {
        t: "Artikel 20 und 79 des Grundgesetzes",
        text: "Die Bundesrepublik Deutschland ist ein demokratischer und sozialer Bundesstaat. Alle Staatsgewalt geht vom Volke aus. Sie wird vom Volke in Wahlen und Abstimmungen und durch besondere Organe der Gesetzgebung, der vollziehenden Gewalt und der Rechtsprechung ausgeübt. Eine Änderung dieses Grundgesetzes, durch welche die Gliederung des Bundes in Länder, die grundsätzliche Mitwirkung der Länder bei der Gesetzgebung oder die in den Artikeln 1 und 20 niedergelegten Grundsätze berührt werden, ist unzulässig.",
        cite: "Grundgesetz, Art. 20 Abs. 1 und 2 sowie Art. 79 Abs. 3 (gekürzt)",
        q: "Warum sind Art. 1 und Art. 20 durch die Ewigkeitsklausel besonders geschützt?",
        a: "Art. 79 Abs. 3 erklärt die Grundsätze aus Art. 1 und 20 für unveränderbar. Damit soll verhindert werden, dass eine Mehrheit die Demokratie legal abschafft. Die Ewigkeitsklausel schützt die Würde des Menschen, die Volkssouveränität, die Gewaltenteilung und den Rechtsstaat auch vor einer verfassungsändernden Mehrheit."
      },
      quiz: [
        {
          q: "Was besagt das Prinzip der Volkssouveränität?",
          options: ["Das Volk entscheidet über jedes Gesetz selbst.", "Alle Staatsgewalt geht vom Volk aus.", "Die Regierung ist dem Volk gegenüber nicht rechenschaftspflichtig.", "Nur Staatsbürger mit Besitz dürfen wählen."],
          a: 1,
          e: "Volkssouveränität heißt: Staatliche Macht wird vom Volk verliehen und ist ihm gegenüber verantwortlich. Ob direkt oder durch Repräsentation, ist eine Frage der Verfassungsordnung."
        },
        {
          q: "Welche Institution gehört zur Judikative?",
          options: ["Der Bundestag", "Die Bundesregierung", "Das Bundesverfassungsgericht", "Der Bundesrat"],
          a: 2,
          e: "Die Judikative sind die Gerichte. Das Bundesverfassungsgericht ist das oberste Verfassungsorgan der Rechtsprechung."
        },
        {
          q: "Was ist ein zentrales Merkmal des Rechtsstaats?",
          options: ["Die Regierung kann Gesetze ohne Parlament erlassen.", "Behörden und Gerichte sind an Gesetze gebunden.", "Nur Richter dürfen demonstrieren.", "Der Staat darf rückwirkend neue Strafen erfinden."],
          a: 1,
          e: "Im Rechtsstaat gilt Gesetzesbindung. Staatliche Stellen müssen sich an geltendes Recht halten und ihre Entscheidungen begründen."
        },
        {
          q: "Was bedeutet vertikale Gewaltenteilung?",
          options: ["Die Trennung von Legislative, Exekutive und Judikative.", "Die Aufteilung von Macht zwischen Bund und Ländern.", "Die Trennung von Staat und Religion.", "Die Teilung eines Ministeriums in Abteilungen."],
          a: 1,
          e: "Vertikale Gewaltenteilung meint den Föderalismus: Bund und Länder haben eigene Zuständigkeiten und kontrollieren sich gegenseitig."
        },
        {
          q: "Warum nennt man das Grundgesetz „wehrhaft“?",
          options: ["Weil es eine Armee verpflichtend macht.", "Weil es Mittel enthält, um Feinde der freiheitlichen Ordnung abzuwehren.", "Weil es nur mit Waffengewalt geändert werden kann.", "Weil alle Bürger Wehrdienst leisten müssen."],
          a: 1,
          e: "Parteiverbote, Vereinsverbote und die Grundrechtsverwirkung sind Instrumente der wehrhaften Demokratie. Sie sind an enge Voraussetzungen und Verfahren gebunden."
        },
        {
          q: "Was schützt die Ewigkeitsklausel in Art. 79 Abs. 3 GG?",
          options: ["Die Amtszeit des Bundeskanzlers.", "Die Grundsätze von Menschenwürde und Demokratie.", "Die Höhe der Steuern.", "Die Mitgliedschaft in der EU."],
          a: 1,
          e: "Die Ewigkeitsklausel macht die Grundprinzipien aus Art. 1 und 20 unveränderbar – auch für eine verfassungsändernde Mehrheit."
        }
      ]
    },

    /* =====================================================
       4. DAS POLITISCHE SYSTEM
       ===================================================== */
    {
      id: "politisches-system",
      title: "Das politische System der BRD",
      short: "Wer entscheidet in Berlin – und wie wird aus einem Vorschlag ein Gesetz?",
      era: "mitbestimmung",
      years: "Bund & Länder",
      icon: "building",
      level: 2,
      minutes: 32,
      intro: "Deutschland ist eine parlamentarische Demokratie und ein Bundesstaat. Das bedeutet: Das Volk wählt ein Parlament, das Parlament wählt die Regierung, und Bund und Länder teilen sich die Macht. Das System ist absichtlich kompliziert – damit niemand allein entscheiden kann.",
      goals: [
        "die wichtigsten Bundesorgane und ihre Aufgaben benennen",
        "den Weg eines Gesetzes vom Entwurf bis zum Inkrafttreten erklären",
        "die Rolle von Bundestag, Bundesrat und Bundesregierung unterscheiden",
        "den Föderalismus und seine Vor- und Nachteile beurteilen"
      ],
      sections: [
        {
          h: "Wer entscheidet in Berlin?",
          p: [
            "Das wichtigste Organ ist der Bundestag. Er beschließt die Bundesgesetze, kontrolliert die Regierung, wählt den Bundeskanzler und entscheidet über den Haushalt. Die Abgeordneten sind nach dem Verhältnis der Wählerstimmen vertreten; seit der Wahlrechtsreform 2023 hat der Bundestag regulär 630 Sitze.",
            "Der Bundesrat vertritt die 16 Länder. Er hat 69 Stimmen, die nach der Bevölkerungszahl der Länder gewichtet sind. Bei vielen Gesetzen muss der Bundesrat zustimmen, bei anderen kann er Einspruch erheben. Die Bundesregierung besteht aus dem Kanzler und den Ministern; der Bundespräsident repräsentiert den Staat, und das Bundesverfassungsgericht wacht über die Verfassung."
          ],
          term: { t: "Parlamentarische Demokratie", d: "Ein System, in dem das Parlament die zentrale politische Rolle spielt: Es beschließt Gesetze, kontrolliert die Regierung und wählt meist den Regierungschef." }
        },
        {
          h: "Der Bundestag",
          p: [
            "Der Bundestag ist die Volksvertretung. Seine wichtigsten Aufgaben sind Gesetzgebung, Kontrolle der Regierung, Haushaltsbewilligung und Repräsentation. Die Abgeordneten sind nur ihrem Gewissen unterworfen (Art. 38 Abs. 1 GG) – sie sind keine Weisungsempfänger ihrer Partei, auch wenn Fraktionen den Alltag prägen.",
            "Die Fraktionen organisieren die Arbeit: Sie bereiten Gesetze vor, stellen Anträge und verteilen Reden. Die Opposition hat eine besondere Aufgabe: Sie muss Alternativen aufzeigen und die Regierung kritisieren. Eine starke Opposition ist kein Störfaktor, sondern ein Kontrollorgan der Demokratie."
          ],
          list: [
            "Gesetze beschließen",
            "die Regierung kontrollieren",
            "den Haushalt beschließen",
            "den Kanzler wählen",
            "die Öffentlichkeit informieren"
          ]
        },
        {
          h: "Bundesrat und Föderalismus",
          p: [
            "Deutschland besteht aus 16 Ländern mit eigenen Parlamenten und Regierungen. Der Bundesrat ist die Länderkammer. Je nach Größe hat ein Land drei bis sechs Stimmen. Bei Abstimmungen muss jedes Land einheitlich votieren – die Stimmen eines Landes können nicht aufgeteilt werden.",
            "Der Föderalismus hat Vorteile: Entscheidungen bleiben näher an den Menschen, Länder können voneinander lernen, und Macht wird geteilt. Er hat aber auch Nachteile: Zuständigkeiten sind manchmal unklar, Reformen dauern länger, und die Länder können Bundesgesetze blockieren. In der Bildung zum Beispiel entscheiden die Länder weitgehend selbst."
          ],
          term: { t: "Föderalismus", d: "Ein Staatsaufbau, bei dem sich Bund und Gliedstaaten die Macht teilen. In Deutschland sind die Gliedstaaten die 16 Bundesländer." }
        },
        {
          h: "Wie ein Gesetz entsteht",
          p: [
            "Ein Gesetz beginnt meist als Entwurf der Bundesregierung, manchmal auch aus dem Bundestag oder dem Bundesrat. Der Entwurf geht zunächst an den Bundesrat, dann an den Bundestag. Dort beraten Ausschüsse, es wird debattiert und abgestimmt. Danach befasst sich der Bundesrat erneut mit dem Gesetz.",
            "Wenn der Bundesrat zustimmen muss und nicht zustimmt, ist das Gesetz gescheitert. Bei Einspruchsgesetzen kann der Bundestag den Einspruch zurückweisen. Am Ende unterschreibt der Bundespräsident, das Gesetz wird im Bundesgesetzblatt verkündet und tritt – oft mit Übergangsfrist – in Kraft. Gegen das Gesetz kann anschließend das Bundesverfassungsgericht angerufen werden."
          ],
          list: [
            "Entwurf – Regierung, Bundestag oder Bundesrat",
            "Bundesrat – erste Stellungnahme",
            "Bundestag – Ausschüsse, Debatte, Abstimmung",
            "Bundesrat – Zustimmung oder Einspruch",
            "Bundespräsident – Prüfung und Unterschrift",
            "Verkündung – Bundesgesetzblatt, Inkrafttreten"
          ]
        }
      ],
      merksatz: "In Deutschland entscheidet niemand allein: Bundestag, Bundesrat, Regierung und Verfassungsgericht kontrollieren sich gegenseitig.",
      source: {
        t: "Artikel 38: Die Wahl der Abgeordneten",
        text: "Die Abgeordneten des Deutschen Bundestages werden in allgemeiner, unmittelbarer, freier, gleicher und geheimer Wahl gewählt. Sie sind Vertreter des ganzen Volkes, an Aufträge und Weisungen nicht gebunden und nur ihrem Gewissen unterworfen. Wahlberechtigt ist, wer das achtzehnte Lebensjahr vollendet hat; wählbar ist, wer das Alter erreicht hat, mit dem die Volljährigkeit eintritt.",
        cite: "Grundgesetz, Art. 38 Abs. 1 und 2 (gekürzt)",
        q: "Was bedeutet es, dass Abgeordnete „nur ihrem Gewissen unterworfen“ sind?",
        a: "Abgeordnete sind rechtlich frei: Sie dürfen nicht von ihrer Partei, ihrer Fraktion oder von Wählergruppen gezwungen werden, eine bestimmte Entscheidung zu treffen. In der Praxis stimmen sie oft mit der Fraktion, tragen aber die persönliche Verantwortung für ihr Votum."
      },
      quiz: [
        {
          q: "Welche Aufgabe hat der Bundestag nicht?",
          options: ["Gesetze beschließen", "Die Regierung kontrollieren", "Den Haushalt beschließen", "Die Verfassungswidrigkeit von Gesetzen feststellen"],
          a: 3,
          e: "Die Verfassungsmäßigkeit prüft das Bundesverfassungsgericht. Der Bundestag beschließt Gesetze, kontrolliert die Regierung und entscheidet über den Haushalt."
        },
        {
          q: "Wie viele Stimmen hat der Bundesrat insgesamt?",
          options: ["16", "69", "630", "99"],
          a: 1,
          e: "Der Bundesrat hat 69 Stimmen. Die Länder erhalten je nach Größe drei bis sechs Stimmen; die Stimmen eines Landes müssen einheitlich abgegeben werden."
        },
        {
          q: "Wer wählt den Bundeskanzler?",
          options: ["Das Volk direkt", "Der Bundespräsident allein", "Der Bundestag", "Der Bundesrat"],
          a: 2,
          e: "Der Bundestag wählt den Bundeskanzler auf Vorschlag des Bundespräsidenten. Gewählt ist, wer die Mehrheit der Mitglieder des Bundestages erhält."
        },
        {
          q: "Was ist ein Unterschied zwischen Zustimmungs- und Einspruchsgesetzen?",
          options: ["Zustimmungsgesetze brauchen die Zustimmung des Bundesrates, Einspruchsgesetze nicht zwingend.", "Einspruchsgesetze brauchen den Bundespräsidenten nicht.", "Zustimmungsgesetze gelten nur in einem Bundesland.", "Es gibt keinen Unterschied."],
          a: 0,
          e: "Bei Zustimmungsgesetzen kann der Bundesrat ein Gesetz blockieren. Bei Einspruchsgesetzen kann der Bundestag den Einspruch mit qualifizierter Mehrheit zurückweisen."
        },
        {
          q: "Was bedeutet Föderalismus in Deutschland?",
          options: ["Der Bund entscheidet über alle Fragen allein.", "Die Länder haben eigene Zuständigkeiten und wirken an der Bundesgesetzgebung mit.", "Die Gemeinden sind völlig unabhängig vom Land.", "Alle Länder haben dieselbe Einwohnerzahl."],
          a: 1,
          e: "Föderalismus heißt geteilte Macht zwischen Bund und Ländern. Die Länder haben eigene Parlamente, Verwaltungen und Zuständigkeiten, etwa in der Bildung."
        },
        {
          q: "Was passiert, wenn der Bundespräsident ein Gesetz nicht unterschreibt?",
          options: ["Das Gesetz tritt trotzdem in Kraft.", "Das Gesetz ist gestoppt; der Präsident prüft, ob es verfassungsgemäß zustande gekommen ist.", "Der Bundestag kann den Präsidenten absetzen.", "Der Bundesrat unterschreibt stattdessen."],
          a: 1,
          e: "Der Bundespräsident prüft die formelle Verfassungsmäßigkeit. Verweigert er die Unterschrift, tritt das Gesetz nicht in Kraft; in der Praxis ist das sehr selten."
        }
      ]
    },

    /* =====================================================
       5. WAHLEN UND PARTEIEN
       ===================================================== */
    {
      id: "wahlen",
      title: "Wahlen und Parteien",
      short: "Wie werden aus Stimmen Sitze – und warum gibt es Parteien?",
      era: "mitbestimmung",
      years: "Alle vier Jahre",
      icon: "vote",
      level: 2,
      minutes: 30,
      intro: "Wahlen sind der Moment, in dem die Demokratie ihre Macht neu verteilt. Doch wie wird aus Millionen Stimmen eine Regierung? Und warum braucht es Parteien, wenn doch jede Person eine eigene Meinung hat? Wer das Wahlsystem versteht, kann politische Mehrheiten besser einordnen.",
      goals: [
        "die fünf Wahlgrundsätze erklären",
        "das personalisierte Verhältniswahlrecht mit zwei Stimmen beschreiben",
        "Aufgaben und Finanzierung von Parteien erläutern",
        "die Bildung einer Regierung und die Rolle der Opposition nachvollziehen"
      ],
      sections: [
        {
          h: "Wählen – Grundrecht und Grundlage",
          p: [
            "Artikel 38 GG nennt fünf Wahlgrundsätze: allgemein, unmittelbar, frei, gleich und geheim. Allgemein heißt, dass grundsätzlich alle Erwachsenen wählen dürfen. Unmittelbar heißt, dass die Stimme direkt den Abgeordneten bestimmt, ohne Zwischenwähler. Frei heißt, dass niemand gezwungen oder bestochen werden darf. Gleich heißt: Jede Stimme zählt gleich viel. Geheim heißt: Niemand muss offenlegen, wie er gewählt hat.",
            "In Deutschland darf man ab 18 Jahren an Bundestagswahlen teilnehmen. Bei Europawahlen und in einigen Ländern und Gemeinden liegt das Wahlalter bei 16. Die Wahlbeteiligung ist ein wichtiger Indikator für die Gesundheit einer Demokratie – allerdings nicht der einzige. Auch wer nicht wählt, wird durch die Entscheidungen der anderen mitregiert."
          ],
          term: { t: "Wahlgrundsätze", d: "Allgemein, unmittelbar, frei, gleich und geheim – die fünf Prinzipien, die in Art. 38 GG für Bundestagswahlen festgeschrieben sind." }
        },
        {
          h: "Zwei Stimmen, ein Ergebnis",
          p: [
            "Bei der Bundestagswahl hat jede Wählerin und jeder Wähler zwei Stimmen. Mit der Erststimme wird ein Direktkandidat im Wahlkreis gewählt. Mit der Zweitstimme wird eine Partei gewählt; sie entscheidet über den Anteil der Sitze im Bundestag. Deshalb ist die Zweitstimme für das Gesamtverhältnis der Parteien entscheidend.",
            "Deutschland hat eine personalisierte Verhältniswahl. Die Sitze werden nach dem Verhältnis der Zweitstimmen verteilt, zugleich gibt es Direktmandate. Parteien unter fünf Prozent erhalten in der Regel keine Sitze; für nationale Minderheiten wie den SSW gilt eine Ausnahme. Seit der Reform 2023 ist die Zahl der Sitze auf 630 begrenzt."
          ],
          list: [
            "Erststimme – Direktkandidat im Wahlkreis",
            "Zweitstimme – Parteienverhältnis im Bundestag",
            "5-Prozent-Hürde – Schutz vor Zersplitterung",
            "630 Sitze – seit der Wahlrechtsreform 2023"
          ]
        },
        {
          h: "Wozu Parteien?",
          p: [
            "Parteien bündeln viele Meinungen zu einem Programm. Sie rekrutieren politisches Personal, organisieren Wahlkämpfe, bilden Fraktionen und bereiten Entscheidungen vor. Ohne Parteien wäre ein Parlament mit Hunderten Einzelmeinungen kaum handlungsfähig. Art. 21 GG erkennt ihnen deshalb eine besondere Rolle zu – und verlangt zugleich, dass ihre innere Ordnung demokratisch ist.",
            "Parteien werden aus Mitgliedsbeiträgen, Spenden und staatlichen Mitteln finanziert. Das Parteiengesetz verlangt Transparenz über größere Spenden. Kritik gibt es an Abhängigkeiten von Großspendern und an der Höhe der staatlichen Finanzierung. Parteien sind keine Vereine wie jeder andere: Sie sind Teil des Verfassungsgefüges und müssen ihre Macht nachvollziehbar ausüben."
          ],
          term: { t: "Partei", d: "Eine dauerhafte Vereinigung von Bürgern, die politische Ziele verfolgt, an Wahlen teilnimmt und an der Willensbildung des Volkes mitwirkt (Art. 21 GG)." }
        },
        {
          h: "Von der Wahl zur Regierung",
          p: [
            "Nach der Wahl beginnt die Sondierung: Welche Parteien können gemeinsam regieren? Eine Koalition braucht eine Mehrheit im Bundestag und ein gemeinsames Programm. Der Koalitionsvertrag hält fest, was geplant ist. Danach wählt der Bundestag den Kanzler oder die Kanzlerin, die Minister werden ernannt.",
            "Parteien, die nicht regieren, bilden die Opposition. Sie kontrolliert, kritisiert und schlägt Alternativen vor. Eine gute Opposition ist keine Schwäche, sondern ein Teil der Gewaltenteilung. Zugleich kann sie blockieren, wo Kompromisse nötig wären. Wahlen entscheiden also nicht nur, wer regiert, sondern auch, wie stark die Kontrolle ist."
          ],
          quote: {
            t: "Die Wahl ist der Akt, durch den das Volk seine Herrschaft ausübt – nicht der Moment, in dem es sie abgibt.",
            s: "frei formuliert nach Art. 20 Abs. 2 GG"
          }
        }
      ],
      merksatz: "Wählen heißt nicht nur regieren lassen: Es entscheidet mit, wer kontrolliert, welche Themen wichtig werden und wie fair die Regeln bleiben.",
      source: {
        t: "Artikel 38 und 21 des Grundgesetzes",
        text: "Die Abgeordneten des Deutschen Bundestages werden in allgemeiner, unmittelbarer, freier, gleicher und geheimer Wahl gewählt. Die Parteien wirken bei der politischen Willensbildung des Volkes mit. Ihre innere Ordnung muss demokratischen Grundsätzen entsprechen. Sie müssen über die Herkunft und Verwendung ihrer Mittel sowie über ihr Vermögen öffentlich Rechenschaft ablegen.",
        cite: "Grundgesetz, Art. 38 Abs. 1 und Art. 21 Abs. 1 (gekürzt)",
        q: "Warum verlangt das Grundgesetz, dass Parteien ihre Finanzen offenlegen?",
        a: "Parteien haben eine besondere Macht: Sie bestimmen mit, wer regiert. Transparenz soll verhindern, dass große Spender oder undurchsichtige Geldquellen politische Entscheidungen kaufen. Die Öffentlichkeit soll erkennen können, wer eine Partei unterstützt."
      },
      quiz: [
        {
          q: "Welche fünf Wahlgrundsätze nennt Art. 38 GG?",
          options: ["Allgemein, unmittelbar, frei, gleich, geheim", "Offen, direkt, fair, gleich, schriftlich", "Allgemein, geheim, kostenlos, frei, digital", "Direkt, indirekt, gleich, geheim, frei"],
          a: 0,
          e: "Die Wahl muss allgemein, unmittelbar, frei, gleich und geheim sein. Diese Grundsätze schützen die Gleichheit und Unabhängigkeit der Wahlentscheidung."
        },
        {
          q: "Wofür ist die Zweitstimme bei der Bundestagswahl entscheidend?",
          options: ["Für den Direktkandidaten im Wahlkreis", "Für den Sitzanteil der Parteien im Bundestag", "Für die Wahl des Bundespräsidenten", "Für die Zusammensetzung des Bundesrates"],
          a: 1,
          e: "Die Zweitstimme bestimmt das Verhältnis der Parteien im Bundestag. Die Erststimme entscheidet über das Direktmandat im Wahlkreis."
        },
        {
          q: "Warum gibt es eine 5-Prozent-Hürde?",
          options: ["Damit nur große Parteien Wahlkampf machen dürfen.", "Damit das Parlament nicht in viele kleine Gruppen zersplittert und handlungsfähig bleibt.", "Damit Wahlen schneller ausgezählt werden können.", "Weil kleine Parteien keine Programme haben dürfen."],
          a: 1,
          e: "Die Hürde soll stabile Mehrheiten sichern. Sie ist umstritten, weil sie viele Stimmen ohne Sitz lässt. Für nationale Minderheiten gilt eine Ausnahme."
        },
        {
          q: "Was ist eine Koalition?",
          options: ["Ein Bündnis von Parteien zur Bildung einer Regierung", "Der Zusammenschluss aller Oppositionsparteien", "Ein Ausschuss des Bundesrates", "Eine Vereinigung von Wählern"],
          a: 0,
          e: "Eine Koalition ist ein Regierungsbündnis mehrerer Parteien. Sie stützt sich auf eine Mehrheit im Parlament und handelt ein gemeinsames Programm aus."
        },
        {
          q: "Welche Aufgabe hat die Opposition?",
          options: ["Sie muss die Regierung immer unterstützen.", "Sie kontrolliert die Regierung und zeigt Alternativen auf.", "Sie ernennt die Minister.", "Sie entscheidet allein über den Haushalt."],
          a: 1,
          e: "Die Opposition ist Teil der Kontrolle. Sie prüft Regierungshandeln, kritisiert und entwickelt eigene Vorschläge – auch wenn sie keine Mehrheit hat."
        },
        {
          q: "Was bedeutet „gleiche Wahl“?",
          options: ["Alle Parteien bekommen gleich viele Sitze.", "Jede Stimme hat den gleichen Einfluss auf das Ergebnis.", "Alle Wahlkreise sind gleich groß.", "Alle Kandidaten haben gleich viel Geld."],
          a: 1,
          e: "Gleiche Wahl heißt: Stimmen zählen gleich, unabhängig von Einkommen, Herkunft oder Wohnort. Das Wahlrecht muss deshalb neutrale Regeln garantieren."
        }
      ]
    },

    /* =====================================================
       6. MEDIEN UND MEINUNGSBILDUNG
       ===================================================== */
    {
      id: "medien",
      title: "Medien und Meinungsbildung",
      short: "Wie entsteht Öffentlichkeit – und wie erkennst du verlässliche Informationen?",
      era: "mitbestimmung",
      years: "Öffentlichkeit",
      icon: "megaphone",
      level: 2,
      minutes: 28,
      intro: "Politik findet nicht nur im Parlament statt, sondern auch in der Öffentlichkeit. Medien entscheiden mit, worüber wir sprechen und wie wir es verstehen. Das macht sie zu einer wichtigen Kontrollinstanz – und zu einem Ort, an dem Desinformation und Manipulation großen Schaden anrichten können.",
      goals: [
        "die Aufgaben von Medien in einer Demokratie benennen",
        "Pressefreiheit und ihre Grenzen erklären",
        "Algorithmen und Filterblasen als Meinungsfaktoren erkennen",
        "Falschnachrichten mit einer Prüfstrategie entlarven"
      ],
      sections: [
        {
          h: "Die „vierte Gewalt“",
          p: [
            "Medien werden oft als „vierte Gewalt“ bezeichnet – neben Legislative, Exekutive und Judikative. Sie informieren über politische Entscheidungen, kontrollieren Mächtige, bieten ein Forum für Debatten und helfen bei der Meinungsbildung. Ein investigativer Bericht kann einen Skandal aufdecken, den kein Parlament bemerkt hätte.",
            "Diese Rolle funktioniert nur, wenn Medien unabhängig sind. Pressefreiheit bedeutet nicht, dass Journalisten tun können, was sie wollen. Sie bedeutet, dass der Staat nicht bestimmt, was berichtet wird. Zugleich haben Medien eine Verantwortung: Sie sollen genau, fair und transparent arbeiten und Meinung von Nachricht trennen."
          ],
          term: { t: "Pressefreiheit", d: "Das Recht von Medien, ohne staatliche Vorzensur zu berichten. Sie ist in Art. 5 Abs. 1 GG geschützt und Teil der demokratischen Öffentlichkeit." }
        },
        {
          h: "Meinungsfreiheit und ihre Grenzen",
          p: [
            "Artikel 5 schützt die Meinungsfreiheit, die Informationsfreiheit und die Pressefreiheit. Auch unangenehme, polemische oder falsche Meinungen sind grundsätzlich geschützt. Das ist wichtig: Wer nur angenehme Meinungen erlaubt, schafft keine freie Debatte. Grenzen liegen dort, wo die Rechte anderer verletzt werden.",
            "Beleidigung, Verleumdung, Volksverhetzung und die Leugnung von Völkermord sind keine geschützte Meinungsäußerung. Bei der Abwägung kommt es auf den Kontext an: Eine satirische Überspitzung ist anders zu beurteilen als eine gezielte Bedrohung. Gerichte müssen im Einzelfall entscheiden – Grundrechte kollidieren hier oft."
          ],
          quote: {
            t: "Eine Meinung, die nicht weh tut, ist keine Meinung, die man schützen müsste – aber sie darf nie zur Waffe werden.",
            s: "frei formuliert nach der Rechtsprechung des Bundesverfassungsgerichts"
          }
        },
        {
          h: "Social Media und Algorithmen",
          p: [
            "Früher bestimmten Redaktionen, was auf die Titelseite kommt. Heute entscheiden Algorithmen mit: Sie sortieren Beiträge nach Aufmerksamkeit, nicht nach Wahrheit. Was viele zum Klicken bringt, wird öfter angezeigt. Das kann dazu führen, dass emotionale oder extreme Inhalte mehr Reichweite bekommen als sachliche.",
            "Wer nur Nachrichten sieht, die zur eigenen Meinung passen, lebt in einer Filterblase. Das verstärkt den Eindruck, alle dächten so – und macht Kompromisse schwer. Nicht jede Filterblase entsteht durch Böswilligkeit; sie ist auch ein Nebeneffekt von Personalisierung. Gegenmittel sind bewusste Vielfalt, Quellenkritik und Offenheit für andere Perspektiven."
          ],
          term: { t: "Filterblase", d: "Ein Informationsumfeld, in dem Menschen vor allem Inhalte sehen, die ihre Meinung bestätigen – oft durch Algorithmen und persönliche Auswahl verstärkt." }
        },
        {
          h: "Fake News erkennen",
          p: [
            "Falschnachrichten sind keine Erfindung des Internets, aber sie verbreiten sich heute schneller. Ihre Absicht kann sein: Aufmerksamkeit erzeugen, Geld verdienen, politische Stimmung machen oder Vertrauen zerstören. Nicht jede falsche Information ist eine gezielte Kampagne – manchmal sind es Fehler oder aus dem Zusammenhang gerissene Bilder.",
            "Eine Prüfstrategie hilft: Wer steckt hinter der Nachricht? Gibt es eine Originalquelle? Berichten mehrere unabhängige Medien? Passt die Überschrift zum Text? Ist das Bild wirklich aktuell und aus dem angegebenen Ort? Wer Antworten sucht, statt sofort zu teilen, schützt sich und andere. Medienkompetenz ist heute eine Grundfähigkeit der Demokratie."
          ],
          list: [
            "Quelle prüfen: Wer veröffentlicht – und mit welchem Interesse?",
            "Gegenprüfen: Berichten mehrere unabhängige Medien?",
            "Bild prüfen: Rückwärtssuche, Datum, Kontext",
            "Emotion prüfen: Was will der Beitrag bei mir auslösen?",
            "Nicht sofort teilen: erst kurz innehalten"
          ]
        }
      ],
      merksatz: "Freie Medien sind kein Luxus, sondern Infrastruktur der Demokratie – und jede Nutzerin ist Mitverantwortliche für die Qualität der Öffentlichkeit.",
      source: {
        t: "Artikel 5: Meinungs- und Pressefreiheit",
        text: "Jeder hat das Recht, seine Meinung in Wort, Schrift und Bild frei zu äußern und zu verbreiten und sich aus allgemein zugänglichen Quellen ungehindert zu unterrichten. Die Pressefreiheit und die Freiheit der Berichterstattung durch Rundfunk und Film werden gewährleistet. Eine Zensur findet nicht statt. Diese Rechte finden ihre Schranken in den Vorschriften der allgemeinen Gesetze, den gesetzlichen Bestimmungen zum Schutze der Jugend und in dem Recht der persönlichen Ehre.",
        cite: "Grundgesetz, Art. 5 Abs. 1 und 2",
        q: "Warum schützt das Grundgesetz auch Meinungen, die der Mehrheit nicht gefallen?",
        a: "Meinungsfreiheit ist die Grundlage des demokratischen Diskurses. Würde nur die Mehrheitsmeinung geschützt, könnten sich Machtverhältnisse verfestigen und Minderheiten zum Schweigen gebracht werden. Deshalb sind auch unbequeme Meinungen geschützt – bis zu den Grenzen, die andere schützen."
      },
      quiz: [
        {
          q: "Warum gelten Medien als „vierte Gewalt“?",
          options: ["Weil sie Gesetze erlassen können.", "Weil sie die anderen Gewalten öffentlich kontrollieren und informieren.", "Weil sie die Regierung wählen.", "Weil sie Steuern erheben."],
          a: 1,
          e: "Medien kontrollieren durch Recherche und Öffentlichkeit. Sie können Skandale aufdecken und Bürgerinnen und Bürgern Informationen für ihre Wahlentscheidung liefern."
        },
        {
          q: "Was schützt die Pressefreiheit?",
          options: ["Journalisten vor jeder Kritik.", "Die Unabhängigkeit der Berichterstattung von staatlicher Vorzensur.", "Das Recht, unwahre Tatsachen zu verbreiten.", "Den Zugang zu allen privaten Daten."],
          a: 1,
          e: "Pressefreiheit bedeutet, dass der Staat nicht vorschreibt, was berichtet wird. Sie schützt aber nicht vor Kritik oder rechtlichen Grenzen wie Beleidigung und Verleumdung."
        },
        {
          q: "Wie entsteht eine Filterblase?",
          options: ["Durch ein technisches Verbot von Zeitungen.", "Durch die Häufung von Inhalten, die die eigene Meinung bestätigen.", "Durch das Lesen mehrerer verschiedener Quellen.", "Durch staatliche Pressekonferenzen."],
          a: 1,
          e: "Filterblasen entstehen, wenn Menschen überwiegend bestätigende Inhalte sehen. Algorithmen können das verstärken, aber auch die eigene Auswahl trägt dazu bei."
        },
        {
          q: "Welche Frage ist bei der Prüfung einer Nachricht am wenigsten hilfreich?",
          options: ["Wer ist die Quelle?", "Berichten mehrere unabhängige Medien?", "Wie viele Likes hat der Beitrag?", "Passt das Bild zum behaupteten Ort und Datum?"],
          a: 2,
          e: "Likes sind kein Wahrheitskriterium. Sie zeigen nur, wie gut ein Beitrag Aufmerksamkeit erzeugt – nicht, ob er stimmt."
        },
        {
          q: "Wo endet die Meinungsfreiheit nach Art. 5 GG?",
          options: ["Bei jeder Kritik an der Regierung.", "Bei allgemeinen Gesetzen, Jugendschutz und persönlicher Ehre.", "Bei Meinungen, die der Mehrheit widersprechen.", "Bei politischen Themen."],
          a: 1,
          e: "Art. 5 Abs. 2 nennt diese Grenzen. Sie müssen ihrerseits verhältnismäßig ausgelegt werden, damit die Meinungsfreiheit nicht leerläuft."
        },
        {
          q: "Was ist Desinformation?",
          options: ["Jede Nachricht, die mir nicht gefällt.", "Die absichtliche Verbreitung falscher oder irreführender Informationen.", "Ein anderes Wort für eine Meinung.", "Eine Nachricht ohne Bild."],
          a: 1,
          e: "Desinformation ist nicht einfach ein Irrtum: Sie wird bewusst verbreitet, um zu täuschen, zu polarisieren oder Einfluss zu gewinnen."
        }
      ]
    },

    /* =====================================================
       7. SOZIALE MARKTWIRTSCHAFT
       ===================================================== */
    {
      id: "marktwirtschaft",
      title: "Markt und soziale Marktwirtschaft",
      short: "Warum kostet ein Brot, was es kostet – und was hat der Staat damit zu tun?",
      era: "wirtschaft",
      years: "Preise & Märkte",
      icon: "factory",
      level: 2,
      minutes: 32,
      intro: "Jeden Tag treffen wir wirtschaftliche Entscheidungen: Wir kaufen, sparen, arbeiten, wählen einen Beruf. Hinter diesen Entscheidungen steht ein System: die soziale Marktwirtschaft. Sie verbindet freie Märkte mit Regeln und sozialer Absicherung. Wer sie versteht, kann Debatten über Preise, Löhne und Staatsausgaben besser einordnen.",
      goals: [
        "Angebot, Nachfrage und Preisbildung erklären",
        "Wettbewerb, Monopole und Marktversagen unterscheiden",
        "die Idee der sozialen Marktwirtschaft erläutern",
        "die Rolle von Unternehmen und Tarifpartnern beschreiben"
      ],
      sections: [
        {
          h: "Wie ein Markt funktioniert",
          p: [
            "Ein Markt ist der Ort, an dem Anbieter und Nachfrager zusammentreffen. Anbieter wollen verkaufen, Nachfrager wollen kaufen. Der Preis bringt beide Seiten ins Gespräch: Ist er hoch, lohnt sich mehr Produktion, aber weniger Menschen kaufen. Ist er niedrig, kaufen mehr, aber die Produktion lohnt sich weniger.",
            "Im Gleichgewicht stimmen Angebot und Nachfrage überein. In der Realität ist dieses Gleichgewicht selten perfekt. Preise hängen auch von Erwartungen, Wetter, Energiepreisen, Steuern und Macht ab. Der Preis ist deshalb kein Naturgesetz, sondern ein Signal – und manchmal ein sehr lautes."
          ],
          term: { t: "Markt", d: "Das Zusammentreffen von Angebot und Nachfrage. Über den Preis wird ausgehandelt, welche Güter in welcher Menge produziert und gekauft werden." }
        },
        {
          h: "Wettbewerb und seine Grenzen",
          p: [
            "Wettbewerb soll Anbieter dazu bringen, besser und günstiger zu werden. Wer zu teuer ist, verliert Kundschaft. Das funktioniert aber nur, wenn es echte Alternativen gibt. Bei einem Monopol gibt es nur einen Anbieter; bei einem Kartell sprechen mehrere Anbieter Preise ab. Beides schwächt den Wettbewerb und schadet Verbrauchern.",
            "Der Staat greift deshalb ein: Das Bundeskartellamt prüft Fusionen und verbietet Preisabsprachen. Verbraucherschutz, Umweltauflagen und Mindeststandards sollen verhindern, dass Wettbewerb auf Kosten von Menschen oder Natur geht. Marktversagen entsteht auch bei öffentlichen Gütern, Umweltkosten und ungleicher Information."
          ],
          term: { t: "Marktversagen", d: "Situationen, in denen der freie Markt keine gesellschaftlich sinnvollen Ergebnisse liefert – etwa bei Monopolen, Umweltverschmutzung oder öffentlichen Gütern." }
        },
        {
          h: "Die soziale Marktwirtschaft",
          p: [
            "Die soziale Marktwirtschaft wurde nach dem Zweiten Weltkrieg in Westdeutschland entwickelt. Ludwig Erhard und Alfred Müller-Armack verbanden marktwirtschaftliche Freiheit mit sozialer Sicherung. Der Staat soll den Wettbewerb schützen, aber nicht die Preise zentral planen. Zugleich soll er diejenigen unterstützen, die nicht am Markt teilnehmen können.",
            "Das Modell ist ein Kompromiss: Es setzt auf Eigeninitiative und Leistung, aber auch auf Solidarität und Ausgleich. Kritiker sagen, der Ausgleich sei zu schwach; andere finden, der Staat greife zu stark ein. Die Debatte ist alt – und sie wird bei jeder Haushaltsdebatte neu geführt."
          ],
          quote: {
            t: "Wohlstand für alle heißt nicht, dass alle gleich viel haben, sondern dass alle die Chance haben, am Wohlstand teilzuhaben.",
            s: "frei formuliert nach Ludwig Erhard, Wohlstand für alle (1957)"
          }
        },
        {
          h: "Unternehmen und Arbeitswelt",
          p: [
            "Unternehmen kombinieren Produktionsfaktoren: Arbeit, Kapital, Boden und Wissen. Sie produzieren Güter und Dienstleistungen, schaffen Arbeitsplätze und zahlen Steuern. Aber sie stehen auch im Wettbewerb: Wer zu teuer produziert, verliert; wer zu wenig zahlt, verliert Fachkräfte. Unternehmen sind keine neutralen Maschinen, sondern soziale Orte.",
            "In Deutschland verhandeln Gewerkschaften und Arbeitgeberverbände Tarifverträge – das nennt man Tarifautonomie. Betriebsräte vertreten die Beschäftigten im Betrieb. Mitbestimmung und Tarifbindung sollen Machtungleichgewichte ausgleichen. Je schwächer die Tarifbindung, desto stärker hängt der Lohn von der einzelnen Verhandlungsposition ab."
          ],
          list: [
            "Arbeit, Kapital, Boden und Wissen",
            "Gewerkschaften und Arbeitgeberverbände",
            "Tarifvertrag und Betriebsrat",
            "Mitbestimmung als Gegengewicht"
          ]
        }
      ],
      merksatz: "Märkte koordinieren viele Entscheidungen ohne Zentrale – aber sie brauchen Regeln, damit Wettbewerb fair bleibt und niemand durchs Raster fällt.",
      source: {
        t: "Ludwig Erhard: Wohlstand für alle",
        text: "Die soziale Marktwirtschaft ist die Ordnung, die den freien Wettbewerb mit sozialem Ausgleich verbindet. Der Staat hat die Aufgabe, den Wettbewerb zu sichern und die Schwachen zu schützen. Er darf aber nicht glauben, er könne die wirtschaftliche Entwicklung besser lenken als die vielen Einzelentscheidungen der Menschen. Wohlstand entsteht aus Leistung, Initiative und Verantwortung – und er muss gerecht verteilt werden.",
        cite: "sinngemäß nach Ludwig Erhard, Wohlstand für alle (1957, für den Unterricht gekürzt)",
        q: "Welche doppelte Aufgabe hat der Staat nach diesem Verständnis der sozialen Marktwirtschaft?",
        a: "Der Staat soll den Wettbewerb schützen und die Schwachen unterstützen. Er soll also Regeln setzen, ohne die wirtschaftlichen Entscheidungen zentral zu lenken. Die Spannung zwischen beidem prägt die Debatte bis heute."
      },
      quiz: [
        {
          q: "Was passiert in der Regel, wenn die Nachfrage nach einem Gut stark steigt, das Angebot aber gleich bleibt?",
          options: ["Der Preis sinkt.", "Der Preis steigt.", "Der Preis bleibt immer gleich.", "Das Gut verschwindet vom Markt."],
          a: 1,
          e: "Bei knappem Angebot und hoher Nachfrage steigt der Preis. Er signalisiert den Anbietern, dass sich mehr Produktion lohnen könnte."
        },
        {
          q: "Was ist ein Kartell?",
          options: ["Ein staatliches Unternehmen.", "Eine Absprache mehrerer Anbieter, den Wettbewerb zu beschränken.", "Ein Verbraucherverband.", "Ein Gesetz zur Preisbildung."],
          a: 1,
          e: "Kartelle sprechen Preise, Mengen oder Märkte ab. Dadurch verlieren Verbraucher die Wahl zwischen echten Alternativen; Kartelle sind deshalb grundsätzlich verboten."
        },
        {
          q: "Was kennzeichnet die soziale Marktwirtschaft?",
          options: ["Der Staat legt alle Preise fest.", "Freier Wettbewerb wird mit sozialem Ausgleich verbunden.", "Es gibt keine Steuern.", "Unternehmen dürfen keine Gewinne machen."],
          a: 1,
          e: "Die soziale Marktwirtschaft verbindet marktwirtschaftliche Freiheit mit Regeln, Wettbewerbsschutz und sozialer Sicherung."
        },
        {
          q: "Welcher Produktionsfaktor fehlt in der Aufzählung: Arbeit, Kapital, Boden …?",
          options: ["Geld", "Wissen", "Steuern", "Werbung"],
          a: 1,
          e: "Wissen und Technologie gelten neben Arbeit, Kapital und Boden als wichtige Produktionsfaktoren – besonders in modernen Volkswirtschaften."
        },
        {
          q: "Was ist Tarifautonomie?",
          options: ["Die Freiheit, ohne Vertrag zu arbeiten.", "Das Recht von Gewerkschaften und Arbeitgebern, Löhne und Arbeitsbedingungen selbst zu verhandeln.", "Die Pflicht, den Mindestlohn staatlich festzulegen.", "Die Autonomie der Unternehmen von Steuern."],
          a: 1,
          e: "Tarifautonomie heißt: Der Staat legt nicht jeden Lohn fest. Gewerkschaften und Arbeitgeberverbände verhandeln Tarifverträge eigenständig."
        },
        {
          q: "Wann spricht man von Marktversagen?",
          options: ["Wenn ein Unternehmen pleitegeht.", "Wenn der Markt allein keine gesellschaftlich sinnvollen Ergebnisse erzielt.", "Wenn die Börse steigt.", "Wenn Verbraucher zu viel kaufen."],
          a: 1,
          e: "Marktversagen liegt vor, wenn Preise die wahren Kosten oder den Nutzen nicht widerspiegeln – etwa bei Umweltverschmutzung, Monopolen oder öffentlichen Gütern."
        }
      ]
    },

    /* =====================================================
       8. SOZIALSTAAT UND UNGLEICHHEIT
       ===================================================== */
    {
      id: "sozialstaat",
      title: "Sozialstaat und soziale Ungleichheit",
      short: "Wie viel Ausgleich braucht eine Gesellschaft – und wer zahlt dafür?",
      era: "wirtschaft",
      years: "Ausgleich",
      icon: "scale",
      level: 3,
      minutes: 30,
      intro: "Deutschland ist ein Sozialstaat. Das steht im Grundgesetz – und es prägt den Alltag: Krankenversicherung, Rente, Kindergeld, Arbeitslosengeld. Zugleich wächst die Debatte über Ungleichheit, Armut und die Frage, ob das System noch gerecht ist. Wer mitreden will, muss die Zahlen und die Prinzipien kennen.",
      goals: [
        "die fünf Säulen der Sozialversicherung benennen",
        "Versicherungs- und Fürsorgeprinzip unterscheiden",
        "Einkommens- und Vermögensungleichheit auseinanderhalten",
        "Argumente für und gegen mehr Umverteilung abwägen"
      ],
      sections: [
        {
          h: "Was der Sozialstaat leistet",
          p: [
            "Der Sozialstaat soll die Risiken des Lebens abfedern: Krankheit, Alter, Arbeitslosigkeit, Pflegebedürftigkeit und Unfälle. Er finanziert sich über Beiträge und Steuern. Das Ziel ist nicht Gleichheit, sondern Teilhabe: Niemand soll wegen eines Schicksalsschlags aus der Gesellschaft fallen.",
            "Artikel 20 Absatz 1 GG verpflichtet den Staat zum Sozialstaatsprinzip. Konkret wird es durch Gesetze: Sozialversicherungen, Bürgergeld, Wohngeld, Kindergeld, Bildungs- und Teilhabeleistungen. Der Sozialstaat ist deshalb kein einzelnes Amt, sondern ein Netz aus Ansprüchen, Verfahren und Institutionen."
          ],
          term: { t: "Sozialstaatsprinzip", d: "Die verfassungsrechtliche Verpflichtung des Staates, für soziale Sicherheit und einen Ausgleich gesellschaftlicher Gegensätze zu sorgen (Art. 20 Abs. 1, Art. 28 GG)." }
        },
        {
          h: "Versicherung und Fürsorge",
          p: [
            "Die gesetzliche Sozialversicherung folgt dem Versicherungsprinzip: Wer einzahlt, erhält im Bedarfsfall Leistungen. Die fünf Säulen sind Kranken-, Renten-, Arbeitslosen-, Pflege- und Unfallversicherung. Bei der Rente gilt das Umlageverfahren: Die Beiträge der Erwerbstätigen finanzieren die Renten der aktuellen Generation.",
            "Daneben steht das Fürsorgeprinzip: Leistungen, die aus Steuern finanziert werden und nicht von vorherigen Beiträgen abhängen – etwa Bürgergeld oder Hilfe zur Pflege. Sie sichern das Existenzminimum. Das Versicherungsprinzip belohnt Erwerbsbiografien, das Fürsorgeprinzip schützt alle. Beide zusammen ergeben den Sozialstaat, sind aber unterschiedlich legitimiert."
          ],
          list: [
            "Krankenversicherung",
            "Rentenversicherung",
            "Arbeitslosenversicherung",
            "Pflegeversicherung",
            "Unfallversicherung"
          ]
        },
        {
          h: "Ungleichheit messen",
          p: [
            "Ungleichheit hat viele Dimensionen: Einkommen, Vermögen, Bildung, Gesundheit, Wohnen. Einkommensungleichheit ist ungleicher verteilt als Vermögen; Vermögen wächst zudem durch Zinsen und Erbschaften oft schneller als Löhne. Der Gini-Koeffizient misst Ungleichheit auf einer Skala von 0 (alle gleich) bis 1 (einer hat alles).",
            "Die Armutsgefährdungsquote liegt in Deutschland seit Jahren bei etwa 14 bis 16 Prozent. Sie misst nicht absolute Armut, sondern wie viele Menschen weniger als 60 Prozent des mittleren Einkommens zur Verfügung haben. Solche Zahlen sind umstritten: Sie sagen nichts über Vermögen, Wohnkosten oder staatliche Leistungen aus. Trotzdem zeigen sie, wo Teilhabe gefährdet ist."
          ],
          term: { t: "Gini-Koeffizient", d: "Eine Kennzahl für Ungleichheit zwischen 0 und 1. Je höher der Wert, desto ungleicher sind Einkommen oder Vermögen verteilt." }
        },
        {
          h: "Die Debatte: wie viel Umverteilung?",
          p: [
            "Befürworter stärkerer Umverteilung argumentieren mit Chancengleichheit und Menschenwürde: Herkunft darf nicht über Bildung, Gesundheit und Teilhabe entscheiden. Sie verweisen auf die hohe Vermögenskonzentration und darauf, dass viele trotz Arbeit auf Unterstützung angewiesen sind.",
            "Gegner verweisen auf Leistungsanreize und Eigenverantwortung: Zu hohe Steuern und Abgaben könnten Investitionen und Arbeit bremsen. Zudem sei der Sozialstaat teuer und müsse generationengerecht finanziert werden. Beide Seiten haben empirische Argumente – die Frage ist am Ende auch eine normative: Welche Ungleichheit halten wir für gerechtfertigt?"
          ],
          quote: {
            t: "Freiheit ohne soziale Sicherheit ist für viele nur die Freiheit, zu verhungern.",
            s: "frei formuliert nach dem Sozialstaatsverständnis des Grundgesetzes"
          }
        }
      ],
      merksatz: "Der Sozialstaat sichert Teilhabe, nicht Gleichheit. Wie viel Ausgleich gerecht ist, bleibt eine politische Grundfrage – keine reine Rechenaufgabe.",
      source: {
        t: "Das Sozialstaatsprinzip im Grundgesetz",
        text: "Die Bundesrepublik Deutschland ist ein demokratischer und sozialer Bundesstaat. Die verfassungsmäßige Ordnung in den Ländern muss den Grundsätzen des republikanischen, demokratischen und sozialen Rechtsstaates im Sinne dieses Grundgesetzes entsprechen.",
        cite: "Grundgesetz, Art. 20 Abs. 1 und Art. 28 Abs. 1",
        q: "Warum ist das Sozialstaatsprinzip ein Verfassungsprinzip – und was folgt daraus für die Politik?",
        a: "Das Sozialstaatsprinzip ist Teil der unveränderbaren Ordnung. Es verpflichtet den Staat, soziale Sicherheit zu gewährleisten und Gegensätze auszugleichen. Wie das konkret geschieht, ist politisch umstritten und hängt von Mehrheiten, Finanzen und gesellschaftlichen Bedürfnissen ab."
      },
      quiz: [
        {
          q: "Welche fünf Säulen hat die gesetzliche Sozialversicherung?",
          options: ["Kranken-, Renten-, Arbeitslosen-, Pflege- und Unfallversicherung", "Kranken-, Auto-, Hausrat-, Lebens- und Haftpflichtversicherung", "Renten-, Bildungs-, Wohnungs-, Kinder- und Kulturversicherung", "Steuer-, Zoll-, Haushalts-, Schulden- und Finanzversicherung"],
          a: 0,
          e: "Die fünf Säulen sind Kranken-, Renten-, Arbeitslosen-, Pflege- und Unfallversicherung. Sie decken zentrale Lebensrisiken ab."
        },
        {
          q: "Was unterscheidet das Versicherungsprinzip vom Fürsorgeprinzip?",
          options: ["Versicherung gilt nur für Beamte, Fürsorge für alle.", "Versicherung beruht auf Beiträgen, Fürsorge auf Bedürftigkeit und Steuern.", "Fürsorge wird nur von Unternehmen gezahlt.", "Es gibt keinen Unterschied."],
          a: 1,
          e: "Beim Versicherungsprinzip entstehen Ansprüche durch Beiträge. Beim Fürsorgeprinzip entscheidet die Bedürftigkeit; die Leistungen werden aus Steuern finanziert."
        },
        {
          q: "Was misst der Gini-Koeffizient?",
          options: ["Die Inflationsrate", "Die Ungleichheit der Verteilung", "Die Höhe der Staatsverschuldung", "Die Arbeitslosenquote"],
          a: 1,
          e: "Der Gini-Koeffizient liegt zwischen 0 und 1. Je höher er ist, desto ungleicher sind Einkommen oder Vermögen verteilt."
        },
        {
          q: "Was bedeutet die Armutsgefährdungsquote?",
          options: ["Der Anteil der Menschen ohne Wohnung.", "Der Anteil der Menschen mit weniger als 60 Prozent des mittleren Einkommens.", "Der Anteil der Menschen, die keine Steuern zahlen.", "Der Anteil der Menschen ohne Schulabschluss."],
          a: 1,
          e: "Die Quote misst relative Armut: Wer deutlich weniger als das mittlere Einkommen hat, gilt als armutsgefährdet. Sie ist ein Indikator, keine vollständige Armutsmessung."
        },
        {
          q: "Warum steht die Rentenfinanzierung vor einer Herausforderung?",
          options: ["Weil immer mehr Menschen gleichzeitig in Rente gehen und weniger Beitragszahler nachkommen.", "Weil Rentner keine Steuern zahlen.", "Weil die Renten seit Jahren sinken.", "Weil es keine Rentenversicherung mehr gibt."],
          a: 0,
          e: "Der demografische Wandel verschiebt das Verhältnis von Beitragszahlern zu Rentnern. Das Umlageverfahren gerät dadurch unter Druck; Reformen sind ein Dauerthema."
        },
        {
          q: "Welches Argument sprechen Befürworter stärkerer Umverteilung an?",
          options: ["Herkunft darf nicht über Bildungschancen entscheiden.", "Sozialleistungen sollten abgeschafft werden.", "Steuern sollten für alle gleich sein, unabhängig vom Einkommen.", "Der Staat sollte alle Preise festlegen."],
          a: 0,
          e: "Chancengleichheit ist ein zentrales Argument: Wenn Herkunft die Bildung und Gesundheit bestimmt, ist die Gesellschaft nicht fair. Gegner betonen dagegen Leistungsanreize und Eigenverantwortung."
        }
      ]
    },

    /* =====================================================
       9. EUROPÄISCHE UNION
       ===================================================== */
    {
      id: "europa",
      title: "Die Europäische Union",
      short: "Wer entscheidet in Brüssel – und was hat das mit deinem Alltag zu tun?",
      era: "welt",
      years: "Brüssel & Straßburg",
      icon: "globe",
      level: 3,
      minutes: 32,
      intro: "Die EU ist kein ferner Verein: Sie bestimmt, wie dein Handy geladen wird, welche Daten Unternehmen speichern dürfen und wie sauber das Wasser sein muss. 27 Staaten haben sich zusammengeschlossen, um Frieden, Handel und gemeinsame Regeln zu organisieren. Doch wer hat in Brüssel eigentlich das Sagen?",
      goals: [
        "die wichtigsten EU-Institutionen und ihre Aufgaben benennen",
        "den Binnenmarkt und die vier Freiheiten erklären",
        "den Weg einer EU-Regel vom Vorschlag zum Gesetz beschreiben",
        "Chancen und Streitpunkte der EU beurteilen"
      ],
      sections: [
        {
          h: "Europa in deinem Alltag",
          p: [
            "Wenn du im Urlaub mit Euro bezahlst, ohne Geld zu wechseln, profitierst du vom Binnenmarkt. Wenn dein Handy ein einheitliches Ladekabel hat, steckt eine EU-Regel dahinter. Wenn Lebensmittel klar gekennzeichnet sein müssen oder Fluggäste bei Verspätung Entschädigung erhalten, sind das europäische Standards.",
            "Die EU wurde nach dem Zweiten Weltkrieg gegründet, um Krieg in Europa unwahrscheinlicher zu machen. Aus der Montanunion für Kohle und Stahl wurden die Europäischen Gemeinschaften und schließlich die Europäische Union. Frieden durch wirtschaftliche Verflechtung – das war die Idee, und sie hat über Jahrzehnte funktioniert."
          ],
          term: { t: "Europäische Union", d: "Ein Staatenverbund von 27 europäischen Ländern mit gemeinsamen Institutionen, gemeinsamem Binnenmarkt und gemeinsamen politischen Zielen." }
        },
        {
          h: "Wie die EU entstand",
          p: [
            "1951 gründeten sechs Staaten die Montanunion; 1957 folgten die Römischen Verträge mit der Europäischen Wirtschaftsgemeinschaft. 1992 schuf der Vertrag von Maastricht die Europäische Union, 1999 wurde der Euro eingeführt, 2004 traten zehn Staaten gleichzeitig bei. 2009 machte der Vertrag von Lissabon das Europäische Parlament deutlich stärker.",
            "Die EU ist kein Bundesstaat und kein bloßer Staatenbund. Sie hat eigene Organe, eigene Rechtsetzung und eine eigene Gerichtsbarkeit – aber die Mitgliedstaaten bleiben souverän. Kompetenzen sind geteilt: In manchen Bereichen entscheidet die EU allein, in anderen nur gemeinsam mit den Staaten, in vielen gar nicht."
          ],
          list: [
            "1951 – Montanunion",
            "1957 – Römische Verträge",
            "1992 – Maastricht",
            "1999 – Euro",
            "2004 – Osterweiterung",
            "2009 – Vertrag von Lissabon"
          ]
        },
        {
          h: "Wer macht EU-Politik?",
          p: [
            "Die Europäische Kommission schlägt Gesetze vor und überwacht ihre Einhaltung. Das Europäische Parlament wird direkt gewählt und entscheidet gemeinsam mit dem Rat der EU über die meisten Gesetze. Der Rat der EU besteht aus den Fachministern der Mitgliedstaaten; der Europäische Rat versammelt die Staats- und Regierungschefs und legt die Leitlinien fest.",
            "Der Europäische Gerichtshof in Luxemburg wacht über die Auslegung des EU-Rechts, die Europäische Zentralbank über den Euro und die Preisstabilität. Diese Institutionen sind keine Konkurrenz zur nationalen Politik, sondern mit ihr verschränkt. Europäische Richtlinien müssen in nationales Recht übersetzt werden; Verordnungen gelten unmittelbar."
          ],
          term: { t: "Richtlinie und Verordnung", d: "Eine Richtlinie legt ein Ziel fest, das die Mitgliedstaaten in eigenes Recht umsetzen. Eine Verordnung gilt unmittelbar in allen Mitgliedstaaten." }
        },
        {
          h: "Binnenmarkt und Streitpunkte",
          p: [
            "Der Binnenmarkt beruht auf vier Freiheiten: Waren, Personen, Dienstleistungen und Kapital dürfen sich frei bewegen. Das schafft große Märkte, mehr Auswahl und günstigere Preise. Es setzt aber auch voraus, dass Standards angeglichen werden – bei Umwelt, Verbraucherschutz, Datenschutz und Arbeitssicherheit.",
            "Die EU ist umstritten. Kritiker bemängeln Bürokratie, demokratische Distanz und Macht der Kommission. Befürworter verweisen auf Frieden, Rechtsgemeinschaft und die Fähigkeit, große Probleme wie Klimawandel oder Handel gemeinsam anzugehen. Der Brexit zeigt, dass Austritt möglich ist – aber auch, wie eng die wirtschaftlichen Folgen sind. Die Debatte über ein „Europa der unterschiedlichen Geschwindigkeiten“ wird lauter."
          ],
          quote: {
            t: "Europa wird nicht in einem Zug geschaffen und nicht nach einem einzigen Plan, sondern durch konkrete Errungenschaften.",
            s: "frei formuliert nach der Schuman-Erklärung (1950)"
          }
        }
      ],
      merksatz: "Die EU ist ein Rechtsraum mit gemeinsamen Regeln – kein Superstaat. Wer mitreden will, muss wissen, welche Ebene wofür zuständig ist.",
      source: {
        t: "Die Werte und Ziele der Europäischen Union",
        text: "Die Werte, auf die sich die Union gründet, sind die Achtung der Menschenwürde, Freiheit, Demokratie, Gleichheit, Rechtsstaatlichkeit und die Wahrung der Menschenrechte einschließlich der Rechte der Personen, die Minderheiten angehören. Die Union verfolgt das Ziel, den Frieden, ihre Werte und das Wohlergehen ihrer Völker zu fördern.",
        cite: "Vertrag über die Europäische Union, Art. 2 und Art. 3 Abs. 1 (übersetzt)",
        q: "Warum nennt der EU-Vertrag Werte vor konkreten Politikzielen?",
        a: "Die Werte bilden die Grundlage, auf der alle Einzelentscheidungen beruhen sollen. Sie sind nicht bloß Prosa: Bei schweren Verstößen kann die EU Rechte eines Mitgliedstaats aussetzen. Zugleich zeigt die Praxis, dass die Durchsetzung dieser Werte umstritten bleibt."
      },
      quiz: [
        {
          q: "Welche Institution schlägt in der Regel EU-Gesetze vor?",
          options: ["Das Europäische Parlament", "Die Europäische Kommission", "Der Europäische Rat", "Der Europäische Gerichtshof"],
          a: 1,
          e: "Die Kommission hat das Initiativrecht. Parlament und Rat der EU entscheiden dann gemeinsam über den Vorschlag."
        },
        {
          q: "Was sind die vier Freiheiten des Binnenmarkts?",
          options: ["Freiheit, Gleichheit, Brüderlichkeit, Solidarität", "Waren, Personen, Dienstleistungen und Kapital", "Reisen, Wohnen, Arbeiten, Studieren", "Handel, Zoll, Steuern, Wahlen"],
          a: 1,
          e: "Die vier Grundfreiheiten sind der freie Verkehr von Waren, Personen, Dienstleistungen und Kapital innerhalb der EU."
        },
        {
          q: "Wer wählt das Europäische Parlament?",
          options: ["Die nationalen Parlamente", "Die Bürgerinnen und Bürger der Mitgliedstaaten direkt", "Die Europäische Kommission", "Der Europäische Rat"],
          a: 1,
          e: "Das Europäische Parlament wird seit 1979 direkt gewählt. Es ist die einzige direkt legitimierte Institution der EU."
        },
        {
          q: "Was ist der Unterschied zwischen Richtlinie und Verordnung?",
          options: ["Eine Richtlinie gilt nur für Beamte, eine Verordnung für alle.", "Eine Richtlinie muss in nationales Recht umgesetzt werden, eine Verordnung gilt unmittelbar.", "Eine Verordnung ist nur eine Empfehlung.", "Es gibt keinen Unterschied."],
          a: 1,
          e: "Richtlinien setzen Ziele, die die Staaten umsetzen müssen. Verordnungen gelten direkt in allen Mitgliedstaaten, ohne nationale Umsetzung."
        },
        {
          q: "Welches Organ entscheidet über die Auslegung des EU-Rechts?",
          options: ["Der Europäische Gerichtshof", "Die Europäische Zentralbank", "Das Europäische Parlament", "Der Rat der EU"],
          a: 0,
          e: "Der Europäische Gerichtshof in Luxemburg sorgt für die einheitliche Auslegung und Anwendung des EU-Rechts."
        },
        {
          q: "Welche Aussage über die EU ist sachlich richtig?",
          options: ["Die EU ist ein Bundesstaat mit einer eigenen Armee.", "Die EU ist ein Staatenverbund mit gemeinsamen Organen und geteilten Zuständigkeiten.", "Alle EU-Staaten haben dieselben Steuern.", "Die EU kann jedem Staat den Austritt verbieten."],
          a: 1,
          e: "Die EU ist weder Bundesstaat noch reiner Staatenbund. Sie hat eigene Organe und Rechtsetzung, aber die Mitgliedstaaten bleiben eigenständig."
        }
      ]
    },

    /* =====================================================
       10. GLOBALISIERUNG UND NACHHALTIGKEIT
       ===================================================== */
    {
      id: "globalisierung",
      title: "Globalisierung und Nachhaltigkeit",
      short: "Wie hängen ein Handy, ein T-Shirt und das Klima zusammen?",
      era: "welt",
      years: "Handel & Klima",
      icon: "leaf",
      level: 3,
      minutes: 32,
      intro: "Dein Handy enthält Rohstoffe aus mehreren Kontinenten, dein T-Shirt wird oft in Asien genäht, deine Tomaten kommen im Winter aus Spanien. Globalisierung bedeutet, dass Waren, Kapital, Informationen und Menschen über Grenzen hinweg miteinander verbunden sind. Das schafft Wohlstand – und neue Probleme.",
      goals: [
        "Dimensionen der Globalisierung unterscheiden",
        "Chancen und Risiken internationaler Arbeitsteilung abwägen",
        "das Prinzip nachhaltiger Entwicklung erklären",
        "einen Zielkonflikt zwischen Wohlstand, Umwelt und Gerechtigkeit beurteilen"
      ],
      sections: [
        {
          h: "Was Globalisierung bedeutet",
          p: [
            "Globalisierung ist kein einzelner Prozess, sondern ein Bündel: Handel mit Gütern, grenzüberschreitende Investitionen, digitale Kommunikation, Migration und kultureller Austausch. Unternehmen organisieren Produktion über Länder hinweg, weil dort bestimmte Fähigkeiten, Rohstoffe oder Kosten günstiger sind.",
            "Die Welt ist dadurch enger geworden – aber nicht gleichmäßig. Große Städte sind stärker vernetzt als ländliche Regionen, manche Berufe profitieren mehr als andere. Globalisierung ist deshalb keine neutrale Entwicklung: Sie verteilt Chancen und Risiken unterschiedlich."
          ],
          term: { t: "Globalisierung", d: "Die zunehmende weltweite Verflechtung von Wirtschaft, Kommunikation, Politik und Kultur – mit grenzüberschreitenden Strömen von Waren, Kapital, Daten und Menschen." }
        },
        {
          h: "Handel und Lieferketten",
          p: [
            "Internationale Arbeitsteilung kann Effizienz steigern: Ein Land spezialisiert sich auf das, was es gut und günstig kann, und tauscht mit anderen. Das kann Preise senken und Wohlstand erhöhen. Doch Spezialisierung macht auch abhängig – etwa wenn lebenswichtige Medikamente oder Halbleiter nur an wenigen Orten produziert werden.",
            "Lieferketten sind oft lang und undurchsichtig. Ein T-Shirt kann Baumwolle aus Indien, Stoff aus der Türkei und Näharbeit in Bangladesch enthalten. Wer Arbeitsbedingungen und Umweltstandards verbessern will, muss entlang der gesamten Kette ansetzen – mit Gesetzen, Siegeln, Kontrollen und Kaufentscheidungen. Einfache Lösungen gibt es selten."
          ],
          list: [
            "Rohstoffe – Abbau und Transport",
            "Vorprodukte – Verarbeitung",
            "Montage – oft in Niedriglohnländern",
            "Handel – Zölle, Schiffe, Lager",
            "Konsum – und Entsorgung"
          ]
        },
        {
          h: "Gewinner und Verlierer",
          p: [
            "Globalisierung hat Millionen Menschen aus Armut geholfen, vor allem in Asien. Gleichzeitig sind in manchen Regionen Industriejobs verloren gegangen, und die Schere zwischen Arm und Reich ist in vielen Ländern gewachsen. Wer über Globalisierung spricht, muss beides sagen: die Erfolge und die Verwerfungen.",
            "Kritik richtet sich auch an die Macht von Konzernen und an Steueroasen. Wenn Unternehmen Gewinne dorthin verschieben, wo sie kaum Steuern zahlen, fehlt Geld für Schulen, Gesundheit und Infrastruktur. Internationale Zusammenarbeit soll das verhindern – doch die Regeln sind oft langsamer als die Wirtschaft."
          ],
          quote: {
            t: "Entwicklung ist nachhaltig, wenn sie die Bedürfnisse der Gegenwart befriedigt, ohne die Möglichkeiten künftiger Generationen zu gefährden.",
            s: "Brundtland-Bericht, 1987 (übersetzt)"
          }
        },
        {
          h: "Nachhaltigkeit als Maßstab",
          p: [
            "Nachhaltigkeit hat drei Dimensionen: Wirtschaft, Umwelt und Soziales. Eine Lösung ist nur nachhaltig, wenn sie nicht auf Kosten einer der drei geht. Die 17 Ziele für nachhaltige Entwicklung der Vereinten Nationen (SDGs) übersetzen das in konkrete Aufgaben: keine Armut, gute Bildung, sauberes Wasser, bezahlbare Energie, Klimaschutz.",
            "Das Pariser Klimaabkommen von 2015 will die Erderwärmung deutlich unter zwei Grad halten, möglichst bei 1,5 Grad. Jedes Land legt eigene Beiträge vor. Die Umsetzung ist freiwillig und wird politisch kontrolliert – ein Kompromiss zwischen Souveränität und gemeinsamer Verantwortung. Klimapolitik ist deshalb ein Musterfall für das Dilemma der Globalisierung: Niemand kann es allein lösen, aber alle müssen mitmachen."
          ],
          term: { t: "Nachhaltigkeit", d: "Ein Prinzip, das wirtschaftliche Leistungsfähigkeit, soziale Gerechtigkeit und den Schutz der natürlichen Lebensgrundlagen so verbindet, dass auch künftige Generationen leben können." }
        }
      ],
      merksatz: "Globalisierung ist kein Schicksal, sondern eine politische Gestaltungsaufgabe: Sie braucht offene Märkte, faire Regeln und ökologische Grenzen.",
      source: {
        t: "Der Brundtland-Bericht: Nachhaltige Entwicklung",
        text: "Nachhaltige Entwicklung ist Entwicklung, die die Bedürfnisse der Gegenwart befriedigt, ohne die Fähigkeit künftiger Generationen zu gefährden, ihre eigenen Bedürfnisse zu befriedigen. Sie enthält zwei Schlüsselbegriffe: den Begriff der Bedürfnisse, insbesondere der Grundbedürfnisse der Ärmsten, und die Idee der Grenzen, die der Stand der Technik und die gesellschaftliche Organisation der Umwelt setzen.",
        cite: "Weltkommission für Umwelt und Entwicklung, Unsere gemeinsame Zukunft (1987, übersetzt und gekürzt)",
        q: "Warum verbindet der Bericht Nachhaltigkeit mit Armut – und nicht nur mit Umwelt?",
        a: "Weil ökologische Grenzen und soziale Gerechtigkeit zusammenhängen: Wer arm ist, kann oft nicht umweltfreundlich handeln und leidet stärker unter Folgen von Klimawandel und Umweltzerstörung. Nachhaltigkeit verlangt deshalb beides – ökologische Tragfähigkeit und die Befriedigung von Grundbedürfnissen."
      },
      quiz: [
        {
          q: "Was ist Globalisierung?",
          options: ["Die Abschaffung aller Grenzen.", "Die zunehmende weltweite Verflechtung von Wirtschaft, Kommunikation und Kultur.", "Der Beitritt aller Staaten zur EU.", "Die Auslagerung aller Fabriken."],
          a: 1,
          e: "Globalisierung ist ein Sammelbegriff für grenzüberschreitende Verflechtungen – wirtschaftlich, digital, kulturell und politisch."
        },
        {
          q: "Welcher Vorteil internationaler Arbeitsteilung wird häufig genannt?",
          options: ["Alle Länder werden gleich reich.", "Spezialisierung kann Effizienz und Wohlstand steigern.", "Es gibt keine Abhängigkeiten mehr.", "Umweltstandards steigen automatisch."],
          a: 1,
          e: "Arbeitsteilung kann Produktion verbilligen und Wohlstand schaffen. Sie erzeugt aber auch Abhängigkeiten und kann Verlierer zurücklassen."
        },
        {
          q: "Was beschreibt eine Lieferkette?",
          options: ["Den Weg eines Produkts von den Rohstoffen bis zum Konsum.", "Die Kette der Parteien in einer Koalition.", "Die Reihenfolge der EU-Institutionen.", "Den Transport von Geld zwischen Banken."],
          a: 0,
          e: "Die Lieferkette umfasst alle Schritte: Rohstoffgewinnung, Verarbeitung, Montage, Handel, Transport und Entsorgung."
        },
        {
          q: "Was sind die drei Dimensionen der Nachhaltigkeit?",
          options: ["Wirtschaft, Umwelt, Soziales", "Politik, Militär, Kultur", "Steuern, Zölle, Subventionen", "Vergangenheit, Gegenwart, Zukunft"],
          a: 0,
          e: "Nachhaltige Entwicklung verbindet wirtschaftliche Leistungsfähigkeit, ökologische Tragfähigkeit und soziale Gerechtigkeit."
        },
        {
          q: "Was will das Pariser Klimaabkommen erreichen?",
          options: ["Die Erderwärmung deutlich unter zwei Grad halten, möglichst bei 1,5 Grad.", "Alle Kohlekraftwerke sofort abschalten.", "Ein weltweites Tempolimit einführen.", "Den Welthandel abschaffen."],
          a: 0,
          e: "Das Abkommen nennt das Temperaturziel; die konkreten Beiträge legen die Staaten selbst fest. Die Umsetzung ist deshalb politisch umstritten."
        },
        {
          q: "Warum ist Klimapolitik ein globales Koordinationsproblem?",
          options: ["Weil das Klima nur in Europa existiert.", "Weil Treibhausgase weltweit wirken und kein Staat sie allein wirksam begrenzen kann.", "Weil nur die EU Gesetze machen darf.", "Weil Klimaschutz kein wirtschaftliches Thema ist."],
          a: 1,
          e: "Treibhausgase verteilen sich über die ganze Atmosphäre. Ein Staat allein kann das Klima nicht retten; es braucht gemeinsame Regeln und faire Lastenteilung."
        }
      ]
    }

  ],

  videos: [
    {
      id: "was-ist-politik",
      no: "01",
      title: "Was ist Politik?",
      sub: "Öffentliche Angelegenheiten, Interessen und die Kunst des Kompromisses – in gut anderthalb Minuten.",
      dur: "1:21",
      poster: "assets/videos/was-ist-politik.jpg",
      src: "assets/videos/was-ist-politik.mp4",
      topic: "was-ist-politik",
      tags: ["Grundlagen", "Macht", "Kompromiss"]
    },
    {
      id: "bundestag",
      no: "02",
      title: "So funktioniert der Bundestag",
      sub: "Welche Aufgaben das Parlament hat – von der Gesetzgebung bis zur Kontrolle der Regierung.",
      dur: "1:18",
      poster: "assets/videos/bundestag.jpg",
      src: "assets/videos/bundestag.mp4",
      topic: "politisches-system",
      tags: ["Parlament", "Gesetzgebung", "Opposition"]
    },
    {
      id: "markt-und-preis",
      no: "03",
      title: "Markt und Preis",
      sub: "Warum Preise steigen und fallen – und warum der Staat den Wettbewerb schützt.",
      dur: "1:21",
      poster: "assets/videos/markt-und-preis.jpg",
      src: "assets/videos/markt-und-preis.mp4",
      topic: "marktwirtschaft",
      tags: ["Angebot", "Nachfrage", "Wettbewerb"]
    },
    {
      id: "europa",
      no: "04",
      title: "Die Europäische Union",
      sub: "Wer in Brüssel entscheidet, was der Binnenmarkt bedeutet und warum Europa deinen Alltag prägt.",
      dur: "1:21",
      poster: "assets/videos/europa.jpg",
      src: "assets/videos/europa.mp4",
      topic: "europa",
      tags: ["EU", "Binnenmarkt", "Demokratie"]
    }
  ],

  timeline: [
    { y: "1215", d: "Mittelalter", t: "Die Magna Carta", x: "Englische Barone erzwingen vom König Rechte und Verfahren. Die Magna Carta begrenzt erstmals die Willkür der Krone und gilt als früher Vorläufer moderner Grundrechte.", tag: "Recht", era: "demokratie", topic: "demokratie-rechtsstaat" },
    { y: "1516", d: "Renaissance", t: "Thomas Morus: „Utopia“", x: "Morus entwirft eine erfundene Gesellschaft, in der Güter geteilt und Ämter begrenzt sind. Die „Utopie“ wird zum Denkmodell für politische Alternativen – und für die Frage, wer über sie entscheiden darf.", tag: "Werk", era: "demokratie", topic: "was-ist-politik" },
    { y: "1651", d: "Frühe Neuzeit", t: "Hobbes: „Leviathan“", x: "Nach dem englischen Bürgerkrieg beschreibt Hobbes den Naturzustand als Krieg aller gegen alle. Menschen schließen einen Vertrag und geben Macht an einen Souverän ab, um Frieden zu sichern – ein früher Beitrag zur Staatsphilosophie.", tag: "Werk", era: "demokratie", topic: "demokratie-rechtsstaat" },
    { y: "1689", d: "Aufklärung", t: "Bill of Rights in England", x: "Das Parlament stärkt seine Rechte gegenüber dem König: keine Steuern ohne Zustimmung, keine willkürliche Verhaftung. Die Bill of Rights wird zum Vorbild für Verfassungen und Bürgerrechte.", tag: "Recht", era: "demokratie", topic: "grundrechte" },
    { y: "1748", d: "Aufklärung", t: "Montesquieu: „Vom Geist der Gesetze“", x: "Montesquieu entwickelt die Idee der Gewaltenteilung: Gesetzgebung, Ausführung und Rechtsprechung sollen getrennt sein, damit Macht Macht begrenzt. Das Prinzip prägt moderne Verfassungen bis heute.", tag: "Werk", era: "demokratie", topic: "demokratie-rechtsstaat" },
    { y: "1776", d: "Aufklärung", t: "Adam Smith: „Der Wohlstand der Nationen“", x: "Smith erklärt, wie Arbeitsteilung und Märkte Wohlstand erzeugen. Sein Bild von der „unsichtbaren Hand“ wird zur Grundlage liberaler Wirtschaftspolitik – und zum Streitpunkt über die Rolle des Staates.", tag: "Werk", era: "wirtschaft", topic: "marktwirtschaft" },
    { y: "1776", d: "Aufklärung", t: "Amerikanische Unabhängigkeitserklärung", x: "Die Erklärung proklamiert, dass alle Menschen gleich geschaffen seien und unveräußerliche Rechte besitzen. Sie wird zum Vorbild für Menschenrechtserklärungen – obwohl Sklaverei zunächst weiterbesteht.", tag: "Politik", era: "demokratie", topic: "grundrechte" },
    { y: "1789", d: "Revolution", t: "Erklärung der Menschen- und Bürgerrechte", x: "Die Französische Nationalversammlung erklärt Freiheit, Gleichheit und Volkssouveränität zu Grundprinzipien. Die Rechte sind universal formuliert, gelten aber zunächst nicht für Frauen und Sklaven.", tag: "Politik", era: "demokratie", topic: "grundrechte" },
    { y: "1848", d: "Industrialisierung", t: "„Manifest der Kommunistischen Partei“", x: "Marx und Engels beschreiben die Klassengesellschaft und fordern die Aufhebung des Privateigentums an Produktionsmitteln. Ihr Werk wird zur Grundlage sozialistischer Bewegungen – und zu einem Streitfall über Gerechtigkeit.", tag: "Werk", era: "wirtschaft", topic: "sozialstaat" },
    { y: "1848", d: "Revolution", t: "Märzrevolution in Deutschland", x: "Bürger fordern Freiheit, Verfassung und nationale Einheit. Die Nationalversammlung in der Paulskirche entwirft eine Verfassung mit Grundrechten – sie scheitert, doch die Ideen wirken weiter.", tag: "Ereignis", era: "demokratie", topic: "demokratie-rechtsstaat" },
    { y: "1863", d: "Industrialisierung", t: "Gründung des Allgemeinen Deutschen Arbeitervereins", x: "Ferdinand Lassalle gründet eine der ersten Arbeiterorganisationen. Aus ihr geht die SPD hervor – die älteste noch bestehende Partei Deutschlands.", tag: "Partei", era: "mitbestimmung", topic: "wahlen" },
    { y: "1918", d: "Erster Weltkrieg", t: "Wahlrecht für Frauen in Deutschland", x: "Nach dem Ende des Kaiserreichs erhalten Frauen das aktive und passive Wahlrecht. Bei der Wahl zur Nationalversammlung 1919 können sie erstmals wählen – ein Meilenstein der Demokratie.", tag: "Recht", era: "mitbestimmung", topic: "wahlen" },
    { y: "1919", d: "Weimarer Republik", t: "Weimarer Verfassung", x: "Die erste deutsche Demokratie entsteht. Sie ist fortschrittlich – mit Grundrechten und Frauenwahlrecht –, aber politisch instabil: Regierungen wechseln oft, extreme Parteien gewinnen an Einfluss.", tag: "Verfassung", era: "demokratie", topic: "demokratie-rechtsstaat" },
    { y: "1929", d: "Weltwirtschaftskrise", t: "Börsenkrach und Massenarbeitslosigkeit", x: "Die Weltwirtschaftskrise trifft Deutschland hart. Millionen verlieren Arbeit und Vertrauen in die Demokratie. Die NSDAP nutzt die Not für ihren Aufstieg.", tag: "Wirtschaft", era: "wirtschaft", topic: "sozialstaat" },
    { y: "1933", d: "Nationalsozialismus", t: "Die Machtergreifung", x: "Mit der Ernennung Hitlers zum Reichskanzler beginnt die Zerstörung der Demokratie. Grundrechte werden ausgesetzt, Parteien verboten, Wahlen zu Scheinverfahren. 1945 endet die Diktatur mit dem Krieg.", tag: "Ereignis", era: "demokratie", topic: "demokratie-rechtsstaat" },
    { y: "1945", d: "Nachkriegszeit", t: "Gründung der Vereinten Nationen", x: "Nach dem Zweiten Weltkrieg gründen 51 Staaten die UNO. Sie soll Frieden sichern und internationale Zusammenarbeit organisieren – ein Versuch, aus der Katastrophe eine Lehre zu ziehen.", tag: "Institution", era: "welt", topic: "globalisierung" },
    { y: "1948", d: "Nachkriegszeit", t: "Allgemeine Erklärung der Menschenrechte", x: "Die UN verabschieden 30 Artikel, die Würde, Freiheit und Gleichheit aller Menschen sichern sollen. Die Erklärung reagiert auf die Verbrechen des Krieges und wird zum globalen Referenztext.", tag: "Menschenrechte", era: "demokratie", topic: "grundrechte" },
    { y: "1948", d: "Nachkriegszeit", t: "Beginn der sozialen Marktwirtschaft", x: "Ludwig Erhard und Alfred Müller-Armack verbinden Marktwirtschaft mit sozialem Ausgleich. Die Währungsreform und die Liberalisierung der Preise markieren den Start – Wohlstand wächst, aber nicht für alle gleich.", tag: "Wirtschaft", era: "wirtschaft", topic: "marktwirtschaft" },
    { y: "1949", d: "Nachkriegszeit", t: "Das Grundgesetz tritt in Kraft", x: "Die Bundesrepublik entsteht. Das Grundgesetz stellt die Menschenwürde an die erste Stelle, bindet alle Gewalt an die Grundrechte und macht die Demokratie wehrhaft. 1990 wird es Verfassung des wiedervereinigten Deutschlands.", tag: "Verfassung", era: "demokratie", topic: "grundrechte" },
    { y: "1949", d: "Kalter Krieg", t: "Gründung der NATO", x: "Westliche Staaten schließen ein Militärbündnis zur gegenseitigen Verteidigung. Die NATO wird zum zentralen Pfeiler der Sicherheitspolitik – und zum Gegenstand politischer Debatten über Abschreckung und Frieden.", tag: "Bündnis", era: "welt", topic: "globalisierung" },
    { y: "1951", d: "Nachkriegszeit", t: "Montanunion", x: "Sechs Staaten legen ihre Kohle- und Stahlproduktion unter eine gemeinsame Behörde. Die Montanunion macht Krieg zwischen den Mitgliedern wirtschaftlich unmöglich – der erste Schritt zur europäischen Integration.", tag: "Europa", era: "welt", topic: "europa" },
    { y: "1957", d: "Nachkriegszeit", t: "Römische Verträge", x: "Sechs Staaten gründen die Europäische Wirtschaftsgemeinschaft. Sie schaffen einen gemeinsamen Markt und gemeinsame Institutionen – die Grundlage der heutigen EU.", tag: "Europa", era: "welt", topic: "europa" },
    { y: "1961", d: "Kalter Krieg", t: "Der Bau der Berliner Mauer", x: "Die DDR riegelt West-Berlin ab. Die Mauer trennt Familien und symbolisiert die Teilung Europas. Ihr Fall 1989 wird zum Wendepunkt der deutschen und europäischen Geschichte.", tag: "Ereignis", era: "welt", topic: "globalisierung" },
    { y: "1979", d: "Europäische Integration", t: "Erste Direktwahl des Europäischen Parlaments", x: "Bürgerinnen und Bürger wählen erstmals direkt ihre Abgeordneten in Straßburg und Brüssel. Das Parlament gewinnt damit demokratische Legitimation – seine Macht wird später schrittweise ausgebaut.", tag: "Europa", era: "mitbestimmung", topic: "wahlen" },
    { y: "1989", d: "Wende", t: "Der Fall der Berliner Mauer", x: "Nach Protesten und Montagsdemonstrationen öffnet die DDR die Grenzen. Die Mauer fällt, die Wiedervereinigung wird möglich. Die friedliche Revolution zeigt, wie Bürgerbewegungen Politik verändern können.", tag: "Ereignis", era: "demokratie", topic: "demokratie-rechtsstaat" },
    { y: "1990", d: "Wiedervereinigung", t: "Deutschland wird wieder ein Staat", x: "Die DDR tritt der Bundesrepublik bei. Das Grundgesetz gilt nun für ganz Deutschland. Die wirtschaftliche und soziale Angleichung der beiden Landesteile bleibt eine langfristige Aufgabe.", tag: "Ereignis", era: "demokratie", topic: "sozialstaat" },
    { y: "1992", d: "Europäische Integration", t: "Vertrag von Maastricht", x: "Die Europäische Union entsteht. Der Vertrag schafft eine gemeinsame Währung, eine gemeinsame Außenpolitik und eine Unionsbürgerschaft. Die EU wird damit mehr als eine reine Wirtschaftsgemeinschaft.", tag: "Europa", era: "welt", topic: "europa" },
    { y: "1999", d: "Europäische Integration", t: "Der Euro wird Buchgeld", x: "Elf Staaten führen den Euro als Buchwährung ein. Drei Jahre später kommt das Bargeld. Die gemeinsame Währung erleichtert Handel und Reisen, nimmt den Staaten aber auch einen Teil ihrer Geldpolitik.", tag: "Europa", era: "wirtschaft", topic: "europa" },
    { y: "2004", d: "Europäische Integration", t: "Die EU-Osterweiterung", x: "Zehn Staaten, vor allem aus Mittel- und Osteuropa, treten der EU bei. Der Binnenmarkt wächst, zugleich entstehen neue Spannungen um Löhne, Migration und Rechtsstaatlichkeit.", tag: "Europa", era: "welt", topic: "europa" },
    { y: "2008", d: "Finanzkrise", t: "Die Weltfinanzkrise", x: "Nach dem Zusammenbruch der US-Immobilienblase geraten Banken weltweit in Not. Staaten retten Banken mit Milliarden. Die Krise zeigt, wie eng Finanzmärkte verbunden sind – und wie teuer Marktversagen werden kann.", tag: "Wirtschaft", era: "wirtschaft", topic: "marktwirtschaft" },
    { y: "2009", d: "Europäische Integration", t: "Vertrag von Lissabon", x: "Die EU reformiert ihre Institutionen: Das Europäische Parlament wird gestärkt, ein ständiger Präsident des Europäischen Rates eingeführt und die Charta der Grundrechte verbindlich. Die EU wird handlungsfähiger – und komplexer.", tag: "Europa", era: "welt", topic: "europa" },
    { y: "2015", d: "Gegenwart", t: "Pariser Klimaabkommen", x: "Fast alle Staaten verpflichten sich, die Erderwärmung deutlich unter zwei Grad zu halten. Die freiwilligen Zusagen werfen die Frage auf, wie verbindlich globale Gerechtigkeit sein kann.", tag: "Klima", era: "welt", topic: "globalisierung" },
    { y: "2015", d: "Gegenwart", t: "UN-Ziele für nachhaltige Entwicklung", x: "Die Staatengemeinschaft beschließt 17 SDGs: keine Armut, gute Bildung, sauberes Wasser, bezahlbare Energie, Klimaschutz. Die Ziele verbinden soziale, ökologische und wirtschaftliche Entwicklung.", tag: "Politik", era: "welt", topic: "globalisierung" },
    { y: "2016", d: "Gegenwart", t: "Brexit-Referendum", x: "Eine knappe Mehrheit der Briten stimmt für den Austritt aus der EU. 2020 verlässt das Vereinigte Königreich die Union. Der Brexit zeigt, wie umstritten die EU ist – und wie schwer ein Austritt wirtschaftlich ist.", tag: "Europa", era: "welt", topic: "europa" },
    { y: "2019", d: "Gegenwart", t: "Fridays for Future", x: "Schülerinnen und Schüler streiken weltweit für mehr Klimaschutz. Die Bewegung verschiebt die Debatte von individueller Schuld zu politischer Verantwortung und generationeller Gerechtigkeit.", tag: "Bewegung", era: "welt", topic: "globalisierung" },
    { y: "2020", d: "Gegenwart", t: "Die Corona-Pandemie", x: "Staaten schließen Grenzen, verhängen Lockdowns und stützen Wirtschaft und Gesundheitssysteme mit Milliarden. Die Krise zeigt, wie stark Staat, Märkte und globale Lieferketten voneinander abhängen.", tag: "Krise", era: "wirtschaft", topic: "sozialstaat" },
    { y: "2022", d: "Gegenwart", t: "Russlands Angriff auf die Ukraine", x: "Der Angriffskrieg verändert die europäische Sicherheitspolitik. Energiepreise steigen, Abhängigkeiten von russischem Gas werden sichtbar, und Deutschland diskutiert über Verteidigung und Zeitenwende.", tag: "Sicherheit", era: "welt", topic: "globalisierung" },
    { y: "2023", d: "Gegenwart", t: "Wahlrechtsreform in Deutschland", x: "Der Bundestag begrenzt seine Größe auf 630 Sitze und ändert die Sitzverteilung. Die Reform soll Überhangmandate verhindern – und wirft neue Fragen der Wahlgleichheit auf.", tag: "Recht", era: "mitbestimmung", topic: "wahlen" },
    { y: "2024", d: "Gegenwart", t: "Der EU AI Act tritt in Kraft", x: "Die EU verabschiedet das weltweit erste umfassende KI-Gesetz. Hochrisiko-Anwendungen unterliegen strengen Pflichten; bestimmte Praktiken wie sociales Scoring werden verboten.", tag: "Digital", era: "welt", topic: "europa" },
    { y: "2025", d: "Gegenwart", t: "Bundestagswahl und neue Regierung", x: "Nach dem Bruch der Ampelkoalition wählt Deutschland im Februar 2025 einen neuen Bundestag. CDU/CSU und SPD bilden eine Regierung. Die Wahl zeigt, wie schnell Mehrheiten kippen können.", tag: "Wahl", era: "mitbestimmung", topic: "wahlen" }
  ],

  /* =====================================================
     QUELLENLABOR
     ===================================================== */
  sources: [
    {
      id: "aristoteles-politik",
      type: "Politische Philosophie",
      title: "Aristoteles: Der Mensch als politisches Wesen",
      intro: "Warum gehört Politik zum Menschsein – und nicht nur zu Experten?",
      year: "ca. 335 v. Chr.",
      era: "demokratie",
      text: "Daraus ist nun offenkundig, dass der Staat zu den Dingen gehört, die von Natur aus sind, und dass der Mensch von Natur aus ein politisches Lebewesen ist. Wer von Natur aus und nicht durch Zufall außerhalb des Staates lebt, ist entweder schlecht oder stärker als ein Mensch. Wer nicht an der Gemeinschaft teilhaben kann oder sie nicht braucht, gehört nicht zum Staat, sondern ist entweder ein Tier oder ein Gott.",
      cite: "Aristoteles, Politik I, 2 (übersetzt und gekürzt)",
      tasks: [
        { q: "Warum ist der Mensch für Aristoteles auf die Gemeinschaft angewiesen?", h: "Denke an Sprache, Vernunft und die Fähigkeit, über Gerechtigkeit zu streiten.", a: "Menschen können ihre Fähigkeiten nur mit anderen entfalten. Sprache und Vernunft ermöglichen Verständigung über das Gute und Gerechte – und damit Politik. Wer ganz ohne Gemeinschaft lebt, verwirklicht sein Menschsein nicht." },
        { q: "Was folgt aus dem Satz, dass der Mensch ein politisches Wesen ist, für politische Bildung?", h: "Ist Politik dann nur etwas für Profis?", a: "Politische Bildung ist keine Spezialausbildung, sondern gehört zur allgemeinen Bildung. Wer in einer Gemeinschaft lebt, muss Entscheidungen verstehen, bewerten und mitgestalten können." },
        { q: "Wo stößt Aristoteles' Bestimmung an Grenzen?", h: "Denke an Menschen, die nicht als vollwertige Bürger galten.", a: "Aristoteles dachte an freie männliche Bürger der Polis – Frauen, Sklaven und Fremde waren ausgeschlossen. Der Anspruch, dass Politik zum Menschsein gehört, ist universaler als seine historische Umsetzung." }
      ]
    },
    {
      id: "magna-carta",
      type: "Rechtsdokument",
      title: "Die Magna Carta: Macht wird begrenzt",
      intro: "Ein mittelalterlicher Kompromiss wird zum Bezugspunkt moderner Grundrechte.",
      year: "1215",
      era: "demokratie",
      text: "Kein freier Mann soll verhaftet, eingekerkert, seiner Güter beraubt, geächtet oder verbannt werden, noch soll er auf irgendeine Weise geschädigt werden, außer durch das rechtmäßige Urteil seiner Standesgenossen oder durch das Gesetz des Landes. Wir werden niemandem Recht oder Gerechtigkeit verkaufen, verweigern oder verzögern.",
      cite: "Magna Carta, Artikel 39 und 40 (übersetzt und gekürzt)",
      tasks: [
        { q: "Welche Willkür soll die Magna Carta verhindern?", h: "Achte auf die Wörter „Urteil“, „Gesetz“ und „verzögern“.", a: "Der König soll niemanden ohne rechtmäßiges Verfahren bestrafen oder berauben. Damit wird erstmals die königliche Macht an Verfahren und Gesetz gebunden – ein Kern des Rechtsstaats." },
        { q: "Für wen galt die Magna Carta ursprünglich – und warum ist das wichtig?", h: "Der Text spricht von „freien Männern“.", a: "Sie schützte zunächst freie Männer, nicht alle Menschen. Ihre Bedeutung liegt darin, dass sie das Prinzip der Rechtsbindung der Macht formulierte, das später auf alle ausgedehnt wurde." },
        { q: "Was bedeutet „Recht oder Gerechtigkeit nicht verkaufen, verweigern oder verzögern“?", h: "Denke an Korruption und an langsame Gerichte.", a: "Rechtsprechung darf nicht käuflich sein, nicht grundlos verweigert und nicht verschleppt werden. Das sind bis heute zentrale Anforderungen an einen funktionierenden Rechtsstaat." }
      ]
    },
    {
      id: "grundgesetz",
      type: "Verfassungstext",
      title: "Das Grundgesetz: Würde und Demokratie",
      intro: "Zwei Artikel, die den Kern der deutschen Verfassung bilden.",
      year: "1949",
      era: "demokratie",
      text: "Die Würde des Menschen ist unantastbar. Sie zu achten und zu schützen ist Verpflichtung aller staatlichen Gewalt. Alle Staatsgewalt geht vom Volke aus. Sie wird vom Volke in Wahlen und Abstimmungen und durch besondere Organe der Gesetzgebung, der vollziehenden Gewalt und der Rechtsprechung ausgeübt. Die Bundesrepublik Deutschland ist ein demokratischer und sozialer Bundesstaat.",
      cite: "Grundgesetz, Art. 1 Abs. 1, Art. 20 Abs. 1 und 2",
      tasks: [
        { q: "Warum stehen Menschenwürde und Volkssouveränität am Anfang der Verfassung?", h: "Überlege, was eine Demokratie ohne Menschenwürde wäre.", a: "Die Würde schützt jede Person vor dem Staat; die Volkssouveränität macht den Staat von den Bürgern abhängig. Zusammen verhindern sie sowohl Willkürherrschaft als auch eine Mehrheit, die Minderheiten entrechtet." },
        { q: "Was bedeutet „sozialer Bundesstaat“?", h: "Der Satz enthält drei Prinzipien.", a: "Der Staat ist demokratisch, sozial und föderal. „Sozial“ verpflichtet ihn zu Ausgleich und Sicherheit; „Bundesstaat“ meint die Gliederung in Länder mit eigenen Rechten." },
        { q: "Welche Spannung steckt zwischen Volkssouveränität und Grundrechten?", h: "Kann eine Mehrheit alles beschließen?", a: "Das Volk ist die Quelle der Macht, aber nicht uneingeschränkt. Grundrechte und die Ewigkeitsklausel binden auch Mehrheiten. Diese Spannung ist gewollt: Sie schützt die Demokratie vor sich selbst." }
      ]
    },
    {
      id: "menschenrechte",
      type: "Erklärung",
      title: "Die Allgemeine Erklärung der Menschenrechte",
      intro: "Nach 1945 sollte nie wieder geschehen, was geschehen war.",
      year: "1948",
      era: "demokratie",
      text: "Alle Menschen sind frei und gleich an Würde und Rechten geboren. Sie sind mit Vernunft und Gewissen begabt und sollen einander im Geist der Brüderlichkeit begegnen. Jeder hat das Recht auf Leben, Freiheit und Sicherheit der Person. Niemand darf der Folter oder grausamer, unmenschlicher oder erniedrigender Behandlung unterworfen werden. Jeder hat das Recht auf Gedanken-, Gewissens- und Religionsfreiheit.",
      cite: "Allgemeine Erklärung der Menschenrechte, Artikel 1, 3, 5 und 18 (übersetzt)",
      tasks: [
        { q: "Welches Menschenbild steckt hinter Artikel 1?", h: "Achte auf „frei“, „gleich“, „Vernunft“ und „Gewissen“.", a: "Der Text geht davon aus, dass alle Menschen gleich an Würde sind und die Fähigkeit zu Vernunft und moralischem Urteil besitzen. Daraus folgt ein Anspruch auf gleiche Achtung – unabhängig von Herkunft, Geschlecht oder Status." },
        { q: "Warum ist die Erklärung rechtlich nicht dasselbe wie ein bindendes Gesetz?", h: "Sie ist eine Resolution der Generalversammlung.", a: "Die Erklärung selbst ist völkerrechtlich nicht unmittelbar bindend. Sie wurde aber zur Grundlage verbindlicher Verträge und Verfassungen und wirkt als moralischer und politischer Maßstab." },
        { q: "Was bedeutet es, dass Menschenrechte „unteilbar“ sind?", h: "Denke an das Verhältnis von Meinungsfreiheit und sozialen Rechten.", a: "Bürgerliche, politische, wirtschaftliche und soziale Rechte hängen zusammen. Ohne Existenzsicherung ist Meinungsfreiheit oft wertlos; ohne Freiheit nützt Wohlstand wenig. Sie sollen nicht gegeneinander ausgespielt werden." }
      ]
    },
    {
      id: "smith-wohlstand",
      type: "Ökonomisches Werk",
      title: "Adam Smith: Arbeitsteilung und Markt",
      intro: "Warum produziert eine Gesellschaft mehr, wenn sich Menschen spezialisieren?",
      year: "1776",
      era: "wirtschaft",
      text: "Die Arbeitsteilung ist die größte Ursache der gesteigerten Produktivität. Nicht vom Wohlwollen des Metzgers, Brauers oder Bäckers erwarten wir unsere Mahlzeit, sondern von ihrer Berücksichtigung ihres eigenen Vorteils. Jeder Mensch wird dazu geführt, eine bestimmte Arbeit zu wählen, weil sie ihm den größten Vorteil verspricht. Indem er seinen eigenen Nutzen verfolgt, befördert er oft das Wohl der Gesellschaft wirksamer, als wenn er es beabsichtigt.",
      cite: "Adam Smith, Der Wohlstand der Nationen (1776, übersetzt und gekürzt)",
      tasks: [
        { q: "Warum steigert Arbeitsteilung die Produktivität?", h: "Denke an Übung, Spezialisierung und Zeitersparnis.", a: "Wer eine Tätigkeit immer wieder ausführt, wird schneller und geschickter. Maschinen und spezialisierte Betriebe verstärken diesen Effekt. Deshalb kann eine Gesellschaft insgesamt mehr produzieren." },
        { q: "Was meint Smith mit der „unsichtbaren Hand“?", h: "Es ist kein Zauber, sondern ein Marktmechanismus.", a: "Eigeninteressierte Menschen tragen über Preise und Tausch oft zum Wohl anderer bei, ohne es zu beabsichtigen. Der Markt koordiniert ihre Pläne – allerdings nur unter bestimmten Bedingungen wie Wettbewerb und Rechtsordnung." },
        { q: "Wo liegen die Grenzen von Smith' Argument?", h: "Denke an Monopole, Umwelt und soziale Folgen.", a: "Märkte können Macht konzentrieren, Umweltkosten ausblenden und Ungleichheit verstärken. Deshalb braucht es Regeln, Wettbewerbspolitik und soziale Sicherung – Elemente der sozialen Marktwirtschaft." }
      ]
    },
    {
      id: "erhard-wohlstand",
      type: "Politische Rede",
      title: "Ludwig Erhard: Wohlstand für alle",
      intro: "Die soziale Marktwirtschaft verspricht Freiheit und Ausgleich – wie passt das zusammen?",
      year: "1957",
      era: "wirtschaft",
      text: "Die soziale Marktwirtschaft ist die Ordnung, die den freien Wettbewerb mit sozialem Ausgleich verbindet. Der Staat hat die Aufgabe, den Wettbewerb zu sichern und die Schwachen zu schützen. Er darf aber nicht glauben, er könne die wirtschaftliche Entwicklung besser lenken als die vielen Einzelentscheidungen der Menschen. Wohlstand entsteht aus Leistung, Initiative und Verantwortung – und er muss gerecht verteilt werden.",
      cite: "sinngemäß nach Ludwig Erhard, Wohlstand für alle (1957, für den Unterricht gekürzt)",
      tasks: [
        { q: "Welche doppelte Aufgabe hat der Staat nach Erhard?", h: "Suche zwei Aufgaben im Text.", a: "Er soll den Wettbewerb sichern und die Schwachen schützen. Er soll also Regeln setzen, ohne die Wirtschaft zentral zu lenken." },
        { q: "Warum ist „Wohlstand für alle“ kein Versprechen gleicher Einkommen?", h: "Achte auf das Wort „Chance“ im Kontext des Buches.", a: "Es geht um Teilhabe und Aufstiegschancen, nicht um Gleichverteilung. Erhard betont Leistung und Eigeninitiative – der Ausgleich soll die Startbedingungen fairer machen." },
        { q: "Welche Kritik lässt sich an diesem Modell formulieren?", h: "Denke an Menschen, die nicht am Markt teilnehmen können.", a: "Wer krank, alt oder gering qualifiziert ist, kann oft nicht einfach „mehr leisten“. Ohne starke soziale Sicherung bleibt das Versprechen für sie leer. Zudem können Märkte Macht konzentrieren und Umweltkosten ausblenden." }
      ]
    },
    {
      id: "eu-vertrag",
      type: "Völkerrechtlicher Vertrag",
      title: "Die Werte der Europäischen Union",
      intro: "Was hält 27 Staaten zusammen – und was dürfen sie voneinander verlangen?",
      year: "2009",
      era: "welt",
      text: "Die Werte, auf die sich die Union gründet, sind die Achtung der Menschenwürde, Freiheit, Demokratie, Gleichheit, Rechtsstaatlichkeit und die Wahrung der Menschenrechte einschließlich der Rechte der Personen, die Minderheiten angehören. Diese Werte sind allen Mitgliedstaaten in einer Gesellschaft gemeinsam, die sich durch Pluralismus, Nichtdiskriminierung, Toleranz, Gerechtigkeit, Solidarität und die Gleichheit von Frauen und Männern auszeichnet.",
      cite: "Vertrag über die Europäische Union, Art. 2 (übersetzt)",
      tasks: [
        { q: "Warum sind die Werte rechtlich relevant und nicht nur Dekoration?", h: "Denke an die Aufnahme neuer Mitglieder und an Sanktionen.", a: "Wer Mitglied werden will, muss diese Werte achten. Bei schweren Verstößen kann die EU Rechte eines Staates aussetzen. Die Durchsetzung ist allerdings politisch schwierig, weil oft Einstimmigkeit nötig ist." },
        { q: "Was bedeutet „Pluralismus“ in diesem Zusammenhang?", h: "Es geht um Vielfalt von Meinungen und Lebensweisen.", a: "Pluralismus meint, dass unterschiedliche politische, religiöse und kulturelle Überzeugungen nebeneinander bestehen dürfen. Der Staat muss sie achten, solange sie die Rechte anderer nicht verletzen." },
        { q: "Wo gerät die EU mit ihren eigenen Werten in Konflikt?", h: "Denke an Rechtsstaatlichkeit in einzelnen Mitgliedstaaten.", a: "Einige Regierungen schränken Medien, Gerichte oder Minderheitenrechte ein. Die EU kann dagegen vorgehen, aber die Verfahren sind langsam und politisch heikel. Der Wertekanon ist deshalb auch ein Prüfstein für die Glaubwürdigkeit der Union." }
      ]
    },
    {
      id: "brundtland",
      type: "UN-Bericht",
      title: "Nachhaltigkeit: Die Weltkommission erklärt",
      intro: "Der Satz, der die Umweltdebatte bis heute prägt.",
      year: "1987",
      era: "welt",
      text: "Nachhaltige Entwicklung ist Entwicklung, die die Bedürfnisse der Gegenwart befriedigt, ohne die Fähigkeit künftiger Generationen zu gefährden, ihre eigenen Bedürfnisse zu befriedigen. Sie enthält zwei Schlüsselbegriffe: den Begriff der Bedürfnisse, insbesondere der Grundbedürfnisse der Ärmsten, und die Idee der Grenzen, die der Stand der Technik und die gesellschaftliche Organisation der Umwelt setzen.",
      cite: "Weltkommission für Umwelt und Entwicklung, Unsere gemeinsame Zukunft (1987, übersetzt und gekürzt)",
      tasks: [
        { q: "Warum verbindet der Bericht Nachhaltigkeit mit Armut?", h: "Achte auf den zweiten Schlüsselbegriff.", a: "Wer arm ist, leidet stärker unter Umweltzerstörung und kann oft nicht umweltfreundlich handeln. Nachhaltigkeit verlangt deshalb beides: ökologische Tragfähigkeit und die Befriedigung von Grundbedürfnissen." },
        { q: "Was bedeutet „Grenzen“ in diesem Text?", h: "Es sind nicht nur natürliche Grenzen.", a: "Gemeint sind Grenzen der Belastbarkeit von Ökosystemen, aber auch Grenzen, die durch Technik und gesellschaftliche Organisation gesetzt werden. Beide können sich verändern." },
        { q: "Welcher Zielkonflikt steckt in dem Satz?", h: "Denke an Wirtschaftswachstum und Klimaschutz.", a: "Mehr Produktion kann Bedürfnisse befriedigen, aber Ressourcen verbrauchen. Nachhaltigkeit verlangt, beides gegeneinander abzuwägen – und nicht ein Ziel absolut zu setzen." }
      ]
    }
  ],

  /* =====================================================
     STREITFRAGEN
     ===================================================== */
  dilemmas: [
    {
      id: "tempolimit",
      title: "Tempolimit auf Autobahnen?",
      tag: "Verkehr",
      era: "welt",
      topic: "globalisierung",
      setup: "Deutschland ist eines der letzten Länder ohne allgemeines Tempolimit auf Autobahnen. Befürworter verweisen auf weniger Unfälle, weniger CO₂ und mehr Verkehrssicherheit. Gegner sprechen von Freiheit, wirtschaftlichen Kosten und einem Symbolthema ohne großen Klimaeffekt.",
      question: "Soll auf Autobahnen ein Tempolimit von 130 km/h gelten?",
      options: [
        { t: "Ja, Sicherheit und Klima wiegen schwerer.", d: "Weniger schwere Unfälle, geringerer Verbrauch – und ein klares Signal für mehr Klimaschutz." },
        { t: "Nein, die Freiheit der Autofahrer bleibt geschützt.", d: "Ein Limit bringt wenig fürs Klima und trifft Menschen, die auf das Auto angewiesen sind." },
        { t: "Nur mit Ausnahmen und Übergangszeit.", d: "Ein Stufenmodell oder ein Limit nur auf besonders gefährlichen Abschnitten." }
      ],
      lenses: [
        { name: "Freiheit", text: "Der Staat soll Eingriffe in die persönliche Lebensführung begründen. Wer frei entscheiden kann, trägt auch Verantwortung für die Folgen. Ein Limit schränkt eine konkrete Freiheit ein – wiegt der Nutzen das auf?" },
        { name: "Sicherheit", text: "Unfälle sind keine abstrakte Statistik. Ein Limit kann schwere Unfälle reduzieren und Rettungskräfte entlasten. Der Staat hat die Aufgabe, Leben und Gesundheit zu schützen." },
        { name: "Klima", text: "Der Verkehr ist ein großer Emissionsverursacher. Ein Tempolimit allein rettet das Klima nicht, ist aber ein kostengünstiger Baustein. Die Frage ist, ob Symbolpolitik den Übergang zu echten Lösungen blockiert oder beschleunigt." },
        { name: "Wirtschaft", text: "Die Autoindustrie und viele Pendler könnten betroffen sein. Zugleich profitieren Kommunen von weniger Unfallkosten. Eine Kosten-Nutzen-Abwägung muss alle Folgen einbeziehen, nicht nur die sichtbaren." }
      ],
      follow: [
        "Würde deine Antwort anders aussehen, wenn es nur um Unfälle ginge?",
        "Wer sollte über ein Tempolimit entscheiden: Bundestag, EU oder die Länder?"
      ]
    },
    {
      id: "wahlalter",
      title: "Wählen ab 16?",
      tag: "Demokratie",
      era: "mitbestimmung",
      topic: "wahlen",
      setup: "Bei Europawahlen und in einigen Bundesländern dürfen 16-Jährige wählen. Befürworter sehen darin eine Stärkung der Demokratie und eine bessere Vertretung junger Interessen. Gegner verweisen auf die Volljährigkeit und die Annahme, dass politische Reife erst später erreicht wird.",
      question: "Soll das Wahlalter für den Bundestag auf 16 Jahre gesenkt werden?",
      options: [
        { t: "Ja, wer Steuern zahlt und betroffen ist, soll mitwählen.", d: "Junge Menschen sind von Bildungs-, Klima- und Sozialpolitik besonders lange betroffen." },
        { t: "Nein, 18 ist die klare Grenze der Volljährigkeit.", d: "Wahlen setzen rechtliche Mündigkeit voraus; sonst entstehen widersprüchliche Regeln." },
        { t: "Ja, aber mit politischer Bildung ab der Grundschule.", d: "Das Wahlalter allein reicht nicht; Demokratiebildung muss früher beginnen." }
      ],
      lenses: [
        { name: "Demokratie", text: "Eine Demokratie, in der eine große Gruppe dauerhaft nicht wählen darf, hat ein Repräsentationsproblem. Junge Menschen werden von Entscheidungen getroffen, die sie nicht mitbestimmen können." },
        { name: "Recht", text: "Das Wahlalter ist an die Volljährigkeit gekoppelt. Eine Senkung nur für Wahlen schafft eine Ausnahme – ist das ein Problem oder ein sinnvoller Schritt?" },
        { name: "Bildung", text: "Politische Urteilsfähigkeit entsteht nicht automatisch mit 18. Wer früh lernt, wie Demokratie funktioniert, trifft später bessere Entscheidungen. Das spricht für Bildung – nicht automatisch für ein niedrigeres Wahlalter." },
        { name: "Praxis", text: "In Österreich und bei Europawahlen funktioniert das Wählen ab 16. Die Erfahrungen zeigen: Junge Menschen wählen, wenn sie angesprochen werden. Die Frage ist also auch, wie Parteien und Schulen junge Wähler einbeziehen." }
      ],
      follow: [
        "Sollte es eine Wahlpflicht geben, damit alle mitentscheiden?",
        "Welche Themen würden junge Wähler stärker in den Bundestag bringen?"
      ]
    },
    {
      id: "mindestlohn",
      title: "Mindestlohn deutlich erhöhen?",
      tag: "Arbeit",
      era: "wirtschaft",
      topic: "sozialstaat",
      setup: "Der Mindestlohn in Deutschland ist in den letzten Jahren gestiegen. Gewerkschaften fordern eine stärkere Erhöhung, um Armut trotz Arbeit zu bekämpfen. Arbeitgeber warnen vor Kosten und Jobverlusten, besonders in kleinen Betrieben und im Gastgewerbe.",
      question: "Soll der Mindestlohn deutlich über das aktuelle Niveau steigen?",
      options: [
        { t: "Ja, wer Vollzeit arbeitet, muss davon leben können.", d: "Ein Lohn unterhalb des Existenzminimums macht den Sozialstaat zum Lohnsubventionierer." },
        { t: "Nein, der Markt und die Tarifpartner sollen entscheiden.", d: "Zu hohe Vorgaben gefährden Betriebe und Arbeitsplätze, besonders in Krisen." },
        { t: "Ja, aber regional und nach Branche gestaffelt.", d: "Unterschiedliche Lebenshaltungskosten und Wirtschaftskraft verlangen differenzierte Lösungen." }
      ],
      lenses: [
        { name: "Gerechtigkeit", text: "Ein Vollzeitjob soll ein eigenständiges Leben ermöglichen. Wenn der Lohn nicht reicht, zahlt der Staat die Differenz – und subventioniert damit Arbeitgeber. Das ist schwer zu rechtfertigen." },
        { name: "Wirtschaft", text: "Höhere Löhne steigern die Kosten, aber auch die Kaufkraft. Ob Betriebe Jobs abbauen, hängt von Branche, Produktivität und Preisen ab. Pauschale Prognosen sind riskant." },
        { name: "Freiheit", text: "Ein staatlich festgelegter Lohn beschränkt die Vertragsfreiheit. Zugleich ist die Verhandlungsposition von Niedriglohnbeschäftigten oft schwach. Wo liegt die Grenze zwischen Schutz und Bevormundung?" },
        { name: "Sozialstaat", text: "Ein höherer Mindestlohn entlastet die Sozialsysteme, kann aber Betriebe in Schwierigkeiten bringen. Die Frage ist, ob der Staat Löhne oder Transferleistungen stärker fördern soll." }
      ],
      follow: [
        "Sollte der Mindestlohn an die Inflation gekoppelt werden?",
        "Warum verdienen manche Berufe trotz harter Arbeit so wenig?"
      ]
    },
    {
      id: "socialmedia",
      title: "Social Media erst ab 16?",
      tag: "Digital",
      era: "mitbestimmung",
      topic: "medien",
      setup: "Immer mehr Länder diskutieren Mindestalter für soziale Netzwerke. Studien zeigen Risiken für Schlaf, Selbstbild und Konzentration – aber auch Chancen für Austausch, Information und Teilhabe. Plattformen sollen stärker in die Verantwortung genommen werden.",
      question: "Soll die Nutzung sozialer Medien unter 16 Jahren verboten werden?",
      options: [
        { t: "Ja, der Schutz von Kindern und Jugendlichen hat Vorrang.", d: "Plattformen sind auf Aufmerksamkeit optimiert; junge Menschen brauchen Schutzräume." },
        { t: "Nein, Aufklärung und Elternarbeit sind besser als Verbote.", d: "Verbote lassen sich kaum kontrollieren und schieben die Nutzung nur in den Untergrund." },
        { t: "Ja, aber nur für bestimmte Funktionen wie Empfehlungsalgorithmen.", d: "Nicht die Plattform an sich, sondern die süchtig machenden Mechanismen sind das Problem." }
      ],
      lenses: [
        { name: "Jugendschutz", text: "Kinder und Jugendliche sind besonders verletzlich. Der Staat schützt sie schon bei Alkohol, Tabak und Glücksspiel. Warum nicht auch bei algorithmischen Feeds?" },
        { name: "Freiheit", text: "Ein Verbot greift in die Kommunikationsfreiheit ein. Jugendliche haben ein Recht auf Information und Teilhabe. Wer schützt, muss auch fragen, was er verhindert." },
        { name: "Medienkompetenz", text: "Verbote ersetzen keine Bildung. Wer lernt, Quellen zu prüfen und Grenzen zu setzen, kann sich besser schützen. Das braucht Zeit, Geld und gute Schulen." },
        { name: "Verantwortung", text: "Die Plattformen verdienen an Aufmerksamkeit. Sie könnten sichere Voreinstellungen, Werbeverbote und Zeitlimits einbauen. Die Frage ist, ob der Staat sie dazu zwingen muss." }
      ],
      follow: [
        "Ab welchem Alter würdest du selbst ein Social-Media-Verbot sinnvoll finden?",
        "Wer sollte die Regeln durchsetzen: Eltern, Schulen, Plattformen oder der Staat?"
      ]
    },
    {
      id: "lieferkette",
      title: "Fairer Handel per Gesetz?",
      tag: "Globalisierung",
      era: "welt",
      topic: "globalisierung",
      setup: "Viele Produkte, die wir kaufen, entstehen unter Bedingungen, die Menschenrechte oder Umweltstandards verletzen. Das Lieferkettengesetz verpflichtet große Unternehmen, Risiken zu prüfen und Maßnahmen zu ergreifen. Kritiker sagen, es sei bürokratisch und schade kleineren Betrieben.",
      question: "Sollen Unternehmen für Menschenrechtsverletzungen in ihrer Lieferkette haften?",
      options: [
        { t: "Ja, wer profitiert, trägt Verantwortung.", d: "Unternehmen bestimmen, wo produziert wird – also müssen sie auch für die Folgen einstehen." },
        { t: "Nein, das überfordert Unternehmen und verlagert Produktion nur.", d: "Zu strenge Regeln könnten Betriebe ins Ausland treiben und die Betroffenen schlechter stellen." },
        { t: "Ja, aber mit Beratung, Übergangsfristen und europäischen Regeln.", d: "Verantwortung braucht klare, einheitliche Standards statt nationaler Alleingänge." }
      ],
      lenses: [
        { name: "Menschenrechte", text: "Arbeitsbedingungen sind keine Privatsache der Produzenten. Wer Waren kauft, ist Teil einer Kette, die Menschen schaden kann. Menschenrechte gelten universal – auch am anderen Ende der Welt." },
        { name: "Wirtschaft", text: "Unternehmen brauchen Planungssicherheit. Zu viele nationale Sonderregeln erhöhen Kosten und schwächen den Standort. Europäische Lösungen wären wirksamer als nationale." },
        { name: "Entwicklung", text: "Fairer Handel kann Einkommen und Standards verbessern – oder Arbeitsplätze zerstören, wenn Produzenten überfordert werden. Entscheidend sind Unterstützung, Technologietransfer und faire Preise." },
        { name: "Konsum", text: "Verbraucher können durch Kaufentscheidungen Druck ausüben, aber sie können Lieferketten nicht selbst kontrollieren. Siegel und Transparenz helfen nur, wenn sie glaubwürdig sind." }
      ],
      follow: [
        "Würdest du mehr für ein T-Shirt zahlen, wenn Fairness garantiert wäre?",
        "Wer sollte die Einhaltung kontrollieren: Staat, Unternehmen oder unabhängige Organisationen?"
      ]
    },
    {
      id: "wehrpflicht",
      title: "Wehrpflicht wieder einführen?",
      tag: "Sicherheit",
      era: "welt",
      topic: "globalisierung",
      setup: "Nach dem Ende der Wehrpflicht 2011 setzt Deutschland auf eine Berufsarmee. Angesichts neuer Sicherheitsbedrohungen wird über eine allgemeine Dienstpflicht diskutiert – militärisch oder zivil. Befürworter sehen darin einen Beitrag zur Verteidigung und zum Zusammenhalt; Gegner verweisen auf Freiheit und Kosten.",
      question: "Soll es wieder eine allgemeine Dienstpflicht geben?",
      options: [
        { t: "Ja, Freiheit braucht Verteidigung – und Gemeinschaft braucht Dienst.", d: "Eine Dienstpflicht stärkt Verteidigungsfähigkeit und gesellschaftlichen Zusammenhalt." },
        { t: "Nein, der Staat darf niemanden zu einem Dienst zwingen.", d: "Zwangsdienste passen nicht zu einer freiheitlichen Demokratie; Freiwilligkeit ist wirksamer." },
        { t: "Ja, aber nur zivil und mit Wahlmöglichkeit.", d: "Ein sozialer Dienst könnte Pflege, Katastrophenschutz und Vereine unterstützen, ohne militärischen Zwang." }
      ],
      lenses: [
        { name: "Freiheit", text: "Eine Dienstpflicht ist ein tiefgreifender Eingriff in die Lebensplanung. Wer sie befürwortet, muss begründen, warum dieses Opfer für alle zumutbar ist – und warum Freiwilligkeit nicht reicht." },
        { name: "Sicherheit", text: "Verteidigung ist eine öffentliche Aufgabe. Eine Berufsarmee ist teuer und schwer zu vergrößern; eine Wehrpflicht könnte Reserven schneller mobilisieren. Ob sie militärisch sinnvoll ist, ist umstritten." },
        { name: "Gleichheit", text: "Eine Dienstpflicht trifft alle, aber nicht alle gleich: Gesundheit, Alter und Lebensplanung machen Unterschiede. Ausnahmen und Ersatzdienste müssen fair geregelt sein." },
        { name: "Gesellschaft", text: "Ein Dienst kann Begegnungen zwischen sozialen Gruppen schaffen und Gemeinschaft stärken. Er kann aber auch Menschen ausbilden, die danach nicht im Dienst bleiben – und Kommunen zusätzlich belasten." }
      ],
      follow: [
        "Sollte ein Dienst nur militärisch oder auch zivil möglich sein?",
        "Würdest du selbst einen Dienst leisten – und unter welchen Bedingungen?"
      ]
    }
  ],

  /* =====================================================
     GLOSSAR
     ===================================================== */
  glossary: [
    { t: "Politik", d: "Die verbindliche Regelung des Zusammenlebens: Wer entscheidet was, mit welchen Mitteln und für wen?", era: "demokratie" },
    { t: "Öffentliche Güter", d: "Güter, die allen zugutekommen und von denen niemand ausgeschlossen werden kann – etwa Straßen, Sicherheit oder saubere Luft.", era: "demokratie" },
    { t: "Macht", d: "Die Fähigkeit, Entscheidungen oder Themen durchzusetzen – auch gegen Widerstand.", era: "demokratie" },
    { t: "Interesse", d: "Der Vorteil, den eine Person oder Gruppe verfolgt – etwa Einkommen, Sicherheit oder Anerkennung.", era: "demokratie" },
    { t: "Kompromiss", d: "Eine Lösung, bei der mehrere Seiten teilweise nachgeben, um eine gemeinsame Regel zu ermöglichen.", era: "demokratie" },
    { t: "Agenda-Setting", d: "Die Macht, Themen auf die politische Tagesordnung zu setzen und damit Debatten zu prägen.", era: "demokratie" },
    { t: "Demokratie", d: "Herrschaft des Volkes: freie Wahlen, Mehrheitsentscheidungen, Minderheitenschutz und Rechtsstaatlichkeit.", era: "demokratie" },
    { t: "Volkssouveränität", d: "Alle Staatsgewalt geht vom Volk aus und wird nur mit seiner Zustimmung ausgeübt.", era: "demokratie" },
    { t: "Repräsentation", d: "Das Volk entscheidet nicht selbst über jedes Gesetz, sondern wählt Vertreter, die für es entscheiden.", era: "demokratie" },
    { t: "Rechtsstaat", d: "Ein Staat, in dem alle Gewalt an Gesetze gebunden ist und unabhängige Gerichte Willkür verhindern.", era: "demokratie" },
    { t: "Gewaltenteilung", d: "Die Aufteilung der Macht auf Gesetzgebung, ausführende Gewalt und Rechtsprechung.", era: "demokratie" },
    { t: "Föderalismus", d: "Die Aufteilung von Zuständigkeiten zwischen Bund und Ländern.", era: "demokratie" },
    { t: "Grundrecht", d: "Ein verfassungsrechtlich geschütztes Recht der Person gegenüber dem Staat, etwa Meinungsfreiheit oder Gleichheit.", era: "demokratie" },
    { t: "Menschenwürde", d: "Der unverlierbare Wert jedes Menschen; nach Art. 1 GG unantastbar.", era: "demokratie" },
    { t: "Verhältnismäßigkeit", d: "Ein staatlicher Eingriff muss legitim, geeignet, erforderlich und angemessen sein.", era: "demokratie" },
    { t: "Wesensgehalt", d: "Der Kern eines Grundrechts, der auch durch Einschränkungen nicht beseitigt werden darf.", era: "demokratie" },
    { t: "Wehrhafte Demokratie", d: "Die Fähigkeit der Demokratie, sich gegen ihre Feinde zu verteidigen – mit Parteiverboten, Vereinsverboten und Grundrechtsverwirkung.", era: "demokratie" },
    { t: "Ewigkeitsklausel", d: "Art. 79 Abs. 3 GG: Die Grundsätze von Menschenwürde und Demokratie sind unveränderbar.", era: "demokratie" },
    { t: "Bundestag", d: "Die Volksvertretung Deutschlands: Gesetzgebung, Regierungskontrolle, Haushalt und Kanzlerwahl.", era: "mitbestimmung" },
    { t: "Bundesrat", d: "Die Länderkammer mit 69 Stimmen; vertritt die Interessen der 16 Bundesländer.", era: "mitbestimmung" },
    { t: "Bundesregierung", d: "Bundeskanzler und Minister; führt die laufenden Geschäfte und bringt Gesetze ein.", era: "mitbestimmung" },
    { t: "Bundespräsident", d: "Staatsoberhaupt; repräsentiert den Staat, prüft Gesetze und schlägt den Kanzler vor.", era: "mitbestimmung" },
    { t: "Bundesverfassungsgericht", d: "Das oberste Verfassungsgericht in Karlsruhe; prüft Gesetze und Streitigkeiten zwischen Verfassungsorganen.", era: "mitbestimmung" },
    { t: "Partei", d: "Eine Vereinigung, die politische Ziele verfolgt, an Wahlen teilnimmt und die öffentliche Meinung mitgestaltet.", era: "mitbestimmung" },
    { t: "Fraktion", d: "Der Zusammenschluss der Abgeordneten einer Partei im Parlament.", era: "mitbestimmung" },
    { t: "Opposition", d: "Die Parteien, die nicht an der Regierung beteiligt sind; sie kontrolliert und kritisiert.", era: "mitbestimmung" },
    { t: "Koalition", d: "Ein Regierungsbündnis mehrerer Parteien mit gemeinsamer Mehrheit und Programm.", era: "mitbestimmung" },
    { t: "Wahlgrundsätze", d: "Allgemein, unmittelbar, frei, gleich, geheim – die Prinzipien demokratischer Wahlen.", era: "mitbestimmung" },
    { t: "Personalisierte Verhältniswahl", d: "Das deutsche Wahlsystem: Direktmandate und Listenplätze werden nach Zweitstimmenverhältnis kombiniert.", era: "mitbestimmung" },
    { t: "Erststimme", d: "Die Stimme für einen Direktkandidaten im Wahlkreis.", era: "mitbestimmung" },
    { t: "Zweitstimme", d: "Die Stimme für eine Partei; sie entscheidet über den Sitzanteil im Bundestag.", era: "mitbestimmung" },
    { t: "5-Prozent-Hürde", d: "Parteien unter fünf Prozent erhalten in der Regel keine Sitze; Ausnahme für nationale Minderheiten.", era: "mitbestimmung" },
    { t: "Wahlbeteiligung", d: "Der Anteil der Wahlberechtigten, die tatsächlich wählen.", era: "mitbestimmung" },
    { t: "Pressefreiheit", d: "Das Recht der Medien, ohne staatliche Vorzensur zu berichten (Art. 5 GG).", era: "mitbestimmung" },
    { t: "Meinungsfreiheit", d: "Das Recht, die eigene Meinung frei zu äußern und zu verbreiten.", era: "mitbestimmung" },
    { t: "Filterblase", d: "Ein Informationsumfeld, in dem überwiegend bestätigende Inhalte erscheinen.", era: "mitbestimmung" },
    { t: "Desinformation", d: "Die absichtliche Verbreitung falscher oder irreführender Informationen.", era: "mitbestimmung" },
    { t: "Algorithmus", d: "Eine Rechenregel, die entscheidet, welche Inhalte Nutzer zu sehen bekommen.", era: "mitbestimmung" },
    { t: "Lobbyismus", d: "Die organisierte Einflussnahme von Interessengruppen auf politische Entscheidungen.", era: "mitbestimmung" },
    { t: "Markt", d: "Das Zusammentreffen von Angebot und Nachfrage, bei dem sich Preise bilden.", era: "wirtschaft" },
    { t: "Angebot", d: "Die Menge an Gütern, die Anbieter zu einem bestimmten Preis verkaufen wollen.", era: "wirtschaft" },
    { t: "Nachfrage", d: "Die Menge an Gütern, die Käufer zu einem bestimmten Preis kaufen wollen.", era: "wirtschaft" },
    { t: "Gleichgewichtspreis", d: "Der Preis, bei dem Angebot und Nachfrage übereinstimmen.", era: "wirtschaft" },
    { t: "Wettbewerb", d: "Das Ringen mehrerer Anbieter um Kunden – durch Preis, Qualität und Innovation.", era: "wirtschaft" },
    { t: "Monopol", d: "Eine Marktsituation mit nur einem Anbieter, der den Preis weitgehend bestimmen kann.", era: "wirtschaft" },
    { t: "Kartell", d: "Eine Absprache mehrerer Anbieter, den Wettbewerb zu beschränken – grundsätzlich verboten.", era: "wirtschaft" },
    { t: "Marktversagen", d: "Wenn der freie Markt gesellschaftlich unerwünschte Ergebnisse erzeugt, etwa bei Umweltkosten oder Monopolen.", era: "wirtschaft" },
    { t: "Soziale Marktwirtschaft", d: "Wirtschaftsordnung, die freien Wettbewerb mit sozialem Ausgleich und staatlichen Regeln verbindet.", era: "wirtschaft" },
    { t: "Produktionsfaktoren", d: "Arbeit, Kapital, Boden und Wissen – die Grundlagen jeder Produktion.", era: "wirtschaft" },
    { t: "Tarifautonomie", d: "Das Recht von Gewerkschaften und Arbeitgebern, Löhne und Arbeitsbedingungen selbst zu verhandeln.", era: "wirtschaft" },
    { t: "Gewerkschaft", d: "Eine Organisation von Beschäftigten, die gemeinsame Interessen gegenüber Arbeitgebern vertritt.", era: "wirtschaft" },
    { t: "Betriebsrat", d: "Die gewählte Vertretung der Beschäftigten in einem Betrieb.", era: "wirtschaft" },
    { t: "Mitbestimmung", d: "Die Beteiligung von Beschäftigten an Entscheidungen im Betrieb und im Unternehmen.", era: "wirtschaft" },
    { t: "Sozialversicherung", d: "Das System aus Kranken-, Renten-, Arbeitslosen-, Pflege- und Unfallversicherung.", era: "wirtschaft" },
    { t: "Umlageverfahren", d: "Die Renten der Gegenwart werden aus den Beiträgen der Erwerbstätigen finanziert.", era: "wirtschaft" },
    { t: "Sozialstaat", d: "Der Staat sichert Risiken ab und sorgt für sozialen Ausgleich und Teilhabe.", era: "wirtschaft" },
    { t: "Umverteilung", d: "Die politische Korrektur von Einkommens- und Vermögensunterschieden durch Steuern und Leistungen.", era: "wirtschaft" },
    { t: "Armutsgefährdungsquote", d: "Der Anteil der Menschen mit weniger als 60 Prozent des mittleren Einkommens.", era: "wirtschaft" },
    { t: "Gini-Koeffizient", d: "Eine Kennzahl für Ungleichheit zwischen 0 (gleich) und 1 (maximal ungleich).", era: "wirtschaft" },
    { t: "Chancengleichheit", d: "Die Idee, dass Herkunft, Geschlecht oder Vermögen den Erfolg nicht bestimmen sollen.", era: "wirtschaft" },
    { t: "Generationenvertrag", d: "Die Erwartung, dass die Jüngeren später die Renten der Älteren mitfinanzieren.", era: "wirtschaft" },
    { t: "Inflation", d: "Ein anhaltender Anstieg des allgemeinen Preisniveaus; die Kaufkraft des Geldes sinkt.", era: "wirtschaft" },
    { t: "Bruttoinlandsprodukt", d: "Der Wert aller Güter und Dienstleistungen, die in einem Land innerhalb eines Jahres produziert werden.", era: "wirtschaft" },
    { t: "Konjunktur", d: "Die Auf- und Abwärtsbewegung der wirtschaftlichen Aktivität.", era: "wirtschaft" },
    { t: "Europäische Union", d: "Ein Staatenverbund von 27 Ländern mit gemeinsamen Organen und Binnenmarkt.", era: "welt" },
    { t: "Binnenmarkt", d: "Der gemeinsame Markt der EU mit freiem Verkehr von Waren, Personen, Dienstleistungen und Kapital.", era: "welt" },
    { t: "Europäische Kommission", d: "Die Institution, die EU-Gesetze vorschlägt und deren Einhaltung überwacht.", era: "welt" },
    { t: "Europäisches Parlament", d: "Die direkt gewählte Vertretung der EU-Bürger; entscheidet mit über Gesetze und den Haushalt.", era: "welt" },
    { t: "Rat der EU", d: "Die Fachminister der Mitgliedstaaten; entscheidet gemeinsam mit dem Parlament über EU-Recht.", era: "welt" },
    { t: "Europäischer Rat", d: "Die Staats- und Regierungschefs der EU; legt die politischen Leitlinien fest.", era: "welt" },
    { t: "Europäischer Gerichtshof", d: "Das Gericht der EU in Luxemburg; wacht über die Auslegung des EU-Rechts.", era: "welt" },
    { t: "Europäische Zentralbank", d: "Die Zentralbank der Eurozone; ihr vorrangiges Ziel ist Preisstabilität.", era: "welt" },
    { t: "Richtlinie", d: "Ein EU-Rechtsakt, der ein Ziel vorgibt und von den Mitgliedstaaten umgesetzt werden muss.", era: "welt" },
    { t: "Verordnung", d: "Ein EU-Rechtsakt, der unmittelbar in allen Mitgliedstaaten gilt.", era: "welt" },
    { t: "Subsidiarität", d: "Das Prinzip, dass die EU nur tätig wird, wenn eine Aufgabe auf niedrigerer Ebene nicht besser erfüllt werden kann.", era: "welt" },
    { t: "Globalisierung", d: "Die zunehmende weltweite Verflechtung von Wirtschaft, Kommunikation, Politik und Kultur.", era: "welt" },
    { t: "Welthandel", d: "Der grenzüberschreitende Austausch von Gütern und Dienstleistungen.", era: "welt" },
    { t: "Zoll", d: "Eine Abgabe auf importierte oder exportierte Waren; schützt heimische Produktion oder dient als Einnahmequelle.", era: "welt" },
    { t: "Lieferkette", d: "Alle Stationen eines Produkts von der Rohstoffgewinnung bis zum Konsum.", era: "welt" },
    { t: "Nachhaltigkeit", d: "Die Verbindung von wirtschaftlicher Leistung, sozialer Gerechtigkeit und ökologischer Tragfähigkeit.", era: "welt" },
    { t: "SDGs", d: "Die 17 Ziele für nachhaltige Entwicklung der Vereinten Nationen (Agenda 2030).", era: "welt" },
    { t: "Pariser Klimaabkommen", d: "Das 2015 beschlossene Abkommen, die Erderwärmung deutlich unter zwei Grad zu halten.", era: "welt" },
    { t: "NATO", d: "Das nordatlantische Verteidigungsbündnis; zentral für die Sicherheitspolitik vieler EU-Staaten.", era: "welt" },
    { t: "Vereinte Nationen", d: "Die Weltorganisation für Frieden, Menschenrechte und nachhaltige Entwicklung.", era: "welt" },
    { t: "Populismus", d: "Eine Politik, die das „Volk“ gegen eine angeblich korrupte Elite stellt und komplexe Probleme vereinfacht.", era: "welt" },
    { t: "Protest", d: "Öffentlicher Widerstand gegen Entscheidungen oder Verhältnisse – von Demonstrationen bis zivilem Ungehorsam.", era: "mitbestimmung" },
    { t: "Zivilgesellschaft", d: "Vereine, Verbände, Initiativen und Bewegungen, die öffentliche Anliegen organisieren – zwischen Staat und Markt.", era: "mitbestimmung" },
    { t: "Solidarität", d: "Die Bereitschaft, Lasten gemeinsam zu tragen und für andere einzustehen.", era: "wirtschaft" },
    { t: "Steuer", d: "Eine Abgabe an den Staat ohne direkte Gegenleistung; sie finanziert öffentliche Aufgaben.", era: "wirtschaft" },
    { t: "Staatsverschuldung", d: "Die Summe der Schulden, die ein Staat bei Gläubigern aufgenommen hat.", era: "wirtschaft" }
  ],

  quotes: [
    { t: "Der Mensch ist von Natur aus ein politisches Lebewesen.", s: "Aristoteles" },
    { t: "Die Würde des Menschen ist unantastbar.", s: "Grundgesetz, Art. 1" },
    { t: "Alle Staatsgewalt geht vom Volke aus.", s: "Grundgesetz, Art. 20" },
    { t: "Damit man die Macht nicht missbrauchen kann, müssen die Dinge so geordnet sein, dass Macht Macht aufhält.", s: "Montesquieu" },
    { t: "Nicht vom Wohlwollen des Metzgers, Brauers oder Bäckers erwarten wir unsere Mahlzeit, sondern von ihrer Berücksichtigung ihres eigenen Vorteils.", s: "Adam Smith" },
    { t: "Wohlstand für alle heißt nicht, dass alle gleich viel haben, sondern dass alle die Chance haben, am Wohlstand teilzuhaben.", s: "frei nach Ludwig Erhard" },
    { t: "Entwicklung ist nachhaltig, wenn sie die Bedürfnisse der Gegenwart befriedigt, ohne die Möglichkeiten künftiger Generationen zu gefährden.", s: "Brundtland-Bericht" },
    { t: "Eine Meinung, die nicht weh tut, ist keine Meinung, die man schützen müsste – aber sie darf nie zur Waffe werden.", s: "frei nach dem Bundesverfassungsgericht" },
    { t: "Die EU wird nicht in einem Zug geschaffen, sondern durch konkrete Errungenschaften.", s: "frei nach der Schuman-Erklärung" },
    { t: "Freiheit ohne soziale Sicherheit ist für viele nur die Freiheit, zu verhungern.", s: "frei nach dem Sozialstaatsverständnis des Grundgesetzes" },
    { t: "Wer die Vergangenheit nicht kennt, kann die Gegenwart nicht verstehen und die Zukunft nicht gestalten.", s: "frei nach Willy Brandt" },
    { t: "Demokratie heißt, sich in die eigenen Angelegenheiten einzumischen.", s: "Max Frisch" }
  ]
};

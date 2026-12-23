"use strict";

window.DeutschAcademyLevels = {
  A2: {
    id: "A2",
    lessonCount: 12,
    quizVersion: 1,
    passScore: 8,
    readingTitle: "Im Alltag, beim Einkaufen und auf Reisen",
    readingEyebrow: "LESEN · 3 KURZE DIALOGE",
    readingDescription: "اقرأ الحوارات الثلاثة، ثم أجب عن سؤال كل حوار.",
    vocabulary: [
      { german: "aufstehen", pronunciation: "OWF-shtay-en", arabic: "ينهض من النوم", category: "daily-routine" },
      { german: "sich waschen", pronunciation: "zikh VAH-shen", arabic: "يغتسل", category: "daily-routine" },
      { german: "sich anziehen", pronunciation: "zikh AHN-tsee-en", arabic: "يرتدي ملابسه", category: "daily-routine" },
      { german: "frühstücken", pronunciation: "FRÜH-shtük-en", arabic: "يتناول الإفطار", category: "daily-routine" },
      { german: "sich beeilen", pronunciation: "zikh beh-EYE-len", arabic: "يستعجل", category: "daily-routine" },
      { german: "zur Arbeit gehen", pronunciation: "tsoor AR-byt gay-en", arabic: "يذهب إلى العمل", category: "daily-routine" },
      { german: "anfangen", pronunciation: "AHN-fang-en", arabic: "يبدأ", category: "daily-routine" },
      { german: "Pause machen", pronunciation: "POW-zeh MAH-khen", arabic: "يأخذ استراحة", category: "daily-routine" },
      { german: "Feierabend haben", pronunciation: "FY-er-ah-bent HAH-ben", arabic: "ينتهي من العمل", category: "daily-routine" },
      { german: "nach Hause kommen", pronunciation: "nahkh HOW-zeh KOM-en", arabic: "يعود إلى المنزل", category: "daily-routine" },
      { german: "kochen", pronunciation: "KOKH-en", arabic: "يطبخ", category: "daily-routine" },
      { german: "aufräumen", pronunciation: "OWF-roy-men", arabic: "يرتّب", category: "daily-routine" },
      { german: "fernsehen", pronunciation: "FERN-zay-en", arabic: "يشاهد التلفاز", category: "daily-routine" },
      { german: "schlafen gehen", pronunciation: "SHLAH-fen gay-en", arabic: "يذهب إلى النوم", category: "daily-routine" },
      { german: "der Wecker", pronunciation: "der VEK-er", arabic: "منبّه", category: "daily-routine" },

      { german: "einkaufen", pronunciation: "EYN-kow-fen", arabic: "يتسوّق", category: "shopping" },
      { german: "das Geschäft", pronunciation: "das geh-SHEFT", arabic: "متجر", category: "shopping" },
      { german: "der Supermarkt", pronunciation: "der ZOO-per-markt", arabic: "متجر كبير", category: "shopping" },
      { german: "der Einkaufswagen", pronunciation: "der EYN-kowfs-vah-gen", arabic: "عربة التسوق", category: "shopping" },
      { german: "der Einkaufskorb", pronunciation: "der EYN-kowfs-korp", arabic: "سلّة التسوق", category: "shopping" },
      { german: "der Preis", pronunciation: "der PRYSS", arabic: "السعر", category: "shopping" },
      { german: "kosten", pronunciation: "KOS-ten", arabic: "يكلّف", category: "shopping" },
      { german: "bezahlen", pronunciation: "beh-TSAH-len", arabic: "يدفع", category: "shopping" },
      { german: "bar", pronunciation: "BAHR", arabic: "نقدًا", category: "shopping" },
      { german: "mit Karte bezahlen", pronunciation: "mit KAR-teh beh-TSAH-len", arabic: "يدفع بالبطاقة", category: "shopping" },
      { german: "die Kasse", pronunciation: "dee KAS-eh", arabic: "صندوق الدفع", category: "shopping" },
      { german: "das Angebot", pronunciation: "das AHN-geh-boht", arabic: "عرض خاص", category: "shopping" },
      { german: "brauchen", pronunciation: "BROW-khen", arabic: "يحتاج", category: "shopping" },
      { german: "die Größe", pronunciation: "dee GRÖH-seh", arabic: "المقاس", category: "shopping" },
      { german: "umtauschen", pronunciation: "OOM-tow-shen", arabic: "يستبدل", category: "shopping" },

      { german: "die Reise", pronunciation: "dee RY-zeh", arabic: "رحلة", category: "travel" },
      { german: "der Bahnhof", pronunciation: "der BAHN-hohf", arabic: "محطة القطار", category: "travel" },
      { german: "der Zug", pronunciation: "der TSOOK", arabic: "قطار", category: "travel" },
      { german: "der Fahrplan", pronunciation: "der FAHR-plahn", arabic: "جدول المواعيد", category: "travel" },
      { german: "das Gleis", pronunciation: "das GLYSS", arabic: "رصيف القطار", category: "travel" },
      { german: "die Fahrkarte", pronunciation: "dee FAHR-kar-teh", arabic: "تذكرة سفر", category: "travel" },
      { german: "der Koffer", pronunciation: "der KOF-er", arabic: "حقيبة سفر", category: "travel" },
      { german: "das Hotel", pronunciation: "das hoh-TEL", arabic: "فندق", category: "travel" },
      { german: "die Reservierung", pronunciation: "dee reh-zer-VEE-roong", arabic: "حجز", category: "travel" },
      { german: "ankommen", pronunciation: "AHN-kom-en", arabic: "يصل", category: "travel" },
      { german: "abfahren", pronunciation: "AHP-fah-ren", arabic: "يغادر", category: "travel" },
      { german: "umsteigen", pronunciation: "OOM-shty-gen", arabic: "يغيّر القطار", category: "travel" },
      { german: "der Flughafen", pronunciation: "der FLOOK-hah-fen", arabic: "مطار", category: "travel" },
      { german: "der Reisepass", pronunciation: "der RY-zeh-pahs", arabic: "جواز سفر", category: "travel" },
      { german: "die Verspätung", pronunciation: "dee fer-SHPAY-toong", arabic: "تأخير", category: "travel" }
    ],
    vocabularyFilters: [
      { id: "all", label: "Alle" },
      { id: "daily-routine", label: "Tagesablauf" },
      { id: "shopping", label: "Einkaufen" },
      { id: "travel", label: "Reisen" }
    ],
    practiceFilters: [
      { id: "all", label: "Alle Wörter" },
      { id: "daily-routine", label: "Tagesablauf" },
      { id: "shopping", label: "Einkaufen" },
      { id: "travel", label: "Reisen" }
    ],
    grammarTopics: [
      {
        id: "perfekt", label: "Perfekt", title: "Das Perfekt",
        explanation: "نستخدم زمن Perfekt غالبًا للتحدث عن أحداث ماضية في المحادثة. يتكوّن من haben أو sein في المرتبة الثانية، ومن اسم المفعول Partizip II في نهاية الجملة. تأتي الأفعال التي تدل على انتقال أو تغيّر حالة مع sein غالبًا.",
        table: { headers: ["Hilfsverb", "Beispiel", "بالعربية"], rows: [["haben", "Ich habe gelernt.", "لقد تعلمت."], ["sein", "Wir sind gefahren.", "لقد سافرنا."], ["Partizip II", "gemacht / gesehen", "اسم المفعول"]] },
        examples: [
          { german: "Ich habe gestern lange gearbeitet.", arabic: "عملت طويلًا أمس." },
          { german: "Sie ist mit dem Zug nach Berlin gefahren.", arabic: "سافرت إلى برلين بالقطار." },
          { german: "Wir haben am Abend zusammen gekocht.", arabic: "طبخنا معًا في المساء." }
        ],
        questions: [
          { prompt: "Ich ___ gestern viel gelernt.", options: ["habe", "bin", "hat"], correct: 0 },
          { prompt: "Er ___ nach Hause gegangen.", options: ["hat", "ist", "haben"], correct: 1 },
          { prompt: "Wir haben einen Film ___.", options: ["sehen", "sieht", "gesehen"], correct: 2 }
        ]
      },
      {
        id: "dative", label: "Dativ", title: "Der Dativ",
        explanation: "يأتي Dativ بعد بعض حروف الجر مثل mit وbei وzu، ويُستخدم غالبًا للمفعول غير المباشر. تتغير أدوات التعريف: der تصبح dem، وdie تصبح der، وdas تصبح dem، والجمع die تصبح den، ويضاف غالبًا n إلى الاسم في الجمع.",
        table: { headers: ["Nominativ", "Dativ", "Beispiel"], rows: [["der Mann", "dem Mann", "mit dem Mann"], ["die Frau", "der Frau", "bei der Frau"], ["das Kind", "dem Kind", "mit dem Kind"], ["die Kinder", "den Kindern", "mit den Kindern"]] },
        examples: [
          { german: "Ich fahre mit dem Bus zur Arbeit.", arabic: "أذهب إلى العمل بالحافلة." },
          { german: "Das Buch gehört der Studentin.", arabic: "الكتاب ملك للطالبة." },
          { german: "Wir helfen den Nachbarn.", arabic: "نساعد الجيران." }
        ],
        questions: [
          { prompt: "Ich fahre mit ___ Zug.", options: ["dem", "der", "den"], correct: 0 },
          { prompt: "Sie spricht mit ___ Lehrerin.", options: ["dem", "der", "die"], correct: 1 },
          { prompt: "Er hilft ___ Kindern.", options: ["die", "der", "den"], correct: 2 }
        ]
      },
      {
        id: "comparatives", label: "Komparativ", title: "Vergleiche mit dem Komparativ",
        explanation: "نكوّن صيغة المقارنة غالبًا بإضافة -er إلى الصفة، ونستخدم als عند المقارنة بين شيئين مختلفين. وللتعبير عن التساوي نستخدم so … wie. لبعض الصفات صيغ غير منتظمة مثل gut التي تصبح besser.",
        table: { headers: ["Positiv", "Komparativ", "Beispiel"], rows: [["schnell", "schneller", "Der Zug ist schneller als der Bus."], ["warm", "wärmer", "Heute ist es wärmer."], ["gut", "besser", "Das Essen ist besser."]] },
        examples: [
          { german: "Der Zug ist schneller als der Bus.", arabic: "القطار أسرع من الحافلة." },
          { german: "Heute ist es wärmer als gestern.", arabic: "الجو اليوم أدفأ من أمس." },
          { german: "Der Koffer ist so schwer wie die Tasche.", arabic: "حقيبة السفر ثقيلة مثل حقيبة اليد." }
        ],
        questions: [
          { prompt: "Ein Zug ist oft ___ als ein Bus.", options: ["schneller", "schnell", "am schnellsten"], correct: 0 },
          { prompt: "Heute ist es ___ als gestern. (warm)", options: ["wärmer", "warmer", "wärm"], correct: 0 },
          { prompt: "Mein Deutsch ist ___ als letztes Jahr. (gut)", options: ["guter", "besser", "am besten"], correct: 1 }
        ]
      },
      {
        id: "subordinate-clauses", label: "Nebensätze", title: "Nebensätze mit „weil“ und „dass“",
        explanation: "تربط weil السبب بما قبله، وتُدخل dass جملة متمّمة. في الجملة التابعة يأتي الفعل المصرف في النهاية، وتفصلها عن الجملة الرئيسية فاصلة. وإذا بدأت الجملة التابعة، يأتي الفعل المصرف في الجملة الرئيسية مباشرة بعد الفاصلة.",
        table: { headers: ["Konjunktion", "Verwendung", "Beispiel"], rows: [["weil", "سبب", "…, weil ich müde bin."], ["dass", "معلومة أو فكرة", "…, dass er heute kommt."], ["Verb", "في نهاية الجملة التابعة", "…, weil sie Deutsch lernt."]] },
        examples: [
          { german: "Ich bleibe zu Hause, weil ich krank bin.", arabic: "سأبقى في المنزل لأنني مريض." },
          { german: "Sie sagt, dass der Zug später kommt.", arabic: "تقول إن القطار سيصل متأخرًا." },
          { german: "Weil es regnet, nehmen wir ein Taxi.", arabic: "لأن المطر يهطل، سنستقل سيارة أجرة." }
        ],
        questions: [
          { prompt: "Ich gehe früh ins Bett, weil ich müde ___.", options: ["bin", "ist", "sein"], correct: 0 },
          { prompt: "Er sagt, dass er heute ___.", options: ["arbeitet", "arbeiten", "arbeitest"], correct: 0 },
          { prompt: "Weil sie krank ___, bleibt sie zu Hause.", options: ["ist", "bist", "sind"], correct: 0 }
        ]
      }
    ],
    reading: [
      {
        id: "morning-routine", title: "Morgens vor der Arbeit",
        dialogue: [
          { speaker: "ANNA", german: "Ich stehe um sechs Uhr auf und frühstücke um halb sieben." },
          { speaker: "PAUL", german: "Wann fängst du mit der Arbeit an?" },
          { speaker: "ANNA", german: "Um acht Uhr. Um zehn Uhr mache ich eine kurze Pause." }
        ],
        glossary: "aufstehen = ينهض · frühstücken = يتناول الإفطار · anfangen = يبدأ · die Pause = الاستراحة",
        question: { prompt: "Wann fängt Anna mit der Arbeit an?", options: [{ value: "six", label: "Um sechs Uhr." }, { value: "eight", label: "Um acht Uhr." }, { value: "ten", label: "Um zehn Uhr." }], answer: "eight" }
      },
      {
        id: "buying-a-jacket", title: "Eine Jacke kaufen",
        dialogue: [
          { speaker: "KUNDIN", german: "Guten Tag. Haben Sie diese Jacke in Größe M?" },
          { speaker: "VERKÄUFER", german: "Ja, hier ist Größe M. Sie kostet 49 Euro." },
          { speaker: "KUNDIN", german: "Gut, ich nehme sie und bezahle mit Karte." }
        ],
        glossary: "die Größe = المقاس · kosten = يكلّف · bezahlen = يدفع · mit Karte = بالبطاقة",
        question: { prompt: "Wie viel kostet die Jacke?", options: [{ value: "39", label: "39 Euro." }, { value: "49", label: "49 Euro." }, { value: "59", label: "59 Euro." }], answer: "49" }
      },
      {
        id: "at-the-station", title: "Am Bahnhof",
        dialogue: [
          { speaker: "LEA", german: "Wann fährt der Zug nach München ab?" },
          { speaker: "MITARBEITER", german: "Um 10:15 Uhr, von Gleis 4." },
          { speaker: "LEA", german: "Muss ich in Stuttgart umsteigen?" },
          { speaker: "MITARBEITER", german: "Nein, der Zug fährt direkt." }
        ],
        glossary: "abfahren = يغادر · das Gleis = رصيف القطار · umsteigen = يغيّر القطار · direkt = مباشر",
        question: { prompt: "Von welchem Gleis fährt der Zug ab?", options: [{ value: "two", label: "Von Gleis 2." }, { value: "four", label: "Von Gleis 4." }, { value: "six", label: "Von Gleis 6." }], answer: "four" }
      }
    ],
    quizQuestions: [
      { name: "q1", prompt: "Was bedeutet „aufstehen“?", answer: "rise", options: ["sleep", "rise", "cook"], labels: ["ينام", "ينهض من النوم", "يطبخ"], correctText: "Richtig: „aufstehen“ bedeutet ينهض من النوم.", incorrectText: "„Aufstehen“ bedeutet ينهض من النوم." },
      { name: "q2", prompt: "Er ___ gestern lange gearbeitet.", answer: "hat", options: ["hat", "ist", "haben"], labels: ["hat", "ist", "haben"], correctText: "Richtig: Das Perfekt von „arbeiten“ bildet man mit „haben“.", incorrectText: "„Arbeiten“ bildet das Perfekt mit „haben“: Er hat gearbeitet." },
      { name: "q3", prompt: "Ich fahre mit ___ Bus.", answer: "dem", options: ["dem", "den", "der"], labels: ["dem", "den", "der"], correctText: "Richtig: Nach „mit“ steht der Dativ: mit dem Bus.", incorrectText: "Nach „mit“ steht der Dativ: mit dem Bus." },
      { name: "q4", prompt: "Ein Zug ist oft ___ als ein Bus.", answer: "faster", options: ["faster", "fast", "fastest"], labels: ["schneller", "schnell", "am schnellsten"], correctText: "Richtig: Der Komparativ von „schnell“ ist „schneller“.", incorrectText: "Der Komparativ von „schnell“ ist „schneller“." },
      { name: "q5", prompt: "Ich bleibe zu Hause, weil ich krank ___.", answer: "bin", options: ["bin", "ist", "sein"], labels: ["bin", "ist", "sein"], correctText: "Richtig: Das Verb steht im Nebensatz am Ende.", incorrectText: "Im Nebensatz mit „weil“ steht das Verb am Ende: weil ich krank bin." },
      { name: "q6", prompt: "Was bedeutet „der Fahrplan“?", answer: "timetable", options: ["ticket", "timetable", "platform"], labels: ["تذكرة", "جدول المواعيد", "رصيف القطار"], correctText: "Richtig: „der Fahrplan“ bedeutet جدول المواعيد.", incorrectText: "„Der Fahrplan“ bedeutet جدول المواعيد." },
      { name: "q7", prompt: "Sie hat die Jacke mit Karte ___.", answer: "paid", options: ["paid", "bought", "changed"], labels: ["bezahlt", "bezahlen", "umgetauscht"], correctText: "Richtig: „bezahlen“ bedeutet يدفع.", incorrectText: "Mit Karte bezahlt man: Sie hat die Jacke bezahlt." },
      { name: "q8", prompt: "Wir ___ nach Hause gefahren.", answer: "are", options: ["have", "are", "has"], labels: ["haben", "sind", "hat"], correctText: "Richtig: Die Bewegung „fahren“ bildet das Perfekt mit „sein“.", incorrectText: "„Fahren“ bildet das Perfekt hier mit „sein“: Wir sind gefahren." },
      { name: "q9", prompt: "Er sagt, ___ er heute kommt.", answer: "that", options: ["because", "that", "if"], labels: ["weil", "dass", "wenn"], correctText: "Richtig: „dass“ leitet hier eine Aussage ein.", incorrectText: "„Dass“ leitet hier die Aussage ein: Er sagt, dass er kommt." },
      { name: "q10", prompt: "Was bedeutet „umsteigen“?", answer: "change", options: ["arrive", "depart", "change"], labels: ["يصل", "يغادر", "يغيّر القطار"], correctText: "Richtig: „umsteigen“ bedeutet يغيّر القطار.", incorrectText: "„Umsteigen“ bedeutet يغيّر القطار." }
    ]
  }
};

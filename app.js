"use strict";

const vocabulary = [
  { german: "Hallo", pronunciation: "HA-loh", arabic: "مرحباً" },
  { german: "Guten Morgen", pronunciation: "GOO-ten MOR-gen", arabic: "صباح الخير" },
  { german: "Guten Tag", pronunciation: "GOO-ten TAHK", arabic: "طاب يومك" },
  { german: "Guten Abend", pronunciation: "GOO-ten AH-bent", arabic: "مساء الخير" },
  { german: "Tschüss", pronunciation: "CHÜSS", arabic: "إلى اللقاء" },
  { german: "Auf Wiedersehen", pronunciation: "owf VEE-der-zay-en", arabic: "إلى اللقاء (رسمي)" },
  { german: "Danke", pronunciation: "DAHN-keh", arabic: "شكراً" },
  { german: "Bitte", pronunciation: "BIT-teh", arabic: "من فضلك / العفو" },
  { german: "Wie heißt du?", pronunciation: "vee HYST doo", arabic: "ما اسمك؟" },
  { german: "Ich heiße…", pronunciation: "ikh HY-sseh", arabic: "اسمي…" },
  { german: "Wie geht es dir?", pronunciation: "vee gayt es deer", arabic: "كيف حالك؟" },
  { german: "Sehr gut, danke.", pronunciation: "zayr goot DAHN-keh", arabic: "بخير، شكراً" },
  { german: "eins", pronunciation: "EYNSS", arabic: "واحد", category: "numbers" },
  { german: "zwei", pronunciation: "TSVY", arabic: "اثنان", category: "numbers" },
  { german: "drei", pronunciation: "DRY", arabic: "ثلاثة", category: "numbers" },
  { german: "vier", pronunciation: "FEER", arabic: "أربعة", category: "numbers" },
  { german: "fünf", pronunciation: "FÜNF", arabic: "خمسة", category: "numbers" },
  { german: "sechs", pronunciation: "ZEKS", arabic: "ستة", category: "numbers" },
  { german: "sieben", pronunciation: "ZEE-ben", arabic: "سبعة", category: "numbers" },
  { german: "acht", pronunciation: "AHKT", arabic: "ثمانية", category: "numbers" },
  { german: "neun", pronunciation: "NOYN", arabic: "تسعة", category: "numbers" },
  { german: "zehn", pronunciation: "TSAYN", arabic: "عشرة", category: "numbers" },
  { german: "rot", pronunciation: "ROHT", arabic: "أحمر", category: "colors" },
  { german: "blau", pronunciation: "BLOW", arabic: "أزرق", category: "colors" },
  { german: "grün", pronunciation: "GRÜN", arabic: "أخضر", category: "colors" },
  { german: "gelb", pronunciation: "GELP", arabic: "أصفر", category: "colors" },
  { german: "schwarz", pronunciation: "SHVARTS", arabic: "أسود", category: "colors" },
  { german: "weiß", pronunciation: "VYSS", arabic: "أبيض", category: "colors" },
  { german: "orange", pronunciation: "oh-RAHNZH", arabic: "برتقالي", category: "colors" },
  { german: "rosa", pronunciation: "ROH-zah", arabic: "وردي", category: "colors" },
  { german: "braun", pronunciation: "BROWN", arabic: "بني", category: "colors" },
  { german: "grau", pronunciation: "GROW", arabic: "رمادي", category: "colors" },
  { german: "der Frühling", pronunciation: "der FRÜH-ling", arabic: "الربيع", category: "seasons" },
  { german: "der Sommer", pronunciation: "der ZOM-mer", arabic: "الصيف", category: "seasons" },
  { german: "der Herbst", pronunciation: "der HERPST", arabic: "الخريف", category: "seasons" },
  { german: "der Winter", pronunciation: "der VIN-ter", arabic: "الشتاء", category: "seasons" },
  { german: "Montag", pronunciation: "MOHN-tahk", arabic: "الاثنين", category: "days" },
  { german: "Dienstag", pronunciation: "DEENSS-tahk", arabic: "الثلاثاء", category: "days" },
  { german: "Mittwoch", pronunciation: "MIT-vokh", arabic: "الأربعاء", category: "days" },
  { german: "Donnerstag", pronunciation: "DON-ers-tahk", arabic: "الخميس", category: "days" },
  { german: "Freitag", pronunciation: "FRY-tahk", arabic: "الجمعة", category: "days" },
  { german: "Samstag", pronunciation: "ZAHMSS-tahk", arabic: "السبت", category: "days" },
  { german: "Sonntag", pronunciation: "ZON-tahk", arabic: "الأحد", category: "days" },
  { german: "Januar", pronunciation: "YAH-noo-ar", arabic: "يناير", category: "months" },
  { german: "Februar", pronunciation: "FAY-broo-ar", arabic: "فبراير", category: "months" },
  { german: "März", pronunciation: "MERTS", arabic: "مارس", category: "months" },
  { german: "April", pronunciation: "ah-PRIL", arabic: "أبريل", category: "months" },
  { german: "Mai", pronunciation: "MY", arabic: "مايو", category: "months" },
  { german: "Juni", pronunciation: "YOO-nee", arabic: "يونيو", category: "months" },
  { german: "Juli", pronunciation: "YOO-lee", arabic: "يوليو", category: "months" },
  { german: "August", pronunciation: "OW-goost", arabic: "أغسطس", category: "months" },
  { german: "September", pronunciation: "zep-TEM-ber", arabic: "سبتمبر", category: "months" },
  { german: "Oktober", pronunciation: "ok-TOH-ber", arabic: "أكتوبر", category: "months" },
  { german: "November", pronunciation: "no-VEM-ber", arabic: "نوفمبر", category: "months" },
  { german: "Dezember", pronunciation: "de-TSEM-ber", arabic: "ديسمبر", category: "months" },
  { german: "die Familie", pronunciation: "dee fah-MEE-lee-eh", arabic: "العائلة", category: "family" },
  { german: "der Vater", pronunciation: "der FAH-ter", arabic: "الأب", category: "family" },
  { german: "die Mutter", pronunciation: "dee MUT-ter", arabic: "الأم", category: "family" },
  { german: "der Bruder", pronunciation: "der BROO-der", arabic: "الأخ", category: "family" },
  { german: "die Schwester", pronunciation: "dee SHVES-ter", arabic: "الأخت", category: "family" },
  { german: "der Sohn", pronunciation: "der ZOHN", arabic: "الابن", category: "family" },
  { german: "die Tochter", pronunciation: "dee TOKH-ter", arabic: "الابنة", category: "family" },
  { german: "der Großvater", pronunciation: "der GROHS-fah-ter", arabic: "الجد", category: "family" },
  { german: "die Großmutter", pronunciation: "dee GROHS-mut-ter", arabic: "الجدة", category: "family" },
  { german: "die Eltern", pronunciation: "dee EL-tern", arabic: "الوالدان", category: "family" },
  { german: "die Tomate", pronunciation: "dee toh-MAH-teh", arabic: "طماطم", category: "vegetables" },
  { german: "die Kartoffel", pronunciation: "dee kar-TOF-fel", arabic: "بطاطس", category: "vegetables" },
  { german: "die Zwiebel", pronunciation: "dee TSVEE-bel", arabic: "بصل", category: "vegetables" },
  { german: "die Karotte", pronunciation: "dee kah-ROT-teh", arabic: "جزر", category: "vegetables" },
  { german: "die Gurke", pronunciation: "dee GOOR-keh", arabic: "خيار", category: "vegetables" },
  { german: "die Paprika", pronunciation: "dee PAH-pree-kah", arabic: "فلفل", category: "vegetables" },
  { german: "der Knoblauch", pronunciation: "der KNOH-blowkh", arabic: "ثوم", category: "vegetables" },
  { german: "der Salat", pronunciation: "der zah-LAHT", arabic: "خس", category: "vegetables" },
  { german: "die Zucchini", pronunciation: "dee tsoo-KEE-nee", arabic: "كوسا", category: "vegetables" },
  { german: "die Aubergine", pronunciation: "dee oh-ber-ZHEE-neh", arabic: "باذنجان", category: "vegetables" },
  { german: "der Apfel", pronunciation: "der AP-fel", arabic: "تفاح", category: "fruits" },
  { german: "die Banane", pronunciation: "dee bah-NAH-neh", arabic: "موز", category: "fruits" },
  { german: "die Orange", pronunciation: "dee oh-RAHN-zheh", arabic: "برتقال", category: "fruits" },
  { german: "die Erdbeere", pronunciation: "dee ERT-bay-reh", arabic: "فراولة", category: "fruits" },
  { german: "die Traube", pronunciation: "dee TROW-beh", arabic: "عنب", category: "fruits" },
  { german: "die Wassermelone", pronunciation: "dee VAHS-ser-meh-LOH-neh", arabic: "بطيخ", category: "fruits" },
  { german: "der Pfirsich", pronunciation: "der PFEER-zikh", arabic: "خوخ", category: "fruits" },
  { german: "die Birne", pronunciation: "dee BEER-neh", arabic: "إجاص", category: "fruits" },
  { german: "die Zitrone", pronunciation: "dee tsee-TROH-neh", arabic: "ليمون", category: "fruits" },
  { german: "die Feige", pronunciation: "dee FY-geh", arabic: "تين", category: "fruits" },
  { german: "der Tisch", pronunciation: "der TISH", arabic: "طاولة", category: "household" },
  { german: "der Stuhl", pronunciation: "der SHTOOL", arabic: "كرسي", category: "household" },
  { german: "das Bett", pronunciation: "das BET", arabic: "سرير", category: "household" },
  { german: "das Sofa", pronunciation: "das ZOH-fah", arabic: "أريكة", category: "household" },
  { german: "der Schrank", pronunciation: "der SHRAHNK", arabic: "خزانة", category: "household" },
  { german: "der Kühlschrank", pronunciation: "der KÜHL-shrahnk", arabic: "ثلاجة", category: "household" },
  { german: "der Herd", pronunciation: "der HAYRT", arabic: "موقد", category: "household" },
  { german: "die Waschmaschine", pronunciation: "dee VAHSH-mah-SHEE-neh", arabic: "غسالة", category: "household" },
  { german: "der Fernseher", pronunciation: "der FERN-zay-er", arabic: "تلفاز", category: "household" },
  { german: "die Lampe", pronunciation: "dee LAHM-peh", arabic: "مصباح", category: "household" }
];

const vocabularyFilters = [
  { id: "all", label: "All" },
  { id: "basics", label: "Basics" },
  { id: "numbers", label: "Numbers" },
  { id: "colors", label: "Colors" },
  { id: "seasons", label: "Seasons" },
  { id: "days", label: "Days" },
  { id: "months", label: "Months" },
  { id: "family", label: "Family" },
  { id: "vegetables", label: "Vegetables" },
  { id: "fruits", label: "Fruits" },
  { id: "household", label: "Household items" }
];
const STORAGE_KEY = "deutsch-academy-progress-v1";
const QUIZ_VERSION = 2;
const QUIZ_PASS_SCORE = 4;
const quizQuestions = [
  { name: "q1", prompt: "Was bedeutet „Guten Morgen“?", answer: "morning", options: ["hello", "morning", "night"], labels: ["Guten Tag", "صباح الخير", "Gute Nacht"], correctText: "Richtig! „Guten Morgen“ heißt صباح الخير.", incorrectText: "„Guten Morgen“ heißt صباح الخير; „Guten Tag“ heißt طاب يومك." },
  { name: "q2", prompt: "Ergänze: „Ich ___ Omar.“", answer: "bin", options: ["bist", "bin", "sind"], labels: ["bist", "bin", "sind"], correctText: "Richtig: Zu „ich“ gehört die Form „bin“.", incorrectText: "Bei „ich“ verwenden wir „bin“: Ich bin Omar." },
  { name: "q3", prompt: "Wie sagst du „من المغرب“?", answer: "aus", options: ["aus", "bin", "heiße"], labels: ["Ich komme aus Marokko.", "Ich bin Marokko.", "Ich heiße Marokko."], correctText: "Richtig: „aus Marokko“ bedeutet من المغرب.", incorrectText: "Für die Herkunft sagen wir „Ich komme aus Marokko.“" },
  { name: "q4", prompt: "Was bedeutet „drei“?", answer: "three", options: ["two", "three", "five"], labels: ["اثنان", "ثلاثة", "خمسة"], correctText: "Richtig: „drei“ bedeutet ثلاثة.", incorrectText: "„Drei“ bedeutet ثلاثة." },
  { name: "q5", prompt: "Was bedeutet „acht“?", answer: "eight", options: ["six", "eight", "nine"], labels: ["ستة", "ثمانية", "تسعة"], correctText: "Richtig: „acht“ bedeutet ثمانية.", incorrectText: "„Acht“ bedeutet ثمانية." }
];
const grammarTopics = [
  {
    id: "sein", label: "sein", title: "Sich vorstellen mit „sein“",
    explanation: "يُستعمل الفعل sein بمعنى «يكون»، ويتغير تصريفه بحسب الضمير. في الجملة الخبرية يأتي الفعل المصرف عادةً في المرتبة الثانية.",
    table: {
      headers: ["Pronomen", "Form", "المعنى"],
      rows: [["ich", "bin", "أنا"], ["du", "bist", "أنت"], ["er / sie", "ist", "هو / هي"], ["wir", "sind", "نحن"], ["ihr", "seid", "أنتم"], ["sie / Sie", "sind", "هم / هنّ / حضرتكم"]]
    },
    examples: [
      { german: "Ich bin Sara.", arabic: "أنا سارة. — اسمي سارة." },
      { german: "Du bist sehr nett.", arabic: "أنت لطيف جدًا. — أنت ودود جدًا." },
      { german: "Wir sind heute zu Hause.", arabic: "نحن في المنزل اليوم." }
    ],
    questions: [
      { prompt: "Ich ___ Sara.", options: ["bin", "bist", "ist"], correct: 0 },
      { prompt: "Wir ___ heute zu Hause.", options: ["ist", "sind", "seid"], correct: 1 },
      { prompt: "Frau Keller ___ Lehrerin.", options: ["bin", "bist", "ist"], correct: 2 }
    ],
    tip: "غالبًا ما يأتي الفعل في المرتبة الثانية في الجملة."
  },
  {
    id: "personal-pronouns", label: "Personalpronomen", title: "Personalpronomen",
    explanation: "تدل الضمائر الشخصية على المتحدث أو المخاطَب أو الغائب، وتحلّ محل الاسم لتجنب تكراره. انتبه إلى الفرق بين sie للمفرد المؤنث أو الجمع، وSie للاحترام.",
    table: {
      headers: ["Deutsch", "بالعربية"],
      rows: [["ich", "أنا"], ["du", "أنت"], ["er", "هو"], ["sie", "هي"], ["es", "ضمير محايد يُستخدم مع الأسماء المحايدة"], ["wir", "نحن"], ["ihr", "أنتم / أنتنّ"], ["sie (Plural)", "هم / هنّ"], ["Sie", "حضرتك / حضراتكم"]]
    },
    examples: [
      { german: "Ich komme aus Berlin.", arabic: "أنا من برلين." },
      { german: "Du lernst Deutsch.", arabic: "أنت تتعلم الألمانية." },
      { german: "Wir wohnen in Hamburg.", arabic: "نحن نسكن في هامبورغ." }
    ],
    questions: [
      { prompt: "Maria ist Ärztin. ___ wohnt in Bonn.", options: ["Er", "Sie", "Es"], correct: 1 },
      { prompt: "___ lernen heute Deutsch. (Ali und ich)", options: ["Wir", "Ihr", "Sie"], correct: 0 },
      { prompt: "Herr Müller, wohnen ___ in Berlin?", options: ["du", "ihr", "Sie"], correct: 2 }
    ]
  },
  {
    id: "haben", label: "haben", title: "Das Verb „haben“",
    explanation: "يعني الفعل haben «يملك» أو «لديه». يتغير تصريفه بحسب الضمير، ويُستخدم أيضًا في تعبيرات شائعة مثل «لدي وقت».",
    table: {
      headers: ["Pronomen", "Form", "المعنى"],
      rows: [["ich", "habe", "لديّ"], ["du", "hast", "لديك"], ["er / sie / es", "hat", "لديه / لديها"], ["wir", "haben", "لدينا"], ["ihr", "habt", "لديكم"], ["sie / Sie", "haben", "لديهم / لديكم"]]
    },
    examples: [
      { german: "Ich habe einen Bruder.", arabic: "لديّ أخ." },
      { german: "Du hast ein Fahrrad.", arabic: "لديك دراجة." },
      { german: "Wir haben heute Zeit.", arabic: "لدينا وقت اليوم." }
    ],
    questions: [
      { prompt: "Ich ___ einen Bruder.", options: ["hast", "habe", "hat"], correct: 1 },
      { prompt: "Du ___ ein Fahrrad.", options: ["hast", "habt", "haben"], correct: 0 },
      { prompt: "Wir ___ heute Zeit.", options: ["hat", "habt", "haben"], correct: 2 }
    ]
  },
  {
    id: "regular-verbs", label: "Regelmäßige Verben", title: "Regelmäßige Verben im Präsens",
    explanation: "لتصريف الفعل المنتظم في المضارع، نحذف النهاية -en من المصدر ونضيف نهاية تناسب الضمير. تبقى قاعدة الجذر ثابتة غالبًا؛ وقد تُضاف e قبل بعض النهايات لتسهيل النطق، مثل arbeitest.",
    table: {
      headers: ["Pronomen", "Endung", "Beispiel: lernen"],
      rows: [["ich", "-e", "lerne"], ["du", "-st", "lernst"], ["er / sie / es", "-t", "lernt"], ["wir", "-en", "lernen"], ["ihr", "-t", "lernt"], ["sie / Sie", "-en", "lernen"]]
    },
    examples: [
      { german: "Ich lerne Deutsch.", arabic: "أنا أتعلم الألمانية." },
      { german: "Du arbeitest heute.", arabic: "أنت تعمل اليوم." },
      { german: "Wir spielen im Park.", arabic: "نحن نلعب في الحديقة." }
    ],
    questions: [
      { prompt: "Ich ___ heute Deutsch.", options: ["lernst", "lernt", "lerne"], correct: 2 },
      { prompt: "Du ___ im Park.", options: ["spielst", "spiele", "spielt"], correct: 0 },
      { prompt: "Er ___ in Berlin.", options: ["wohne", "wohnt", "wohnst"], correct: 1 }
    ]
  },
  {
    id: "irregular-verbs", label: "Unregelmäßige Verben", title: "Häufige unregelmäßige Verben",
    explanation: "تتغير حركة الجذر في بعض الأفعال عند تصريفها مع du وer وsie وes في المضارع. تبقى النهايات المعتادة، لكن حركة الجذر تتبدل.",
    table: {
      headers: ["Infinitiv", "du", "er / sie / es"],
      rows: [["sprechen", "sprichst", "spricht"], ["fahren", "fährst", "fährt"], ["essen", "isst", "isst"], ["lesen", "liest", "liest"], ["sehen", "siehst", "sieht"]]
    },
    examples: [
      { german: "Du sprichst sehr gut Deutsch.", arabic: "أنت تتحدث الألمانية جيدًا جدًا." },
      { german: "Er fährt mit dem Bus und sieht seine Freunde.", arabic: "يذهب بالحافلة ويرى أصدقاءه." },
      { german: "Sie isst einen Apfel und liest ein Buch.", arabic: "هي تأكل تفاحة وتقرأ كتابًا." }
    ],
    questions: [
      { prompt: "Du ___ mit deiner Lehrerin.", options: ["sprechen", "sprichst", "sprecht"], correct: 1 },
      { prompt: "Er ___ nach Berlin.", options: ["fahrt", "fahren", "fährt"], correct: 2 },
      { prompt: "Das Kind ___ Brot.", options: ["isst", "esst", "essen"], correct: 0 }
    ]
  },
  {
    id: "articles", label: "Artikel", title: "Bestimmte und unbestimmte Artikel",
    explanation: "الأسماء الألمانية لها ثلاثة أجناس: المذكر والمؤنث والمحايد. نستخدم der وdie وdas مع الاسم المعروف، وein وeine مع المفرد غير المحدد. في الجمع نستخدم die، ولا توجد أداة تنكير للجمع.",
    table: {
      headers: ["النوع", "Bestimmt", "Unbestimmt", "Beispiel"],
      rows: [["مذكر", "der", "ein", "der Tisch / ein Tisch"], ["مؤنث", "die", "eine", "die Lampe / eine Lampe"], ["محايد", "das", "ein", "das Buch / ein Buch"], ["جمع", "die", "—", "die Bücher"]]
    },
    examples: [
      { german: "Der Tisch ist neu.", arabic: "الطاولة جديدة." },
      { german: "Eine Lampe ist hell.", arabic: "مصباحٌ مضيء." },
      { german: "Die Bücher sind interessant.", arabic: "الكتب ممتعة." }
    ],
    questions: [
      { prompt: "___ Apfel ist rot.", options: ["Der", "Die", "Das"], correct: 0 },
      { prompt: "Das ist ___ Lampe.", options: ["ein", "eine", "einen"], correct: 1 },
      { prompt: "___ Kinder spielen.", options: ["Der", "Die", "Das"], correct: 1 }
    ]
  },
  {
    id: "negation", label: "Verneinung", title: "Verneinung mit „nicht“ und „kein“",
    explanation: "نستخدم nicht لنفي الفعل أو الصفة أو الجملة، ونستخدم kein لنفي اسم يأتي عادةً مع أداة تنكير أو من دون أداة. تتغير نهاية kein بحسب جنس الاسم وعدده وحالته الإعرابية.",
    table: {
      headers: ["اسم", "نفي بـ kein"],
      rows: [["مذكر", "kein Mann"], ["مؤنث", "keine Frau"], ["محايد", "kein Kind"], ["جمع", "keine Kinder"]]
    },
    examples: [
      { german: "Ich habe kein Auto.", arabic: "ليس لديّ سيارة." },
      { german: "Das Zimmer ist nicht groß.", arabic: "الغرفة ليست كبيرة." },
      { german: "Er kommt heute nicht.", arabic: "هو لا يأتي اليوم." }
    ],
    questions: [
      { prompt: "Ich habe ___ Auto.", options: ["kein", "keinen", "nicht"], correct: 0 },
      { prompt: "Das Wetter ist ___ schön.", options: ["kein", "keine", "nicht"], correct: 2 },
      { prompt: "Sie hat ___ Katze.", options: ["keinen", "keine", "nicht"], correct: 1 }
    ]
  },
  {
    id: "word-order", label: "Wortstellung", title: "Wortstellung: Aussagen und Fragen",
    explanation: "في الجملة الخبرية الرئيسية يأتي الفعل المصرف غالبًا في المرتبة الثانية. في سؤال أداة الاستفهام تأتي الأداة أولًا ثم الفعل والفاعل، أما سؤال نعم أو لا فيبدأ بالفعل.",
    table: {
      headers: ["Satzart", "Wortstellung"],
      rows: [["Aussage", "فاعل + فعل مصرف + بقية الجملة"], ["W-Frage", "أداة استفهام + فعل + فاعل"], ["Ja/Nein-Frage", "فعل + فاعل + بقية الجملة"]]
    },
    examples: [
      { german: "Ich lerne heute Deutsch.", arabic: "أنا أتعلم الألمانية اليوم." },
      { german: "Wo wohnst du?", arabic: "أين تسكن؟" },
      { german: "Wohnst du in Berlin?", arabic: "هل تسكن في برلين؟" }
    ],
    questions: [
      { prompt: "Heute ___ ich Deutsch.", options: ["lerne", "lernst", "lernen"], correct: 0 },
      { prompt: "___ wohnst du?", options: ["Wo", "Wer", "Was"], correct: 0 },
      { prompt: "___ du in Berlin?", options: ["Wohnt", "Wohnst", "Wohnen"], correct: 1 }
    ]
  },
  {
    id: "accusative", label: "Akkusativ", title: "Der Akkusativ",
    explanation: "تُستخدم حالة النصب (Akkusativ) غالبًا للمفعول به المباشر، أي الشخص أو الشيء الذي يقع عليه الفعل. يتغير der إلى den وein إلى einen للمذكر، بينما تبقى أدوات المؤنث والمحايد كما هي.",
    table: {
      headers: ["Nominativ", "Akkusativ", "Beispiel"],
      rows: [["der", "den", "den Hund"], ["die", "die", "die Tasche"], ["das", "das", "das Buch"], ["ein", "einen", "einen Apfel"], ["eine", "eine", "eine Katze"]]
    },
    examples: [
      { german: "Ich sehe den Hund.", arabic: "أنا أرى الكلب." },
      { german: "Er kauft einen Apfel.", arabic: "هو يشتري تفاحة." },
      { german: "Wir haben eine Katze.", arabic: "لدينا قطة." }
    ],
    questions: [
      { prompt: "Ich sehe ___ Hund.", options: ["der", "den", "dem"], correct: 1 },
      { prompt: "Er kauft ___ Apfel.", options: ["ein", "einen", "eine"], correct: 1 },
      { prompt: "Wir besuchen ___ Freundin.", options: ["die", "der", "das"], correct: 0 }
    ]
  },
  {
    id: "possessives", label: "Possessivartikel", title: "Possessivartikel",
    explanation: "تدل أدوات الملكية على صاحب الشيء: mein للمتكلم، dein للمخاطَب، sein للمذكر أو المحايد، وihr للمؤنث. تتغير نهايتها بحسب جنس الاسم وعدده وحالته، مثل ein.",
    table: {
      headers: ["Person", "Possessivartikel", "Beispiel"],
      rows: [["ich", "mein", "mein Vater / meine Mutter"], ["du", "dein", "dein Bruder / deine Tasche"], ["er / es", "sein", "sein Buch"], ["sie", "ihr", "ihre Tasche"]]
    },
    examples: [
      { german: "Mein Bruder wohnt in Berlin.", arabic: "أخي يسكن في برلين." },
      { german: "Deine Schwester lernt Deutsch.", arabic: "أختك تتعلم الألمانية." },
      { german: "Paul sucht sein Buch, und Sara sucht ihre Tasche.", arabic: "يبحث بول عن كتابه، وتبحث سارة عن حقيبتها." }
    ],
    questions: [
      { prompt: "Ich suche ___ Schlüssel.", options: ["mein", "meinen", "meiner"], correct: 1 },
      { prompt: "Du hast ___ Tasche.", options: ["dein", "deinen", "deine"], correct: 2 },
      { prompt: "Paul liebt ___ Hund.", options: ["sein", "seine", "seinen"], correct: 2 }
    ]
  },
  {
    id: "modal-verbs", label: "Modalverben", title: "Modalverben: können, müssen, möchten",
    explanation: "يأتي الفعل الناقص المصرف في المرتبة الثانية، ويأتي الفعل الأساسي بصيغة المصدر في نهاية الجملة. können للقدرة، müssen للضرورة، وmöchten للتعبير المهذب عن الرغبة.",
    table: {
      headers: ["Verb", "ich", "du", "er / sie"],
      rows: [["können", "kann", "kannst", "kann"], ["müssen", "muss", "musst", "muss"], ["möchten", "möchte", "möchtest", "möchte"]]
    },
    examples: [
      { german: "Ich kann gut schwimmen.", arabic: "أستطيع السباحة جيدًا." },
      { german: "Wir müssen heute lernen.", arabic: "يجب أن نتعلم اليوم." },
      { german: "Möchtest du einen Kaffee trinken?", arabic: "هل ترغب في شرب قهوة؟" }
    ],
    questions: [
      { prompt: "Ich ___ gut schwimmen.", options: ["kann", "kannst", "können"], correct: 0 },
      { prompt: "Wir ___ heute lernen.", options: ["muss", "müssen", "musst"], correct: 1 },
      { prompt: "___ du einen Tee trinken?", options: ["Möchte", "Möchtest", "Möchtet"], correct: 1 }
    ]
  },
  {
    id: "separable-verbs", label: "Trennbare Verben", title: "Trennbare Verben",
    explanation: "في بعض الأفعال ينفصل المقطع الأول عن الفعل في الجملة الرئيسية. يُصرّف الفعل في المرتبة الثانية، وينتقل المقطع المنفصل إلى نهاية الجملة.",
    table: {
      headers: ["Infinitiv", "Beispiel im Satz"],
      rows: [["aufstehen", "Ich stehe früh auf."], ["einkaufen", "Wir kaufen heute ein."], ["anrufen", "Sie ruft ihre Mutter an."]]
    },
    examples: [
      { german: "Ich stehe um sieben Uhr auf.", arabic: "أستيقظ في الساعة السابعة." },
      { german: "Wir kaufen am Samstag ein.", arabic: "نتسوق يوم السبت." },
      { german: "Rufst du deine Mutter heute an?", arabic: "هل تتصل بوالدتك اليوم؟" }
    ],
    questions: [
      { prompt: "Ich stehe um sechs Uhr ___.", options: ["auf", "ein", "an"], correct: 0 },
      { prompt: "Wir kaufen am Samstag ___.", options: ["an", "auf", "ein"], correct: 2 },
      { prompt: "Rufst du deine Mutter heute ___?", options: ["ein", "an", "auf"], correct: 1 }
    ]
  },
  {
    id: "imperative", label: "Imperativ", title: "Der Imperativ",
    explanation: "نستخدم صيغة الأمر لإعطاء توجيه أو طلب. تختلف الصيغة بحسب المخاطَب: du أو ihr أو Sie. غالبًا لا نذكر الضمير مع du وihr، بينما يأتي Sie بعد الفعل في صيغة الاحترام.",
    table: {
      headers: ["Anrede", "Beispiel"],
      rows: [["du", "Komm!"], ["ihr", "Kommt!"], ["Sie", "Kommen Sie!"]]
    },
    examples: [
      { german: "Komm bitte herein!", arabic: "تفضل بالدخول من فضلك." },
      { german: "Macht bitte das Fenster auf!", arabic: "افتحوا النافذة من فضلكم." },
      { german: "Sprechen Sie bitte langsam!", arabic: "تحدث من فضلك ببطء." }
    ],
    questions: [
      { prompt: "du: ___ bitte die Tür!", options: ["Schließ", "Schließt", "Schließen Sie"], correct: 0 },
      { prompt: "ihr: ___ bitte leise!", options: ["Sei", "Seid", "Sind"], correct: 1 },
      { prompt: "___ Sie bitte hier!", options: ["Warten", "Wartet", "Wartest"], correct: 0 }
    ]
  },
  {
    id: "prepositions", label: "Präpositionen", title: "Präpositionen für Ort und Zeit",
    explanation: "تُحدد حروف الجر الزمان أو المكان. نستخدم um مع الساعة، وam مع أيام الأسبوع، وim مع الأشهر والفصول. ومع in وauf وunter نستخدم حالة الجر (Dativ) للمكان الثابت، وحالة النصب (Akkusativ) عند التعبير عن اتجاه إلى مكان.",
    table: {
      headers: ["Präposition", "Verwendung", "Beispiel"],
      rows: [["um", "الساعة", "um 8 Uhr"], ["am", "أيام الأسبوع", "am Montag"], ["im", "الأشهر والفصول", "im Sommer"], ["in", "داخل مكان", "in der Schule"], ["auf", "على سطح", "auf dem Tisch"], ["unter", "أسفل شيء", "unter dem Bett"]]
    },
    examples: [
      { german: "Der Kurs beginnt um 9 Uhr.", arabic: "تبدأ الدورة في الساعة التاسعة." },
      { german: "Am Montag bin ich in der Schule.", arabic: "أنا في المدرسة يوم الاثنين." },
      { german: "Das Buch liegt auf dem Tisch.", arabic: "الكتاب موضوع على الطاولة." }
    ],
    questions: [
      { prompt: "Der Zug fährt ___ 8 Uhr ab.", options: ["um", "am", "im"], correct: 0 },
      { prompt: "___ Montag haben wir Deutsch.", options: ["Im", "Am", "Um"], correct: 1 },
      { prompt: "Das Buch liegt ___ dem Tisch.", options: ["in", "unter", "auf"], correct: 2 }
    ]
  }
];
const levelCatalog = window.DeutschAcademyLevels;
levelCatalog.A1 = {
  id: "A1",
  title: "Deine erste Lektion",
  lessonCount: 12,
  readingTitle: "Im Sprachkurs",
  readingEyebrow: "LESEN · KURZER DIALOG",
  readingDescription: "اقرأ الحوار بتمهّل، ثم أجب عن السؤال لإكمال التمرين.",
  quizVersion: QUIZ_VERSION,
  passScore: QUIZ_PASS_SCORE,
  vocabulary,
  vocabularyFilters,
  practiceFilters: [
    { id: "all", label: "Alle Wörter" },
    { id: "basics", label: "Basics" },
    { id: "numbers", label: "Zahlen" },
    { id: "colors", label: "Farben" },
    { id: "seasons", label: "Jahreszeiten" },
    { id: "days", label: "Wochentage" },
    { id: "months", label: "Monate" },
    { id: "family", label: "Familie" },
    { id: "vegetables", label: "Gemüse" },
    { id: "fruits", label: "Obst" },
    { id: "household", label: "Haushalt" }
  ],
  grammarTopics,
  reading: [{
    id: "first-conversation",
    title: "EIN ERSTES GESPRÄCH",
    dialogue: [
      { speaker: "LINA", german: "Hallo! Ich heiße Lina. Wie heißt du?" },
      { speaker: "OMAR", german: "Ich bin Omar. Woher kommst du?" },
      { speaker: "LINA", german: "Ich komme aus Marokko. Und du?" },
      { speaker: "OMAR", german: "Ich komme auch aus Marokko. Willkommen im Deutschkurs!" }
    ],
    glossary: "heißen = يُدعى · kommen aus = يأتي من · auch = أيضًا",
    question: {
      prompt: "Woher kommt Omar?",
      options: [{ value: "germany", label: "Aus Deutschland" }, { value: "morocco", label: "Aus Marokko" }],
      answer: "morocco",
      correctFeedback: "Richtig! Omar kommt aus Marokko. ممتاز!",
      incorrectFeedback: "Noch nicht ganz. Lies Omars Antwort noch einmal."
    }
  }],
  quizQuestions
};
let activeLevel = "A1";
let levelData = levelCatalog[activeLevel];
const storageKeyFor = (level) => level === "A1" ? STORAGE_KEY : `deutsch-academy-progress-${level.toLowerCase()}-v1`;
const freshProgress = (data = levelData) => ({
  learnedWords: [],
  readingComplete: false,
  readingAnswers: {},
  bestQuiz: 0,
  quizComplete: false,
  quizVersion: data.quizVersion,
  quizAnswers: {},
  quizSubmitted: false,
  quizScore: null,
  quizNeedsAnswer: null,
  minutes: 0,
  studySeconds: 0,
  streakDays: 0,
  lastStudyDate: null,
  startedAt: null
});
let progress = loadProgress(activeLevel, levelData);
let toastTimer;
let selectedVocabularyCategory = "all";
let selectedGrammarTopic = levelData.grammarTopics[0].id;
let practiceQuestions = [];
let practiceCurrentIndex = 0;
let practiceScore = 0;
let practiceAnswered = false;
let studyClockStart = null;
let studyClockBaseSeconds = 0;
let studyTimer = null;
let lastSaveErrorNotice = 0;

function dateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function loadProgress(level = activeLevel, data = levelData) {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKeyFor(level)));
    if (!saved || typeof saved !== "object") return freshProgress(data);
    const studySeconds = Number.isInteger(saved.studySeconds) ? Math.max(0, saved.studySeconds) : 0;
    const hasCurrentQuiz = saved.quizVersion === data.quizVersion;
    const bestQuiz = Number.isInteger(saved.bestQuiz)
      ? Math.min(hasCurrentQuiz ? data.quizQuestions.length : data.passScore - 1, Math.max(0, saved.bestQuiz))
      : 0;
    const quizAnswers = {};
    if (saved.quizAnswers && typeof saved.quizAnswers === "object" && !Array.isArray(saved.quizAnswers)) {
      data.quizQuestions.forEach((question) => {
        const answer = saved.quizAnswers[question.name];
        if (question.options.includes(answer)) quizAnswers[question.name] = answer;
      });
    }
    const quizSubmitted = hasCurrentQuiz && saved.quizSubmitted === true
      && data.quizQuestions.every((question) => quizAnswers[question.name]);
    const quizScore = quizSubmitted
      ? data.quizQuestions.filter((question) => quizAnswers[question.name] === question.answer).length
      : null;
    const readingAnswers = {};
    if (saved.readingAnswers && typeof saved.readingAnswers === "object" && !Array.isArray(saved.readingAnswers)) {
      data.reading.forEach((reading) => {
        const answer = saved.readingAnswers[reading.id];
        if (reading.question.options.some((option) => option.value === answer)) readingAnswers[reading.id] = answer;
      });
    }
    const legacyDate = Number.isFinite(saved.startedAt) ? new Date(saved.startedAt) : null;
    const lastStudyDate = typeof saved.lastStudyDate === "string"
      ? saved.lastStudyDate
      : legacyDate && !Number.isNaN(legacyDate.getTime()) ? dateKey(legacyDate) : null;
    return {
      ...freshProgress(),
      learnedWords: Array.isArray(saved.learnedWords) ? [...new Set(saved.learnedWords.filter((word) => Number.isInteger(word) && word >= 0 && word < data.vocabulary.length))] : [],
      readingComplete: saved.readingComplete === true || data.reading.every((reading) => readingAnswers[reading.id] === reading.question.answer),
      readingAnswers,
      bestQuiz: Math.max(bestQuiz, quizScore || 0),
      quizComplete: Math.max(bestQuiz, quizScore || 0) >= data.passScore,
      quizVersion: data.quizVersion,
      quizAnswers,
      quizSubmitted,
      quizScore,
      quizNeedsAnswer: hasCurrentQuiz && !quizSubmitted && data.quizQuestions.some((question) => question.name === saved.quizNeedsAnswer)
        ? saved.quizNeedsAnswer
        : null,
      minutes: Math.floor(studySeconds / 60),
      studySeconds,
      streakDays: Number.isInteger(saved.streakDays) ? Math.max(0, saved.streakDays) : lastStudyDate ? 1 : 0,
      lastStudyDate,
      startedAt: Number.isFinite(saved.startedAt) ? saved.startedAt : null
    };
  } catch (error) {
    console.warn("Could not read saved learning progress.", error);
    return freshProgress();
  }
}

function saveProgress() {
  try {
    localStorage.setItem(storageKeyFor(activeLevel), JSON.stringify(progress));
  } catch (error) {
    if (Date.now() - lastSaveErrorNotice >= 60000) {
      lastSaveErrorNotice = Date.now();
      console.warn("Could not save learning progress.", error);
      showToast("Dein Fortschritt konnte nicht gespeichert werden.");
    }
  }
  renderProgress();
}

function getCompletedLessons() {
  return Number(progress.learnedWords.length === levelData.vocabulary.length)
    + Number(progress.readingComplete)
    + Number(progress.quizComplete);
}

function getOverallProgress() {
  return Math.round((progress.learnedWords.length / levelData.vocabulary.length * 40) + (Number(progress.readingComplete) * 20) + (Number(progress.quizComplete) * 20) + (progress.bestQuiz / levelData.quizQuestions.length * 20));
}

function renderProgress() {
  const percent = getOverallProgress();
  document.querySelectorAll("[data-word-count]").forEach((element) => {
    element.textContent = levelData.vocabulary.length;
  });
  document.querySelector("#words-count").textContent = progress.learnedWords.length;
  document.querySelector("#lessons-count").textContent = getCompletedLessons();
  document.querySelector("#minutes-count").textContent = progress.minutes;
  document.querySelector("#overall-percent").textContent = percent;
  document.querySelector("#sidebar-progress-label").textContent = `${percent}%`;
  document.querySelector("#sidebar-progress-bar").style.width = `${percent}%`;
  document.querySelector("#overall-bar").style.width = `${percent}%`;
  document.querySelector("#progress-ring").style.background = `conic-gradient(#82916d ${percent * 3.6}deg, #e8eee1 0deg)`;
  document.querySelector("#vocab-progress-text").textContent = progress.learnedWords.length;
  document.querySelector("#streak-count").textContent = getCurrentStreak();
  document.querySelector("#sidebar-level-label").textContent = activeLevel === "A1" ? "A1 Anfänger" : "A2 Grundlagen";
  document.querySelector("#reading-status").textContent = progress.readingComplete ? "Abgeschlossen ✓" : "Noch offen";
  document.querySelector("#best-quiz-score").textContent = progress.quizComplete ? `Bestes Ergebnis: ${progress.bestQuiz}/${levelData.quizQuestions.length}` : "Dein Bestes zählt";
  document.querySelector("#overall-title").textContent = `${activeLevel} Gesamtfortschritt`;
  document.querySelector("#lesson-eyebrow").textContent = `LOS GEHT'S · ${activeLevel}`;
  document.querySelector("#lesson-title").textContent = levelData.title;
  document.querySelector("#lesson-count").textContent = levelData.lessonCount;
  document.querySelector("#reading-eyebrow").textContent = levelData.readingEyebrow;
  document.querySelector("#reading-title").textContent = levelData.readingTitle;
  document.querySelector("#reading-description").textContent = levelData.readingDescription;
  document.querySelectorAll("[data-level-lesson-count]").forEach((element) => {
    const cardLevel = element.closest(".level-card").dataset.level;
    element.textContent = levelCatalog[cardLevel] ? levelCatalog[cardLevel].lessonCount : 16;
  });
  document.querySelector("#hero-level-label").textContent = `${activeLevel} Lektion starten`;
}

function getCurrentStreak() {
  if (!progress.lastStudyDate) return 0;
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  return progress.lastStudyDate === dateKey(new Date()) || progress.lastStudyDate === dateKey(yesterday)
    ? progress.streakDays
    : 0;
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

function shuffleArray(items) {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index--) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }
  return shuffled;
}

function renderGrammarTopics() {
  document.querySelector("#grammar-topic-list").setAttribute("aria-label", `${activeLevel}-Grammatikthemen`);
  document.querySelector("#grammar-topic-list").innerHTML = levelData.grammarTopics.map((topic, index) => `
    <button class="grammar-topic-button${topic.id === selectedGrammarTopic ? " active" : ""}" type="button" role="tab" id="grammar-tab-${topic.id}" aria-controls="grammar-topic-content" aria-selected="${topic.id === selectedGrammarTopic}" tabindex="${topic.id === selectedGrammarTopic ? 0 : -1}" data-grammar-topic="${topic.id}">
      <span>${String(index + 1).padStart(2, "0")}</span>${escapeHtml(topic.label)}
    </button>
  `).join("");
}

function selectGrammarTopic(topicId) {
  const topic = levelData.grammarTopics.find((item) => item.id === topicId);
  if (!topic) throw new Error(`Unknown grammar topic: ${topicId}`);
  selectedGrammarTopic = topic.id;
  document.querySelectorAll(".grammar-topic-button").forEach((button) => {
    const active = button.dataset.grammarTopic === topic.id;
    button.classList.toggle("active", active);
    button.setAttribute("aria-selected", String(active));
    button.tabIndex = active ? 0 : -1;
  });

  const content = document.querySelector("#grammar-topic-content");
  content.setAttribute("aria-labelledby", `grammar-tab-${topic.id}`);
  const renderCell = (tag, value) => {
    const arabic = /[\u0600-\u06FF]/.test(value);
    return `<${tag}${arabic ? ' lang="ar" dir="rtl"' : ""}>${escapeHtml(value)}</${tag}>`;
  };
  const table = `<div class="conjugation-card"><div class="mini-card-label">ÜBERSICHT</div><div class="grammar-table-wrap"><table class="grammar-reference-table"><thead><tr>${topic.table.headers.map((value) => renderCell("th", value)).join("")}</tr></thead><tbody>${topic.table.rows.map((row) => `<tr>${row.map((value) => renderCell("td", value)).join("")}</tr>`).join("")}</tbody></table></div></div>`;
  const examples = topic.examples.map((example, index) => `
    <article class="example-card">
      <span class="example-number">BEISPIEL ${String(index + 1).padStart(2, "0")}</span>
      <p lang="de">${escapeHtml(example.german)}</p>
      <span class="example-translation" lang="ar" dir="rtl">${escapeHtml(example.arabic)}</span>
      <button class="audio-button small-audio" type="button" data-speak="${escapeHtml(example.german)}" aria-label="${escapeHtml(example.german)} anhören">🔊</button>
    </article>
  `).join("");
  const tip = topic.tip
    ? `<div class="grammar-tip"><span>✳</span><div><strong>Merke dir:</strong> Im Deutschen steht das Verb meistens auf Platz 2.<br><span lang="ar" dir="rtl">${escapeHtml(topic.tip)}</span></div></div>`
    : "";
  const questions = topic.questions.map((question, questionIndex) => `
    <fieldset class="grammar-exercise" data-correct="${question.correct}">
      <legend><span>${String(questionIndex + 1).padStart(2, "0")}</span> ${escapeHtml(question.prompt)}</legend>
      <div class="grammar-exercise-options">${question.options.map((option, optionIndex) => `
        <label class="answer-option"><input type="radio" name="grammar-${topic.id}-${questionIndex}" value="${optionIndex}"><span lang="de">${escapeHtml(option)}</span></label>
      `).join("")}</div>
      <p class="grammar-feedback" lang="ar" dir="rtl" aria-live="polite" tabindex="-1"></p>
    </fieldset>
  `).join("");

  content.innerHTML = `
    <div class="panel-intro">
      <div><p class="eyebrow">GRAMMATIK · ${activeLevel}</p><h3>${escapeHtml(topic.title)}</h3></div>
      <p class="arabic-explanation" lang="ar" dir="rtl">${escapeHtml(topic.explanation)}</p>
    </div>
    <div class="grammar-layout"><div>${table}</div><div class="example-stack">${examples}${tip}</div></div>
    <section class="grammar-practice-section">
      <div class="grammar-practice-heading"><span class="mini-card-label">ÜBUNG · 3 FRAGEN</span><p lang="ar" dir="rtl">اختر الإجابة الصحيحة لكل سؤال.</p></div>
      <div class="grammar-practice-grid">${questions}</div>
    </section>
  `;
}

function renderVocabularyFilters() {
  document.querySelector("#vocab-filters").innerHTML = levelData.vocabularyFilters.map((filter) => `
    <button class="vocab-filter" type="button" data-category="${filter.id}" aria-pressed="${selectedVocabularyCategory === filter.id}">${filter.label}</button>
  `).join("");
}

function renderVocabulary() {
  document.querySelector("#vocab-grid").innerHTML = levelData.vocabulary
    .map((word, index) => ({ word, index, category: word.category || "basics" }))
    .filter(({ category }) => selectedVocabularyCategory === "all" || category === selectedVocabularyCategory)
    .map(({ word, index }) => {
      const learned = progress.learnedWords.includes(index);
      return `<article class="vocab-card${learned ? " learned" : ""}">
        <div class="word-top"><span class="word-number">${String(index + 1).padStart(2, "0")}</span>
        <button class="audio-button" type="button" data-speak="${escapeHtml(word.german)}" aria-label="${escapeHtml(word.german)} anhören">🔊</button></div>
        <span class="word-german">${escapeHtml(word.german)}</span>
        <span class="word-pronunciation">/ ${escapeHtml(word.pronunciation)} /</span>
        <span class="word-translation" lang="ar" dir="rtl">${escapeHtml(word.arabic)}</span>
        <span class="word-actions"><button class="mark-word" type="button" data-word="${index}" aria-pressed="${learned}">${learned ? "✓ Gelernt" : "+ Gelernt"}</button></span>
      </article>`;
    }).join("");
}

function renderReading() {
  document.querySelector("#reading-content").innerHTML = levelData.reading.map((reading) => {
    const question = reading.question;
    const selectedAnswer = progress.readingAnswers[reading.id];
    const correct = selectedAnswer === question.answer;
    const lines = reading.dialogue.map((line, index) => `
      <div class="dialogue-line"><span class="speaker${index % 2 ? " speaker-olive" : ""}">${escapeHtml(line.speaker)}</span><p lang="de">${escapeHtml(line.german)}</p></div>
    `).join("");
    const choices = question.options.map((option) => `
      <label class="answer-option"><input type="radio" name="reading-${reading.id}" value="${escapeHtml(option.value)}"${selectedAnswer === option.value ? " checked" : ""}><span lang="${/[\u0600-\u06FF]/.test(option.label) ? "ar" : "de"}"${/[\u0600-\u06FF]/.test(option.label) ? ' dir="rtl"' : ""}>${escapeHtml(option.label)}</span></label>
    `).join("");
    const feedback = selectedAnswer
      ? question[correct ? "correctFeedback" : "incorrectFeedback"] || (correct ? "إجابة صحيحة." : "إجابة غير صحيحة. حاول مرة أخرى.")
      : "";
    return `<div class="reading-layout" data-reading="${escapeHtml(reading.id)}">
      <article class="reading-card">
        <div class="reading-meta"><span>📖</span> ${escapeHtml(reading.title)} <button class="audio-button" type="button" data-speak="${escapeHtml(reading.dialogue.map((line) => line.german).join(" "))}">🔊 Anhören</button></div>
        ${lines}
        <div class="reading-gloss" lang="ar" dir="rtl"><strong>كلمات مفيدة</strong> · ${escapeHtml(reading.glossary)}</div>
      </article>
      <aside class="reading-question">
        <span class="question-label">KURZ NACHGEDACHT</span><h4>${escapeHtml(question.prompt)}</h4><p lang="ar" dir="rtl">اختر الإجابة الصحيحة:</p>
        ${choices}
        <button class="button button-dark check-reading" type="button" data-reading-check="${escapeHtml(reading.id)}">Antwort prüfen <span>→</span></button>
        <div class="feedback-message${selectedAnswer ? correct ? " correct" : " incorrect" : ""}" id="reading-feedback-${escapeHtml(reading.id)}" aria-live="polite">${escapeHtml(feedback)}</div>
      </aside>
    </div>`;
  }).join("");
}

function renderQuiz() {
  document.querySelector("#quiz-form").innerHTML = `${levelData.quizQuestions.map((question, index) => `
    <fieldset class="quiz-question" data-question="${escapeHtml(question.name)}">
      <legend><span>${String(index + 1).padStart(2, "0")}</span> ${escapeHtml(question.prompt)}</legend>
      ${question.options.map((option, optionIndex) => {
        const label = question.labels[optionIndex];
        const arabic = /[\u0600-\u06FF]/.test(label);
        return `<label class="answer-option"><input type="radio" name="${escapeHtml(question.name)}" value="${escapeHtml(option)}"><span${arabic ? ' lang="ar" dir="rtl"' : ""}>${escapeHtml(label)}</span></label>`;
      }).join("")}
      <p class="question-feedback" aria-live="polite"></p>
    </fieldset>
  `).join("")}<div class="quiz-actions"><button class="button button-dark" type="submit">Quiz auswerten <span>→</span></button><div class="quiz-result" id="quiz-result" aria-live="polite"></div></div>`;
  document.querySelector(".quiz-intro-title").textContent = `WIEDERHOLUNG · ${levelData.quizQuestions.length} FRAGEN`;
}

function renderPracticeCategories() {
  document.querySelector("#practice-category").innerHTML = (levelData.practiceFilters || levelData.vocabularyFilters)
    .map((filter) => `<option value="${escapeHtml(filter.id)}">${escapeHtml(filter.label)}</option>`)
    .join("");
  document.querySelector("#practice-category").value = "all";
}

function showToast(message) {
  const toast = document.querySelector("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("show"), 2800);
}

function speak(text, button, trackLearning = true) {
  if (!("speechSynthesis" in window) || typeof SpeechSynthesisUtterance === "undefined") {
    showToast("Die Audiofunktion wird von diesem Browser nicht unterstützt.");
    return;
  }
  if (trackLearning) beginLearning();
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "de-DE";
  utterance.rate = 0.83;
  if (button) {
    button.classList.add("speaking");
    utterance.addEventListener("end", () => button.classList.remove("speaking"), { once: true });
    utterance.addEventListener("error", () => button.classList.remove("speaking"), { once: true });
  }
  window.speechSynthesis.speak(utterance);
}

function beginLearning() {
  const today = dateKey(new Date());
  let changed = false;
  if (progress.lastStudyDate !== today) {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    progress.streakDays = progress.lastStudyDate === dateKey(yesterday) ? progress.streakDays + 1 : 1;
    progress.lastStudyDate = today;
    progress.startedAt = progress.startedAt || Date.now();
    changed = true;
  }
  startStudyClock();
  if (changed) saveProgress();
}

function startStudyClock() {
  if (studyClockStart !== null) return;
  studyClockStart = Date.now();
  studyClockBaseSeconds = progress.studySeconds;
  studyTimer = window.setInterval(updateStudyTime, 10000);
}

function updateStudyTime() {
  if (studyClockStart === null) return;
  const seconds = studyClockBaseSeconds + Math.floor((Date.now() - studyClockStart) / 1000);
  if (seconds <= progress.studySeconds) return;
  progress.studySeconds = seconds;
  progress.minutes = Math.floor(seconds / 60);
  saveProgress();
}

function pauseStudyClock() {
  if (studyClockStart === null) return;
  updateStudyTime();
  window.clearInterval(studyTimer);
  studyTimer = null;
  studyClockStart = null;
  studyClockBaseSeconds = progress.studySeconds;
}

function selectTab(name) {
  document.querySelectorAll(".lesson-tab").forEach((tab) => {
    const active = tab.dataset.tab === name;
    tab.classList.toggle("active", active);
    tab.setAttribute("aria-selected", String(active));
    tab.tabIndex = active ? 0 : -1;
  });
  document.querySelectorAll(".lesson-panel").forEach((panel) => {
    const active = panel.dataset.panel === name;
    panel.hidden = !active;
    panel.classList.toggle("active", active);
  });
}

function renderQuizProgress() {
  levelData.quizQuestions.forEach((question) => {
    const field = document.querySelector(`[data-question="${question.name}"]`);
    const selected = field.querySelector(`input[name="${question.name}"][value="${progress.quizAnswers[question.name] || ""}"]`);
    if (selected) selected.checked = true;
    if (progress.quizSubmitted) {
      const isCorrect = progress.quizAnswers[question.name] === question.answer;
      field.classList.add(isCorrect ? "correct" : "incorrect");
      field.querySelector(".question-feedback").textContent = isCorrect ? question.correctText : question.incorrectText;
    }
  });
  const result = document.querySelector("#quiz-result");
  if (progress.quizSubmitted) {
    const correct = progress.quizScore;
    result.textContent = `Dein Ergebnis: ${correct} von ${levelData.quizQuestions.length} richtig. ${correct === levelData.quizQuestions.length ? "Fantastisch! Sehr gut!" : "Weiter üben – du schaffst das!"}`;
    result.classList.toggle("incorrect", correct < levelData.passScore);
  } else if (progress.quizNeedsAnswer) {
    const field = document.querySelector(`[data-question="${progress.quizNeedsAnswer}"]`);
    field.classList.add("needs-answer");
    field.querySelector(".question-feedback").textContent = "Bitte wähle eine Antwort aus.";
    result.textContent = `Beantworte alle ${levelData.quizQuestions.length} Fragen, bevor du das Quiz abschickst.`;
    result.classList.add("incorrect");
  }
}

function renderPracticeQuestion() {
  const question = practiceQuestions[practiceCurrentIndex];
  document.querySelector("#practice-current").textContent = practiceCurrentIndex + 1;
  document.querySelector("#practice-total").textContent = practiceQuestions.length;
  document.querySelector("#practice-word").textContent = question.german;
  const audioButton = document.querySelector("#practice-audio");
  audioButton.dataset.speak = question.german;
  audioButton.setAttribute("aria-label", `${question.german} anhören`);
  document.querySelector("#practice-choices").innerHTML = question.choices.map((answer, index) => `
    <label class="answer-option">
      <input type="radio" name="practice-answer" value="${index}">
      <span lang="ar" dir="rtl">${escapeHtml(answer)}</span>
    </label>
  `).join("");
  const feedback = document.querySelector("#practice-feedback");
  feedback.textContent = "";
  feedback.classList.remove("correct", "incorrect");
  document.querySelector("#practice-next").hidden = true;
  document.querySelector("#practice-round").hidden = false;
  document.querySelector("#practice-results").hidden = true;
  document.querySelector("#practice-choices input").focus();
}

function startPracticeRound() {
  const category = document.querySelector("#practice-category").value;
  const candidates = levelData.vocabulary
    .map((word, index) => ({ ...word, index, category: word.category || "basics" }))
    .filter((word) => category === "all" || word.category === category);
  if (candidates.length === 0) {
    showToast("Diese Kategorie enthält keine Wörter.");
    return;
  }

  practiceQuestions = shuffleArray(candidates).slice(0, 10).map((question) => {
    const wrongAnswers = [...new Set(levelData.vocabulary
      .filter((word, index) => index !== question.index)
      .map((word) => word.arabic))]
      .filter((answer) => answer !== question.arabic);
    if (wrongAnswers.length < 3) {
      throw new Error("Not enough unique vocabulary translations to create practice choices.");
    }
    return {
      ...question,
      choices: shuffleArray([question.arabic, ...shuffleArray(wrongAnswers).slice(0, 3)])
    };
  });
  practiceCurrentIndex = 0;
  practiceScore = 0;
  practiceAnswered = false;
  document.querySelector("#practice-category").disabled = true;
  document.querySelector("#practice-start").hidden = true;
  renderPracticeQuestion();
}

function answerPracticeQuestion(input) {
  if (practiceAnswered) return;
  const question = practiceQuestions[practiceCurrentIndex];
  const answer = question.choices[Number(input.value)];
  const correct = answer === question.arabic;
  practiceAnswered = true;
  if (correct) practiceScore++;
  document.querySelectorAll('#practice-choices input[name="practice-answer"]').forEach((choice) => {
    choice.disabled = true;
  });
  const feedback = document.querySelector("#practice-feedback");
  feedback.textContent = `${correct ? "إجابة صحيحة!" : "إجابة غير صحيحة."} الإجابة الصحيحة: ${question.arabic}`;
  feedback.classList.add(correct ? "correct" : "incorrect");
  const nextButton = document.querySelector("#practice-next");
  nextButton.hidden = false;
  nextButton.focus();
}

document.querySelector("#vocab-filters").addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  selectedVocabularyCategory = button.dataset.category;
  document.querySelectorAll(".vocab-filter").forEach((filter) => {
    filter.setAttribute("aria-pressed", String(filter === button));
  });
  renderVocabulary();
});

document.querySelector("#grammar-topic-list").addEventListener("click", (event) => {
  const button = event.target.closest("[data-grammar-topic]");
  if (button) selectGrammarTopic(button.dataset.grammarTopic);
});
document.querySelector("#grammar-topic-list").addEventListener("keydown", (event) => {
  if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
  event.preventDefault();
  const currentButton = event.target.closest(".grammar-topic-button");
  if (!currentButton) return;
  const buttons = [...document.querySelectorAll(".grammar-topic-button")];
  const currentIndex = buttons.indexOf(currentButton);
  const next = event.key === "Home"
    ? buttons[0]
    : event.key === "End"
      ? buttons[buttons.length - 1]
      : buttons[(currentIndex + (event.key === "ArrowRight" ? 1 : -1) + buttons.length) % buttons.length];
  next.focus();
  selectGrammarTopic(next.dataset.grammarTopic);
});
document.querySelector("#grammar-topic-content").addEventListener("change", (event) => {
  const input = event.target.closest('input[type="radio"]');
  if (!input || !input.name.startsWith("grammar-")) return;
  const exercise = input.closest(".grammar-exercise");
  if (exercise.dataset.answered === "true") return;
  const correctIndex = Number(exercise.dataset.correct);
  const correct = Number(input.value) === correctIndex;
  const correctAnswer = exercise.querySelectorAll('input[type="radio"]')[correctIndex].nextElementSibling.textContent;
  exercise.dataset.answered = "true";
  exercise.classList.add(correct ? "correct" : "incorrect");
  exercise.querySelectorAll('input[type="radio"]').forEach((choice) => { choice.disabled = true; });
  const feedback = exercise.querySelector(".grammar-feedback");
  feedback.textContent = correct ? "إجابة صحيحة." : `إجابة غير صحيحة. الإجابة الصحيحة: ${correctAnswer}.`;
  feedback.focus();
});

document.querySelector("#practice-start").addEventListener("click", startPracticeRound);
document.querySelector("#practice-again").addEventListener("click", startPracticeRound);
document.querySelector("#practice-choices").addEventListener("change", (event) => {
  const input = event.target.closest('input[name="practice-answer"]');
  if (input) answerPracticeQuestion(input);
});
document.querySelector("#practice-next").addEventListener("click", () => {
  if (!practiceAnswered) return;
  if (practiceCurrentIndex + 1 < practiceQuestions.length) {
    practiceCurrentIndex++;
    practiceAnswered = false;
    renderPracticeQuestion();
    return;
  }
  document.querySelector("#practice-round").hidden = true;
  document.querySelector("#practice-results").hidden = false;
  document.querySelector("#practice-category").disabled = false;
  document.querySelector("#practice-score").textContent = `أجبت إجابة صحيحة عن ${practiceScore} من أصل ${practiceQuestions.length} أسئلة.`;
  document.querySelector("#practice-again").focus();
});

document.querySelector("#vocab-grid").addEventListener("click", (event) => {
  const button = event.target.closest("[data-word]");
  if (!button) return;
  const index = Number(button.dataset.word);
  if (progress.learnedWords.includes(index)) {
    progress.learnedWords = progress.learnedWords.filter((word) => word !== index);
  } else {
    progress.learnedWords.push(index);
    beginLearning();
  }
  saveProgress();
  renderVocabulary();
  document.querySelector(`[data-word="${index}"]`).focus();
});

const viewHashes = {
  overview: "start",
  "learning-path": "levels",
  lessons: "lesson",
  vocabulary: "vocabulary",
  "word-game": "word-game",
  contact: "contact"
};
const viewLabels = {
  overview: "Übersicht",
  "learning-path": "Lernpfad",
  lessons: "Lektionen",
  vocabulary: "Wortschatz",
  "word-game": "Wortspiel",
  contact: "Kontakt"
};
const viewSections = {
  overview: [".welcome-row", ".hero-card", ".stats-grid"],
  "learning-path": ["#levels"],
  lessons: ["#lesson"],
  vocabulary: ["#lesson"],
  "word-game": ["#word-game"],
  contact: ["#contact"]
};
const allViewSections = [
  ".welcome-row", ".hero-card", ".stats-grid", "#levels", "#lesson",
  "#word-game", "#contact", ".page-footer"
];

function viewFromHash(hash) {
  const entry = Object.entries(viewHashes).find(([, value]) => `#${value}` === hash);
  return entry ? entry[0] : "overview";
}

function viewFromNavLink(link) {
  if (link.dataset.openTab === "vocabulary") return "vocabulary";
  return viewFromHash(link.hash);
}

function scrollViewToTop() {
  document.documentElement.style.scrollBehavior = "auto";
  window.scrollTo(0, 0);
  window.requestAnimationFrame(() => {
    document.documentElement.style.scrollBehavior = "";
  });
}

function showView(view, { scrollToTop = true, trackLearning = true } = {}) {
  if (!viewSections[view]) throw new Error(`Unknown application view: ${view}`);

  const main = document.querySelector(".main-content");
  main.dataset.view = view;
  const visibleSections = new Set(viewSections[view]);
  allViewSections.forEach((selector) => {
    document.querySelector(selector).hidden = !visibleSections.has(selector);
  });

  if (view === "vocabulary") selectTab("vocabulary");
  if (trackLearning && (view === "lessons" || view === "vocabulary")) beginLearning();

  document.querySelectorAll(".nav-link").forEach((link) => {
    const active = viewFromNavLink(link) === view;
    link.classList.toggle("active", active);
    if (active) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  document.querySelector(".breadcrumb strong").textContent = viewLabels[view];

  if (scrollToTop) scrollViewToTop();
}

function navigateToView(view) {
  const hash = `#${viewHashes[view]}`;
  if (window.location.hash !== hash) {
    window.history.pushState({ view }, "", hash);
  }
  showView(view);
}

document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    navigateToView(viewFromNavLink(link));
  });
});

document.querySelectorAll(".brand, .mobile-brand").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    navigateToView("overview");
  });
});

document.querySelectorAll('[data-open-section="word-game"]:not(.nav-link)').forEach((button) => {
  button.addEventListener("click", () => navigateToView("word-game"));
});

document.querySelectorAll(".lesson-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    selectTab(tab.dataset.tab);
    if (tab.dataset.tab !== "practice") beginLearning();
  });
  tab.addEventListener("keydown", (event) => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const tabs = [...document.querySelectorAll(".lesson-tab")];
    const currentIndex = tabs.indexOf(tab);
    const next = event.key === "Home"
      ? tabs[0]
      : event.key === "End"
        ? tabs[tabs.length - 1]
        : tabs[(currentIndex + (event.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length];
    next.focus();
    selectTab(next.dataset.tab);
    if (next.dataset.tab !== "practice") beginLearning();
  });
});

document.querySelectorAll("[data-go-tab]").forEach((button) => {
  button.addEventListener("click", () => {
    selectTab(button.dataset.goTab);
    beginLearning();
  });
});

document.addEventListener("click", (event) => {
  const button = event.target.closest("[data-speak]");
  if (button) speak(button.dataset.speak, button, !button.closest("#panel-practice"));
});

document.querySelectorAll("[data-scroll-to]").forEach((button) => {
  button.addEventListener("click", (event) => {
    event.preventDefault();
    const targetView = button.dataset.scrollTo === "levels" ? "learning-path" : "lessons";
    navigateToView(targetView);
  });
});

function activateLevel(level) {
  const nextLevelData = levelCatalog[level];
  if (!nextLevelData) {
    showToast(`${level} kommt bald – wähle A1 oder A2.`);
    return false;
  }
  if (activeLevel !== level) {
    pauseStudyClock();
    activeLevel = level;
    levelData = nextLevelData;
    progress = loadProgress(activeLevel, levelData);
    selectedVocabularyCategory = "all";
    selectedGrammarTopic = levelData.grammarTopics[0].id;
    practiceQuestions = [];
    practiceCurrentIndex = 0;
    practiceScore = 0;
    practiceAnswered = false;
    document.querySelector("#practice-category").disabled = false;
    document.querySelector("#practice-start").hidden = false;
    document.querySelector("#practice-round").hidden = true;
    document.querySelector("#practice-results").hidden = true;
    renderVocabularyFilters();
    renderVocabulary();
    renderGrammarTopics();
    selectGrammarTopic(selectedGrammarTopic);
    renderReading();
    renderQuiz();
    renderQuizProgress();
    renderPracticeCategories();
    renderProgress();
    selectTab("vocabulary");
  }
  document.querySelectorAll(".level-card").forEach((card) => {
    const available = Boolean(levelCatalog[card.dataset.level]);
    card.classList.toggle("selected", card.dataset.level === activeLevel);
    card.classList.toggle("upcoming", !available);
    const status = card.querySelector("[data-level-status]");
    if (status) status.textContent = `• ${card.dataset.level === activeLevel ? "AKTIV" : available ? "VERFÜGBAR" : "BALD"}`;
  });
  beginLearning();
  return true;
}

document.querySelectorAll(".level-card").forEach((card) => {
  card.addEventListener("click", () => {
    if (activateLevel(card.dataset.level)) navigateToView("lessons");
  });
});

document.querySelector("#reading-content").addEventListener("click", (event) => {
  const button = event.target.closest("[data-reading-check]");
  if (!button) return;
  const reading = levelData.reading.find((item) => item.id === button.dataset.readingCheck);
  if (!reading) throw new Error(`Unknown reading item: ${button.dataset.readingCheck}`);
  const selected = document.querySelector(`input[name="reading-${reading.id}"]:checked`);
  const feedback = document.querySelector(`#reading-feedback-${reading.id}`);
  feedback.classList.remove("correct", "incorrect");
  if (!selected) {
    feedback.textContent = "اختر إجابة أولًا.";
    feedback.classList.add("incorrect");
    return;
  }
  progress.readingAnswers[reading.id] = selected.value;
  const correct = selected.value === reading.question.answer;
  feedback.textContent = reading.question[correct ? "correctFeedback" : "incorrectFeedback"]
    || (correct ? "إجابة صحيحة." : "إجابة غير صحيحة. حاول مرة أخرى.");
  feedback.classList.add(correct ? "correct" : "incorrect");
  progress.readingComplete = progress.readingComplete
    || levelData.reading.every((item) => progress.readingAnswers[item.id] === item.question.answer);
  if (correct) beginLearning();
  saveProgress();
});

document.querySelector("#quiz-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const answers = new FormData(event.currentTarget);
  progress.quizAnswers = Object.fromEntries(levelData.quizQuestions
    .filter((question) => answers.has(question.name))
    .map((question) => [question.name, answers.get(question.name)]));
  const result = document.querySelector("#quiz-result");
  const unanswered = levelData.quizQuestions.find((question) => !answers.has(question.name));
  document.querySelectorAll("#quiz-form .quiz-question").forEach((field) => {
    field.classList.remove("correct", "incorrect", "needs-answer");
    field.querySelector(".question-feedback").textContent = "";
  });
  result.classList.remove("incorrect");
  if (unanswered) {
    progress.quizSubmitted = false;
    progress.quizScore = null;
    progress.quizNeedsAnswer = unanswered.name;
    saveProgress();
    const field = document.querySelector(`[data-question="${unanswered.name}"]`);
    field.classList.add("needs-answer");
    field.querySelector(".question-feedback").textContent = "Bitte wähle eine Antwort aus.";
    result.textContent = `Beantworte alle ${levelData.quizQuestions.length} Fragen, bevor du das Quiz abschickst.`;
    result.classList.add("incorrect");
    field.querySelector("input").focus();
    return;
  }
  let correct = 0;
  levelData.quizQuestions.forEach((question) => {
    const field = document.querySelector(`[data-question="${question.name}"]`);
    const isCorrect = progress.quizAnswers[question.name] === question.answer;
    field.classList.add(isCorrect ? "correct" : "incorrect");
    field.querySelector(".question-feedback").textContent = isCorrect ? question.correctText : question.incorrectText;
    if (isCorrect) correct += 1;
  });
  result.textContent = `Dein Ergebnis: ${correct} von ${levelData.quizQuestions.length} richtig. ${correct === levelData.quizQuestions.length ? "Fantastisch! Sehr gut!" : "Weiter üben – du schaffst das!"}`;
  result.classList.toggle("incorrect", correct < levelData.passScore);
  progress.bestQuiz = Math.max(progress.bestQuiz, correct);
  progress.quizComplete = progress.bestQuiz >= levelData.passScore;
  progress.quizSubmitted = true;
  progress.quizScore = correct;
  progress.quizNeedsAnswer = null;
  beginLearning();
  saveProgress();
});

document.querySelector("#quiz-form").addEventListener("change", (event) => {
  const input = event.target.closest('input[type="radio"]');
  if (!input) return;
  progress.quizAnswers[input.name] = input.value;
  progress.quizSubmitted = false;
  progress.quizScore = null;
  progress.quizNeedsAnswer = null;
  const field = input.closest(".quiz-question");
  field.classList.remove("correct", "incorrect", "needs-answer");
  field.querySelector(".question-feedback").textContent = "";
  const result = document.querySelector("#quiz-result");
  result.textContent = "";
  result.classList.remove("incorrect");
  saveProgress();
});

function resetProgress() {
  if (!window.confirm(`Möchtest du deinen Lernfortschritt für ${activeLevel} wirklich zurücksetzen?`)) return;
  pauseStudyClock();
  progress = freshProgress(levelData);
  saveProgress();
  renderVocabulary();
  renderReading();
  renderQuiz();
  renderQuizProgress();
  renderProgress();
  showToast(`Der Lernfortschritt für ${activeLevel} wurde zurückgesetzt.`);
}

document.querySelectorAll("#reset-progress, #mobile-reset-progress").forEach((button) => {
  button.addEventListener("click", resetProgress);
});

window.history.scrollRestoration = "manual";
window.addEventListener("popstate", () => showView(viewFromHash(window.location.hash)));
window.addEventListener("hashchange", () => showView(viewFromHash(window.location.hash)));

document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "hidden") {
    pauseStudyClock();
  } else if (progress.lastStudyDate === dateKey(new Date())) {
    startStudyClock();
  }
});
window.addEventListener("pagehide", pauseStudyClock);

selectTab("vocabulary");
renderGrammarTopics();
selectGrammarTopic(selectedGrammarTopic);
renderVocabularyFilters();
renderVocabulary();
renderReading();
renderQuiz();
renderQuizProgress();
renderPracticeCategories();
renderProgress();

const initialView = viewFromHash(window.location.hash);
if (!Object.values(viewHashes).some((hash) => `#${hash}` === window.location.hash)) {
  window.history.replaceState({ view: initialView }, "", `#${viewHashes[initialView]}`);
}
showView(initialView, { trackLearning: false });

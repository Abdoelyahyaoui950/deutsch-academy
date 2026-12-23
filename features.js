"use strict";
(() => {
  const TEXTS = {
    A1: {
      read: { text: "Ich heiße Sara. Ich komme aus Marokko. Jetzt wohne ich in Berlin.", q: "Wo wohnt Sara?", options: ["In Marokko", "In Berlin", "In Wien"], answer: 1, proof: 2,
        words: "ich:أنا|heiße:اسمي|komme:آتي|aus:من|Marokko:المغرب|jetzt:الآن|wohne:أسكن|in:في|Berlin:برلين" },
      hear: { text: "Guten Morgen! Ich möchte einen Kaffee, bitte.", q: "Was möchte die Person?", options: ["Tee", "Wasser", "Kaffee"], answer: 2 }
    },
    A2: {
      read: { text: "Am Samstag gehe ich einkaufen. Ich brauche Brot und Milch. Ich bezahle mit Karte.", q: "Wie bezahlt die Person?", options: ["Mit Karte", "Bar", "Gar nicht"], answer: 0, proof: 2,
        words: "am:في يوم|Samstag:السبت|gehe:أذهب|ich:أنا|einkaufen:أتسوق|brauche:أحتاج|Brot:خبز|und:و|Milch:حليب|bezahle:أدفع|mit:بـ|Karte:البطاقة" },
      hear: { text: "Achtung! Der Zug nach Hamburg fährt heute von Gleis sieben.", q: "Von welchem Gleis fährt der Zug?", options: ["Gleis 5", "Gleis 7", "Gleis 17"], answer: 1 }
    }
  };
  const NAMES = ["ادرس 10 بطاقات", "اقرأ وجاوب", "اسمع وجاوب", "انطق 5 كلمات"];
  const GOALS = [10, 1, 1, 5];
  const KEY = "deutsch-academy-features-v1";
  const today = dateKey(new Date());
  let store = {};
  try { store = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { /* storage unavailable */ }
  store.hard ||= [];
  if (store.day !== today) Object.assign(store, { day: today, done: [0, 0, 0, 0] });
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) { /* storage unavailable */ } };

  const section = document.createElement("section");
  section.id = "training";
  document.querySelector("#contact").before(section);
  const link = document.createElement("a");
  link.className = "nav-link";
  link.href = "#training";
  link.innerHTML = '<span class="nav-icon">★</span> Training';
  document.querySelector(".side-nav").append(link);

  let deck = [], index = 0, flipped = false;
  const newDeck = () => {
    const isHard = (w) => store.hard.includes(w.german);
    const all = shuffleArray(levelData.vocabulary);
    deck = [...all.filter(isHard), ...all.filter((w) => !isHard(w))];
    index = 0; flipped = false;
  };

  function mission(i) {
    if (store.done[i] >= GOALS[i]) return;
    store.done[i] += 1;
    const yesterday = new Date(); yesterday.setDate(yesterday.getDate() - 1);
    if (store.last !== today) {
      store.streak = store.last === dateKey(yesterday) ? store.streak + 1 : 1;
      store.last = today;
    }
    save(); renderPath();
  }
  function renderPath() {
    const count = store.done.filter((n, i) => n >= GOALS[i]).length;
    section.querySelector("#t-path").innerHTML = `<p>مهام اليوم ${count}/4 · 🔥 ${store.streak || 0}</p><ol>` +
      NAMES.map((name, i) => `<li class="${store.done[i] >= GOALS[i] ? "ok" : ""}"><b>${store.done[i] >= GOALS[i] ? "✓" : i + 1}</b>${name}<small>${store.done[i]}/${GOALS[i]}</small></li>`).join("") + "</ol>";
  }
  function renderCard() {
    const word = deck[index % deck.length];
    section.querySelector("#t-card").innerHTML =
      `<button class="flash" data-act="flip">${flipped ? `<span dir="rtl">${escapeHtml(word.arabic)}</span>` : `<span>${escapeHtml(word.german)}</span><small>${escapeHtml(word.pronunciation)}</small>`}</button>
      <div class="t-row"><button data-act="say">🔊 استمع</button><button data-act="know">عرفتها</button><button data-act="learn">مازال</button></div>`;
  }
  const question = (kind, item) => `<p><strong>${item.q}</strong></p><div class="t-row">${item.options.map((o, i) => `<button data-act="answer" data-kind="${kind}" data-i="${i}">${o}</button>`).join("")}</div><p class="t-result" aria-live="polite"></p>`;

  function render() {
    const set = TEXTS[activeLevel] || TEXTS.A1;
    const words = Object.fromEntries(set.read.words.split("|").map((p) => p.split(":")).map(([g, a]) => [g.toLowerCase(), a]));
    const sentences = set.read.text.split(/(?<=\.) /).map((s, n) => `<span data-s="${n}">${s.split(" ").map((w) => `<button class="word" data-act="word" data-ar="${words[w.replace(/[.!?,]/g, "").toLowerCase()] || ""}">${w}</button>`).join(" ")}</span>`).join(" ");
    section.innerHTML = `<h2>Training <span lang="ar">التمارين</span></h2><div class="t-box" id="t-path" dir="rtl"></div>
      <div class="t-box"><h3>Flashcards</h3><div id="t-card"></div></div>
      <div class="t-box"><h3>Lesen</h3><p>${sentences}</p><p class="t-gloss" dir="rtl">كليكي على كلمة تشوف معناها</p>${question("read", set.read)}</div>
      <div class="t-box"><h3>Hören</h3><div class="t-row"><button data-act="play">▶ اسمع النص</button></div>${question("hear", set.hear)}</div>`;
    newDeck(); renderPath(); renderCard();
  }

  section.addEventListener("click", (event) => {
    const button = event.target.closest("[data-act]");
    if (!button) return;
    const set = TEXTS[activeLevel] || TEXTS.A1;
    const word = deck[index % deck.length];
    const act = button.dataset.act;
    if (act === "flip") { flipped = !flipped; renderCard(); }
    if (act === "say") { speak(word.german, button); mission(3); }
    if (act === "know" || act === "learn") {
      store.hard = store.hard.filter((w) => w !== word.german);
      if (act === "learn") { store.hard.push(word.german); deck.splice(index + 4, 0, word); }
      index += 1; flipped = false; save(); mission(0); renderCard();
    }
    if (act === "word") section.querySelector(".t-gloss").textContent = `${button.textContent.replace(/[.!?,]/g, "")} = ${button.dataset.ar}`;
    if (act === "play") speak(set.hear.text, button);
    if (act === "answer") {
      const kind = button.dataset.kind;
      const item = set[kind];
      const right = Number(button.dataset.i) === item.answer;
      button.parentElement.nextElementSibling.textContent = right ? "✓ Richtig!" + (kind === "hear" ? ` „${item.text}“` : "") : "✗ عاود حاول";
      if (right) {
        mission(kind === "read" ? 1 : 2);
        if (kind === "read") section.querySelector(`[data-s="${item.proof}"]`).classList.add("proof");
      }
    }
  });
  document.querySelectorAll(".level-card").forEach((card) => card.addEventListener("click", () => setTimeout(render)));
  render();
})();

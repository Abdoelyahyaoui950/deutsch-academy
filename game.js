"use strict";

(() => {
  const gameSection = document.querySelector("#word-game");
  const getElement = (name) => gameSection.querySelector(`#word-game-${name}`);
  const WORDS = {
    APFEL: "تفاحة", TISCH: "طاولة", STUHL: "كرسي", BLUME: "زهرة", LAMPE: "مصباح",
    KATZE: "قطة", PFERD: "حصان", VOGEL: "طائر", FISCH: "سمكة", MILCH: "حليب",
    SUPPE: "حساء", BIRNE: "إجاصة", STADT: "مدينة", REGEN: "مطر", SONNE: "شمس",
    NACHT: "ليل", ABEND: "مساء", WOCHE: "أسبوع", MONAT: "شهر", BRIEF: "رسالة",
    FRAGE: "سؤال", SCHUH: "حذاء", HEMDE: "قمصان", JACKE: "سترة", INSEL: "جزيرة",
    FLUSS: "نهر", WIESE: "مرج", STEIN: "حجر", FEUER: "نار", ERNTE: "حصاد",
    ARZT_: "", ENGEL: "ملاك", ONKEL: "عم أو خال", TANTE: "عمة أو خالة", KRAFT: "قوة",
    LEBEN: "حياة", LIEBE: "حب", TRAUM: "حلم", MUSIK: "موسيقى", TASSE: "فنجان",
    GABEL: "شوكة", DECKE: "غطاء", KERZE: "شمعة", NAGEL: "مسمار", ZIMMT: ""
  };
  delete WORDS.ARZT_;
  delete WORDS.ZIMMT;
  delete WORDS.HEMDE;
  const keys = Object.keys(WORDS);
  let word;
  let row;
  let current;
  let over;

  function score(guess, target) {
    const result = Array(5).fill("n");
    const left = {};
    for (let index = 0; index < 5; index++) {
      if (guess[index] === target[index]) result[index] = "g";
      else left[target[index]] = (left[target[index]] || 0) + 1;
    }
    for (let index = 0; index < 5; index++) {
      if (result[index] !== "g" && left[guess[index]]) {
        result[index] = "y";
        left[guess[index]]--;
      }
    }
    return result;
  }

  function start() {
    word = keys[Math.random() * keys.length | 0];
    row = 0;
    current = "";
    over = false;
    getElement("message").textContent = "";
    getElement("grid").innerHTML = '<div class="word-game__cell"></div>'.repeat(30);
    getElement("keyboard").innerHTML = ["QWERTZUIOPÜ", "ASDFGHJKLÖÄ", "↵YXCVBNM⌫"]
      .map((line) => `<div class="word-game__row">${[...line].map((key) => `<button class="word-game__key" type="button" data-word-game-key="${key}">${key}</button>`).join("")}</div>`)
      .join("");
  }

  function draw() {
    for (let index = 0; index < 5; index++) {
      getElement("grid").children[row * 5 + index].textContent = current[index] || "";
    }
  }

  function press(key) {
    if (gameSection.hidden || over) return;
    if (key === "⌫") current = current.slice(0, -1);
    else if (key === "↵") {
      if (current.length < 5) {
        getElement("message").textContent = "اكتب 5 حروف";
        return;
      }
      const result = score(current, word);
      result.forEach((state, index) => {
        getElement("grid").children[row * 5 + index].classList.add(`word-game__cell--${state}`);
        const button = getElement("keyboard").querySelector(`[data-word-game-key="${current[index]}"]`);
        if (state === "g") button.className = "word-game__key word-game__key--correct";
        else if (state === "y" && !button.classList.contains("word-game__key--correct")) button.className = "word-game__key word-game__key--present";
        else if (!button.classList.contains("word-game__key--correct") && !button.classList.contains("word-game__key--present")) {
          button.className = "word-game__key word-game__key--absent";
        }
      });
      const won = current === word;
      row++;
      current = "";
      if (won || row === 6) {
        over = true;
        getElement("message").textContent = (won ? "أحسنت! " : "الكلمة هي: ") + word + " = " + WORDS[word];
      } else getElement("message").textContent = "";
      return;
    } else if (current.length < 5) current += key;
    draw();
  }

  getElement("keyboard").addEventListener("click", (event) => {
    const key = event.target.closest("[data-word-game-key]");
    if (key) press(key.dataset.wordGameKey);
  });
  getElement("new").addEventListener("click", (event) => {
    event.target.blur();
    start();
  });
  document.addEventListener("keydown", (event) => {
    const bounds = gameSection.getBoundingClientRect();
    if (gameSection.hidden || bounds.bottom <= 0 || bounds.top >= window.innerHeight) return;
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    const key = event.key === "Enter" ? "↵" : event.key === "Backspace" ? "⌫" : event.key.toUpperCase();
    if (/^[A-ZÄÖÜ↵⌫]$/.test(key)) {
      event.preventDefault();
      press(key);
    }
  });
  start();
})();

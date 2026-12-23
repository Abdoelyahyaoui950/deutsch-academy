"use strict";
// Animation on click: the chosen option jumps and a small owl pops up
document.addEventListener("click", (event) => {
  const target = event.target.closest(".lesson-tab, .nav-link, .level-card, .button");
  if (!target) return;
  target.classList.remove("fx-jump");
  void target.offsetWidth; // restart the animation
  target.classList.add("fx-jump");

  document.querySelector(".mascot")?.remove();
  const box = target.getBoundingClientRect();
  const owl = document.createElement("span");
  owl.className = "mascot";
  owl.textContent = "🦉";
  owl.setAttribute("aria-hidden", "true");
  owl.style.left = `${box.left + box.width / 2 - 18}px`;
  owl.style.top = `${Math.max(box.top - 10, 40)}px`;
  document.body.append(owl);
  owl.addEventListener("animationend", () => owl.remove());
}, true);

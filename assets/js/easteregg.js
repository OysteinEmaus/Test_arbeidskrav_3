/* Easteregg script link */
const EGG_URL = "https://www.youtube.com/watch?v=dQw4w9WgXcQ";

/* Emoji flash */
function showFlashAndOpen(url) {
  const flash = document.createElement("div");
  flash.textContent = "🎉🤡🎉🤡🎉";
  Object.assign(flash.style, {
    position: "fixed",
    left: "50%",
    top: "40%",
    transform: "translate(-50%, -50%)",
    fontSize: "48px",
    pointerEvents: "none",
    zIndex: 9999,
    opacity: "0",
    transition: "opacity 300ms ease-in-out",
  });
  document.body.appendChild(flash);
  requestAnimationFrame(() => (flash.style.opacity = "1"));
  setTimeout(() => {
    flash.style.opacity = "0";
    setTimeout(() => flash.remove(), 400);
    window.open(url, "_blank");
  }, 700);
}

/* Trigger */
function triggerEasterEgg() {
  try {
    showFlashAndOpen(EGG_URL);
  } catch (e) {
    window.open(EGG_URL, "_blank");
  }
}

/* Konamikode: ↑ ↑ ↓ ↓ ← → ← → B A */
const konami = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65];
let pos = 0;
document.addEventListener("keydown", (e) => {
  if (e.keyCode === konami[pos]) {
    pos++;
    if (pos === konami.length) {
      triggerEasterEgg();
      pos = 0;
    }
  } else {
    pos = 0;
  }
});

/* public API for consoll = window.triggerEasterEgg() */
window.triggerEasterEgg = triggerEasterEgg;

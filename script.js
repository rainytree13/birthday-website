document.addEventListener("DOMContentLoaded", () => {
  const pianoKeys = document.querySelectorAll(".piano-keys .key");
  const volumeSlider = document.querySelector(".volume-slider input");
  const keysCheckbox = document.querySelector(".keys-checkbox input");

  const correctSequence = ["h", "y", "h", "y", "h", "d", "h", "s"];
  const redirectURL = "wishwall2.html";

  const allKeys = Array.from(pianoKeys).map(k => k.dataset.key.toLowerCase());
  const keySequence = [];
  const audio = new Audio();
  audio.preload = "auto";

  function setActive(key, isActive) {
    const el = document.querySelector(`[data-key="${CSS.escape(key)}"]`);
    if (el) el.classList.toggle("active", isActive);
  }

  function playTune(key) {
    const lowerKey = String(key).toLowerCase();
    setActive(lowerKey, true);
    setTimeout(() => setActive(lowerKey, false), 150);

    keySequence.push(lowerKey);
    if (keySequence.length > correctSequence.length) keySequence.shift();

    if (keySequence.join(",") === correctSequence.join(",")) {
      window.location.href = redirectURL;
      return;
    }

    audio.src = `tunes/${lowerKey}.wav`;
    audio.currentTime = 0;
    audio.play().catch(err => console.warn("Audio play failed:", err));
  }

  function handleVolume(e) {
    const v = Number(e?.target?.value ?? 1);
    audio.volume = Math.min(Math.max(v, 0), 1);
  }

  function showHideKeys() {
    pianoKeys.forEach(k => k.classList.toggle("hide"));
  }

  pianoKeys.forEach(keyEl => {
    keyEl.addEventListener("click", () => playTune(keyEl.dataset.key));
  });

  document.addEventListener("keydown", (e) => {
    const tag = (e.target && e.target.tagName || "").toLowerCase();
    if (tag === "input" || tag === "textarea") return;
    const k = e.key.toLowerCase();
    if (allKeys.includes(k)) {
      e.preventDefault();
      playTune(k);
    }
  });

  if (keysCheckbox) keysCheckbox.addEventListener("click", showHideKeys);
  if (volumeSlider) volumeSlider.addEventListener("input", handleVolume);
});

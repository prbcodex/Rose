(() => {
  const PASSCODE = "120524";
  const passcodeScreen = document.getElementById("passcode-screen");
  const passcodeCard = document.querySelector(".passcode-card");
  const passcodeInput = document.getElementById("passcode-input");
  const codeEntry = document.getElementById("code-entry");
  const slots = [...document.querySelectorAll("[data-slot]")];
  const unlockButton = document.getElementById("unlock-button");
  const feedback = document.getElementById("passcode-feedback");
  const scene = document.getElementById("rose-scene");

  const isAlreadyUnlocked = () => {
    try {
      return sessionStorage.getItem("rose-unlocked") === "true";
    } catch {
      return false;
    }
  };

  const rememberUnlock = () => {
    try {
      sessionStorage.setItem("rose-unlocked", "true");
    } catch {
      // The page still works when browser storage is unavailable.
    }
  };

  const showRose = () => {
    passcodeScreen.hidden = true;
    scene.hidden = false;
    rememberUnlock();
    initialiseDedication();
  };

  const updateCodeSlots = () => {
    const digits = passcodeInput.value.replace(/\D/g, "").slice(0, 6);
    passcodeInput.value = digits;
    slots.forEach((slot, index) => {
      slot.textContent = digits[index] ? "•" : "";
      slot.classList.toggle("is-filled", Boolean(digits[index]));
    });
    unlockButton.disabled = digits.length !== 6;
    if (digits.length) {
      feedback.textContent = "";
      passcodeInput.removeAttribute("aria-invalid");
      passcodeCard.classList.remove("is-shaking");
    }
  };

  const tryUnlock = () => {
    if (passcodeInput.value.length !== 6) return;
    if (passcodeInput.value === PASSCODE) {
      feedback.textContent = "";
      showRose();
      return;
    }

    feedback.textContent = "That code doesn't look right. Please try again.";
    passcodeInput.setAttribute("aria-invalid", "true");
    passcodeInput.value = "";
    updateCodeSlots();
    passcodeInput.setAttribute("aria-invalid", "true");
    passcodeCard.classList.remove("is-shaking");
    void passcodeCard.offsetWidth;
    passcodeCard.classList.add("is-shaking");
    passcodeInput.focus();
  };

  passcodeInput.addEventListener("input", updateCodeSlots);
  passcodeInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") tryUnlock();
  });
  codeEntry.addEventListener("click", () => passcodeInput.focus());
  unlockButton.addEventListener("click", tryUnlock);

  const initialiseDedication = () => {
    const field = document.getElementById("recipient-name");
    if (!field) return;
    const params = new URLSearchParams(window.location.search);
    const clean = (value) => String(value || "")
      .replace(/[<>\u0000-\u001f]/g, "")
      .replace(/\s+/g, " ").trim().slice(0, 32);
    const initial = clean(params.get("name"));
    if (initial) field.value = initial;
    document.title = initial ? `A little something for ${initial}` : "A rose for you";
    field.addEventListener("input", () => {
      const name = clean(field.value);
      const url = new URL(window.location.href);
      if (name) url.searchParams.set("name", name);
      else url.searchParams.delete("name");
      window.history.replaceState({}, "", url);
      document.title = name ? `A little something for ${name}` : "A rose for you";
    });
  };

  if (isAlreadyUnlocked()) {
    passcodeScreen.hidden = true;
    scene.hidden = false;
    initialiseDedication();
  } else {
    scene.hidden = true;
    updateCodeSlots();
  }
})();

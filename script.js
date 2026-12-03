(() => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const nameInput = $("#name-input");
  const titleName = $("#recipient-title");
  const form = $("#name-form");
  const copyButton = $("#share-button");
  const againButton = $("#again-button");
  const copyStatus = $("#copy-status");
  const garden = $("#garden");
  let recipient = "someone special";

  function makePetal(parent, angle, spread, scale, delay, index, kind) {
    const petal = document.createElement("span");
    petal.className = "petal";
    petal.style.setProperty("--angle", `${angle}deg`);
    petal.style.setProperty("--spread", `${spread}px`);
    petal.style.setProperty("--scale", scale);
    petal.style.setProperty("--delay", `${delay}s`);
    petal.style.animation = "bloom-in 1.25s cubic-bezier(.2,.78,.24,1) both";
    petal.style.animationDelay = `${delay}s`;
    if (kind === "rose") {
      petal.style.width = `${[31, 38, 44, 48][index] || 44}%`;
      petal.style.height = `${[45, 49, 52, 53][index] || 52}%`;
      petal.style.zIndex = String(index + 1);
    } else {
      petal.style.width = "35%";
      petal.style.height = "69%";
      petal.style.zIndex = String(index + 1);
    }
    parent.appendChild(petal);
  }

  function buildRose(root) {
    const petals = $(".flower__petals", root);
    const rings = [
      { count: 8, spread: -3, scale: .66, delay: .02 },
      { count: 9, spread: -10, scale: .84, delay: .11 },
      { count: 8, spread: -19, scale: 1.02, delay: .20 },
      { count: 7, spread: -27, scale: 1.12, delay: .29 }
    ];
    rings.forEach((ring, ringIndex) => {
      for (let i = 0; i < ring.count; i++) {
        const angle = (360 / ring.count) * i + (ringIndex % 2 ? 20 : 0) + ringIndex * 9;
        makePetal(petals, angle, ring.spread, ring.scale, ring.delay + i * .018, ringIndex, "rose");
      }
    });
  }

  function buildLily(root) {
    const petals = $(".flower__petals", root);
    for (let i = 0; i < 6; i++) {
      makePetal(petals, i * 60 + 4, -8, 1, .13 + i * .045, i, "lily");
    }
    const stamens = $(".lily__stamens", root);
    for (let i = 0; i < 6; i++) {
      const stamen = document.createElement("span");
      stamen.className = "stamen";
      stamen.style.transform = `translate(-50%, -100%) rotate(${i * 60 + 8}deg) translateY(-2px)`;
      stamens.appendChild(stamen);
    }
    const pistil = document.createElement("span");
    pistil.className = "stamen stamen--pistil";
    pistil.style.transform = "translate(-50%, -100%) rotate(-7deg)";
    stamens.appendChild(pistil);
  }

  $$(".flower").forEach((flower) => {
    if (flower.dataset.kind === "rose") buildRose(flower);
    else buildLily(flower);
  });

  function addAmbientDetails() {
    const fireflies = $("#fireflies");
    const petals = $("#floating-petals");
    for (let i = 0; i < 26; i++) {
      const dot = document.createElement("span");
      dot.className = "firefly";
      dot.style.left = `${5 + Math.random() * 90}%`;
      dot.style.top = `${8 + Math.random() * 78}%`;
      dot.style.setProperty("--duration", `${5 + Math.random() * 6}s`);
      dot.style.setProperty("--delay", `${-Math.random() * 8}s`);
      fireflies.appendChild(dot);
    }
    for (let i = 0; i < 11; i++) {
      const petal = document.createElement("span");
      petal.className = "falling-petal";
      petal.style.left = `${7 + Math.random() * 88}%`;
      petal.style.top = `${-10 - Math.random() * 35}%`;
      petal.style.setProperty("--duration", `${8 + Math.random() * 8}s`);
      petal.style.setProperty("--delay", `${-Math.random() * 14}s`);
      petals.appendChild(petal);
    }
  }
  addAmbientDetails();

  function cleanName(value) {
    return value.replace(/[<>]/g, "").replace(/\s+/g, " ").trim().slice(0, 32);
  }

  function setRecipient(value, updateUrl = true) {
    recipient = cleanName(value) || "someone special";
    titleName.textContent = recipient;
    document.title = `A Little Garden for ${recipient} 🌹`;
    if (updateUrl) {
      const url = new URL(window.location.href);
      if (recipient === "someone special") url.searchParams.delete("name");
      else url.searchParams.set("name", recipient);
      window.history.replaceState({}, "", url);
    }
    copyStatus.textContent = "";
  }

  const initialName = new URLSearchParams(window.location.search).get("name");
  if (initialName) {
    nameInput.value = cleanName(initialName);
    setRecipient(initialName, false);
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    setRecipient(nameInput.value);
    garden.classList.remove("bloom-again");
    void garden.offsetWidth;
    garden.classList.add("bloom-again");
    titleName.animate(
      [{ opacity: .25, transform: "translateY(8px)" }, { opacity: 1, transform: "translateY(0)" }],
      { duration: 550, easing: "cubic-bezier(.2,.8,.2,1)" }
    );
  });

  copyButton.addEventListener("click", async () => {
    const shareUrl = new URL(window.location.href);
    if (recipient === "someone special") shareUrl.searchParams.delete("name");
    else shareUrl.searchParams.set("name", recipient);
    try {
      await navigator.clipboard.writeText(shareUrl.toString());
      copyStatus.textContent = "Your personal garden link is copied. 🌷";
    } catch (error) {
      copyStatus.textContent = "Copy isn't available here. You can copy the address bar link instead.";
    }
  });

  againButton.addEventListener("click", () => {
    $$(".flower").forEach((flower) => {
      flower.style.animation = "none";
      void flower.offsetWidth;
      flower.style.animation = "";
    });
    $$(".flower .petal").forEach((petal) => {
      petal.style.animation = "none";
      void petal.offsetWidth;
      petal.style.animation = "bloom-in 1.25s cubic-bezier(.2,.78,.24,1) both";
    });
    copyStatus.textContent = "A fresh little bloom, just for you. ✿";
  });
})();
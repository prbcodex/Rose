(() => {
  const field = document.getElementById("recipient-name");
  const video = document.getElementById("lilies");
  const params = new URLSearchParams(window.location.search);
  let objectUrl = "";

  const clean = (value) => String(value || "")
    .replace(/[<>\u0000-\u001f]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 32);

  const initial = clean(params.get("name"));
  if (initial) field.value = initial;
  document.title = initial ? `A little something for ${initial}` : "A little something for you";

  field.addEventListener("input", () => {
    const name = clean(field.value);
    const url = new URL(window.location.href);
    if (name) url.searchParams.set("name", name);
    else url.searchParams.delete("name");
    window.history.replaceState({}, "", url);
    document.title = name ? `A little something for ${name}` : "A little something for you";
  });

  const play = () => {
    if (document.hidden || !video.src) return;
    const attempt = video.play();
    if (attempt && typeof attempt.catch === "function") attempt.catch(() => {});
  };

  async function loadReferenceMotion() {
    const paths = [0, 1, 2, 3].map((n) => `assets/video/part-0${n}.txt`);
    const responses = await Promise.all(paths.map(async (path) => {
      const response = await fetch(path, { cache: "force-cache" });
      if (!response.ok) throw new Error(`Unable to load animation data: ${path}`);
      return response.text();
    }));
    const encoded = responses.join("").replace(/\s/g, "");
    const binary = atob(encoded);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
    objectUrl = URL.createObjectURL(new Blob([bytes], { type: "video/mp4" }));
    video.src = objectUrl;
    video.load();
    video.addEventListener("loadeddata", play, { once: true });
    play();
  }

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) play();
    else video.pause();
  });
  window.addEventListener("pagehide", () => {
    video.pause();
    if (objectUrl) URL.revokeObjectURL(objectUrl);
  }, { once: true });

  loadReferenceMotion().catch((error) => {
    console.error("Lily animation could not be loaded.", error);
  });
})();
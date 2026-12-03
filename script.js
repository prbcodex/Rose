(() => {
  const field = document.getElementById("recipient-name");
  const params = new URLSearchParams(window.location.search);
  const clean = (value) => String(value || "")
    .replace(/[<>\u0000-\u001f]/g, "")
    .replace(/\s+/g, " ").trim().slice(0, 32);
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
})();
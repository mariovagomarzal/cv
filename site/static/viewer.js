// Shows the CV chosen with the controls and keeps the choice in the address, over a land of bitscape, new on every
// visit, stopped by day or by night as the switch says, with a mist under the bar so that its words read.

import { createBitscape } from "bitscape";
import { mountSwitch, themeOf } from "bitscape-ui";

const manifest = JSON.parse(document.getElementById("manifest").textContent);
const root = document.documentElement.dataset.root;
const params = new URLSearchParams(location.search);

const variantIds = manifest.variants.map((variant) => variant.id);
const localeIds = manifest.locales.map((locale) => locale.id);

// The first of the browser's languages that has a CV, matched by its primary subtag.
function preferredLocale() {
  for (const language of navigator.languages ?? [navigator.language]) {
    const primary = language.toLowerCase().split("-")[0];
    if (localeIds.includes(primary)) return primary;
  }
  return localeIds[0];
}

const state = {
  variant: manifest.fixed ?? (variantIds.includes(params.get("variant")) ? params.get("variant") : variantIds[0]),
  locale: localeIds.includes(params.get("lang")) ? params.get("lang") : preferredLocale(),
};

function optionButtons(container, items, label, onSelect) {
  container.replaceChildren(
    ...items.map((item) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "option";
      button.dataset.id = item.id;
      const name = document.createElement("span");
      name.className = "name";
      name.textContent = label(item);
      button.append(name);
      button.addEventListener("click", () => onSelect(item.id));
      return button;
    }),
  );
}

function update() {
  const locale = manifest.locales.find((locale) => locale.id === state.locale);
  const variant = manifest.variants.find((variant) => variant.id === state.variant);
  const pdf = `${root}${state.variant}-${state.locale}.pdf`;
  // the pages alone, the width of the sheet, without the list of thumbnails beside them
  const view = `${pdf}#navpanes=0&view=FitH`;

  document.documentElement.lang = state.locale;
  for (const element of document.querySelectorAll("[data-string]")) {
    element.textContent = locale.strings[element.dataset.string];
  }

  optionButtons(
    document.getElementById("variants"),
    manifest.variants,
    (item) => item.name[state.locale],
    select("variant"),
  );
  optionButtons(document.getElementById("locales"), manifest.locales, (item) => item.name, select("locale"));
  for (const button of document.querySelectorAll(".option")) {
    const current = button.parentElement.id === "variants" ? state.variant : state.locale;
    button.setAttribute("aria-pressed", String(button.dataset.id === current));
  }

  const frame = document.getElementById("pdf");
  frame.title = `${manifest.name}, ${variant.name[state.locale]}`;
  if (frame.getAttribute("src") !== view) frame.setAttribute("src", view);
  const download = document.getElementById("download");
  download.href = pdf;
  download.download = `${manifest.name.replaceAll(" ", "_")}_CV.pdf`;

  const query = new URLSearchParams({ ...(manifest.fixed ? {} : { variant: state.variant }), lang: state.locale });
  history.replaceState(null, "", `?${query}`);
  requestAnimationFrame(mist);
}

function select(key) {
  return (id) => {
    state[key] = id;
    update();
  };
}

// ---- the land, and the switch that turns it from day to night
const DAY = 0.42;
const NIGHT = 0.92;
const canvas = document.getElementById("bitscape");
const land = createBitscape(canvas, {
  seed: "",
  time: { start: themeOf() === "dark" ? NIGHT : DAY, dayLength: 0 },
  camera: { pitch: 36 },
  lens: { mode: "real" },
});
mountSwitch(document.querySelector("bs-theme-switch"), {
  onTurn: (theme, seconds) => land?.setTime(theme === "dark" ? NIGHT : DAY, seconds, "forward"),
});

// the mist under the words of the bar, laid again whenever they move
function mist() {
  const c = canvas.getBoundingClientRect();
  const zones = [...document.querySelectorAll(".bar .home, .bar .group:not([hidden]), .bar .download, .bar .switch")]
    .map((el) => el.getBoundingClientRect())
    .map((r) => [(r.left - c.left) / c.width, (r.top - c.top) / c.height, r.width / c.width, r.height / c.height]);
  land?.set({ quiet: { amount: 0.7, dither: 0.4, reach: 0.24, zones } });
}
new ResizeObserver(() => requestAnimationFrame(mist)).observe(document.querySelector(".bar"));
document.fonts.ready.then(mist);

document.getElementById("variant-group").hidden = Boolean(manifest.fixed);
update();

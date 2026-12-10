const API_URL =
  "https://raw.githubusercontent.com/mledoze/countries/master/countries.json";
const STORAGE_KEY = "country-favorites";

const statusEl = document.querySelector("#status");
const countriesEl = document.querySelector("#countries");
const searchEl = document.querySelector("#search");
const regionEl = document.querySelector("#region");
const favoritesOnlyEl = document.querySelector("#favorites-only");

let countries = [];
let favorites = loadFavorites();

function loadFavorites() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? [];
  } catch {
    return [];
  }
}

const toggleFavorite = (code) => {
  favorites = favorites.includes(code)
    ? favorites.filter((fav) => fav !== code)
    : [...favorites, code];

  localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
  applyFilters();
};

const renderCountries = (list) => {
  countriesEl.innerHTML = "";

  list.forEach(({ name, flag, region, capital, area, cca3 }) => {
    const isFavorite = favorites.includes(cca3);

    const card = document.createElement("article");
    card.className = "country-card";

    const favBtn = document.createElement("button");
    favBtn.className = "fav-btn";
    favBtn.type = "button";
    favBtn.textContent = isFavorite ? "★" : "☆";
    favBtn.setAttribute(
      "aria-label",
      `${isFavorite ? "Remove" : "Add"} ${name.common} ${isFavorite ? "from" : "to"} favorites`
    );
    favBtn.addEventListener("click", () => toggleFavorite(cca3));

    const flagEl = document.createElement("p");
    flagEl.className = "flag";
    flagEl.textContent = flag;

    const nameEl = document.createElement("h2");
    nameEl.textContent = name.common;

    const infoEl = document.createElement("p");
    infoEl.textContent = `${region} · ${capital[0] ?? "No capital"} · ${area.toLocaleString()} km²`;

    card.append(favBtn, flagEl, nameEl, infoEl);
    countriesEl.append(card);
  });
};

const applyFilters = () => {
  const query = searchEl.value.trim().toLowerCase();
  const region = regionEl.value;
  const favoritesOnly = favoritesOnlyEl.checked;

  const filtered = countries.filter(
    (country) =>
      country.name.common.toLowerCase().includes(query) &&
      (region === "" || country.region === region) &&
      (!favoritesOnly || favorites.includes(country.cca3))
  );

  if (filtered.length === 0) {
    statusEl.textContent = favoritesOnly
      ? "No favorites yet. Click a ☆ to add one."
      : "No countries found.";
  } else {
    statusEl.textContent = `Showing ${filtered.length} of ${countries.length} countries`;
  }

  renderCountries(filtered);
};

const loadCountries = async () => {
  statusEl.textContent = "Loading...";

  try {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error(`Request failed: ${response.status}`);
    }

    countries = await response.json();
    applyFilters();
  } catch (error) {
    statusEl.textContent = "Could not load countries. Please try again.";
    console.error(error);
  }
};

searchEl.addEventListener("input", applyFilters);
regionEl.addEventListener("change", applyFilters);
favoritesOnlyEl.addEventListener("change", applyFilters);

loadCountries();
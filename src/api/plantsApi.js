import axios from "axios";

const RAPID_API_KEY =
  import.meta.env.VITE_RAPIDAPI_KEY ??
  "a42bd6473emsh7daf672f68b0625p1515f1jsndc459c0908ce";

export const rapidApiHeaders = {
  "x-rapidapi-key": RAPID_API_KEY,
  "x-rapidapi-host": "house-plants2.p.rapidapi.com",
  "Content-Type": "application/json",
};

/** Normalize various API payload shapes to plant[]. */
export function normalizePlantList(data) {
  if (Array.isArray(data)) return data;
  if (data && Array.isArray(data.data)) return data.data;
  if (data && Array.isArray(data.plants)) return data.plants;
  if (data && Array.isArray(data.results)) return data.results;
  return [];
}

function appendPlantSearchTokens(bits, value) {
  if (value == null) return;
  if (Array.isArray(value)) {
    value.forEach((v) => appendPlantSearchTokens(bits, v));
    return;
  }
  if (typeof value === "object") {
    appendPlantSearchTokens(bits, Object.values(value));
    return;
  }
  bits.push(String(value));
}

/** Flat text from a plant object for substring matching. */
export function plantSearchBlob(plant) {
  const bits = [];
  appendPlantSearchTokens(bits, plant?.["Latin name"]);
  appendPlantSearchTokens(bits, plant?.["Common name"]);
  appendPlantSearchTokens(bits, plant?.["Other name"]);
  appendPlantSearchTokens(bits, plant?.["Other names"]);
  appendPlantSearchTokens(bits, plant?.Categories);
  appendPlantSearchTokens(bits, plant?.Category);
  appendPlantSearchTokens(bits, plant?.Family);
  return bits.join(" ").toLowerCase();
}

/** Case-insensitive filter when `/search` is unavailable on your RapidAPI plan. */
export function filterPlantsByQuery(plants, query) {
  const needle = query.trim().toLowerCase();
  if (!needle) return plants.slice();
  return plants.filter((p) => plantSearchBlob(p).includes(needle));
}

async function fetchAllLite() {
  const { data } = await axios.request({
    method: "GET",
    url: "https://house-plants2.p.rapidapi.com/all-lite",
    headers: rapidApiHeaders,
  });
  return normalizePlantList(data);
}

function isSubscriptionBlockedPayload(data) {
  return (
    data &&
    typeof data === "object" &&
    !Array.isArray(data) &&
    typeof data.message === "string"
  );
}

/**
 * Try hosted `/search` first; many RapidAPI tiers disable it ("disabled for your subscription").
 * Then fall back to all-lite + local substring match so search always works.
 */
export async function searchPlants(query) {
  const q = query.trim();
  if (!q) return [];

  try {
    const { data } = await axios.request({
      method: "GET",
      url: "https://house-plants2.p.rapidapi.com/search",
      params: { query: q },
      headers: rapidApiHeaders,
    });

    if (isSubscriptionBlockedPayload(data)) {
      const all = await fetchAllLite();
      return filterPlantsByQuery(all, q);
    }

    const fromRemote = normalizePlantList(data);
    if (fromRemote.length > 0) return fromRemote;
  } catch {
    /* ignore — fallback below */
  }

  const all = await fetchAllLite();
  return filterPlantsByQuery(all, q);
}

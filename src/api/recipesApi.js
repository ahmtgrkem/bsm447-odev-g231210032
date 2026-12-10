export const LUNCH_RECIPES_URL = 'https://dummyjson.com/recipes/meal-type/Lunch';

/**
 * Fetches lunch recipes live from the DummyJSON API.
 */
export async function fetchLunchRecipes() {
  const response = await fetch(LUNCH_RECIPES_URL);
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  const data = await response.json();
  return Array.isArray(data?.recipes) ? data.recipes : [];
}

/**
 * Computes total preparation and cooking time in minutes.
 */
export function getTotalMinutes(recipe) {
  const prep = Number(recipe?.prepTimeMinutes) || 0;
  const cook = Number(recipe?.cookTimeMinutes) || 0;
  return prep + cook;
}

/**
 * Formats total recipe duration in the K02 required format ("⏱ 35 dk").
 */
export function formatTotalTime(recipe) {
  return `⏱ ${getTotalMinutes(recipe)} dk`;
}

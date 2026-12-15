import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'bsm447_saved_lunch_menu_v1';

export const WEEK_DAYS = [
  { key: 'Pzt', label: 'Pazartesi' },
  { key: 'Sal', label: 'Salı' },
  { key: 'Çar', label: 'Çarşamba' },
  { key: 'Per', label: 'Perşembe' },
  { key: 'Cum', label: 'Cuma' },
  { key: 'Cmt', label: 'Cumartesi' },
  { key: 'Paz', label: 'Pazar' },
];

/**
 * Reads all saved menu entries from AsyncStorage.
 */
export async function getSavedMenu() {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

/**
 * Finds a single saved recipe entry by recipe id.
 */
export async function getSavedRecipeEntry(recipeId) {
  const list = await getSavedMenu();
  return list.find((item) => String(item.id) === String(recipeId)) || null;
}

/**
 * Saves or updates a recipe with its assigned weekday (Pzt–Paz).
 */
export async function saveRecipeToDay(recipe, dayKey) {
  const list = await getSavedMenu();
  const filtered = list.filter((item) => String(item.id) !== String(recipe.id));
  const entry = {
    ...recipe,
    assignedDay: dayKey,
    savedAt: Date.now(),
  };
  const updated = [entry, ...filtered];
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return entry;
}

/**
 * Removes a recipe from the saved weekly menu by id.
 */
export async function removeRecipeFromMenu(recipeId) {
  const list = await getSavedMenu();
  const updated = list.filter((item) => String(item.id) !== String(recipeId));
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return updated;
}

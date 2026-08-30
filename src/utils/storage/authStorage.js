import { storageKeys } from './storageKeys.js';

// ========== Helper Functions ==========
const getItem = (key) => localStorage.getItem(key);
const setItem = (key, value) => localStorage.setItem(key, value);
const removeItem = (key) => localStorage.removeItem(key);

// JSON-safe helpers (optional, reusable)
const getJSON = (key) => {
  try {
    const value = getItem(key);
    return value ? JSON.parse(value) : null;
  } catch {
    console.warn(`⚠️ Failed to parse JSON for key: ${key}`);
    removeItem(key);
    return null;
  }
};

const setJSON = (key, value) => setItem(key, JSON.stringify(value));

// ========== Main STORAGE API ==========
export const STORAGE = {
  // === USER ===
  getUser: () => getJSON(storageKeys.USER),
  setUser: (user) => {
    const existingUser = getJSON(storageKeys.USER) || {};

    setJSON(storageKeys.USER, {
      ...existingUser,
      ...user,
    });
  },
  clearUser: () => removeItem(storageKeys.USER),

  // === PROFILE ===
  getProfile: () => getJSON(storageKeys.PROFILE),
  setProfile: (profile) => setJSON(storageKeys.PROFILE, profile),
  clearProfile: () => removeItem(storageKeys.PROFILE),

  // === TOKEN ===
  getToken: () => getItem(storageKeys.TOKEN),
  setToken: (token) => setItem(storageKeys.TOKEN, token),

  // === REFRESH TOKEN ===
  getRefreshToken: () => getItem(storageKeys.REFRESH_TOKEN),
  setRefreshToken: (token) => setItem(storageKeys.REFRESH_TOKEN, token),

  // === CLEAR TOKEN ===
  clearToken: () => removeItem(storageKeys.TOKEN),

  // === CLEAR ALL (logout / app reset) ===
  clearAll: () => {
    Object.values(storageKeys).forEach((key) => removeItem(key));
  },
};

const STORAGE_KEYS = {
  FAVORITE_TEMPLES: 'favorite_temples',
  FAVORITE_BUDDHAS: 'favorite_buddhas',
  BROWSE_HISTORY: 'browse_history',
  SETTINGS: 'user_settings',
  OFFLINE_MAP: 'offline_map_cache'
};

export interface UserSettings {
  muted: boolean;
  animationEnabled: boolean;
  offlineMapCached: boolean;
}

export interface BrowseRecord {
  id: string;
  type: 'temple' | 'buddha';
  name: string;
  timestamp: number;
}

const defaultSettings: UserSettings = {
  muted: true,
  animationEnabled: true,
  offlineMapCached: false
};

export function getSettings(): UserSettings {
  try {
    const data = wx.getStorageSync(STORAGE_KEYS.SETTINGS);
    return data ? { ...defaultSettings, ...data } : { ...defaultSettings };
  } catch {
    return { ...defaultSettings };
  }
}

export function saveSettings(settings: Partial<UserSettings>): void {
  const current = getSettings();
  wx.setStorageSync(STORAGE_KEYS.SETTINGS, { ...current, ...settings });
}

export function getFavoriteTemples(): string[] {
  try {
    return wx.getStorageSync(STORAGE_KEYS.FAVORITE_TEMPLES) || [];
  } catch {
    return [];
  }
}

export function toggleFavoriteTemple(templeId: string): boolean {
  const favorites = getFavoriteTemples();
  const index = favorites.indexOf(templeId);
  if (index > -1) {
    favorites.splice(index, 1);
    wx.setStorageSync(STORAGE_KEYS.FAVORITE_TEMPLES, favorites);
    return false;
  }
  favorites.push(templeId);
  wx.setStorageSync(STORAGE_KEYS.FAVORITE_TEMPLES, favorites);
  return true;
}

export function isFavoriteTemple(templeId: string): boolean {
  return getFavoriteTemples().includes(templeId);
}

export function getFavoriteBuddhas(): string[] {
  try {
    return wx.getStorageSync(STORAGE_KEYS.FAVORITE_BUDDHAS) || [];
  } catch {
    return [];
  }
}

export function toggleFavoriteBuddha(buddhaId: string): boolean {
  const favorites = getFavoriteBuddhas();
  const index = favorites.indexOf(buddhaId);
  if (index > -1) {
    favorites.splice(index, 1);
    wx.setStorageSync(STORAGE_KEYS.FAVORITE_BUDDHAS, favorites);
    return false;
  }
  favorites.push(buddhaId);
  wx.setStorageSync(STORAGE_KEYS.FAVORITE_BUDDHAS, favorites);
  return true;
}

export function isFavoriteBuddha(buddhaId: string): boolean {
  return getFavoriteBuddhas().includes(buddhaId);
}

export function addBrowseRecord(record: Omit<BrowseRecord, 'timestamp'>): void {
  try {
    const history: BrowseRecord[] = wx.getStorageSync(STORAGE_KEYS.BROWSE_HISTORY) || [];
    const filtered = history.filter(h => !(h.id === record.id && h.type === record.type));
    filtered.unshift({ ...record, timestamp: Date.now() });
    wx.setStorageSync(STORAGE_KEYS.BROWSE_HISTORY, filtered.slice(0, 50));
  } catch {
    // ignore
  }
}

export function getBrowseHistory(): BrowseRecord[] {
  try {
    return wx.getStorageSync(STORAGE_KEYS.BROWSE_HISTORY) || [];
  } catch {
    return [];
  }
}

export function clearBrowseHistory(): void {
  wx.removeStorageSync(STORAGE_KEYS.BROWSE_HISTORY);
}

export function cacheOfflineMap(): void {
  // 静态 import 避免循环依赖，运行时同步读取已注册模块
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const templeData = require('../data/temples') as { temples: unknown[] };
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const buddhaData = require('../data/buddhas') as { buddhas: unknown[] };
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const configData = require('../data/config') as { tourRoutes: unknown[] };
  wx.setStorageSync(STORAGE_KEYS.OFFLINE_MAP, {
    temples: templeData.temples,
    buddhas: buddhaData.buddhas,
    tourRoutes: configData.tourRoutes,
    cachedAt: Date.now()
  });
  saveSettings({ offlineMapCached: true });
}

export function getOfflineMapCache(): Record<string, unknown> | null {
  try {
    return wx.getStorageSync(STORAGE_KEYS.OFFLINE_MAP) || null;
  } catch {
    return null;
  }
}

export function clearOfflineMapCache(): void {
  wx.removeStorageSync(STORAGE_KEYS.OFFLINE_MAP);
  saveSettings({ offlineMapCached: false });
}

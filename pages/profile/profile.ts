import { temples } from '../../data/temples';
import { getBuddhaById } from '../../data/buddhas';
import { helpItems } from '../../data/config';
import { Temple, Buddha } from '../../data/types';
import { getIconChar } from '../../utils/icon-helper';
import {
  getSettings,
  saveSettings,
  getFavoriteTemples,
  getFavoriteBuddhas,
  getBrowseHistory,
  clearBrowseHistory,
  cacheOfflineMap,
  clearOfflineMapCache,
  BrowseRecord
} from '../../utils/storage';

interface TempleView extends Temple {
  iconChar: string;
}

interface BuddhaView extends Buddha {
  iconChar: string;
}

interface HistoryDisplay extends BrowseRecord {
  timeStr: string;
}

Page({
  data: {
    favoriteTemples: [] as TempleView[],
    favoriteBuddhas: [] as BuddhaView[],
    history: [] as HistoryDisplay[],
    activeTab: 'temple',
    animationEnabled: true,
    muted: false,
    offlineMapCached: false,
    helpItems
  },

  onShow() {
    this.loadData();
  },

  loadData() {
    const settings = getSettings();
    const favTempleIds = getFavoriteTemples();
    const favBuddhaIds = getFavoriteBuddhas();
    const favoriteTemples = favTempleIds
      .map(id => temples.find(t => t.id === id))
      .filter(Boolean)
      .map(t => ({
        ...(t as Temple),
        iconChar: getIconChar((t as Temple).shortName)
      }));
    const favoriteBuddhas = favBuddhaIds
      .map(id => getBuddhaById(id))
      .filter(Boolean)
      .map(b => ({
        ...(b as Buddha),
        iconChar: getIconChar((b as Buddha).name)
      }));
    const history = getBrowseHistory().map(h => ({
      ...h,
      timeStr: this.formatTime(h.timestamp)
    }));

    this.setData({
      favoriteTemples,
      favoriteBuddhas,
      history,
      animationEnabled: settings.animationEnabled,
      muted: settings.muted,
      offlineMapCached: settings.offlineMapCached
    });
  },

  formatTime(ts: number): string {
    const d = new Date(ts);
    return `${d.getMonth() + 1}/${d.getDate()} ${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')}`;
  },

  switchTab(e: WechatMiniprogram.TouchEvent) {
    this.setData({ activeTab: e.currentTarget.dataset.tab });
  },

  goTemple(e: WechatMiniprogram.TouchEvent) {
    const id = e.currentTarget.dataset.id as string;
    wx.navigateTo({ url: `/pages/map/map?templeId=${id}` });
  },

  goBuddha(e: WechatMiniprogram.TouchEvent) {
    const id = e.currentTarget.dataset.id as string;
    wx.navigateTo({ url: `/pages/buddha-detail/buddha-detail?id=${id}` });
  },

  goHistory(e: WechatMiniprogram.TouchEvent) {
    const item = e.currentTarget.dataset.item as BrowseRecord;
    if (item.type === 'temple') {
      wx.navigateTo({ url: `/pages/map/map?templeId=${item.id}` });
    } else {
      wx.navigateTo({ url: `/pages/buddha-detail/buddha-detail?id=${item.id}` });
    }
  },

  clearHistory() {
    wx.showModal({
      title: '确认清空',
      content: '确定要清空所有浏览记录吗？',
      success: (res) => {
        if (res.confirm) {
          clearBrowseHistory();
          this.loadData();
          wx.showToast({ title: '已清空', icon: 'none' });
        }
      }
    });
  },

  toggleAnimation(e: WechatMiniprogram.SwitchChange) {
    const animationEnabled = !e.detail.value;
    this.setData({ animationEnabled });
    saveSettings({ animationEnabled });
    const app = getApp<IAppOption>();
    app.globalData.animationEnabled = animationEnabled;
    wx.showToast({
      title: animationEnabled ? '动效已开启' : '省流量模式已开启',
      icon: 'none'
    });
  },

  toggleMute(e: WechatMiniprogram.SwitchChange) {
    const muted = e.detail.value;
    this.setData({ muted });
    saveSettings({ muted });
    const app = getApp<IAppOption>();
    app.globalData.muted = muted;
  },

  cacheMap() {
    wx.showLoading({ title: '缓存中...' });
    setTimeout(() => {
      cacheOfflineMap();
      this.setData({ offlineMapCached: true });
      wx.hideLoading();
      wx.showToast({ title: '离线地图已缓存', icon: 'success' });
    }, 1000);
  },

  clearCache() {
    clearOfflineMapCache();
    this.setData({ offlineMapCached: false });
    wx.showToast({ title: '缓存已清除', icon: 'none' });
  },

  showHelp(e: WechatMiniprogram.TouchEvent) {
    const index = e.currentTarget.dataset.index as number;
    const item = helpItems[index];
    wx.showModal({
      title: item.title,
      content: item.content,
      showCancel: false,
      confirmText: '知道了'
    });
  }
});

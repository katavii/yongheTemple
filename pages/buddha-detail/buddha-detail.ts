import { getBuddhaById, getBuddhasByTemple } from '../../data/buddhas';
import { Buddha } from '../../data/types';
import { getSettings, isFavoriteBuddha, toggleFavoriteBuddha, addBrowseRecord } from '../../utils/storage';
import { getIconChar } from '../../utils/icon-helper';

type BuddhaView = Buddha & { iconChar: string };

Page({
  data: {
    buddha: null as Buddha | null,
    iconChar: '佛',
    sameTemple: [] as BuddhaView[],
    isFavorite: false,
    animationEnabled: true
  },

  onLoad(options: { id?: string }) {
    const settings = getSettings();
    this.setData({ animationEnabled: settings.animationEnabled });

    if (options.id) {
      this.loadBuddha(options.id);
    }
  },

  loadBuddha(id: string) {
    const buddha = getBuddhaById(id);
    if (!buddha) {
      wx.showToast({ title: '未找到佛像信息', icon: 'none' });
      return;
    }
    const sameTemple = getBuddhasByTemple(buddha.templeId).map(b => ({
      ...b,
      iconChar: getIconChar(b.name)
    }));
    const isFavorite = isFavoriteBuddha(id);
    this.setData({
      buddha,
      iconChar: getIconChar(buddha.name),
      sameTemple,
      isFavorite
    });
    addBrowseRecord({ id, type: 'buddha', name: buddha.name });
    wx.setNavigationBarTitle({ title: buddha.name });
  },

  switchBuddha(e: WechatMiniprogram.TouchEvent) {
    const id = e.currentTarget.dataset.id as string;
    this.loadBuddha(id);
  },

  toggleFavorite() {
    const buddha = this.data.buddha;
    if (!buddha) return;
    const isFavorite = toggleFavoriteBuddha(buddha.id);
    this.setData({ isFavorite });
    wx.showToast({ title: isFavorite ? '已收藏' : '已取消', icon: 'none' });
  },

  goMap() {
    const buddha = this.data.buddha;
    if (!buddha) return;
    wx.navigateTo({ url: `/pages/map/map?templeId=${buddha.templeId}` });
  },

  goPoster() {
    const buddha = this.data.buddha;
    if (!buddha) return;
    wx.navigateTo({ url: `/pages/poster/poster?buddhaId=${buddha.id}` });
  }
});

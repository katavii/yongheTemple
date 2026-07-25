import { searchBuddhas } from '../../data/buddhas';
import { buddhaCategories } from '../../data/config';
import { Buddha } from '../../data/types';
import { getSettings } from '../../utils/storage';
import { getIconChar, getCategoryChar } from '../../utils/icon-helper';

type BuddhaView = Buddha & { iconChar: string };

Page({
  data: {
    keyword: '',
    activeCategory: '全部',
    categories: buddhaCategories.map(label => ({
      label,
      char: getCategoryChar(label)
    })),
    results: [] as BuddhaView[],
    searched: false,
    animationEnabled: true
  },

  onLoad() {
    const settings = getSettings();
    this.setData({ animationEnabled: settings.animationEnabled });
    this.doSearch();
  },

  onSearch(e: WechatMiniprogram.Input) {
    this.setData({ keyword: e.detail.value });
    this.doSearch();
  },

  onCategoryTap(e: WechatMiniprogram.TouchEvent) {
    const category = e.currentTarget.dataset.category as string;
    this.setData({ activeCategory: category });
    this.doSearch();
  },

  doSearch() {
    const { keyword, activeCategory } = this.data;
    const results = searchBuddhas(keyword, activeCategory).map(b => ({
      ...b,
      iconChar: getIconChar(b.name)
    }));
    this.setData({ results, searched: true });
  },

  goDetail(e: WechatMiniprogram.TouchEvent) {
    const id = e.currentTarget.dataset.id as string;
    wx.navigateTo({ url: `/pages/buddha-detail/buddha-detail?id=${id}` });
  },

  goMap(e: WechatMiniprogram.TouchEvent) {
    const templeId = e.currentTarget.dataset.templeId as string;
    wx.navigateTo({ url: `/pages/map/map?templeId=${templeId}` });
  }
});

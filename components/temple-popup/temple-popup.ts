import { Temple, Buddha } from '../../data/types';
import { getBuddhasByTemple } from '../../data/buddhas';
import { isFavoriteTemple, toggleFavoriteTemple, addBrowseRecord } from '../../utils/storage';
import { getIconChar } from '../../utils/icon-helper';

type BuddhaView = Buddha & { iconChar: string };

Component({
  properties: {
    visible: {
      type: Boolean,
      value: false
    },
    temple: {
      type: Object,
      value: null as unknown as Temple
    },
    animationEnabled: {
      type: Boolean,
      value: true
    }
  },

  data: {
    buddhas: [] as BuddhaView[],
    isFavorite: false,
    iconChar: '雍'
  },

  observers: {
    'temple, visible': function (temple: Temple, visible: boolean) {
      if (temple && visible) {
        const buddhas = getBuddhasByTemple(temple.id).map(b => ({
          ...b,
          iconChar: getIconChar(b.name)
        }));
        const isFavorite = isFavoriteTemple(temple.id);
        this.setData({
          buddhas,
          isFavorite,
          iconChar: getIconChar(temple.shortName)
        });
        addBrowseRecord({ id: temple.id, type: 'temple', name: temple.name });
      }
    }
  },

  methods: {
    preventClose() {},

    onClose() {
      this.triggerEvent('close');
    },

    onBuddhaTap(e: WechatMiniprogram.TouchEvent) {
      const id = e.currentTarget.dataset.id as string;
      wx.navigateTo({ url: `/pages/buddha-detail/buddha-detail?id=${id}` });
    },

    onNavigate() {
      const temple = this.properties.temple;
      if (temple) {
        this.triggerEvent('navigate', { templeId: temple.id });
      }
    },

    onFavorite() {
      const temple = this.properties.temple;
      if (!temple) return;
      const isFavorite = toggleFavoriteTemple(temple.id);
      this.setData({ isFavorite });
      wx.showToast({
        title: isFavorite ? '已收藏' : '已取消收藏',
        icon: 'none'
      });
    }
  }
});

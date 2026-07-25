import { welcomeTips } from '../../data/config';
import { getSettings } from '../../utils/storage';

Page({
  data: {
    loaded: false,
    tips: welcomeTips,
    animationEnabled: true,
    statusBarHeight: 44
  },

  onLoad() {
    const sysInfo = wx.getSystemInfoSync();
    const settings = getSettings();
    this.setData({
      animationEnabled: settings.animationEnabled,
      statusBarHeight: sysInfo.statusBarHeight || 44
    });

    setTimeout(() => {
      this.setData({ loaded: true });
    }, 320);
  },

  goMap() {
    wx.navigateTo({ url: '/pages/map/map' });
  },

  goHallIndex() {
    wx.navigateTo({ url: '/pages/map/map' });
  },

  goCulture() {
    wx.navigateTo({ url: '/pages/search/search' });
  },

  goProfile() {
    wx.navigateTo({ url: '/pages/profile/profile' });
  },

  goBooking() {
    wx.showModal({
      title: '景区预约',
      content: '请通过「北京雍和宫」官方微信公众号或官方渠道预约入园。',
      showCancel: false,
      confirmText: '知道了'
    });
  }
});

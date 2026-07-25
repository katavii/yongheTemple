import { tourRoutes } from '../../data/config';
import { getTempleById } from '../../data/temples';
import { getSettings } from '../../utils/storage';
import { getRouteIconType } from '../../utils/icon-helper';

interface RouteDisplay {
  id: string;
  name: string;
  icon: string;
  iconType: string;
  duration: string;
  description: string;
  templeNames: string[];
  photoSpots?: string[];
  bestTime?: string;
}

Page({
  data: {
    routes: [] as RouteDisplay[],
    animationEnabled: true
  },

  onLoad() {
    const settings = getSettings();
    const routes = tourRoutes.map(r => ({
      ...r,
      iconType: getRouteIconType(r.icon),
      templeNames: r.templeIds.map(tid => {
        const t = getTempleById(tid);
        return t ? t.shortName : '';
      }).filter(Boolean)
    }));
    this.setData({ routes, animationEnabled: settings.animationEnabled });
  },

  startRoute(e: WechatMiniprogram.TouchEvent) {
    const id = e.currentTarget.dataset.id as string;
    wx.navigateTo({ url: `/pages/map/map?routeId=${id}` });
  }
});

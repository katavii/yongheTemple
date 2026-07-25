import { getSettings } from './utils/storage';

App<IAppOption>({
  globalData: {
    muted: false,
    animationEnabled: true,
    offlineMapCached: false
  },

  onLaunch() {
    const settings = getSettings();
    this.globalData.muted = settings.muted;
    this.globalData.animationEnabled = settings.animationEnabled;
    this.globalData.offlineMapCached = settings.offlineMapCached;
  }
});

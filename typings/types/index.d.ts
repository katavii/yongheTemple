interface IAppOption {
  globalData: {
    muted: boolean;
    animationEnabled: boolean;
    offlineMapCached: boolean;
  };
}

declare namespace WechatMiniprogram {
  interface Canvas {
    requestAnimationFrame(callback: () => void): number;
    cancelAnimationFrame(id: number): void;
  }
}

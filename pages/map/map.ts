import { temples, mapFacilities } from '../../data/temples';
import { tourRoutes } from '../../data/config';
import { Temple } from '../../data/types';
import { getSettings } from '../../utils/storage';
import {
  drawMapBackground,
  drawMapImage,
  drawTempleHotspot,
  drawTempleLabel,
  drawFacility,
  drawRoute,
  drawUserLocation,
  hitTestTemple,
  screenToMap,
  getMapLogicalHeight,
  MAP_IMAGE_PATH,
  MapTransform,
  MapPoint
} from '../../utils/map-canvas';

Page({
  data: {
    popupVisible: false,
    selectedTemple: null as Temple | null,
    animationEnabled: true,
    mapLoaded: false,
    legendItems: [
      { type: 'temple', icon: 'temple', color: '#D85A4A', label: '殿宇标注' },
      { type: 'path', icon: 'route', color: '#8FB2C2', label: '辇道中轴' },
      { type: 'route', icon: 'navigate', color: '#E6C26E', label: '游览路线' },
      { type: 'nophoto', icon: 'nophoto', color: '#C94A3A', label: '禁拍区域' }
    ]
  },

  canvas: null as WechatMiniprogram.Canvas | null,
  ctx: null as CanvasRenderingContext2D | null,
  mapImage: null as CanvasImageSource | null,
  canvasWidth: 0,
  canvasHeight: 0,
  mapLogicalHeight: 0,
  transform: { scale: 1, offsetX: 0, offsetY: 0 } as MapTransform,
  activeTempleId: '',
  routePoints: [] as MapPoint[],
  routeAnimOffset: 0,
  userLocation: null as MapPoint | null,
  animFrameId: 0,
  lastTouchX: 0,
  lastTouchY: 0,
  touchStartTime: 0,
  touchStartX: 0,
  touchStartY: 0,
  isPinching: false,
  initialPinchDistance: 0,
  initialScale: 1,
  pulsePhase: 1,

  onLoad(options: Record<string, string>) {
    const settings = getSettings();
    this.setData({ animationEnabled: settings.animationEnabled });

    if (options.routeId) {
      const route = tourRoutes.find(r => r.id === options.routeId);
      if (route) {
        this.routePoints = route.templeIds.map(tid => {
          const t = temples.find(item => item.id === tid)!;
          return { x: t.mapX + t.mapWidth / 2, y: t.mapY + t.mapHeight / 2 };
        });
      }
    }

    if (options.templeId) {
      const temple = temples.find(t => t.id === options.templeId);
      if (temple) {
        this.setData({ selectedTemple: temple, popupVisible: true });
        this.activeTempleId = temple.id;
      }
    }
  },

  onReady() {
    this.initCanvas();
  },

  onUnload() {
    if (this.animFrameId) {
      this.canvas?.cancelAnimationFrame(this.animFrameId);
    }
  },

  initCanvas() {
    const query = wx.createSelectorQuery();
    query.select('#mapCanvas')
      .fields({ node: true, size: true })
      .exec((res) => {
        if (!res[0]) return;
        const canvas = res[0].node as WechatMiniprogram.Canvas;
        const ctx = canvas.getContext('2d') as CanvasRenderingContext2D;
        const dpr = wx.getSystemInfoSync().pixelRatio;

        this.canvasWidth = res[0].width;
        this.canvasHeight = res[0].height;
        this.mapLogicalHeight = getMapLogicalHeight(this.canvasWidth);
        canvas.width = this.canvasWidth * dpr;
        canvas.height = this.canvasHeight * dpr;
        ctx.scale(dpr, dpr);

        this.canvas = canvas;
        this.ctx = ctx;
        this.resetView();
        this.loadMapImage(canvas);
        this.startRenderLoop();
      });
  },

  loadMapImage(canvas: WechatMiniprogram.Canvas) {
    const img = canvas.createImage();
    img.onload = () => {
      this.mapImage = img;
      this.setData({ mapLoaded: true });
    };
    img.onerror = () => {
      wx.showToast({ title: '地图图片加载失败', icon: 'none' });
    };
    img.src = MAP_IMAGE_PATH;
  },

  startRenderLoop() {
    const render = () => {
      this.render();
      if (this.data.animationEnabled) {
        this.routeAnimOffset = (this.routeAnimOffset + 1) % 200;
        this.pulsePhase = 1 + 0.2 * Math.sin(Date.now() / 1000);
      }
      this.animFrameId = this.canvas!.requestAnimationFrame(render);
    };
    render();
  },

  render() {
    if (!this.ctx) return;
    const { ctx, canvasWidth, canvasHeight, mapLogicalHeight, transform } = this;
    const animEnabled = this.data.animationEnabled;

    ctx.save();
    ctx.clearRect(0, 0, canvasWidth, canvasHeight);
    ctx.translate(transform.offsetX, transform.offsetY);
    ctx.scale(transform.scale, transform.scale);

    if (this.mapImage) {
      drawMapImage(ctx, this.mapImage, canvasWidth, mapLogicalHeight);
    } else {
      drawMapBackground(ctx, canvasWidth, mapLogicalHeight);
    }

    if (this.routePoints.length > 0) {
      drawRoute(ctx, this.routePoints, canvasWidth, mapLogicalHeight, this.routeAnimOffset);
    }

    temples.forEach(t => {
      drawTempleLabel(
        ctx,
        t,
        canvasWidth,
        mapLogicalHeight,
        t.id === this.activeTempleId
      );
    });

    mapFacilities.forEach(f => drawFacility(ctx, f, canvasWidth, mapLogicalHeight));

    temples.forEach(t => {
      if (t.id === this.activeTempleId) {
        drawTempleHotspot(
          ctx, t, canvasWidth, mapLogicalHeight, true,
          animEnabled ? this.pulsePhase : 1
        );
      }
    });

    if (this.userLocation) {
      const loc = this.userLocation;
      drawUserLocation(
        ctx,
        loc.x * canvasWidth,
        loc.y * mapLogicalHeight,
        animEnabled ? this.pulsePhase : 1
      );
    }

    ctx.restore();
  },

  onTouchStart(e: WechatMiniprogram.TouchEvent) {
    const touches = e.touches;
    if (touches.length === 2) {
      this.isPinching = true;
      const dx = touches[1].x - touches[0].x;
      const dy = touches[1].y - touches[0].y;
      this.initialPinchDistance = Math.sqrt(dx * dx + dy * dy);
      this.initialScale = this.transform.scale;
    } else if (touches.length === 1) {
      this.lastTouchX = touches[0].x;
      this.lastTouchY = touches[0].y;
      this.touchStartX = touches[0].x;
      this.touchStartY = touches[0].y;
      this.touchStartTime = Date.now();
    }
  },

  onTouchMove(e: WechatMiniprogram.TouchEvent) {
    const touches = e.touches;
    if (touches.length === 2 && this.isPinching) {
      const dx = touches[1].x - touches[0].x;
      const dy = touches[1].y - touches[0].y;
      const distance = Math.sqrt(dx * dx + dy * dy);
      const scale = Math.max(0.5, Math.min(3, this.initialScale * (distance / this.initialPinchDistance)));
      this.transform.scale = scale;
    } else if (touches.length === 1 && !this.isPinching) {
      const dx = touches[0].x - this.lastTouchX;
      const dy = touches[0].y - this.lastTouchY;
      this.transform.offsetX += dx;
      this.transform.offsetY += dy;
      this.lastTouchX = touches[0].x;
      this.lastTouchY = touches[0].y;
    }
  },

  onTouchEnd(e: WechatMiniprogram.TouchEvent) {
    if (this.isPinching) {
      this.isPinching = false;
      return;
    }

    const duration = Date.now() - this.touchStartTime;
    const touch = e.changedTouches[0];
    const dx = Math.abs(touch.x - this.touchStartX);
    const dy = Math.abs(touch.y - this.touchStartY);

    if (duration < 300 && dx < 10 && dy < 10) {
      if (duration < 200 && dx < 5 && dy < 5) {
        const now = Date.now();
        if (this._lastTap && now - this._lastTap < 300) {
          this.zoomToCenter();
          this._lastTap = 0;
          return;
        }
        this._lastTap = now;
      }

      const mapPoint = screenToMap(
        touch.x,
        touch.y,
        this.canvasWidth,
        this.mapLogicalHeight,
        this.transform
      );

      const hit = hitTestTemple(mapPoint.x, mapPoint.y, temples);
      if (hit) {
        this.activeTempleId = hit.id;
        this.setData({ selectedTemple: hit, popupVisible: true });
      }
    }
  },

  _lastTap: 0,

  zoomToCenter() {
    this.transform.scale = Math.min(2.5, this.transform.scale * 1.5);
    this.transform.offsetX = this.canvasWidth * (1 - this.transform.scale) / 2;
    this.transform.offsetY = this.canvasHeight * (1 - this.transform.scale) / 2;
  },

  resetView() {
    this.transform.scale = 1;
    this.transform.offsetX = 0;
    const overflow = this.mapLogicalHeight - this.canvasHeight;
    this.transform.offsetY = overflow > 0 ? -overflow * 0.82 : 0;
    this.activeTempleId = '';
  },

  locateMe() {
    wx.getLocation({
      type: 'gcj02',
      success: () => {
        this.userLocation = { x: 0.46, y: 0.88 };
        wx.showToast({ title: '已定位到景区内', icon: 'none' });
      },
      fail: () => {
        this.userLocation = { x: 0.46, y: 0.88 };
        wx.showToast({ title: '使用默认位置', icon: 'none' });
      }
    });
  },

  onPopupClose() {
    this.setData({ popupVisible: false });
    this.activeTempleId = '';
  },

  onPopupNavigate(e: WechatMiniprogram.CustomEvent) {
    const templeId = e.detail.templeId as string;
    const temple = temples.find(t => t.id === templeId);
    if (temple) {
      const cx = (temple.mapX + temple.mapWidth / 2) * this.canvasWidth;
      const cy = (temple.mapY + temple.mapHeight / 2) * this.mapLogicalHeight;
      this.transform.scale = 1.8;
      this.transform.offsetX = this.canvasWidth / 2 - cx * 1.8;
      this.transform.offsetY = this.canvasHeight / 2 - cy * 1.8;
      wx.showToast({ title: `导航至${temple.shortName}`, icon: 'none' });
    }
  },

  goRoutes() {
    wx.navigateTo({ url: '/pages/routes/routes' });
  }
});

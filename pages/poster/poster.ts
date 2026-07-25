import { posterTemplates } from '../../data/config';
import { getBuddhaById } from '../../data/buddhas';
import { getSettings } from '../../utils/storage';
import { getIconChar } from '../../utils/icon-helper';
import { PosterTemplate } from '../../data/types';

Page({
  data: {
    templates: posterTemplates,
    selectedTemplate: 'p001',
    customText: '云游雍和，文化之旅',
    posterReady: false,
    showLotus: false,
    animationEnabled: true
  },

  canvas: null as WechatMiniprogram.Canvas | null,
  ctx: null as CanvasRenderingContext2D | null,
  canvasWidth: 0,
  canvasHeight: 0,
  buddhaId: '',
  buddhaName: '雍和宫',
  buddhaChar: '雍',

  onLoad(options: { buddhaId?: string }) {
    const settings = getSettings();
    this.setData({ animationEnabled: settings.animationEnabled });

    if (options.buddhaId) {
      const buddha = getBuddhaById(options.buddhaId);
      if (buddha) {
        this.buddhaId = buddha.id;
        this.buddhaName = buddha.name;
        this.buddhaChar = getIconChar(buddha.name);
        this.setData({ customText: `打卡${buddha.name}` });
      }
    }
  },

  onReady() {
    this.initCanvas();
  },

  initCanvas() {
    const query = wx.createSelectorQuery();
    query.select('#posterCanvas')
      .fields({ node: true, size: true })
      .exec((res) => {
        if (!res[0]) return;
        const canvas = res[0].node as WechatMiniprogram.Canvas;
        const ctx = canvas.getContext('2d') as CanvasRenderingContext2D;
        const dpr = wx.getSystemInfoSync().pixelRatio;

        this.canvasWidth = res[0].width;
        this.canvasHeight = res[0].height;
        canvas.width = this.canvasWidth * dpr;
        canvas.height = this.canvasHeight * dpr;
        ctx.scale(dpr, dpr);

        this.canvas = canvas;
        this.ctx = ctx;
        this.drawPoster();
      });
  },

  selectTemplate(e: WechatMiniprogram.TouchEvent) {
    const id = e.currentTarget.dataset.id as string;
    this.setData({ selectedTemplate: id, posterReady: false });
    this.drawPoster();
  },

  onTextInput(e: WechatMiniprogram.Input) {
    this.setData({ customText: e.detail.value, posterReady: false });
  },

  getTemplate(): PosterTemplate {
    return posterTemplates.find(t => t.id === this.data.selectedTemplate) || posterTemplates[0];
  },

  drawClouds(ctx: CanvasRenderingContext2D, w: number, color: string) {
    ctx.fillStyle = color;
    const positions = [w / 4, w / 2, w * 3 / 4];
    positions.forEach((x, i) => {
      ctx.globalAlpha = 0.3 + i * 0.1;
      ctx.beginPath();
      ctx.ellipse(x, 80 + i * 10, 40, 16, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(x - 20, 75 + i * 10, 18, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(x + 20, 78 + i * 10, 22, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 1;
  },

  drawPoster() {
    if (!this.ctx) return;
    const ctx = this.ctx;
    const w = this.canvasWidth;
    const h = this.canvasHeight;
    const tpl = this.getTemplate();
    const text = this.data.customText;

    ctx.clearRect(0, 0, w, h);

    ctx.fillStyle = tpl.bgColor;
    ctx.fillRect(0, 0, w, h);

    this.drawClouds(ctx, w, tpl.accentColor);

    ctx.strokeStyle = tpl.borderColor;
    ctx.lineWidth = 8;
    ctx.strokeRect(16, 16, w - 32, h - 32);

    ctx.strokeStyle = tpl.accentColor;
    ctx.lineWidth = 2;
    ctx.strokeRect(28, 28, w - 56, h - 56);

    const avatarR = 60;
    const avatarY = h * 0.32;
    ctx.beginPath();
    ctx.arc(w / 2, avatarY, avatarR, 0, Math.PI * 2);
    ctx.fillStyle = tpl.borderColor;
    ctx.fill();
    ctx.strokeStyle = tpl.accentColor;
    ctx.lineWidth = 4;
    ctx.stroke();

    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 56px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(this.buddhaChar, w / 2, avatarY);

    ctx.fillStyle = '#3A322C';
    ctx.font = 'bold 28px sans-serif';
    ctx.fillText('云游雍和', w / 2, h * 0.48);

    ctx.fillStyle = tpl.borderColor;
    ctx.font = '22px sans-serif';
    ctx.fillText(this.buddhaName, w / 2, h * 0.54);

    ctx.fillStyle = '#5A524C';
    ctx.font = '20px sans-serif';
    const lines = this.wrapText(ctx, text, w - 80);
    lines.forEach((line, i) => {
      ctx.fillText(line, w / 2, h * 0.62 + i * 30);
    });

    const now = new Date();
    const dateStr = `${now.getFullYear()}.${now.getMonth() + 1}.${now.getDate()}`;
    ctx.fillStyle = '#8B7355';
    ctx.font = '16px sans-serif';
    ctx.fillText('打卡定位：雍和宫', w / 2, h * 0.78);
    ctx.fillText(dateStr, w / 2, h * 0.82);

    ctx.fillStyle = tpl.accentColor;
    ctx.font = 'bold 24px sans-serif';
    ctx.fillText('雍', w / 2, h * 0.92);
  },

  wrapText(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
    const chars = text.split('');
    const lines: string[] = [];
    let current = '';
    chars.forEach(char => {
      const test = current + char;
      if (ctx.measureText(test).width > maxWidth) {
        lines.push(current);
        current = char;
      } else {
        current = test;
      }
    });
    if (current) lines.push(current);
    return lines.slice(0, 2);
  },

  generatePoster() {
    this.drawPoster();
    this.setData({ posterReady: true, showLotus: true });
    setTimeout(() => {
      this.setData({ showLotus: false });
    }, 1500);
  },

  savePoster() {
    if (!this.canvas) return;
    wx.canvasToTempFilePath({
      canvas: this.canvas,
      success: (res) => {
        wx.saveImageToPhotosAlbum({
          filePath: res.tempFilePath,
          success: () => wx.showToast({ title: '已保存到相册', icon: 'success' }),
          fail: () => {
            wx.showModal({
              title: '提示',
              content: '需要授权相册权限才能保存图片',
              showCancel: false
            });
          }
        });
      }
    });
  },

  sharePoster() {
    if (!this.canvas) return;
    wx.canvasToTempFilePath({
      canvas: this.canvas,
      success: (res) => {
        wx.previewImage({ urls: [res.tempFilePath] });
      }
    });
  }
});

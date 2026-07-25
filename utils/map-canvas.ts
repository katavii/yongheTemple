import { Temple } from '../data/types';

export const MAP_IMAGE_PATH = 'https://636c-cloud1-d8gr5ub3vb2236e42-1453451269.tcb.qcloud.la/%E6%A0%91%E6%9C%A8%E5%86%99%E5%AE%9E%E5%8C%96.png?sign=459b441c1d7881b13bad3b2da310527c&t=1783938628';
export const MAP_ASPECT_RATIO = 2304 / 1728;

export interface MapPoint {
  x: number;
  y: number;
}

export interface MapTransform {
  scale: number;
  offsetX: number;
  offsetY: number;
}

const COLORS = {
  activeGlow: '#E6C26E'
};

export function getMapLogicalHeight(canvasWidth: number): number {
  return canvasWidth * MAP_ASPECT_RATIO;
}

export function screenToMap(
  screenX: number,
  screenY: number,
  canvasWidth: number,
  mapLogicalHeight: number,
  transform: MapTransform
): MapPoint {
  return {
    x: (screenX - transform.offsetX) / (canvasWidth * transform.scale),
    y: (screenY - transform.offsetY) / (mapLogicalHeight * transform.scale)
  };
}

export function mapToScreen(
  mapX: number,
  mapY: number,
  canvasWidth: number,
  mapLogicalHeight: number,
  transform: MapTransform
): MapPoint {
  return {
    x: mapX * canvasWidth * transform.scale + transform.offsetX,
    y: mapY * mapLogicalHeight * transform.scale + transform.offsetY
  };
}

export function hitTestTemple(
  mapX: number,
  mapY: number,
  temples: Temple[]
): Temple | null {
  for (let i = temples.length - 1; i >= 0; i--) {
    const t = temples[i];
    const pad = 0.012;
    if (
      mapX >= t.mapX - pad &&
      mapX <= t.mapX + t.mapWidth + pad &&
      mapY >= t.mapY - pad &&
      mapY <= t.mapY + t.mapHeight + pad
    ) {
      return t;
    }
  }
  return null;
}

export function drawMapImage(
  ctx: CanvasRenderingContext2D,
  image: CanvasImageSource,
  canvasWidth: number,
  mapLogicalHeight: number
): void {
  ctx.drawImage(image, 0, 0, canvasWidth, mapLogicalHeight);
}

export function drawMapBackground(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number
): void {
  const grad = ctx.createLinearGradient(0, 0, 0, height);
  grad.addColorStop(0, '#FAF6EE');
  grad.addColorStop(1, '#F0E4CC');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  ctx.fillStyle = '#E9E3D9';
  ctx.fillRect(width * 0.42, height * 0.15, width * 0.16, height * 0.7);

  ctx.fillStyle = '#B4C9B8';
  ctx.globalAlpha = 0.4;
  ctx.beginPath();
  ctx.ellipse(width * 0.15, height * 0.5, width * 0.08, height * 0.12, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(width * 0.85, height * 0.5, width * 0.08, height * 0.12, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;

  ctx.fillStyle = '#8B7355';
  ctx.font = '14px "PingFang SC", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('地图插画加载中...', width / 2, height / 2);
}

export function drawTempleHotspot(
  ctx: CanvasRenderingContext2D,
  temple: Temple,
  canvasWidth: number,
  mapLogicalHeight: number,
  isActive: boolean,
  pulse: number
): void {
  const cx = (temple.mapX + temple.mapWidth / 2) * canvasWidth;
  const cy = (temple.mapY + temple.mapHeight / 2) * mapLogicalHeight;
  const rx = (temple.mapWidth * canvasWidth) / 2;
  const ry = (temple.mapHeight * mapLogicalHeight) / 2;

  if (isActive) {
    ctx.save();
    ctx.strokeStyle = COLORS.activeGlow;
    ctx.lineWidth = 3;
    ctx.setLineDash([8, 5]);
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx + 6, ry + 6, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.beginPath();
    ctx.arc(cx, cy, 10 * pulse, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(230, 194, 110, 0.35)';
    ctx.fill();

    ctx.beginPath();
    ctx.arc(cx, cy, 6, 0, Math.PI * 2);
    ctx.fillStyle = COLORS.activeGlow;
    ctx.fill();
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();
  }
}

export function drawTempleLabel(
  ctx: CanvasRenderingContext2D,
  temple: Temple,
  canvasWidth: number,
  mapLogicalHeight: number,
  isActive: boolean
): void {
  const centerX = (temple.mapX + temple.mapWidth / 2) * canvasWidth;
  const buildingBottom = (temple.mapY + temple.mapHeight) * mapLogicalHeight;
  const label = temple.shortName;
  const fontSize = temple.buildingStyle === 'side' ? 8 : 9;
  const boxHeight = 18;

  ctx.save();
  ctx.font = `600 ${fontSize}px "PingFang SC", sans-serif`;
  const textWidth = ctx.measureText(label).width;
  const boxWidth = Math.max(42, textWidth + 25);
  const boxX = Math.max(3, Math.min(canvasWidth - boxWidth - 3, centerX - boxWidth / 2));
  const boxY = Math.min(mapLogicalHeight - boxHeight - 3, buildingBottom + 3);

  ctx.shadowColor = 'rgba(58, 50, 44, 0.14)';
  ctx.shadowBlur = 4;
  ctx.shadowOffsetY = 1;
  ctx.fillStyle = isActive ? 'rgba(169, 52, 42, 0.96)' : 'rgba(250, 247, 238, 0.94)';
  roundRect(ctx, boxX, boxY, boxWidth, boxHeight, 3);
  ctx.fill();

  ctx.shadowColor = 'transparent';
  ctx.strokeStyle = isActive ? '#E6C26E' : 'rgba(185, 152, 85, 0.78)';
  ctx.lineWidth = 0.8;
  roundRect(ctx, boxX, boxY, boxWidth, boxHeight, 3);
  ctx.stroke();

  const dotX = boxX + 9;
  const centerY = boxY + boxHeight / 2;
  ctx.beginPath();
  ctx.arc(dotX, centerY, 3, 0, Math.PI * 2);
  ctx.fillStyle = isActive ? '#E6C26E' : temple.color;
  ctx.fill();
  ctx.strokeStyle = isActive ? '#FFF8E7' : '#FFFFFF';
  ctx.lineWidth = 1;
  ctx.stroke();

  ctx.fillStyle = isActive ? '#FFF8E7' : '#3A322C';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, boxX + 16, centerY);
  ctx.restore();
}

export function drawFacility(
  ctx: CanvasRenderingContext2D,
  facility: { mapX: number; mapY: number; label: string; color: string; name: string },
  canvasWidth: number,
  mapLogicalHeight: number
): void {
  const x = facility.mapX * canvasWidth;
  const y = facility.mapY * mapLogicalHeight;
  const boxW = 64;
  const boxH = 24;

  ctx.fillStyle = 'rgba(255,255,255,0.92)';
  roundRect(ctx, x, y, boxW, boxH, 6);
  ctx.fill();
  ctx.strokeStyle = facility.color;
  ctx.lineWidth = 1.5;
  roundRect(ctx, x, y, boxW, boxH, 6);
  ctx.stroke();

  ctx.fillStyle = facility.color;
  ctx.font = 'bold 10px "PingFang SC", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(facility.label, x + 14, y + boxH / 2);

  ctx.fillStyle = '#3A322C';
  ctx.font = '9px "PingFang SC", sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(facility.name, x + 24, y + boxH / 2);
}

export function drawRoute(
  ctx: CanvasRenderingContext2D,
  points: MapPoint[],
  canvasWidth: number,
  mapLogicalHeight: number,
  animOffset: number
): void {
  if (points.length < 2) return;

  ctx.strokeStyle = '#E6C26E';
  ctx.lineWidth = 4;
  ctx.setLineDash([12, 8]);
  ctx.lineDashOffset = -animOffset;
  ctx.beginPath();
  ctx.moveTo(points[0].x * canvasWidth, points[0].y * mapLogicalHeight);
  for (let i = 1; i < points.length; i++) {
    ctx.lineTo(points[i].x * canvasWidth, points[i].y * mapLogicalHeight);
  }
  ctx.stroke();
  ctx.setLineDash([]);

  const totalSegments = points.length - 1;
  const progress = (animOffset % 100) / 100;
  const segIndex = Math.floor(progress * totalSegments);
  const segProgress = (progress * totalSegments) - segIndex;
  const idx = Math.min(segIndex, totalSegments - 1);
  const p1 = points[idx];
  const p2 = points[idx + 1];
  const dotX = (p1.x + (p2.x - p1.x) * segProgress) * canvasWidth;
  const dotY = (p1.y + (p2.y - p1.y) * segProgress) * mapLogicalHeight;

  ctx.beginPath();
  ctx.arc(dotX, dotY, 7, 0, Math.PI * 2);
  ctx.fillStyle = '#E6C26E';
  ctx.fill();
  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 2;
  ctx.stroke();
}

export function drawUserLocation(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  pulse: number
): void {
  const radius = 8 * pulse;
  ctx.beginPath();
  ctx.arc(x, y, radius + 8, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(66, 133, 244, 0.15)';
  ctx.fill();

  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fillStyle = '#4285F4';
  ctx.fill();
  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 2.5;
  ctx.stroke();
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
): void {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

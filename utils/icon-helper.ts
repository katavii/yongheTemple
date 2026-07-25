import { BuddhaCategory } from '../data/types';

/** 从名称提取单字图标（替代 emoji） */
export function getIconChar(name: string): string {
  const clean = name.replace(/[（(].*/, '').trim();
  return clean.charAt(0) || '雍';
}

/** 殿堂建筑风格对应色阶 */
export function getBuildingColor(style: string): string {
  const map: Record<string, string> = {
    gate: '#D85A4A',
    main: '#C94A3A',
    tower: '#8FB2C2',
    side: '#6B96A8',
    pavilion: '#E6C26E'
  };
  return map[style] || '#D85A4A';
}

/** 路线图标类型 */
export type RouteIconType = 'flash' | 'lotus' | 'camera';

export function getRouteIconType(iconKey: string): RouteIconType {
  const map: Record<string, RouteIconType> = {
    flash: 'flash',
    lotus: 'lotus',
    camera: 'camera'
  };
  return map[iconKey] || 'flash';
}

/** 分类筛选图标字 */
export function getCategoryChar(category: string): string {
  const map: Record<string, string> = {
    '全部': '全',
    '事业类': '业',
    '学业类': '学',
    '平安类': '安',
    '姻缘类': '缘',
    '护法金刚': '护',
    '佛祖菩萨': '佛'
  };
  return map[category] || category.charAt(0);
}

/** 佛像分类色 */
export function getCategoryColor(category: BuddhaCategory | string): string {
  const map: Record<string, string> = {
    '事业类': '#D85A4A',
    '学业类': '#8FB2C2',
    '平安类': '#B4C9B8',
    '姻缘类': '#E6A0B4',
    '护法金刚': '#6B96A8',
    '佛祖菩萨': '#E6C26E'
  };
  return map[category] || '#D85A4A';
}

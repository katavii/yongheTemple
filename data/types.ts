export type BuddhaTag = '学业祈福' | '事业晋升' | '平安健康' | '姻缘顺遂' | '财富顺遂';

export type BuddhaCategory = '事业类' | '学业类' | '平安类' | '姻缘类' | '护法金刚' | '佛祖菩萨';

export interface Buddha {
  id: string;
  name: string;
  alias: string;
  templeId: string;
  templeName: string;
  tags: BuddhaTag[];
  category: BuddhaCategory;
  background: string;
  duty: string;
  etiquette: string;
  emoji: string;
  color: string;
}

export interface Temple {
  id: string;
  name: string;
  shortName: string;
  attribute: string;
  buildTag: string;
  intro: string;
  visitTips: string;
  noPhoto: boolean;
  crowdTip: string;
  buddhaIds: string[];
  mapX: number;
  mapY: number;
  mapWidth: number;
  mapHeight: number;
  emoji: string;
  color: string;
  buildingStyle: 'gate' | 'main' | 'tower' | 'side' | 'pavilion';
}

export interface TourRoute {
  id: string;
  name: string;
  icon: string;
  duration: string;
  description: string;
  templeIds: string[];
  photoSpots?: string[];
  bestTime?: string;
}

export interface TipItem {
  id: string;
  text: string;
}

export interface PosterTemplate {
  id: string;
  name: string;
  bgColor: string;
  borderColor: string;
  accentColor: string;
}

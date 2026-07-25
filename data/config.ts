import { TourRoute, TipItem, PosterTemplate } from './types';

export const tourRoutes: TourRoute[] = [
  {
    id: 'r001',
    name: '极速打卡线',
    icon: 'flash',
    duration: '约1小时',
    description: '中轴线主殿精华路线，适合短途打卡游客。涵盖天王殿→雍和宫殿→永佑殿→法轮殿→万福阁→绥成殿。',
    templeIds: ['t001', 't002', 't003', 't004', 't005', 't006']
  },
  {
    id: 'r002',
    name: '深度祈福线',
    icon: 'lotus',
    duration: '约2.5小时',
    description: '全殿全覆盖路线，包含中轴主殿、四学殿、东西配殿及特色楼阁。适合深度游览。',
    templeIds: [
      't001', 't002', 't003', 't004', 't005', 't006',
      't012', 't013', 't014', 't015', 't016', 't017',
      't018', 't019', 't020', 't021', 't022', 't023'
    ]
  },
  {
    id: 'r003',
    name: '出片拍照线',
    icon: 'camera',
    duration: '约1.5小时',
    description: '标注宫内网红卡通打卡点位，涵盖光影最佳拍照时段。适合年轻人社交打卡。',
    templeIds: ['t001', 't007', 't005', 't004', 't006', 't016'],
    photoSpots: [
      '万福阁前广场——仰拍大佛全貌',
      '御碑亭前广场——《喇嘛说》碑经典构图',
      '法轮殿藏式殿堂——独特建筑风格',
      '绥成殿庭院——静谧古风氛围',
      '东配殿经堂——清雅青色调背景'
    ],
    bestTime: '上午9:00-10:30光线柔和，下午15:00-16:00夕阳金辉'
  }
];

export const welcomeTips: TipItem[] = [
  {
    id: 'tip1',
    text: '今日逛宫小贴士：雍和宫内禁止私自带香，景区免费领香！'
  },
  {
    id: 'tip2',
    text: '出行提示：09:00—16:30开放，周一不闭馆，节假日正常开放'
  },
  {
    id: 'tip3',
    text: '礼仪小科普：大殿内不奔跑、不大声喧哗、神像禁止特写拍照'
  }
];

export const posterTemplates: PosterTemplate[] = [
  { id: 'p001', name: '祥云朱砂', bgColor: '#F8F3E9', borderColor: '#D85A4A', accentColor: '#E6C26E' },
  { id: 'p002', name: '鎏金古韵', bgColor: '#FFF8E7', borderColor: '#E6C26E', accentColor: '#D85A4A' },
  { id: 'p003', name: '青瓦蓝天', bgColor: '#E8F4F8', borderColor: '#8FB2C2', accentColor: '#3A322C' },
  { id: 'p004', name: '莲花清雅', bgColor: '#FFF5F5', borderColor: '#FFB6C1', accentColor: '#7CB87C' },
  { id: 'p005', name: '帝王红墙', bgColor: '#FDEEEC', borderColor: '#C94A3A', accentColor: '#E6C26E' }
];

export const buddhaCategories = ['全部', '事业类', '学业类', '平安类', '姻缘类', '护法金刚', '佛祖菩萨'];

export const helpItems = [
  { id: 'h001', title: '如何使用地图导览', content: '进入「卡通导览地图」，双指缩放、单指拖动查看全寺布局。点击任意殿堂图标可查看详情并启动导航。' },
  { id: 'h002', title: '如何收藏殿堂和佛像', content: '在殿堂弹窗或佛像详情页点击「收藏」按钮，即可保存到个人中心「我的收藏」。' },
  { id: 'h003', title: '省流量模式说明', content: '在个人中心开启「关闭动效」可一键关闭全部动画，降低流量消耗和设备卡顿。' },
  { id: 'h004', title: '离线地图缓存', content: '在个人中心点击「缓存离线地图」，可在无网络环境下查看殿堂信息和地图布局。' },
  { id: 'h005', title: '合规说明', content: '本小程序仅做景区导航与传统文化科普，不涉及封建迷信、宗教传教、运势测算等服务。' }
];

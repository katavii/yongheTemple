import { Temple } from './types';

/**
 * 热区坐标与 scripts/generate_map.py 中 BUILDINGS 1:1 对齐
 * mapX/mapY 为左上角，mapWidth/mapHeight 为宽高（0~1 比例）
 */
function hotspot(cx: number, cy: number, w: number, h: number) {
  return { mapX: cx - w / 2, mapY: cy - h / 2, mapWidth: w, mapHeight: h };
}

export const temples: Temple[] = [
  {
    id: 't024', name: '昭泰门', shortName: '昭泰门',
    attribute: '寺院第一道宫门，园区门禁建筑', buildTag: '清代敕建',
    intro: '昭泰门是雍和宫正式宫门，入园检票后由此进入寺院。门楼两侧对称分布钟楼与鼓楼，是中轴线游览的起点。',
    visitTips: '入园后请按参观动线有序通行，勿在门道停留拍照阻塞人流。',
    noPhoto: false, crowdTip: '入园高峰期人流密集', buddhaIds: [],
    ...hotspot(0.50, 0.78, 0.34, 0.04),
    emoji: '🚪', color: '#D85A4A', buildingStyle: 'gate'
  },
  {
    id: 't011', name: '鼓楼', shortName: '鼓楼',
    attribute: '西路礼制楼阁，昭泰门西侧', buildTag: '礼制建筑',
    intro: '传统寺院暮鼓礼制建筑，与东侧钟楼成对配套，完成寺院晨昏礼法流程。',
    visitTips: '礼制配套建筑，可外观参观。',
    noPhoto: false, crowdTip: '人流较少', buddhaIds: [],
    ...hotspot(0.18, 0.77, 0.14, 0.05),
    emoji: '🥁', color: '#8FB2C2', buildingStyle: 'side'
  },
  {
    id: 't010', name: '钟楼', shortName: '钟楼',
    attribute: '东路礼制楼阁，昭泰门东侧', buildTag: '礼制建筑',
    intro: '传统寺院晨钟礼制建筑，与西侧鼓楼对称，用于寺院作息管控与大型法会仪式鸣钟。',
    visitTips: '礼制配套建筑，可外观参观，请勿攀爬。',
    noPhoto: false, crowdTip: '人流较少', buddhaIds: [],
    ...hotspot(0.82, 0.77, 0.14, 0.05),
    emoji: '🔔', color: '#8FB2C2', buildingStyle: 'side'
  },
  {
    id: 't001', name: '雍和门殿（天王殿）', shortName: '天王殿',
    attribute: '中轴线第一殿，昭泰门正北', buildTag: '清代敕建',
    intro: '雍和门殿是全寺山门第一殿。殿内供奉大肚弥勒佛、韦驮菩萨和四大天王，是进入雍和宫的第一站。',
    visitTips: '进入山门后首先到达此殿，请保持安静，按参观动线有序通行。',
    noPhoto: false, crowdTip: '上午入园高峰期人流较多', buddhaIds: ['b001', 'b002', 'b003'],
    ...hotspot(0.50, 0.69, 0.38, 0.06),
    emoji: '🏯', color: '#D85A4A', buildingStyle: 'gate'
  },
  {
    id: 't009', name: '西八角碑亭', shortName: '西碑亭',
    attribute: '雍和门殿前西侧对称碑亭', buildTag: '礼制建筑',
    intro: '与东侧碑亭对称建筑，记录雍和宫寺院建筑规制与皇家宗教礼制条例。',
    visitTips: '纯景观文史建筑，请勿触摸石碑。',
    noPhoto: false, crowdTip: '人流适中', buddhaIds: [],
    ...hotspot(0.20, 0.67, 0.14, 0.05),
    emoji: '📜', color: '#E6C26E', buildingStyle: 'pavilion'
  },
  {
    id: 't008', name: '东八角碑亭', shortName: '东碑亭',
    attribute: '雍和门殿前东侧对称碑亭', buildTag: '礼制建筑',
    intro: '清代皇家寺院功德记事建筑，与西侧碑亭对称，记录庙宇修缮与皇家供养史实。',
    visitTips: '纯景观文史建筑，可绕行参观石碑。',
    noPhoto: false, crowdTip: '人流适中', buddhaIds: [],
    ...hotspot(0.80, 0.67, 0.14, 0.05),
    emoji: '📜', color: '#E6C26E', buildingStyle: 'pavilion'
  },
  {
    id: 't007', name: '御碑亭（喇嘛说御碑亭）', shortName: '御碑亭',
    attribute: '雍和门殿正北，二院中心', buildTag: '清代敕建',
    intro: '雍和宫标志性文史建筑，内设乾隆御制四体文字《喇嘛说》石碑，记载清代藏传佛教管理制度与雍和宫改寺历史。',
    visitTips: '核心文史打卡点位，请文明参观，勿刻画石碑。',
    noPhoto: false, crowdTip: '热门拍照点位', buddhaIds: [],
    ...hotspot(0.50, 0.60, 0.16, 0.05),
    emoji: '🏛️', color: '#E6C26E', buildingStyle: 'pavilion'
  },
  {
    id: 't002', name: '雍和宫殿（银安殿）', shortName: '雍和宫殿',
    attribute: '中轴线第二重殿，原雍亲王府正殿', buildTag: '原雍亲王府建筑',
    intro: '原为雍正皇帝即位前雍亲王府银安殿，是全寺等级最高大殿。供奉竖三世佛及十八罗汉，是雍和宫核心殿堂。',
    visitTips: '主殿为核心区域，禁止对神像面部特写拍照，请放低声音。',
    noPhoto: true, crowdTip: '节假日人流密集', buddhaIds: ['b004', 'b005', 'b025', 'b006'],
    ...hotspot(0.50, 0.52, 0.46, 0.07),
    emoji: '⛩️', color: '#D85A4A', buildingStyle: 'main'
  },
  {
    id: 't003', name: '永佑殿', shortName: '永佑殿',
    attribute: '中轴线第三重殿，皇家祈福专殿', buildTag: '清代敕建',
    intro: '清代皇家御用祈福殿堂。供奉无量寿佛、药师佛、狮吼佛及二十诸天护法，是四学殿院落的分界主殿。',
    visitTips: '重要殿堂，请保持安静，按指示牌排队参观。',
    noPhoto: true, crowdTip: '周末人流较多', buddhaIds: ['b007', 'b008', 'b009', 'b010'],
    ...hotspot(0.50, 0.42, 0.46, 0.06),
    emoji: '🏛️', color: '#E6C26E', buildingStyle: 'main'
  },
  {
    id: 't012', name: '讲经殿（讲经扎仓）', shortName: '讲经殿',
    attribute: '西路四学殿，永佑殿西南侧', buildTag: '四学殿',
    intro: '雍和宫四大扎仓之一，专职传授密宗仪轨。供奉时轮金刚及立体坛城造像，是密宗核心仪轨道场。',
    visitTips: '密宗殿堂，请遵循殿内指示牌，保持安静。',
    noPhoto: false, crowdTip: '人流适中', buddhaIds: ['b019'],
    ...hotspot(0.14, 0.43, 0.18, 0.05),
    emoji: '📖', color: '#8FB2C2', buildingStyle: 'side'
  },
  {
    id: 't014', name: '密宗殿（密宗扎仓）', shortName: '密宗殿',
    attribute: '东路四学殿，永佑殿东南侧', buildTag: '四学殿',
    intro: '四大扎仓之一，密宗修行专用殿堂。供奉宗喀巴大师、文殊菩萨、喜饶僧格祖师造像。',
    visitTips: '密宗道场，请遵循殿内参观要求。',
    noPhoto: false, crowdTip: '人流适中', buddhaIds: ['b011', 'b018'],
    ...hotspot(0.86, 0.43, 0.18, 0.05),
    emoji: '☸️', color: '#8FB2C2', buildingStyle: 'side'
  },
  {
    id: 't013', name: '时轮殿（历算扎仓）', shortName: '时轮殿',
    attribute: '西路四学殿，讲经殿北侧', buildTag: '四学殿',
    intro: '藏传天文历法、数理测算专用教学殿堂。供奉宗喀巴师徒三尊、文殊菩萨及胁侍护法。',
    visitTips: '历算修行殿堂，请安静参观。',
    noPhoto: false, crowdTip: '考试季人流略增', buddhaIds: ['b011', 'b018', 'b019'],
    ...hotspot(0.14, 0.37, 0.18, 0.05),
    emoji: '⏳', color: '#8FB2C2', buildingStyle: 'side'
  },
  {
    id: 't015', name: '药师殿（医学扎仓）', shortName: '药师殿',
    attribute: '东路四学殿，密宗殿北侧', buildTag: '四学殿',
    intro: '藏传医学教学道场，供奉药师七佛及十二药叉护法神将，专注疾苦疗愈文化科普。',
    visitTips: '康养主题殿堂，请保持安静。',
    noPhoto: false, crowdTip: '人流适中', buddhaIds: ['b008'],
    ...hotspot(0.86, 0.37, 0.18, 0.05),
    emoji: '💊', color: '#8FB2C2', buildingStyle: 'side'
  },
  {
    id: 't004', name: '法轮殿', shortName: '法轮殿',
    attribute: '中轴线第四重殿，全寺最大诵经大殿', buildTag: '清代敕建',
    intro: '藏传佛教格鲁派核心诵经殿堂。供奉宗喀巴大师、两大弟子及五百罗汉山造像群，藏式风格浓郁。',
    visitTips: '诵经场所，请保持安静，沿指定路线参观。',
    noPhoto: false, crowdTip: '人流适中', buddhaIds: ['b011', 'b012'],
    ...hotspot(0.50, 0.29, 0.52, 0.07),
    emoji: '☸️', color: '#F5D742', buildingStyle: 'main'
  },
  {
    id: 't017', name: '西配殿', shortName: '西配殿',
    attribute: '法轮殿正前方西侧对称配殿', buildTag: '清代敕建',
    intro: '与东配殿对称，供奉八大菩萨全套造像，汉藏融合标准格鲁派配殿规制。',
    visitTips: '配殿参观请保持安静，勿触摸造像。',
    noPhoto: false, crowdTip: '人流适中', buddhaIds: ['b021', 'b022', 'b023', 'b024'],
    ...hotspot(0.12, 0.30, 0.16, 0.05),
    emoji: '🪷', color: '#DDA0DD', buildingStyle: 'side'
  },
  {
    id: 't016', name: '东配殿', shortName: '东配殿',
    attribute: '法轮殿正前方东侧对称配殿', buildTag: '清代敕建',
    intro: '与西配殿规制一致，供奉文殊、观音、普贤、地藏等八大菩萨全套造像。',
    visitTips: '配殿参观请保持安静。',
    noPhoto: false, crowdTip: '人流适中', buddhaIds: ['b021', 'b022', 'b023', 'b024'],
    ...hotspot(0.88, 0.30, 0.16, 0.05),
    emoji: '🪷', color: '#DDA0DD', buildingStyle: 'side'
  },
  {
    id: 't019', name: '戒台楼', shortName: '戒台楼',
    attribute: '西路高层楼宇，法轮殿西侧', buildTag: '礼制建筑',
    intro: '僧人剃度、受戒、佛门礼法培训专用楼宇，内设汉白玉标准受戒坛场。',
    visitTips: '主要为礼制与文物展示场所，请安静参观。',
    noPhoto: false, crowdTip: '人流较少', buddhaIds: [],
    ...hotspot(0.12, 0.22, 0.16, 0.06),
    emoji: '🏯', color: '#A0845C', buildingStyle: 'tower'
  },
  {
    id: 't018', name: '班禅楼', shortName: '班禅楼',
    attribute: '东路高层楼宇，法轮殿东侧', buildTag: '清代敕建',
    intro: '清代专供班禅活佛驻锡、讲法专用楼宇，陈列黄教传承高僧塑像与宗教文物。',
    visitTips: '文物展览场馆，请勿触摸展品。',
    noPhoto: false, crowdTip: '人流适中', buddhaIds: ['b011'],
    ...hotspot(0.88, 0.22, 0.16, 0.06),
    emoji: '🏯', color: '#A0845C', buildingStyle: 'tower'
  },
  {
    id: 't005', name: '万福阁', shortName: '万福阁',
    attribute: '中轴线第五重殿，全宫最高地标建筑', buildTag: '清代敕建',
    intro: '雍和宫三大国宝之首，内供奉18米整根白檀木弥勒大佛及观音、大势至胁侍菩萨，两侧飞廊连通东西配阁。',
    visitTips: '全寺地标，禁止对佛像面部特写拍照，请仰视全貌参观。',
    noPhoto: true, crowdTip: '全年热门景点', buddhaIds: ['b013', 'b014'],
    ...hotspot(0.50, 0.14, 0.40, 0.09),
    emoji: '🗼', color: '#D4AF37', buildingStyle: 'tower'
  },
  {
    id: 't021', name: '延绥阁', shortName: '延绥阁',
    attribute: '万福阁西侧飞廊连通阁楼', buildTag: '清代敕建',
    intro: '万福阁配套连体阁楼，特色开莲现佛开合造像展陈，与东侧永康阁镜像对称。',
    visitTips: '附属展陈阁楼，请沿指定路线参观。',
    noPhoto: false, crowdTip: '人流较少', buddhaIds: [],
    ...hotspot(0.14, 0.13, 0.16, 0.05),
    emoji: '🎐', color: '#E6C26E', buildingStyle: 'side'
  },
  {
    id: 't020', name: '永康阁', shortName: '永康阁',
    attribute: '万福阁东侧飞廊连通阁楼', buildTag: '清代敕建',
    intro: '万福阁配套连体阁楼，陈列大型转轮藏佛龛及诸天配套小型佛像。',
    visitTips: '飞廊连通建筑，请注意台阶安全。',
    noPhoto: false, crowdTip: '人流较少', buddhaIds: [],
    ...hotspot(0.86, 0.13, 0.16, 0.05),
    emoji: '🎐', color: '#E6C26E', buildingStyle: 'side'
  },
  {
    id: 't006', name: '绥成殿', shortName: '绥成殿',
    attribute: '中轴线最北端收尾主殿', buildTag: '乾隆御题匾额',
    intro: '全宫最北侧殿堂，供奉大白伞盖佛母、白度母、绿度母及宗喀巴祖师舍利塔。',
    visitTips: '中路最后一殿，参观完可在此休息片刻。',
    noPhoto: false, crowdTip: '人流相对较少', buddhaIds: ['b015', 'b016', 'b017'],
    ...hotspot(0.50, 0.05, 0.42, 0.06),
    emoji: '🎐', color: '#FFB6C1', buildingStyle: 'pavilion'
  },
  {
    id: 't023', name: '雅曼达嘎楼', shortName: '雅曼达嘎楼',
    attribute: '园区西北侧独立护法楼宇', buildTag: '清代敕建',
    intro: '供奉雅曼达嘎（大威德金刚）、关圣帝君、降阎魔护法造像，融合汉藏护法礼制。',
    visitTips: '园区西北角建筑，按动线到达参观。',
    noPhoto: false, crowdTip: '人流较少', buddhaIds: ['b020'],
    ...hotspot(0.12, 0.04, 0.16, 0.05),
    emoji: '🔱', color: '#6B5B4F', buildingStyle: 'tower'
  },
  {
    id: 't022', name: '昭佛楼', shortName: '昭佛楼',
    attribute: '园区东北侧独立祈福阁楼', buildTag: '清代敕建',
    intro: '乾隆为孝圣宪皇后专项修建的皇家祈福阁楼，供奉释迦牟尼站像及八宝胁侍菩萨。',
    visitTips: '东北角独立阁楼，风格雅致，请安静参观。',
    noPhoto: false, crowdTip: '人流较少', buddhaIds: ['b005'],
    ...hotspot(0.88, 0.04, 0.16, 0.05),
    emoji: '🏯', color: '#D85A4A', buildingStyle: 'tower'
  }
];

export const mapFacilities = [
  { id: 'f001', type: 'toilet', name: '卫生间', mapX: 0.02, mapY: 0.55, label: '卫', color: '#4A90D9' },
  { id: 'f002', type: 'toilet', name: '卫生间', mapX: 0.90, mapY: 0.50, label: '卫', color: '#4A90D9' },
  { id: 'f003', type: 'entrance', name: '正门入口', mapX: 0.42, mapY: 0.92, label: '入', color: '#7CB342' },
  { id: 'f004', type: 'exit', name: '侧门出口', mapX: 0.92, mapY: 0.70, label: '出', color: '#FF9800' },
  { id: 'f005', type: 'rest', name: '休息区', mapX: 0.56, mapY: 0.60, label: '休', color: '#8BC34A' },
  { id: 'f006', type: 'service', name: '游客服务中心', mapX: 0.42, mapY: 0.86, label: '服', color: '#2196F3' },
  { id: 'f007', type: 'nophoto', name: '禁拍区域', mapX: 0.27, mapY: 0.49, label: '禁', color: '#F44336' },
  { id: 'f008', type: 'nophoto', name: '禁拍区域', mapX: 0.30, mapY: 0.10, label: '禁', color: '#F44336' }
];

export function getTempleById(id: string): Temple | undefined {
  return temples.find(t => t.id === id);
}

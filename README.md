# 云游雍和 - 雍和宫卡通动感导览小程序

雍和宫官方卡通导览工具，提供景区内部手绘交互式地图、殿堂建筑介绍、佛教文化科普。仅做景区导航与传统文化科普，不涉及封建迷信、宗教传教、运势测算、开光祈福服务。

## 功能页面

| 页面 | 路径 | 功能 |
|------|------|------|
| 启动欢迎页 | pages/welcome | 山门动画、导览入口、小贴士轮播 |
| 卡通导览地图 | pages/map | Canvas2D 分层地图、GPS定位、路线导航 |
| 佛像科普详情 | pages/buddha-detail | 佛像信息、收藏、同殿切换、海报 |
| 智能游览路线 | pages/routes | 三套预设路线一键导航 |
| 诸佛速查检索 | pages/search | 模糊搜索、分类筛选 |
| 打卡海报生成 | pages/poster | 5套模板、自定义文案、保存分享 |
| 个人中心 | pages/profile | 收藏、浏览记录、离线缓存、设置 |

## 地图资源

- 卡通平面图：`assets/images/yonghe-temple-map.png`（1024×1536，RFC 3.4 Q版2D俯瞰）
- 布局参考：`assets/images/map.jpg`（官方导览图）
- 重新生成：`python3 scripts/generate_map.py`
- 覆盖 RFC 全量 24 处殿宇热区，坐标与生成脚本 1:1 绑定

1. 使用微信开发者工具打开本项目
2. AppID 已配置：`wx9a23f2f105bebb81`
3. 基础库版本：3.16.2

## 技术栈

- 微信原生小程序（TypeScript + WXSS）
- Canvas2D 地图渲染
- 本地 Storage 数据持久化
- CSS Keyframes 轻量动效

## 合规说明

全站屏蔽迷信话术，仅使用文化科普标准用语。详见 RFC 文档第四节。

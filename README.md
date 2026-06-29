# 📰 WordMag 单词杂志社

> 结构不同于市面上任何背单词App —— 每一个单词本 = 一个纸质杂志箱，每日学习 = 阅读今日特刊。

[![React](https://img.shields.io/badge/React-18-blue)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8-purple)](https://vitejs.dev/)
[![PWA](https://img.shields.io/badge/PWA-ready-green)](https://web.dev/progressive-web-apps/)
[![License](https://img.shields.io/badge/license-MIT-orange)](LICENSE)

<p align="center">
  <img src="public/icons/icon-192.png" alt="WordMag App Icon" width="120" />
</p>

---

## ✨ 核心设计理念

| 隐喻 | 对应 |
|------|------|
| 📦 杂志箱 | 每一个单词本 |
| 📰 报纸 | 每日学习内容 |
| 🖨️ 印刷厂 | 数据统计与进度 |
| 📊 印迹档案 | 学习数据可视化 |
| ✂️ 折角标记 | 待复习提醒 |

**不做卡片，做报纸** —— 将背单词从"工具感"升级为"内容消费感"。

---

## 🎨 预览

<p align="center">
  <img src="https://img.shields.io/badge/风格-极简杂志风-f5e6c8?style=for-the-badge&labelColor=1a1a1a" />
  <img src="https://img.shields.io/badge/配色-黑灰主调%20%2B%20报纸黄%20%2B%20墨绿-2d5a3f?style=for-the-badge&labelColor=1a1a1a" />
</p>

| Tab | 功能 |
|-----|------|
| 📰 **今日** | 每日任务卡片 + 头版封面单词 + 快讯速览词云 + 昨日回响复习区 |
| 📦 **报箱** | 牛皮纸色3D纸箱网格 + 分类筛选 + 竖排标签 + 今日热印标记 |
| 📄 **报纸阅读器** | 翻页动画 + 三档评价 + A-Z索引 + 折角标记 + 三种阅读模式 |
| 📊 **印迹** | 印刷总览卡 + 墨点热力图 + 记忆持久度墨迹图 + 每日快报 |
| 👤 **印刷厂** | AI头像身份卡 + 纸箱工坊 + 学习模式切换 + 数据备份导入导出 |

---

## 🚀 快速开始

```bash
# 克隆仓库
git clone https://github.com/SZCCD/Word-Printing-Factory-app.git
cd Word-Printing-Factory-app

# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build
```

浏览器访问 http://localhost:5173/

### 安装为手机App（PWA）

1. 用手机浏览器访问开发服务器地址
2. Chrome/Safari 菜单中选择"添加到主屏幕"
3. 即可像原生App一样使用

---

## 📱 构建 Android APK

```bash
# 一键构建（自动检测环境并安装必要工具）
npm run apk

# 或手动执行
build-apk.bat
```

**前置要求：**
- JDK 21+
- 网络连通（脚本会自动下载 Android SDK 和 Gradle）

APK 输出位置：`android/app/build/outputs/apk/debug/app-debug.apk`

---

## 🧱 技术栈

| 层面 | 技术 |
|------|------|
| 框架 | React 18 + TypeScript |
| 构建 | Vite 8 |
| 样式 | Tailwind CSS 3 |
| 路由 | React Router 6 |
| 状态管理 | Zustand |
| 数据存储 | IndexedDB (Dexie.js) |
| 动画 | Framer Motion |
| 图标 | Lucide React |
| PWA | vite-plugin-pwa |
| Android | Capacitor |

---

## 📂 项目结构

```
src/
├── types/              # TypeScript 类型定义
├── db/                 # IndexedDB 数据库 + 种子数据
├── stores/             # Zustand 状态管理
│   ├── useBoxStore.ts      # 纸箱/词库管理
│   ├── useLearningStore.ts # 学习流程 & 艾宾浩斯算法
│   └── useUserStore.ts     # 用户配置 & 设置
├── components/
│   ├── layout/         # 底部导航、页面容器
│   ├── boxes/          # 纸箱卡片、网格、搜索、分类
│   ├── today/          # 日期头、任务卡、头版单词、快讯、昨日回响
│   ├── newspaper/      # 报纸页面、翻页控件、折角标记、索引侧栏
│   ├── archive/        # 总览卡、墨点日历、记忆持久度图、日报
│   └── profile/        # 身份卡、纸箱工坊、设置面板、数据管理
└── pages/              # 5个主页面 + 报纸阅读器 + 单词详情
```

---

## 🧠 艾宾浩斯复习算法

学习后按遗忘曲线自动规划复习时间点：

| 复习轮次 | 间隔 |
|----------|------|
| 第1次 | 1天后 |
| 第2次 | 3天后 |
| 第3次 | 7天后 |
| 第4次 | 14天后 |
| 第5次 | 30天后 |

根据用户评价（不认识/模糊/认识）动态调整间隔，已掌握单词自动归档。

---

## 📖 三种阅读模式

| 模式 | 报纸内容 | 适用场景 |
|------|----------|----------|
| 🧠 **深度阅读** | 配图 + 释义 + 完整例句 + 词根拆解 + 派生联想 | 扎实学习 |
| ⚡ **极速刷词** | 仅单词 + 释义 + 一句话例句 | 考前突击 |
| 🌅 **晨间简报** | 纯文字排版，仿新闻纸底色 | 早晨速览 |

---

## 💾 数据备份

印刷厂 Tab → 存档管理：

- **导出完整备份** — 下载 JSON 文件，包含所有数据
- **导入备份恢复** — 选择备份文件，一键恢复
- **导出单词表** — 导出 TXT 文件，可用 Excel 打开

---

## 🗺️ 路线图

- [x] 核心学习流程 & 报纸阅读器
- [x] 词库管理 & 自定义纸箱
- [x] 艾宾浩斯复习算法
- [x] 数据统计可视化
- [x] 备份导入导出
- [x] PWA 移动端安装
- [x] Android APK 构建
- [ ] AI 智能复习规划
- [ ] 多样化训练题型（听音辨义、拼写）
- [ ] 词汇量测试
- [ ] 云端同步
- [ ] iOS IPA 构建
- [ ] 社交功能（组队、PK）

---

## 📄 License

MIT

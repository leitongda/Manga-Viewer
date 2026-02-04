# 📚 漫画展示项目 - Manga Viewer

一个功能完善的本地漫画阅读器，基于 Next.js 15 构建，支持 SSR（服务器端渲染）和 SSG（静态生成）。专为本地磁盘漫画资源管理和阅读而设计，提供流畅的阅读体验和强大的管理功能。

## ✨ 已实现的功能特性

### 🌟 核心功能

#### 1. 漫画管理系统
- 📚 **多漫画系列管理** - 支持同时管理多个漫画系列
- 📖 **章节式组织** - 按章节管理漫画内容，清晰有序
- 💾 **本地磁盘存储** - 直接读取本地文件夹中的漫画资源
- 🎆 **自动扫描** - 自动扫描 public/manga 目录下的所有漫画
- 🖼️ **自动封面** - 使用第一章第一页作为漫画封面
- 🏷️ **元数据支持** - 通过 metadata.json 支持丰富的漫画信息

#### 2. 分类与筛选系统
- 🏷️ **9大分类** - 动作、恋爱、科幻、奇幻、搞笑、悬疑、日常、运动、历史
- 🔍 **实时搜索** - 支持标题、描述、标签的实时搜索
- 📊 **多种排序** - 按标题、更新时间、章节数、页数排序
- 🎯 **快速筛选** - 一键切换分类，立即显示结果
- 📈 **统计信息** - 实时显示各分类漫画数量

#### 3. 漫画阅读器
- 📖 **单页/双页模式** - 支持单页和双页阅读模式切换
- ⌨️ **键盘快捷键** - 方向键和空格键翻页
- 🔄 **章节连续阅读** - 自动跳转到下一章/上一章
- 📄 **页码导航** - 快速跳转到指定页码
- 🌌 **全屏阅读** - 沉浸式阅读体验
- 🔍 **图片缩放** - 自适应屏幕大小

### 🎨 界面设计

#### 1. 响应式布局
- 📱 **移动端优化** - 单行紧凑导航栏，最大化内容展示
- 🖥️ **桌面端适配** - 宽屏五列卡片布局
- 📱 **平板适配** - 自适应三到四列布局
- 🌐 **浏览器兼容** - 支持所有现代浏览器

#### 2. 导航栏设计
- 🔝 **单行导航** - 移动端: Logo + 分类滚动 + 搜索 + 菜单
- 🌟 **固定导航** - 滚动时导航栏保持置顶
- 🎯 **分类滚动条** - 水平滚动支持多分类
- 🔍 **弹出搜索框** - 移动端点击展开
- 📋 **网格排序菜单** - 移动端优化的排序选项

#### 3. 视觉效果
- 🌙 **暗色模式** - 支持浅色/深色主题切换
- 🎨 **分类色彩** - 每个分类拥有独特的配色方案
- ✨ **动画效果** - 平滑的过渡动画
- 🖼️ **卡片阴影** - 精美的卡片悬停效果
- 🎭 **渐变背景** - SVG 示例图片的渐变背景

### 🔧 技术特性

#### 1. 性能优化
- ⚡ **Turbopack** - 使用最新的构建工具
- 🖼️ **图片优化** - Next.js Image 组件自动优化
- 🚀 **SSR/SSG 双模式** - 灵活选择渲染方式
- 📦 **懒加载** - 图片按需加载
- 🎯 **缓存策略** - 智能缓存机制

#### 2. 开发体验
- 📦 **TypeScript** - 完整类型支持
- 🎨 **Tailwind CSS** - 原子化 CSS 框架
- 🔄 **热更新** - 开发时实时预览
- 🧑‍💻 **代码规范** - 统一的代码风格

### 📊 数据管理

#### 元数据系统
每部漫画支持以下元数据：
```json
{
  "title": "漫画标题",
  "description": "详细描述",
  "category": "分类",
  "tags": ["标签1", "标签2"],
  "author": "作者",
  "status": "连载中/已完结",
  "rating": "5.0"
}
```

## 🚀 快速开始

### 1. 克隆项目
```bash
git clone <repository-url>
cd manga-viewer
```

### 2. 安装依赖
```bash
npm install
```

### 3. 生成示例数据（可选）
```bash
# 生成基本示例数据
node scripts/create-placeholder-images.js

# 生成大量示例数据（59部漫画）
node scripts/generate-massive-data.js
```

### 4. 启动开发服务器
```bash
# 使用启动脚本（推荐）
./start.sh

# 或者直接运行
npm run dev
```

### 5. 访问应用
打开浏览器访问: http://localhost:3000

## 📁 项目结构

```
manga-viewer/
├── src/app/                    # Next.js App Router
│   ├── components/            # React 组件
│   │   ├── Header.tsx         # 顶部导航栏组件
│   │   ├── MangaLibrary.tsx   # 漫画库主容器
│   │   ├── MangaList.tsx      # 漫画列表组件
│   │   ├── MangaCard.tsx      # 漫画卡片组件
│   │   └── MangaViewer.tsx    # 漫画阅读器组件
│   ├── lib/                   # 工具函数
│   │   └── manga-utils.ts     # 漫画数据处理工具
│   ├── manga/                 # 漫画页面路由
│   │   ├── [seriesId]/        # 系列详情页
│   │   │   ├── page.tsx      
│   │   │   └── [chapterId]/  # 章节阅读页
│   │   │       └── page.tsx
│   ├── globals.css            # 全局样式
│   ├── layout.tsx             # 根布局
│   └── page.tsx               # 首页
├── public/                     # 静态资源
│   └── manga/                 # 📂 漫画资源目录
│       ├── [series-name]/     # 漫画系列文件夹
│       │   ├── metadata.json  # 元数据文件
│       │   ├── chapter1/      # 章节文件夹
│       │   │   ├── 001.jpg    # 漫画页面
│       │   │   ├── 002.jpg
│       │   │   └── ...
│       │   └── chapter2/
│       └── README.md          # 漫画目录说明
├── scripts/                    # 工具脚本
│   ├── create-placeholder-images.js  # 生成基本示例
│   ├── create-more-samples.js        # 生成更多示例
│   └── generate-massive-data.js      # 生成大量数据
├── package.json                # 项目依赖
├── next.config.ts              # Next.js 配置
├── tailwind.config.js          # Tailwind CSS 配置
├── tsconfig.json               # TypeScript 配置
├── README.md                   # 项目说明
├── FEATURES.md                 # 功能特性详细说明
└── start.sh                    # 启动脚本
```

## 📝 漫画管理

### 添加新漫画

#### 方法 1：手动添加
1. 在 `public/manga/` 目录下创建漫画系列文件夹
2. 在系列文件夹中创建章节文件夹（如 `chapter1`, `chapter2`）
3. 将漫画图片按顺序命名（001.jpg, 002.jpg...）放入章节文件夹
4. （可选）创建 metadata.json 文件添加元数据

#### 方法 2：使用示例脚本
```bash
# 基本示例（4部漫画）
node scripts/create-placeholder-images.js

# 更多示例（10部漫画）
node scripts/create-more-samples.js

# 大量示例（59部漫画）
node scripts/generate-massive-data.js
```

### 目录结构示例
```
public/manga/
└── my-manga/                # 漫画系列文件夹
    ├── metadata.json        # 元数据文件（可选）
    ├── chapter1/            # 第1章
    │   ├── 001.jpg         # 第1页
    │   ├── 002.jpg         # 第2页
    │   └── 003.jpg         # 第3页
    └── chapter2/            # 第2章
        ├── 001.jpg
        └── 002.jpg
```

### 元数据示例 (metadata.json)
```json
{
  "title": "我的漫画",
  "description": "这是一部精彩的漫画作品",
  "category": "奇幻",
  "tags": ["冒险", "魔法", "友情"],
  "author": "作者名",
  "status": "连载中",
  "rating": "4.5"
}
```

## 🎮 使用指南

### 🔍 搜索与筛选
- **分类切换**: 点击顶部分类标签快速筛选
- **实时搜索**: 输入关键词立即搜索
- **排序方式**: 选择标题、更新时间、章节数或页数排序

### 📖 阅读器操作

#### 键盘快捷键
- **←** 上一页
- **→** 下一页  
- **空格** 下一页
- **ESC** 返回系列页

#### 阅读模式
- **单页模式**: 适合移动设备
- **双页模式**: 适合平板和桌面

#### 导航功能
- **页码选择**: 下拉菜单快速跳转
- **章节切换**: 一键切换上下章
- **进度显示**: 实时显示当前页码

### 📱 移动端特性
- **单行导航**: 所有控件紧凑排列
- **滚动分类**: 水平滚动选择分类
- **弹出搜索**: 点击图标展开搜索框
- **网格排序**: 优化的排序选项布局

### 🎨 支持的图片格式
- JPG/JPEG
- PNG
- GIF
- WebP
- SVG

## 📜 部署方式

### 选项 1：SSR 模式（动态服务器）
适用于需要实时更新内容的场景

```bash
# 构建项目
npm run build

# 启动生产服务器
npm start

# 默认运行在 http://localhost:3000
```

### 选项 2：SSG 模式（静态站点）
适用于内容固定，不经常更新的场景

```bash
# 修改 next.config.ts
# 将 output: 'standalone' 改为 output: 'export'

# 构建静态文件
npm run build

# 静态文件在 out 目录
# 可部署到任何静态托管服务
```

### 选项 3：Docker 部署
```dockerfile
# Dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## 🎆 最新功能更新

### 🌐 路由系统
- **分类路由**: `/category/[分类名]` - 每个分类有独立页面
- **搜索路由**: `/search?q=[关键词]` - 专门的搜索页面
- **漫画详情**: `/manga/[系列ID]` - 丰富的详情页
- **章节阅读**: `/manga/[系列ID]/[章节ID]` - 阅读器页面

### 💬 评论系统
- **评分功能**: 5星评分系统
- **评论列表**: 支持发表、查看、点赞
- **评分统计**: 显示平均分和分布图
- **本地存储**: 使用 localStorage 保存评论

### 📊 丰富的详情页
- **统计信息**: 章节数、总页数、更新时间、评分
- **标签系统**: 点击标签可直接搜索
- **分类导航**: 点击分类查看同类漫画
- **快速操作**: 收藏、订阅、开始阅读

## 🔧 开发命令

```bash
# 开发模式
npm run dev

# 构建生产版本
npm run build

# 启动生产服务器
npm start

# 生成示例数据
node scripts/generate-massive-data.js  # 59部漫画
node scripts/create-more-samples.js    # 10部漫画
node scripts/create-placeholder-images.js  # 4部漫画
```

## 💡 技术栈

- **框架**: [Next.js 15](https://nextjs.org/)
- **语言**: [TypeScript](https://www.typescriptlang.org/)
- **样式**: [Tailwind CSS](https://tailwindcss.com/)
- **图片优化**: Next.js Image + Sharp
- **路由**: Next.js App Router

## 📦 注意事项

1. **文件命名**: 漫画图片文件建议使用数字序号命名（001, 002, 003...）
2. **文件夹名称**: 避免使用中文和特殊字符，建议使用英文或拼音
3. **图片大小**: 建议图片宽度在 800-1500px 之间以获得最佳显示效果
4. **第一张图片**: 每个系列第一章的第一张图片将作为封面显示

## 📄 许可证

MIT

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

---

*使用 Next.js 和 TypeScript 构建 ❤️*

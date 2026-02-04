const fs = require('fs');
const path = require('path');

// 漫画数据模板
const mangaTemplates = [
  // 热血动作类
  { category: '动作', tags: ['热血', '战斗', '冒险'], prefix: 'action' },
  { category: '动作', tags: ['武术', '格斗', '竞技'], prefix: 'martial' },
  { category: '动作', tags: ['超能力', '异能', '战斗'], prefix: 'power' },
  
  // 恋爱类
  { category: '恋爱', tags: ['校园', '青春', '纯爱'], prefix: 'romance' },
  { category: '恋爱', tags: ['都市', '职场', '成人向'], prefix: 'urban-love' },
  { category: '恋爱', tags: ['后宫', '喜剧', '日常'], prefix: 'harem' },
  
  // 科幻类
  { category: '科幻', tags: ['机甲', '未来', '战争'], prefix: 'mecha' },
  { category: '科幻', tags: ['太空', '探索', '外星人'], prefix: 'space' },
  { category: '科幻', tags: ['赛博朋克', 'AI', '虚拟现实'], prefix: 'cyber' },
  
  // 奇幻类
  { category: '奇幻', tags: ['魔法', '冒险', '异世界'], prefix: 'fantasy' },
  { category: '奇幻', tags: ['转生', '穿越', 'RPG'], prefix: 'isekai' },
  { category: '奇幻', tags: ['魔王', '勇者', '冒险'], prefix: 'adventure' },
  
  // 搞笑类
  { category: '搞笑', tags: ['日常', '吐槽', '无厘头'], prefix: 'comedy' },
  { category: '搞笑', tags: ['校园', '青春', '恶搞'], prefix: 'school-fun' },
  
  // 悬疑类
  { category: '悬疑', tags: ['推理', '犯罪', '侦探'], prefix: 'mystery' },
  { category: '悬疑', tags: ['惊悚', '心理', '黑暗'], prefix: 'thriller' },
  
  // 日常类
  { category: '日常', tags: ['治愈', '温馨', '生活'], prefix: 'slice-life' },
  { category: '日常', tags: ['美食', '料理', '职人'], prefix: 'food' },
  { category: '日常', tags: ['音乐', '艺术', '青春'], prefix: 'art' },
  
  // 运动类
  { category: '运动', tags: ['竞技', '热血', '团队'], prefix: 'sports' },
  { category: '运动', tags: ['篮球', '足球', '棒球'], prefix: 'ball' },
  
  // 历史类
  { category: '历史', tags: ['战国', '三国', '古代'], prefix: 'history' },
  { category: '历史', tags: ['武士', '忍者', '日本'], prefix: 'samurai' },
];

// 生成随机漫画标题
const titleWords = {
  '动作': ['龙', '拳', '战', '斗', '王', '神', '霸', '极', '爆', '烈'],
  '恋爱': ['恋', '爱', '心', '情', '花', '樱', '甜', '蜜', '约', '吻'],
  '科幻': ['星', '宇', '机', '未', '光', '核', '钢', '铁', '零', '号'],
  '奇幻': ['魔', '灵', '界', '幻', '龙', '精', '圣', '暗', '光', '影'],
  '搞笑': ['笑', '乐', '逗', '趣', '爆', '欢', '囧', '萌', '呆', '傻'],
  '悬疑': ['谜', '影', '暗', '夜', '迷', '案', '罪', '密', '鬼', '诡'],
  '日常': ['日', '常', '生', '活', '家', '町', '店', '社', '园', '屋'],
  '运动': ['球', '赛', '冠', '军', '队', '风', '速', '力', '胜', '战'],
  '历史': ['史', '国', '传', '记', '志', '战', '将', '军', '侯', '王']
};

function generateTitle(category) {
  const words = titleWords[category] || titleWords['日常'];
  const word1 = words[Math.floor(Math.random() * words.length)];
  const word2 = words[Math.floor(Math.random() * words.length)];
  const suffixes = ['物语', '传说', '日记', '战记', '奇谈', '志', '记', '篇'];
  const suffix = suffixes[Math.floor(Math.random() * suffixes.length)];
  return `${word1}${word2}${suffix}`;
}

// 创建彩色SVG
function createColorfulSVG(title, category, chapter, page, width = 800, height = 1200) {
  const colors = {
    '动作': { bg: '#fee2e2', border: '#dc2626', text: '#7f1d1d', accent: '#ef4444' },
    '恋爱': { bg: '#fce7f3', border: '#ec4899', text: '#831843', accent: '#f472b6' },
    '科幻': { bg: '#dbeafe', border: '#3b82f6', text: '#1e3a8a', accent: '#60a5fa' },
    '奇幻': { bg: '#e9d5ff', border: '#a855f7', text: '#581c87', accent: '#c084fc' },
    '搞笑': { bg: '#fef3c7', border: '#f59e0b', text: '#78350f', accent: '#fbbf24' },
    '悬疑': { bg: '#e5e7eb', border: '#4b5563', text: '#111827', accent: '#6b7280' },
    '日常': { bg: '#dcfce7', border: '#22c55e', text: '#14532d', accent: '#4ade80' },
    '运动': { bg: '#fed7aa', border: '#ea580c', text: '#7c2d12', accent: '#fb923c' },
    '历史': { bg: '#fef2f2', border: '#991b1b', text: '#450a0a', accent: '#b91c1c' },
    'default': { bg: '#f3f4f6', border: '#6b7280', text: '#1f2937', accent: '#9ca3af' }
  };
  
  const theme = colors[category] || colors.default;
  
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
  <!-- 背景渐变 -->
  <defs>
    <linearGradient id="bgGradient" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:${theme.bg};stop-opacity:1" />
      <stop offset="100%" style="stop-color:${theme.accent};stop-opacity:0.3" />
    </linearGradient>
  </defs>
  <rect width="${width}" height="${height}" fill="url(#bgGradient)"/>
  
  <!-- 边框 -->
  <rect x="20" y="20" width="${width-40}" height="${height-40}" fill="none" stroke="${theme.border}" stroke-width="4" rx="15"/>
  
  <!-- 顶部装饰条 -->
  <rect x="20" y="20" width="${width-40}" height="100" fill="${theme.border}" opacity="0.1" rx="15"/>
  
  <!-- 分类标签 -->
  <rect x="50" y="50" width="150" height="50" fill="${theme.border}" rx="25"/>
  <text x="125" y="80" font-family="Arial, sans-serif" font-size="20" text-anchor="middle" fill="white" font-weight="bold">
    ${category}
  </text>
  
  <!-- 标题 -->
  <text x="${width/2}" y="${height/2 - 100}" font-family="Arial, sans-serif" font-size="56" text-anchor="middle" fill="${theme.text}" font-weight="bold">
    ${title}
  </text>
  
  <!-- 章节信息 -->
  <text x="${width/2}" y="${height/2}" font-family="Arial, sans-serif" font-size="36" text-anchor="middle" fill="${theme.text}">
    第 ${chapter} 章
  </text>
  
  <!-- 页码 -->
  <text x="${width/2}" y="${height/2 + 60}" font-family="Arial, sans-serif" font-size="28" text-anchor="middle" fill="${theme.accent}">
    第 ${page} 页
  </text>
  
  <!-- 底部装饰 -->
  <circle cx="100" cy="${height - 100}" r="50" fill="${theme.accent}" opacity="0.2"/>
  <circle cx="${width - 100}" cy="${height - 100}" r="30" fill="${theme.border}" opacity="0.3"/>
  <rect x="50" y="${height - 80}" width="${width - 100}" height="2" fill="${theme.border}" opacity="0.2"/>
  
  <!-- 装饰图案 -->
  <g opacity="0.1">
    <circle cx="${width - 150}" cy="150" r="80" fill="${theme.border}"/>
    <rect x="60" y="${height/2 + 150}" width="100" height="100" fill="${theme.accent}" transform="rotate(45 110 ${height/2 + 200})"/>
  </g>
</svg>`;
}

// 主函数
function generateMassiveMangaData() {
  const mangaDir = path.join(__dirname, '..', 'public', 'manga');
  let mangaCount = 0;
  
  console.log('🚀 开始生成大量漫画数据...\n');
  
  mangaTemplates.forEach((template, index) => {
    // 每个模板生成2-3部漫画
    const numManga = Math.floor(Math.random() * 2) + 2;
    
    for (let i = 1; i <= numManga; i++) {
      mangaCount++;
      const mangaId = `${template.prefix}-${i}`;
      const mangaTitle = generateTitle(template.category);
      const seriesPath = path.join(mangaDir, mangaId);
      
      // 创建漫画目录
      fs.mkdirSync(seriesPath, { recursive: true });
      
      // 创建元数据
      const metadata = {
        title: mangaTitle,
        description: `${mangaTitle} - 一部精彩的${template.category}漫画作品`,
        category: template.category,
        tags: [...template.tags, `系列${i}`],
        author: `作者${index + 1}`,
        status: Math.random() > 0.5 ? '连载中' : '已完结',
        rating: (Math.random() * 2 + 3).toFixed(1) // 3.0-5.0的评分
      };
      
      fs.writeFileSync(
        path.join(seriesPath, 'metadata.json'),
        JSON.stringify(metadata, null, 2)
      );
      
      // 生成章节（1-5章）
      const numChapters = Math.floor(Math.random() * 4) + 2;
      
      for (let chapter = 1; chapter <= numChapters; chapter++) {
        const chapterDir = path.join(seriesPath, `chapter${chapter}`);
        fs.mkdirSync(chapterDir, { recursive: true });
        
        // 每章生成2-5页
        const numPages = Math.floor(Math.random() * 3) + 2;
        
        for (let page = 1; page <= numPages; page++) {
          const pageNumber = String(page).padStart(3, '0');
          const svgContent = createColorfulSVG(
            mangaTitle,
            template.category,
            chapter,
            page,
            800,
            1200
          );
          
          fs.writeFileSync(
            path.join(chapterDir, `${pageNumber}.svg`),
            svgContent
          );
        }
      }
      
      console.log(`✅ 生成: ${mangaTitle} (${mangaId}) - ${template.category} - ${numChapters}章`);
    }
  });
  
  console.log(`\n🎉 生成完成！共创建 ${mangaCount} 部漫画`);
  
  // 统计各分类数量
  const categoryCount = {};
  mangaTemplates.forEach(template => {
    if (!categoryCount[template.category]) {
      categoryCount[template.category] = 0;
    }
    categoryCount[template.category] += Math.floor(Math.random() * 2) + 2;
  });
  
  console.log('\n📊 分类统计:');
  Object.entries(categoryCount).forEach(([category, count]) => {
    console.log(`  ${category}: ${count} 部`);
  });
}

// 执行生成
generateMassiveMangaData();

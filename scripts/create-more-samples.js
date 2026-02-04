const fs = require('fs');
const path = require('path');

// 更多示例漫画数据
const moreSamples = [
  {
    series: 'action-manga',
    metadata: {
      title: '格斗传说',
      description: '一个关于格斗家成长的热血故事',
      category: '动作',
      tags: ['格斗', '热血', '竞技', '友情']
    },
    chapters: [
      { id: 'chapter1', pages: 3 },
      { id: 'chapter2', pages: 2 }
    ]
  },
  {
    series: 'romance-story',
    metadata: {
      title: '樱花之恋',
      description: '青春校园的甜蜜恋爱物语',
      category: '恋爱',
      tags: ['校园', '青春', '纯爱']
    },
    chapters: [
      { id: 'chapter1', pages: 4 }
    ]
  },
  {
    series: 'sci-fi-adventure',
    metadata: {
      title: '星际远征',
      description: '探索宇宙深处的科幻冒险',
      category: '科幻',
      tags: ['太空', '冒险', '未来', '科技']
    },
    chapters: [
      { id: 'chapter1', pages: 3 },
      { id: 'chapter2', pages: 3 },
      { id: 'chapter3', pages: 2 }
    ]
  },
  {
    series: 'comedy-daily',
    metadata: {
      title: '爆笑日常',
      description: '让人捧腹大笑的日常生活趣事',
      category: '搞笑',
      tags: ['喜剧', '日常', '轻松']
    },
    chapters: [
      { id: 'chapter1', pages: 2 }
    ]
  }
];

// 创建SVG占位图
function createColorfulSVG(text, category, pageNum, width = 800, height = 1200) {
  // 根据分类设置不同的颜色主题
  const colors = {
    '动作': { bg: '#fee2e2', border: '#dc2626', text: '#7f1d1d' },
    '恋爱': { bg: '#fce7f3', border: '#ec4899', text: '#831843' },
    '科幻': { bg: '#dbeafe', border: '#3b82f6', text: '#1e3a8a' },
    '搞笑': { bg: '#fef3c7', border: '#f59e0b', text: '#78350f' },
    '冒险': { bg: '#d1fae5', border: '#10b981', text: '#064e3b' },
    '日常': { bg: '#e0e7ff', border: '#6366f1', text: '#312e81' },
    'default': { bg: '#f3f4f6', border: '#6b7280', text: '#1f2937' }
  };
  
  const theme = colors[category] || colors.default;
  
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
  <rect width="${width}" height="${height}" fill="${theme.bg}"/>
  <rect x="20" y="20" width="${width-40}" height="${height-40}" fill="none" stroke="${theme.border}" stroke-width="4" rx="10"/>
  
  <!-- 分类标签 -->
  <rect x="40" y="40" width="120" height="40" fill="${theme.border}" rx="20"/>
  <text x="100" y="65" font-family="Arial, sans-serif" font-size="18" text-anchor="middle" fill="white" font-weight="bold">
    ${category}
  </text>
  
  <!-- 标题 -->
  <text x="${width/2}" y="${height/2 - 60}" font-family="Arial, sans-serif" font-size="48" text-anchor="middle" fill="${theme.text}" font-weight="bold">
    ${text}
  </text>
  
  <!-- 页码 -->
  <text x="${width/2}" y="${height/2 + 20}" font-family="Arial, sans-serif" font-size="32" text-anchor="middle" fill="${theme.text}">
    第 ${pageNum} 页
  </text>
  
  <!-- 装饰元素 -->
  <circle cx="60" cy="${height - 60}" r="30" fill="${theme.border}" opacity="0.3"/>
  <circle cx="${width - 60}" cy="100" r="40" fill="${theme.border}" opacity="0.2"/>
</svg>`;
}

// 确保目录存在
const mangaDir = path.join(__dirname, '..', 'public', 'manga');

moreSamples.forEach(manga => {
  const seriesPath = path.join(mangaDir, manga.series);
  
  // 创建元数据文件
  const metadataPath = path.join(seriesPath, 'metadata.json');
  fs.mkdirSync(seriesPath, { recursive: true });
  fs.writeFileSync(metadataPath, JSON.stringify(manga.metadata, null, 2));
  console.log(`创建元数据: ${metadataPath}`);
  
  // 创建章节和页面
  manga.chapters.forEach(chapter => {
    const chapterDir = path.join(seriesPath, chapter.id);
    fs.mkdirSync(chapterDir, { recursive: true });
    
    for (let i = 1; i <= chapter.pages; i++) {
      const pageNumber = String(i).padStart(3, '0');
      const fileName = `${pageNumber}.svg`;
      const filePath = path.join(chapterDir, fileName);
      
      const svgContent = createColorfulSVG(
        manga.metadata.title,
        manga.metadata.category,
        i,
        800,
        1200
      );
      
      fs.writeFileSync(filePath, svgContent);
      console.log(`生成: ${filePath}`);
    }
  });
});

console.log('\n✨ 更多示例漫画生成完成！');
console.log('现在你有以下分类的漫画：');
const allCategories = [...new Set(moreSamples.map(m => m.metadata.category))];
allCategories.forEach(cat => console.log(`  - ${cat}`));

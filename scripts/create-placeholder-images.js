const fs = require('fs');
const path = require('path');

// 简单的SVG占位图
function createPlaceholderSVG(text, width = 800, height = 1200) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
  <rect width="${width}" height="${height}" fill="#f0f0f0"/>
  <rect x="10" y="10" width="${width-20}" height="${height-20}" fill="none" stroke="#333" stroke-width="2"/>
  <text x="${width/2}" y="${height/2}" font-family="Arial, sans-serif" font-size="48" text-anchor="middle" fill="#333">
    ${text}
  </text>
</svg>`;
}

// 生成示例数据
const sampleData = [
  {
    series: 'sample-manga-1',
    title: '示例漫画 1',
    chapters: [
      { id: 'chapter1', pages: 5 },
      { id: 'chapter2', pages: 4 },
    ]
  },
  {
    series: 'sample-manga-2', 
    title: '示例漫画 2',
    chapters: [
      { id: 'chapter1', pages: 3 },
    ]
  }
];

// 确保目录存在
const mangaDir = path.join(__dirname, '..', 'public', 'manga');

// 清理旧的示例目录
['series1', 'series2'].forEach(dir => {
  const dirPath = path.join(mangaDir, dir);
  if (fs.existsSync(dirPath)) {
    fs.rmSync(dirPath, { recursive: true, force: true });
  }
});

sampleData.forEach(manga => {
  manga.chapters.forEach(chapter => {
    const chapterDir = path.join(mangaDir, manga.series, chapter.id);
    
    // 创建目录
    fs.mkdirSync(chapterDir, { recursive: true });
    
    // 生成页面图片（SVG格式）
    for (let i = 1; i <= chapter.pages; i++) {
      const pageNumber = String(i).padStart(3, '0');
      const fileName = `${pageNumber}.svg`;
      const filePath = path.join(chapterDir, fileName);
      
      const svgContent = createPlaceholderSVG(
        `${manga.title} - Ch${chapter.id.replace('chapter', '')} - P${i}`
      );
      
      fs.writeFileSync(filePath, svgContent);
      console.log(`生成: ${filePath}`);
    }
  });
});

console.log('示例SVG图片生成完成！');

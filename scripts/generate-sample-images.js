const fs = require('fs');
const path = require('path');
const { createCanvas } = require('canvas');

// 创建示例漫画图片
function generateSampleImage(text, width = 800, height = 1200) {
  const canvas = createCanvas(width, height);
  const ctx = canvas.getContext('2d');
  
  // 背景
  const gradient = ctx.createLinearGradient(0, 0, width, height);
  gradient.addColorStop(0, '#f0f0f0');
  gradient.addColorStop(1, '#d0d0d0');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);
  
  // 边框
  ctx.strokeStyle = '#333';
  ctx.lineWidth = 2;
  ctx.strokeRect(10, 10, width - 20, height - 20);
  
  // 文字
  ctx.fillStyle = '#333';
  ctx.font = 'bold 72px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, width / 2, height / 2);
  
  return canvas.toBuffer('image/jpeg');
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

sampleData.forEach(manga => {
  manga.chapters.forEach(chapter => {
    const chapterDir = path.join(mangaDir, manga.series, chapter.id);
    
    // 创建目录
    fs.mkdirSync(chapterDir, { recursive: true });
    
    // 生成页面图片
    for (let i = 1; i <= chapter.pages; i++) {
      const pageNumber = String(i).padStart(3, '0');
      const fileName = `${pageNumber}.jpg`;
      const filePath = path.join(chapterDir, fileName);
      
      const imageBuffer = generateSampleImage(
        `${manga.title}\n第${chapter.id.replace('chapter', '')}章\n第${i}页`
      );
      
      fs.writeFileSync(filePath, imageBuffer);
      console.log(`生成: ${filePath}`);
    }
  });
});

console.log('示例图片生成完成！');

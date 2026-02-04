import fs from 'fs';
import path from 'path';

export interface MangaChapter {
  id: string;
  name: string;
  number: number;
  pages: string[];
}

export interface MangaSeries {
  id: string;
  title: string;
  coverImage?: string;
  description?: string;
  category?: string;
  tags?: string[];
  totalPages?: number;
  lastUpdated?: Date;
  chapters: MangaChapter[];
}

// 获取所有漫画系列
export async function getAllMangaSeries(): Promise<MangaSeries[]> {
  const mangaDir = path.join(process.cwd(), 'public', 'manga');
  
  if (!fs.existsSync(mangaDir)) {
    return [];
  }

  const seriesDirs = fs.readdirSync(mangaDir).filter(dir => {
    const dirPath = path.join(mangaDir, dir);
    return fs.statSync(dirPath).isDirectory();
  });

  const allSeries: MangaSeries[] = [];

  for (const seriesDir of seriesDirs) {
    const seriesPath = path.join(mangaDir, seriesDir);
    const chapters = await getChapters(seriesPath, seriesDir);
    
    // 使用第一章第一页作为封面
    const coverImage = chapters[0]?.pages[0] || null;
    
    // 读取元数据文件（如果存在）
    const metadata = await getSeriesMetadata(seriesPath);
    
    // 计算总页数
    const totalPages = chapters.reduce((sum, ch) => sum + ch.pages.length, 0);
    
    // 获取最后更新时间
    const lastUpdated = await getLastUpdatedTime(seriesPath);
    
    allSeries.push({
      id: seriesDir,
      title: metadata?.title || formatTitle(seriesDir),
      coverImage: coverImage ? `/manga/${seriesDir}/${chapters[0].id}/${coverImage}` : undefined,
      description: metadata?.description || `${formatTitle(seriesDir)} 漫画系列`,
      category: metadata?.category || inferCategory(seriesDir),
      tags: metadata?.tags || [],
      totalPages,
      lastUpdated,
      chapters
    });
  }

  return allSeries;
}

// 获取指定系列的所有章节
async function getChapters(seriesPath: string, seriesId: string): Promise<MangaChapter[]> {
  const chapterDirs = fs.readdirSync(seriesPath).filter(dir => {
    const dirPath = path.join(seriesPath, dir);
    return fs.statSync(dirPath).isDirectory();
  });

  const chapters: MangaChapter[] = [];

  for (const chapterDir of chapterDirs) {
    const chapterPath = path.join(seriesPath, chapterDir);
    const pages = getChapterPagesInternal(chapterPath);
    
    const chapterNumber = extractChapterNumber(chapterDir);
    
    chapters.push({
      id: chapterDir,
      name: `第 ${chapterNumber} 章`,
      number: chapterNumber,
      pages
    });
  }

  // 按章节号排序
  return chapters.sort((a, b) => a.number - b.number);
}

// 获取章节内的所有页面（内部函数）
function getChapterPagesInternal(chapterPath: string): string[] {
  const imageExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.webp', '.svg'];
  
  const files = fs.readdirSync(chapterPath).filter(file => {
    const ext = path.extname(file).toLowerCase();
    return imageExtensions.includes(ext);
  });

  // 按文件名排序（假设文件名是数字）
  return files.sort((a, b) => {
    const numA = parseInt(path.basename(a, path.extname(a)));
    const numB = parseInt(path.basename(b, path.extname(b)));
    return numA - numB;
  });
}

// 获取单个漫画系列
export async function getMangaSeries(seriesId: string): Promise<MangaSeries | null> {
  const seriesPath = path.join(process.cwd(), 'public', 'manga', seriesId);
  
  if (!fs.existsSync(seriesPath)) {
    return null;
  }

  const chapters = await getChapters(seriesPath, seriesId);
  const coverImage = chapters[0]?.pages[0] || null;
  
  // 读取元数据文件（如果存在）
  const metadata = await getSeriesMetadata(seriesPath);
  
  // 计算总页数
  const totalPages = chapters.reduce((sum, ch) => sum + ch.pages.length, 0);
  
  // 获取最后更新时间
  const lastUpdated = await getLastUpdatedTime(seriesPath);

  return {
    id: seriesId,
    title: metadata?.title || formatTitle(seriesId),
    coverImage: coverImage ? `/manga/${seriesId}/${chapters[0].id}/${coverImage}` : undefined,
    description: metadata?.description || `${formatTitle(seriesId)} 漫画系列`,
    category: metadata?.category || inferCategory(seriesId),
    tags: metadata?.tags || [],
    totalPages,
    lastUpdated,
    chapters
  };
}

// 获取指定章节的页面
export async function getChapterPages(seriesId: string, chapterId: string): Promise<string[] | null> {
  const chapterPath = path.join(process.cwd(), 'public', 'manga', seriesId, chapterId);
  
  if (!fs.existsSync(chapterPath)) {
    return null;
  }

  const pages = getChapterPagesInternal(chapterPath);
  
  // 返回完整的URL路径
  return pages.map(page => `/manga/${seriesId}/${chapterId}/${page}`);
}

// 格式化标题（将连字符转换为空格，首字母大写）
function formatTitle(str: string): string {
  return str
    .split(/[-_]/)
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

// 提取章节号
function extractChapterNumber(chapterDir: string): number {
  const match = chapterDir.match(/\d+/);
  return match ? parseInt(match[0]) : 0;
}

// 读取系列元数据
interface SeriesMetadata {
  title?: string;
  description?: string;
  category?: string;
  tags?: string[];
}

async function getSeriesMetadata(seriesPath: string): Promise<SeriesMetadata | null> {
  const metadataPath = path.join(seriesPath, 'metadata.json');
  
  try {
    if (fs.existsSync(metadataPath)) {
      const content = fs.readFileSync(metadataPath, 'utf-8');
      return JSON.parse(content);
    }
  } catch (error) {
    console.warn(`Failed to read metadata for ${seriesPath}:`, error);
  }
  
  return null;
}

// 推断分类
function inferCategory(seriesDir: string): string {
  // 根据文件夹名称推断分类
  const lowerName = seriesDir.toLowerCase();
  
  if (lowerName.includes('action') || lowerName.includes('fight')) return '动作';
  if (lowerName.includes('romance') || lowerName.includes('love')) return '恋爱';
  if (lowerName.includes('comedy') || lowerName.includes('fun')) return '搞笑';
  if (lowerName.includes('horror') || lowerName.includes('scary')) return '恐怖';
  if (lowerName.includes('fantasy') || lowerName.includes('magic')) return '奇幻';
  if (lowerName.includes('sci') || lowerName.includes('tech')) return '科幻';
  if (lowerName.includes('sample')) return '示例';
  
  return '其他';
}

// 获取最后更新时间
async function getLastUpdatedTime(seriesPath: string): Promise<Date> {
  try {
    const stats = fs.statSync(seriesPath);
    return stats.mtime;
  } catch {
    return new Date();
  }
}

// 获取所有分类
export async function getAllCategories(): Promise<string[]> {
  const allSeries = await getAllMangaSeries();
  const categories = new Set(allSeries.map(s => s.category).filter(Boolean));
  return Array.from(categories).sort();
}

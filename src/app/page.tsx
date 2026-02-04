import { getAllMangaSeries, getAllCategories } from './lib/manga-utils';
import MangaLibrary from './components/MangaLibrary';

export default async function Home() {
  const [mangaSeries, categories] = await Promise.all([
    getAllMangaSeries(),
    getAllCategories()
  ]);

  if (mangaSeries.length === 0) {
    return (
      <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-900">
        <div className="flex-grow flex items-center justify-center px-4">
          <div className="text-center max-w-md">
            <svg className="mx-auto h-48 w-48 text-gray-300 dark:text-gray-600 mb-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/>
            </svg>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              漫画库
            </h1>
            <p className="text-gray-500 dark:text-gray-400 text-lg mb-2">
              暂无漫画
            </p>
            <p className="text-gray-400 dark:text-gray-500 mb-8">
              请将漫画文件放置在 public/manga 目录下
            </p>
            <div className="bg-gray-100 dark:bg-gray-700 rounded-lg p-4">
              <p className="text-sm text-gray-600 dark:text-gray-300 font-mono">
                public/manga/漫画名/chapter1/001.jpg
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-900">
      {/* 漫画库组件（包含头部导航和列表） */}
      <MangaLibrary initialSeries={mangaSeries} categories={categories} />

      {/* 页脚 */}
      <footer className="bg-white dark:bg-gray-800 border-t dark:border-gray-700 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row justify-between items-center">
            <div className="text-center sm:text-left mb-4 sm:mb-0">
              <p className="text-gray-500 dark:text-gray-400 text-sm">
                © 2024 漫画展示项目
              </p>
              <p className="text-gray-400 dark:text-gray-500 text-xs mt-1">
                使用 Next.js 15 + TypeScript 构建
              </p>
            </div>
            <div className="flex gap-6 text-sm">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                GitHub
              </a>
              <a href="#" className="text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                关于
              </a>
              <a href="#" className="text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                帮助
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

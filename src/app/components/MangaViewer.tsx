'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';

interface MangaViewerProps {
  seriesTitle: string;
  seriesId: string;
  chapterTitle: string;
  pages: string[];
  prevChapterUrl: string | null;
  nextChapterUrl: string | null;
}

export default function MangaViewer({
  seriesTitle,
  seriesId,
  chapterTitle,
  pages,
  prevChapterUrl,
  nextChapterUrl
}: MangaViewerProps) {
  const [currentPage, setCurrentPage] = useState(0);
  const [viewMode, setViewMode] = useState<'single' | 'double'>('single');

  // 键盘导航
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowLeft':
          if (currentPage > 0) {
            setCurrentPage(currentPage - 1);
          }
          break;
        case 'ArrowRight':
          if (currentPage < pages.length - 1) {
            setCurrentPage(currentPage + 1);
          }
          break;
        case ' ':
          e.preventDefault();
          if (currentPage < pages.length - 1) {
            setCurrentPage(currentPage + 1);
          }
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentPage, pages.length]);

  const goToPage = (pageIndex: number) => {
    if (pageIndex >= 0 && pageIndex < pages.length) {
      setCurrentPage(pageIndex);
    }
  };

  // 验证页面数据
  if (!pages || pages.length === 0) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-white text-center">
          <p className="text-xl mb-2">暂无页面内容</p>
          <Link href={`/manga/${seriesId}`} className="text-blue-400 hover:underline">
            返回系列页面
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black">
      {/* 顶部导航栏 */}
      <div className="fixed top-0 left-0 right-0 bg-gray-900 bg-opacity-90 text-white z-20">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center space-x-4">
            <Link 
              href={`/manga/${seriesId}`}
              className="hover:text-blue-400 transition-colors"
            >
              ← 返回
            </Link>
            <span className="text-sm">
              {seriesTitle} - {chapterTitle}
            </span>
          </div>
          
          <div className="flex items-center space-x-4">
            {/* 页码显示 */}
            <span className="text-sm">
              {currentPage + 1} / {pages.length}
            </span>
            
            {/* 视图模式切换 */}
            <button
              onClick={() => setViewMode(viewMode === 'single' ? 'double' : 'single')}
              className="px-3 py-1 bg-gray-700 rounded hover:bg-gray-600 transition-colors text-sm"
            >
              {viewMode === 'single' ? '双页' : '单页'}
            </button>
          </div>
        </div>
      </div>

      {/* 主要内容区域 */}
      <div className="pt-16 pb-20 flex items-center justify-center min-h-screen">
        <div className="relative w-full max-w-7xl mx-auto px-4">
          {viewMode === 'single' ? (
            // 单页模式
            <div className="relative w-full h-[80vh]">
              <Image
                src={pages[currentPage]}
                alt={`Page ${currentPage + 1}`}
                fill
                className="object-contain"
                priority
                sizes="100vw"
              />
            </div>
          ) : (
            // 双页模式
            <div className="flex gap-2">
              <div className="relative w-1/2 h-[80vh]">
                <Image
                  src={pages[currentPage]}
                  alt={`Page ${currentPage + 1}`}
                  fill
                  className="object-contain"
                  priority
                  sizes="50vw"
                />
              </div>
              {currentPage + 1 < pages.length && (
                <div className="relative w-1/2 h-[80vh]">
                  <Image
                    src={pages[currentPage + 1]}
                    alt={`Page ${currentPage + 2}`}
                    fill
                    className="object-contain"
                    priority
                    sizes="50vw"
                  />
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* 底部控制栏 */}
      <div className="fixed bottom-0 left-0 right-0 bg-gray-900 bg-opacity-90 text-white z-20">
        <div className="flex items-center justify-center space-x-4 py-4">
          {/* 上一章 */}
          {prevChapterUrl ? (
            <Link
              href={prevChapterUrl}
              className="px-4 py-2 bg-blue-600 rounded hover:bg-blue-700 transition-colors"
            >
              上一章
            </Link>
          ) : (
            <button disabled className="px-4 py-2 bg-gray-600 rounded cursor-not-allowed opacity-50">
              上一章
            </button>
          )}

          {/* 页面导航 */}
          <button
            onClick={() => goToPage(currentPage - 1)}
            disabled={currentPage === 0}
            className="px-4 py-2 bg-gray-700 rounded hover:bg-gray-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            上一页
          </button>

          {/* 页码输入 */}
          <select
            value={currentPage}
            onChange={(e) => setCurrentPage(Number(e.target.value))}
            className="px-3 py-2 bg-gray-700 rounded text-white"
          >
            {pages.map((_, index) => (
              <option key={index} value={index}>
                第 {index + 1} 页
              </option>
            ))}
          </select>

          <button
            onClick={() => goToPage(currentPage + 1)}
            disabled={currentPage === pages.length - 1}
            className="px-4 py-2 bg-gray-700 rounded hover:bg-gray-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            下一页
          </button>

          {/* 下一章 */}
          {nextChapterUrl ? (
            <Link
              href={nextChapterUrl}
              className="px-4 py-2 bg-blue-600 rounded hover:bg-blue-700 transition-colors"
            >
              下一章
            </Link>
          ) : (
            <button disabled className="px-4 py-2 bg-gray-600 rounded cursor-not-allowed opacity-50">
              下一章
            </button>
          )}
        </div>

        {/* 提示信息 */}
        <div className="text-center text-xs text-gray-400 pb-2">
          提示：使用方向键或空格键翻页
        </div>
      </div>
    </div>
  );
}

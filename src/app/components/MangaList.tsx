'use client';

import { useMemo } from 'react';
import { MangaSeries } from '../lib/manga-utils';
import MangaCard from './MangaCard';

interface MangaListProps {
  series: MangaSeries[];
  selectedCategory: string;
  sortBy: string;
  searchQuery: string;
}

export default function MangaList({ series, selectedCategory, sortBy, searchQuery }: MangaListProps) {

  // 过滤和排序逻辑
  const filteredAndSortedSeries = useMemo(() => {
    let filtered = [...series];

    // 搜索过滤
    if (searchQuery) {
      filtered = filtered.filter(series => 
        series.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        series.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        series.tags?.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }

    // 分类过滤
    if (selectedCategory !== '全部') {
      filtered = filtered.filter(series => series.category === selectedCategory);
    }

    // 排序
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'title':
          return a.title.localeCompare(b.title);
        case 'newest':
          return (b.lastUpdated?.getTime() || 0) - (a.lastUpdated?.getTime() || 0);
        case 'chapters':
          return b.chapters.length - a.chapters.length;
        case 'pages':
          return (b.totalPages || 0) - (a.totalPages || 0);
        default:
          return 0;
      }
    });

    return filtered;
  }, [series, selectedCategory, sortBy, searchQuery]);

  return (
    <>
      {/* 统计信息栏 */}
      <div className="mb-6 flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            {selectedCategory === '全部' ? '全部漫画' : selectedCategory}
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            找到 {filteredAndSortedSeries.length} 部作品
          </p>
        </div>
        
        {/* 搜索标签显示 */}
        {searchQuery && (
          <div className="flex items-center gap-2 px-3 py-1 bg-gray-100 dark:bg-gray-700 rounded-full text-sm text-gray-600 dark:text-gray-300">
            <span>搜索: {searchQuery}</span>
          </div>
        )}
      </div>

      {/* 漫画列表 */}
      {filteredAndSortedSeries.length === 0 ? (
        <div className="text-center py-16 bg-white dark:bg-gray-800 rounded-lg shadow-sm">
          <svg className="mx-auto h-24 w-24 text-gray-300 dark:text-gray-600 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p className="text-gray-500 dark:text-gray-400 text-lg mb-2">
            没有找到匹配的漫画
          </p>
          <p className="text-gray-400 dark:text-gray-500 text-sm">
            尝试调整搜索条件或分类
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {filteredAndSortedSeries.map((series) => (
            <MangaCard key={series.id} series={series} />
          ))}
        </div>
      )}
    </>
  );
}

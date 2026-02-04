'use client';

import Image from 'next/image';
import Link from 'next/link';
import { MangaSeries } from '../lib/manga-utils';

interface MangaCardProps {
  series: MangaSeries;
}

export default function MangaCard({ series }: MangaCardProps) {
  return (
    <Link href={`/manga/${series.id}`}>
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 cursor-pointer">
        {/* 封面图片 */}
        <div className="relative h-64 bg-gray-200 dark:bg-gray-700">
          {series.coverImage ? (
            <Image
              src={series.coverImage}
              alt={series.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          ) : (
            <div className="flex items-center justify-center h-full">
              <span className="text-gray-400 dark:text-gray-500 text-lg">
                暂无封面
              </span>
            </div>
          )}
        </div>
        
        {/* 信息区域 */}
        <div className="p-4">
          {/* 分类标签 */}
          {series.category && (
            <span className="inline-block px-2 py-1 text-xs bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full mb-2">
              {series.category}
            </span>
          )}
          
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
            {series.title}
          </h3>
          
          <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400 mb-2">
            <span>📖 {series.chapters.length} 章</span>
            {series.totalPages && (
              <span>📄 {series.totalPages} 页</span>
            )}
          </div>
          
          <p className="text-sm text-gray-500 dark:text-gray-500 line-clamp-2">
            {series.description}
          </p>
          
          {/* 标签 */}
          {series.tags && series.tags.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-1">
              {series.tags.slice(0, 3).map(tag => (
                <span key={tag} className="text-xs px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 rounded">
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}

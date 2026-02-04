'use client';

import { useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import MangaCard from '@/app/components/MangaCard';
import { MangaSeries } from '@/app/lib/manga-utils';

export default function SearchPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const query = searchParams.get('q') || '';
  
  const [searchQuery, setSearchQuery] = useState(query);
  const [searchResults, setSearchResults] = useState<MangaSeries[]>([]);
  const [allSeries, setAllSeries] = useState<MangaSeries[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // 获取所有漫画数据
  useEffect(() => {
    fetch('/api/manga')
      .then(res => res.json())
      .then(data => {
        setAllSeries(data);
        setIsLoading(false);
      })
      .catch(err => {
        console.error('Failed to fetch manga data:', err);
        setIsLoading(false);
      });
  }, []);

  // 执行搜索
  useEffect(() => {
    if (query && allSeries.length > 0) {
      const filtered = allSeries.filter(series => 
        series.title.toLowerCase().includes(query.toLowerCase()) ||
        series.description?.toLowerCase().includes(query.toLowerCase()) ||
        series.tags?.some(tag => tag.toLowerCase().includes(query.toLowerCase())) ||
        series.category?.toLowerCase().includes(query.toLowerCase())
      );
      setSearchResults(filtered);
    } else {
      setSearchResults([]);
    }
  }, [query, allSeries]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* 导航栏 */}
      <nav className="bg-white dark:bg-gray-800 shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <Link href="/" className="text-blue-600 dark:text-blue-400 hover:underline">
                ← 返回首页
              </Link>
              <span className="text-gray-400 dark:text-gray-500">/</span>
              <span className="text-gray-900 dark:text-white font-medium">搜索</span>
            </div>
          </div>
        </div>
      </nav>

      {/* 主要内容 */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* 搜索框 */}
        <div className="mb-8">
          <form onSubmit={handleSearch} className="max-w-2xl mx-auto">
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="搜索漫画标题、描述、标签..."
                className="w-full pl-12 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-full bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg"
                autoFocus
              />
              <svg 
                className="absolute left-4 top-4 h-5 w-5 text-gray-400" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <button
                type="submit"
                className="absolute right-2 top-2 px-4 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors"
              >
                搜索
              </button>
            </div>
          </form>
        </div>

        {/* 搜索历史 */}
        {!query && (
          <div className="mb-8">
            <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">热门标签</h3>
            <div className="flex flex-wrap gap-2">
              {['动作', '恋爱', '科幻', '奇幻', '搞笑', '悬疑', '日常', '运动', '历史'].map(tag => (
                <button
                  key={tag}
                  onClick={() => {
                    setSearchQuery(tag);
                    router.push(`/search?q=${encodeURIComponent(tag)}`);
                  }}
                  className="px-3 py-1 bg-gray-200 dark:bg-gray-700 rounded-full text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* 搜索结果 */}
        {query && (
          <div>
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                搜索结果："{query}"
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                找到 {searchResults.length} 部相关漫画
              </p>
            </div>

            {isLoading ? (
              <div className="text-center py-12">
                <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900 dark:border-white"></div>
                <p className="mt-4 text-gray-500 dark:text-gray-400">搜索中...</p>
              </div>
            ) : searchResults.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-500 dark:text-gray-400 text-lg">
                  没有找到相关漫画
                </p>
                <p className="text-gray-400 dark:text-gray-500 mt-2">
                  请尝试其他关键词
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {searchResults.map((series) => (
                  <MangaCard key={series.id} series={series} />
                ))}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}

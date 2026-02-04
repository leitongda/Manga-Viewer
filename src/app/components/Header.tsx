'use client';

import { useState } from 'react';
import Link from 'next/link';

interface HeaderProps {
  totalCount: number;
  categories: string[];
  onCategoryChange: (category: string) => void;
  onSortChange: (sort: string) => void;
  onSearchChange: (search: string) => void;
}

export default function Header({ 
  totalCount, 
  categories, 
  onCategoryChange, 
  onSortChange,
  onSearchChange 
}: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('全部');
  const [searchQuery, setSearchQuery] = useState('');

  const handleCategorySelect = (category: string) => {
    setSelectedCategory(category);
    if (category === '全部') {
      window.location.href = '/';
    } else {
      window.location.href = `/category/${encodeURIComponent(category)}`;
    }
  };

  const handleSearch = (value: string) => {
    setSearchQuery(value);
    if (value.trim()) {
      window.location.href = `/search?q=${encodeURIComponent(value.trim())}`;
    }
  };

  const allCategories = ['全部', ...categories];

  return (
    <header className="sticky top-0 z-50 bg-white dark:bg-gray-800 shadow-md">
      {/* 移动端单行导航栏 */}
      <div className="md:hidden bg-gray-50 dark:bg-gray-900 border-b dark:border-gray-700">
        <div className="px-2 py-2">
          <div className="flex items-center gap-2">
            {/* Logo */}
            <Link href="/" className="flex-shrink-0">
              <span className="text-xl">📚</span>
            </Link>

            {/* 分类滚动条 */}
            <div className="flex-1 overflow-x-auto scrollbar-hide">
              <div className="flex gap-1">
                {allCategories.map(category => (
                  <button
                    key={category}
                    onClick={() => handleCategorySelect(category)}
                    className={`px-2 py-1 rounded-full text-xs font-medium transition-all whitespace-nowrap ${
                      selectedCategory === category
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            {/* 搜索按钮 */}
            <button
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="flex-shrink-0 p-1.5 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700"
              aria-label="搜索"
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>

            {/* 排序菜单按钮 */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="flex-shrink-0 p-1.5 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700"
              aria-label="菜单"
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* 桌面端导航栏 */}
      <div className="hidden md:block bg-gray-50 dark:bg-gray-900 border-b dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 py-3">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-2 flex-shrink-0">
              <span className="text-xl">📚</span>
              <div>
                <h1 className="text-sm font-bold text-gray-900 dark:text-white">漫画库</h1>
                <p className="text-xs text-gray-500 dark:text-gray-400">{totalCount} 部</p>
              </div>
            </Link>
            
            {/* 分隔线 */}
            <div className="h-8 w-px bg-gray-300 dark:bg-gray-600"></div>
            
            {/* 分类按钮 */}
            <div className="flex gap-1 flex-shrink-0">
              {allCategories.map(category => (
                <button
                  key={category}
                  onClick={() => handleCategorySelect(category)}
                  className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
                    selectedCategory === category
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* 分隔线 */}
            <div className="h-8 w-px bg-gray-300 dark:bg-gray-600"></div>

            {/* 搜索框 */}
            <div className="flex-1 max-w-md">
              <div className="relative">
                <input
                  type="text"
                  placeholder="搜索漫画标题、标签..."
                  value={searchQuery}
                  onChange={(e) => handleSearch(e.target.value)}
                  className="w-full pl-9 pr-4 py-1.5 border border-gray-300 dark:border-gray-600 rounded-full bg-white dark:bg-gray-700 text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <svg 
                  className="absolute left-3 top-2 h-4 w-4 text-gray-400" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>

            {/* 排序选择 */}
            <select
              onChange={(e) => onSortChange(e.target.value)}
              className="px-3 py-1.5 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="title">按标题</option>
              <option value="newest">最新更新</option>
              <option value="chapters">章节数</option>
              <option value="pages">页数最多</option>
            </select>
          </div>
        </div>
      </div>


      {/* 移动端搜索框弹出 */}
      {isSearchOpen && (
        <div className="md:hidden bg-white dark:bg-gray-800 border-b dark:border-gray-700">
          <div className="px-3 py-2">
            <div className="relative">
              <input
                type="text"
                placeholder="搜索漫画标题、标签..."
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-full bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                autoFocus
              />
              <svg className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>
        </div>
      )}

      {/* 移动端排序菜单 */}
      {isMenuOpen && (
        <div className="md:hidden bg-white dark:bg-gray-800 border-b dark:border-gray-700">
          <div className="px-3 py-2">
            <div className="text-xs text-gray-500 dark:text-gray-400 mb-2">排序方式</div>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => {
                  onSortChange('title');
                  setIsMenuOpen(false);
                }}
                className="px-3 py-2 text-sm bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600"
              >
                按标题
              </button>
              <button
                onClick={() => {
                  onSortChange('newest');
                  setIsMenuOpen(false);
                }}
                className="px-3 py-2 text-sm bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600"
              >
                最新更新
              </button>
              <button
                onClick={() => {
                  onSortChange('chapters');
                  setIsMenuOpen(false);
                }}
                className="px-3 py-2 text-sm bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600"
              >
                章节数
              </button>
              <button
                onClick={() => {
                  onSortChange('pages');
                  setIsMenuOpen(false);
                }}
                className="px-3 py-2 text-sm bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600"
              >
                页数最多
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

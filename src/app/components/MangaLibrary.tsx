'use client';

import { useState } from 'react';
import { MangaSeries } from '../lib/manga-utils';
import Header from './Header';
import MangaList from './MangaList';

interface MangaLibraryProps {
  initialSeries: MangaSeries[];
  categories: string[];
}

export default function MangaLibrary({ initialSeries, categories }: MangaLibraryProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('全部');
  const [sortBy, setSortBy] = useState<string>('title');
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <>
      {/* 顶部导航 */}
      <Header
        totalCount={initialSeries.length}
        categories={categories}
        onCategoryChange={setSelectedCategory}
        onSortChange={setSortBy}
        onSearchChange={setSearchQuery}
      />

      {/* 主要内容区 */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <MangaList 
          series={initialSeries}
          selectedCategory={selectedCategory}
          sortBy={sortBy}
          searchQuery={searchQuery}
        />
      </main>
    </>
  );
}

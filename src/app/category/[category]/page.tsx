import { getAllMangaSeries, getAllCategories } from '@/app/lib/manga-utils';
import MangaCard from '@/app/components/MangaCard';
import Link from 'next/link';

interface PageProps {
  params: Promise<{
    category: string;
  }>;
}

export async function generateStaticParams() {
  const categories = await getAllCategories();
  return categories.map((category) => ({
    category: encodeURIComponent(category),
  }));
}

export default async function CategoryPage({ params }: PageProps) {
  const resolvedParams = await params;
  const category = decodeURIComponent(resolvedParams.category);
  const allSeries = await getAllMangaSeries();
  const filteredSeries = allSeries.filter(series => series.category === category);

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
              <span className="text-gray-900 dark:text-white font-medium">分类</span>
            </div>
          </div>
        </div>
      </nav>

      {/* 主要内容 */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* 分类标题 */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            {category}类漫画
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            共 {filteredSeries.length} 部作品
          </p>
        </div>

        {/* 相关分类推荐 */}
        <div className="mb-6">
          <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">其他分类</h3>
          <div className="flex flex-wrap gap-2">
            {(await getAllCategories()).filter(c => c !== category).map(cat => (
              <Link
                key={cat}
                href={`/category/${encodeURIComponent(cat)}`}
                className="px-3 py-1 bg-gray-200 dark:bg-gray-700 rounded-full text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
              >
                {cat}
              </Link>
            ))}
          </div>
        </div>

        {/* 漫画列表 */}
        {filteredSeries.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 dark:text-gray-400 text-lg">
              该分类暂无漫画
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {filteredSeries.map((series) => (
              <MangaCard key={series.id} series={series} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

import { getMangaSeries, getAllMangaSeries } from '@/app/lib/manga-utils';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import CommentSection from '@/app/components/CommentSection';

interface PageProps {
  params: Promise<{
    seriesId: string;
  }>;
}

// 生成静态参数（用于SSG）
export async function generateStaticParams() {
  const series = await getAllMangaSeries();
  return series.map((s) => ({
    seriesId: s.id,
  }));
}

export default async function MangaSeriesPage({ params }: PageProps) {
  const resolvedParams = await params;
  const series = await getMangaSeries(resolvedParams.seriesId);

  if (!series) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* 导航栏 */}
      <nav className="bg-white dark:bg-gray-800 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link 
            href="/" 
            className="text-blue-600 dark:text-blue-400 hover:underline"
          >
            ← 返回漫画库
          </Link>
        </div>
      </nav>

      {/* 主要内容 */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* 系列信息卡片 */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
          <div className="md:flex">
            {/* 封面 */}
            <div className="md:w-1/3">
              <div className="relative h-96 md:h-full bg-gray-200 dark:bg-gray-700">
                {series.coverImage ? (
                  <Image
                    src={series.coverImage}
                    alt={series.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                ) : (
                  <div className="flex items-center justify-center h-full">
                    <span className="text-gray-400 dark:text-gray-500 text-xl">
                      暂无封面
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* 详细信息 */}
            <div className="md:w-2/3 p-6">
              {/* 标题和分类 */}
              <div className="mb-4">
                <div className="flex items-start justify-between mb-2">
                  <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                    {series.title}
                  </h1>
                  {series.category && (
                    <Link
                      href={`/category/${encodeURIComponent(series.category)}`}
                      className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full text-sm hover:bg-blue-200 dark:hover:bg-blue-800 transition-colors"
                    >
                      {series.category}
                    </Link>
                  )}
                </div>
                
                {/* 标签 */}
                {series.tags && series.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-4">
                    {series.tags.map(tag => (
                      <Link
                        key={tag}
                        href={`/search?q=${encodeURIComponent(tag)}`}
                        className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 rounded text-sm hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                      >
                        #{tag}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* 描述 */}
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                {series.description}
              </p>

              {/* 统计信息 */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3 text-center">
                  <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                    {series.chapters.length}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    章节
                  </div>
                </div>
                {series.totalPages && (
                  <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3 text-center">
                    <div className="text-2xl font-bold text-green-600 dark:text-green-400">
                      {series.totalPages}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      总页数
                    </div>
                  </div>
                )}
                {series.lastUpdated && (
                  <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3 text-center">
                    <div className="text-lg font-bold text-purple-600 dark:text-purple-400">
                      {new Date(series.lastUpdated).toLocaleDateString('zh-CN', { month: 'numeric', day: 'numeric' })}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      最后更新
                    </div>
                  </div>
                )}
                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3 text-center">
                  <div className="text-2xl font-bold text-orange-600 dark:text-orange-400">
                    4.5
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    评分
                  </div>
                </div>
              </div>

              {/* 开始阅读按钮 */}
              <div className="flex gap-3">
                {series.chapters.length > 0 && (
                  <Link
                    href={`/manga/${series.id}/${series.chapters[0].id}`}
                    className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                  >
                    开始阅读
                  </Link>
                )}
                <button className="px-6 py-3 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors font-medium">
                  ❤️ 收藏
                </button>
                <button className="px-6 py-3 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors font-medium">
                  🔔 订阅
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 章节列表卡片 */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            章节列表
            <span className="ml-2 text-sm font-normal text-gray-500 dark:text-gray-400">
              ({series.chapters.length} 章)
            </span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {series.chapters.map((chapter) => (
              <Link
                key={chapter.id}
                href={`/manga/${series.id}/${chapter.id}`}
                className="bg-gray-50 dark:bg-gray-700 rounded-lg px-4 py-3 hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors flex justify-between items-center group"
              >
                <div>
                  <span className="text-gray-900 dark:text-white font-medium">
                    {chapter.name}
                  </span>
                  <span className="text-sm text-gray-500 dark:text-gray-400 ml-2">
                    {chapter.pages.length} 页
                  </span>
                </div>
                <svg className="w-5 h-5 text-gray-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            ))}
          </div>
        </div>

        {/* 评论区 */}
        <CommentSection seriesId={series.id} />
      </div>
    </div>
  );
}

import { getMangaSeries, getChapterPages, getAllMangaSeries } from '@/app/lib/manga-utils';
import MangaViewer from '@/app/components/MangaViewer';
import { notFound } from 'next/navigation';

interface PageProps {
  params: Promise<{
    seriesId: string;
    chapterId: string;
  }>;
}

// 生成静态参数（用于SSG）
export async function generateStaticParams() {
  const allSeries = await getAllMangaSeries();
  const params = [];
  
  for (const series of allSeries) {
    for (const chapter of series.chapters) {
      params.push({
        seriesId: series.id,
        chapterId: chapter.id,
      });
    }
  }
  
  return params;
}

export default async function ChapterPage({ params }: PageProps) {
  const resolvedParams = await params;
  const [series, pages] = await Promise.all([
    getMangaSeries(resolvedParams.seriesId),
    getChapterPages(resolvedParams.seriesId, resolvedParams.chapterId)
  ]);

  if (!series || !pages) {
    notFound();
  }

  const currentChapter = series.chapters.find(ch => ch.id === resolvedParams.chapterId);
  const currentChapterIndex = series.chapters.findIndex(ch => ch.id === resolvedParams.chapterId);
  
  const prevChapter = currentChapterIndex > 0 ? series.chapters[currentChapterIndex - 1] : null;
  const nextChapter = currentChapterIndex < series.chapters.length - 1 
    ? series.chapters[currentChapterIndex + 1] 
    : null;

  return (
    <MangaViewer
      seriesTitle={series.title}
      seriesId={series.id}
      chapterTitle={currentChapter?.name || ''}
      pages={pages}
      prevChapterUrl={prevChapter ? `/manga/${series.id}/${prevChapter.id}` : null}
      nextChapterUrl={nextChapter ? `/manga/${series.id}/${nextChapter.id}` : null}
    />
  );
}

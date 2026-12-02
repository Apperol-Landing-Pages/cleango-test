import { notFound } from 'next/navigation';
import { HelpArticle } from '@/features/help/help-article';
import { getHelpArticle, helpCategories } from '@/features/help/help-data';

export function generateStaticParams() {
  return helpCategories.flatMap((category) =>
    category.articles.map((article) => ({
      category: category.slug,
      article: article.slug,
    })),
  );
}
export default async function ArticlePage({
  params,
}: {
  params: Promise<{ category: string; article: string }>;
}) {
  const { category, article } = await params;
  const result = getHelpArticle(category, article);
  if (!result) notFound();
  return <HelpArticle {...result} />;
}

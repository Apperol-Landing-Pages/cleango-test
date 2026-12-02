import { notFound } from 'next/navigation';
import { HelpCategory } from '@/features/help/help-category';
import { getHelpCategory, helpCategories } from '@/features/help/help-data';

export function generateStaticParams() {
  return helpCategories.map(({ slug }) => ({ category: slug }));
}
export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category: slug } = await params;
  const category = getHelpCategory(slug);
  if (!category) notFound();
  return <HelpCategory category={category} />;
}

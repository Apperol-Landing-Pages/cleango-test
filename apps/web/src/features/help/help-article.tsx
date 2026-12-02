import { AppLink } from '@/components/ui/link/app-link';
import type { HelpArticle as Article, HelpCategory } from './help-data';
import styles from './help.module.css';

export function HelpArticle({
  category,
  article,
}: {
  category: HelpCategory;
  article: Article;
}) {
  return (
    <div className={styles.helpPage}>
      <header className={styles.articleHero}>
        <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
          <AppLink href="/help">Help Center</AppLink>
          <span aria-hidden="true">›</span>
          <AppLink href={`/help/${category.slug}`}>{category.title}</AppLink>
          <span aria-hidden="true">›</span>
          <span>{article.title}</span>
        </nav>
      </header>
      <div className={styles.articleLayout}>
        <article className={styles.articleContent}>
          <p className={styles.eyebrow}>{category.title.toUpperCase()}</p>
          <h1>{article.title}</h1>
          <p className={styles.articleLead}>{article.excerpt}</p>
          {article.content.map((section) => (
            <section
              key={section.title}
              id={section.title
                .toLowerCase()
                .replaceAll(' ', '-')
                .replace('?', '')}
            >
              <h2>{section.title}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </section>
          ))}
          {article.slug === 'lost-hush-key' && (
            <AppLink className={styles.inlineAction} href="/recover-hush-key">
              Open Hush Key recovery
            </AppLink>
          )}
          <div className={styles.articleFeedback}>
            <strong>Was this article helpful?</strong>
            <div>
              <button type="button">Yes</button>
              <button type="button">No</button>
            </div>
          </div>
        </article>
        <aside className={styles.articleAside}>
          <h2>In this article</h2>
          {article.content.map((section) => (
            <a
              key={section.title}
              href={`#${section.title.toLowerCase().replaceAll(' ', '-')}`}
            >
              {section.title}
            </a>
          ))}
          <AppLink href="/help/request">Contact support →</AppLink>
        </aside>
      </div>
    </div>
  );
}

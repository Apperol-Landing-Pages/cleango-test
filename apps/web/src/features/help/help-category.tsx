import Image from 'next/image';
import { AppLink } from '@/components/ui/link/app-link';
import type { HelpCategory as Category } from './help-data';
import { helpCategories } from './help-data';
import { HelpSearch } from './help-search';
import styles from './help.module.css';

export function HelpCategory({ category }: { category: Category }) {
  return (
    <div className={styles.helpPage}>
      <header className={styles.innerHero}>
        <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
          <AppLink href="/help">Help Center</AppLink>
          <span aria-hidden="true">›</span>
          <span>{category.title}</span>
        </nav>
        <div className={styles.topicTitleRow}>
          <div>
            <div className={styles.topicTitle}>
              <span className={styles.iconTile}>
                <Image
                  src={`/help/${category.icon}.svg`}
                  alt=""
                  width={28}
                  height={28}
                  loading="eager"
                />
              </span>
              <h1>{category.title}</h1>
            </div>
            <p>{category.description}</p>
          </div>
          <HelpSearch compact />
        </div>
      </header>
      <div className={styles.categoryBody}>
        <aside className={styles.topicSidebar}>
          <p>TOPICS</p>
          <nav aria-label="Help topics">
            {helpCategories.map((item) => (
              <AppLink
                key={item.slug}
                href={`/help/${item.slug}`}
                aria-current={item.slug === category.slug ? 'page' : undefined}
              >
                <Image
                  src={`/help/${item.icon}.svg`}
                  alt=""
                  width={20}
                  height={20}
                  loading="eager"
                />
                {item.title}
              </AppLink>
            ))}
          </nav>
        </aside>
        <section
          className={styles.categoryArticles}
          aria-labelledby="all-articles"
        >
          <div className={styles.articleGroupHeading}>
            <h2 id="all-articles">All articles</h2>
            <span>{category.articleCount} articles</span>
          </div>
          {category.articles.map((item) => (
            <AppLink
              key={item.slug}
              href={`/help/${category.slug}/${item.slug}`}
              className={styles.articleRowDetailed}
            >
              <span>
                <strong>{item.title}</strong>
                <small>{item.excerpt}</small>
              </span>
              <span aria-hidden="true">→</span>
            </AppLink>
          ))}
          {category.articles.length < category.articleCount && (
            <p className={styles.catalogNote}>
              More articles will appear here as the support library is
              connected.
            </p>
          )}
        </section>
      </div>
    </div>
  );
}

'use client';

import Image from 'next/image';
import { useMemo, useState } from 'react';
import { AppLink } from '@/components/ui/link/app-link';
import { allHelpArticles } from './help-data';
import styles from './help.module.css';

export function HelpSearch({ compact = false }: { compact?: boolean }) {
  const [query, setQuery] = useState('');
  const results = useMemo(() => {
    const value = query.trim().toLowerCase();
    if (value.length < 2) return [];
    return allHelpArticles
      .filter(({ slug, title, excerpt, category }) =>
        `${slug.replaceAll('-', ' ')} ${title} ${excerpt} ${category.title}`
          .toLowerCase()
          .includes(value),
      )
      .slice(0, 6);
  }, [query]);

  return (
    <div className={compact ? styles.compactSearchWrap : styles.searchWrap}>
      <form
        className={compact ? styles.compactSearch : styles.search}
        role="search"
        onSubmit={(event) => event.preventDefault()}
      >
        <Image
          src="/help/search.svg"
          alt=""
          aria-hidden="true"
          width={20}
          height={20}
        />
        <label
          className="sr-only"
          htmlFor={compact ? 'topic-search' : 'help-search'}
        >
          Search Help Center
        </label>
        <input
          id={compact ? 'topic-search' : 'help-search'}
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={compact ? 'Search in this topic' : 'Search for help'}
          autoComplete="off"
        />
        {query && (
          <button
            type="button"
            className={styles.clearSearch}
            onClick={() => setQuery('')}
          >
            Clear
          </button>
        )}
        {!compact && (
          <button type="submit" className={styles.searchButton}>
            Search
          </button>
        )}
      </form>
      {query.trim().length >= 2 && (
        <div className={styles.searchResults} aria-live="polite">
          {results.length ? (
            results.map(({ category, slug, title, excerpt }) => (
              <AppLink
                key={`${category.slug}-${slug}`}
                href={`/help/${category.slug}/${slug}`}
              >
                <strong>{title}</strong>
                <span>{excerpt}</span>
              </AppLink>
            ))
          ) : (
            <p>No matching articles. Try another phrase or contact support.</p>
          )}
        </div>
      )}
    </div>
  );
}

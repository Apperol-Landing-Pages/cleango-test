'use client';

import { useEffect, useState } from 'react';
import styles from './legal.module.css';

type SectionLink = { id: string; title: string };

export function LegalToc({ sections }: { sections: SectionLink[] }) {
  const [activeId, setActiveId] = useState(sections[0]?.id ?? '');

  useEffect(() => {
    const update = () => {
      const current = [...sections].reverse().find(({ id }) => {
        const element = document.getElementById(id);
        return element && element.getBoundingClientRect().top <= 160;
      });
      setActiveId(current?.id ?? sections[0]?.id ?? '');
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('hashchange', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('hashchange', update);
    };
  }, [sections]);

  const links = sections.map(({ id, title }) => (
    <a
      href={`#${id}`}
      key={id}
      aria-current={activeId === id ? 'location' : undefined}
      onClick={() => setActiveId(id)}
    >
      {title}
    </a>
  ));

  return (
    <aside className={styles.toc}>
      <nav className={styles.desktopToc} aria-label="On this page">
        <p>ON THIS PAGE</p>
        <div>{links}</div>
      </nav>
      <details className={styles.mobileToc}>
        <summary>On this page</summary>
        <nav aria-label="On this page">{links}</nav>
      </details>
    </aside>
  );
}

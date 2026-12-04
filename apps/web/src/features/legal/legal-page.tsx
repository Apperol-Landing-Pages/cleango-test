import { AppLink } from '@/components/ui/link/app-link';
import content from './legal-content.json';
import { LegalToc } from './legal-toc';
import styles from './legal.module.css';

type ParagraphBlock = { type: 'paragraph'; text: string };
type HeadingBlock = { type: 'heading'; text: string };
type ListBlock = { type: 'list'; items: string[] };
type TableBlock = { type: 'table'; rows: string[][] };
type Block = ParagraphBlock | HeadingBlock | ListBlock | TableBlock;
type LegalDocument = {
  title: string;
  effectiveDate: string;
  intro: Block[];
  sections: { id: string; title: string; blocks: Block[] }[];
};

export type LegalKind = keyof typeof content;

const policies: { kind: LegalKind; label: string }[] = [
  { kind: 'terms', label: 'Terms of Use' },
  { kind: 'privacy', label: 'Privacy Policy' },
  { kind: 'refund', label: 'Refund Policy' },
];

const linkPattern =
  /support@hush-vpn\.com|paddle\.com\/legal\/privacy|reportaproblem\.apple\.com|dataprotection\.gov\.cy|Google Play refund help|Paddle Buyer Terms|Privacy Policy|Refund Policy|paddle\.net|hush-vpn\.com/g;

const linkTargets: Record<string, string> = {
  'Google Play refund help':
    'https://support.google.com/googleplay/answer/2479637',
  'Paddle Buyer Terms': 'https://www.paddle.com/legal/buyer-terms',
  'Privacy Policy': '/legal/privacy',
  'Refund Policy': '/legal/refund',
};

function RichText({ text }: { text: string }) {
  const matches = [...text.matchAll(linkPattern)].map(([match]) => match);
  return text.split(linkPattern).flatMap((part, index) => {
    const match = matches[index];
    if (!match) return [part];

    const href =
      linkTargets[match] ??
      (match.includes('@') ? `mailto:${match}` : `https://${match}`);
    return [
      part,
      <a href={href} key={`${index}-${match}`}>
        {match}
      </a>,
    ];
  });
}

function LegalBlock({ block }: { block: Block }) {
  switch (block.type) {
    case 'paragraph':
      return (
        <p>
          <RichText text={block.text} />
        </p>
      );
    case 'heading':
      return <h3>{block.text}</h3>;
    case 'list':
      return (
        <ul>
          {block.items.map((item) => (
            <li key={item}>
              <RichText text={item} />
            </li>
          ))}
        </ul>
      );
    case 'table': {
      const [headings, ...rows] = block.rows;
      return (
        <div
          className={styles.tableScroll}
          role="region"
          aria-label="Policy data table"
          tabIndex={0}
        >
          <table>
            <thead>
              <tr>
                {headings?.map((heading) => (
                  <th scope="col" key={heading}>
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, rowIndex) => (
                <tr key={rowIndex}>
                  {row.map((cell, cellIndex) => (
                    <td key={cellIndex}>
                      <RichText text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }
  }
}

export function LegalPage({ kind }: { kind: LegalKind }) {
  const document = content[kind] as LegalDocument;

  return (
    <div className={styles.page}>
      <div className={styles.shell}>
        <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
          <AppLink href="/">Home</AppLink>
          <span className={styles.breadcrumbDivider} aria-hidden="true" />
          <span aria-current="page">{document.title}</span>
        </nav>

        <header className={styles.heading}>
          <h1>{document.title}</h1>
          <p className={styles.date}>
            Effective date: {document.effectiveDate}
          </p>
          <nav className={styles.policyLinks} aria-label="Legal documents">
            {policies.map((policy) => (
              <AppLink
                href={`/legal/${policy.kind}`}
                key={policy.kind}
                aria-current={policy.kind === kind ? 'page' : undefined}
              >
                {policy.label}
              </AppLink>
            ))}
          </nav>
        </header>

        <div className={styles.layout}>
          <LegalToc
            sections={document.sections.map(({ id, title }) => ({ id, title }))}
          />
          <article className={styles.article}>
            <div className={styles.intro}>
              {document.intro.map((block, index) => (
                <LegalBlock block={block} key={index} />
              ))}
            </div>
            {document.sections.map((section) => (
              <section
                id={section.id}
                key={section.id}
                aria-labelledby={`${section.id}-title`}
              >
                <h2 id={`${section.id}-title`}>{section.title}</h2>
                {section.blocks.map((block, index) => (
                  <LegalBlock block={block} key={index} />
                ))}
              </section>
            ))}
          </article>
        </div>
      </div>
    </div>
  );
}

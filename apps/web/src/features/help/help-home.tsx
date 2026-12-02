import Image from 'next/image';
import { AppLink } from '@/components/ui/link/app-link';
import { helpCategories } from './help-data';
import { HelpSearch } from './help-search';
import styles from './help.module.css';

const popular = [
  ['What if I lose my Hush Key?', '/help/hush-key-devices/lost-hush-key'],
  ['How do I add another device?', '/help/hush-key-devices/add-device'],
  ['Why is my connection slow?', '/help/connection-speed/slow-connection'],
  [
    'How do I cancel my free trial?',
    '/help/cancellation-refunds/cancel-free-trial',
  ],
  [
    'How do I restore my purchase?',
    '/help/subscription-billing/restore-purchase',
  ],
  ['Does HushVPN keep any logs?', '/help/privacy-security/no-logs'],
] as const;

export function HelpHome() {
  return (
    <div className={styles.helpPage}>
      <section className={styles.hero}>
        <p className={styles.eyebrow}>HUSHVPN HELP CENTER</p>
        <h1>How can we help?</h1>
        <p className={styles.heroIntro}>
          Find quick answers, step-by-step guides and ways to contact us.
        </p>
        <HelpSearch />
        <div className={styles.popularChips} aria-label="Popular searches">
          <span>Popular:</span>
          <AppLink href="/help/hush-key-devices/lost-hush-key">
            Lost Hush Key
          </AppLink>
          <AppLink href="/help/hush-key-devices/add-device">
            Add a device
          </AppLink>
          <AppLink href="/help/connection-speed/slow-connection">
            Slow connection
          </AppLink>
          <AppLink href="/help/cancellation-refunds/cancel-subscription">
            Cancel subscription
          </AppLink>
        </div>
      </section>

      <section className={styles.knowledge} aria-labelledby="browse-help">
        <div className={styles.sectionHeading}>
          <div>
            <p className={styles.eyebrow}>KNOWLEDGE BASE</p>
            <h2 id="browse-help">Browse by topic</h2>
          </div>
          <p>6 topics · 54 articles</p>
        </div>
        <div className={styles.categoryGrid}>
          {helpCategories.map((category) => (
            <AppLink
              key={category.slug}
              href={`/help/${category.slug}`}
              className={styles.categoryCard}
            >
              <span className={styles.iconTile}>
                <Image
                  src={`/help/${category.icon}.svg`}
                  alt=""
                  width={28}
                  height={28}
                  loading="eager"
                />
              </span>
              <h3>{category.title}</h3>
              <p>{category.description}</p>
              <span className={styles.cardFooter}>
                {category.articleCount} articles{' '}
                <span aria-hidden="true">→</span>
              </span>
            </AppLink>
          ))}
        </div>
      </section>

      <section
        className={styles.popularArticles}
        aria-labelledby="popular-articles"
      >
        <div className={styles.sectionHeading}>
          <div>
            <p className={styles.eyebrow}>QUICK ANSWERS</p>
            <h2 id="popular-articles">Popular articles</h2>
          </div>
        </div>
        <div className={styles.articleColumns}>
          {popular.map(([label, href]) => (
            <AppLink key={href} href={href} className={styles.articleRow}>
              <span>{label}</span>
              <span aria-hidden="true">→</span>
            </AppLink>
          ))}
        </div>
      </section>

      <section className={styles.contactCard}>
        <div>
          <p className={styles.eyebrow}>CONTACT SUPPORT</p>
          <h2>Still need help?</h2>
          <p>
            Tell us what happened and our support team will get back to you.
          </p>
        </div>
        <AppLink href="/help/request" className={styles.contactButton}>
          Submit a request
        </AppLink>
      </section>
    </div>
  );
}
